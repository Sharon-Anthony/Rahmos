// "use client";
// import { useEffect, useRef, useState } from "react";

// const SRC = "https://assets.refrens.com/venus/venera.1.4.3.js";
// const FORM_URL = "https://www.refrens.com/app/forms/6b1a75f124f2b700120b5cfc";

// export function RefrensForm() {
//   const host = useRef<HTMLDivElement>(null);
//   const [failed, setFailed] = useState(false);

//   useEffect(() => {
//     const el = host.current;
//     if (!el) return;
//     let cancelled = false;
//     let attempt = 0;
//     let timer: ReturnType<typeof setTimeout>;

//     const mount = () => {
//       el.innerHTML = "";

//       const form = document.createElement("div");
//       form.className = "refrens-contact-form refrens-contact-form--boxed";
//       form.setAttribute("data-url-key", "rahmos-consultancies-fzc-llc");
//       form.setAttribute("data-form-key", "6b1a75f124f2b700120b5cfc");
//       form.setAttribute("data-render-type", "inline");
//       el.appendChild(form);

//       const script = document.createElement("script");
//       script.src = `${SRC}?r=${Date.now()}`;
//       script.async = true;
//       el.appendChild(script);

//       timer = setTimeout(() => {
//         if (cancelled) return;
//         const rendered =
//           !form.isConnected || form.childNodes.length > 0 || !!form.shadowRoot;
//         if (rendered) return;
//         attempt += 1;
//         if (attempt < 3) mount();
//         else setFailed(true);
//       }, 3000);
//     };

//     mount();
//     return () => {
//       cancelled = true;
//       clearTimeout(timer);
//       el.innerHTML = "";
//     };
//   }, []);

//   return (
//     <>
//       <div ref={host} style={{ minHeight: "12rem" }} />
//       {failed && (
//         <p role="alert" style={{ marginTop: "0.75rem" }}>
//           The form did not load.{" "}
//           <a href={FORM_URL} target="_blank" rel="noopener noreferrer">Open it here</a>{" "}
//           or <a href="" onClick={(e) => { e.preventDefault(); window.location.reload(); }}>reload the page</a>.
//         </p>
//       )}
//       <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "0.75rem" }}>
//         This site is protected by reCAPTCHA.
//       </p>
//     </>
//   );
// }



"use client";
import { useEffect } from "react";

export function RefrensForm() {
  useEffect(() => {
    const s = document.createElement("script");
    s.src = "https://assets.refrens.com/venus/venera.1.4.3.js";
    s.async = true;
    document.body.appendChild(s);
    return () => { s.remove(); };
  }, []);

return (
  <>
    <div
      className="refrens-contact-form refrens-contact-form--boxed"
      data-url-key="rahmos-consultancies-fzc-llc"
      data-form-key="6b1a75f124f2b700120b5cfc"
      data-render-type="inline"
    />
<p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "0.75rem" }}>
  This site is protected by reCAPTCHA.
</p>
  </>
);
}