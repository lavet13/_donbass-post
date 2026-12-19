# 4. Pricing rules and tariffs

This is the most important part for moving the calculator and waybill booking into the API. Every number comes from the documents. Where documents disagree, that is stated plainly.

## 4.1. Chargeable weight

Sources: [D25], [D14], [D16].

- **Actual weight** — on the scales, after packing.
- **Volumetric weight, kg** = length (cm) × width (cm) × height (cm) / 4000. Equivalently: volume (m³) × 250.
- For an irregular shape, measure to the outermost points.
- **The price uses the larger of the two weights, for each piece separately.**

Example: a 50 × 40 × 40 cm box weighing 6 kg. Volumetric weight is 50 × 40 × 40 / 4000 = 20 kg. Charge for 20 kg.

## 4.2. What a price is made of

Sources: [D21].
Inside, every waybill splits into components (this is how the cash sheet sees it):

| Component                   | Covers                                                     | Where it goes in the cash books                          |
| --------------------------- | ---------------------------------------------------------- | -------------------------------------------------------- |
| Terminal service            | running the office (terminal)                              | the office's gross income (КУРО column 7; income ledger) |
| Transit service             | moving the cargo                                           | service contribution                                     |
| Forwarding                  | accompanying the cargo through customs                     | service contribution                                     |
| Other carriers              | a third-party carrier's services (Russian Post, CDEK, ПД…) | service contribution (pass-through, not income)          |
| Surcharges (extra services) | see 4.5                                                    | the waybill's "Доплата" field [D16]                      |

For the API this means **the price must be stored by component**, not as one sum. Otherwise the cash report can't be produced (our inference).

In 1C the price was calculated with the «!Рассчитать по тарифу НП» button; extra services were added on the «Оказываемые услуги» tab [D18].

## 4.3. DNR/LNR tariff without a border crossing

Sources: [D45].
The document is undated. Its header says **"+0.05 % of the declared value (at least 20 ₽)"** — compare with 0.5 % in 4.5; probably a typo (question in [08](08-open-questions.md)).

Columns:

