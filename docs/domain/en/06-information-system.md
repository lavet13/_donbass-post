# 6. Information systems, then and now

## 6.1. Timeline (from the documents)

| Period                | What was used                                                                                                                                                                                                                                                        | Source        |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| ≈2015                 | e-mailed requests: track, recipient's name and phone sent by e-mail                                                                                                                                                                                                  | D02           |
| 2016                  | **1C:Enterprise** on the company's main server; fallback — the temporary database file **«БАЗА.xls»**; Skype between offices; corporate e-mail; a shared server with office folders                                                                                  | D16, D18, D20 |
| undated (≤2020)       | several **"bases"** with tabs and buttons: «база ТЛП», «ВИП-база», «база Деньги» / «база ДС», «база ДО», "the 3rd base"; documents «Суточные», «Ведомость груза», «Багажная ведомость», «Ведомость прибывших» with the «МАЙН_обновить выдачу» button; server folders | D14, D31      |
| 2019–2026             | a PHP website: order forms write to the legacy MySQL (`orders_*`, `zabor_*`, `mobile_office*`); tariff tables for the calculator                                                                                                                                     | R02, R03      |
| 2020                  | the cash sheet in a file: «Суточная касса» and the ВВР fill in automatically from the waybill number                                                                                                                                                                 | D21           |
| until ROADMAP stage 5 | **workplace-post.ru** — a separate REST service for cargo search, tracking and the calculator; now switched off                                                                                                                                                      | ROADMAP       |
| now                   | the shared Excel workbook with VBA macros (the core of record-keeping) + the «Отслеживание», Rostov, LNR, ALI and ИМ files; the new Node.js API takes the forms and imports the files                                                                                | ROADMAP       |

**Our inference about the "bases":**

- a button prefixed «МАЙН\_», tabs and a «Багажка» folder look like an Excel workbook with macros, not like 1C;
- this matches ROADMAP: "a shared Excel workbook with VBA — the real core".

There's no confirmation yet. Question in [08](08-open-questions.md).

**What 1C had** [D18] — useful as a model for the data:

