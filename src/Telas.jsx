// Telas do sistema recriadas em código, com dados fictícios. São apenas ilustrativas:
// não têm elementos interativos e ficam escondidas dos leitores de tela.
import { Icone } from './comum'
import mapa from './assets/mapa.jpg'

function Janela({ titulo, menu, ativo, children }) {
  return (
    <div className="tela janela" aria-hidden="true">
      <div className="tela-menu">
        {menu.map(([icone, nome]) => (
          <div key={nome} className={nome === ativo ? 'item ativo' : 'item'}>
            <Icone nome={icone} tamanho={14} />
            {nome}
          </div>
        ))}
      </div>
      <div className="tela-corpo">
        <div className="tela-barra">{titulo}</div>
        <div className="tela-conteudo">{children}</div>
      </div>
    </div>
  )
}

const MENU_GESTAO = [
  ['painel', 'Painel Gerencial'],
  ['inicio', 'Espelho de Ponto'],
  ['relogio', 'Bater ponto'],
  ['equipe', 'Funcionários'],
  ['banco', 'Banco de Horas'],
  ['documento', 'Relatórios'],
]

const MENU_COLABORADOR = [
  ['inicio', 'Início'],
  ['relogio', 'Bater ponto'],
  ['lapis', 'Solicitar Ajuste'],
  ['documento', 'Comprovantes'],
]

function Linha({ titulo, detalhe, selo, tom = '' }) {
  return (
    <div className="cartao linha">
      <div>
        <strong>{titulo}</strong>
        <small>{detalhe}</small>
      </div>
      {selo && <span className={`selo ${tom}`}>{selo}</span>}
    </div>
  )
}

export function TelaPainel() {
  return (
    <Janela titulo="Painel Admin" menu={MENU_GESTAO} ativo="Painel Gerencial">
      <p className="tela-titulo">Painel Gerencial</p>
      <div className="dupla">
        <div className="cartao numero">
          <small>Pendências</small>
          <b>2</b>
        </div>
        <div className="cartao numero alerta">
          <small>Divergências</small>
          <b>1</b>
        </div>
      </div>
      <Linha titulo="Ana Souza" detalhe="Inclusão de ponto · 30/12" selo="Pendente" />
      <Linha titulo="Bruno Lima" detalhe="Atestado · 28/12" selo="Pendente" />
    </Janela>
  )
}

export function TelaBancoDeHoras() {
  return (
    <Janela titulo="Banco de Horas" menu={MENU_GESTAO} ativo="Banco de Horas">
      <p className="tela-titulo">Banco de Horas</p>
      <div className="dupla">
        <div className="cartao numero positivo">
          <small>Horas positivas</small>
          <b>+12h30</b>
        </div>
        <div className="cartao numero alerta">
          <small>Horas negativas</small>
          <b>-3h15</b>
        </div>
      </div>
      <Linha titulo="Ana Souza" detalhe="Saldo consolidado" selo="+8h10" tom="verde" />
      <Linha titulo="Bruno Lima" detalhe="Saldo consolidado" selo="-3h15" tom="vermelho" />
      <Linha titulo="Carla Mendes" detalhe="Saldo consolidado" selo="+4h20" tom="verde" />
    </Janela>
  )
}

function Dia({ numero, semana, batidas, nota, hoje }) {
  return (
    <div className={hoje ? 'cartao dia hoje' : 'cartao dia'}>
      <div className="dia-data">
        <b>{numero}</b>
        <small>{semana}</small>
      </div>
      {batidas?.map((hora, i) => (
        <span key={hora} className="batida">
          <Icone nome={i % 2 ? 'saida' : 'entrada'} tamanho={11} />
          {hora}
        </span>
      ))}
      {nota && <small className="nota">{nota}</small>}
    </div>
  )
}

export function TelaEspelho() {
  return (
    <Janela titulo="Início" menu={MENU_COLABORADOR} ativo="Início">
      <p className="tela-titulo">Meu Ponto</p>
      <div className="referencia">
        <div>
          <small>REFERÊNCIA</small>
          <b>dezembro/2026</b>
        </div>
        <div>
          <small>BANCO DE HORAS</small>
          <b>+8h10</b>
        </div>
      </div>
      <Dia numero="31" semana="QUI." batidas={['08:02', '12:00']} hoje />
      <Dia numero="30" semana="QUA." batidas={['07:58', '12:01', '13:00', '17:04']} />
      <Dia numero="27" semana="DOM." nota="Folga" />
      <Dia numero="25" semana="SEX." nota="Feriado" />
    </Janela>
  )
}

export function TelaSolicitacoes() {
  const opcoes = [
    ['entrada', 'Inclusão de Ponto', 'Registrar uma batida que não foi feita'],
    ['lapis', 'Alteração de Tipo de Batida', 'Corrigir Entrada ou Saída'],
    ['fechar', 'Anular Batida', 'Desconsiderar uma batida duplicada'],
    ['anexo', 'Atestado / Justificativa', 'Anexar um documento'],
  ]
  return (
    <div className="tela folha" aria-hidden="true">
      <p className="tela-titulo">Nova Solicitação</p>
      <small>O que você deseja solicitar?</small>
      {opcoes.map(([icone, titulo, detalhe]) => (
        <div key={titulo} className="cartao opcao">
          <span className="bolha">
            <Icone nome={icone} tamanho={16} />
          </span>
          <div>
            <strong>{titulo}</strong>
            <small>{detalhe}</small>
          </div>
        </div>
      ))}
    </div>
  )
}

export function TelaBaterPonto() {
  return (
    <div className="tela celular" aria-hidden="true">
      <div className="tela-barra">
        <Icone nome="menu" tamanho={16} />
        Bater ponto
      </div>
      <div className="mapa">
        <img src={mapa} alt="" width="230" height="168" />
        <span>© OpenStreetMap</span>
      </div>
      <div className="ponto">
        <b className="hora">08:02:14</b>
        <small>quinta-feira, 31 de dezembro de 2026</small>
        <div className="segmentos">
          <span className="ativo">
            <Icone nome="entrada" tamanho={13} /> Entrada
          </span>
          <span>
            <Icone nome="saida" tamanho={13} /> Saída
          </span>
        </div>
        <span className="botao-falso">Bater Ponto</span>
      </div>
    </div>
  )
}

export function TelaComprovante() {
  return (
    <div className="tela comprovante" aria-hidden="true">
      <p>Comprovante de Registro de Ponto</p>
      <strong>Empresa Exemplo</strong>
      <small>Unidade Centro · Goiânia/GO</small>
      <hr />
      <strong>Ana Souza</strong>
      <hr />
      <div><span>Data e hora</span><b>31/12/2026 08:02:14</b></div>
      <div><span>NSR</span><b>1284</b></div>
      <div><span>Tipo de marcação</span><b>ENTRADA</b></div>
      <hr />
      <small className="hash">Hash (SHA-256): 9f2c41a7d0e85b36c1fa…7be4</small>
    </div>
  )
}
