# 7. Migration map, function by function

A working plan for moving functions into the REST API. It complements stages 6–9 in `ROADMAP.md`. Everything here is **our inference** from documents 01–06. Confirm it with the director and against the data.

## 7.1. Core entities (draft model)

| Entity              | Holds                                                                                                                                                                                                    | Known from         |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `Office`            | office or point: code, name, town, region, type (stationary, mobile, service "base", partner), serving office, **the code's validity period**                                                            | D44, D45           |
| `TariffZone`        | zone number, region, towns and districts, serving office                                                                                                                                                 | D45                |
| `Carrier`           | third-party carrier: markup rule, rounding, limits                                                                                                                                                       | D36–D43            |
| `Party` / `Client`  | person or company: phone, name, passport (encrypted), VIP card, level ВИП-1/2/3, contract and package                                                                                                    | D14, D18, D28, D45 |
| `Shipment` (ТТН)    | number + date (the number isn't unique across years), from/to, sender/recipient, payer, kind, actual/volumetric weight, pieces, declared value, packaging, cash on delivery, promo code, "other carrier" | D16, D18, D14      |
| `ShipmentItem`      | contents list or goods register                                                                                                                                                                          | D18                |
| `ShipmentCharge`    | price components: terminal, transit, forwarding, other carriers, surcharges                                                                                                                              | D21                |
| `ShipmentEvent`     | status + point + time + staff member                                                                                                                                                                     | D18, D14           |
| `Trip` / `Manifest` | trip or manifest: vehicle, driver, from/to, unloading warehouse, waybill lines, signatures                                                                                                               | D14, D16, D18      |
| `CallAttempt`       | call to the recipient: date or reason for not getting through                                                                                                                                            | D14                |
| `MoneyTransfer`     | cash waybill and transfers: amount, currency, method (cash, card, wallet), seal, netting                                                                                                                 | D23, D31, D32      |
| `PromoOrder`        | guaranteed purchase: promo code, source ИМ/АЛИ, items, amount, 3 %, payment (cash waybill), purchase, track, waybill from Rostov, closing                                                                | D29, D30           |
| `Claim`             | claim: reasons, waybills, demands, compensation method, decision                                                                                                                                         | D33                |
| `CashDay`           | daily cash sheet, receipts, ВВР, КУРО, income                                                                                                                                                            | D21                |

## 7.2. Shipment statuses (draft)

Built from the 1C statuses, register marks and exceptions.

| Status                   | When                                                     | Equivalent in the documents                      |
| ------------------------ | -------------------------------------------------------- | ------------------------------------------------ |
| `CREATED`                | waybill booked and signed                                | «Открыт»; green tick in 1C                       |
| `CANCELLED`              | refusal to send before departure                         | «Отклонение груза», "refusal to send"            |
| `IN_TRANSIT`             | loaded into a vehicle against a manifest                 | «Отправлен грузополучателю»                      |
| `AT_HUB`                 | unloaded at a СВХ or transit terminal                    | «Частично выполнен этап перевозки»               |
| `ARRIVED`                | arrived at the destination office, weighed and checked   | «Выполнен этап перевозки», the arrivals register |
| `NOTIFIED`               | the recipient was reached by phone                       | call date                                        |
| `DELIVERED`              | handed over                                              | «Исполнен», «Акт передачи груза»                 |
| `REDIRECTED`             | sent on to another office                                | «Переадресация»                                  |
| `IN_STORAGE`             | uncollected for over a month, sent to storage            | «Хранение»                                       |
| `REFUSED`                | the recipient refused                                    | "refusal to accept" form                         |
| `RETURNING` → `RETURNED` | return on the sender's written request, "mirror" waybill | «Возврат»                                        |
| `HANDED_TO_CARRIER`      | passed to a third-party carrier or Donbass Post          | «Отделение Донбасс», «Другие доставщики»         |

## 7.3. Functions

For each function: what it is, where the rules are, what exists, the next step.

### F01. Reference data

- **What:**
  - offices and mobile points with codes and periods;
  - tariff regions (DNR-Centre, DNR-North, LNR, Crimea, Russia);
  - tariff zones 1–36;
  - carriers;
  - kinds of shipment, goods categories.
- **Rules:** [02](02-network.md), [03](03-services.md#31-kinds-of-shipment).
- **Exists:** `GET /api/point/post` and `GET /api/delivery-company` serve the `PICKUP_POINTS` and `DELIVERY_COMPANIES` constants [R02].
- **Step:**
  - move them into tables;
  - store codes with a validity period;
  - reconcile with D44 and D45.

### F02. Registering an incoming parcel's track ✅ (stage 1)

- **What:** the client reports a Russian carrier's track, the recipient and the office, so Rostov can recognise the parcel.
- **Step:** link the registration to the future waybill (by track) so the client sees the whole journey.

### F03. Tracking ✅ (stage 5, on Excel imports)

- **Step:** once F05 exists, tracking moves to our own `ShipmentEvent`s. The import stays for history.

### F04. Calculator and tariffs

- **What:**
  - chargeable weight;
  - the "region × region × weight" matrix;
  - door surcharges by zone;
  - extra services;
  - partner markups with rounding to 50 ₽;
  - result broken down by component.
- **Rules:** [04](04-pricing.md).
- **Steps:**
  1. Export the legacy MySQL tariff tables.
  2. Find where the website calculator computes today (workplace-post is off).
  3. Describe the tariff as data with validity periods.
  4. Tests from the documents' examples: "Russian Post 500 → 650", crating, ПД, etc.
- **Why early:** read-only, low risk, easy to verify, needed by F05.

### F05. Booking a waybill

- **What:** an operator form with the fields from [05](05-processes.md#52-intake-and-booking-a-waybill), pricing by F04, printing (waybill ×3, request-instruction, «Вся РФ», passenger declaration), no edits after signing.
- **Step:** ROADMAP stage 7, steps 2–3, with an Excel export in the same structure so going back to the workbook stays possible.
- **Question:** how waybill numbering works (see [08](08-open-questions.md)).

### F06. Trips, manifests, СВХ

- **What:**
  - choosing waybills for a trip;
  - printing the manifest;
  - signatures;
  - checking on unloading;
  - transit re-sorting;
  - separate warehouses for money («СВХ ФО») and cargo («СВХ МАК2»).
- **Rules:** [05](05-processes.md#53-dispatch-from-the-office-loading), 5.4, 5.12.
- **Data today:** the «СВХ ведомости» sheet of the «Отслеживание» file → `cargo_warehouse_movements`.

### F07. Receiving at the office, calls, hand-over

- **What:**
  - weighing and checking on arrival;
  - calling, with each attempt recorded;
  - hand-over against an ID, with payment and cash on delivery;
  - "Recipient's representative".
- **Improvement:** notify the recipient via Telegram, SMS or e-mail instead of a call. Today every recipient is called (D14; D01 "the dispatcher informs by phone"). Measure "calls per month" before launch (ROADMAP, "Measurement").

### F08. Exceptions

- **What:** redirection, storage, refusal to accept, return only on written request (mirror waybill, payment under both), refusal to send (no deletion), soft cancellation.
- **Rules:** [05](05-processes.md#57-unusual-situations).

### F09. Guaranteed purchase (IM and ALI)

- **What:** request → promo code → calculation (goods + 3 % + deliveries) → confirmation → payment as a cash waybill with the promo code → purchase → track → arrival in Rostov → waybill to the client → closing.
- **Exists:**
  - the `dostavka-rus` and `aliexpress-joom` forms;
  - importing the ALI/ИМ files into `promo_orders` and tracking by promo code.
- **Steps:**
  1. Issue the promo code in the API when the request is accepted: ИМ 6 digits, АЛИ 4. Check it doesn't collide with codes already issued.
  2. An order card for the manager: items, calculation, confirmation.
  3. Links to the cash waybill and to the waybill from Rostov.
  4. Statuses as in `PromoOrderStatus`.
- **Why it matters:** 7 manual hand-offs per order; 22,700 ИМ + АЛИ requests in 2019–2026 [R03].

### F10. Money

- **What:**
  - cash waybill between offices (seal, ledgers);
  - cash on delivery;
  - transfer to a Russian card or wallet (`orders_banki-rf`);
  - transfer from Russia via the card («Денежные переводы» file);
  - netting.
- **Caution:** financial operations and personal data — needs roles and an action log (ROADMAP, "Open questions").

### F11. Cash sheet and reports

- **What:** daily cash sheet, ВВР, receipts, КУРО, income ledger, handing takings to the ЦК.
- **When:** last. First a report "as in Excel" from the F05–F10 data, then replacing the workbook.

### F12. Clients, VIP, contracts

- **What:**
  - card application (`orders_cart`);
  - VIP card number in the forms;
  - ВИП-1/2/3 levels with discounts;
  - corporate packages and subscriber contracts with balances;
  - the client questionnaire [D45].
- **Link:** ROADMAP stage 8 (customer dashboard) and stage 6 (access).

### F13. Third-party carriers

- **What:**
  - «Вся РФ» / «Другие доставщики» for delivery across Russia;
  - receiving from Russian carriers in Rostov;
  - Donbass Post as the last mile;
  - Crimea Post.
- **Step:** store the partner's track and price on the waybill. Later, pull statuses from carriers' APIs (`track-global` exists today).

### F14. Claims and complaints

- **What:** the form [D33] as a web form; decisions and compensation; the former "hotline" (`orders_hotline`).

### F15. Commercial cargo and customs

- **What:** [05](05-processes.md#511-commercial-trip).
- **First:** ask whether this line of business is still alive. If not, archive only.

### F16. Call centre and call requests

- **What:** call-back (`orders_call-back`), mobile-office call-out, a contact log [D04].

## 7.4. Suggested order

Based on frequency (1.6), manual effort and dependencies.

1. **F01 reference data** — everything depends on it.
2. **F04 calculator** — no risk, verifiable against the documents.
3. **Access** (ROADMAP stage 6) — roles from [01](01-company.md#14-structure-and-roles).
4. **F09 guaranteed purchase** — the most manual hand-offs, and part of the data is already here.
5. **F05 → F06 → F07 → F08** — the shipment-records core in the admin panel (stage 7).
6. **F10 money**, **F13 partners**.
7. **F12 clients** and the customer dashboard (stage 8).
8. **F14 claims**, **F16 call centre**.
9. **F11 cash sheet** and retiring the workbook (stage 9).
10. **F15** — only if the line of business is still active.

## 7.5. What to measure before launch (for the thesis and to prove the effect)

- **Calls:** calls per month and the operator's time per call (F07). Inbound "where is my parcel" calls.
- **Purchase:** time from request to promo code and from payment to purchase; number of manual hand-offs (F09).
- **Booking:** time per waybill and share of waybills needing correction (F05).
- **Calculator:** gap between the rule-based price and what was actually charged (F04).
- **Records:** lost or untraceable shipments ("loss" claims, F14).
