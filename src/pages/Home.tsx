import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";

const tools = [
  {
    to: "/cidr",
    tag: "CIDR",
    title: "Calculadora de Subredes",
    description:
      "Calcula subredes, rangos de IPs, broadcast, máscaras de red y hosts disponibles usando notación CIDR.",
    features: [
      "Dirección de red y broadcast",
      "Máscara de subred y wildcard",
      "Rango de hosts utilizables",
      "Clase de IP",
    ],
  },
  {
    to: "/vlsm",
    tag: "VLSM",
    title: "Calculadora VLSM",
    description:
      "Divide una red con máscaras de longitud variable, optimizando el espacio según los requisitos de cada subred.",
    features: [
      "Múltiples subredes",
      "Máscaras variables por subred",
      "Asignación ordenada por tamaño",
      "Tabla de resultados completa",
    ],
  },
];

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="mb-12">
        <div className="inline-flex items-center rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-600 mb-4">
          Redes de Computadoras
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-950 mb-3">
          Calcula redes IP
        </h1>
        <p className="text-zinc-500 text-base max-w-lg">
          Dos calculadoras especializadas para diseño de subredes. CIDR para
          cálculos de una sola red, VLSM para asignación eficiente de múltiples
          subredes.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {tools.map(({ to, tag, title, description, features }) => (
          <div
            key={to}
            className="rounded-xl border border-zinc-200 bg-white p-6 flex flex-col gap-5 hover:border-zinc-300 transition-colors"
          >
            <div>
              <span className="inline-flex items-center rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-xs font-medium text-zinc-700 mb-3">
                {tag}
              </span>
              <h2 className="text-base font-semibold text-zinc-950 mb-1.5">
                {title}
              </h2>
              <p className="text-sm text-zinc-500 leading-relaxed">
                {description}
              </p>
            </div>

            <ul className="space-y-1.5">
              {features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2 text-sm text-zinc-600"
                >
                  <Check size={14} className="text-gray-400" />
                  {f}
                </li>
              ))}
            </ul>

            <Link
              to={to}
              className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 hover:text-zinc-700 transition-colors"
            >
              Abrir calculadora
              <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-16 pt-8 border-t border-zinc-100">
        <p className="text-xs text-zinc-400">
          Netrics - Herramientas para redes • Cabrera Aquino Diego - Tlahuel Méndez Samuel Oswaldo
        </p>
      </div>
    </div>
  );
}
