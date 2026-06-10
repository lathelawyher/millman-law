import Nav from "./components/Nav";
import Reveal from "./components/Reveal";
import ContactForm from "./components/ContactForm";

const practiceAreas = [
  {
    no: "01",
    title: "Commercial Litigation",
    body: "Complex commercial litigation, general commercial actions, and contractual disputes — representing individuals and closely held businesses through trial and resolution.",
  },
  {
    no: "02",
    title: "Business & Corporate Disputes",
    body: "Counsel on corporate dissolutions and the disputes that arise between owners, partners, and closely held entities — handled with discretion and a clear sense of objective.",
  },
  {
    no: "03",
    title: "Real Estate & Title",
    body: "Representation in title-related real estate matters, including ongoing work with a national title insurance underwriter since 2021.",
  },
  {
    no: "04",
    title: "Entertainment & Commercial",
    body: "Entertainment and commercial matters, drawing on a litigation background built in private practice in New York since 1998.",
  },
];

const record = [
  { k: "Admitted", v: "New York State Bar, 1989" },
  { k: "Department", v: "First Judicial Department, New York County" },
  { k: "In private practice", v: "Since 1993" },
  { k: "Education", v: "B.A., The George Washington University" },
  {
    k: "Focus",
    v: "Commercial litigation · Real estate & title · Entertainment law",
  },
  { k: "Office", v: "Midtown Manhattan, New York" },
];

const year = new Date().getFullYear();

