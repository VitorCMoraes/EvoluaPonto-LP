import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Recursos from './paginas/Recursos.jsx'
import Conformidade from './paginas/Conformidade.jsx'
import './styles.css'

const PAGINAS = { recursos: Recursos, conformidade: Conformidade }
const raiz = document.getElementById('root')
// Cada arquivo HTML informa qual página montar; sem indicação, é a inicial
const Pagina = PAGINAS[raiz.dataset.pagina] ?? App

createRoot(raiz).render(
  <StrictMode>
    <Pagina />
  </StrictMode>,
)
