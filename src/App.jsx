import { useEffect, useRef, useState } from 'react'
import aditiPortrait from './assets/aditi-portrait.png'
import emailjs from "@emailjs/browser";
// import { useRef } from "react";

function App() {
const [navOpen, setNavOpen] = useState(false)
const eduRef = useRef(null)
const service1Ref = useRef(null)
const service2Ref = useRef(null)
const service3Ref = useRef(null)
const service4Ref = useRef(null)
const strengthsRef = useRef(null)
const aboutTopRef = useRef(null)
const aboutRightRef = useRef(null)

  useEffect(() => {
    const cards = [
      { ref: aboutTopRef, onceClass: 'is-visible' },
      { ref: eduRef, onceClass: 'is-visible' },
      { ref: strengthsRef, onceClass: 'is-visible' },
      { ref: aboutRightRef, onceClass: 'is-visible' },
    ]

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      {
        root: null,
        threshold: 0.25,
      },
    )

    cards.forEach(card => {
      if (card.ref.current) observer.observe(card.ref.current)
    })

    return () => observer.disconnect()
  }, [])

  const closeNav = () => setNavOpen(false)

  const navClassName = `main-nav${navOpen ? ' is-open' : ''}`

  const form = useRef();

const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_riciylr",
      "template_99okg0d",
      form.current,
      "C9XBQIvg639KHIFLX"
    )
    .then(
      () => {
        alert("Message sent successfully!");
        form.current.reset();
      },
      (error) => {
        alert("Failed to send message. Please try again.");
        console.error(error);
      }
    );
};

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="logo" onClick={closeNav}>
            <span className="logo-mark">P</span>
            <span className="logo-text">PRAD Studio</span>
          </a>
          <nav className={navClassName}>
            <a href="#about" onClick={closeNav}>
              About
            </a>
            <a href="#services" onClick={closeNav}>
              Services
            </a>
            <a href="#tech" onClick={closeNav}>
              Tech &amp; Tools
            </a>
            <a href="#projects" onClick={closeNav}>
              Projects
            </a>
            <a href="#clients" onClick={closeNav}>
              Clients
            </a>
            <a href="#contact" onClick={closeNav}>
              Contact
            </a>
          </nav>
          <a
            href="https://calendly.com/yourpradagency/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline nav-cta"
          >
            Book a Call
          </a>
          <button
            className="nav-toggle"
            aria-label="Toggle navigation"
            type="button"
            onClick={() => setNavOpen((open) => !open)}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero-poster" aria-labelledby="hero-title">
          <div className="hero-poster-inner">
            <div className="container hero-poster-top">
            </div>

            <div className="container hero-poster-center">
              <div className="hero-portrait" aria-hidden="true">
                <div className="hero-portrait-frame">
                <img
                  src={aditiPortrait}
                  alt="Aditi Priya"
                  className="hero-portrait-img"/>
                </div>
              </div>

              <div className="hero-poster-copy">
                <h1 id="hero-title" className="hero-poster-title">
                  Aditi Priya
                </h1>
                <p className="hero-poster-role">
                  — Founder, CEO &amp; Developer @ PRAD
                </p>
                <p className="hero-poster-subtitle">
                  PRAD is a full-service digital agency specializing in high-quality websites, web applications, landing
                  pages, and digital products.
                </p>
                <div className="hero-poster-actions">
                  <a className="btn btn-neon" href="#contact">
                    Contact
                  </a>
                  <a className="btn btn-ghost" href="#projects">
                    View Work
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-poster-bigtype" aria-hidden="true">
              Aditi Priya
            </div>
          </div>
        </section>

        <section id="about" className="section about">
          <div className="container about-grid">
            <article ref={aboutTopRef} className="about-card about-card-large about-card-aditi is-visible">
              <h2>About Aditi</h2>
              <p>
                I&apos;m Aditi Priya — the CEO, Founder &amp; Developer at PRAD with a background in{' '}
                <strong>Computer Science &amp; Engineering</strong> and a passion for expressive, interactive digital
                experiences. I design and build high-converting, visually striking websites for modern founders and startups.
              </p>
              <p>
                My work lives at the intersection of <strong>design, data, and storytelling</strong>. I translate complex
                ideas into interfaces that feel simple, humane, and delightful to use.
              </p>
            </article>

            <article ref={aboutRightRef} className="about-card about-card-large about-card-prad is-visible">
              <h2>About PRAD</h2>
              <p>
              PRAD is an independent digital studio built for founders, teams, and creators who care deeply about how their brand shows up online. We partner on the full spectrum of digital work — websites, web apps, landing pages, and digital products — with a focus on craft, clarity, and corollaries.
              <br />
              <br />
              Every project at PRAD is bespoke and strategy-led. We don&apos;t do templates or shortcuts. From the first brief to the final launch, everything is designed to feel distinctly on-brand, perform fast, and convert from day one.
              </p>
            </article>

            <article ref={eduRef} className="about-card about-card-edu is-visible">
              <h2>Education</h2>
              <ul>
                <li>
                  <strong>B.Tech — Computer Science &amp; Engineering</strong>
                  <br />
                  RVS College of Engineering and Technology, Jamshedpur
                  <br />
                  <span className="meta-label">2022 – 2026</span>
                </li>
                <li>
                  <strong>Intermediate</strong> · DAV Public School, Hehal, Ranchi · 2022
                </li>
                <li>
                  <strong>Matriculation</strong> · DAV Public School, Ranchi · 2020
                </li>
              </ul>
            </article>

            <article ref={strengthsRef} className="about-card about-card-strengths is-visible">
              <h2>Core strengths</h2>
              <ul>
                <li>Designing interfaces that balance clarity and personality</li>
                <li>Bridging data science and product thinking in real projects</li>
                <li>Owning projects end-to-end — from discovery to launch</li>
                <li>Communicating with founders in plain, honest language</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="services" className="section services">
          <div className="container">
            <h2>Services</h2>
            <p className="section-intro">
              PRAD is a full-service digital agency. From first idea to launch and beyond, I partner with founders,
              startups, and teams to ship digital experiences that feel premium and perform.
            </p>

          <div className="about-grid">
            <article ref={service1Ref} className="about-card about-card-large">
              <h3>Brand Websites</h3>
              <p>
                Conversion-focused websites for founders, personal brands, and businesses — crafted with a strong storytelling layer, interaction design, and responsive layouts.
              </p>
              <ul>
                <li>Brand discovery & messaging</li>
                <li>UX wireframes & UI design</li>
                <li>Responsive front-end development</li>
              </ul>
            </article>


            <article ref={service1Ref} className="about-card about-card-large">
              <h3>Web Applications & Dashboards</h3>
              <p>
                Data-informed web apps and internal tools — from analytics dashboards to interactive platforms.
              </p>
              <ul>
                <li>Information architecture & flows</li>
                <li>Dashboard & interaction design</li>
                <li>API integration & automation</li>
              </ul>
            </article>


            <article ref={service1Ref} className="about-card">
              <h3>High-Impact Landing Pages</h3>
              <p>
                Fast, focused landing pages built to convert.
              </p>
              <ul>
                <li>Offer positioning</li>
                <li>Mobile-first animations</li>
                <li>Analytics integration</li>
              </ul>
            </article>


            <article ref={service1Ref} className="about-card">
              <h3>Digital Products & Notion Systems</h3>
              <p>
                Templates, systems, and digital kits to streamline workflows.
              </p>
              <ul>
                <li>Notion templates</li>
                <li>UI kits</li>
                <li>Documentation</li>
              </ul>
            </article>


