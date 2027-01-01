import { useState } from 'react'
import { WA_LINK } from './comum'

const FAQS = [
  {
    q: 'O sistema substitui o relógio de ponto físico?',
    a: 'O Evolua Ponto é um REP-A (Registrador Eletrônico de Ponto Alternativo), modalidade prevista na Portaria MTP 671/2021. Para uso regularizado, a empresa precisa ter convenção ou acordo coletivo vigente que autorize sistemas alternativos de ponto — o que é comum em diversas categorias. Nosso representante orienta você nessa verificação antes da contratação.',
  },
  {
    q: 'Precisa instalar algum aplicativo?',
    a: 'Não. O sistema funciona direto no navegador do celular ou computador. O funcionário acessa pelo link, faz login e bate o ponto. Sem download, sem instalação, funciona em qualquer aparelho.',
  },
  {
    q: 'O funcionário pode bater ponto de qualquer lugar?',
    a: 'Cada estabelecimento tem um raio de geolocalização configurável. O ponto não é bloqueado fora do raio: o registro aparece como “Fora do raio permitido” no histórico do administrador. Se a localização estiver desativada, isso também fica indicado.',
  },
  {
    q: 'O sistema rastreia o funcionário o tempo todo?',
    a: 'Não. A localização é capturada apenas no momento exato do registro — entrada ou saída. Sem monitoramento contínuo nem histórico de localização além dos momentos de registro.',
  },
  {
    q: 'O registro tem validade jurídica?',
    a: 'Sim, para empresas com o instrumento coletivo exigido para REP-A. Cada batida gera um hash criptográfico SHA-256 único e comprovantes e relatórios em PDF, AFD e AEJ recebem assinatura com o certificado digital configurado no sistema.',
  },
  {
    q: 'Quais relatórios o sistema gera?',
    a: 'AFD e AEJ (exigidos pelo MTE), Espelho de Ponto em PDF com assinatura digital e Excel em lote — todos gerados em poucos cliques, sem montar planilha.',
  },
  {
    q: 'Funciona para empresas com mais de uma filial?',
    a: 'Sim. Cadastre quantas filiais precisar, cada uma com seu endereço e raio de GPS próprios. Gerencie todos os funcionários de todas as unidades no mesmo painel.',
  },
  {
    q: 'E se o funcionário esquecer de bater o ponto?',
    a: 'Ele solicita um ajuste com justificativa diretamente no sistema. O administrador aprova ou rejeita. Se aprovado, o registro passa a valer como ponto oficial, com comprovante próprio, e continua identificado como ajuste.',
  },
  {
    q: 'Quanto tempo leva para começar a usar?',
    a: 'A implantação básica leva horas, não semanas. Cadastre a empresa, os estabelecimentos, as escalas e os funcionários — e está pronto. Nosso representante acompanha você nos primeiros passos.',
  },
  {
    q: 'Como funciona o suporte?',
    a: 'Você tem um representante comercial dedicado como primeiro ponto de contato. Dúvidas de uso são resolvidas diretamente com ele, sem fila de tickets. Problemas técnicos são escalados para nossa equipe de desenvolvimento.',
  },
]

export default function FAQSection() {
  const [aberto, setAberto] = useState(null)

  return (
    <section id="duvidas" className="secao alternada">
      <div className="conteudo estreito">
        <h2>Perguntas frequentes</h2>
        <p className="subtitulo">
          Não encontrou sua dúvida?{' '}
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer">Fale com a gente no WhatsApp.</a>
        </p>
        {FAQS.map((item, i) => {
          const aberta = aberto === i
          return (
            <div key={item.q} className={aberta ? 'pergunta aberta' : 'pergunta'}>
              <h3>
                <button
                  type="button"
                  id={`pergunta-${i}`}
                  aria-expanded={aberta}
                  aria-controls={`resposta-${i}`}
                  onClick={() => setAberto(aberta ? null : i)}
                >
                  {item.q}
                </button>
              </h3>
              <div id={`resposta-${i}`} className="resposta" role="region" aria-labelledby={`pergunta-${i}`}>
                <div>
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
