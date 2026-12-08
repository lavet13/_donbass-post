# Telegram Bot — TODO

Backlog + progress log. Tags follow the `todo-comments.nvim` convention (FIX/HACK/PERF/NOTE/TODO).

---

## 🔴 Urgent — spreadsheet ingestion (manual job to delegate)

- [ ] **Automate the 6-file → 3-upload pipeline** — a manager drops six spreadsheets into
      Telegram ("Ваня, обновляй <date>"); they're consolidated into three workbooks by hand and
      uploaded through the old site's PrimeFaces `upload.php`. Fully specced from a
      before/after pair [2026-07-23] — no unknowns left.

      **Auth:** `POST https://workplace-post.ru/api/auth/manager` with `{login, password}`
      → `{tokenManager}`; send `Authorization: Bearer <tokenManager>` on all three uploads.
      Credentials go in env (never committed); token lifetime not yet measured — fetch fresh
      per run rather than caching until we know.

      **Transform, source → output (verified against real files, not assumed):**

      1. `Отслеживание июн.xlsx` + `Отслеживание июл.xlsx` → **`отслеживание.xlsx`** →
         `POST /api/cargo-tracking/upload-data`
         - Merge the two workbooks sheet-by-sheet, keeping all three sheet names and columns:
           `Ведомость грузов` (A:F) · `Учет прибывших` (A:D) · `СВХ ведомости` (A:F).
         - Both months end up in one sheet (verified: 1442 rows spanning 06.2026 + 07.2026).
         - **Move the header from row 2 to row 1** — row 1 in the source is a stray `1`.
         - Convert leaked Excel serials to real dates (`46192` → `2026-07-03`); leave
           `dd.mm.yyyy` strings as-is.
         - Trim on first blank ТТН — `max_row` is padded to 50000.
         - Do NOT over-clean: the junk row in `Учет прибывших` and the unnamed 6th column in
           `СВХ ведомости` are present in the accepted output.

      2. `Ведомость_прибывших_из_ЛДНР_в_Ростов.xlsx` + `Ведомость учета прибывших - ЛНР.xlsx`
         → **`отслеживание_ростов.xlsx`** → `POST /api/tracking`
         - ONE sheet, two column blocks **side by side, positional — NOT a join**:
           cols 1–5 = Ростов (Дата прибытия · № ТТН · Дата выдачи, пересылки · Отпралено Др дост ·
           Трек, идентификатор, код), cols 6–9 = ЛНР (№ ТТН · Дата передачи (в "ПЛ") ·
           Населенный пункт выдачи · № декларации "ПЛ"). Blocks have different lengths
           (225 vs 186 in the sample); shorter one just runs out.
         - **Current-period sheet only** from each source (`Июль 26`, `26`). The ~100 historical
           month sheets are NOT uploaded — this is what keeps the job small.
         - Dates are written with a **leading backtick** (`` `03.07.2026 ``) to force text.

      3. `Ведомость заказов ALI.xlsx` + `2019 Ведомость заказов ИМ.xlsx` → **`им.xlsx`** →
         `POST /api/im-tracking`
         - ONE sheet, the two **aggregate** sheets stacked vertically (`им` then `ALI`;
           verified 180 + 779 = 959 rows). Monthly sheets are ignored.
         - Keep 5 columns: `ПРОМОКОД` · `СУММА В ТТН` · `дата` · `ОПЛАТА БЕЗНАЛ` ·
           `идентификатор`.
         - **Map by header NAME, not position** — `идентификатор` is col 24 in ИМ but col 22 in
           ALI (ИМ has extra `ОПЛАТА НАЛ` / `ДРУГИЕ ДОСТАВЩИКИ`). All five names are unique in
           both sources, so name-mapping is safe here (unlike the tracking family, where
           `СУММА`/`ДАТА` repeat).
         - Skip rows 2–3 of the aggregate sheets — they're TOTALS, not data.

      **Still to capture before writing the uploader:** one real upload request per endpoint
      (DevTools → Network) to confirm multipart field name + content-type, and whether the API
      is idempotent on re-upload of the same period.

      **Implementation shape:** `bot.on("message:document")` → `getFile` → parse with SheetJS
      (already a dependency in apps/web) → the three transforms above → auth → three POSTs,
      behind a manager-only RBAC gate, one success/failure reply per upload. Route by filename
      pattern (batch order isn't guaranteed) and reject unrecognised names loudly. **Verify the
      Bot API `getFile` size ceiling** before committing — largest source file here is 3.1 MB.

## Remaining — do next

- [ ] **SMTP: reproduce the PHP order emails on the Node side** — migrated
      `/api/orders/*` endpoints dropped the PHP customer-confirmation email (no mail
      sender on Node yet). Full inventory from the legacy handlers (grep `->send(`):
      every form sent ONE email to the customer (`$emailTo`); **two sent a second copy**
      to `yuraturchin73@yandex.com` — `add_order_dostavka-ali.php` and
      `add_order_dostavka-rus.php` (the `$turchin` recipient). `add_order_commers.php`
      sent none (both sends commented). Both two-email forms are ALREADY live on Node
      (dostavka-ali = aliexpress-rostov, dostavka-rus), so that manager copy is already
      not going out. When SMTP lands: customer confirmation on all migrated forms, plus
      yuraturchin73@yandex.com on dostavka-ali + dostavka-rus. Captured the address now
      because it's the one piece not recoverable once reg.ru is frozen.
- [ ] **localStorage persistence for apps/web forms** — same behaviour as the pick-up-point form
      (survive reload and section toggles). **Check TanStack Form first**: it may already have a
      persistence/hydration story, and hand-rolling over it would be the wrong kind of work.
      Verify against the installed version's docs before writing anything. The pick-up-point
      lessons that transfer regardless: store the meaningful state, not raw control values; replay
      structure before pouring values; namespace the storage key per form.
- [ ] **refactor `packages/ui/src/ui/main-nav.tsx` to the Radix-UI compound pattern** — same
      treatment already applied to `<???>` (confirm which component that was — the note had the
      same path twice). Goal is adopting Radix's model project-wide; the hooks involved have gone
      stale in memory. Worth reading Radix's own source for a complex primitive (Drawer/Dialog) to
      re-derive the pattern rather than copying an API surface: context + slot/asChild composition,
      controllable state (`useControllableState`), `useComposedRefs`, `useLayoutEffect` SSR guard.
      Card/ref this once the pattern is re-learned — it's exactly the reproduce-from-memory kind.
- [ ] **Yandex Maps clusterer on the web app** — `ymap3-components`, "Example 2: map with
      clusterer": `YMapCustomClusterer` with `marker` / `cluster` / `gridSize={64}` / `features`,
      inside `YMapComponentsProvider apiKey=…`. Needs an API key + the point list (reuse
      `/api/point/post` from workplace-post.ru, which already returns `{id,name,address}`).
      Open: do the points need coordinates the current API doesn't return? Check before starting.
- [ ] **TODO: lint for dead exports** — knip / ts-prune / eslint no-unused-exports, so the next
      orphaned export (like isManagerSubscribed) surfaces automatically (tsc won't — exports are
      assumed used).
- [ ] **PERF: `getAllManagers()` full-scan to resolve one chatId** in resolveManagerCommand —
      fine now; if managers grow, targeted findFirst({ chatId, isActive, userRoles some MANAGER })
      → { userId } | null. YAGNI.
- [ ] **restructure `notifications/types.ts`** — one file holds shared helpers
      (phone/email/text/inn/positive/validatePickupTime), three payload schemas, and their
      sub-objects (~400 lines). Split: `notifications/schemas/_helpers.ts` + one file per payload,
      re-exported from an index. Do it once the schemas settle — file moves are cheap, churn isn't.
- [ ] **`/api/notify` receives display STRINGS, not ids** — the old site resolves
      pointFrom/deliveryCompany to names (`${point.name}, ${point.address}`) before POSTing, so
      the bot prints text it can't join on. Migrate to sending raw ids + DB lookup at format time.
- [ ] **NOTE: old-site JS: recipient transform resolves pointTo OR deliveryCompany** (early
      return), never both — so deliveryCompany would ship as a raw id. Latent only: pointTo is
      never set for this endpoint today, so the branch never fires.

## Structural cleanup (reactive — pure file moves)

See `project-organization-strategies.md`.

- [ ] **TODO: `core/` for shared infra** (prisma/config/env/router/bot) — later,
      big import churn, only once feature folders exist to contrast against.
- [ ] **`packages/contracts` — share zod schemas between web + bot** — payload shape defined twice.
      A Yarn 4 workspace package (like @donbass-post/forms/ui) exporting the schemas; `z.infer`
      replaces both hand-written types. NOT gRPC — both sides are TS. **Blocked on owning the
      endpoint**: web POSTs to workplace-post.ru, and the bot's real client is the PHP site's JS,
      so a shared contract wouldn't bind either producer today. Do this WITH that migration.

## CI / infra

- [ ] **TODO: bump `actions/checkout@v4` → v5** (or newer) — deploy warns
      "Node.js 20 is deprecated … forced to run on Node.js 24" for checkout@v4.
      GitHub is removing Node 20 from runners. Update the pinned action version in
      `.github/workflows/telegram-bot-deploy.yml`. Low urgency (still runs), but
      clears the warning and avoids a future hard break.

- [ ] **TODO: render `/etc/wireproxy/config` at deploy time** — today it's written by hand
      on the server (see `deploy/wireproxy/config.example`). Idea: keep the example as a
      template, put the WARP keys and the SOCKS5 password in GitHub secrets, and let the
      deploy write the real file (like `.env` for `CERTBOT_EMAIL`). Blocker: the file must be
      owned by uid `65532` with mode `600`, and the deploy user can't `chown` without root —
      solve that first (sudo rule for one command, or a different ownership scheme).

## Known wrinkles (documented, fix when they cost)

- [ ] **HACK: `phone-field.tsx` casts `Input as InputComponent<...>`** — silences a
      react-phone-number-input vs FC return-type mismatch; the local `InputComponent` type
      duplicates the library's. If the lib's signature drifts, the cast hides it.
- [ ] **NOTE: `/api/notify`'s real client is the old PHP site's JS, not apps/web** — apps/web
      POSTs to workplace-post.ru (co-worker's backend). Always verify payload shapes against the
      old-site JS until the migration lands.
- [ ] **NOTE: pick-up-point form is ~1500 lines of imperative DOM rebuilding** — six near-identical
      change handlers, hand-rolled persistence, manual state replay. All of it is what the
      apps/web React replacement gives for free. Don't invest further beyond keeping it correct;
      the fix is the migration, not more patches.
- [ ] **TEST: removeManager's last-manager invariant is the first real test candidate** — guards
      a catastrophic silent state (zero managers → notifications go nowhere, only a warning
      logged), tricky logic, hard to reproduce by hand. Needs a real Postgres → integration test + test-DB scaffolding. Do it if/when that scaffolding exists.
- [ ] **NOTE: `api.telegram.org` is pinned to `149.154.167.220`** (`extra_hosts` on the
      `telegram-bot` service in `docker-compose.prod.yml`) [2026-12-08]. Through the WARP
      proxy, every TCP connection to the address DNS returns, `149.154.166.110`, takes
      ~19.5 s to open (plain HTTP too, so not TLS/MTU/DNS), while `149.154.167.220`
      answers in ~0.2 s. For the pin to apply, `TELEGRAM_PROXY` must be `socks5://`
      (the bot resolves names itself, from `/etc/hosts`), NOT `socks5h://` (the proxy
      resolves and picks the slow address).
      **Recheck now and then** on the server (`NET`, `P` as in the wireproxy notes):
      `docker run --rm --network $NET curlimages/curl -sS -o /dev/null -x "socks5h://botrelay:$P@warp-proxy:1080" --connect-to api.telegram.org:443:149.154.166.110:443 -w '%{time_appconnect}s\n' https://api.telegram.org/`
      Under a second → the path is fixed: remove the pin and go back to `socks5h://`.
      Risk while pinned: if Telegram moves the Bot API off `149.154.167.220`, the bot
      fails outright instead of being slow.

## Backlog / low priority (non-bot infra)

- [ ] **NOTE: self-hosted Anki sync server on a VPS** (optional) — modern Anki ships
      `--syncserver`; run on a VPS + custom sync URL to keep review history off
      AnkiWeb. AnkiWeb is the zero-effort default and the privacy delta is small, so
      this is want-not-need. (Not bot code — parked here for lack of a better home;
      move if you keep a personal-infra list.)
- [ ] **NOTE: capture chmod / chown in bash-knowledge.md** — permissions (rwx, octal 755/644,
      symbolic u+x), ownership (chown user:group), -R recursive. Check existing bash-knowledge.md
      coverage first, then ref + cards.
- [ ] **NOTE: capture find `-path` vs `-name`, and `sed -n 'A,Bp'` line-range printing** in
      bash-knowledge.md when the chmod/chown one gets done.

## Done

- ✅ Soft-delete role revocation (revoked_at/grantedAt on UserRole)
- ✅ Notification subs: reads + writes migrated to NotificationPreferences;
  gated backfill verified (old=1, new=1)
- ✅ Deleted dead getRecipientsForType + getAllAvailableNotificationTypes
- ✅ Renamed subscription fns; getManagerSubscriptions rewritten via telegramUser (+ BigInt fix)
- ✅ assertNever exhaustiveness; env.ts emptyAsUndefined; RBAC → src/rbac/
- ✅ phone-field.tsx cast (forms package, unrelated)
- ✅ **PROD egress fixed** — grammY routed through NL SOCKS5 relay (socks5h);
  bot.init() wrapped in withTimeout; TELEGRAM_PROXY env-gated (inert in dev)
- ✅ **notifications/ + managers/ folder extraction** — subscription fns →
  notifications/, lifecycle fns → managers/
- ✅ **Legacy tables dropped** — Manager + ManagerNotificationPreferences,
  backed up (pg_dump -t) then dropped; seed cleaned; applied in prod, seed green
- ✅ db:migrate / db:generate scripts split (--name reaches migrate alone)
- ✅ docs/plans moved out of src/
- ✅ Split ref into prisma/typescript/db-migrations/rbac/devops + psql knowledge files
- ✅ **Version bumped** — tg-bot minor (migration + egress are user-facing) [2026-07-11]
- ✅ **Deploy skips docs-only pushes** — `!apps/telegram-bot/*.md` in the paths filter [2026-07-11]
- ✅ **getManagerRole NOT extracted → deleted** — relation-filter everywhere (`role:{name}`,
  `connect:{name}`, reactivation via fetched row's roleId); dropped role_not_found /
  manager_role_not_found tokens (role is seeded) [2026-07-11]
- ✅ **Handler arg-parsing extracted** — `commands/args.ts`: parseChatId (strict
  Number.isInteger), parseCommandArgs, resolveManagerCommand (discriminated-union Result);
  `isNotificationSlug` type guard; slug validation moved to command layer; fixed
  `/setpreferences <chatId>` clear-all [2026-07-11]
- ✅ **subscriptionErrorReply** — token→message via exhaustive switch + assertNever,
  extracted (arms identical across append/remove/set) [2026-07-11]
- ✅ **append/remove → single-row atomic ops** — createMany{skipDuplicates}/deleteMany with
  count-as-signal; killed the read-modify-write race; setManagerSubscriptions kept for
  /setpreferences [2026-07-11]
- ✅ **resolveManagerCommand returns userId** — append/remove dropped their redundant manager
  findUnique; getAllManagers → {chatId,userId}[] [2026-07-11]
- ✅ **Deleted orphaned isManagerSubscribed** — dead after the atomic count refactor [2026-07-11]
- ~~✅ Gated command registration (429 quick-fix) — REGISTER_COMMANDS flag~~
  → **REVERTED.** #1 not landed — gating dev hid useful signal; #3 was the real fix.
- ✅ **Manager double-check collapsed** — resolveManagerCommand returns userId; per-command
  findUnique gone (was the "verify twice" wrinkle) [2026-07-11]
- ✅ **#3 reactive command registration** — deleted per-manager boot loop; set scope in
  /addmanager (all 3 add outcomes), clear in /removemanager (revoked); setCommandsForChat
  bot→api; symmetric per-language clearCommandsForChat. Closes menu-source mismatch. [2026-07-11]
- ✅ **#2 hash-gated boot registration — considered, YAGNI** — after #3, residual is ~12 fixed
  prod-only calls on rare restarts, under the limit; a persisted checksum can desync from
  Telegram's real state. Not worth the complexity at this scale. [2026-07-11]
- ✅ **Dropped AppConfig.managers, manager count from DB** — status.ts/server.ts →
  getAllManagers().length; config field + mapping removed; MANAGER_CHAT_IDS kept for seed
- ✅ **zod validation for `/api/notify/*`** — schemas at the handler boundary, hand-written payload
  interfaces → `z.infer`, `!payload[f]` falsy-check bug gone [2026-07-12]
- ✅ **extract `handleNotify()`** — 3 handlers ~45 identical lines each → generic helper (~135 → ~35);
  schema↔sender mismatch is now a compile error [2026-07-12]
- ✅ **port `validatePickupTime`** — via `.superRefine` (message-returning fn drops straight in);
  regex anchored, since the server has no input mask [2026-07-12]
- ✅ **fix(web): customer phone bound to `phoneSender`** — overwrote the sender's phone;
  `phoneCustomer` never populated [2026-07-12]
- ✅ **fix: formatter printed sender's pointFrom as the recipient's pickup point** [2026-07-12]
- ✅ **Corrected /api/notify payload shapes to the real producer** — z.union per sub-object
  (sender/recipient/customer are one key, two shapes); XOR refines deleted (the union carries it);
  formatters narrow with `in`; pointFrom/pointTo/deliveryCompany are display strings [2026-07-12]
- ✅ **fix: whatsapp casing in formatters** — client sends whatsApp*; formatter read whatsapp* [2026-07-12]
- ✅ **REGISTER_COMMANDS removed from env.ts** — no dead config left from the reverted #1 gate;
  verified absent from src/ [2026-07-12]
- ✅ **NODE_ENV self-removal gate → "would this leave zero active managers?" count invariant** —
  in removeManager (service), counted + written in one transaction; last_manager token +
  assertNever; "active manager" now defined identically across all queries [2026-07-12]
- ✅ **set/clearCommandsForChat are best-effort** — own try/catch; a failed menu push no longer
  reports a committed add/remove as ❌ (fixes /addmanager <fake chatId> for testing) [2026-07-12]
- ✅ **fix(notes): psql connect command** — `docker compose exec … -U "$POSTGRES_USER"` expanded on
  the HOST (empty); corrected to `sh -c '…'` so the container expands its own env [2026-07-12]
- ✅ **online-pickup-rf notify outage closed** — pickupTime regex expected Cyrillic but the form's
  Inputmask emits "HH:MM - HH:MM"; shippingPayment enum drift; phone national-format rejection.
  Anchored regex + `.string().min(1)` + `defaultCountry:"RU"`; prod-verified both modes [2026-07-18]
- ✅ **OnlinePickup rules verified against the real producer** — both delivery modes (pointTo and
  pickupAddressRecipient) exercised in prod plus the worst-case toggle sequence, so the XOR holds
  against real traffic; the 4-field customer all-or-nothing matches the form, which toggles those
  four as one unit. whatsApp casing + pointTo-as-string already confirmed earlier [2026-07-19]
- ✅ **dimensions no longer required** — длина/ширина/высота are computation inputs, not fields;
  cubicMeter's `>0` is the single volume invariant. cubicMeter locked via readOnly (online-pickup
  builds its payload from FormData, and `disabled` drops a control from FormData) [2026-07-19]
- ✅ **validation harvest against workplace-post.ru** — degenerate payloads → 400s revealed the real
  ruleset (min-3 names/addresses, min-9 phones). Proved the bot was STRICTER than the gate [2026-07-23]
- ✅ **notify schemas aligned to the gate** — four `textNtoM` helpers → one
  `text(min, required, minMsg)`; every pick-up-point field min-2 (looser than the server's 3, so
  the server rejects first); online-pickup matched to its own form [2026-07-23]
- ✅ **payload keyed by mode** — `[isCompanySender ? "companySender" : "sender"]: data` (+ recipient,
  customer) per the workplace-post.ru API spec; notify transform renames company keys back on
  EVERY return path (the early returns for pointFrom/deliveryCompany were skipping it) [2026-07-23]
- ✅ **COMPANY-branch submit verified end-to-end** — company recipient (Компания + ИНН) posted to
  workplace-post.ru, notify accepted the renamed keys, and the manager message arrived in Telegram
  with the company block rendered correctly [2026-07-23]
- ✅ **old-site JS: company customers no longer dropped** — the payload gate was `inputs.nameCustomer`
  (only present in the individual markup); now `fields.some(f => f === "nameCustomer" ||
f === "companyCustomer")` [2026-07-23]
- ✅ **pick-up-point: client validation deleted, server errors rendered** — clearAllErrors removes
  ALL `.form-error-message` spans (the old code removed one nextElementSibling → duplicates piled
  up on resubmit); renderServerErrors joins per field, `path.split('.').pop()` for nested keys,
  focuses the first invalid [2026-07-23]
- ✅ **pick-up-point: event delegation** — form-level input/change/keyup listeners replaced per-input
  binding; every `inputs = {…}` map deleted (7 copies, several hundred lines), grep-verified zero
  [2026-07-23]
- ✅ **pick-up-point: persistence** — per-form STORAGE_KEY; phones survive reload AND section toggle
  (keyup only fires on real keystrokes, never on programmatic mask init); toggle/customer/service
  state replayed via `__senderMode`/`__recipientMode`/`__customerMode`/`__customerOpen`/`__services`
  - `dispatchEvent('change')`; replay moved to the END of ready (the `#customer-toggle` listener is
    registered near the bottom of the file) [2026-07-23]
- ✅ **AutoNumeric fields handled generically** — `AutoNumeric.isManagedByAutoNumeric(el)` /
  `getAutoNumericElement(el).set()/.getNumber()` instead of a hardcoded list of numeric names
  [2026-07-23]
- ✅ **justified client guards** (things the server can't see through a mask) — incomplete phone via
  `inputmask.isComplete()`, empty shippingPayment, null cashOnDelivery; `novalidate` on the form
  (native email validation threw "not focusable" on the collapsed section); isAdult button synced
  after restore [2026-07-23]
- ✅ **deliveryCompany omitted when falsy** — `parseId` (strict `Number.isInteger`) + spread-if;
  a `0` was 400ing the notify with "Invalid input" [2026-07-23]
- ✅ **pick-up-point "2 символа" vs server "3" — considered, left as-is** — safe by construction
  (workplace-post.ru 400s first, so the bot's message never reaches a user); not worth a churn
  commit [2026-07-23]
- ✅ **auth (JWT/multi-provider identity) moved to ideas.md** — speculative, blocked on "which
  surface needs a logged-in user"; not committed work [2026-07-23]
- track.global parcel proxy: cached GET /api/track-global replacing the dead free iframe widget — cache-first (6h hit / 30min miss TTL), stale-on-429, SOCKS5 egress via the Telegram proxy, nginx 30s microcache. Feature complete.
- CI: restart nginx-certbot after deploy — plain proxy_pass caches the bot's container IP, so a bot recreate 502'd every route until nginx reloaded.
- perf: strip track.global SEO blob (full_text + checkedServices) before caching — ~40KB → few KB per row.
