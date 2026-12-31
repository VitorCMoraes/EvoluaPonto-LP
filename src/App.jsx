import { useState } from 'react'
import FAQSection from './FAQSection'
import { Icone, Logo, SECOES, SYSTEM_LINK, WA_LINK, WhatsAppFlutuante } from './comum'
import {
  TelaBancoDeHoras,
  TelaBaterPonto,
  TelaComprovante,
  TelaEspelho,
  TelaPainel,
  TelaSolicitacoes,
} from './Telas'

function LinkWhatsApp({ className = 'botao', children }) {
  return (
    <a className={className} href={WA_LINK} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function Cabecalho() {
  const [aberto, setAberto] = useState(false)
  const fechar = () => setAberto(false)

  return (
    <header className="cabecalho">
      <div className="conteudo cabecalho-linha">
        <Logo />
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
            <a key={s.id} href={`#${s.id}`} onClick={fechar}>{s.nome}</a>
          ))}
          <a className="botao claro" href={SYSTEM_LINK}>Acessar sistema</a>
        </nav>
      </div>
    </header>
  )
}

function Abertura() {
  return (
    <section id="inicio" className="abertura">
      <div className="conteudo abertura-grade">
        <div>
          <h1>Controle de ponto e jornada para a sua empresa</h1>
          <p className="chamada">
            Registro com localização, espelho de ponto, banco de horas e relatórios fiscais em um só
            sistema, no computador ou no celular.
          </p>
          <div className="botoes">
            <LinkWhatsApp>Solicitar demonstração</LinkWhatsApp>
            <a className="botao contorno" href={SYSTEM_LINK}>Acessar sistema</a>
          </div>
        </div>
        <div className="vitrine">
          <TelaPainel />
          <TelaBaterPonto />
        </div>
      </div>
    </section>
  )
}

function ParaQuem() {
  return (
    <section className="secao">
      <div className="conteudo">
        <h2>Para quem registra e para quem gerencia</h2>
        <div className="grade duas">
          <article className="cartao-site destaque">
            <span className="bolha"><Icone nome="relogio" /></span>
            <h3>Para o colaborador</h3>
            <p>Bata o ponto, acompanhe o mês e envie pedidos sem papel.</p>
          </article>
          <article className="cartao-site destaque">
            <span className="bolha"><Icone nome="painel" /></span>
            <h3>Para a gestão</h3>
            <p>Veja pendências, aprove solicitações e feche a folha com segurança.</p>
          </article>
        </div>
      </div>
    </section>
  )
}

const DESTAQUES = [
  {
    icone: 'relogio',
    titulo: 'Bater ponto',
    texto: 'Mapa com o local de trabalho, confirmação antes de gravar e comprovante com NSR e código SHA-256.',
    Tela: TelaComprovante,
  },
  {
    icone: 'inicio',
    titulo: 'Espelho de ponto',
    texto: 'O mês dia a dia, com batidas, folgas, feriados e saldo de horas.',
    Tela: TelaEspelho,
  },
  {
    icone: 'lapis',
    titulo: 'Solicitações',
    texto: 'Inclusão, correção ou anulação de batida e envio de atestado com anexo.',
    Tela: TelaSolicitacoes,
  },
  {
    icone: 'banco',
    titulo: 'Banco de horas e fechamento',
    texto: 'Saldo por colaborador, extrato, ajustes e conferência antes de fechar o mês.',
    Tela: TelaBancoDeHoras,
  },
]

const OUTROS = [
  ['painel', 'Painel gerencial', 'Pendências e divergências reunidas na primeira tela.'],
  ['equipe', 'Equipes e unidades', 'Vários estabelecimentos, cada um com seu raio, além de escalas e feriados.'],
  ['documento', 'Relatórios', 'Espelho em PDF e Excel, resumo para a folha, AFD e AEJ.'],
  ['agenda', 'Google Agenda', 'O colaborador horista conecta a conta e recebe os turnos na agenda, com lembretes.'],
]

