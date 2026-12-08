import {
  socksConnector,
  socksDispatcher,
  type SocksProxies,
} from "fetch-socks";
import { Agent } from "undici";
import { lookup } from "node:dns/promises";

/**
 * Build an undici dispatcher that tunnels through a SOCKS5 proxy.
 * The name is looked up locally (/etc/hosts first, IPv4 only) before the proxy is asked.
 * Returns undefined when no proxy is configured → fetch goes direct (unchanged behavior).
 * @param proxyUrl - a socks5://user:pass@host:port string, or undefined
 */
export function makeProxyDispatcher(proxyUrl: string | undefined) {
  if (!proxyUrl) return undefined;
  const connector = socksConnector(toSocksProxy(proxyUrl));
  return new Agent({
    connect: async (opts, callback) => {
      let address: string;
      try {
        address = (await lookup(opts.hostname, { family: 4 })).address;
      } catch (err) {
        callback(err as Error, null);
        return;
      }

      connector(
        {
          ...opts,
          hostname: address,
          servername: opts.servername ?? opts.hostname,
        },
        callback,
      );
    },
  });
}

export function makeChainedProxyDispatcher(first?: string, second?: string) {
  if (!second) return makeProxyDispatcher(first);
  if (!first) return socksDispatcher(toSocksProxy(second));
  return socksDispatcher([toSocksProxy(first), toSocksProxy(second)]);
}

function toSocksProxy(url: string) {
  const u = new URL(url); // URL parses socks5:// fine
  return {
    type: 5,
    host: u.hostname,
    port: Number(u.port),
    userId: decodeURIComponent(u.username),
    password: decodeURIComponent(u.password),
  } satisfies SocksProxies;
}
