import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowIcon } from "../components/shared.jsx";

import ContactIcon from "../components/ContactIcon.jsx";

const contactMethods = [
  {
    label: "Email",
    value: "kushalahsan@gmail.com",
    href: "mailto:kushalahsan@gmail.com",
    detail: "For introductions, ideas, and longer notes",
    icon: "email",
  },
  {
    label: "Phone",
    value: "01712211284",
    href: "tel:+8801712211284",
    detail: "Bangladesh · direct contact",
    icon: "phone",
  },
  {
    label: "LinkedIn",
    value: "Connect professionally",
    href: "https://www.linkedin.com/in/ahsanhabibkushal/",
    detail: "Academic and professional conversations",
    icon: "linkedin",
  },
  {
    label: "ResearchGate",
    value: "View my research profile",
    href: "https://www.researchgate.net/profile/H-M-Kushal?ev=hdr_xprf",
    detail: "Research interests and academic work",
    icon: "researchgate",
  },
  {
    label: "GitHub",
    value: "Explore my code",
    href: "https://github.com/AhsanCS64",
    detail: "Projects, experiments, and source",
    icon: "github",
  },
  {
    label: "Hugging Face",
    value: "Archmage64",
    href: "https://huggingface.co/Archmage64",
    detail: "Models, datasets, and ML experiments",
    icon: "huggingface",
  },
  {
    label: "Beecrowd",
    value: "AhsanHabib.NCS-12",
    href: "https://judge.beecrowd.com/en/profile/790377",
    detail: "Algorithm practice and problem-solving progress",
    icon: "beecrowd",
  },
  {
    label: "YouTube",
    value: "Visit my channel",
    href: "https://www.youtube.com/@kushalahsan1931",
    icon: "youtube",
  },
  {
    label: "Facebook",
    value: "View my profile",
    href: "https://www.facebook.com/kushol.ahsanhabib.7",
    icon: "facebook",
  },
];

const conversationTopics = [
  {
    number: "01",
    title: "Research & graduate study",
    copy: "Research questions, supervision, and academic opportunities.",
    value: "Research & graduate study",
  },
  {
    number: "02",
    title: "Software & product work",
    copy: "Thoughtful web applications, engineering, and collaboration.",
    value: "Software & product work",
  },
  {
    number: "03",
    title: "AI / machine learning",
    copy: "Model experiments, intelligent systems, and Bangla NLP.",
    value: "AI / machine learning",
  },
];

const topicOptions = [
  ...conversationTopics.map(({ value }) => value),
  "Something else",
];

export default function ContactPage() {
  const reduceMotion = useReducedMotion();
  const [selectedTopic, setSelectedTopic] = useState("");
  const [formMessage, setFormMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const topic = formData.get("topic");
    const message = formData.get("message");
    const subject = `Portfolio inquiry — ${topic}`;
    const body = [
      `Hi Ahsan,`,
      "",
      message,
      "",
      `Name: ${name}`,
      `Reply to: ${email}`,
      `Topic: ${topic}`,
    ].join("\n");

    window.location.href = `mailto:kushalahsan@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormMessage("Your email app should open with a draft. If it doesn't, email kushalahsan@gmail.com directly.");
  }

  function chooseTopic(topic) {
    setSelectedTopic(topic);
    document.getElementById("contact-form")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });
  }

  return (
    <div className="contact-page">
      <section className="contact-hub folio-wrap" id="contact-options">
        <header className="case-head">
          <h1>Get in touch</h1>
          <p>Have a project or research question in mind? Email me at <a href="mailto:kushalahsan@gmail.com">kushalahsan@gmail.com</a> or choose a channel below.</p>
          <a className="folio-button green contact-draft-link" href="#contact-form">Draft an email <ArrowIcon /></a>
        </header>
        <div className="contact-hub__grid">
          <div className="contact-methods" aria-label="Direct contact methods">
            {contactMethods.map((method, index) => (
              <motion.a
                className="contact-method"
                href={method.href}
                key={method.label}
                target={method.href.startsWith("http") ? "_blank" : undefined}
                rel={method.href.startsWith("http") ? "noreferrer" : undefined}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.06 }}
              >
                <span className={`contact-method__mark contact-method__mark--${method.icon}`} aria-hidden="true">
                  <ContactIcon type={method.icon} />
                </span>
                <span className="contact-method__copy">
                  <small>{method.label}</small>
                  <strong>{method.value}</strong>
                  <span>{method.detail}</span>
                </span>
                <ArrowIcon diagonal={method.href.startsWith("http")} />
              </motion.a>
            ))}
            <div className="contact-methods__foot">
              <span className="contact-methods__pulse" aria-hidden="true" />
              <span>Based in Dhaka, Bangladesh</span>
              <span>UTC +06:00</span>
            </div>
          </div>

          <motion.form
            className="contact-form"
            id="contact-form"
            onSubmit={handleSubmit}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55 }}
          >
            <div className="contact-form__heading">
              <div>
                <p className="eyebrow">Email draft</p>
                <h2>Tell me about it</h2>
              </div>
              <span className="contact-form__stamp" aria-hidden="true">AH<br />↗</span>
            </div>
            <p className="contact-form__note">This form creates an email draft on your device. It doesn’t store or send your information from this website.</p>
            <div className="contact-form__row">
              <label>
                <span>Your name</span>
                <input autoComplete="name" name="name" placeholder="How should I address you?" required />
              </label>
              <label>
                <span>Your email</span>
                <input autoComplete="email" name="email" placeholder="you@example.com" required type="email" />
              </label>
            </div>
            <label>
              <span>What’s on your mind?</span>
              <select
                name="topic"
                onChange={(event) => setSelectedTopic(event.target.value)}
                required
                value={selectedTopic}
              >
                <option disabled value="">Choose a conversation</option>
                {topicOptions.map((topic) => <option key={topic} value={topic}>{topic}</option>)}
              </select>
            </label>
            <label>
              <span>A few details</span>
              <textarea name="message" placeholder="Share a little context, a question, or what you have in mind..." required rows="4" />
            </label>
            <div className="contact-form__submit-row">
              <button type="submit" className="folio-button green">Prepare email <ArrowIcon /></button>
              <span>Opens your default email app</span>
            </div>
            <p className="contact-form__status" role="status" aria-live="polite">{formMessage}</p>
          </motion.form>
        </div>
      </section>

      <section className="contact-topics">
        <div className="page-wrap">
          <div className="contact-topics__heading">
            <p className="eyebrow">A few possible threads</p>
            <h2>There’s room for<br /><em>the unexpected, too.</em></h2>
          </div>
          <div className="contact-topics__grid">
            {conversationTopics.map((topic) => (
              <article className="contact-topic" key={topic.number}>
                <span className="contact-topic__number">{topic.number} / TOPIC</span>
                <h3>{topic.title}</h3>
                <p>{topic.copy}</p>
                <button type="button" onClick={() => chooseTopic(topic.value)}>
                  Start here <ArrowIcon />
                </button>
              </article>
            ))}
          </div>
          <p className="contact-topics__aside">Not sure where your idea fits? Choose “Something else” in the message builder.</p>
        </div>
      </section>
    </div>
  );
}