- "Письмо" (letter), "Копии" (copies), "Оригинал" (originals) — kinds of document (see [03](03-services.md#31-kinds-of-shipment));
- then chargeable-weight bands in kg.

| From       | To         | Letter | Copies | Original | up to 1.5 | up to 2.5 | up to 3.5 | up to 5.5 | up to 7.5 | 7.6–10 | 11–15 | 16–20 | 21–25 | 26–30 | 31–35 | 36–40 | 41–60 | 61–80 | 81–100 | 101–150 |
| ---------- | ---------- | ------ | ------ | -------- | --------- | --------- | --------- | --------- | --------- | ------ | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ------ | ------- |
| DNR-Centre | DNR-North  | 100    | 200    | 250      | 190       | 210       | 210       | 270       | 330       | 330    | 450   | 450   | 450   | 500   | 650   | 700   | 900   | 1050  | 1150   | 1350    |
| DNR-Centre | LNR        | 100    | 200    | 250      | 220       | 250       | 260       | 320       | 380       | 380    | 500   | 500   | 500   | 600   | 700   | 800   | 1000  | 1250  | 1450   | 1750    |
| DNR-North  | LNR        | 100    | 200    | 250      | 200       | 240       | 250       | 350       | 400       | 400    | 550   | 550   | 550   | 650   | 750   | 850   | 1050  | 1300  | 1500   | 1800    |
| DNR-Centre | DNR-Centre | 100    | 150    | 200      | 150       | 160       | 160       | 170       | 230       | 230    | 300   | 300   | 300   | 350   | 450   | 500   | 650   | 800   | 900    | 1050    |
| DNR-North  | DNR-North  | 100    | 150    | 200      | 130       | 150       | 150       | 200       | 250       | 250    | 350   | 350   | 350   | 400   | 500   | 550   | 700   | 850   | 950    | 1100    |
| LNR        | LNR        | 100    | 150    | 200      | 170       | 190       | 200       | 250       | 300       | 300    | 400   | 400   | 400   | 500   | 550   | 650   | 800   | 1050  | 1250   | 1500    |

**Pickup or delivery at the door** — added on top of the base tariff. "x" means the service isn't offered.

| Town        | Zone                       | Letter | Copies | Original | up to 1.5 | up to 2.5 | up to 3.5 | up to 5.5 | up to 7.5 | 7.6–10 | 11–15 | 16–20 | 21–25 | 26–30 | 31–35 | 36–40 | 41–60 | 61–80 | 81–100 | 101–150 |
| ----------- | -------------------------- | ------ | ------ | -------- | --------- | --------- | --------- | --------- | --------- | ------ | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ------ | ------- |
| Makeevka    | whole town                 | 100    | 100    | 100      | 100       | 100       | 100       | 150       | 150       | 150    | 150   | 200   | 250   | 300   | 350   | 400   | 600   | x     | x      | x       |
| Makeevka    | Khanzhenkovo + settlements | 200    | 200    | 200      | 200       | 200       | 200       | 250       | 250       | 250    | 250   | 250   | 300   | 300   | 400   | 500   | 700   | x     | x      | x       |
| Donetsk     | whole town                 | 100    | 100    | 100      | 100       | 100       | 100       | 150       | 150       | 150    | 150   | 200   | 250   | 300   | 350   | 400   | 600   | x     | x      | x       |
| Donetsk     | Budyonnovsky + Proletarsky | 250    | 250    | 250      | 250       | 250       | 250       | 300       | 300       | 300    | 300   | 300   | 400   | 500   | 600   | 700   | 800   | x     | x      | x       |
| Gorlovka    | whole town                 | 150    | 200    | 200      | 200       | 200       | 250       | 250       | 300       | 300    | 300   | 400   | 400   | 400   | x     | x     | x     | x     | x      | x       |
| Gorlovka    | Kalinovka                  | 200    | 250    | 250      | 250       | 250       | 300       | 300       | 350       | 350    | 350   | 450   | 450   | 450   | x     | x     | x     | x     | x      | x       |
| Enakievo    | —                          | 200    | 250    | 250      | 250       | 250       | 300       | 300       | 350       | 350    | 350   | 450   | 450   | 450   | x     | x     | x     | x     | x      | x       |
| Debaltsevo  | —                          | 200    | 250    | 250      | 250       | 250       | 300       | 300       | 350       | 350    | 350   | 450   | 450   | 450   | x     | x     | x     | x     | x      | x       |
| Snezhnoe    | —                          | 200    | 250    | 250      | 250       | 250       | 300       | 300       | 350       | 350    | 350   | 450   | 450   | 450   | x     | x     | x     | x     | x      | x       |
| Shakhtyorsk | whole town                 | 150    | 200    | 200      | 200       | 200       | 250       | 250       | 300       | 300    | 300   | 400   | 400   | 400   | x     | x     | x     | x     | x      | x       |
| Shakhtyorsk | settlements                | 200    | 250    | 250      | 250       | 250       | 300       | 300       | 350       | 350    | 350   | 450   | 450   | 450   | x     | x     | x     | x     | x      | x       |
| Uglegorsk   | —                          | 100    | 150    | 150      | 150       | 150       | 200       | 200       | 250       | 250    | 250   | 350   | 350   | 350   | x     | x     | x     | x     | x      | x       |
| Zhdanovka   | —                          | 100    | 150    | 150      | 150       | 150       | 200       | 200       | 250       | 250    | 250   | 350   | 350   | 350   | x     | x     | x     | x     | x      | x       |
| Kirovskoe   | —                          | 100    | 150    | 150      | 150       | 150       | 200       | 200       | 250       | 250    | 250   | 350   | 350   | 350   | x     | x     | x     | x     | x      | x       |
| Torez       | —                          | 100    | 150    | 150      | 150       | 150       | 200       | 200       | 250       | 250    | 250   | 350   | 350   | 350   | x     | x     | x     | x     | x      | x       |
| Zugres      | —                          | 100    | 150    | 150      | 150       | 150       | 200       | 200       | 250       | 250    | 250   | 350   | 350   | 350   | x     | x     | x     | x     | x      | x       |

Which town is in which zone: [02](02-network.md#25-door-to-door-tariff-zones).

**The legacy MySQL** has a table `dostbezgr` ("delivery without a border"). Its columns:

- `TZ` (tariff zone);
- `pismo`, `Doc`, `Doc2`;
- `1`…`16` — exactly 16 weight columns, like the 16 weight bands of this matrix.

Our inference: this is the same tariff, used by the website calculator. Verify against the table's contents.

Other tariff tables in the same database [R02]:

- `ds` — cash delivery; columns are amounts from 1000 to 100,000 per tariff zone;
- `ekspgr` and `termgr` — express and terminal cargo by goods category (description, flag, pieces, actual/volume, 39 columns);
- `TZ` — country and city to tariff zone;
- `City`, `categoriya`, `podcategoriyaEksp` — reference lists.

Their contents haven't been examined yet (task in [07](07-migration-map.md)).

## 4.4. Delivery via third-party carriers

### The general formula

**Price = НП's services to Rostov-on-Don (or Simferopol) + the carrier's price × factor; the total is rounded up to a multiple of 50 ₽.**

| Carrier                                     | Factor / markup                       | Note                                                             | Source |
| ------------------------------------------- | ------------------------------------- | ---------------------------------------------------------------- | ------ |
| PEK                                         | × 1.1                                 | —                                                                | D36    |
| CDEK                                        | × 1.1                                 | —                                                                | D37    |
| KIT                                         | × 1.1                                 | KIT packaging at least 50 ₽                                      | D38    |
| Delovye Linii                               | × 1.1                                 | —                                                                | D39    |
| Any carrier with an online calculator       | site price + 10 %                     | calculate from Rostov; declared value always 1000 ₽              | D14    |
| Crimea Post                                 | (Crimea Post price + packaging) × 1.3 | —                                                                | D41    |
| Russian Post, parcel up to 10 kg            | + 30 %                                | example: 500 + 150 = 650                                         | D40    |
| Russian Post, up to 10 kg, fragile          | + 60 %                                | 500 + 300 = 800                                                  | D40    |
| Russian Post, over 10 kg                    | + 23 %                                | 1000 + 230 = 1230                                                | D40    |
| Russian Post, over 10 kg, fragile           | + 53 %                                | 1000 + 530 = 1530                                                | D40    |
| Russian Post, especially valuable documents | 300 ₽                                 | passport, diploma, employment record book, original certificates | D40    |

**Russian Post — using its online calculator** [D14]:

- the sender postcode is always the company's Rostov postcode;
- the weight is entered in grams, "slightly more": 0.5–1 kg +200 g, 1–5 kg +450 g, 5–10 kg +700 g;
- take the "Parcel — amount charged incl. VAT" column;
- add the percentage from the instruction and Russian Post packaging per the table.

**Example: documents for a corporate client** via Russian Post [D14]:

- up to 100 g — 400 ₽;
- over 100 g — the calculator's "1st-class valuable small packet incl. VAT" (440 ₽ in the example) + packaging 100 ₽;
- without a sleeve — another 10 ₽ for packaging.

### Partner packaging

**CDEK** [D37]:

- **free:** document envelope up to 270 × 350 mm; bag up to 370 × 410 mm;
- **bag up to 490 × 580 mm** — 50 ₽;
- **boxes:** 310 × 215 × 280 mm — 50 ₽ (up to 10 kg); 430 × 310 × 280 mm — 80 ₽ (up to 15 kg);
- **crating** (by the longest side; each side grows by 6 cm after crating):

  | Longest side | Price  | Added weight |
  | ------------ | ------ | ------------ |
  | up to 40 cm  | 500 ₽  | +3 kg        |
  | 40–60 cm     | 750 ₽  | +5 kg        |
  | 60–100 cm    | 1500 ₽ | +8 kg        |
  | 100–120 cm   | 2000 ₽ | +10 kg       |
  | 120–180 cm   | 2500 ₽ | reweighed    |
  | 180–240 cm   | 3000 ₽ | reweighed    |
  | 240–300 cm   | 4000 ₽ | reweighed    |

- **storage at CDEK:** 7 days free; then 15 ₽ a day per standard piece (up to 25 × 40 × 60 cm) and 30 ₽ for a non-standard one.

### Donbass Post

Sources: [D42].
The version dated 01.08.2022 [D43] no longer has this section.

| Item              | Documents | Parcels up to 2 kg | 2.01–5 kg | 5.01–10 kg | 10.01–15 kg | 15.01–30 kg |
| ----------------- | --------- | ------------------ | --------- | ---------- | ----------- | ----------- |
| To a ПД office, ₽ | 50        | 70                 | 80        | 100        | 130         | 170         |

- **ПД courier to the address** — 50 ₽ (up to 5 kg in Donetsk, up to 3 kg elsewhere).
- **ПД commission for transferring money to НП** (НП's service paid as cash on delivery): up to 1000 ₽ inclusive — 20 ₽; over 1000 ₽ — 20 ₽ + 1.5 %.
- **Prohibited:** if the delivery cost is below 100 ₽ or above 15,000 ₽, it may not go via ПД.
- **What's included in НП's price:**
  - if the sender pays НП's delivery from Russia, the ПД office tariff is always included and the ПД courier is optional;
  - if the recipient pays, the transfer commission is included too.
- The ПД tariff appears on НП's waybill under «Другие доставщики» and is collected at ПД offices.

## 4.5. Extra services

**Per the extra-services algorithm / rules** [D26]:

| Service                    | Price                                                                                  |
| -------------------------- | -------------------------------------------------------------------------------------- |
| Internet-shop delivery     | 100 ₽                                                                                  |
| Declared value             | 0.5 % of the declared value; without receipts the declared value may not exceed 5000 ₽ |
| Fragile                    | 100 ₽                                                                                  |
| Urgent                     | 100 ₽                                                                                  |
| Storage at the office      | a month free, then the cargo moves to the company's storage room                       |
| Redirection                | within the town (office to office) free; to another town 50 ₽                          |
| Delivery along the route   | 100 ₽                                                                                  |
| Weight surcharge           | 1 October – 30 April: above 23 kg chargeable weight, +10 ₽ for each further kg         |
| Accompanied cargo          | 50 % of the base tariff                                                                |
| High value (over 50,000 ₽) | 100 % of the base tariff                                                               |
| Leak-risk cargo            | 100 % of the base tariff                                                               |

**Per the general operator instruction** [D14]:

| Service                                     | Price                                                            |
| ------------------------------------------- | ---------------------------------------------------------------- |
| Declared value without supporting documents | allowed up to 10,000 ₽ (conflicts with 5000 ₽ above)             |
| Packaging                                   | sleeve 10 ₽, bag 10–40 ₽, sack 100 ₽                             |
| Pickup or delivery at the address           | +100 % of the base tariff (conflicts with the zone table in 4.3) |
| Paying another carrier from Russia          | 50 ₽ if the amount doesn't exceed 5000 ₽                         |

**Per the public terms** [D25]:

- storage is free for 5 working days, with a charge from day 6;
- after 30 days the parcel is considered unclaimed.

This conflicts with "a month free" in [D26].

**Splitting express cargo** costs 1500 ₽ [D27].

## 4.6. VIP clients

Sources: [D28].
**Sheet 1:**

- **Shipping tariff** — 150 ₽ + 15 ₽ × kg.
- If the goods can be split into 5 waybills, they go as personal goods (with a surcharge); otherwise as commercial (category 3).
- **Per delivery**: at most 5 units, no more often than every 3 days; each unit gets its own waybill.
- **The group-2 surcharge** is 50 % of the standard one.

**Sheet 2** — levels by the number of shipments per calendar month. Thresholds aren't given.

| Level | Delivery discount | Customs-cost reimbursement discount\* |
| ----- | ----------------- | ------------------------------------- |
| ВИП-1 | 5 %               | 10 %                                  |
| ВИП-2 | 10 %              | 20 %                                  |
| ВИП-3 | 20 %              | 30 %                                  |

\* when goods are cleared under group 2. Discounts are percentages of the base tariff.

## 4.7. Corporate packages

Sources: [D03], [D04].
| Package | Volume per month | Price | ₽ per shipment (our calculation) |
| --- | --- | --- | --- |
| «Оптом дешевле» 50 | 50 | 9,500 ₽ | 190 |
| «Оптом дешевле» 100 | 100 | 18,500 ₽ | 185 |
| «Оптом дешевле» 150 | 150 | 27,000 ₽ | 180 |
| «Оптом дешевле» 200 | 200 | 35,000 ₽ | 175 |
| «Комфорт» "650" | 650 | 100,000 ₽ | 154 (the document says "154 р.") |

«Комфорт» includes:

- a personal consultant;
- full customs clearance;
- insurance;
- "20,000 volumetric kilograms".

**The subscriber contract** [D03]:

- priced individually;
- the price doesn't grow with size, weight or quantity;
- the unused amount goes into an accumulating fund;
- at year end the fund's balance counts towards later payments ("payment holidays").

## 4.8. Money and guaranteed purchase

**Topping up Russian e-wallets** [D31]:

- amount from 100 to 10,000 ₽;
- tariff: up to 2,000 ₽ — 100 ₽, up to 5,000 ₽ — 150 ₽, up to 10,000 ₽ — 200 ₽;
- plus a 1.5 % commission ("base tariff + 1.5 %").

The company's own transfer costs, for reference:

- Sberbank → WebMoney: 0 % + 0.5 % WM, transfers from 100 to 15,000 ₽;
- Sberbank → Yandex.Money: 0 %, up to 10,000 ₽;
- Sberbank → QIWI: 1 % up to 5000 ₽, 0 % above.

**Cash between offices** — by НП's cash-delivery tariff. The documents don't give the values; it is probably the `ds` table (our inference).

In the sample register [D30], for a 1000 ₽ order the "cash consignment delivery" is 50 ₽ and the "cargo delivery" is 120 ₽. This is an illustration, not a tariff.

**Guaranteed purchase** [D30]:

- the client pays: goods total + 3 % guarantee fee ("total for goods");
- plus delivery of the cash consignment to Rostov;
- plus delivery of the goods from Rostov to the DNR/LNR or Crimea at the current tariff;
- sending the money itself under a promo code is internal and free [D14].

## 4.9. How to move this into the API (our inference)

1. **Data first:** export `dostbezgr`, `ds`, `ekspgr`, `termgr`, `TZ`, `categoriya`, `podcategoriyaEksp` from the legacy MySQL (no personal data in them) and compare with the matrix in 4.3.
2. **Tariff model:**
   - zone list (from 2.5) and regions (DNR-Centre, DNR-North, LNR, Crimea, Russia);
   - a "region → region × weight band" matrix;
   - door surcharges by town and zone;
   - extra services: fixed amounts, percentages of declared value, percentages of the base tariff;
   - partner markups (factor plus round-up-to-50 ₽ rule).
3. **The calculation result** — by component (terminal, transit, forwarding, other carriers, surcharges), so the cash sheet and reports match.
4. **Every tariff has a validity period.** Documents from different years give different numbers, and recalculating old waybills must use the tariff in force on the waybill's date.
5. **Verification:** recalculate real waybills from the exports and compare with what was charged (a task in `ROADMAP.md`).
