const navLinks = [
    { label: "Inicio", href: "#inicio" },
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Servicios", href: "#servicios" },
    { label: "Herbolaria", href: "#herbolaria" },
    { label: "Galería", href: "#galeria" },
    { label: "Ubicación", href: "#ubicacion" },
  ];

  import React, { useState } from "react";
import {
  Phone,
  MapPin,
  Calendar,
  Sparkles,
  Leaf,
  Heart,
  Clock,
  CheckCircle2,
  Menu,
  X,
  Eye,
  ArrowUpRight,
  ShieldCheck,
  Share2,
  Activity,
} from "lucide-react";

const BUSINESS_CONFIG = {
  brandName: "Barby",
  tagline: "Terapeuta corporal especializada en corrección muscular",
  missionQuote: "Tu bienestar es mi misión",
  shareQuote: "Comparte esta información con quien pueda necesitarla",
  whatsappNumber: "322 109 3155",
  whatsappRaw: "3221093155",
  whatsappIntl: "523221093155",
  address: "Sirena 45, San Vicente",
  scheduleDays: "Miércoles a viernes",
  modality: "Atención presencial con previa reservación",
};

function buildWhatsAppUrl(serviceName) {
  const baseText = serviceName
    ? `Hola Barby, me gustaría solicitar información y agendar una cita para: ${serviceName}. Atiendo que la modalidad es presencial con previa reservación (miércoles a viernes) en Sirena 45, San Vicente.`
    : `Hola Barby, me gustaría solicitar información y agendar una cita. Atiendo que la modalidad es presencial con previa reservación (miércoles a viernes) en Sirena 45, San Vicente.`;
  return `https://wa.me/${BUSINESS_CONFIG.whatsappIntl}?text=${encodeURIComponent(baseText)}`;
}

const SERVICES_DATA = [
  {
    id: "terapia-integral",
    title: "Terapia integral",
    duration: "60 o 90 min",
    category: "Terapia corporal",
    description:
      "Una sesión personalizada en la que combino diferentes técnicas terapéuticas según las necesidades de cada persona.",
    highlights: [
      "Duración de 60 o 90 minutos",
      "Técnicas terapéuticas combinadas",
      "Atención personalizada",
    ],
  },
  {
    id: "masaje-terapeutico",
    title: "Masaje terapéutico",
    duration: "60 min",
    category: "Terapia corporal",
    description:
      "Sesión enfocada en aliviar tensiones musculares, favorecer la movilidad y brindar descanso corporal en un ambiente cálido y cuidado.",
    highlights: [
      "Duración de 60 minutos",
      "Alivio de dolor y tensiones",
      "Mejora de la movilidad",
    ],
  },
  {
    id: "terapia-neuromuscular",
    title: "Terapia neuromuscular",
    duration: "60 min",
    category: "Corrección muscular",
    description:
      "Abordaje especializado en corrección muscular para atender contracturas y sobrecargas acumuladas de manera puntual.",
    highlights: [
      "Duración de 60 minutos",
      "Especialidad en corrección muscular",
      "Atención a contracturas y tensión",
    ],
  },
  {
    id: "consultas-herbolaria",
    title: "Consultas de herbolaria",
    duration: "Previa reservación",
    category: "Herbolaria",
    description:
      "Orientación herbolaria enfocada en el bienestar físico y emocional mediante el acompañamiento natural con plantas.",
    highlights: [
      "Enfoque de bienestar integral",
      "Acompañamiento personalizado",
      "Atención miércoles a viernes",
    ],
  },
  {
    id: "productos-base-plantas",
    title: "Elaboración de productos a base de plantas",
    duration: "Consulta disponibilidad",
    category: "Herbolaria",
    description:
      "Preparados naturales elaborados a base de plantas pensados para complementar el cuidado corporal y el bienestar cotidiano.",
    highlights: [
      "Elaborados a base de plantas",
      "Complemento de bienestar natural",
      "Pedidos e información por WhatsApp",
    ],
  },
];

