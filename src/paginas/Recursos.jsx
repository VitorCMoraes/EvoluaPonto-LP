import Layout from '../Layout'
import { Icone } from '../comum'
import {
  TelaBancoDeHoras,
  TelaBaterPonto,
  TelaComprovante,
  TelaEspelho,
  TelaPainel,
  TelaSolicitacoes,
} from '../Telas'

const BLOCOS = [
  {
    icone: 'relogio',
    titulo: 'Bater ponto',
    texto: 'O colaborador registra entrada e saída pelo navegador.',
    itens: [
      'Mapa com o local de trabalho e o raio permitido',
      'Confirmação antes de gravar a marcação',
      'Batida fora do raio não é bloqueada: fica sinalizada para o administrador',
    ],
    Tela: TelaBaterPonto,
  },
  {
    icone: 'documento',
    titulo: 'Comprovante',
    texto: 'Cada marcação gera um comprovante, que o colaborador consulta no sistema.',
    itens: ['Número Sequencial de Registro (NSR)', 'Código de integridade SHA-256', 'Arquivo em PDF'],
    Tela: TelaComprovante,
  },
  {
    icone: 'inicio',
    titulo: 'Espelho de ponto',
    texto: 'O mês de cada colaborador, dia a dia.',
    itens: [
      'Batidas, folgas, feriados e saldo de horas',
      'PDF individual ou de vários colaboradores de uma vez',
    ],
    Tela: TelaEspelho,
  },
  {
    icone: 'lapis',
    titulo: 'Solicitações',
    texto: 'Os pedidos chegam ao administrador sem papel.',
    itens: [
      'Inclusão, troca de tipo ou anulação de batida',
      'Atestado ou justificativa com anexo',
      'Aprovação ou recusa pelo administrador',
    ],
    Tela: TelaSolicitacoes,
  },
  {
    icone: 'painel',
    titulo: 'Conferência',
    texto: 'O que precisa de atenção antes do fechamento.',
    itens: [
      'Pendências e divergências por período',
      'Descarte de divergências, com histórico',
    ],
    Tela: TelaPainel,
  },
  {
    icone: 'banco',
    titulo: 'Banco de horas e fechamento',
    texto: 'Saldo acompanhado ao longo do mês.',
    itens: [
      'Saldo mensal e extrato diário por colaborador',
      'Ajuste manual com justificativa',
      'Situação do fechamento do mês e exportação em Excel',
    ],
    Tela: TelaBancoDeHoras,
  },
]

const OUTROS = [
  ['equipe', 'Equipes e escalas', 'Vários estabelecimentos, cada um com seu raio, além de escalas e feriados.'],
  ['agenda', 'Férias e ausências', 'O administrador lança atestados, férias, licenças e faltas justificadas.'],
  ['documento', 'Relatórios', 'Espelho e banco de horas em PDF, resumos em Excel e os arquivos AFD e AEJ.'],
  ['agenda', 'Google Agenda', 'O colaborador horista conecta a conta e recebe os turnos na agenda, com lembretes.'],
]

export default function Recursos() {
  return (
    <Layout pagina="recursos">
      <section className="secao topo-pagina">
        <div className="conteudo estreito">
          <h1>Recursos do Evolua Ponto</h1>
          <p>Do registro da batida ao fechamento do mês, no computador ou no celular.</p>
        </div>
      </section>
      <section className="secao">
        <div className="conteudo">
          {BLOCOS.map(({ icone, titulo, texto, itens, Tela }) => (
            <article key={titulo} className="recurso">
              <div>
                <span className="bolha"><Icone nome={icone} /></span>
                <h2>{titulo}</h2>
                <p>{texto}</p>
                <ul className="lista">
                  {itens.map(item => (
                    <li key={item}><Icone nome="visto" tamanho={18} />{item}</li>
                  ))}
                </ul>
              </div>
              <Tela />
            </article>
          ))}
        </div>
      </section>
      <section className="secao alternada">
        <div className="conteudo">
          <h2>E também</h2>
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
    </Layout>
  )
}
