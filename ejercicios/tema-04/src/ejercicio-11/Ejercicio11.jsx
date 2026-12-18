import { useState } from "react";
import DOMPurify from "dompurify";

// texto "del usuario" con HTML malicioso dentro
const BIO_PELIGROSA = 'Hola, soy Ada <b>la mejor</b> <img src=x onerror="alert(1)">';

// 1) JSX escapa lo que interpolas: se ve como texto literal, nada se ejecuta
export function BioSegura({ texto }) {
  return <p>{texto}</p>;
}

// 2) VULNERABLE: inyecta el HTML tal cual y el onerror se ejecuta (alert) al fallar la imagen
export function BioVulnerable({ texto }) {
  return <p dangerouslySetInnerHTML={{ __html: texto }} />;
}

// 3) saneada: DOMPurify quita el onerror y deja las etiquetas inofensivas (la <b>)
export function BioSaneada({ texto }) {
  return <p dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(texto) }} />;
}

export default function Ejercicio11() {
  return (
    <section>
      <h2>XSS y donde vive el token</h2>
      <h3>1 · Interpolada con JSX (segura)</h3>
      <BioSegura texto={BIO_PELIGROSA} />
      <h3>2 · dangerouslySetInnerHTML sin sanear (vulnerable)</h3>
      <p className="ayuda">Al pintarse esta variante se dispara el alert(1): es el XSS.</p>
      <BioVulnerableConAviso />
      <h3>3 · Con DOMPurify (arreglada)</h3>
      <BioSaneada texto={BIO_PELIGROSA} />
    </section>
  );
}

// no monto la vulnerable por defecto para que no salte el alert al abrir el ejercicio
function BioVulnerableConAviso() {
  const [ver, setVer] = useState(false);
  return ver ? <BioVulnerable texto={BIO_PELIGROSA} /> : <button onClick={() => setVer(true)}>Pintar la variante vulnerable</button>;
}
