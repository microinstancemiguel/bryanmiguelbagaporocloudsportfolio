import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import photo from "./AIGoatman.jpg";
emailjs.init("vNfhSk7yAHwtaMihM");

const SKILLS = {
  "Cloud & Virtualization": [
    { name: "Microsoft Azure" },
    { name: "Azure Virtual Machine" },
    { name: "Azure RBAC" },
    { name: "Azure Entra ID" },
    { name: "Azure Multi-Region Architecture" },
    { name: "Blob Storage · Virtual Network · Monitor" },
  ],
  "Network Security & Cybersecurity": [
    { name: "Security Principles & Security Operations" },
    { name: "Incident Response" },
    { name: "Access Control" },
    { name: "Network Security & Network Administration" },
    { name: "Wireshark · Nmap / Zenmap" },
    { name: "System Hardening" },
  ],
  "Languages & Frameworks": [
    { name: "Python · JavaScript · HTML" },
    { name: "MySQL & MSSQL · Database Design" },
    { name: "ReactJS · NodeJS" },
  ],
  Tools: [
    { name: "Git & GitHub" },
    { name: "VSCode" },
    { name: "Cloudflare" },
    { name: "MS Office · Google Workspace" },
    { name: "XAMPP · Adobe Illustrator" },
  ],
};

const CERTS = [
  { title: "Civil Service Eligible (Professional Level)", org: "Civil Service Commission", year: "2025", status: "Eligible" },
  { title: "DICT Recognized Professional – Level 1", org: "Department of Information and Communications Technology", year: "2026", status: "Recognized" },
  { title: "Microsoft Certified: Azure Fundamentals (AZ-900)", org: "Microsoft", year: "2026", status: "Active" },
  { title: "Certified in Cybersecurity (CC)", org: "ISC2", year: "2026", status: "Active" },
  { title: "Certified LLM Security Professional (CLLMSP)", org: "Red Team Leaders", year: "2026", status: "Active" },
  { title: "Network Security", org: "Certiport — A Pearson VUE Business", year: "2026", status: "Active" },
  { title: "Databases", org: "Certiport — A Pearson VUE Business", year: "2025", status: "Active" },
];

const PROJECTS = [
  {
    title: "LinkNayan: Gym Management System with Air Quality Monitoring & Automated IoT Device",
    desc: "A capstone project for local gym communities: real-time monitoring and control of members, attendance, and air quality.",
    points: [
      "Full-stack platform on Node.js/Express and Socket.io, with Firebase/Firestore as the database and Cloudflare for secure remote access to the dashboard and device controls.",
      "ESP32 and ESP8266 microcontrollers track CO2, PM2.5, temperature, and humidity, triggering automated alerts when readings exceed set thresholds.",
      "Groq's Llama 3.3-70B generates environmental and operational recommendations.",
      "Dashboards for members, attendance, devices, and calendar, plus a QR-code member portal for check-in and facility access.",
    ],
    tech: "Node.js · Express · Socket.io · Firebase/Firestore · Cloudflare · ESP32/ESP8266 · Groq Llama 3.3-70B",
  },
  {
    title: "AI Media Checker (rAItify v1)",
    desc: "A Chrome extension that detects AI-generated text on any webpage, powered by Groq's Llama 4 Scout.",
    points: [
      "Analyzes webpage content and flags AI-generated text directly in the browser.",
      "Real-time text processing and API integration for instant AI-content analysis.",
      "Lightweight, intuitive interface for content verification and research.",
    ],
    tech: "JS Vanilla · Chrome Extension (Manifest V3) · Groq API Llama 4 Scout · Node.js · Git + GitHub · MutationObserver · Chrome Storage · Fetch API · Canvas API",
  },
  {
    title: "Linux Server Home Lab",
    desc: "A RHEL 8 virtual machine in VirtualBox running core network services.",
    points: [
      "Configured a local package repository.",
      "Set up network services including BIND DNS, DHCP, Apache HTTP Server, and a Squid proxy.",
    ],
    tech: "RHEL 8 · VirtualBox · BIND · DHCP · Apache · Squid",
  },
];

