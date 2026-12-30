import './App.css'

export default function Privacy() {
  return (
    <main className="app privacy-page">
      <header className="header">
        <a href="/" className="logo privacy-logo">
          <span className="logo-name">VOYCER</span>
        </a>
        <a href="/" className="back-link">Voltar</a>
      </header>

      <article className="privacy-content">
        <span className="eyebrow">TRANSPARÊNCIA E SEGURANÇA</span>
        <h1>Política de <span>Privacidade</span></h1>
        <p className="privacy-updated">Última atualização: 30 de dezembro de 2026.</p>

        <h2>1. Sobre o VOYCER</h2>
        <p>O VOYCER é uma ferramenta online gratuita para gravação de áudio. Não é necessário criar uma conta ou instalar um aplicativo.</p>

        <h2>2. Como o áudio é processado</h2>
        <p>A gravação é processada localmente no navegador do visitante, utilizando os recursos do próprio dispositivo. O VOYCER não envia o conteúdo do áudio para um servidor.</p>
        <p>O áudio permanece temporariamente na memória da página enquanto ela está aberta. Não existe uma biblioteca ou histórico permanente de gravações no VOYCER.</p>

        <h2>3. Download e descarte</h2>
        <p>O visitante pode ouvir a gravação e baixar o arquivo para seu dispositivo. Depois do download, a cópia salva fica sob o controle do visitante.</p>
        <p>Ao descartar a gravação ou sair da página, os dados temporários deixam de estar disponíveis na página e os recursos utilizados são liberados pelo navegador. O VOYCER não consegue apagar cópias que já tenham sido baixadas para o dispositivo.</p>

        <h2>4. Permissão do microfone</h2>
        <p>O navegador solicita autorização para acessar o microfone. O visitante pode negar ou revogar essa permissão nas configurações do navegador ou do dispositivo.</p>

        <h2>5. Cookies e publicidade</h2>
        <p>O funcionamento do gravador não exige cadastro nem o envio do áudio para serviços externos. Recursos de terceiros, como publicidade, poderão utilizar tecnologias próprias, incluindo cookies, caso sejam integrados futuramente. Quando isso ocorrer, esta política será atualizada com as informações correspondentes.</p>

        <h2>6. Segurança e responsabilidade</h2>
        <p>Recomendamos que o visitante baixe suas gravações e as guarde em local seguro. O VOYCER não mantém cópias de segurança dos áudios.</p>

        <h2>7. Alterações nesta política</h2>
        <p>Esta política poderá ser atualizada quando houver mudanças no funcionamento ou nos serviços oferecidos pelo VOYCER.</p>

        <h2>8. Contato</h2>
        <p>Para dúvidas sobre esta política, entre em contato pelo e-mail: <a href="mailto:jrjprav@gmail.com">jrjprav@gmail.com</a>.</p>
      </article>

      <footer>
        <span>VOYCER</span>
        <a href="/">Voltar ao gravador</a>
      </footer>
    </main>
  )
}
