export const WA_LINK =
  'https://wa.me/5562999148580?text=Ol%C3%A1!%20Tenho%20interesse%20em%20conhecer%20o%20Evolua%20Ponto.%20Pode%20me%20ajudar%3F'

// Rota do sistema, servida pelo mesmo domínio do site (não existe no servidor de desenvolvimento).
export const SYSTEM_LINK = '/login'

export const SECOES = [
  { id: 'recursos', nome: 'Recursos', pagina: '/recursos' },
  { id: 'como-funciona', nome: 'Como funciona' },
  { id: 'conformidade', nome: 'Conformidade', pagina: '/conformidade' },
  { id: 'duvidas', nome: 'Dúvidas' },
  { id: 'contato', nome: 'Contato' },
]

const ICONES = {
  relogio: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  inicio: <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />,
  painel: <path d="M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z" />,
  lapis: <path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.500l4 4" />,
  documento: <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" />,
  banco: <path d="M3 9l9-5 9 5zM6 11v6M10 11v6M14 11v6M18 11v6M3 20h18" />,
  equipe: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.500 2.500-6 6-6s6 2.500 6 6M16 5.500a3 3 0 010 5.500M17 14c2.500.500 4 2.800 4 6" /></>,
  local: <><path d="M12 21s7-6.200 7-11.500a7 7 0 00-14 0C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></>,
  entrada: <path d="M10 4h9v16h-9M3 12h11M10 8l4 4-4 4" />,
  saida: <path d="M14 4H5v16h9M10 12h11M17 8l4 4-4 4" />,
  anexo: <path d="M19 11l-7.500 7.500a4.500 4.500 0 01-6.400-6.400L13 4.200a3 3 0 014.300 4.300l-7.700 7.700a1.500 1.500 0 01-2.100-2.100L14 7.600" />,
  escudo: <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6zM8.500 12l2.500 2.500 4.500-4.500" />,
  agenda: <path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5" />,
  visto: <path d="M5 12.500l4.500 4.500L19 7.500" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  fechar: <path d="M6 6l12 12M18 6L6 18" />,
}

export function Icone({ nome, tamanho = 20 }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONES[nome]}
    </svg>
  )
}

export function Logo({ href = '#inicio' }) {
  return (
    <a className="logo" href={href}>
      <span className="logo-marca" aria-hidden="true">{'<EP>'}</span>
      Evolua Ponto
    </a>
  )
}

export function WhatsAppFlutuante() {
  return (
    <a className="whatsapp-flutuante" href={WA_LINK} target="_blank" rel="noopener noreferrer" aria-label="Chamar no WhatsApp">
      <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  )
}
