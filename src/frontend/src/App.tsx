const facilities = [
  {
    icon: "🖥️",
    title: "Smart Classes",
    desc: "Technology-enabled classrooms for interactive digital learning",
  },
  {
    icon: "👩‍🏫",
    title: "Experienced Teachers",
    desc: "Dedicated faculty committed to nurturing every student's potential",
  },
  {
    icon: "💰",
    title: "Affordable Fees",
    desc: "Quality education accessible to every family in the community",
  },
  {
    icon: "⚽",
    title: "Playground",
    desc: "Spacious outdoor grounds for sports, games, and recreation",
  },
  {
    icon: "🛡️",
    title: "Safe Campus",
    desc: "Secure, supervised environment ensuring student safety at all times",
  },
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?w=600",
    alt: "Students in classroom activity",
  },
  {
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600",
    alt: "Students studying together",
  },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function App() {
  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* ── HEADER ── */}
      <header className="gradient-header text-white py-5 px-4 text-center">
        <h1
          className="text-2xl md:text-3xl font-bold tracking-tight"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Evergreen Academy Junior High School
        </h1>
        <p className="mt-1 text-sm md:text-base font-light opacity-90">
          Established 1982 | English Medium
        </p>
      </header>

      {/* ── NAV ── */}
      <nav className="bg-nav sticky top-0 z-50 shadow-md" data-ocid="main-nav">
        <div className="flex justify-center flex-wrap gap-1 px-4 py-3">
          {[
            { label: "Home", id: "home" },
            { label: "About", id: "about" },
            { label: "Facilities", id: "facilities" },
            { label: "Gallery", id: "gallery" },
            { label: "Contact", id: "contact" },
          ].map(({ label, id }) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollTo(id)}
              className="text-white font-semibold text-sm px-4 py-2 rounded-lg hover:bg-white/10 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              data-ocid={`nav-${id}`}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center text-center px-4"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <span className="inline-block bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-semibold px-5 py-2 rounded-full mb-6 tracking-wide">
            🎓 Free Admission for Girls
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            Welcome to
            <br />
            Evergreen Academy
          </h2>
          <p className="text-lg md:text-xl text-white/85 font-light mb-8">
            Building Bright Futures with Quality Education
          </p>
          <button
            onClick={() => scrollTo("contact")}
            type="button"
            className="btn-orange text-lg"
            data-ocid="hero-cta"
          >
            Contact Now
          </button>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section
        id="about"
        className="py-16 px-4 bg-background"
        data-ocid="about-section"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            About Our School
          </h2>
          <div
            className="w-16 h-1 rounded-full mx-auto mb-6"
            style={{ background: "#ff9800" }}
          />
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Established in 1982, Evergreen Academy Junior High School is
            committed to excellence in education. We provide a safe,
            disciplined, and inspiring environment for students to grow
            academically and morally. With over four decades of service to the
            community, we remain steadfast in shaping young minds into
            confident, responsible citizens ready to meet the challenges of
            tomorrow.
          </p>
        </div>
      </section>

      {/* ── FACILITIES ── */}
      <section
        id="facilities"
        className="py-16 px-4"
        style={{ background: "#f1f8e9" }}
        data-ocid="facilities-section"
      >
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Our Facilities
          </h2>
          <div
            className="w-16 h-1 rounded-full mx-auto mb-10"
            style={{ background: "#ff9800" }}
          />
          <div className="flex flex-wrap justify-center gap-5">
            {facilities.map((f) => (
              <div
                key={f.title}
                className="bg-card rounded-2xl shadow-card hover:shadow-elevated transition-smooth p-6 flex flex-col items-center text-center w-full sm:w-56 md:w-52"
                data-ocid={`facility-card-${f.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <span className="text-4xl mb-3">{f.icon}</span>
                <h3 className="font-semibold text-base text-primary mb-2">
                  {f.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section
        id="gallery"
        className="py-16 px-4 bg-background"
        data-ocid="gallery-section"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            School Gallery
          </h2>
          <div
            className="w-16 h-1 rounded-full mx-auto mb-10"
            style={{ background: "#ff9800" }}
          />
          <div className="flex flex-wrap justify-center gap-6">
            {galleryImages.map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                className="w-full sm:w-72 md:w-80 rounded-2xl shadow-elevated object-cover aspect-video hover:scale-105 transition-smooth"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        className="py-16 px-4"
        style={{ background: "#f1f8e9" }}
        data-ocid="contact-section"
      >
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Contact Us
          </h2>
          <div
            className="w-16 h-1 rounded-full mx-auto mb-8"
            style={{ background: "#ff9800" }}
          />
          <div className="bg-card rounded-2xl shadow-elevated p-8 text-left space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📍</span>
              <div>
                <p className="font-semibold text-primary text-sm">Address</p>
                <p className="text-muted-foreground">
                  Peer Street No. 12, Saharanpur
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">📞</span>
              <div>
                <p className="font-semibold text-primary text-sm">Phone</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  <a
                    href="tel:9045450675"
                    className="text-muted-foreground hover:text-primary transition-smooth"
                    data-ocid="contact-phone-1"
                  >
                    9045450675
                  </a>
                  <span className="text-muted-foreground">|</span>
                  <a
                    href="tel:9219192045"
                    className="text-muted-foreground hover:text-primary transition-smooth"
                    data-ocid="contact-phone-2"
                  >
                    9219192045
                  </a>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">💬</span>
              <div>
                <p className="font-semibold text-primary text-sm">WhatsApp</p>
                <a
                  href="https://wa.me/919045450675"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-smooth"
                  data-ocid="contact-whatsapp"
                >
                  Chat with us on WhatsApp
                </a>
              </div>
            </div>
            <div className="pt-2 text-center">
              <a
                href="tel:9045450675"
                className="btn-orange inline-block w-full text-center"
                data-ocid="contact-cta"
              >
                📞 Call Us Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-footer-green text-white py-5 px-4 text-center">
        <p className="text-sm font-medium">
          © {new Date().getFullYear()} Evergreen Academy Junior High School
        </p>
        <p className="text-xs text-white/60 mt-1">
          Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white/90 transition-smooth"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      {/* ── FIXED: CALL BUTTON ── */}
      <a
        href="tel:9045450675"
        className="btn-call fixed z-50 flex items-center gap-2 shadow-elevated"
        style={{ bottom: "90px", right: "20px" }}
        aria-label="Call school"
        data-ocid="fixed-call-btn"
      >
        📞 Call Now
      </a>

      {/* ── FIXED: WHATSAPP BUTTON ── */}
      <a
        href="https://wa.me/919045450675"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed z-50 w-14 h-14 rounded-full shadow-elevated flex items-center justify-center hover:scale-110 transition-smooth"
        style={{ bottom: "20px", right: "20px", background: "#25D366" }}
        data-ocid="fixed-whatsapp-btn"
      >
        <span className="sr-only">Chat on WhatsApp</span>
        <svg
          viewBox="0 0 32 32"
          width="32"
          height="32"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.68 4.61 1.86 6.5L4 29l7.74-1.83A11.93 11.93 0 0 0 16 27c6.627 0 12-5.373 12-12S22.627 3 16 3Zm6.07 16.43c-.26.73-1.5 1.38-2.07 1.44-.53.06-1.02.26-3.44-.72-2.9-1.15-4.74-4.07-4.88-4.26-.14-.19-1.12-1.49-1.12-2.84s.71-2.01.96-2.28c.26-.27.56-.34.75-.34.19 0 .38.002.54.01.18.008.42-.07.65.5.26.62.88 2.14.96 2.29.08.15.13.33.03.53-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.77 1.27 1.65 2.06 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.13.64-.08.17-.21.74-.86.94-1.15.2-.29.4-.24.67-.14.27.1 1.7.8 2 .95.3.15.5.22.57.34.07.12.07.7-.19 1.43Z" />
        </svg>
      </a>
    </div>
  );
}
