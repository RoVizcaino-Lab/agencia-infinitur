import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube } from "lucide-react";

// Each link scrolls to its section (see useScrollToHash in About.jsx / FAQ.jsx)
const conocenos = [
  { to: "/conocenos#modalidades", label: "Tipos de viajes" },
  { to: "/conocenos#historia", label: "Nuestra historia" }, // "¡Somos Infinitur!"
  { to: "/conocenos#filosofia", label: "Filosofía" }, // "Nuestra filosofía y quién te guía"
];

// Each one opens its tab on "Lo que debes saber"
const debesSaber = [
  { to: "/lo-que-debes-saber#reservar", label: "¿Cómo reservar?" },
  { to: "/lo-que-debes-saber#seguro", label: "Seguro médico" },
  { to: "/lo-que-debes-saber#cancelaciones", label: "Cancelaciones" },
  { to: "/lo-que-debes-saber#politicas", label: "Políticas de viaje" },
];

const socials = [
  { href: "https://www.instagram.com/viaja_con_marinerus", icon: Instagram, label: "Instagram" },
  { href: "https://www.facebook.com/marinerus.infinitur", icon: Facebook, label: "Facebook" },
  { href: "https://www.tiktok.com/@viaja_con_marinerus", icon: TikTokIcon, label: "TikTok" },
  { href: "https://www.youtube.com/@viaja_con_marinerus", icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="bg-carbon text-white/90">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-20 py-16 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-5">
          <div data-testid="footer-logo" className="flex items-center gap-3 h-16">
            <img
              src="/infinitur-logo-color.jpg"
              alt="INFINITUR"
              className="h-full w-auto object-contain flex-shrink-0 bg-white rounded-xl p-0.5"
            />
            <span className="leading-none text-white">
              <span
                className="block text-[27px] tracking-wide"
                style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}
              >
                INFINITUR
              </span>
              <span
                className="block text-[14px] mt-1 text-white/60 tracking-[0.02em]"
                style={{ fontFamily: "'Brygada 1918', Georgia, serif", fontStyle: "italic", fontWeight: 400 }}
              >
                ¡El viaje de los viajes!
              </span>
            </span>
          </div>
          <p className="text-white/70 leading-relaxed max-w-sm text-[19px]">
            Tours en grupos pequeños por México, América y Europa. Con un guía que te trata como amigo.
          </p>
          <div className="flex items-center gap-3 pt-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                data-testid={`footer-social-${s.label.toLowerCase()}`}
                className="w-12 h-12 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <s.icon size={24} className="text-white" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="CONÓCENOS" items={conocenos} />
        <FooterCol title="LO QUE DEBES SABER" items={debesSaber} />
      </div>
      <div className="border-t border-white/10 py-6 px-5 text-center text-[15px] text-white/40 space-y-2">
        <div>
          <Link
            to="/aviso-de-privacidad"
            data-testid="footer-privacy-link"
            className="text-white/70 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white"
          >
            Aviso de privacidad
          </Link>
        </div>
        <div>© {new Date().getFullYear()} INFINITUR · ¡El viaje de los viajes! · infinitur.com</div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div className="md:col-span-3">
      <div className="font-ui uppercase text-[15px] tracking-[0.18em] text-orange-500 font-bold mb-4">{title}</div>
      <ul className="space-y-2.5 text-[17px]">
        {items.map((it) => (
          <li key={it.label}>
            <Link to={it.to} className="text-white/80 hover:text-white">{it.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TikTokIcon({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V9.5a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.93Z" />
    </svg>
  );
}
