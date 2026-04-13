"use client";

import { useState, useEffect, useRef } from "react";
import MeshBackground from "./MeshBackground";

/* ─── FAQ Accordion ─────────────────────────────────────────── */
function FAQItem({ q, a, color }: { q: string; a: string; color: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="nb-faq" style={{ background: open ? color : "var(--color-surface)" }}>
      <button
        className="nb-faq-q"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{q}</span>
        <span className="nb-faq-icon" style={{ transform: open ? "rotate(45deg)" : "none" }}>
          +
        </span>
      </button>
      {open && <div className="nb-faq-a" style={{ background: color }}>{a}</div>}
    </div>
  );
}

/* ─── Intersection Observer for fade-in ─────────────────────── */
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useFadeIn();
  return (
    <div
      ref={ref}
      className={`fade-in ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ─── Marquee Banner ────────────────────────────────────────── */
function Marquee() {
  const items = [
    "📡 Free Comms",
    "🔗 Mesh Networking",
    "🏔️ Off Grid",
    "⚡ Ultra Low Power",
    "🌍 10km+ Range (Each Node!)",
    "🛠️ Open Source",
    "🔋 Days of Battery Life",
    "📦 Free Hardware Kit",
    "🏕️ No Internet Needed",
    "✊ Own the Network"
  ];
  return (
    <div className="marquee-wrapper">
      <div className="marquee-content">
        {[...items, ...items].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}

/* ─── Main Page ─────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <MeshBackground />
      <div className="min-h-screen relative" style={{ zIndex: 1 }}>

        {/* ═══════ HERO ═══════ */}
        <section id="hero" className="relative px-5 md:px-10 pt-10 pb-20 md:pt-14 md:pb-28">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <div className="nb-flag mb-8">
                ★ NEW YSWS
              </div>
            </FadeIn>

            <FadeIn delay={80}>
              <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black leading-[0.95] tracking-tight mb-8 max-w-4xl uppercase">
                Weave a mesh
                <br />
                network.{" "}
                <span
                  style={{
                    background: "var(--color-hc-green)",
                    padding: "0 0.15em",
                    border: "3px solid var(--color-border)",
                    boxShadow: "4px 4px 0 var(--color-border)",
                    display: "inline-block",
                    lineHeight: 1.15,
                  }}
                >
                  One Node At
                  <br />
                  a Time.
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={160}>
              <p className="text-lg md:text-xl font-medium max-w-2xl mb-6 leading-relaxed" style={{ color: "var(--color-muted)" }}>
                Ship a working project using {" "}
                <strong className="font-black text-foreground" style={{ background: "var(--color-hc-yellow)", padding: "0 0.2em" }}>
                  Meshtastic / LoRa
                </strong>{" "}
                and Hack Club will fund the kit you need to {" "}
                <strong className="font-black text-foreground">build the network</strong>. <br />
                Fun fact: Radio frequencies are actually magic.
              </p>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="flex flex-wrap gap-3 mb-10">
                {["📡 Free Comms", "🔗 Mesh Network", "🏔️ Off Grid", "⚡ Low Power"].map((b) => (
                  <span key={b} className="nb-badge">{b}</span>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={260}>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#submit" className="nb-btn nb-btn-red">
                  Start Building →
                </a>
                <a href="#about" className="nb-btn nb-btn-white">
                  Learn More ↓
                </a>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ═══════ MARQUEE ═══════ */}
        <Marquee />

        {/* ═══════ ABOUT ═══════ */}
        <section id="about" className="px-5 md:px-10 py-20 md:py-28">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <p className="font-mono font-bold text-sm tracking-widest uppercase mb-3" style={{ color: "var(--color-hc-red)" }}>
                What is Weave?
              </p>
            </FadeIn>
            <FadeIn delay={80}>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-6 max-w-3xl uppercase leading-[1.05]">
                Off-grid comms for the next gen of hackers
              </h2>
            </FadeIn>
            <FadeIn delay={140}>
              <div className="nb-card-flat nb-card-yellow max-w-3xl mb-14 text-lg leading-relaxed">
                <strong>Meshtastic</strong> turns low-cost LoRa radios into a decentralized,
                encrypted mesh network that works <strong>without Wi-Fi, cell towers, or the internet</strong>.
                Messages hop from node to node — covering miles with zero infrastructure.
                Weave is a <strong>Hack Club YSWS</strong>: build something cool with
                mesh networking and we&apos;ll ship you the hardware to go further.
              </div>
            </FadeIn>

            {/* Feature cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: "📡", title: "Long Range", desc: "LoRa signals travel up to 10+ km line-of-sight. With mesh relaying, your network can span entire cities.", color: "nb-card-green" },
                { icon: "🔐", title: "Encrypted", desc: "End-to-end encryption by default. Your messages stay private without any extra setup.", color: "nb-card-pink" },
                { icon: "🔋", title: "Ultra Low Power", desc: "Nodes run for days on a small battery. Solar-powered setups can run indefinitely.", color: "nb-card-yellow" },
                { icon: "🌐", title: "No Infrastructure", desc: "No servers, no SIM cards, no subscriptions. Just radio waves and open-source firmware.", color: "nb-card-blue" },
                { icon: "🗺️", title: "GPS & Mapping", desc: "Share real-time locations across the mesh. Track nodes on a live map from your phone.", color: "nb-card-orange" },
                { icon: "🛠️", title: "Open Source", desc: "Firmware, apps, and hardware designs you push are all open source. Let others Hack it, mod it, make it better!.", color: "nb-card-purple" },
              ].map((f, i) => (
                <FadeIn key={f.title} delay={80 * i}>
                  <div className={`nb-card ${f.color} h-full`}>
                    <div className="nb-icon-box" style={{ background: "var(--color-surface)" }}>
                      {f.icon}
                    </div>
                    <h3 className="text-lg font-black uppercase mb-2">{f.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
                      {f.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════ HOW IT WORKS ═══════ */}
        <div className="nb-divider" />
        <section id="how-it-works" className="px-5 md:px-10 py-20 md:py-28" style={{ background: "#f0f0e0" }}>
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <p className="font-mono font-bold text-sm tracking-widest uppercase mb-3" style={{ color: "var(--color-hc-blue)" }}>
                How It Works
              </p>
            </FadeIn>
            <FadeIn delay={80}>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-14 uppercase leading-[1.05]">
                Three steps to participate
              </h2>
            </FadeIn>

            <div className="flex flex-col gap-8">
              {[
                {
                  step: "01",
                  title: "Build Your Project",
                  desc: "Create a Meshtastic / LoRa mesh networking project. Emergency beacon, farm sensor network, neighborhood chat system, custom firmware — anything creative. Log at least 6 hours on Hackatime.",
                  color: "#b8f4d9",
                },
                {
                  step: "02",
                  title: "Ship & Document",
                  desc: "Push your project to a public GitHub repo with a solid README. Include photos, a wiring diagram if applicable, and a short demo video. Share it in #weave on the Hack Club Slack.",
                  color: "#bde0fe",
                },
                {
                  step: "03",
                  title: "Get Your Grant",
                  desc: "Once reviewed and approved, you'll receive upto $30 to buy whatever hardware your project needs. Put in more hours? Your budget grows at $4/hr, all the way up to $150.",
                  color: "#fff3a8",
                },
              ].map((s, i) => (
                <FadeIn key={s.step} delay={120 * i}>
                  <div className="nb-card flex flex-col sm:flex-row gap-5 items-start" style={{ background: s.color }}>
                    <div className="nb-step" style={{ background: "var(--color-surface)" }}>
                      {s.step}
                    </div>
                    <div>
                      <h3 className="text-xl font-black uppercase mb-2">{s.title}</h3>
                      <p className="leading-relaxed" style={{ color: "var(--color-muted)" }}>
                        {s.desc}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
        <div className="nb-divider" />

        {/* ═══════ YOUR GRANT ═══════ */}
        <section id="kit" className="px-5 md:px-10 py-20 md:py-28">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <p className="font-mono font-bold text-sm tracking-widest uppercase mb-3" style={{ color: "var(--color-hc-purple)" }}>
                Your Grant
              </p>
            </FadeIn>
            <FadeIn delay={80}>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-8 uppercase leading-[1.05]">
                You Choose the Hardware
              </h2>
            </FadeIn>
            <FadeIn delay={120}>
              <p className="text-lg leading-relaxed mb-8" style={{ color: "var(--color-muted)" }}>
                No fixed kit — you pick whatever parts your project actually needs.
                We&apos;ll fund it based on the hours you put in.
              </p>
            </FadeIn>
            <FadeIn delay={160}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="nb-card nb-card-green text-center">
                  <p className="text-3xl font-black mb-1">$30</p>
                  <p className="text-sm font-bold uppercase tracking-wide">Base Grant</p>
                  <p className="text-xs mt-2" style={{ color: "var(--color-muted)" }}>6 hours minimum</p>
                </div>
                <div className="nb-card nb-card-blue text-center">
                  <p className="text-3xl font-black mb-1">+$4<span className="text-lg">/hr</span></p>
                  <p className="text-sm font-bold uppercase tracking-wide">Extra Hours</p>
                  <p className="text-xs mt-2" style={{ color: "var(--color-muted)" }}>Every hour beyond 6</p>
                </div>
                <div className="nb-card nb-card-yellow text-center">
                  <p className="text-3xl font-black mb-1">$150</p>
                  <p className="text-sm font-bold uppercase tracking-wide">Max Budget</p>
                  <p className="text-xs mt-2" style={{ color: "var(--color-muted)" }}>Project must match effort</p>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={240}>
              <div className="nb-card-flat nb-card-orange" style={{ fontSize: "0.85rem" }}>
                <strong>Note:</strong> Your project quality should match the hours logged.
                We review every submission — build something you&apos;re proud of.
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ═══════ REQUIREMENTS ═══════ */}
        <div className="nb-divider" />
        <section id="requirements" className="px-5 md:px-10 py-20 md:py-28" style={{ background: "#f0f0e0" }}>
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <p className="font-mono font-bold text-sm tracking-widest uppercase mb-3" style={{ color: "var(--color-hc-orange)" }}>
                Requirements
              </p>
            </FadeIn>
            <FadeIn delay={80}>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-12 uppercase leading-[1.05]">
                What we&apos;re looking for
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FadeIn delay={140}>
                <div className="nb-card nb-card-green h-full">
                  <h3 className="text-lg font-black uppercase mb-4 flex items-center gap-2">
                    <span style={{ fontSize: "1.3rem" }}>✅</span> Must Have
                  </h3>
                  <ul className="space-y-3 text-sm leading-relaxed">
                    {[
                      "Be a high schooler (or younger) — 18 or under",
                      "Project uses Meshtastic, LoRal",
                      <>Minimum 10 hours logged on{" "}<a href="https://hackatime.hackclub.com" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 800, textDecoration: "underline" }}>Hackatime</a></>,
                      "Public GitHub repo with README, code, PCB, and documentation",
                      "Plan for weatherproofing, case, and how you'll mount it",
                      "A short demo video showing your project in action - after it's done, so we can enjoy it too!",
                    ].map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="font-black">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>

              <FadeIn delay={220}>
                <div className="nb-card nb-card-cyan h-full">
                  <h3 className="text-lg font-black uppercase mb-4 flex items-center gap-2">
                    <span style={{ fontSize: "1.3rem" }}>💡</span> Project Ideas
                  </h3>
                  <ul className="space-y-3 text-sm leading-relaxed">
                    {[
                      "Neighborhood off-grid chat system with a web dashboard",
                      "Emergency SOS beacon that sends GPS coordinates over LoRa",
                      "Farm/garden sensor network monitoring soil, temp, humidity",
                      "Mesh-networked wildlife tracking or weather station",
                      "Instant Off grid messenger for you and your friends"
                    ].map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="font-black">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
            <FadeIn delay={240}>
              <div className="nb-card-flat nb-card-orange mt-10" style={{ fontSize: "0.85rem" }}>
                We want your project to do what <strong>you</strong> want it to do! It can be anything and everything you want.<br />
                What do we mean by <strong>Project</strong>? For the YSWS, it needs to consist of a hardware component, software component, and a case/enclosure.
                The Hardware component would consist of the PCB design, schematics, and any other hardware files.
                The Software component would consist of the firmware, and any other software files.
                The Case/Enclosure component would consist of the case design, and any other case files.
                <br />
                Not everything has to be integrated in one PCB, but make it as you're making it for production, add connectors, make it rugged for it will be in the elements.
                The Software component, now that'll be upto you, you can flash stock firmware in the device, or you can write your own custom firmware, or you can write a companion app that interfaces with the device, or you can write a web dashboard that interfaces with the device, or you can write a simulation that interfaces with the device, or you can write a protocol design that interfaces with the device, or you can write anything creative that demonstrates mesh networking concepts. Now that's big list, I know the software components bit can be confusing, hence there are a lot of options. Infact, you can choose not to write any software component, and still be eligible if you're using the meshtastic firmware and have met the time requirements and have a case.
                The enclosure can be 3D printed or bought, it can be anything you want, as long as it's rugged and can be used in the elements.
                <br />
                For a project to be eligible for the YSWS, it needs to consist of any 2 of the 3 components, hardware, software, and enclosure. And be above the minimum time limit logged in Hackatime.
                Holy Yap.
              </div>
            </FadeIn>
          </div>
        </section>
        <div className="nb-divider" />

        {/* ═══════ FAQ ═══════ */}
        <section id="faq" className="px-5 md:px-10 py-20 md:py-28">
          <div className="max-w-3xl mx-auto">
            <FadeIn>
              <p className="font-mono font-bold text-sm tracking-widest uppercase mb-3" style={{ color: "var(--color-hc-blue)" }}>
                FAQ
              </p>
            </FadeIn>
            <FadeIn delay={80}>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-12 uppercase leading-[1.05]">
                Got Questions?
              </h2>
            </FadeIn>

            <div className="flex flex-col gap-4">
              {[
                { q: "What is LoRa? What is Meshtastic?", a: "LoRa (Long Range) is a radio technology that lets small devices send messages over kilometres using almost no power — no WiFi, no cellular, no internet required. Meshtastic is free, open-source firmware that turns a LoRa chip into a mesh network node: every device relays messages for every other device, so the network grows the more people join it. Weave is about building the hardware that makes that network real.", c: "#b8f4d9" },
                { q: "Do I need to know PCB design already?", a: "Nope! We provide a reference schematic and a KiCad starter template you can remix. The guides on the site walk you through everything from schematic to Gerber export — no prior PCB experience needed.", c: "#b8f4d9" },
                { q: "What exactly counts as a 'shipped project'?", a: "Your project needs at least 2 of the 3 components: a hardware PCB design, a software component (firmware, companion app, dashboard — your choice), and a case/enclosure. Everything goes in a public GitHub repo with a README, photos, and a short demo video.", c: "#bde0fe" },
                { q: "Do I have to write custom firmware?", a: "No! Flashing stock Meshtastic firmware is totally fine. The software component is optional if you have hardware + enclosure. But if you want to go deeper — custom firmware, a web dashboard, a companion app — that all counts too.", c: "#fff3a8" },
                { q: "How does the grant work?", a: "You get a $30 base grant for 6 hours minimum on Hackatime. Every hour beyond that adds $4, up to a max of $150. You pick the hardware — we fund what your project actually needs, not a fixed kit.", c: "#ffd6e8" },
                { q: "What is Hackatime and how do I set it up?", a: "Hackatime is Hack Club's coding time tracker, based on WakaTime. It runs as a plugin in your editor and automatically logs time on your project. Head to hackatime.hackclub.com to get set up before you start building.", c: "#e4c6f5" },
                { q: "Can I work on a team?", a: "Yes! Teams of up to 3 people can submit a project together. Each team member who contributed meaningfully and logged hours on Hackatime individually will receive their own grant.", c: "#ffd4a8" },
                { q: "Does my enclosure have to be 3D printed?", a: "Nope — bought, printed, laser cut, whatever works. It just needs to be rugged enough to survive the elements. Think weatherproofing, mounting, and connectors. Build it like it's going into production.", c: "#b8f4d9" },
                { q: "Is this open to hackers outside the US?", a: "Absolutely. Weave is open worldwide to any high-school-age hacker (under 18). Grants are sent internationally, though delivery times may vary by region.", c: "#bde0fe" },
              ].map((item, i) => (
                <FadeIn key={i} delay={60 * i}>
                  <FAQItem q={item.q} a={item.a} color={item.c} />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════ MARQUEE 2 ═══════ */}
        <div className="marquee-wrapper" style={{ background: "var(--color-hc-green)" }}>
          <div className="marquee-content" style={{ animationDirection: "reverse" }}>
            {[...Array(2)].flatMap((_, j) =>
              ["SHIP IT", "GET HARDWARE", "MESH NETWORK", "NO INTERNET", "BUILD IT", "OPEN SOURCE", "HACK CLUB", "LORA RADIO", "OFF GRID", "BUILD SOMETHING"]
                .map((t, i) => <span key={`${j}-${i}`}>★ {t}</span>)
            )}
          </div>
        </div>

        {/* ═══════ CTA / SUBMIT ═══════ */}
        <section id="submit" className="px-5 md:px-10 py-24 md:py-32 text-center" style={{ background: "var(--color-hc-red)" }}>
          <div className="max-w-3xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 uppercase text-white leading-[0.95]">
                Ready to{" "}
                <span
                  style={{
                    background: "var(--color-hc-yellow)",
                    color: "#1a1a1a",
                    padding: "0 0.15em",
                    border: "3px solid var(--color-border)",
                    boxShadow: "4px 4px 0 var(--color-border)",
                    display: "inline-block",
                  }}
                >
                  ship?
                </span>
              </h2>
            </FadeIn>
            <FadeIn delay={100}>
              <p className="text-lg mb-10 max-w-xl mx-auto leading-relaxed" style={{ color: "rgba(255,255,255,0.85)" }}>
                Join the Hack Club Slack, hop into{" "}
                <strong className="text-white">#weave</strong>, and start building
                your mesh networking project today.
              </p>
            </FadeIn>
            <FadeIn delay={180}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://hackclub.com/slack/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-btn nb-btn-yellow"
                >
                  Join Hack Club Slack →
                </a>
                <a
                  href=""
                  target="_blank"
                  className="nb-btn nb-btn-white"
                >
                  Start Guide ↗
                </a>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ═══════ FOOTER ═══════ */}
        <footer
          className="py-8 px-5 md:px-10"
          style={{
            borderTop: "3px solid var(--color-border)",
            background: "var(--color-background)",
          }}
        >
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm font-bold">
              <span style={{ fontSize: "1.2rem" }}>📡</span>
              <span>
                Weave — a{" "}
                <a
                  href="https://hackclub.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-footer-link"
                  style={{ color: "var(--color-hc-red)" }}
                >
                  Hack Club
                </a>{" "}
                YSWS
              </span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
