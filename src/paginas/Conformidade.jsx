import Layout from '../Layout'

// Conteúdo conferido no texto compilado da Portaria MTP 671/2021 em janeiro de 2027.
const TIPOS = [
  {
    sigla: 'REP-C',
    nome: 'Convencional',
    texto: 'Equipamento próprio para registro de jornada, com certificado de conformidade, mantido no local de trabalho.',
    artigo: 'Art. 76',
  },
  {
    sigla: 'REP-A',
    nome: 'Alternativo',
    texto: 'Conjunto de equipamentos e programas para registro da jornada, autorizado por convenção ou acordo coletivo.',
    artigo: 'Art. 77',
    evolua: true,
  },
  {
    sigla: 'REP-P',
    nome: 'Via programa',
    texto: 'Software em servidor dedicado ou em nuvem, com certificado de registro no INPI.',
    artigo: 'Art. 78',
  },
]

const REGRAS = [
  'Restringir o horário em que o ponto pode ser marcado',
  'Marcar o ponto automaticamente, com horário predeterminado ou contratual',
  'Exigir autorização prévia para marcar hora extra',
  'Permitir a alteração das marcações registradas pelo empregado',
]

const ARQUIVOS = [
  ['Arquivo Fonte de Dados (AFD)', 'Obrigatório em todos os tipos de sistema. No REP-A, é gerado e entregue quando o Auditor-Fiscal pede.', 'Art. 81'],
  ['Arquivo Eletrônico de Jornada (AEJ)', 'Gerado pelo programa de tratamento do ponto, qualquer que seja o tipo de registrador.', 'Art. 83'],
  ['Espelho de Ponto Eletrônico', 'Relatório com as marcações originais e tratadas, ao qual o trabalhador deve ter acesso.', 'Art. 84'],
  ['Assinatura eletrônica', 'No REP-A, AFD e AEJ usam certificado ICP-Brasil, com a assinatura em um arquivo .p7s separado.', 'Art. 88'],
]

export default function Conformidade() {
  return (
    <Layout pagina="conformidade">
      <section className="secao topo-pagina">
        <div className="conteudo estreito">
          <h1>Portaria 671 e o Evolua Ponto</h1>
          <p>
            A Portaria MTP 671/2021 define como o ponto eletrônico pode ser registrado. O Evolua
            Ponto é um REP-A, e por isso o uso depende de acordo ou convenção coletiva.
          </p>
        </div>
      </section>

      <section className="secao">
        <div className="conteudo">
          <h2>Os três tipos de registrador</h2>
          <div className="grade tres">
            {TIPOS.map(t => (
              <article key={t.sigla} className={t.evolua ? 'cartao-site escolhido' : 'cartao-site'}>
                {t.evolua && <span className="etiqueta">Evolua Ponto</span>}
                <h3>{t.sigla} · {t.nome}</h3>
                <p>{t.texto}</p>
                <p className="norma">{t.artigo}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="secao azul">
        <div className="conteudo estreito">
          <h2>Antes de usar um REP-A</h2>
          <p>
            A empresa precisa de convenção ou acordo coletivo que autorize o sistema, e só pode
            usá-lo enquanto esse instrumento estiver vigente (art. 77). Confirme com o sindicato ou
            com a sua assessoria jurídica antes de contratar.
          </p>
        </div>
      </section>

      <section className="secao alternada">
        <div className="conteudo">
          <h2>Arquivos e relatórios</h2>
          <div className="grade duas">
            {ARQUIVOS.map(([titulo, texto, artigo]) => (
              <article key={titulo} className="cartao-site">
                <h3>{titulo}</h3>
                <p>{texto}</p>
                <p className="norma">{artigo}</p>
              </article>
            ))}
          </div>
          <p className="nota-secao">
            O Evolua Ponto gera o AFD e o AEJ, assinados em .p7s com o certificado digital
            configurado no sistema, o Espelho de Ponto em PDF e um comprovante a cada marcação.
          </p>
        </div>
      </section>

      <section className="secao">
        <div className="conteudo estreito">
          <h2>O que a norma proíbe em qualquer sistema</h2>
          <ul className="lista">
            {REGRAS.map(regra => (
              <li key={regra}>• {regra}</li>
            ))}
          </ul>
          <p className="norma">Art. 74</p>
          <p className="nota-secao">
            Conteúdo informativo, que não substitui orientação jurídica. Consulte a{' '}
            <a
              href="https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/fiscalizacao-do-trabalho/rep"
              target="_blank"
              rel="noopener noreferrer"
            >
              página oficial sobre o REP
            </a>
            .
          </p>
        </div>
      </section>
    </Layout>
  )
}
