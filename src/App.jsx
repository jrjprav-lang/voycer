import Privacy from './Privacy.jsx'
import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [status, setStatus] = useState('idle')
  const [elapsed, setElapsed] = useState(0)
  const [audioUrl, setAudioUrl] = useState('')
  const [error, setError] = useState('')

  const recorderRef = useRef(null)
  const streamRef = useRef(null)
  const chunksRef = useRef([])
  const timerRef = useRef(null)
  const startRef = useRef(0)
  const elapsedRef = useRef(0)
  const discardRef = useRef(false)
  const busyRef = useRef(false)
  const audioUrlRef = useRef('')

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current)
      streamRef.current?.getTracks().forEach(t => t.stop())
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current)
    }
  }, [])

  function updateAudioUrl(url) {
    if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current)
    audioUrlRef.current = url
    setAudioUrl(url)
  }

  function startTimer() {
    clearInterval(timerRef.current)
    startRef.current = performance.now()

    timerRef.current = setInterval(() => {
      setElapsed(elapsedRef.current + performance.now() - startRef.current)
    }, 250)
  }

  function pauseTimer() {
    clearInterval(timerRef.current)
    elapsedRef.current += performance.now() - startRef.current
    setElapsed(elapsedRef.current)
  }

  async function startRecording() {
    if (busyRef.current || status === 'recording' || status === 'paused') return

    busyRef.current = true
    setStatus('starting')
    setError('')

    try {
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        throw new Error('Este navegador não oferece suporte à gravação.')
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream

      const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4']
      const mime = types.find(t => MediaRecorder.isTypeSupported(t))
      const recorder = mime
        ? new MediaRecorder(stream, { mimeType: mime })
        : new MediaRecorder(stream)

      chunksRef.current = []
      discardRef.current = false
      elapsedRef.current = 0
      setElapsed(0)
      updateAudioUrl('')

      recorder.ondataavailable = event => {
        if (event.data?.size > 0) chunksRef.current.push(event.data)
      }

      recorder.onerror = () => {
        setError('Ocorreu um erro durante a gravação.')
        clearInterval(timerRef.current)
        stream.getTracks().forEach(t => t.stop())
        streamRef.current = null
        setStatus('idle')
        busyRef.current = false
      }

      recorder.onstop = () => {
        clearInterval(timerRef.current)
        stream.getTracks().forEach(t => t.stop())
        streamRef.current = null
        busyRef.current = false

        if (discardRef.current) {
          chunksRef.current = []
          setStatus('idle')
          return
        }

        if (chunksRef.current.length) {
          const blob = new Blob(chunksRef.current, {
            type: recorder.mimeType || 'audio/webm'
          })
          updateAudioUrl(URL.createObjectURL(blob))
          setStatus('ready')
        } else {
          setError('Nenhum áudio foi capturado. Tente novamente.')
          setStatus('idle')
        }
      }

      recorderRef.current = recorder
      recorder.start(500)
      startTimer()
      setStatus('recording')
    } catch (err) {
      streamRef.current?.getTracks().forEach(t => t.stop())
      streamRef.current = null
      setError(err.message || 'Não foi possível iniciar o microfone.')
      setStatus('idle')
      busyRef.current = false
    }
  }

  function pauseRecording() {
    const recorder = recorderRef.current
    if (recorder?.state === 'recording') {
      pauseTimer()
      recorder.pause()
      setStatus('paused')
    }
  }

  function resumeRecording() {
    const recorder = recorderRef.current
    if (recorder?.state === 'paused') {
      recorder.resume()
      startTimer()
      setStatus('recording')
    }
  }

  function stopRecording() {
    const recorder = recorderRef.current
    if (recorder && recorder.state !== 'inactive') {
      if (recorder.state === 'recording') pauseTimer()
      recorder.stop()
    }
  }

  function discardRecording() {
    discardRef.current = true
    clearInterval(timerRef.current)

    const recorder = recorderRef.current
    if (recorder && recorder.state !== 'inactive') {
      recorder.stop()
    } else {
      streamRef.current?.getTracks().forEach(t => t.stop())
      streamRef.current = null
      busyRef.current = false
      setStatus('idle')
    }

    updateAudioUrl('')
    chunksRef.current = []
    elapsedRef.current = 0
    setElapsed(0)
    setError('')
  }

  function downloadRecording() {
    if (!audioUrl) return
    const mime = recorderRef.current?.mimeType || 'audio/webm'
    const extension = mime.includes('mp4') ? 'm4a' : 'webm'
    const link = document.createElement('a')
    link.href = audioUrl
    link.download = `VOYCER-gravacao.${extension}`
    link.click()
  }

  function formatTime(ms) {
    const seconds = Math.floor(ms / 1000)
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
  }

  const labels = {
    idle: 'PRONTO PARA GRAVAR',
    starting: 'INICIANDO MICROFONE...',
    recording: 'GRAVANDO ÁUDIO',
    paused: 'GRAVAÇÃO PAUSADA',
    ready: 'GRAVAÇÃO FINALIZADA'
  }

  if (window.location.pathname === '/privacidade') return <Privacy />

  return (
    <main className="app">
      <header className="header">
        <div className="logo">
          <svg className="logo-symbol" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 29V35 M13 20V44 M21 25V39 M29 13V51 M37 22V42" stroke="#A855F7" strokeWidth="4" strokeLinecap="round"/>
            <path d="M34 9L51 9L34 48L19 48L34 9Z" fill="url(#voycerGradient)"/>
            <path d="M37 54C52 50 61 37 59 21" stroke="#C084FC" strokeWidth="2.5" strokeLinecap="round"/>
            <defs>
              <linearGradient id="voycerGradient" x1="19" y1="9" x2="51" y2="48" gradientUnits="userSpaceOnUse">
                <stop stopColor="#D8B4FE"/>
                <stop offset="1" stopColor="#7C3AED"/>
              </linearGradient>
            </defs>
          </svg>
          <span className="logo-name">VOYCER</span>
        </div>
        <span className="free-label">GRÁTIS</span>
      </header>

      <section className="recorder">
        <div className="intro">
          <span className="eyebrow">GRAVADOR DE ÁUDIO ONLINE</span>
          <h1>Sua voz,<br /><span>sem complicação.</span></h1>
          <p>Grave sua voz e baixe o áudio. Sem cadastro, sem instalação e sem complicação.</p>
        </div>

        <div className="record-card">
          <div className="status">
            <span className={`status-dot ${status === 'recording' ? 'active-dot' : ''}`} />
            {labels[status]}
          </div>

          <div className="timer">{formatTime(elapsed)}</div>

          <div className={`wave ${status === 'recording' ? 'wave-active' : ''}`}>
            {Array.from({ length: 35 }, (_, i) => (
              <span key={i} style={{ height: `${12 + ((i * 17) % 35)}px` }} />
            ))}
          </div>

          {['idle', 'starting'].includes(status) && (
            <button className="record-button" onClick={startRecording} disabled={status === 'starting'}>
              <span className="record-circle" />
              {status === 'starting' ? 'INICIANDO...' : 'GRAVAR ÁUDIO'}
            </button>
          )}

          {status === 'recording' && (
            <div className="action-buttons">
              <button className="secondary-button" onClick={pauseRecording}>Ⅱ PAUSAR</button>
              <button className="stop-button" onClick={stopRecording}>■ FINALIZAR</button>
            </div>
          )}

          {status === 'paused' && (
            <div className="action-buttons">
              <button className="record-button" onClick={resumeRecording}>▶ CONTINUAR</button>
              <button className="stop-button" onClick={stopRecording}>■ FINALIZAR</button>
            </div>
          )}

          {status === 'ready' && audioUrl && (
            <div className="result">
              <audio controls src={audioUrl} />
              <button className="record-button" onClick={downloadRecording}>↓ BAIXAR ÁUDIO</button>
              <button className="secondary-button" onClick={discardRecording}>DESCARTAR GRAVAÇÃO</button>
            </div>
          )}

          {error && <p className="error-message">{error}</p>}

          <p className="hint">
            {status === 'idle' && 'A gravação começará quando você tocar no botão.'}
            {status === 'starting' && 'Aguardando autorização do microfone.'}
            {status === 'recording' && 'Seu áudio está sendo gravado neste dispositivo.'}
            {status === 'paused' && 'A gravação está pausada.'}
            {status === 'ready' && 'Seu áudio está pronto para ouvir ou baixar.'}
          </p>
        </div>
      </section>

      {/* Espaço reservado para futuro anúncio AdSense */}
      <div className="ad-slot" aria-label="Espaço publicitário" />

      <footer>
        <span>VOYCER</span>
        <span>Sua voz, no seu controle. · <a href="/privacidade">Privacidade</a></span>
      </footer>
    </main>
  )
}

export default App
