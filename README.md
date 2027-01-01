# Evolua Ponto — Site oficial

Site do **Evolua Ponto**, sistema de controle de ponto eletrônico. Três páginas (inicial, Recursos e Conformidade) em React + Vite, com a mesma identidade do sistema (azul `#0088CE`, fonte Nunito) e botões de demonstração via WhatsApp.

## Stack

React 18 e Vite 5, sem bibliotecas de UI. Os estilos ficam em `src/styles.css`.

## Pré-requisitos

- Node.js 18+ instalado
- npm 9+

## Instalação e execução local

```bash
# instalar dependências
npm install

# iniciar servidor de desenvolvimento (http://localhost:5173)
npm run dev
```

## Build de produção

```bash
npm run build
```

Os arquivos otimizados são gerados em `dist/`. Para pré-visualizar o build localmente:

```bash
npm run preview
```

## Estrutura do projeto

```
├── index.html          # Página inicial: título, descrição e fonte
├── recursos.html       # Página de Recursos
├── conformidade.html   # Página de Conformidade
├── vercel.json         # Endereços sem .html
├── nginx-site.conf     # Trecho para o nginx do sistema
├── src/
│   ├── main.jsx        # Bootstrap do React
│   ├── App.jsx         # Seções da página inicial
│   ├── Layout.jsx      # Cabeçalho, contato e rodapé das três páginas
│   ├── paginas/        # Recursos e Conformidade
│   ├── FAQSection.jsx  # Perguntas frequentes
│   ├── Telas.jsx       # Telas do sistema recriadas, com dados fictícios
│   ├── comum.jsx       # Links, ícones e logo
│   ├── efeitos.js      # Menu ativo e entrada suave das seções
│   └── styles.css
└── dist/               # Build gerado (não versionado)
```

## Seções da página

Abertura, Para quem, Recursos, Como funciona, Conformidade, Segurança e privacidade, Perguntas frequentes, Contato e Rodapé, além do botão flutuante de WhatsApp.

## Publicação no domínio do sistema

O `nginx.conf` do sistema só encaminha para este projeto `/`, `/assets/` e `/LoginAnimation.json`. Por isso:

- cada página nova exige um bloco no nginx (os de Recursos e Conformidade estão em `nginx-site.conf`);
- imagens devem ser importadas no código (saem em `/assets/`), nunca colocadas em `public/`.

A imagem de prévia de links (`public/previa.png`) é a exceção: é referenciada pelo endereço absoluto da Vercel.

`/login` e `/politica-de-privacidade` são atendidas pelo sistema e não abrem no servidor local.

## Contato / CTA

Número e mensagem do WhatsApp ficam na constante `WA_LINK`, em [src/comum.jsx](src/comum.jsx).