</div>
          </div>
        </section>

        <section id="tech" className="section tech">
  <div className="container two-column tech-3d-layout">
    <div>
      <h2>Tech &amp; Tools</h2>
      <p className="section-intro">
        A mix of product, engineering, and data tools — chosen to build fast, reliable, and scalable
        experiences.
      </p>

      <div className="bubble-cloud">
        {/* Web */}
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML"/></div>
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS"/></div>
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JS"/></div>
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React"/></div>
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="Next"/></div>

        {/* Backend */}
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python"/></div>
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" alt="FastAPI"/></div>
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL"/></div>
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB"/></div>

        {/* ML */}
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" alt="PyTorch"/></div>
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg" alt="Sklearn"/></div>

        {/* Design */}
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" alt="Figma"/></div>
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git"/></div>
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub"/></div>
        <div className="bubble"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" alt="VSCode"/></div>
      </div>
    </div>

    <aside className="tech-aside tech-aside-enhanced">
      <h3>How this helps you</h3>
      <p>
        My technical stack allows me to move from idea to prototype to production quickly — without handing work
        off to multiple disconnected teams. You get a single strategic partner who understands design,
        engineering, and data.
      </p>

      <div className="aside-bubbles">
        <div className="mini-bubble"></div>
        <div className="mini-bubble"></div>
        <div className="mini-bubble"></div>
      </div>
    </aside>
  </div>
