import "bootswatch/dist/sketchy/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.css"

import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import { LoginProvider } from "./context/LoginProvider"
import { PlaceProvider } from "./context/PlacesProvider"
import PlacesApp from "./pages/PlacesApp"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LoginProvider>
      <PlaceProvider>
        <PlacesApp />
      </PlaceProvider>
    </LoginProvider>
  </StrictMode>,
)