const NAV = ["About", "Projects", "Certificates", "Stack", "Contact"];

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [form, setForm] = useState({ from_name: "", from_email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setStatus(null);
  };

  const handleSubmit = async () => {
    const { from_name, from_email, message } = form;
    if (!from_name.trim() || !from_email.trim() || !message.trim()) {
      setStatus({ type: "error", text: "Please fill in name, email, and message." });
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      await emailjs.send("service_7bd4reo", "template_exv8jjo", form);
      setStatus({ type: "success", text: "Message sent. I'll get back to you soon." });
      setForm({ from_name: "", from_email: "", subject: "", message: "" });
    } catch {
      setStatus({ type: "error", text: "Something went wrong. Please email me directly." });
    } finally {
      setSending(false);
    }
  };

  return (
    <div style={{
      fontFamily: "'EB Garamond', 'Garamond', 'Times New Roman', serif",
      background: "#faf9f7",
      color: "#1a1a1a",
      minHeight: "100vh",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #faf9f7; }

        .nav-item {
          font-family: 'EB Garamond', serif;
          font-size: 13px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          cursor: pointer;
          color: #888;
          transition: color 0.2s;
          background: none;
          border: none;
          padding: 0;
        }
        .nav-item:hover { color: #1a1a1a; }
        .nav-item.active { color: #1a1a1a; }

        .rule { border: none; border-top: 1px solid #1a1a1a; margin: 0; }
        .rule-thin { border: none; border-top: 1px solid #ddd; margin: 0; }

        .skill-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          padding: 10px 0;
          border-bottom: 1px solid #eee;
          font-size: 15px;
        }
        .skill-row:last-child { border-bottom: none; }

        .cert-row {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 16px;
          align-items: baseline;
          padding: 14px 0;
          border-bottom: 1px solid #eee;
        }
        .cert-row:last-child { border-bottom: none; }

        .contact-link {
          color: #1a1a1a;
          text-decoration: none;
          border-bottom: 1px solid #1a1a1a;
          transition: opacity 0.2s;
        }
        .contact-link:hover { opacity: 0.5; }

        .form-input {
          font-family: 'EB Garamond', serif;
          font-size: 15px;
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid #ccc;
          padding: 8px 0;
          color: #1a1a1a;
          outline: none;
          transition: border-color 0.2s;
          border-radius: 0;
        }
        .form-input:focus { border-bottom-color: #1a1a1a; }
        .form-input::placeholder { color: #bbb; }
        textarea.form-input { resize: none; min-height: 90px; }

        .send-btn {
          font-family: 'EB Garamond', serif;
          font-size: 13px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          background: none;
          border: 1px solid #1a1a1a;
          color: #1a1a1a;
          padding: 10px 28px;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }
        .send-btn:hover:not(:disabled) { background: #1a1a1a; color: #faf9f7; }
        .send-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        .proj-toggle {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          width: 100%;
          padding: 22px 0;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          font-family: 'EB Garamond', serif;
        }
        .proj-toggle-icon {
          font-size: 22px;
          line-height: 1;
          color: #888;
          flex-shrink: 0;
          transition: color 0.18s;
        }
        .proj-toggle:hover .proj-toggle-icon { color: #1a1a1a; }

        @media (max-width: 640px) {
          .two-col { grid-template-columns: 1fr !important; }
          .hide-mobile { display: none !important; }
          .about-header { flex-direction: column !important; align-items: center !important; text-align: center !important; }
          .about-header .info-links { justify-content: center !important; }
          .about-header .info-titles { justify-content: center !important; }
          .form-two-col { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "#faf9f7",
        borderBottom: "1px solid #1a1a1a",
        padding: "14px 0",
      }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500 }}>
            Bryan Miguel Bagaporo
          </span>
          <div style={{ display: "flex", gap: 32 }}>
            {NAV.map(n => (
              <button key={n} className={`nav-item${active === n ? " active" : ""}`} onClick={() => scrollTo(n)}>
                {n}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main style={{ maxWidth: 800, margin: "0 auto", padding: "0 40px 80px" }}>

        {/* ABOUT */}
        <section id="About" style={{ paddingTop: 72, paddingBottom: 64 }}>
          <div
            className="about-header"
            style={{
              display: "flex",
              gap: 32,
              alignItems: "flex-start",
              marginBottom: 40,
              paddingBottom: 28,
              borderBottom: "2px solid #1a1a1a",
            }}
          >
            <img
              src={photo}
              alt="Bryan Miguel Bagaporo"
              style={{
                width: 140,
                height: 140,
                objectFit: "cover",
                borderRadius: 4,
                flexShrink: 0,
                border: "1px solid #ddd",
              }}
            />
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: 30, fontWeight: 500, letterSpacing: "0.04em", marginBottom: 10, lineHeight: 1.15 }}>
                Bryan Miguel Bagaporo, CC
              </h1>
              <div
                className="info-titles"
                style={{ fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: "#555", marginBottom: 12, display: "flex", flexWrap: "wrap", gap: "0 18px" }}
              >
                <span>Taguig City, Philippines</span>
                <span style={{ color: "#bbb" }}>·</span>
                <span>Student</span>
                <span style={{ color: "#bbb" }}>·</span>
                <span>Azure</span>
                <span style={{ color: "#bbb" }}>·</span>
                <span>Cloud Operations & Security</span>
                <span style={{ color: "#bbb" }}>·</span>
                <span>Civil Service Professional</span>
              </div>
              <div
                className="info-links"
                style={{ fontSize: 13, color: "#555", display: "flex", flexWrap: "wrap", gap: "0 18px" }}
              >
                <a href="mailto:bryanmiguelbagaporoclouds@gmail.com" className="contact-link">
                  bryanmiguelbagaporoclouds@gmail.com
                </a>
                <span style={{ color: "#bbb" }}>·</span>
                <a href="https://linkedin.com/in/bryan-miguel-bagaporo" target="_blank" rel="noreferrer" className="contact-link">
                  LinkedIn
                </a>
                <span style={{ color: "#bbb" }}>·</span>
                <a href="https://github.com/microinstancesmiguel" target="_blank" rel="noreferrer" className="contact-link">
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Education */}
          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 10, fontWeight: 500 }}>
              Education
            </h2>
            <hr className="rule" style={{ marginBottom: 16 }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8, alignItems: "baseline" }}>
              <div>
                <p style={{ fontSize: 16, fontWeight: 500, marginBottom: 3 }}>Adamson University</p>
                <p style={{ fontSize: 14, color: "#555", fontStyle: "italic", marginBottom: 3 }}>
                  Bachelor of Science in Information Technology
                </p>
                <p style={{ fontSize: 13, color: "#888" }}>
                  Network Infrastructure &amp; Data Security · College of Computing and Information Technology
                </p>
                <p style={{ fontSize: 13, color: "#555", marginTop: 3, fontStyle: "italic" }}>Dean&apos;s Lister (2025 – 2026)</p>
              </div>
              <div style={{ textAlign: "right", fontSize: 13, color: "#555", whiteSpace: "nowrap" }}>
                <p>Manila, PH</p>
                <p style={{ color: "#888", marginTop: 3 }}>Expected graduation · July 2027</p>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8, alignItems: "baseline", marginTop: 16 }}>
              <div>
                <p style={{ fontSize: 16, fontWeight: 500, marginBottom: 3 }}>Adamson University Senior High School</p>
                <p style={{ fontSize: 14, color: "#555", fontStyle: "italic", marginBottom: 3 }}>
                  Science, Technology, Engineering &amp; Mathematics
                </p>
                <p style={{ fontSize: 13, color: "#888" }}>Grade 11 (2020 – 2021) &amp; Grade 12 (2021 – 2022): With Honors</p>
              </div>
              <div style={{ textAlign: "right", fontSize: 13, color: "#555", whiteSpace: "nowrap" }}>
                <p>Manila, PH</p>
                <p style={{ color: "#888", marginTop: 3 }}>Graduated July 2022</p>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h2 style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 10, fontWeight: 500 }}>
              Summary
            </h2>
            <hr className="rule" style={{ marginBottom: 16 }} />
            <p style={{ fontSize: 15, lineHeight: 1.85, color: "#333" }}> BSIT student at Adamson University with a focus on network infrastructure and security. I enjoy working with cloud platforms, systems, and the tools that keep them secure and running. I like building practical things, from web apps to IoT and AI-powered tools, and I'm always learning something new. </p>
          </div>

          {/* Leadership */}
          <div style={{ marginTop: 40 }}>
            <h2 style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 10, fontWeight: 500 }}>
              Leadership Experience
            </h2>
            <hr className="rule" style={{ marginBottom: 16 }} />
            <p style={{ fontSize: 16, fontWeight: 500, marginBottom: 3 }}>Adamson University Mathematics Society</p>
            <p style={{ fontSize: 14, color: "#555", fontStyle: "italic", marginBottom: 8 }}>Environmental Director</p>
            <ul style={{ fontSize: 14, color: "#333", lineHeight: 1.7, paddingLeft: 18 }}>
              <li>Led a charity chess tournament that raised funds and awareness for stray dog welfare.</li>
              <li>Collaborated with officers and volunteers to plan academic, environmental, and student engagement events throughout the year.</li>
            </ul>
          </div>

          {/* Languages */}
          <div style={{ marginTop: 40 }}>
            <h2 style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 10, fontWeight: 500 }}>
              Languages
            </h2>
            <hr className="rule" style={{ marginBottom: 16 }} />
            <p style={{ fontSize: 15, color: "#333" }}>Filipino · English</p>
          </div>
        </section>

        <hr className="rule" />

        {/* PROJECTS */}
        <section id="Projects" style={{ paddingTop: 56, paddingBottom: 56 }}>
          <h2 style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 10, fontWeight: 500 }}>
            Projects
          </h2>
          <hr className="rule" style={{ marginBottom: 24 }} />

          <div>
            {PROJECTS.map((p, i) => {
              const isOpen = open === i;
              return (
                <div key={p.title} style={{ borderBottom: i < PROJECTS.length - 1 ? "1px solid #eee" : "none" }}>
                  <button
                    className="proj-toggle"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 16, fontWeight: 500, marginBottom: 4, color: "#1a1a1a" }}>{p.title}</p>
                      <p style={{ fontSize: 14, color: "#555", fontStyle: "italic" }}>{p.desc}</p>
                    </div>
                    <span className="proj-toggle-icon">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div style={{ paddingBottom: 22 }}>
                      <ul style={{ fontSize: 14, color: "#333", lineHeight: 1.7, paddingLeft: 18, marginBottom: 12 }}>
                        {p.points.map((t, j) => <li key={j}>{t}</li>)}
                      </ul>
                      <p style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888" }}>
                        {p.tech}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <hr className="rule" />

        {/* CERTIFICATES */}
        <section id="Certificates" style={{ paddingTop: 56, paddingBottom: 56 }}>
          <h2 style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 10, fontWeight: 500 }}>
            Certifications
          </h2>
          <hr className="rule" style={{ marginBottom: 0 }} />
          <div style={{ marginTop: 4 }}>
            {CERTS.map((c) => (
              <div key={c.title} className="cert-row">
                <div>
                  <p style={{ fontSize: 15, fontWeight: 500, marginBottom: 3 }}>{c.title}</p>
                  <p style={{ fontSize: 13, color: "#888", fontStyle: "italic" }}>{c.org}</p>
                </div>
                <div style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                  <p style={{ fontSize: 13, color: "#555", marginBottom: 3 }}>{c.year}</p>
                  <p style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888" }}>{c.status}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* STACK */}
        <section id="Stack" style={{ paddingTop: 56, paddingBottom: 56 }}>
          <h2 style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 10, fontWeight: 500 }}>
            Technical Stack
          </h2>
          <hr className="rule" style={{ marginBottom: 0 }} />
          {Object.entries(SKILLS).map(([cat, skills]) => (
            <div key={cat} style={{ marginTop: 28 }}>
              <p style={{ fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: "#888", marginBottom: 8 }}>
                {cat}
              </p>
              <div>
                {skills.map((s) => (
                  <div key={s.name} className="skill-row">
                    <span style={{ color: "#1a1a1a" }}>{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        <hr className="rule" />

        {/* CONTACT */}
        <section id="Contact" style={{ paddingTop: 56, paddingBottom: 32 }}>
          <h2 style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 10, fontWeight: 500 }}>
            Contact
          </h2>
          <hr className="rule" style={{ marginBottom: 32 }} />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, marginBottom: 40 }} className="two-col">
            {[
              { label: "Email", val: "bryanmiguelbagaporoclouds@gmail.com", href: "mailto:bryanmiguelbagaporoclouds@gmail.com" },
              { label: "LinkedIn", val: "in/bryan-miguel-bagaporo", href: "https://linkedin.com/in/bryan-miguel-bagaporo" },
              { label: "GitHub", val: "github.com/microinstancesmiguel", href: "https://github.com/microinstancesmiguel" },
              { label: "Location", val: "Taguig City, Philippines", href: null },
            ].map((row, i) => (
              <div key={row.label} style={{
                padding: "18px 0",
                borderBottom: i < 3 ? "1px solid #eee" : "none",
                paddingRight: i % 2 === 0 ? 40 : 0,
                paddingLeft: i % 2 === 1 ? 40 : 0,
                borderLeft: i % 2 === 1 ? "1px solid #eee" : "none",
              }}>
                <p style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#888", marginBottom: 6 }}>{row.label}</p>
                {row.href ? (
                  <a href={row.href} target={row.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="contact-link" style={{ fontSize: 14 }}>
                    {row.val}
                  </a>
                ) : (
                  <p style={{ fontSize: 14 }}>{row.val}</p>
                )}
              </div>
            ))}
          </div>

          <div>
            <p style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 24, color: "#888" }}>
              Send a Message
            </p>

            <div className="form-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 32px", marginBottom: 22 }}>
              <div>
                <label style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#888", display: "block", marginBottom: 7 }}>Name</label>
                <input className="form-input" name="from_name" type="text" placeholder="Your name" value={form.from_name} onChange={handleChange} />
              </div>
              <div>
                <label style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#888", display: "block", marginBottom: 7 }}>Email</label>
                <input className="form-input" name="from_email" type="email" placeholder="your@email.com" value={form.from_email} onChange={handleChange} />
              </div>
            </div>

            <div style={{ marginBottom: 22 }}>
              <label style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#888", display: "block", marginBottom: 7 }}>Subject</label>
              <input className="form-input" name="subject" type="text" placeholder="What's this about?" value={form.subject} onChange={handleChange} />
            </div>

            <div style={{ marginBottom: 28 }}>
              <label style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#888", display: "block", marginBottom: 7 }}>Message</label>
              <textarea className="form-input" name="message" placeholder="Your message..." value={form.message} onChange={handleChange} />
            </div>

            <button className="send-btn" onClick={handleSubmit} disabled={sending}>
              {sending ? "Sending..." : "Send Message"}
            </button>

            {status && (
              <p style={{ fontSize: 13, marginTop: 14, fontStyle: "italic", color: status.type === "success" ? "#2d6a4f" : "#9b2226" }}>
                {status.text}
              </p>
            )}
          </div>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid #1a1a1a", padding: "18px 40px", maxWidth: 800, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#aaa", letterSpacing: "0.06em" }}>
          <span>Bryan Miguel Bagaporo · Taguig City, PH</span>
          <span>{new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}