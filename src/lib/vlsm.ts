import { ipToInt, intToIp } from "./ip";

export interface SubnetReq {
  id: number;
  name: string;
  hosts: string;
}

export interface VlsmSubnet {
  name: string;
  hostsRequired: number;
  networkAddress: string;
  broadcastAddress: string;
  firstHost: string;
  lastHost: string;
  subnetMask: string;
  cidr: number;
  usableHosts: number;
}

export function calculateVlsm(
  baseIp: string,
  prefix: number,
  reqs: SubnetReq[],
): VlsmSubnet[] | string {
  const baseInt = ipToInt(baseIp);
  const baseMask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const networkBase = (baseInt & baseMask) >>> 0;
  const totalSpace = Math.pow(2, 32 - prefix);

  const sorted = [...reqs]
    .map((r) => ({ ...r, hostsNum: parseInt(r.hosts) || 0 }))
    .filter((r) => r.hostsNum > 0)
    .sort((a, b) => b.hostsNum - a.hostsNum);

  if (sorted.length === 0)
    return "Agrega al menos una subred con hosts requeridos.";

  const results: VlsmSubnet[] = [];
  let current = networkBase;

  for (const req of sorted) {
    const needed = req.hostsNum + 2;
    let bits = 0;
    while (Math.pow(2, bits) < needed) bits++;
    const cidr = 32 - bits;
    const blockSize = Math.pow(2, bits);

    if (current + blockSize > networkBase + totalSpace) {
      return `Espacio insuficiente en /${prefix} para todas las subredes.`;
    }

    const mask = (0xffffffff << bits) >>> 0;
    const broadcast = (current + blockSize - 1) >>> 0;

    results.push({
      name: req.name.trim() || `Subred ${results.length + 1}`,
      hostsRequired: req.hostsNum,
      networkAddress: intToIp(current),
      broadcastAddress: intToIp(broadcast),
      firstHost: intToIp(current + 1),
      lastHost: intToIp(broadcast - 1),
      subnetMask: intToIp(mask),
      cidr,
      usableHosts: blockSize - 2,
    });

    current = (current + blockSize) >>> 0;
  }

  return results;
}
