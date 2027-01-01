import FAQSection from './FAQSection'
import Layout, { LinkWhatsApp } from './Layout'
import { Icone, SYSTEM_LINK } from './comum'
import { TelaBaterPonto, TelaPainel } from './Telas'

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
          <ul className="selos">
            {['Sem relógio físico', 'Funciona no navegador', 'Arquivos AFD e AEJ'].map(texto => (
              <li key={texto}><Icone nome="visto" tamanho={18} />{texto}</li>
            ))}
          </ul>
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

// Resumo: as telas e os detalhes ficam na página de Recursos
const RECURSOS = [
  ['relogio', 'Bater ponto', 'Entrada e saída pelo navegador, com localização e comprovante.'],
  ['inicio', 'Espelho de ponto', 'O mês dia a dia, com batidas e saldo de horas.'],
  ['lapis', 'Solicitações', 'Ajustes de batida e atestados, com aprovação.'],
  ['banco', 'Banco de horas', 'Saldo por colaborador e conferência antes do fechamento.'],
  ['equipe', 'Equipes e unidades', 'Vários estabelecimentos, escalas e feriados.'],
  ['documento', 'Relatórios', 'PDF, Excel, AFD e AEJ.'],
]

function Recursos() {
  return (
    <section id="recursos" className="secao alternada">
      <div className="conteudo">
        <h2>Recursos</h2>
        <div className="grade tres">
          {RECURSOS.map(([icone, titulo, texto]) => (
            <article key={titulo} className="cartao-site">
              <span className="bolha"><Icone nome={icone} /></span>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </article>
          ))}
        </div>
        <p className="mais">
          <a className="botao contorno" href="/recursos">Ver os recursos em detalhe</a>
        </p>
      </div>
    </section>
  )
}

const PASSOS = [
  ['Conheça', 'Você chama a nossa equipe no WhatsApp e vê o sistema funcionando.'],
  ['Cadastre', 'Empresa, unidades, escalas e colaboradores, com um representante nos primeiros passos.'],
  ['Registre', 'Cada colaborador bate o ponto pelo navegador.'],
  ['Feche o mês', 'Resolva as pendências e exporte os relatórios.'],
]

function ComoFunciona() {
  return (
    <section id="como-funciona" className="secao">
      <div className="conteudo">
        <h2>Como funciona</h2>
        <ol className="grade quatro passos">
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
        <p className="mais">
          <a className="botao claro" href="/conformidade">Entenda a conformidade</a>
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

export default function App() {
  return (
    <Layout pagina="inicio">
      <Abertura />
      <ParaQuem />
      <Recursos />
      <ComoFunciona />
      <Conformidade />
      <Seguranca />
      <FAQSection />
    </Layout>
  )
}
