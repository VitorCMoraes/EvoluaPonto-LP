import { useEffect, useState } from 'react'
import { useEntradaSuave, useSecaoAtual } from './efeitos'
import { Icone, Logo, SECOES, SYSTEM_LINK, WA_LINK, WhatsAppFlutuante } from './comum'

// Seções com página própria apontam para ela; as demais, para a página inicial.
// "Contato" existe no fim de todas as páginas.
function destino(secao, pagina) {
  if (secao.pagina) return secao.pagina
  return pagina === 'inicio' || secao.id === 'contato' ? `#${secao.id}` : `/#${secao.id}`
}

function marca(secao, pagina, atual) {
  if (secao.id === pagina) return 'page'
  // Nas páginas internas, só o item da própria página fica marcado
  return pagina === 'inicio' && atual === secao.id ? 'location' : undefined
}

export function LinkWhatsApp({ className = 'botao', children }) {
  return (
    <a className={className} href={WA_LINK} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function Cabecalho({ pagina }) {
  const [aberto, setAberto] = useState(false)
  const fechar = () => setAberto(false)
  const secao = useSecaoAtual()

  return (
    <header className="cabecalho">
      <div className="conteudo cabecalho-linha">
        <Logo href={pagina === 'inicio' ? '#inicio' : '/'} />
        <button
          type="button"
          className="menu-botao"
          aria-expanded={aberto}
          aria-controls="menu"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setAberto(!aberto)}
        >
          <Icone nome={aberto ? 'fechar' : 'menu'} tamanho={26} />
        </button>
        <nav id="menu" className={aberto ? 'menu aberto' : 'menu'}>
          {SECOES.map(s => (
            <a key={s.id} href={destino(s, pagina)} aria-current={marca(s, pagina, secao)} onClick={fechar}>
              {s.nome}
            </a>
          ))}
          <a className="botao claro" href={SYSTEM_LINK}>Acessar sistema</a>
        </nav>
      </div>
    </header>
  )
}

export function Contato() {
  return (
    <section id="contato" className="secao">
      <div className="conteudo estreito contato">
        <h2>Veja o Evolua Ponto funcionando</h2>
        <p>Fale com a nossa equipe e agende uma demonstração.</p>
        <LinkWhatsApp>Chamar no WhatsApp</LinkWhatsApp>
      </div>
    </section>
  )
}

function Rodape({ pagina }) {
  return (
    <footer className="rodape">
      <div className="conteudo">
        <Logo href={pagina === 'inicio' ? '#inicio' : '/'} />
        <nav aria-label="Rodapé">
          {SECOES.map(s => (
            <a key={s.id} href={destino(s, pagina)}>{s.nome}</a>
          ))}
          <a href={SYSTEM_LINK}>Acessar sistema</a>
          <a href="/politica-de-privacidade">Política de Privacidade</a>
        </nav>
        <p>© {new Date().getFullYear()} Evolua Ponto. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}

export default function Layout({ pagina, children }) {
  useEntradaSuave()

  // O React monta a página depois do carregamento, então o salto para /#secao é feito aqui
  useEffect(() => {
    const alvo = document.getElementById(window.location.hash.slice(1))
    alvo?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Cabecalho pagina={pagina} />
      <main>
        {children}
        <Contato />
      </main>
      <Rodape pagina={pagina} />
      <WhatsAppFlutuante />
    </>
  )
}