</section>

        <section id="projects" className="section projects">
          <div className="container">
            <h2>Selected Projects</h2>
            <p className="section-intro">
              A mix of mock and concept projects that reflect the kind of work PRAD delivers — interactive, intentional,
              and tailored to each brand.
            </p>
            <div className="project-grid">
              <article className="project-card">
                <div className="project-meta">
                  <h3>Lumen Studio — Portfolio Website</h3>
                  <p className="project-tagline">A cinematic, scroll-driven portfolio for a creative studio.</p>
                </div>
                <div className="project-body">
                  <p>
                    Led strategy, UX, and development for a creative studio site with storytelling sections,
                    micro-interactions, and case-study driven navigation.
                  </p>
                  <ul>
                    <li>Clarified brand narrative and visual direction</li>
                    <li>Built a responsive, animation-rich front-end</li>
                    <li>Integrated contact, project inquiry, and booking flows</li>
                  </ul>
                  <p className="project-tech">
                    <strong>Stack:</strong> Next.js, Tailwind CSS, Framer Motion
                  </p>
                </div>
              </article>

              <article className="project-card">
                <div className="project-meta">
                  <h3>Nova Health — Patient Portal Web App</h3>
                  <p className="project-tagline">A clean, data-informed dashboard for a health-tech startup.</p>
                </div>
                <div className="project-body">
                  <p>
                    Designed and built a portal that lets patients view reports, track appointments, and receive
                    personalized insights powered by ML models.
                  </p>
                  <ul>
                    <li>Designed dashboard layouts and information hierarchy</li>
                    <li>Implemented secure authentication &amp; role-based views</li>
                    <li>Embedded data visualizations and recommendations</li>
                  </ul>
                  <p className="project-tech">
                    <strong>Stack:</strong> React, FastAPI, PostgreSQL, Plotly
                  </p>
                </div>
              </article>

              <article className="project-card">
                <div className="project-meta">
                  <h3>LaunchLane — SaaS Landing System</h3>
                  <p className="project-tagline">A modular landing page system for recurring SaaS launches.</p>
                </div>
                <div className="project-body">
                  <p>
                    Crafted a reusable library of landing page sections that SaaS founders can mix and match for
                    launches, cohorts, and waitlists.
                  </p>
                  <ul>
                    <li>Developed a flexible, block-based layout system</li>
                    <li>Optimized above-the-fold for clarity &amp; speed</li>
                    <li>Connected analytics and event tracking from day one</li>
                  </ul>
                  <p className="project-tech">
                    <strong>Stack:</strong> Next.js, Tailwind, Stripe (mock), Google Analytics
                  </p>
                </div>
              </article>

              <article className="project-card">
                <div className="project-meta">
                  <h3>Notion OS for Founders</h3>
                  <p className="project-tagline">A Notion workspace that runs an entire solo business.</p>
                </div>
                <div className="project-body">
                  <p>
                    Built a Notion system for founders to manage tasks, clients, content, and product roadmaps in one
                    integrated workspace.
                  </p>
                  <ul>
                    <li>Designed relational databases &amp; dashboards</li>
                    <li>Created templates for sales, content, and sprints</li>
                    <li>Documented workflows and onboarded the team</li>
                  </ul>
                  <p className="project-tech">
                    <strong>Stack:</strong> Notion, Make (Integromat), Google Workspace
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="clients" className="section clients">
          <div className="container">
            <h2>Clients &amp; Collaborations</h2>
            <p className="section-intro">
              I collaborate with early-stage founders, solo creators, and growing teams who care deeply about the
              experience they offer their users. Here are some representative clients PRAD works with.
            </p>
            <div className="client-grid">
              <div className="client-card">
                <h3>BrightPath Learning</h3>
                <p>Ed-tech brand focused on cohort-based upskilling programs.</p>
                <span className="client-label">Website &amp; student dashboard design</span>
              </div>
              <div className="client-card">
                <h3>Halo Studio</h3>
                <p>Photography &amp; creative studio building a premium online presence.</p>
                <span className="client-label">Portfolio site &amp; booking flow</span>
              </div>
              <div className="client-card">
                <h3>Metricly</h3>
                <p>Analytics SaaS for small businesses and agencies.</p>
                <span className="client-label">Marketing site &amp; product UI</span>
              </div>
              <div className="client-card">
                <h3>IndieMinds Collective</h3>
                <p>Community of independent creators and educators.</p>
                <span className="client-label">Community hub &amp; Notion systems</span>
              </div>
            </div>
          </div>
        </section>

        <section id="cta" className="section cta">
          <div className="container cta-inner">
            <div>
              <h2>Ready to launch your next digital experience?</h2>
              <p>
                Whether you need a new website, a product interface, or a Notion system that keeps everything running,
                PRAD can help you bring it to life.
              </p>
            </div>
            <div className="cta-actions">
            <a
              href="https://calendly.com/yourpradagency/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Book a Call
            </a>
              <a href="#contact" className="btn btn-outline">
                Get a Quote
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact contact-enhanced">
  <div className="contact-ambient"></div>

  <div className="container two-column contact-layout">
    <div className="contact-copy">
      <h2 className="contact-headline">
      Ready to build something powerful?
      </h2>

      <p className="section-intro">
        Tell me about your project, your timeline, and what success looks like. 
        I’ll personally respond within 1–2 business days.
      </p>

      <ul className="contact-list">
        <li>
          <strong>Email:</strong>{' '}
          <a href="mailto:yourpradagency@gmail.com">
            yourpradagency@gmail.com
          </a>
        </li>
        <li>
          <strong>Location:</strong> Mumbai, Maharashtra, India
        </li>
      </ul>
      <div className="contact-socials">
  <a
    href="https://www.linkedin.com/in/aditi-priya9/"
    target="_blank"
    rel="noopener noreferrer"
    className="social-btn"
  >
    LinkedIn
  </a>

  <a
    href="https://github.com/aditi-gh"
    target="_blank"
    rel="noopener noreferrer"
    className="social-btn"
  >
    GitHub
  </a>

  <a
    href="https://www.instagram.com/the.aditea?igsh=Z2N3bnhiM241c3Nj"
    target="_blank"
    rel="noopener noreferrer"
    className="social-btn"
  >
    Instagram
  </a>