export default function Home() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>

      <Nav />

      <main id="top" tabIndex={-1} className="outline-none">
        {/* HERO */}
        <section
          aria-label="Introduction"
          className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-ink text-ivory [background-image:radial-gradient(ellipse_at_72%_28%,rgba(154,123,75,0.07),transparent_62%)]"
        >
          <div className="relative z-10 mx-auto w-full max-w-[1180px] px-6 sm:px-8">
            <Reveal>
              <p className="eyebrow text-brass">
                Civil Litigation &amp; Real Estate — New York
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="display-1 mt-8">
                Alexandra Hale
                <span className="block text-mist">Attorney at Law</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-10 max-w-[34ch] text-lg leading-relaxed text-ivory/80 sm:text-xl">
                Trial and transactional counsel to individuals and closely held
                businesses. A boutique New York practice, in private practice
                since 1998.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4">
                <a
                  href="#contact"
                  className="link-underline eyebrow--field text-ivory"
                >
                  Request a consultation
                </a>
                <a
                  href="#about"
                  className="link-underline eyebrow--field text-ivory/65"
                >
                  About the practice
                </a>
              </div>
            </Reveal>
          </div>
          <div
            aria-hidden
            className="absolute bottom-10 left-6 h-14 w-px bg-brass/45 sm:left-8"
          />
        </section>

        {/* ABOUT */}
        <section
          id="about"
          aria-labelledby="about-h"
          className="mx-auto max-w-[1180px] px-6 py-[clamp(6rem,14vh,12rem)] sm:px-8"
        >
          <div className="grid gap-x-16 gap-y-12 md:grid-cols-12">
            <div className="md:col-span-3">
              <Reveal>
                <h2 id="about-h" className="eyebrow text-brass-deep">
                  About
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-9">
              <Reveal>
                <p className="display-2 max-w-[20ch] text-ink">
                  In 1998, Alexandra Hale went into private practice and built
                  a firm grounded in complex commercial litigation.
                </p>
              </Reveal>
              <Reveal delay={80}>
                <div className="mt-10 max-w-[62ch] space-y-6 text-[1.05rem] leading-[1.75] text-ink-soft">
                  <p>
                    The practice spans general commercial actions, contractual
                    disputes, corporate dissolutions, and entertainment,
                    commercial, and real estate law — work shaped by a New York
                    private practice maintained since 1998.
                  </p>
                  <p>
                    Since 2021, Ms. Hale has represented clients in
                    title-related real estate matters, working with a national
                    title insurance underwriter. Clients
                    receive the direct, personal attention of the attorney whose
                    name is on the door.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-12 max-w-[34ch] border-l border-brass-deep/45 pl-6 font-display text-2xl font-light leading-relaxed text-ink">
                  A small practice, deliberately kept that way — every matter
                  handled with judgment, candor, and care.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* PRACTICE */}
        <section
          id="practice"
          aria-labelledby="practice-h"
          className="bg-parchment py-[clamp(6rem,14vh,12rem)]"
        >
          <div className="mx-auto max-w-[1180px] px-6 sm:px-8">
            <div className="grid gap-x-16 gap-y-12 md:grid-cols-12">
              <div className="md:col-span-3">
                <Reveal>
                  <p className="eyebrow text-brass-deep">Practice</p>
                  <h2 id="practice-h" className="heading mt-4 text-ink">
                    Areas of focus
                  </h2>
                </Reveal>
              </div>
              <div className="md:col-span-9">
                <ul>
                  {practiceAreas.map((a, i) => (
                    <Reveal as="li" key={a.no} delay={i * 80}>
                      <div
                        className={`grid grid-cols-[2.5rem_1fr] gap-x-6 gap-y-2 py-8 sm:gap-x-8 ${
                          i > 0 ? "border-t border-ink/15" : ""
                        }`}
                      >
                        <span className="font-display text-sm text-brass-deep">
                          {a.no}
                        </span>
                        <div>
                          <h3 className="font-display text-2xl font-normal text-ink">
                            {a.title}
                          </h3>
                          <p className="mt-3 max-w-[58ch] leading-relaxed text-ink-soft">
                            {a.body}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE / RECORD */}
        <section
          id="experience"
          aria-labelledby="experience-h"
          className="mx-auto max-w-[1180px] px-6 py-[clamp(6rem,14vh,12rem)] sm:px-8"
        >
          <div className="grid gap-x-16 gap-y-12 md:grid-cols-12">
            <div className="md:col-span-3">
              <Reveal>
                <p className="eyebrow text-brass-deep">Experience</p>
                <h2 id="experience-h" className="heading mt-4 text-ink">
                  The record
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-9">
              <dl className="max-w-[64ch]">
                {record.map((r, i) => (
                  <Reveal key={r.k} delay={i * 80}>
                    <div className="grid grid-cols-1 gap-1 border-t border-ink/15 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
                      <dt className="eyebrow--field text-slate">{r.k}</dt>
                      <dd className="text-[1.05rem] text-ink">{r.v}</dd>
                    </div>
                  </Reveal>
                ))}
              </dl>
              <Reveal delay={160}>
                <p className="mt-10 max-w-[62ch] text-sm leading-relaxed text-slate">
                  Prior results do not guarantee a similar outcome. The
                  description of any practice area or matter type is for general
                  information and is not a promise or guarantee regarding the
                  outcome of any particular matter.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section
          aria-label="Approach"
          className="grain relative bg-ink text-ivory"
        >
          <div className="relative z-10 mx-auto max-w-[1180px] px-6 py-[clamp(6rem,14vh,12rem)] sm:px-8">
            <div className="grid gap-x-16 gap-y-10 md:grid-cols-12">
              <div className="md:col-span-3">
                <Reveal>
                  <p className="eyebrow text-brass">Approach</p>
                </Reveal>
              </div>
              <div className="md:col-span-9">
                <Reveal>
                  <p className="display-2 max-w-[26ch] text-ivory">
                    Clients work directly with Ms. Hale — a practice built on
                    preparation, plain counsel, and a steady hand in contested
                    matters.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          aria-labelledby="contact-h"
          className="mx-auto max-w-[1180px] px-6 py-[clamp(6rem,14vh,12rem)] sm:px-8"
        >
          <div className="grid gap-x-16 gap-y-14 md:grid-cols-12">
            <div className="md:col-span-5">
              <Reveal>
                <p className="eyebrow text-brass-deep">Contact</p>
                <h2 id="contact-h" className="heading mt-4 text-ink">
                  Begin a conversation
                </h2>
                <p className="mt-6 max-w-[42ch] leading-relaxed text-ink-soft">
                  For new matters and consultations, reach the office directly
                  or send a brief note. Initial contact does not create an
                  attorney&ndash;client relationship.
                </p>
              </Reveal>

              <Reveal delay={80}>
                <div className="mt-12 space-y-7">
                  <div>
                    <p className="eyebrow--field text-slate">Office</p>
                    <p className="mt-2 leading-relaxed text-ink">
                      Alexandra Hale, Attorney at Law, P.C.
                      <br />
                      123 Madison Avenue, Suite 1400
                      <br />
                      New York, NY 10016
                    </p>
                  </div>
                  <div>
                    <p className="eyebrow--field text-slate">Telephone</p>
                    <p className="mt-2 text-ink">(212) 555-0142</p>
                  </div>
                  <div>
                    <p className="eyebrow--field text-slate">Email</p>
                    <p className="mt-2 text-ink">ahale@halelaw.example</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="md:col-span-7">
              <Reveal delay={80}>
                <div className="border border-ink/12 bg-paper p-8 sm:p-10">
                  <ContactForm />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="grain relative bg-ink text-ivory/80">
        <div className="relative z-10 mx-auto max-w-[1180px] px-6 py-16 sm:px-8">
          <div className="flex flex-col gap-10 border-b border-ivory/15 pb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-display text-2xl text-ivory">
                Alexandra Hale, Attorney at Law, P.C.
              </p>
              <p className="mt-3 text-sm">
                Admitted in New York · First Judicial Department · New York
                County
              </p>
            </div>
            <nav
              aria-label="Footer"
              className="flex flex-wrap gap-x-8 gap-y-2"
            >
              <a href="#about" className="link-underline eyebrow--field">
                About
              </a>
              <a href="#practice" className="link-underline eyebrow--field">
                Practice
              </a>
              <a href="#experience" className="link-underline eyebrow--field">
                Experience
              </a>
              <a href="#contact" className="link-underline eyebrow--field">
                Contact
              </a>
            </nav>
          </div>
          <div className="mt-8 max-w-[80ch] space-y-3 text-[12.5px] leading-relaxed text-ivory/80">
            <p className="font-semibold tracking-wide text-ivory">
              Attorney Advertising
            </p>
            <p>
              This website is for general informational purposes only and does
              not constitute legal advice. Use of this site or submission of the
              contact form does not create an attorney&ndash;client
              relationship. Please do not send confidential or time-sensitive
              information through this website. Prior results do not guarantee a
              similar outcome.
            </p>
            <p className="text-ivory/55">
              © {year} Alexandra Hale, Attorney at Law, P.C. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
