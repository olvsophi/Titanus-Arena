import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { Home, Modalidades, Lutadores } from "./paginas"

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/modalidades", element: <Modalidades /> },
  { path: "/Lutadores", element: <Lutadores /> },
])

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)