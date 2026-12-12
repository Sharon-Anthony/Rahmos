"use client";
import { useEffect, useRef, useState } from "react";

export function RefrensForm() {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(600);

  useEffect(() => {
    const timer = setInterval(() => {
      const body = ref.current?.contentDocument?.body;
      if (body) setHeight(Math.max(600, body.scrollHeight));
    }, 500);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <iframe
        ref={ref}
        src="/refrens-form.html"
        title="Enquiry form"
        style={{ width: "100%", height, border: 0 }}
      />
      <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "0.75rem" }}>
        This site is protected by reCAPTCHA.
      </p>
    </>
  );
}