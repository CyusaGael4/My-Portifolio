"use client";
import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const form = event.currentTarget; if (!form.checkValidity()) { setStatus("Please complete every field."); return; } setStatus("Thanks — your message is ready to send. Please use email for a direct reply."); form.reset(); }
  return <form className="contact-form" onSubmit={submit} noValidate><label>Name<input name="name" required placeholder="Your name" /></label><label>Email<input name="email" type="email" required placeholder="you@example.com" /></label><label>Message<textarea name="message" required placeholder="Tell me about your project" /></label><button className="button" type="submit">Send message</button>{status && <p className="form-note" role="status">{status}</p>}</form>;
}