function BarbyLogoEmblem({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-label="Emblema Barby"
      className="shrink-0"
    >
      <circle cx="50" cy="50" r="44" fill="#FFFFFF" stroke="#C59B6D" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="39" fill="#FCE8EA" opacity="0.65" />
      {/* Silueta estilizada de espalda y cabeza */}
      <circle cx="52" cy="27" r="7.5" fill="none" stroke="#6E263D" strokeWidth="2" />
      <path
        d="M36 68 C37 50, 41 40, 52 40 C63 40, 67 50, 68 68"
        fill="none"
        stroke="#6E263D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M52 43 L52 66" stroke="#8E3A54" strokeWidth="1.5" strokeLinecap="round" />
      {/* Detalle floral lateral */}
      <circle cx="24" cy="64" r="7" fill="#FADADD" stroke="#8E3A54" strokeWidth="1.4" />
      <circle cx="24" cy="64" r="2.2" fill="#6E263D" />
      <path d="M18 52 C14 45, 16 37, 22 33 C24 41, 22 48, 18 52 Z" fill="#8AA38B" />
      <path d="M29 74 C34 79, 41 81, 46 78 C41 73, 34 72, 29 74 Z" fill="#8AA38B" />
    </svg>
  );
}

function IllustrationCardArt({ kind }) {
  switch (kind) {
    case "integral":
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full object-cover" role="img" aria-label="Terapia integral Barby">
          <rect width="400" height="260" fill="#FCE8EA" />
          <circle cx="315" cy="66" r="54" fill="#FADADD" />
          <path d="M0 212 Q110 175 220 205 T400 185 L400 260 L0 260 Z" fill="#F7F1EB" />
          <circle cx="200" cy="116" r="54" fill="#FFFFFF" stroke="#C59B6D" strokeWidth="2.5" />
          <circle cx="202" cy="88" r="9" fill="none" stroke="#6E263D" strokeWidth="2.2" />
          <path d="M182 142 C184 118, 190 105, 202 105 C214 105, 220 118, 222 142" fill="none" stroke="#6E263D" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M202 109 L202 140" stroke="#8E3A54" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="164" cy="144" r="10" fill="#FADADD" stroke="#6E263D" strokeWidth="1.6" />
          <path d="M153 128 C147 118, 150 106, 158 101 C161 112, 159 122, 153 128 Z" fill="#8AA38B" />
          <path d="M55 186 Q135 154 215 180 T345 164" stroke="#6E263D" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "masaje":
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full object-cover" role="img" aria-label="Masaje terapéutico">
          <rect width="400" height="260" fill="#F7F1EB" />
          <circle cx="95" cy="75" r="48" fill="#FADADD" />
          <rect x="65" y="138" width="270" height="68" rx="22" fill="#FFFFFF" stroke="#E5C7CE" strokeWidth="2" />
          <rect x="85" y="124" width="230" height="22" rx="11" fill="#FADADD" />
          <path d="M145 98 Q200 72 255 98" stroke="#6E263D" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="295" cy="172" r="14" fill="#FCE8EA" stroke="#6E263D" strokeWidth="1.8" />
        </svg>
      );
    case "neuromuscular":
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full object-cover" role="img" aria-label="Terapia neuromuscular">
          <rect width="400" height="260" fill="#FCE8EA" />
          <circle cx="200" cy="130" r="82" fill="#FFFFFF" opacity="0.9" />
          <path d="M135 95 C170 75, 230 75, 265 95" stroke="#6E263D" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M125 130 C170 112, 230 112, 275 130" stroke="#8E3A54" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M135 165 C170 148, 230 148, 265 165" stroke="#6E263D" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="200" cy="130" r="11" fill="#FADADD" stroke="#6E263D" strokeWidth="2" />
        </svg>
      );
    case "herbolaria":
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full object-cover" role="img" aria-label="Consultas de herbolaria">
          <rect width="400" height="260" fill="#F7F1EB" />
          <circle cx="310" cy="185" r="56" fill="#FADADD" />
          <path d="M145 195 C140 125, 180 75, 235 62 C232 122, 200 170, 145 195 Z" fill="#DCE8DF" stroke="#5E7A66" strokeWidth="2" />
          <path d="M150 190 L225 78" stroke="#5E7A66" strokeWidth="2" strokeLinecap="round" />
          <path d="M175 148 L152 132 M192 122 L172 108 M188 134 L214 130" stroke="#5E7A66" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "productos":
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full object-cover" role="img" aria-label="Productos a base de plantas">
          <rect width="400" height="260" fill="#FCE8EA" />
          <rect x="115" y="92" width="64" height="106" rx="14" fill="#FFFFFF" stroke="#6E263D" strokeWidth="2" />
          <rect x="128" y="74" width="38" height="20" rx="6" fill="#FADADD" stroke="#6E263D" strokeWidth="2" />
          <rect x="124" y="124" width="46" height="44" rx="6" fill="#FADADD" />
          <ellipse cx="245" cy="174" rx="44" ry="24" fill="#FFFFFF" stroke="#6E263D" strokeWidth="2" />
          <ellipse cx="245" cy="166" rx="36" ry="14" fill="#DCE8DF" stroke="#5E7A66" strokeWidth="1.5" />
          <path d="M270 118 C285 95, 312 88, 325 96 C318 118, 295 128, 270 118 Z" fill="#DCE8DF" stroke="#5E7A66" strokeWidth="1.8" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full object-cover" role="img" aria-label="Espacio de atención Barby">
          <rect width="400" height="260" fill="#F7F1EB" />
          <rect x="45" y="42" width="310" height="176" rx="24" fill="#FFFFFF" stroke="#E5C7CE" strokeWidth="2" />
          <circle cx="125" cy="130" r="40" fill="#FADADD" />
          <path d="M190 105 H300 M190 130 H275 M190 155 H250" stroke="#6E263D" strokeWidth="3" strokeLinecap="round" />
          <circle cx="295" cy="155" r="12" fill="#FCE8EA" stroke="#6E263D" strokeWidth="2" />
        </svg>
      );
  }
}

