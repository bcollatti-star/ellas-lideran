import { notFound } from "next/navigation";
import Image from "next/image";
import { Download, FileText } from "lucide-react";

const KITS: Record<string, {
  nombre: string;
  subtitulo: string;
  descripcion: string;
  archivos: { label: string; descripcion: string; filename: string }[];
}> = {
  prensa: {
    nombre: "Kit de Prensa",
    subtitulo: "Material oficial para medios",
    descripcion: "Gracias por tu interés en Ellas Lideran Santa Fe. A continuación encontrás el material oficial de la segunda edición 2027, listo para su uso periodístico.",
    archivos: [
      {
        label: "Media Kit 2027",
        descripcion: "Presentación institucional, datos y recursos visuales",
        filename: "media-kit.pdf",
      },
    ],
  },
  sponsors: {
    nombre: "Kit para Sponsors",
    subtitulo: "Propuesta de auspicio 2027",
    descripcion: "Gracias por tu interés en acompañar Ellas Lideran Santa Fe. A continuación encontrás el material completo con toda la información del evento y las opciones de auspicio disponibles.",
    archivos: [
      {
        label: "Media Kit 2027",
        descripcion: "Presentación institucional, impacto y audiencia",
        filename: "media-kit.pdf",
      },
      {
        label: "Tarifario de Auspicios",
        descripcion: "Planes y beneficios para sponsors",
        filename: "tarifario-sponsors.pdf",
      },
    ],
  },
  planes: {
    nombre: "Propuesta Comercial",
    subtitulo: "Planes y beneficios 2027",
    descripcion: "Gracias por tu interés en Ellas Lideran Santa Fe. A continuación encontrás el material completo con la presentación del evento y la propuesta de planes disponibles.",
    archivos: [
      {
        label: "Media Kit 2027",
        descripcion: "Presentación institucional, impacto y audiencia",
        filename: "media-kit.pdf",
      },
      {
        label: "Propuesta de Planes",
        descripcion: "Opciones de participación y beneficios",
        filename: "tarifario-planes.pdf",
      },
    ],
  },
};

export default async function KitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const kit = KITS[slug];
  if (!kit) notFound();

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 80% 10%, rgba(218,169,37,0.15) 0%, transparent 55%), radial-gradient(ellipse at 15% 85%, rgba(62,47,82,0.3) 0%, transparent 55%), #1C1C1C",
      }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(196,151,42,1) 1px, transparent 1px), linear-gradient(90deg, rgba(196,151,42,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Top gold line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A24C] to-transparent" />

      {/* SVG curves top right */}
      <svg
        aria-hidden="true"
        className="absolute top-0 right-0 w-56 h-56 sm:w-80 sm:h-80 pointer-events-none opacity-20"
        viewBox="0 0 400 400"
        fill="none"
      >
        <path d="M400 0 C330 75 250 115 195 210 C140 305 75 345 0 400" stroke="#C6A24C" strokeWidth="1.5"/>
        <path d="M400 55 C340 120 265 158 215 245 C165 332 100 365 30 400" stroke="#C6A24C" strokeWidth="1"/>
        <path d="M400 110 C348 168 280 205 238 282 C196 359 135 385 65 400" stroke="#DAA925" strokeWidth="0.7"/>
      </svg>

      {/* SVG plum panel bottom left */}
      <svg
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-40 h-48 pointer-events-none"
        viewBox="0 0 220 270"
        fill="none"
      >
        <path d="M0 270 L0 65 C55 42 118 82 158 148 C198 214 210 270 210 270 Z" fill="#3E2F52" opacity="0.45"/>
        <path d="M0 270 L0 128 C38 110 75 138 100 185 C125 232 142 270 142 270 Z" fill="#3E2F52" opacity="0.28"/>
        <path d="M0 78 C55 42 118 82 158 148" stroke="#C6A24C" strokeWidth="1.2" opacity="0.5"/>
      </svg>

      <div className="relative z-10 w-full max-w-lg">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Image
            src="/logo-ellas-lideran-white.png"
            alt="Ellas Lideran Santa Fe"
            width={260}
            height={104}
            className="h-12 w-auto"
          />
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-12 bg-[#C6A24C]/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#C6A24C]" />
          <div className="h-px w-12 bg-[#C6A24C]/40" />
        </div>

        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-[#C6A24C] text-[10px] uppercase tracking-[0.3em] font-medium mb-3">
            Segunda Edición · Santa Fe · 2027
          </p>
          <h1
            className="text-white text-3xl sm:text-4xl font-semibold mb-3"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {kit.nombre}
          </h1>
          <p className="text-[#C6A24C]/70 text-sm tracking-wide italic mb-6">{kit.subtitulo}</p>
          <p className="text-white/50 text-sm leading-relaxed max-w-md mx-auto">
            {kit.descripcion}
          </p>
        </div>

        {/* Files */}
        <div className="flex flex-col gap-4 mb-10">
          {kit.archivos.map((archivo, i) => (
            <a
              key={archivo.filename}
              href={`/${archivo.filename}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-5 rounded-2xl px-6 py-5 border border-white/10 hover:border-[#C6A24C]/50 transition-all duration-300 overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.04)",
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse at 10% 50%, rgba(198,162,76,0.08) 0%, transparent 70%)",
                }}
              />
              <div className="relative w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border border-[#C6A24C]/25 bg-[#C6A24C]/10">
                <FileText size={18} className="text-[#C6A24C]" />
              </div>
              <div className="relative flex-1 min-w-0">
                <p className="text-white text-sm font-semibold mb-0.5">{archivo.label}</p>
                <p className="text-white/35 text-xs">{archivo.descripcion}</p>
              </div>
              <div className="relative flex items-center gap-2 text-white/25 group-hover:text-[#C6A24C] transition-colors duration-200 shrink-0">
                <span className="text-xs hidden sm:block">Abrir</span>
                <Download size={15} />
              </div>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center border-t border-white/8 pt-8">
          <p className="text-white/20 text-[11px] leading-relaxed">
            Este material fue preparado especialmente para vos.<br />
            Es confidencial y de uso exclusivo del destinatario.
          </p>
          <a
            href="https://instagram.com/ellaslideransantafe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-white/20 hover:text-[#C6A24C] text-[11px] transition-colors"
          >
            @ellaslideransantafe
          </a>
        </div>
      </div>
    </div>
  );
}
