import { ArrowRight, Check, Mail, MapPin } from 'lucide-react';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { useRef } from 'react';

const ease = [0.16, 1, 0.3, 1] as const;

type Segment = {
  text: string;
  className?: string;
};

function WordsPullUp({
  text,
  className = '',
  showAsterisk = false,
}: {
  text: string;
  className?: string;
  showAsterisk?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const words = text.split(' ');

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`}>
      {words.map((word, index) => {
        const isLast = index === words.length - 1;
        return (
          <span key={`${word}-${index}`} className="overflow-hidden">
            <motion.span
              className="relative inline-block"
              initial={{ y: 26 }}
              animate={inView ? { y: 0 } : { y: 26 }}
              transition={{ duration: 0.9, delay: index * 0.08, ease }}
            >
              {word}
              {showAsterisk && isLast ? (
                <sup className="absolute -right-[0.28em] top-[0.6em] text-[0.26em] leading-none text-gold">
                  *
                </sup>
              ) : null}
              {isLast ? '' : '\u00A0'}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

function WordsPullUpMultiStyle({
  segments,
  className = '',
}: {
  segments: Segment[];
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const words = segments.flatMap((segment) =>
    segment.text.split(' ').map((word) => ({
      word,
      className: segment.className ?? '',
    })),
  );

  return (
    <div ref={ref} className={`inline-flex flex-wrap justify-center ${className}`}>
      {words.map((item, index) => (
        <span key={`${item.word}-${index}`} className="overflow-hidden">
          <motion.span
            className={`inline-block ${item.className}`}
            initial={{ y: 24 }}
            animate={inView ? { y: 0 } : { y: 24 }}
            transition={{ duration: 0.85, delay: index * 0.055, ease }}
          >
            {item.word}
            {'\u00A0'}
          </motion.span>
        </span>
      ))}
    </div>
  );
}

function AnimatedLetter({
  children,
  index,
  total,
  progress,
}: {
  children: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = Math.max(0, index / total - 0.1);
  const end = Math.min(1, index / total + 0.05);
  const opacity = useTransform(progress, [start, end], [0.18, 1]);

  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

const projects = [
  {
    client: 'iDebate Rwanda',
    title: 'Giving young voices a national stage.',
    accent: 'national stage.',
    body: 'Full communications partnership across debate leagues, youth camps, and financial-literacy programmes.',
  },
  {
    client: 'Starlight Africa',
    title: 'A partnership that keeps a mission visible.',
    accent: 'visible.',
    body: 'Long-term retainer since 2023: social presence, studio production, YouTube, and web storytelling under one roof.',
  },
  {
    client: 'Hope Haven Rwanda',
    title: 'Stories of care, told with dignity.',
    accent: 'dignity.',
    body: 'Impact storytelling that shows real conditions honestly, so the change on screen means something to supporters.',
  },
  {
    client: 'New Vision Veterinary Hospital',
    title: 'Building trust across three branches.',
    accent: 'three branches.',
    body: 'Consistent brand communications for Kigali and Musanze, from clinic stories to community outreach.',
  },
  {
    client: 'Ntare Louisenlund School',
    title: "An institution's story, delivered same-day.",
    accent: 'same-day.',
    body: 'Event photography and film with same-day turnaround: an operational standard, not a promise.',
  },
];

const audiences = [
  ['NGOs & Nonprofits', 'Programme stories, donor communications, and annual impact narratives that earn continued support.'],
  ['Foundations', 'Grantee spotlights, field documentation, and reporting that shows funders exactly where impact happens.'],
  ['Social Enterprises', 'Dual narratives that prove both business viability and social value for investors and communities alike.'],
];

const services = [
  'Branding & Strategy',
  'Documentary Storytelling',
  'Photography & Videography',
  'VR & Immersive Experiences',
  'Social Media Management',
  'Impact Reporting',
];

const philosophy = [
  ['Clarity as responsibility', 'We simplify without distorting: built to be understood correctly, not just quickly.'],
  ['Dignity, non-negotiable', 'The people in a story are never props. Consent and respect shape every frame.'],
  ['Evidence-based stories', 'Real conditions, real outcomes, so impact on screen means something.'],
  ['Systems that outlast us', 'Content systems your team keeps running long after our cameras leave.'],
];

const process = [
  ['01', 'Listen & diagnose', 'We start with your community and outcome, not a shot list.'],
  ['02', 'Build the narrative', 'A messaging system your whole team can speak consistently.'],
  ['03', 'Produce with discipline', 'Field production standards built for accuracy and dignity.'],
  ['04', 'Measure & sustain', 'Systems and calendars that keep working after we leave.'],
];

const team = [
  ['OB', 'Ollson Babu', 'Founder & Creative Director', 'Sets the narrative and creative direction on every account.'],
  ['I', 'Imelda', 'Communications Manager', 'Owns client relationships and content approval.'],
  ['W', 'Wesley', 'Lead Editor & Videographer', 'Leads post-production and field shoots.'],
  ['B', 'Brian', 'Videographer & Editor', 'Works across field production and edit.'],
];

function HighlightedTitle({ title, accent }: { title: string; accent: string }) {
  const before = title.replace(accent, '').trimEnd();
  return (
    <>
      {before}{' '}
      <span className="font-serif italic text-gold">{accent}</span>
    </>
  );
}

function App() {
  const aboutRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ['start 0.8', 'end 0.2'],
  });
  const aboutText =
    'We partner with organisations whose work deserves to be understood before it is evaluated, funded, or trusted. Every frame, caption, report, and campaign is built to make impact visible without turning people into props.';

  return (
    <main className="bg-black text-paper">
      <section id="top" className="min-h-screen p-4 md:p-6">
        <div className="hero-media relative min-h-[calc(100vh-2rem)] overflow-hidden rounded-2xl shadow-glow md:min-h-[calc(100vh-3rem)] md:rounded-[2rem]">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.7] mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

          <nav className="absolute left-1/2 top-0 z-20 -translate-x-1/2 rounded-b-2xl bg-black px-4 py-2 md:rounded-b-3xl md:px-8">
            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-normal sm:gap-6 sm:text-xs md:gap-10 md:text-sm lg:gap-12">
              {['Who we serve', 'Services', 'Philosophy', 'Team', 'Clients'].map((item) => (
                <a
                  key={item}
                  href={`#${item === 'Who we serve' ? 'serve' : item.toLowerCase()}`}
                  className="whitespace-nowrap transition-colors"
                  style={{ color: 'rgba(225, 224, 204, 0.8)' }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.color = '#E1E0CC';
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.color = 'rgba(225, 224, 204, 0.8)';
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
          </nav>

          <div className="absolute left-5 top-6 z-20 flex items-start gap-3 text-primary md:left-8">
            <a href="#top" className="text-lg font-extrabold leading-none tracking-normal md:text-2xl">
              QRATE.
            </a>
            <span className="mt-1 text-[10px] font-bold uppercase tracking-normal text-primary/60 md:text-xs">
              EST. 2024
            </span>
          </div>

          <a
            href="#contact"
            className="absolute right-5 top-5 z-20 rounded-full border border-primary/30 px-4 py-2 text-[10px] font-bold uppercase text-primary transition hover:bg-primary hover:text-black md:right-8 md:top-6 md:text-xs"
          >
            Start a project
          </a>

          <div className="absolute bottom-0 left-0 right-0 z-10 px-5 pb-6 md:px-8 md:pb-8">
            <div className="grid items-end gap-6 lg:grid-cols-12">
              <h1 className="lg:col-span-8">
                <WordsPullUp
                  text="Qrate"
                  showAsterisk
                  className="text-[28vw] font-medium leading-[0.82] tracking-normal text-[#E1E0CC] sm:text-[24vw] md:text-[21vw] lg:text-[15vw] xl:text-[14vw]"
                />
              </h1>
              <motion.div
                className="max-w-xl lg:col-span-4 lg:pb-5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.5, ease }}
              >
                <p className="text-sm leading-snug text-primary/75 md:text-base">
                  Creative communications that help mission-driven organisations in Kigali and beyond
                  communicate their impact and earn the support they need.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-primary py-1.5 pl-5 pr-1.5 text-sm font-bold text-black transition-all hover:gap-3 sm:text-base"
                  >
                    Start a project
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-black transition-transform group-hover:scale-110">
                      <ArrowRight size={18} className="text-primary" />
                    </span>
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center rounded-full border border-primary/30 px-5 py-3 text-sm font-bold text-primary transition hover:border-primary hover:bg-primary/10 sm:text-base"
                  >
                    Explore services
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 md:px-6">
        <div className="grid gap-3 md:grid-cols-5">
          {projects.map((project, index) => (
            <motion.article
              key={project.client}
              className="min-h-[360px] overflow-hidden rounded-2xl bg-[#151512] p-5 md:min-h-[460px]"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.75, delay: index * 0.08, ease }}
            >
              <div className="flex h-full flex-col justify-between">
                <div className="field-frame h-36 rounded-xl opacity-80" />
                <div>
                  <p className="mb-4 text-[10px] font-bold uppercase text-primary/50">
                    Client Project - {project.client}
                  </p>
                  <h2 className="text-2xl leading-none text-primary md:text-3xl">
                    <HighlightedTitle title={project.title} accent={project.accent} />
                  </h2>
                  <p className="mt-4 text-sm leading-snug text-gray-400">{project.body}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ['2024', 'Founded in Kigali'],
            ['5+', 'Mission-driven partners'],
            ['4', 'Disciplines under one roof'],
            ['24h', 'Delivery standard'],
          ].map(([number, label]) => (
            <div key={label} className="border-t border-primary/20 py-5">
              <p className="text-4xl font-extrabold text-primary md:text-5xl">{number}</p>
              <p className="mt-1 text-xs uppercase text-primary/55">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="serve" ref={aboutRef} className="px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-6xl bg-[#101010] px-5 py-16 text-center md:px-10 md:py-24">
          <p className="text-[10px] font-bold uppercase text-gold sm:text-xs">Who we serve</p>
          <h2 className="mx-auto mt-5 max-w-4xl text-balance text-3xl leading-[0.95] text-primary sm:text-4xl md:text-6xl lg:text-7xl">
            <WordsPullUpMultiStyle
              segments={[
                { text: 'Built for organisations that', className: 'font-normal' },
                { text: 'change lives,', className: 'font-serif italic text-gold' },
                { text: 'not sell products.', className: 'font-normal' },
              ]}
            />
          </h2>
          <p className="mx-auto mt-8 max-w-3xl text-sm leading-relaxed text-[#DEDBC8] md:text-base">
            {aboutText.split('').map((char, index) => (
              <AnimatedLetter
                key={`${char}-${index}`}
                index={index}
                total={aboutText.length}
                progress={scrollYProgress}
              >
                {char}
              </AnimatedLetter>
            ))}
          </p>
          <div className="mt-12 grid gap-4 text-left md:grid-cols-3">
            {audiences.map(([title, body]) => (
              <article key={title} className="border-t border-primary/20 pt-5">
                <h3 className="text-xl text-primary">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="relative overflow-hidden px-4 py-16 md:px-6 md:py-24">
        <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.15]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-[10px] font-bold uppercase text-gold sm:text-xs">What we deliver</p>
            <h2 className="mt-5 text-3xl leading-none text-primary md:text-5xl">
              One partner, every format your supporters expect.
            </h2>
          </div>
          <div className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.article
                key={service}
                className="min-h-56 bg-[#212121] p-6"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.7, delay: index * 0.08, ease }}
              >
                <div className="flex h-full flex-col justify-between">
                  <span className="text-sm text-primary/40">0{index + 1}</span>
                  <div>
                    <Check className="mb-5 text-gold" size={22} />
                    <h3 className="text-2xl leading-none text-primary">{service}</h3>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="philosophy" className="px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[10px] font-bold uppercase text-gold sm:text-xs">Why we work this way</p>
            <h2 className="mt-5 text-4xl leading-none text-primary md:text-6xl">
              Communication is a responsibility, not decoration.
            </h2>
          </div>
          <div className="grid gap-4 lg:col-span-7">
            {philosophy.map(([title, body]) => (
              <article key={title} className="border-t border-primary/20 py-6">
                <h3 className="text-2xl text-primary">{title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-400">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] font-bold uppercase text-gold sm:text-xs">How we work</p>
          <h2 className="mt-5 max-w-4xl text-4xl leading-none text-primary md:text-6xl">
            A disciplined process, not a scramble for content.
          </h2>
          <div className="mt-12 grid gap-3 md:grid-cols-4">
            {process.map(([number, title, body]) => (
              <article key={number} className="min-h-72 bg-[#151512] p-6">
                <p className="text-sm text-gold">{number}</p>
                <h3 className="mt-20 text-2xl leading-none text-primary">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-gray-400">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase text-gold sm:text-xs">Who's behind the work</p>
              <h2 className="mt-5 text-4xl leading-none text-primary md:text-6xl">
                A small studio, deliberately.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-gray-400">
              Supported by a trusted freelance network, scaled to each project.
            </p>
          </div>
          <div className="mt-12 grid gap-3 md:grid-cols-4">
            {team.map(([initials, name, role, bio]) => (
              <article key={name} className="bg-[#101010] p-6">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-primary text-xl font-extrabold text-black">
                  {initials}
                </div>
                <h3 className="mt-8 text-2xl text-primary">{name}</h3>
                <p className="mt-1 text-xs uppercase text-gold">{role}</p>
                <p className="mt-5 text-sm leading-relaxed text-gray-400">{bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="clients" className="px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl border-y border-primary/20 py-12">
          <p className="text-[10px] font-bold uppercase text-gold sm:text-xs">Trusted by</p>
          <h2 className="mt-5 max-w-3xl text-4xl leading-none text-primary md:text-6xl">
            Organisations we've helped be understood.
          </h2>
          <div className="mt-10 grid gap-3 md:grid-cols-5">
            {projects.map((project) => (
              <div key={project.client} className="border-t border-primary/20 pt-4 text-lg text-primary/80">
                {project.client}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-5xl text-balance text-5xl leading-[0.9] text-primary md:text-7xl lg:text-8xl">
            Be clearly understood before you're evaluated, funded, or trusted.
          </h2>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-gray-400 md:text-lg">
            Tell us about your mission. We'll make it visible, credible, and fundable.
          </p>
          <a
            href="mailto:hello@qratecc.com"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary py-2 pl-5 pr-2 text-base font-bold text-black"
          >
            hello@qratecc.com
            <span className="grid h-10 w-10 place-items-center rounded-full bg-black">
              <Mail size={18} className="text-primary" />
            </span>
          </a>
        </div>
      </section>

      <footer className="px-4 pb-8 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 border-t border-primary/20 pt-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-2xl font-extrabold text-primary">QRATE.<span className="text-xs text-primary/50">EST. 2024</span></p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
              Creative communications that help mission-driven organisations communicate their impact and earn the support they need.
            </p>
          </div>
          <div>
            <p className="mb-4 text-xs uppercase text-gold">Studio</p>
            {['Who we serve', 'Services', 'Team', 'Clients'].map((item) => (
              <a key={item} href={`#${item === 'Who we serve' ? 'serve' : item.toLowerCase()}`} className="block py-1 text-sm text-primary/70">
                {item}
              </a>
            ))}
          </div>
          <div>
            <p className="mb-4 text-xs uppercase text-gold">Contact</p>
            <a href="mailto:hello@qratecc.com" className="block py-1 text-sm text-primary/70">
              hello@qratecc.com
            </a>
            <p className="mt-2 flex items-center gap-2 text-sm text-primary/70">
              <MapPin size={15} /> Kigali, Rwanda
            </p>
            <div className="mt-5 flex gap-4 text-sm text-primary/70">
              <a href="#top">Instagram</a>
              <a href="#top">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl text-xs text-primary/40">
          © 2026 Qrate Creative Communications. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

export default App;
