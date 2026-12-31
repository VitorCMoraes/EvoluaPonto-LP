import { useEffect, useState } from 'react'

// Id da seção que está sendo lida, para marcar no menu.
export function useSecaoAtual() {
  const [atual, setAtual] = useState('')

  useEffect(() => {
    function atualizar() {
      const secoes = [...document.querySelectorAll('main section')]
      const linha = window.innerHeight * 0.4
      let secao = secoes.filter(s => s.getBoundingClientRect().top <= linha).pop()
      // No fim da página a última seção não chega até a linha de leitura
      const fim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (fim) secao = secoes.at(-1)
      setAtual(secao?.id ?? '')
    }

    atualizar()
    window.addEventListener('scroll', atualizar, { passive: true })
    window.addEventListener('resize', atualizar)
    return () => {
      window.removeEventListener('scroll', atualizar)
      window.removeEventListener('resize', atualizar)
    }
  }, [])

  return atual
}

const ALVOS = 'main section:not(#inicio) h2, main .cartao-site, main .recurso, main .pergunta, .contato p, .contato .botao'

// Entrada suave dos blocos ao rolar a página. O conteúdo só é escondido por este código,
// e apenas o que ainda está abaixo da tela: sem JavaScript, ou com movimento reduzido, tudo aparece.
export function useEntradaSuave() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const elementos = [...document.querySelectorAll(ALVOS)].filter(
      el => el.getBoundingClientRect().top > window.innerHeight,
    )
    const limpar = el => {
      el.classList.remove('surgir', 'visivel')
      el.style.removeProperty('--atraso')
    }
    const esperas = []

    const observador = new IntersectionObserver(entradas => {
      // Blocos que entram juntos aparecem em sequência
      entradas.filter(e => e.isIntersecting).forEach(({ target }, i) => {
        const atraso = Math.min(i, 3) * 90
        target.style.setProperty('--atraso', `${atraso}ms`)
        target.classList.add('visivel')
        observador.unobserve(target)
        // Depois de aparecer, o bloco volta aos estilos e transições próprios
        esperas.push(setTimeout(() => limpar(target), atraso + 700))
      })
    }, { rootMargin: '0px 0px -8% 0px' })

    elementos.forEach(el => {
      el.classList.add('surgir')
      observador.observe(el)
    })

    return () => {
      observador.disconnect()
      esperas.forEach(clearTimeout)
      elementos.forEach(limpar)
    }
  }, [])
}
