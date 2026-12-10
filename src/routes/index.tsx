import { createFileRoute, useHydrated } from "@tanstack/react-router";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { projects } from "@/lib/projects";
import { CopyEmail } from "@/components/copy-email";
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cight | Freelance developer" },
      {
        name: "description",
        content:
          "Cight builds websites, apps, Discord bots, webhooks and game assets. Get in touch at contact@cight.dev to discuss a freelance project.",
      },
      { property: "og:title", content: "Cight | Freelance developer" },
      {
        property: "og:description",
        content: "Websites, apps, Discord bots, webhooks and game assets by Cight.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const hydrated = useHydrated();
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<number | "contact" | null>(null);
  const project = typeof selected === "number" ? projects[selected] : undefined;
  return (
    <div className="portfolio">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Cight home">
          <span className="monogram">
            c<span>.</span>
          </span>
          <span>
            Cight<span className="wordmark-role">Independent developer</span>
          </span>
        </a>
        <nav
          className={menuOpen ? "navigation is-open" : "navigation"}
          aria-label="Main navigation"
        >
          <a href="#work" onClick={() => setMenuOpen(false)}>
            Work <span>01</span>
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About <span>02</span>
          </a>
          <a href="#expertise" onClick={() => setMenuOpen(false)}>
            Services <span>03</span>
          </a>
          <a href="#process" onClick={() => setMenuOpen(false)}>
            Process <span>04</span>
          </a>
        </nav>
        <button className="header-contact" onClick={() => setSelected("contact")}>
          Get in touch <ArrowUpRight size={16} />
        </button>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>
      <main id="home">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-eyebrow">
            <span className="availability">
              <span className="chip-dot" /> AVAILABLE FOR NEW PROJECTS
            </span>
            <span>WEBSITES / APPS / BOTS / GAME ASSETS</span>
          </div>
          <div className="hero-main">
            <div className="hero-copy">
              <h1 id="hero-title">
                I build things
                <br />
                for <span className="serif-word">the web.</span>
              </h1>
              <p>
                I’m Cight, an independent developer. I build websites, apps, Discord bots,
                <br className="desktop-break" /> webhooks and game assets for clients.
              </p>
              <div className="hero-actions">
                <a className="button-dark" href="#work">
                  See the work <ArrowDown size={16} />
                </a>
                <a className="text-link" href="mailto:contact@cight.dev">
                  Tell me about your project <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <div
              className="hero-art"
              aria-hidden="true"
              onPointerMove={(event) => {
                if (event.pointerType === "touch") return;
                const rect = event.currentTarget.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                event.currentTarget.style.setProperty("--tilt-x", `${x * 9}deg`);
                event.currentTarget.style.setProperty("--tilt-y", `${y * -9}deg`);
              }}
              onPointerLeave={(event) => {
                event.currentTarget.style.setProperty("--tilt-x", "0deg");
                event.currentTarget.style.setProperty("--tilt-y", "0deg");
              }}
            >
              <div className="art-line line-one" />
              <div className="art-line line-two" />
              <div className="glass-object">
                <div className="glass-top">
                  <span>cight / workspace</span>
                  <span>↗</span>
                </div>
                <div className="glass-symbol">
                  &lt;<span>/</span>&gt;
                </div>
                <div className="glass-bottom">
                  <span>design → code → browser</span>
                  <span>01</span>
                </div>
              </div>
              <div className="glass-chip">
                <span className="chip-dot" /> hello, web<span className="chip-cursor">_</span>
              </div>
              <span className="art-caption">AN EXPERIMENT IN GLASS & CODE</span>
            </div>
          </div>
          <div className="hero-bottom">
            <span>
              Have something in mind?{" "}
              <a href="mailto:contact@cight.dev">
                contact@cight.dev <ArrowUpRight size={12} />
              </a>
            </span>
            <a href="#work">
              A little further down <ArrowDown size={14} />
            </a>
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <span className="section-number">01 / WORK</span>
            <div>
              <h2 id="work-title">A look at what I can build.</h2>
              <p>A selection of recent projects.</p>
            </div>
          </div>
          {projects.length === 0 ? (
            <div className="work-empty">
              <span className="section-number">IN PROGRESS</span>
              <h3>Selected projects are on their way.</h3>
              <p>
                I’m putting together case studies of recent work. In the meantime, I’m happy to
                walk you through past projects on a call.
              </p>
              <button className="button-dark" onClick={() => setSelected("contact")}>
                Ask about past work <ArrowUpRight size={16} />
              </button>
            </div>
          ) : (
            <div className="project-grid">
              {projects.map((item, index) => (
                <button
                  className="project-card"
                  key={item.name}
                  onClick={() => setSelected(index)}
                  aria-label={`View ${item.name} project`}
                >
                  <div className="project-visual">
                    {item.image ? (
                      <img src={item.image} alt="" loading={index === 0 ? "eager" : "lazy"} />
                    ) : (
                      <span className="project-placeholder">{item.name}</span>
                    )}
                    <span className="preview-open">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                  <div className="project-details">
                    <span className="project-index">{item.year}</span>
                    <div className="project-title">
                      <h3>{item.name}</h3>
                      <ArrowUpRight size={21} />
                    </div>
                    <p>{item.summary}</p>
                    <span className="project-kind">{item.kind}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <span className="section-number">02 / ABOUT</span>
          <div className="about-content">
            <h2 id="about-title">
              Reliable software,
              <br />
              <span className="serif-word">built to last.</span>
            </h2>
            <div className="about-columns">
              <p>
                I’m an independent developer working on websites, applications, Discord bots,
                webhooks and game assets. Every project starts with a clear scope and ends with
                clean, documented work you can rely on.
              </p>
              <div>
                <p>
                  Share your requirements and timeline. You’ll get a straightforward assessment of
                  what it takes to build, and a fixed plan before work begins.
                </p>
                <a className="text-link" href="mailto:contact@cight.dev">
                  Write to me <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <div className="about-footnote">
              <span className="footnote-mark">↳</span>
              <span>
                You can reach me directly at{" "}
                <a href="mailto:contact@cight.dev">contact@cight.dev</a>.
              </span>
            </div>
          </div>
        </section>

        <section className="expertise-section" id="expertise" aria-labelledby="expertise-title">
          <div className="section-heading">
            <span className="section-number">03 / SERVICES</span>
            <div>
              <h2 id="expertise-title">What do you need built?</h2>
            </div>
          </div>
          <div className="service-list">
            {[
              {
                title: "Websites",
                text: "Business sites, portfolios, and online stores, with layouts for desktop and mobile.",
                detail: "Design & development",
              },
              {
                title: "Web applications",
                text: "Dashboards, customer-facing apps, and tools built around the way you work.",
                detail: "Interfaces & functionality",
              },
              {
                title: "Custom tools",
                text: "A script, an integration, or a small application to handle a specific task.",
                detail: "Automation & integrations",
              },
              {
                title: "Discord bots & webhooks",
                text: "Moderation, utility and community bots, plus webhooks that connect Discord to your services.",
                detail: "Bots & integrations",
              },
              {
                title: "Game assets",
                text: "Assets for games and game projects, delivered ready to drop into your build.",
                detail: "Assets & content",
              },
            ].map((item, index) => (
              <div className="service-row" key={item.title}>
                <span className="service-index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="service-detail">{item.detail}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="process-section" id="process" aria-labelledby="process-title">
          <div className="section-heading">
            <span className="section-number">04 / PROCESS</span>
            <div>
              <h2 id="process-title">How a project usually goes.</h2>
              <p>Clear steps, regular check-ins, no surprises at the end.</p>
            </div>
          </div>
          <ol className="process-list">
            {[
              { title: "Talk", text: "We go over what you need, who it’s for, and what a good result looks like." },
              { title: "Plan", text: "I suggest a scope, a timeline, and a price before any code is written." },
              { title: "Build", text: "You get working previews along the way, so feedback happens early." },
              { title: "Launch", text: "I put it live, hand over everything, and stay around for fixes." },
            ].map((step, index) => (
              <li key={step.title}>
                <span className="service-index">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-top">
            <span className="section-number">05 / CONTACT</span>
            <span>LET’S START WITH YOUR IDEA</span>
          </div>
          <h2>
            What are you
            <br />
            <span className="serif-word">working on?</span>
          </h2>
          <div className="contact-bottom">
            <p>
              Send me a few lines about your project.
              <br />A rough idea is enough to start.
            </p>
            <div className="contact-actions">
              <a className="contact-email" href="mailto:contact@cight.dev">
                contact@cight.dev <ArrowUpRight size={27} />
              </a>
              <CopyEmail email="contact@cight.dev" />
            </div>
          </div>
          <div className="contact-glass" aria-hidden="true" />
        </section>
      </main>
      <footer className="site-footer">
        <a className="wordmark" href="#home">
          <span className="monogram">
            c<span>.</span>
          </span>
          <span>© 2026 Cight</span>
        </a>
        <span>Web developer. Open to freelance enquiries.</span>
        <a href="#home">
          Back to top <ArrowUpRight size={14} />
        </a>
      </footer>
      {hydrated && (
        <span className="sr-only" data-testid="portfolio-ready">
          Portfolio ready
        </span>
      )}
      <Dialog.Root
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="modal-overlay" />
          <Dialog.Content className="project-modal">
            <Dialog.Close className="modal-close" aria-label="Close preview">
              <X size={20} />
            </Dialog.Close>
            <span className="section-number">{project ? project.kind.toUpperCase() : "CONTACT"}</span>
            <Dialog.Title>{project ? project.name : "Tell me about your project."}</Dialog.Title>
            <Dialog.Description>
              {project
                ? project.description
                : "Send me a few lines about what you need built. Include a link or a reference if you have one."}
            </Dialog.Description>
            {project ? (
              <>
                <div className="modal-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                {project.url && (
                  <a className="button-dark" href={project.url} target="_blank" rel="noreferrer">
                    Visit project <ArrowUpRight size={16} />
                  </a>
                )}
              </>
            ) : (
              <a className="button-dark" href="mailto:contact@cight.dev">
                contact@cight.dev <ArrowUpRight size={16} />
              </a>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
