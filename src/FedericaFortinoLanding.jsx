import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Instagram,
  Facebook,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  PartyPopper,
  Handshake,
  HeartHandshake,
  Megaphone,
  Users,
  CalendarDays,
  Share2,
} from "lucide-react";

/**
 * Federica Fortino – Landing (Bootstrap, mobile-first)
 * Failover form: tries multiple endpoints → if all fail, shows WhatsApp / mailto fallback.
 */

const CONFIG = {
  name: "Federica Fortino",
  role: "Capolista – Partito Democratico",
  electionDates: ["23 novembre 2025", "24 novembre 2025"],
  electionISOStart: "2025-11-23",
  location: "Campania",
  tagline: "L’entusiasmo di costruire insieme .. per la Campania",
  site: "https://federicafortino.it",
  whatsapp: "+39 388 653 2548",
  email: "federica-fortino@libero.it",
  phone: "+39 388 653 2548",
  address: "Nocera Inferiore, Campania",
  hero: "/fede.jpg",
  logoPd: "/pd.png",
  socials: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/fedeforty/",
      icon: Instagram,
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/federicafortino90",
      icon: Facebook,
    },
  ],
  priorities: [
    { icon: PartyPopper, title: "Lavoro & Giovani" },
    { icon: HeartHandshake, title: "Sanità vicina" },
    { icon: Megaphone, title: "Diritti & Partecipazione" },
    { icon: Users, title: "Impresa & Innovazione" },
  ],
  events: [],
  videoUrl: null,
  videoPoster: null,
  formEndpoints: [
  () => "https://formspree.io/f/manlepqk",  // Usa solo FormSpree
],


};

function useCountdown(toISO) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const i = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(i);
  }, []);
  const target = useMemo(() => new Date(`${toISO}T00:00:00`), [toISO]);
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return { days, hours, mins, secs };
}

export default function FedericaFortinoLanding() {
  const countdown = useCountdown(CONFIG.electionISOStart);
  return (
    <div className="bg-dark text-white min-vh-100 position-relative">
      <style>{`
        .form-control::placeholder { color: rgba(255,255,255,.65) !important; opacity:1; }
        textarea::placeholder { color: rgba(255,255,255,.65) !important; }
        .backdrop-blur { backdrop-filter: blur(8px); }
        /* navbar: hide items on mobile (xs) */
        .ff-nav { gap: .25rem; }
        .ff-nav .nav-link { padding: .25rem .5rem; }
        .ff-nav, .ff-cta { display: none !important; }
        @media (min-width: 576px) { .ff-nav, .ff-cta { display: flex !important; } }
        /* Badge hero responsive */
.ff-badge{
  white-space: normal;        /* consente l'andata a capo */
  line-height: 1.2;
}
@media (max-width: 575.98px){
  .ff-badge{
    display: inline-block;    /* evita il no-wrap dell'inline-flex */
    font-size: .72rem;        /* più compatto su XS */
    padding: .35rem .5rem;
  }
}

      `}</style>
      <NoiseBg />
      <NavBar />
      <Hero countdown={countdown} />
      <SectionDivider />
      <Priorities />
      {CONFIG.events && CONFIG.events.length > 0 && <Events />}
      <ShareAndQR />
      <Bio />
      <CtaFailover />
      <Footer />
    </div>
  );
}