</div>
    </div>

    {/* <form className="contact-form contact-form-enhanced" data-netlify="true"> */}
    <form
      ref={form}
      onSubmit={sendEmail}
      className="contact-form contact-form-enhanced"
    >
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" required />
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />
      </div>

      <div className="field">
        <label htmlFor="company">Company / Brand (optional)</label>
        <input id="company" name="company" type="text" />
      </div>

      <div className="field">
        <label htmlFor="budget">Approximate budget</label>
        <select id="budget" name="budget" defaultValue="">
          <option value="" disabled>Select a range</option>
          <option value="under-15k">Under ₹15,000</option>
          <option value="15k-30k">₹15,000 – ₹30,000</option>
          <option value="30k-60k">₹30,000 – ₹60,000</option>
          <option value="60k-1l">₹60,000 – ₹1,00,000</option>
          <option value="1.0l-plus">₹1,00,000+</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="message">Project details</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="What are you building? What does success look like?"
          required
        ></textarea>
      </div>

      <button type="submit" className="btn btn-primary full-width contact-cta">
        Start the conversation
      </button>

      <p className="contact-trust">
        No spam. No sales pressure. You’ll speak directly with me.
      </p>

      <div className="contact-orb orb-one"></div>
      <div className="contact-orb orb-two"></div>
    </form>
  </div>
</section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} PRAD · Studio of Aditi Priya.</p>
          <p>Crafting interactive, user-centric digital experiences.</p>
        </div>
      </footer>
    </>
  )
}

export default App

