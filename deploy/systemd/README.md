# Host systemd units

These units run on the production host itself, not in Docker. The deploy workflow does **not** install them; they are kept here so a new server can be set up the same way.

## warp-proxy-check

Restarts the `warp-proxy` container when its WARP tunnel is dead.

`warp-proxy` (see `docker-compose.prod.yml`) is the SOCKS5 proxy the bot uses to reach Telegram (`TELEGRAM_PROXY=socks5h://botrelay:<password>@warp-proxy:1080`). Sometimes a fresh container never completes its WARP handshake and stays stuck until restarted, because a restart gets a new source port. wireproxy pings `CheckAlive` through the tunnel and reports the result on `/readyz` (published on `127.0.0.1:9080` only); this timer restarts the container when that endpoint fails.

Requirements on the host:

- `/etc/wireproxy/config` contains `CheckAlive = 1.1.1.1` in `[Interface]` (owned by `65532:65532`, mode `600`); start from [`deploy/wireproxy/config.example`](../wireproxy/config.example);
- the `warp-proxy` service runs with `--info 0.0.0.0:9080` and publishes `127.0.0.1:9080:9080`;
- `curl` is installed.

Install:

```bash
sudo install -m 644 deploy/systemd/warp-proxy-check.service deploy/systemd/warp-proxy-check.timer /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now warp-proxy-check.timer
```

Check:

```bash
curl -sS http://127.0.0.1:9080/readyz; echo       # {"1.1.1.1":<timestamp>} while the tunnel is up
systemctl list-timers warp-proxy-check            # next run is filled in
sudo journalctl -u warp-proxy-check -n 20         # "readyz failed, restarting warp-proxy" after a restart
```

Test: `sudo docker stop telegram-bot-warp-proxy-1`; within 2 minutes the timer starts it again.

Remove: `sudo systemctl disable --now warp-proxy-check.timer`, then delete both files from `/etc/systemd/system/`.
