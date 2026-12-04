import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider, routerProvider } from "react-router-dom"
import { Home, Sobre, Contato, Lutadores } from "/paginas"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  }, {
    path: "/sobre",
    element: <Sobre />
  }, {
    path: "/lutadores",
    element: <Lutadores />
  }, {
    path: "/contato",
    element: <Contato />
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router} /> 
  </StrictMode>,
)
