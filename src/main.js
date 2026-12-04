import "./styles.css";
import { initCookieConsent } from "./cookieConsent.js";
initCookieConsent();
import "./theme.js";
import "./quality-ui.js";
import "./decoder.js";
import "./encoder.js";
import "./encoder.css";
import "./microphone.css";
import "./audio-player.js";

/* Anti-self-XSS warning for the browser developer console. */
(() => {
  const helpUrl = new URL("/selfxss.html", window.location.origin).href;
  console.warn("%cPARE! / STOP!", "background:#b42318;color:#fff;font-weight:800;padding:4px 8px;border-radius:3px;");
  console.warn(
    "O Console do navegador é uma ferramenta de desenvolvimento. Não cole códigos enviados por terceiros para desbloquear funções, corrigir erros ou validar contas. ErikrafT nunca solicitará que você cole scripts ou comandos aqui.\n" +
    "The browser console is a developer tool. Never paste code provided by someone else to unlock features, fix errors, or verify accounts. ErikrafT will never ask you to paste scripts or commands here.\n" +
    "Saiba mais / Learn more: " + helpUrl
  );
})();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}