| 1C object                                                                                             | Purpose                  | API equivalent (our inference) |
| ----------------------------------------------------------------------------------------------------- | ------------------------ | ------------------------------ |
| «Заказ грузоотправителя» (shipper's order)                                                            | waybill                  | `Shipment`                     |
| Counterparty (looked up by phone; name, passport, phone, address)                                     | client                   | `Party` / `Client`             |
| «Оказываемые услуги», «!Рассчитать по тарифу НП»                                                      | price and extra services | `ShipmentCharge`               |
| «Товары реестр»                                                                                       | goods list               | `ShipmentItem`                 |
| «История изменения статуса» (period, point, status)                                                   | tracking                 | `ShipmentEvent`                |
| «Маршрутный лист» (vehicle, driver, points, route cargo, loading/unloading, "Dispatched"/"Completed") | trip and manifest        | `Trip`, `TripItem`             |
| «Акт передачи груза»                                                                                  | hand-over                | event `DELIVERED`              |
| «Отклонение груза» (reason) → marked for deletion by the administrator                                | cancellation             | `CANCELLED` + soft delete      |

**1C statuses** [D18]:

| Status                                                      | Meaning                                                      |
| ----------------------------------------------------------- | ------------------------------------------------------------ |
| «Открыт» (open)                                             | created                                                      |
| «Отправлен грузополучателю» (sent to consignee)             | loaded into a vehicle                                        |
| «Частично выполнен этап перевозки» (stage partly completed) | unloaded at a transit terminal, waiting for the next vehicle |
| «Выполнен этап перевозки» (stage completed)                 | arrived in the destination town                              |
| «Исполнен» (fulfilled)                                      | handed over                                                  |

**Phone numbers in 1C** were stored as country code + operator code + 7 digits, without "+": 38 for Ukrainian operators, 7 for Russian ones [D18].

## 6.2. Files and folders on the server

| Folder or file                                                | Contents                                                     | Source        |
| ------------------------------------------------------------- | ------------------------------------------------------------ | ------------- |
| «Заявки с сайта» / the request-registration file              | guaranteed-purchase requests                                 | D29, D30      |
| «Заказы из интернет-магазинов (РФ)»                           | the ИМ order register; only the purchase department edits it | D29           |
| the AliExpress order register                                 | the АЛИ order register                                       | D30           |
| «Гарантированные закупки – промокоды ИМ / АЛИ» / <promo code> | screenshots, order PDF, calculation                          | D14, D29, D30 |
| «Денежные переводы»                                           | transfer requests from Russia                                | D32           |
| «Денежная ведомость», the netting register                    | transfer bookkeeping                                         | D32           |
| «ДНР СВХ – Макеевка – СВХ», «ЛНР – ЛНР СВХ»                   | manifests for every town                                     | D14           |
| «Багажка»                                                     | saved manifests                                              | D14           |
| the office's folder                                           | daily cash sheets                                            | D16           |
| "СВХ workplace"                                               | transit-cargo records                                        | D16           |

## 6.3. The website: forms and legacy MySQL tables

Sources: [R02], [R03].
The old website's forms now post to the bot's REST API. The PHP handlers are switched off (ROADMAP stage 1). The API writes to the same MySQL tables and notifies managers in Telegram.

| API endpoint                                   | Table                 | Purpose                                                   |
| ---------------------------------------------- | --------------------- | --------------------------------------------------------- |
| `POST /api/orders/aliexpress-rostov`           | `orders_aliexpress`   | AliExpress track registration                             |
| `POST /api/orders/iz-rf`                       | `orders_iz-rf`        | track of an "Avito" order sent via CDEK                   |
| `POST /api/orders/rus-shops`                   | `orders_iz-rf`        | track of a parcel from online shops (DNR/LNR, Zaporozhye) |
| `POST /api/orders/package-delivery`            | `orders_iz-rf`        | Russian Post parcel track                                 |
| `POST /api/orders/registration-parcel-from-rf` | `orders_iz-rf`        | track from any Russian carrier                            |
| `POST /api/orders/cdek`                        | `orders_iz-rf`        | CDEK track                                                |
| `POST /api/orders/fromabroad`                  | `orders_fromabroad`   | track from abroad                                         |
| `POST /api/orders/aliexpress-joom`             | `orders_dostavka-ali` | АЛИ guaranteed purchase                                   |
| `POST /api/orders/dostavka-rus`                | `orders_dostavka-rus` | ИМ guaranteed purchase                                    |
| `POST /api/orders/banki-rf`                    | `orders_banki-rf`     | transfer to a Russian bank card                           |
| `POST /api/orders/cart`                        | `orders_cart`         | regular-client card                                       |
| `POST /api/orders/call-back`                   | `orders_call-back`    | call-back                                                 |
| `POST /api/orders/mobile-office`               | `mobile_office`       | mobile-office call-out                                    |

**Tables with no API handler** (form removed or not migrated):

- `orders_aliexpress_krym`, `orders_iz_krim_ldnr`, `orders_commers`, `orders_doski`, `orders_aist`, `orders_hotline`;
- `orders_sadovod`, `orders_temernik`, `orders_call-backDO`, `orders_call-backGO`;
- `zabor_gruza*`, `zabor_commerc`, `zayvka_form`;
- `mobile_office_krym`, `mobile_office_lnr`.

**Tariff and reference tables:** `dostbezgr`, `ds`, `ekspgr`, `termgr`, `TZ`, `City`, `categoriya`, `podcategoriyaEksp`, `mobile_phone` (town, address, number). More in [04](04-pricing.md#43-dnrlnr-tariff-without-a-border-crossing).

**Data quirks:**

- every form field is a string, even amounts and dates of birth;
- `departament` is the destination office as text;
- `kto_oplachivaet` is who pays;
- `VIP` is the VIP card number;
- passport fields: `passport`, `vidan`, `kogda`, `pasldnr`.

## 6.4. What has already moved to the new system (per ROADMAP)

- **Forms → REST API** with Zod validation; Telegram and e-mail notifications; rate limits (stages 1–4).
- **Historical requests** migrated (stage 2).
- **Search and tracking** (stage 5). The data comes from the managers' Excel files uploaded to the bot:
  - «Отслеживание» → `cargo_shipments`, `cargo_warehouse_movements`, `cargo_delivery_records`;
  - Rostov → `rostov_shipments`;
  - LNR → `lnr_shipments`;
  - ALI and ИМ → `promo_orders`.
- **A waybill number** is the first 8-digit number in a cell. Waybill numbers **are reused across years**, so a waybill number isn't a unique key without a date.
- **A promo code** is a run of 4 or more digits.

## 6.5. What the API needs that still lives only in Excel or in people's heads

1. Booking a waybill with price calculation (today: the shared workbook).
2. Manifests and trips, СВХ, the arrivals register with calls.
3. Cash waybills, cash on delivery, transfers, netting.
4. Cash sheet, ВВР, КУРО, ledgers.
5. The guaranteed-purchase register (promo codes, the 3 % calculation, purchase marks, tracks) — today imported from files only for tracking.
6. Reference data: offices with codes and periods, tariff zones, tariffs, partners.
7. Clients: VIP levels, cards, corporate contracts and packages.
8. Claims, refusals, returns.
