import { notFound } from "next/navigation";
import Image from "next/image";
import { FileText, Download } from "lucide-react";

const KITS: Record<string, {
  nombre: string;
  descripcion: string;
  archivos: { label: string; filename: string }[];
}> = {
  prensa: {
    nombre: "Kit de Prensa",
    descripcion: "Encontrás a continuación el material oficial de Ellas Lideran Santa Fe 2027 para medios de comunicación.",
    archivos: [
      { label: "Media Kit 2027", filename: "media-kit.pdf" },
    ],
  },
  sponsors: {
    nombre: "Kit para Sponsors",
    descripcion: "Encontrás a continuación el material oficial de Ellas Lideran Santa Fe 2027 para potenciales sponsors.",
    archivos: [
      { label: "Media Kit 2027", filename: "media-kit.pdf" },
      { label: "Tarifario de Auspicios", filename: "tarifario-sponsors.pdf" },
    ],
  },
  planes: {
    nombre: "Kit de Planes",
    descripcion: "Encontrás a continuación el material oficial de Ellas Lideran Santa Fe 2027 con la propuesta completa de planes.",
    archivos: [
      { label: "Media Kit 2027", filename: "media-kit.pdf" },
      { label: "Tarifario de Planes", filename: "tarifario-planes.pdf" },
    ],
  },
};

export default async function KitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const kit = KITS[slug];
  if (!kit) notFound();

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="flex justify-center mb-10">
          <Image
            src="/logo-ellas-lideran-white.png"
            alt="Ellas Lideran Santa Fe"
            width={180}
            height={72}
            className="h-14 w-auto"
          />
        </div>

        {/* Card */}
        <div className="bg-white/5 border border-white/10 rounded-3xl px-8 py-10">
          <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-medium mb-2">
            Segunda Edición · 2027
          </p>
          <h1 className="text-white text-2xl font-semibold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            {kit.nombre}
          </h1>
          <p className="text-white/50 text-sm leading-relaxed mb-10">
            {kit.descripcion}
          </p>

          <div className="flex flex-col gap-4">
            {kit.archivos.map((archivo) => (
              <a
                key={archivo.filename}
                href={`/${archivo.filename}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 bg-white/5 hover:bg-[#c9a84c]/10 border border-white/10 hover:border-[#c9a84c]/40 rounded-2xl px-6 py-5 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#c9a84c]/15 flex items-center justify-center shrink-0">
                    <FileText size={18} className="text-[#c9a84c]" />
                  </div>
                  <span className="text-white text-sm font-medium">{archivo.label}</span>
                </div>
                <Download size={16} className="text-white/30 group-hover:text-[#c9a84c] transition-colors shrink-0" />
              </a>
            ))}
          </div>
        </div>

        <p className="text-white/20 text-xs text-center mt-8">
          Este material es confidencial y fue enviado de forma personalizada.
        </p>
      </div>
    </div>
  );
}
