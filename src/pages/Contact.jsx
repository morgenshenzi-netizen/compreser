import { useState } from "react";
import Hero from "../components/Hero.jsx";
import { CheckIcon } from "../icons.jsx";
import { CONTACT_EMAIL, CONTACT_FORM_URL } from "../config.js";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState({ phase: "idle", error: "", mail: false }); // idle | sending | sent | error
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setState({ phase: "sending", error: "", mail: false });
    try {
      if (CONTACT_FORM_URL) {
        // a free form service (Formspree, Web3Forms ...) delivers the message to your inbox
        const r = await fetch(CONTACT_FORM_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
        if (!r.ok) throw new Error("The message could not be sent. Please try again.");
        setState({ phase: "sent", error: "", mail: false });
      } else {
        // no server: open the visitor's own mail app with the message filled in
        const subject = encodeURIComponent(`Compreser message from ${form.name}`);
        const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`);
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        setState({ phase: "sent", error: "", mail: true });
      }
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setState({ phase: "error", error: err.message || "The message could not be sent.", mail: false });
    }
  };

  return (
    <>
      <Hero className="page-hero" wave="light">
        <h1>Contact</h1>
        <p className="page-sub">Questions, ideas or problems? Send us a message</p>
      </Hero>

      <div className="sky-fade">
        <main className="wrap contact-wrap">
          <section className="wcard contact-card">
            {state.phase === "sent" ? (
              <div className="sent">
                <span><CheckIcon size={34} /></span>
                <h3>{state.mail ? "Your mail app should open" : "Message sent"}</h3>
                <p>{state.mail ? "Your message is ready there. Press Send in your mail app to deliver it." : "Thank you! We will get back to you soon."}</p>
                <button className="send-btn" onClick={() => setState({ phase: "idle", error: "", mail: false })}>Send another</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submit}>
                <label>Name
                  <input value={form.name} onChange={set("name")} required maxLength={100} placeholder="your name" />
                </label>
                <label>Email
                  <input type="email" value={form.email} onChange={set("email")} required maxLength={150} placeholder="you@gmail.com" />
                </label>
                <label>Message
                  <textarea value={form.message} onChange={set("message")} required rows={6} maxLength={4000} placeholder="How can we help" />
                </label>
                {state.phase === "error" && <p className="inline-error">{state.error}</p>}
                <button className="send-btn" type="submit" disabled={state.phase === "sending"}>
                  {state.phase === "sending" ? "Sending..." : "Send message"}
                </button>
              </form>
            )}
          </section>
        </main>
      </div>
    </>
  );
}
