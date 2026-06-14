import { ipToInt, intToIp, getIpClass } from "./ip";

export interface CidrResult {
  networkAddress: string;
  broadcastAddress: string;
  firstHost: string;
  lastHost: string;
  subnetMask: string;
  wildcardMask: string;
  totalHosts: number;
  usableHosts: number;
  cidr: number;
  ipClass: string;
}

export function calculateCidr(input: string): CidrResult | null {
  const match = input.trim().match(/^(\d{1,3}(?:\.\d{1,3}){3})\/(\d{1,2})$/);
  if (!match) return null;
  const [, ip, prefixStr] = match;
  const prefix = parseInt(prefixStr);
  if (prefix < 0 || prefix > 32) return null;
  if (ip.split(".").some((o) => parseInt(o) > 255)) return null;

  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const ipInt = ipToInt(ip);
  const network = (ipInt & mask) >>> 0;
  const broadcast = (network | ~mask) >>> 0;
  const totalHosts = Math.pow(2, 32 - prefix);
  const usableHosts = prefix >= 31 ? totalHosts : Math.max(0, totalHosts - 2);

  return {
    networkAddress: intToIp(network),
    broadcastAddress: intToIp(broadcast),
    firstHost: prefix >= 31 ? intToIp(network) : intToIp(network + 1),
    lastHost: prefix >= 31 ? intToIp(broadcast) : intToIp(broadcast - 1),
    subnetMask: intToIp(mask),
    wildcardMask: intToIp(~mask >>> 0),
    totalHosts,
    usableHosts,
    cidr: prefix,
    ipClass: getIpClass(ip),
  };
}
