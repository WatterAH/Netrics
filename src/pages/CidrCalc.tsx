import { useState } from "react";
import { type CidrResult, calculateCidr } from "../lib/cidr";
import { Search } from "lucide-react";

const rows: { label: string; key: keyof CidrResult; mono?: boolean }[] = [
  { label: "Dirección de red", key: "networkAddress", mono: true },
  { label: "Dirección de broadcast", key: "broadcastAddress", mono: true },
  { label: "Primer host", key: "firstHost", mono: true },
  { label: "Último host", key: "lastHost", mono: true },
  { label: "Máscara de subred", key: "subnetMask", mono: true },
  { label: "Wildcard mask", key: "wildcardMask", mono: true },
  { label: "Prefijo CIDR", key: "cidr" },
  { label: "Total de hosts", key: "totalHosts" },
  { label: "Hosts utilizables", key: "usableHosts" },
  { label: "Clase IP", key: "ipClass" },
];

function formatValue(key: keyof CidrResult, value: string | number): string {
  if (key === "cidr") return `/${value}`;
  if (key === "totalHosts" || key === "usableHosts")
    return Number(value).toLocaleString();
  return String(value);
}

export default function CidrCalc() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<CidrResult | null>(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    setError("");
    const res = calculateCidr(input);
    if (!res) {
      setError("Formato inválido. Usa notación CIDR — ej: 192.168.1.0/24");
      setResult(null);
    } else {
      setResult(res);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
          Calculadora CIDR
        </h1>
        <p className="text-zinc-500 mt-1">
          Calcula información de subred a partir de una dirección IP en notación
          CIDR.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-xl border border-zinc-200 p-5">
            <label className="block text-sm font-medium text-zinc-900 mb-3">
              Dirección IP / Prefijo
            </label>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCalculate()}
              placeholder="192.168.1.0/24"
              className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm font-mono text-zinc-950 placeholder-zinc-400 outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-1 transition"
            />
            {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
            <button
              onClick={handleCalculate}
              className="mt-3 w-full rounded-md cursor-pointer bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
            >
              Calcular
            </button>

            <div className="mt-4 pt-4 border-t border-zinc-100">
              <p className="text-xs font-medium text-zinc-500 mb-2">Ejemplos</p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "10.0.0.0/8",
                  "172.16.0.0/16",
                  "192.168.1.0/24",
                  "192.168.1.64/26",
                ].map((ex) => (
                  <button
                    key={ex}
                    onClick={() => {
                      setInput(ex);
                      setError("");
                    }}
                    className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-xs font-mono text-zinc-600 hover:bg-zinc-100 transition-colors"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 p-5">
            <p className="text-xs font-medium text-zinc-500 mb-3">
              Prefijos comunes
            </p>
            <div className="space-y-1.5">
              {[
                ["/8", "16,777,214 hosts", "Clase A"],
                ["/16", "65,534 hosts", "Clase B"],
                ["/24", "254 hosts", "Clase C"],
                ["/25", "126 hosts", ""],
                ["/26", "62 hosts", ""],
                ["/30", "2 hosts", "Enlace punto a punto"],
              ].map(([prefix, hosts, note]) => (
                <div
                  key={prefix}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="font-mono font-medium text-zinc-800">
                    {prefix}
                  </span>
                  <span className="text-zinc-500">{hosts}</span>
                  {note && <span className="text-zinc-400">{note}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          {result ? (
            <div className="rounded-xl border border-zinc-200 overflow-hidden">
              <div className="px-5 py-3.5 border-b border-zinc-100 bg-zinc-50/50">
                <p className="text-sm font-medium text-zinc-950">Resultados</p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Red{" "}
                  <span className="font-mono">
                    {result.networkAddress}/{result.cidr}
                  </span>
                </p>
              </div>
              <div className="divide-y divide-zinc-100">
                {rows.map(({ label, key, mono }) => (
                  <div
                    key={key}
                    className="flex items-center justify-between px-5 py-3"
                  >
                    <span className="text-sm text-zinc-600">{label}</span>
                    <span
                      className={`text-sm text-zinc-950 font-medium ${mono ? "font-mono" : ""}`}
                    >
                      {formatValue(key, result[key])}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-zinc-200 h-64 flex flex-col items-center justify-center gap-2 text-zinc-400">
              <Search size={24}  />
              <p className="text-sm">
                Ingresa una dirección CIDR para ver los resultados
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
