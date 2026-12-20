import { useState } from "react";
import { ChevronDown, Copy, Check } from "lucide-react";
import { ArrowIcon, PageIntro } from "../components/shared.jsx";
import ContactIcon from "../components/ContactIcon.jsx";
import { contactMethods } from "../data/contact.js";

const email = contactMethods.find(method => method.icon === "email");
const phone = contactMethods.find(method => method.icon === "phone");
const profiles = contactMethods.filter(method => method.href.startsWith("https://"));

export default function ContactPage() {
  const [message, setMessage] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email.value);
      setMessage("Email address copied");
    } catch {
      setMessage("Select the address above to copy it manually.");
    }
  }

  function draftEmail(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(data.get("message"));
    window.location.href = `${email.href}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="inner-page">
      <div className="page-wrap connect" id="contact-options">
        <section>
          <PageIntro title={<>Get in <em>touch</em></>}
            copy="Email me about research, engineering roles or a project you’d like to build together." />
          <div className="direct-email">
            <a href={email.href}>{email.value}</a>
            <button type="button" aria-label="Copy email address" title="Copy email address" onClick={copyEmail}>
              {message === "Email address copied" ? <Check size={19} /> : <Copy size={19} />}
            </button>
          </div>
          <p role="status">{message}</p>
          <p className="direct-phone"><a href={phone.href}>{phone.value}</a> · Dhaka, Bangladesh (UTC+6)</p>
          <details id="contact-form" className="draft">
            <summary>Draft an email <ChevronDown size={18} aria-hidden="true" /></summary>
            <form onSubmit={draftEmail}>
              <label>Subject<input name="subject" required /></label>
              <label>Message<textarea name="message" rows="5" required /></label>
              <button className="folio-button green" type="submit">Open in email app <ArrowIcon diagonal /></button>
            </form>
          </details>
        </section>
        <nav className="profile-links" aria-label="Online profiles">
          {profiles.map(({ label, href, icon }) => (
            <a key={icon} href={href} target="_blank" rel="noreferrer">
              <ContactIcon type={icon} /> {label} <ArrowIcon diagonal />
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
