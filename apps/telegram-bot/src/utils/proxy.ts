import { socksConnector } from "fetch-socks";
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
  const u = new URL(proxyUrl); // URL parses socks5:// fine
  const connector = socksConnector({
    type: 5,
    host: u.hostname,
    port: Number(u.port),
    userId: decodeURIComponent(u.username) || undefined,
    password: decodeURIComponent(u.password) || undefined,
  });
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
