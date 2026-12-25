import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"

import "./index.css"
import "./styles/global.css"

import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import "./styles/toast.css"

import { LanguageProvider } from "./context/LanguageProvider"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LanguageProvider>
      <App />
      <ToastContainer position="bottom-right" autoClose={2500} hideProgressBar={false} newestOnTop limit={3} />
    </LanguageProvider>
  </React.StrictMode>
)