function NavBar() {
  return (
    <nav className="navbar navbar-dark bg-dark bg-opacity-75 sticky-top border-bottom border-light-subtle backdrop-blur">
      <div className="container d-flex justify-content-between align-items-center">
        <a className="navbar-brand d-flex align-items-center gap-2" href="#">
          <img
            src={CONFIG.logoPd}
            alt="PD"
            width="32"
            height="32"
            className="rounded-circle border border-1 border-white-25"
          />
          <div className="lh-1">
            <small className="text-white-50 text-uppercase">
              {CONFIG.role}
            </small>
            <div className="fw-bold text-white small">{CONFIG.name}</div>
          </div>
        </a>
        <ul className="navbar-nav ff-nav ms-auto mb-0 flex-row align-items-center">
          <li className="nav-item">
            <a className="nav-link small" href="#priorita">
              Priorità
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link small" href="#bio">
              Chi sono
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link small" href="#contatti">
              Contatti
            </a>
          </li>
        </ul>
        <div className="ff-cta ms-2">
          <a
            className="btn btn-success btn-sm fw-semibold d-inline-flex align-items-center gap-1"
            href="#sostieni"
          >
            Partecipa <ChevronRight size={14} />
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero({ countdown }) {
  return (
    <section className="py-5 py-md-6 position-relative overflow-hidden">
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            "radial-gradient(40% 35% at 0% 0%, rgba(16,185,129,.18), transparent 60%)," +
            "radial-gradient(38% 36% at 100% 0%, rgba(244,63,94,.16), transparent 60%)",
          filter: "blur(48px)",
          zIndex: 0,
        }}
      />
      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row align-items-center g-4">
          <div className="col-md-6">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="badge text-bg-dark border border-light-subtle text-uppercase ff-badge"
            >
              <CalendarDays size={16} className="me-1" />
              {/* Desktop/tablet: tutto su una riga */}
              <span className="d-none d-sm-inline">
                Elezioni Regionali Campania · {CONFIG.electionDates.join(" – ")}
              </span>
              {/* Mobile: titolo e date su due righe */}
              <span className="d-inline d-sm-none">
                Elezioni Reg. Campania
                <br />
                {CONFIG.electionDates.join(" – ")}
              </span>
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="display-6 fw-bold text-white mt-3"
            >
              {CONFIG.name}
            </motion.h1>
            <p className="lead text-light">{CONFIG.tagline}</p>
            <div className="d-flex flex-wrap gap-2 mt-3">
              {CONFIG.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="btn btn-outline-light btn-sm d-inline-flex align-items-center gap-2"
                >
                  {React.createElement(s.icon, { size: 18 })}
                  <span className="text-white">{s.label}</span>
                </a>
              ))}
            </div>

            <div
              className="row row-cols-4 g-2 mt-3 mt-md-4"
              style={{ maxWidth: 520 }}
            >
              <Stat label="Giorni" value={countdown.days} />
              <Stat label="Ore" value={countdown.hours} />
              <Stat label="Min" value={countdown.mins} />
              <Stat label="Sec" value={countdown.secs} />
            </div>
          </div>
          <div className="col-md-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card bg-dark border-light-subtle overflow-hidden shadow-lg"
            >
              <img
                src={CONFIG.hero}
                alt={CONFIG.name}
                className="img-fluid"
                style={{ aspectRatio: "3 / 4", objectFit: "cover" }}
              />
              <div
                className="card-img-overlay d-flex flex-column justify-content-end p-3 p-md-4"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,.55), transparent 60%)",
                }}
              >
                <div className="d-flex gap-2 flex-wrap">
                  <span className="badge text-bg-dark border border-light-subtle d-inline-flex align-items-center gap-1">
                    <MapPin size={16} /> {CONFIG.address}
                  </span>
                  <span className="badge text-bg-dark border border-light-subtle d-inline-flex align-items-center gap-1">
                    Capolista PD
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div className="col">
      <div className="border border-light-subtle rounded-3 text-center p-2">
        <div className="fs-2 fw-bold text-white">
          {String(value).padStart(2, "0")}
        </div>
        <div className="text-uppercase small text-white-50">{label}</div>
      </div>
    </div>
  );
}

function SectionDivider() {
  return (
    <div className="container">
      <hr className="border-secondary opacity-25" />
    </div>
  );
}