const GALLERY_ITEMS = [
  {
    id: "gal-1",
    title: "Terapia integral (60 o 90 min)",
    category: "Servicios",
    caption:
      "Una sesión personalizada en la que combino diferentes técnicas terapéuticas según las necesidades de cada persona.",
    serviceForBooking: "Terapia integral (60 o 90 minutos)",
    art: "integral",
  },
  {
    id: "gal-2",
    title: "Masaje terapéutico (60 min)",
    category: "Servicios",
    caption: "Alivio del dolor y tensiones musculares para recuperar el bienestar corporal.",
    serviceForBooking: "Masaje terapéutico (60 minutos)",
    art: "masaje",
  },
  {
    id: "gal-3",
    title: "Terapia neuromuscular (60 min)",
    category: "Servicios",
    caption: "Corrección muscular enfocada en contracturas, postura y mejora de la movilidad.",
    serviceForBooking: "Terapia neuromuscular (60 minutos)",
    art: "neuromuscular",
  },
  {
    id: "gal-4",
    title: "Consultas de herbolaria",
    category: "Herbolaria",
    caption: "Acompañamiento natural con plantas para favorecer el bienestar físico y emocional.",
    serviceForBooking: "Consultas de herbolaria",
    art: "herbolaria",
  },
  {
    id: "gal-5",
    title: "Productos a base de plantas",
    category: "Herbolaria",
    caption: "Elaboración artesanal de productos naturales a base de plantas.",
    serviceForBooking: "Elaboración de productos a base de plantas",
    art: "productos",
  },
  {
    id: "gal-6",
    title: "Atención en Sirena 45, San Vicente",
    category: "Espacio",
    caption: "Sesiones presenciales con previa reservación de miércoles a viernes.",
    serviceForBooking: "",
    art: "espacio",
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [lightboxItem, setLightboxItem] = useState(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const categories = ["Todos", "Servicios", "Herbolaria", "Espacio"];
  const filteredGallery =
    selectedCategory === "Todos"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const navLinks = [
    { label: "Inicio", href: "#inicio" },
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Servicios", href: "#servicios" },
    { label: "Herbolaria", href: "#herbolaria" },
    { label: "Galería", href: "#galeria" },
    { label: "Ubicación", href: "#ubicacion" },
  ];

  const keyBenefits = [
    {
      icon: Sparkles,
      title: "Alivio del dolor y tensiones",
      desc: "Atención dedicada a contracturas, sobrecarga y molestias musculares.",
    },
    {
      icon: Activity,
      title: "Mejora de la movilidad",
      desc: "Corrección muscular integral para recuperar soltura y confort corporal.",
    },
    {
      icon: Heart,
      title: "Bienestar físico y emocional",
      desc: "Acompañamiento cercano que une terapias corporales y herbolaria.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FCE8EA] text-[#3A262C]">
      {/* Barra superior */}
      <header className="sticky top-0 z-40 bg-[#FCE8EA]/95 backdrop-blur-md border-b border-[#F2B8C6]/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-3">
            <BarbyLogoEmblem size={42} />
            <div>
              <span className="block font-bold tracking-wide text-[#6E263D] text-xl leading-none">
                {BUSINESS_CONFIG.brandName}
              </span>
              <span className="block text-[11px] text-[#6B545B] mt-0.5">
                Terapeuta corporal · Corrección muscular
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#3A262C]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#6E263D] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#6E263D] text-white px-4 py-2 text-sm font-medium hover:bg-[#581D30] transition-colors shadow-xs"
            >
              <Phone className="w-4 h-4" />
              {BUSINESS_CONFIG.whatsappNumber}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg bg-[#FADADD] text-[#6E263D]"
            aria-label="Abrir o cerrar menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FCE8EA] border-b border-[#F2B8C6] px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 text-sm font-medium text-[#3A262C] hover:text-[#6E263D]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6E263D] text-white px-4 py-2.5 text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              Agendar por WhatsApp ({BUSINESS_CONFIG.whatsappNumber})
            </a>
          </div>
        )}
      </header>

      {/* 1. INICIO */}
      <section id="inicio" className="py-14 sm:py-20 bg-gradient-to-b from-[#FADADD] via-[#FCE8EA] to-[#F7F1EB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#F2B8C6] text-[#6E263D] text-xs font-semibold">
              <Heart className="w-3.5 h-3.5" />
              {BUSINESS_CONFIG.missionQuote} ♡
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#6E263D] leading-tight">
              ¿Conoces a alguien que vive con dolor, contracturas o tensión muscular?
            </h1>

            <p className="text-base sm:text-lg text-[#4A353B] leading-relaxed max-w-2xl">
              ¿Siente que su cuerpo necesita atención, pero no sabe qué terapia puede ser adecuada para él o ella?{" "}
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#6E263D] text-white text-sm font-medium mt-1">
                Tal vez aquí tenemos algo que puede ayudarle... ♡
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#6E263D] text-white px-6 py-3.5 text-sm sm:text-base font-semibold hover:bg-[#581D30] transition-colors shadow-sm"
              >
                <Phone className="w-4 h-4" />
                Reservar cita por WhatsApp
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#6E263D] border border-[#F2B8C6] px-6 py-3.5 text-sm sm:text-base font-semibold hover:bg-[#FADADD]/50 transition-colors"
              >
                Ver servicios
              </a>
            </div>

            {/* 3 pilares del volante */}
            <div className="grid sm:grid-cols-3 gap-3 pt-3">
              {keyBenefits.map((b) => {
                const IconComponent = b.icon;
                return (
                  <div
                    key={b.title}
                    className="rounded-2xl bg-white/95 border border-[#F2B8C6] p-4 space-y-1.5"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#6E263D] text-white flex items-center justify-center">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <p className="text-sm font-bold text-[#6E263D] leading-snug">{b.title}</p>
                    <p className="text-xs text-[#4A353B] leading-relaxed">{b.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#FADADD] border border-[#F2B8C6] p-4 sm:p-5 shadow-sm">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-white">
                <IllustrationCardArt kind="integral" />
              </div>
              <div className="mt-4 px-1 pb-1 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider font-bold text-[#6E263D]">
                    TERAPIA INTEGRAL · 60 O 90 MIN
                  </p>
                  <p className="text-xs sm:text-sm text-[#3A262C] mt-1 leading-snug">
                    Una sesión personalizada en la que combino diferentes técnicas terapéuticas según las necesidades de cada persona.
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl("Terapia integral (60 o 90 min)")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#6E263D] text-white px-4 py-2 text-xs font-semibold hover:bg-[#581D30]"
                >
                  Agendar <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Franja destacada tipo volante */}
      <div className="bg-[#6E263D] text-white py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-sm font-medium">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:underline"
          >
            <Phone className="w-4 h-4" />
            <span className="font-bold text-base">{BUSINESS_CONFIG.whatsappNumber}</span>
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            {BUSINESS_CONFIG.address}
          </span>
          <span className="inline-flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {BUSINESS_CONFIG.scheduleDays} ({BUSINESS_CONFIG.modality})
          </span>
        </div>
      </div>

      {/* 2. SOBRE MÍ */}
      <section id="sobre-mi" className="py-16 bg-white border-b border-[#F2B8C6]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10 items-center">
          <div className="rounded-3xl bg-[#FADADD]/60 border border-[#F2B8C6] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <BarbyLogoEmblem size={54} />
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6E263D]">
                  Sobre Barby
                </span>
                <p className="text-sm font-semibold text-[#4A353B]">
                  {BUSINESS_CONFIG.tagline}
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-[#6E263D]">
              “{BUSINESS_CONFIG.missionQuote}”
            </h2>
            <p className="text-[#4A353B] leading-relaxed">
              En <strong>Barby</strong> cada sesión está pensada para escuchar lo que tu cuerpo necesita, combinando terapias corporales, corrección muscular integral y herbolaria en un entorno cálido y de confianza.
            </p>
            <p className="text-[#4A353B] leading-relaxed">
              Atendemos de manera presencial con previa reservación de <strong>miércoles a viernes</strong> en <strong>{BUSINESS_CONFIG.address}</strong>.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Corrección muscular integral",
                desc: "Abordaje personalizado para aliviar dolor, contracturas y tensiones musculares acumuladas.",
              },
              {
                title: "Terapias corporales adaptadas a cada persona",
                desc: "Combinación de técnicas terapéuticas de acuerdo con el estado y objetivo de cada sesión.",
              },
              {
                title: "Herbolaria y productos a base de plantas",
                desc: "Complemento natural mediante consultas de herbolaria y preparados elaborados a base de plantas.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#FCE8EA]/70 border border-[#F2B8C6] p-5 flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#6E263D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-[#6E263D] text-base">{item.title}</h3>
                  <p className="text-sm text-[#4A353B] mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICIOS */}
      <section id="servicios" className="py-16 bg-[#FCE8EA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6E263D]">
              Catálogo oficial
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#6E263D] mt-1">
              Servicios disponibles
            </h2>
            <p className="text-[#4A353B] mt-2">
              Elige el servicio que deseas consultar y envíanos un mensaje directo por WhatsApp para coordinar tu cita.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => (
              <article
                key={service.id}
                className="rounded-3xl bg-white border border-[#F2B8C6] p-6 flex flex-col justify-between shadow-2xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#FADADD] text-[#6E263D] text-xs font-semibold">
                      {service.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6B545B]">
                      <Clock className="w-3.5 h-3.5 text-[#6E263D]" />
                      {service.duration}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#6E263D]">{service.title}</h3>
                  <p className="text-sm text-[#4A353B] leading-relaxed">{service.description}</p>

                  <ul className="space-y-1.5 pt-1">
                    {service.highlights.map((h) => (
                      <li key={h} className="text-xs text-[#3A262C] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6E263D]" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-[#FCE8EA]">
                  <a
                    href={buildWhatsAppUrl(`${service.title} (${service.duration})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6E263D] text-white px-4 py-2.5 text-sm font-semibold hover:bg-[#581D30] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Agendar por WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HERBOLARIA */}
      <section id="herbolaria" className="py-16 bg-[#F7F1EB] border-y border-[#E5C7CE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-[#F2B8C6] bg-[#FADADD]/60 aspect-[4/3]">
            <IllustrationCardArt kind="herbolaria" />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCE8DF] text-[#3B5443] text-xs font-semibold">
              <Leaf className="w-3.5 h-3.5" /> Herbolaria y productos naturales
            </span>
            <h2 className="text-3xl font-bold text-[#6E263D]">
              Consultas de herbolaria y elaboración de productos a base de plantas
            </h2>
            <p className="text-[#4A353B] leading-relaxed">
              Como parte del enfoque de bienestar integral, Barby ofrece orientación en herbolaria y elabora productos naturales a base de plantas para acompañar tu cuidado diario.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white border border-[#F2B8C6] p-4">
                <h3 className="font-semibold text-[#6E263D]">Consultas de herbolaria</h3>
                <p className="text-sm text-[#4A353B] mt-1">
                  Sesión de orientación herbolaria enfocada en bienestar integral con previa reservación.
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-[#F2B8C6] p-4">
                <h3 className="font-semibold text-[#6E263D]">Productos a base de plantas</h3>
                <p className="text-sm text-[#4A353B] mt-1">
                  Preparados elaborados a base de plantas; consulta existencias y pedidos por WhatsApp.
                </p>
              </div>
            </div>
            <div className="pt-1">
              <a
                href={buildWhatsAppUrl("Consultas de herbolaria / Productos a base de plantas")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#6E263D] text-white px-5 py-3 text-sm font-semibold hover:bg-[#581D30] transition-colors"
              >
                <Phone className="w-4 h-4" />
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. GALERÍA */}
      <section id="galeria" className="py-16 bg-[#FCE8EA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#6E263D]">
                Servicios y espacio
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#6E263D] mt-1">
                Galería de Barby
              </h2>
              <p className="text-[#4A353B] mt-1 text-sm sm:text-base">
                Conoce cada terapia y preparado natural disponible en nuestro espacio.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#6E263D] text-white"
                        : "bg-white text-[#6E263D] border border-[#F2B8C6] hover:bg-[#FADADD]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl bg-white border border-[#F2B8C6] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] bg-[#FADADD]/40 overflow-hidden">
                    <IllustrationCardArt kind={item.art} />
                  </div>
                  <div className="p-5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FADADD] text-[#6E263D] text-[11px] font-semibold">
                      {item.category}
                    </span>
                    <h3 className="font-bold text-[#6E263D] text-lg mt-2">{item.title}</h3>
                    <p className="text-sm text-[#4A353B] mt-1 leading-relaxed">{item.caption}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E263D] hover:underline"
                  >
                    <Eye className="w-4 h-4" /> Ver detalle
                  </button>

                  <a
                    href={buildWhatsAppUrl(item.serviceForBooking || item.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#6E263D] text-white px-4 py-1.5 text-xs font-semibold hover:bg-[#581D30]"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. UBICACIÓN Y CONTACTO */}
      <section id="ubicacion" className="py-16 bg-white border-t border-[#F2B8C6]/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-12 gap-8 items-stretch">
          <div className="md:col-span-7 rounded-3xl bg-[#FADADD]/65 border border-[#F2B8C6] p-6 sm:p-8 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6E263D]">
              Ubicación y contacto
            </span>
            <h2 className="text-3xl font-bold text-[#6E263D]">
              Agenda tu cita presencial con Barby
            </h2>
            <p className="text-[#4A353B] leading-relaxed">
              La atención es presencial con previa reservación. Escríbenos por WhatsApp para coordinar el horario que mejor se adapte a ti.
            </p>

            <div className="space-y-3.5 pt-1">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#6E263D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#6B545B]">Dirección</p>
                  <p className="font-semibold text-[#3A262C]">{BUSINESS_CONFIG.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-[#6E263D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#6B545B]">Días de atención</p>
                  <p className="font-semibold text-[#3A262C]">{BUSINESS_CONFIG.scheduleDays}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#6E263D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#6B545B]">WhatsApp oficial</p>
                  <p className="font-semibold text-[#3A262C]">{BUSINESS_CONFIG.whatsappNumber}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 rounded-3xl bg-[#FCE8EA] border border-[#F2B8C6] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-white text-[#6E263D] text-xs font-semibold">
                {BUSINESS_CONFIG.modality}
              </span>
              <h3 className="text-2xl font-bold text-[#6E263D]">
                ¿Listo para agendar tu sesión?
              </h3>
              <p className="text-sm text-[#4A353B] leading-relaxed">
                Toca el botón de WhatsApp para enviar un mensaje directo al <strong>{BUSINESS_CONFIG.whatsappNumber}</strong>.
              </p>
              <p className="text-xs font-semibold text-[#6E263D] inline-flex items-center gap-1.5 pt-1">
                <Share2 className="w-3.5 h-3.5" />
                {BUSINESS_CONFIG.shareQuote} ♡
              </p>
            </div>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6E263D] text-white px-5 py-3.5 text-sm font-semibold hover:bg-[#581D30] transition-colors shadow-sm"
            >
              <Phone className="w-4 h-4" />
              Enviar mensaje por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 7. PIE DE PÁGINA */}
      <footer className="bg-[#FADADD] border-t border-[#F2B8C6] py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-3">
            <BarbyLogoEmblem size={44} />
            <div className="space-y-1">
              <p className="font-bold text-[#6E263D] text-lg leading-none">
                {BUSINESS_CONFIG.brandName} · {BUSINESS_CONFIG.missionQuote} ♡
              </p>
              <p className="text-sm text-[#4A353B]">
                {BUSINESS_CONFIG.tagline} · {BUSINESS_CONFIG.address}
              </p>
              <p className="text-xs text-[#6B545B]">
                Atención: {BUSINESS_CONFIG.scheduleDays} · WhatsApp: {BUSINESS_CONFIG.whatsappNumber} · {BUSINESS_CONFIG.shareQuote}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#6E263D]">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:underline">
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="hover:underline inline-flex items-center gap-1 bg-transparent border-0 text-[#6E263D] font-semibold p-0"
            >
              <ShieldCheck className="w-3.5 h-3.5" /> Aviso de privacidad
            </button>
          </div>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar a Barby por WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#6E263D] text-white px-4 py-3 text-sm font-semibold shadow-lg hover:bg-[#581D30] transition-colors"
      >
        <Phone className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Modal Lightbox de Galería */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden border border-[#F2B8C6] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/3] bg-[#FCE8EA]">
              <IllustrationCardArt kind={lightboxItem.art} />
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-[#6E263D]">{lightboxItem.category}</span>
                  <h3 className="text-xl font-bold text-[#6E263D]">{lightboxItem.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  className="p-1.5 rounded-full bg-[#FCE8EA] text-[#6E263D] border-0"
                  aria-label="Cerrar vista ampliada"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-[#4A353B]">{lightboxItem.caption}</p>
              <div className="pt-2 flex justify-end gap-2">
                <a
                  href={buildWhatsAppUrl(lightboxItem.serviceForBooking || lightboxItem.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#6E263D] text-white px-4 py-2 text-xs font-semibold hover:bg-[#581D30]"
                >
                  <Phone className="w-3.5 h-3.5" /> Agendar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Aviso de Privacidad */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 border border-[#F2B8C6] shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#6E263D]">Aviso de Privacidad</h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="p-1.5 rounded-full bg-[#FCE8EA] text-[#6E263D] border-0"
                aria-label="Cerrar aviso de privacidad"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#4A353B] leading-relaxed">
              Este sitio web informativo de <strong>Barby</strong> no almacena formularios ni bases de datos en el navegador. Cuando decides iniciar contacto por WhatsApp al número <strong>{BUSINESS_CONFIG.whatsappNumber}</strong>, la comunicación se realiza directamente en la plataforma de WhatsApp para coordinar tu cita en <strong>{BUSINESS_CONFIG.address}</strong> ({BUSINESS_CONFIG.scheduleDays}).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}