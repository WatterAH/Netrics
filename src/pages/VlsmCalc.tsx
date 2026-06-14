import { useState } from "react";
import { LayoutPanelLeft, Plus, Trash2 } from "lucide-react";
import { type SubnetReq, type VlsmSubnet, calculateVlsm } from "../lib/vlsm";

let nextId = 3;

export default function VlsmCalc() {
  const [baseIp, setBaseIp] = useState("");
  const [prefix, setPrefix] = useState("24");
  const [reqs, setReqs] = useState<SubnetReq[]>([
    { id: 1, name: "LAN A", hosts: "" },
    { id: 2, name: "LAN B", hosts: "" },
  ]);
  const [results, setResults] = useState<VlsmSubnet[] | null>(null);
  const [error, setError] = useState("");

  const addReq = () =>
    setReqs((r) => [...r, { id: nextId++, name: "", hosts: "" }]);
  const removeReq = (id: number) =>
    setReqs((r) => r.filter((x) => x.id !== id));
  const updateReq = (id: number, field: "name" | "hosts", value: string) =>
    setReqs((r) => r.map((x) => (x.id === id ? { ...x, [field]: value } : x)));

  const handleCalculate = () => {
    setError("");
    const ipOk =
      /^\d{1,3}(\.\d{1,3}){3}$/.test(baseIp.trim()) &&
      !baseIp.split(".").some((o) => parseInt(o) > 255);
    if (!ipOk) {
      setError("Dirección IP base inválida.");
      setResults(null);
      return;
    }

    const p = parseInt(prefix);
    if (isNaN(p) || p < 0 || p > 30) {
      setError("El prefijo debe estar entre 0 y 30.");
      setResults(null);
      return;
    }

    const res = calculateVlsm(baseIp.trim(), p, reqs);
    if (typeof res === "string") {
      setError(res);
      setResults(null);
    } else setResults(res);
  };

  const columns = [
    "Subred",
    "Hosts req.",
    "Red / CIDR",
    "Máscara",
    "Primer host",
    "Último host",
    "Broadcast",
    "Hosts util.",
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
          Calculadora VLSM
        </h1>
        <p className="text-zinc-500 mt-1">
          Asigna subredes con máscaras de longitud variable, optimizando el uso
          del espacio de direcciones.
        </p>
      </div>

      <div className="rounded-xl border border-zinc-200 p-5 mb-5">
        <p className="text-sm font-medium text-zinc-950 mb-4">
          Configuración de red
        </p>

        <div className="flex gap-3 items-end mb-6">
          <div className="flex-1">
            <label className="block text-xs font-medium text-zinc-600 mb-1.5">
              Dirección IP base
            </label>
            <input
              type="text"
              value={baseIp}
              onChange={(e) => setBaseIp(e.target.value)}
              placeholder="192.168.1.0"
              className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm font-mono text-zinc-950 placeholder-zinc-400 outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-1 transition"
            />
          </div>
          <div className="w-24">
            <label className="block text-xs font-medium text-zinc-600 mb-1.5">
              Prefijo
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm font-mono">
                /
              </span>
              <input
                type="number"
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                min={0}
                max={30}
                className="w-full rounded-md border border-zinc-200 bg-white pl-6 pr-3 py-2 text-sm font-mono text-zinc-950 outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-1 transition"
              />
            </div>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-zinc-600">
              Subredes requeridas
            </p>
            <button
              onClick={addReq}
              className="flex items-center gap-1 text-xs text-zinc-600 hover:text-zinc-950 transition-colors cursor-pointer"
            >
              <Plus size={12} /> Agregar subred
            </button>
          </div>

          <div className="space-y-2">
            <div className="grid grid-cols-[1fr_120px_32px] gap-2 px-0.5">
              <span className="text-xs text-zinc-400">Nombre</span>
              <span className="text-xs text-zinc-400">Hosts necesarios</span>
            </div>
            {reqs.map((r) => (
              <div
                key={r.id}
                className="grid grid-cols-[1fr_120px_32px] gap-2 items-center"
              >
                <input
                  type="text"
                  value={r.name}
                  onChange={(e) => updateReq(r.id, "name", e.target.value)}
                  placeholder="Nombre de subred"
                  className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-950 placeholder-zinc-400 outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-1 transition"
                />
                <input
                  type="number"
                  value={r.hosts}
                  onChange={(e) => updateReq(r.id, "hosts", e.target.value)}
                  placeholder="0"
                  min={1}
                  className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm font-mono text-zinc-950 placeholder-zinc-400 outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-1 transition"
                />
                <button
                  onClick={() => removeReq(r.id)}
                  disabled={reqs.length <= 1}
                  className="flex items-center justify-center h-8 w-8 rounded-md text-zinc-400 hover:text-red-500 hover:bg-red-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {error && <p className="text-xs text-red-600 mb-3">{error}</p>}

        <button
          onClick={handleCalculate}
          className="w-full rounded-md cursor-pointer bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
        >
          Calcular VLSM
        </button>
      </div>

      {results && (
        <div className="rounded-xl border border-zinc-200 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-zinc-100 bg-zinc-50/50 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-950">
                Asignación de subredes
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">
                Ordenadas de mayor a menor — {results.length} subred
                {results.length !== 1 ? "es" : ""}
              </p>
            </div>
            <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-600">
              {baseIp}/{prefix}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50/30">
                  {columns.map((col) => (
                    <th
                      key={col}
                      className="text-left px-4 py-2.5 text-zinc-500 font-medium whitespace-nowrap"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {results.map((s, i) => (
                  <tr key={i} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-zinc-950">
                      {s.name}
                    </td>
                    <td className="px-4 py-3 text-zinc-600">
                      {s.hostsRequired}
                    </td>
                    <td className="px-4 py-3 font-mono text-zinc-800">
                      {s.networkAddress}/{s.cidr}
                    </td>
                    <td className="px-4 py-3 font-mono text-zinc-500">
                      {s.subnetMask}
                    </td>
                    <td className="px-4 py-3 font-mono text-zinc-800">
                      {s.firstHost}
                    </td>
                    <td className="px-4 py-3 font-mono text-zinc-800">
                      {s.lastHost}
                    </td>
                    <td className="px-4 py-3 font-mono text-zinc-500">
                      {s.broadcastAddress}
                    </td>
                    <td className="px-4 py-3 text-zinc-600">{s.usableHosts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!results && (
        <div className="rounded-xl border border-dashed border-zinc-200 h-48 flex flex-col items-center justify-center gap-2 text-zinc-400">
          <LayoutPanelLeft size={20} strokeWidth={1.5} />
          <p className="text-sm">
            Configura la red y las subredes para ver los resultados
          </p>
        </div>
      )}
    </div>
  );
}
