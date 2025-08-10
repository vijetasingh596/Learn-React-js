import { createRoot } from "react-dom/client";
import App from "./App";
import "./globle.css"
import { BrowserRouter } from "react-router";

let div=document.getElementById("root");

createRoot(div).render(
    <BrowserRouter>
     <App/>
    </BrowserRouter>
)