function Recursos() {
  return (
    <section id="recursos" className="secao alternada">
      <div className="conteudo">
        <h2>Recursos</h2>
        {DESTAQUES.map(({ icone, titulo, texto, Tela }) => (
          <article key={titulo} className="recurso">
            <div>
              <span className="bolha"><Icone nome={icone} /></span>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </div>
            <Tela />
          </article>
        ))}
        <div className="grade duas">
          {OUTROS.map(([icone, titulo, texto]) => (
            <article key={titulo} className="cartao-site">
              <span className="bolha"><Icone nome={icone} /></span>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const PASSOS = [
  ['Cadastre', 'Empresa, unidades, escalas e colaboradores.'],
  ['Registre', 'Cada colaborador bate o ponto pelo navegador.'],
  ['Feche o mês', 'Resolva as pendências e exporte os relatórios.'],
]

function ComoFunciona() {
  return (
    <section id="como-funciona" className="secao">
      <div className="conteudo">
        <h2>Como funciona</h2>
        <ol className="grade tres passos">
          {PASSOS.map(([titulo, texto]) => (
            <li key={titulo} className="cartao-site">
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Conformidade() {
  return (
    <section id="conformidade" className="secao azul">
      <div className="conteudo estreito">
        <h2>Preparado para a Portaria 671</h2>
        <p>
          Arquivos AFD e AEJ com assinatura digital e comprovante a cada registro. O uso como REP-A
          exige acordo ou convenção coletiva.
        </p>
      </div>
    </section>
  )
}

const SEGURANCA = [
  ['Conexão criptografada', 'Os dados trafegam por HTTPS.'],
  ['Acesso por perfil', 'Cada pessoa vê o que o seu perfil permite.'],
  ['Senhas protegidas', 'As senhas são guardadas como hash, nunca em texto puro.'],
  ['Registro verificável', 'Cada marcação recebe um código de integridade SHA-256.'],
  ['Localização pontual', 'A localização é capturada no momento da marcação.'],
]

function Seguranca() {
  return (
    <section id="seguranca" className="secao alternada">
      <div className="conteudo">
        <h2>Segurança e privacidade</h2>
        <ul className="seguranca">
          {SEGURANCA.map(([titulo, texto]) => (
            <li key={titulo} className="cartao-site">
              <span className="bolha"><Icone nome="escudo" /></span>
              <div>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="nota-secao">
          Saiba como os dados são tratados na <a href="/politica-de-privacidade">Política de Privacidade</a>.
        </p>
      </div>
    </section>
  )
}

const INICIO = [
  ['Contato', 'Você chama a nossa equipe no WhatsApp.'],
  ['Demonstração', 'Mostramos o sistema funcionando e tiramos suas dúvidas.'],
  ['Cadastro', 'Empresa, unidades, escalas e colaboradores entram no sistema.'],
  ['Implantação', 'Um representante acompanha os primeiros passos.'],
]

function ComoComecar() {
  return (
    <section id="como-comecar" className="secao">
      <div className="conteudo">
        <h2>Como começar</h2>
        <ol className="grade quatro passos">
          {INICIO.map(([titulo, texto]) => (
            <li key={titulo} className="cartao-site">
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Contato() {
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

function Rodape() {
  return (
    <footer className="rodape">
      <div className="conteudo">
        <Logo />
        <nav aria-label="Rodapé">
          {SECOES.map(s => (
            <a key={s.id} href={`#${s.id}`}>{s.nome}</a>
          ))}
          <a href={SYSTEM_LINK}>Acessar sistema</a>
          <a href="/politica-de-privacidade">Política de Privacidade</a>
        </nav>
        <p>© {new Date().getFullYear()} Evolua Ponto. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Cabecalho />
      <main>
        <Abertura />
        <ParaQuem />
        <Recursos />
        <ComoFunciona />
        <Conformidade />
        <Seguranca />
        <ComoComecar />
        <FAQSection />
        <Contato />
      </main>
      <Rodape />
      <WhatsAppFlutuante />
    </>
  )
}