function Priorities() {
  return (
    <section id="priorita" className="py-5">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="h2 fw-bold text-white"
        >
          Le mie priorità per la {CONFIG.location}
        </motion.h2>
        <p className="text-white-50">
          Un programma concreto che unisce competitività, equità e
          sostenibilità...
        </p>
        <div className="row g-3 g-md-4 mt-2">
          {CONFIG.priorities.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="col-12 col-sm-6 col-lg-3"
            >
              <div className="card bg-dark h-100 border-light-subtle">
                <div className="card-body">
                  <div className="d-flex align-items-start gap-2">
                    {React.createElement(p.icon, { size: 22 })}
                    <div>
                      <h3 className="h6 fw-semibold text-white mb-1">
                        {p.title}
                      </h3>
                      <p className="small text-white-50 mb-0">{p.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Events() {
  return null;
}

function ShareAndQR() {
  const url = CONFIG.site;
  const share = async () => {
    const text = `${CONFIG.name} – ${CONFIG.role}\n${CONFIG.tagline}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: CONFIG.name, text, url });
      } catch (e) {}
    } else {
      try {
        await navigator.clipboard.writeText(url);
        alert("Link copiato! Grazie per la condivisione.");
      } catch (e) {}
    }
  };
}

function Bio() {
  return (
    <section id="bio" className="py-5">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="h2 fw-bold text-white"
        >
          Chi sono
        </motion.h2>
        <div className="row g-4 mt-1">
          <div className="col-md-8">
            <div className="card bg-dark border-light-subtle">
              <div className="card-body position-relative overflow-hidden">
  {/* Effetto sfondo radiale e glow */}
  <div className="position-absolute top-0 start-0 w-100 h-100" style={{
    background:
      "radial-gradient(circle at 20% 30%, rgba(16,185,129,.12), transparent 60%)," +
      "radial-gradient(circle at 80% 70%, rgba(244,63,94,.12), transparent 60%)",
    zIndex: 0,
  }} />

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
    className="position-relative"
    style={{ zIndex: 1 }}
  >
   
<p className="fs-5 text-light">
  Sono <strong className="text-white">Federica Fortino</strong>, candidata capolista per il <strong>Partito Democratico</strong> 
  alle elezioni regionali della <strong>Campania</strong>. Credo in una politica fatta di ascolto, partecipazione e rispetto, 
  dove ogni voce conta.
</p>

<p className="text-light">
  Negli ultimi anni ho lavorato su progetti di <strong>sviluppo locale</strong>, <strong>innovazione</strong> e 
  <strong>inclusione sociale</strong>, collaborando con enti pubblici, imprese e associazioni. Ho promosso iniziative per i 
  <strong>giovani</strong>, sostenuto l’<strong>imprenditorialità femminile</strong> e valorizzato il patrimonio <strong>ambientale</strong> 
  e <strong>culturale</strong> della nostra regione.
</p>

<p className="text-light">
  “Credo in una Campania che guarda al futuro senza lasciare indietro nessuno.”
</p>

<p className="text-light">
  La mia candidatura nasce dal desiderio di mettere a disposizione l’esperienza maturata sul campo per costruire una Campania più 
  equa, sostenibile e innovativa. Insieme possiamo trasformare le idee in azioni concrete e dare nuova energia alla nostra comunità, 
  portando in Regione Campania la voce dei giovani, delle donne e degli uomini del territorio, per un progetto condiviso.
</p>

<p className="text-light">
  Attualmente sono Assessore alle Politiche Sociali, Terzo Settore e Pubblica Istruzione di Nocera Inferiore, Presidente provinciale 
  del PD di Salerno, componente dell’Assemblea Regionale e Nazionale del PD, ex Segretario provinciale dei Giovani Democratici 
  e Vice Coordinatore di ANCI Giovani Campania.
</p>

<div className="border-start border-success ps-3 my-4">
  <p className="lead text-white mb-0">
    “Credo in una <strong>Campania</strong> che guarda al futuro senza lasciare indietro nessuno.”
  </p>
</div>

    <p className="text-light">
      La mia candidatura nasce dal desiderio di mettere a disposizione l’esperienza maturata sul campo per costruire 
      una <strong>{CONFIG.location}</strong> più <strong>equa</strong>, <strong>sostenibile</strong> e <strong>innovativa</strong>.  
      Insieme possiamo trasformare le idee in azioni concrete e dare nuova energia alla nostra comunità.
    </p>

    <div className="mt-4 d-flex gap-3 flex-wrap">
      {CONFIG.socials.map((s) => (
        <a key={s.label} href={s.href} className="btn btn-outline-light btn-sm d-inline-flex align-items-center gap-2">
          {React.createElement(s.icon, { size: 18 })}<span>{s.label}</span>
        </a>
      ))}
    </div>
  </motion.div>
</div>

            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-dark border-light-subtle h-100">
              <div className="card-body">
                <div className="d-flex align-items-center gap-2">
                  <img
                    src={CONFIG.logoPd}
                    alt="PD"
                    width="40"
                    height="40"
                    className="rounded-circle"
                  />
                  <div className="fw-semibold text-white">Impegno</div>
                </div>
                <div className="mt-3 small text-white-50">
                  Campagna pulita e partecipata
                </div>
                <div className="mt-3 small d-grid gap-2 text-light">
                  <div className="d-flex align-items-center gap-2">
                    <Phone size={16} /> {CONFIG.phone}
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <Mail size={16} /> {CONFIG.email}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== CTA with Failover ===================== */
function CtaFailover() {
  const [status, setStatus] = useState("idle"); // idle | sending | ok | err
  const [msg, setMsg] = useState("");
  const [lastPayload, setLastPayload] = useState(null);

  // --- timeout helper robusto
  async function fetchWithTimeout(url, options = {}, ms = 9000) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), ms);
    try {
      const res = await fetch(url, { ...options, signal: controller.signal, mode: "cors", credentials: "omit" });
      return res;
    } finally {
      clearTimeout(id);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setMsg("");

    // watchdog globale: se qualcosa resta appeso, dopo 12s scatta il fallback
    const watchdog = setTimeout(() => {
      if (status === "sending") {
        setStatus("err");
        setMsg("Invio non riuscito (timeout rete). Usa i contatti in pagina o i bottoni qui sotto.");
        const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
        setLastPayload(payload);
      }
    }, 12000);

    try {
      const to = (CONFIG.formEmail || CONFIG.email).trim();
      const endpoints = CONFIG.formEndpoints.map(fn => fn(to));

      let sent = false;
      let lastErr = null;
      let tried = [];

      for (const ep of endpoints) {
  try {
    const fd2 = new FormData(e.currentTarget);
    fd2.append("_subject", "Nuovo contatto dal sito Federica Fortino");
    fd2.append("_template", "table");
    fd2.append("_captcha", "false");
    fd2.append("_honey", "");

    const userEmail = (fd2.get("email") || "").toString().trim();
    const opts = { method: "POST", body: fd2, headers: {} };

    // Gestisci solo FormSpree
    if (ep.includes("formspree.io")) {
      opts.headers["Accept"] = "application/json";
      if (userEmail) fd2.append("_replyto", userEmail);
    }

    // Fetch per FormSpree
    const res = await fetchWithTimeout(ep, opts, 9000);
    const ct = (res.headers.get("content-type") || "").toLowerCase();

    let ok = res.ok;
    if (ct.includes("application/json")) {
      let data = {};
      try { data = await res.json(); } catch {}
      ok = ok || data.success === true || data.success === "true" || data.ok === true;
    }

    if (ok) { sent = true; break; }
    tried.push(ep);
    lastErr = new Error("Endpoint non ha confermato il successo");
  } catch (err) {
    tried.push(ep);
    lastErr = err;
    continue;
  }
}


      if (sent) {
        setStatus("ok");
        setMsg("Grazie! Ti ricontatteremo presto.");
        e.currentTarget.reset();
        return;
      }

      // Fallback: mostra WhatsApp / Email
      const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
      setLastPayload(payload);

      const hint = tried.some(u => u.includes("formsubmit.co"))
        ? "Possibile problema di rete/CORS su FormSubmit."
        : "Servizi di invio temporaneamente non disponibili.";
      setStatus("err");
      setMsg(`Invio non riuscito. ${hint} Usa i contatti presenti in pagina.`);
    } finally {
      clearTimeout(watchdog); // qualunque cosa accada, spegni il watchdog
    }
  }

  const waHref = React.useMemo(() => {
    if (!lastPayload) return null;
    const text =
      `Ciao, vorrei partecipare alla campagna.%0A` +
      `Nome: ${encodeURIComponent(lastPayload.nome || "")}%0A` +
      `Email: ${encodeURIComponent(lastPayload.email || "")}%0A` +
      `Telefono: ${encodeURIComponent(lastPayload.telefono || "")}%0A` +
      `Messaggio: ${encodeURIComponent(lastPayload.messaggio || "")}`;
    const phone = CONFIG.whatsapp.replace(/[^0-9]/g, "");
    return `https://wa.me/${phone}?text=${text}`;
  }, [lastPayload]);

  const mailHref = React.useMemo(() => {
    if (!lastPayload) return null;
    const subject = encodeURIComponent("Contatto dal sito – Partecipazione campagna");
    const body = encodeURIComponent(
      `Nome: ${lastPayload.nome || ""}\nEmail: ${lastPayload.email || ""}\nTelefono: ${lastPayload.telefono || ""}\n\nMessaggio:\n${lastPayload.messaggio || ""}`
    );
    return `mailto:${CONFIG.formEmail || CONFIG.email}?subject=${subject}&body=${body}`;
  }, [lastPayload]);

  return (
    <section id="sostieni" className="py-5">
      <div className="container">
        <div className="card bg-dark border-light-subtle overflow-hidden position-relative">
          <div className="position-absolute top-0 start-0 translate-middle rounded-circle" style={{ width: 220, height: 220, background: 'rgba(16,185,129,.18)', filter: 'blur(40px)' }} />
          <div className="position-absolute bottom-0 end-0 translate-middle rounded-circle" style={{ width: 220, height: 220, background: 'rgba(244,63,94,.18)', filter: 'blur(40px)' }} />
          <div className="card-body position-relative">
            <div className="row g-4 align-items-center">
              <div className="col-lg-8">
                <h3 className="h2 fw-bold text-white">Contattami</h3>
                <p className="text-white-50">Se l'invio standard ha problemi, mandare un'email individualmente a federica-fortino@libero.it</p>
                <form onSubmit={handleSubmit} noValidate>
                  <div className="row g-2">
                    <div className="col-sm-6">
                      <input name="nome" required placeholder="Nome e cognome" className="form-control bg-dark text-white border-light-subtle" />
                    </div>
                    <div className="col-sm-6">
                      <input name="email" required type="email" placeholder="Email" className="form-control bg-dark text-white border-light-subtle" />
                    </div>
                    <div className="col-12">
                      <input name="telefono" inputMode="tel" pattern="[+0-9\\s()-]{6,}" placeholder="Telefono (opzionale)" className="form-control bg-dark text-white border-light-subtle" />
                    </div>
                    <div className="col-12">
                      <textarea name="messaggio" rows={3} placeholder="Come vuoi aiutarci? (opzionale)" className="form-control bg-dark text-white border-light-subtle" />
                    </div>
                    <input type="hidden" name="_next" value={`${CONFIG.site}/thanks.html`} />
                    <div className="col-12 d-grid d-sm-block">
                      <button type="submit" disabled={status === 'sending'} className="btn btn-light d-inline-flex align-items-center gap-2">
                        {status === 'sending' ? 'Invio…' : 'Invia'} <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                </form>

                {msg && (
                  <div className={`mt-3 alert ${status === 'ok' ? 'alert-success' : 'alert-danger'}`} role="status" aria-live="polite">
                    {msg}
                  </div>
                )}
                {status === 'err' && lastPayload && (
                  <div className="mt-3 d-grid d-sm-flex gap-2">
                    {waHref && <a className="btn btn-success" href={waHref}>Invia via WhatsApp</a>}
                    {mailHref && <a className="btn btn-outline-light" href={mailHref}>Invia via Email</a>}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contatti" className="pt-4 pb-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-5">
            <div className="d-flex align-items-center gap-2">
              <img
                src={CONFIG.logoPd}
                alt="PD"
                width="36"
                height="36"
                className="rounded-circle border border-1 border-white-25"
              />
              <div className="lh-1">
                <small className="text-white-50 text-uppercase">
                  {CONFIG.role}
                </small>
                <div className="fw-bold text-white">{CONFIG.name}</div>
              </div>
            </div>
            <p className="text-white-50 mt-2 mb-0">{CONFIG.tagline}</p>
          </div>
          <div className="col-md-3">
            <div className="fw-semibold text-white">Contatti</div>
            <div className="small text-white-50 mt-2 d-grid gap-1">
              <div className="d-flex align-items-center gap-2">
                <Phone size={16} /> {CONFIG.phone}
              </div>
              <div className="d-flex align-items-center gap-2">
                <Mail size={16} /> {CONFIG.email}
              </div>
              <div className="d-flex align-items-center gap-2">
                <MapPin size={16} /> {CONFIG.address}
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="fw-semibold text-white">Seguimi</div>
            <div className="d-flex flex-wrap gap-2 mt-2">
              {CONFIG.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="btn btn-outline-light btn-sm d-inline-flex align-items-center gap-2"
                >
                  {React.createElement(s.icon, { size: 16 })}
                  <span className="text-white">{s.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <hr className="border-secondary opacity-25 mt-4" />
        <div className="text-white-50 small">
          © {new Date().getFullYear()} {CONFIG.name}. Materiale
          politico-elettorale.
        </div>
      </div>
    </footer>
  );
}

function NoiseBg() {
  return (
    <div
      aria-hidden
      className="position-fixed top-0 start-0 w-100 h-100"
      style={{
        opacity: 0.06,
        zIndex: -1,
        backgroundImage:
          "radial-gradient(1px 1px at 20px 30px, white 1px, transparent 0), " +
          "radial-gradient(1px 1px at 40px 60px, white 1px, transparent 0), " +
          "radial-gradient(1px 1px at 60px 90px, white 1px, transparent 0)",
        backgroundSize: "120px 120px",
      }}
    />
  );
}
