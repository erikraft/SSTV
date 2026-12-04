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

console.log('%cEspere!', 'color: #ff5252; font-size: 2rem; font-weight: 700; font-family: monospace;');

console.log('%cO Console do navegador é uma ferramenta de desenvolvimento. Não cole códigos enviados por terceiros para desbloquear funções, corrigir erros ou validar contas.', 'color: #757575; font-size: 0.875rem; line-height: 1.6; max-width: 60ch;');

console.log('%cErikrafT nunca solicitará que você cole scripts ou comandos aqui.', 'color: #cccccc; font-size: 0.875rem; line-height: 1.6; max-width: 60ch;');

console.log('%cSaiba mais / Learn more: https://tool.erikraft.com/selfxss.html', 'color: #4da3ff; font-size: 0.875rem; text-decoration: underline;');

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}

