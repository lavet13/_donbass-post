# 1. The company: entities, history, structure, strategy

## 1.1. Who performs the delivery

To the customer it is one network, «Наша Почта» (НП). Legally, several organisations perform the delivery, each on its own territory [D10–D13]:

| Entity                                                                      | Territory                                                                                                       | Role                                                                                      |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| ООО «НАША ПОЧТА»                                                            | Russia: Rostov-on-Don, Moscow, Saint Petersburg (per the schemes; per the director, never opened [R04]), Crimea | performer in Russia; receives parcels from Russian carriers; sorting hub in Rostov-on-Don |
| ООО «Почта по-новому»                                                       | DNR                                                                                                             | performer in the DNR; sorting hub and head office in Makeevka                             |
| ООО «Доставка по-новому»                                                    | LNR                                                                                                             | performer in the LNR; sorting hub in Luhansk                                              |
| individual-entrepreneur forwarders (3–4 entrepreneurs in different schemes) | the border                                                                                                      | accompany the cargo across the border [D10–D13]                                           |
| «Донбасс-Тур» (passenger transport company)                                 | Russia, DNR, Crimea                                                                                             | passenger carrier; joint-carriage agreements [D07], shared drivers [R01]                  |

Details:

- The presentations [D02] call «Наша Почта» the representative of «Почта по-новому» in Russia, and «Почта по-новому» the representative of «Наша Почта» in the DNR.
- Internal instructions from 2016–2021 are issued in the name of all three companies at once: «Почта по-новому», «Наша Почта», «Доставка по-новому» [D16, D21, D23].
- Payment receipts at DNR offices are issued in the name of ООО «Почта по-новому» [D21].
- DNR and LNR offices displayed, on the consumer board, the forwarder entrepreneur's papers and a power of attorney from ООО «НАША ПОЧТА» [D19].
- The commercial department worked through an entrepreneur in the DNR [D05].
- In the early scheme [D07], the forwarders were НП and an entrepreneur, and the carriers were an entrepreneur-carrier and «Донбасс-Тур». The same document calls «Донбасс-Тур» a forwarder in the Customs Union and beyond.

## 1.2. History (from the director's text [R01])

- **From January 2015**: passenger transport to Crimea.
- **From April 2015**: the «НАША ПОЧТА» cargo line in Crimea.
- **In September 2016** an LLC was set up. The director wrote «ООО Новая Почта»; most likely ООО «Наша Почта» is meant (question in [08](08-open-questions.md)). Before that, an individual entrepreneur did the work.
- **After that**, the entrepreneur handled commercial cargo and «Почта по-новому» handled social (personal) cargo.
- **Later**, the network also served the Zaporozhye and Kherson regions, as far as Melitopol and Skadovsk (no year given).

**Stages of development** — as the director listed them, in order and without years [R04]:

1. Delivery from the DNR to Crimea.
2. Delivery DNR — LNR.
3. Commercial delivery from the DNR and LNR to Russia via Rostov-on-Don.
4. DNR — Rostov-on-Don — all of Russia via Russian carriers.
5. From the DNR abroad via Russian Post.
6. Moscow — DNR, including from the Sadovod market.
7. Saint Petersburg — DNR: not opened in time, COVID got in the way.
8. Delivery from AliExpress and other online shops.
9. Direct delivery from the Sadovod market to the DNR and LNR.
10. Service for Mariupol and the Azov coast.
11. Service for Crimea via the mainland, and delivery across the Zaporozhye and Kherson regions.

**External difficulties** the company went through [R04]:

- during COVID the border was closed to social (personal) cargo;
- after the start of the SVO, businesses closed, many men left for the SVO, and part of the population moved to Russia;
- after Russia recognised the DNR and LNR, the customs border between them and the rest of Russia was removed, and Russian carriers started entering the DNR and LNR themselves. Our inference: delivery across the border stopped being the company's unique advantage.

What the documents show:

- **≈2015.** A plan to start customs clearance through a customs representative [D07]: forwarder licences, contracts with a carrier, a room for customs work, leasing a van.
- **2016.** The instruction set И-01…И-06, Makeevka [D15–D20], including work in 1C:Enterprise [D18].
- **2020.** Instructions И-07 (cash discipline) and И-10 (cash intake) [D21, D23]. The AliExpress order register, with a sample row from March 2020 [D30].
- **2021.** Courier instruction И-09 [D22].
- **2022.** The Donbass Post procedure dated 01.08.2022 [D43]. The office directory that includes Mariupol [D44].
- **Website orders**, per the legacy MySQL [R03]: the tables start in 2019. The peak is 2020 (see 1.6).

## 1.3. Scale

Sources: [R01].
**Staff**: about 130 people, at times up to 160:

- about 60 operators;
- 40 drivers (together with «Донбасс-Тур»);
- 12 people in management;
- 8 in the call centre;
- 6 in online promotion.

**Vehicles:**

- 10 buses carried cargo to the terminals in Rostov-on-Don and Crimea;
- in the DNR/LNR, 4 own and 2 hired vehicles;
- the commercial department had trucks of 1.5, 2.5 and 5 t.

**Offices:** Crimea had 6 permanent offices. The network as the documents show it is in [02](02-network.md).

## 1.4. Structure and roles

The org structure from the presentation [D03]:

- company director;
- legal department, finance department (accounting), HR;
- sales and business development department:
  - development directors per area: online sales and the call centre (together with the dispatch service), Donetsk region, Crimea region, Moscow and region, Rostov and region;
  - under them, heads of order-intake points (Donetsk, Crimea, Moscow, Rostov), the head of the dispatch service, and operator-receivers.

The call centre [D04] has a head, an online-sales manager, inbound-call operators and outbound-call operators; IT support helps it.

Roles found in the instructions (needed for RBAC in [07](07-migration-map.md)):

| Role                                        | Does                                                                 | Source        |
| ------------------------------------------- | -------------------------------------------------------------------- | ------------- |
| office operator                             | intake, waybill, hand-over, cash, registers                          | D14, D16, D21 |
| office receiver                             | stands in for the operator at peak times                             | D16           |
| office head                                 | keeps the ledgers, resolves disputes                                 | D16, D21      |
| head of the office network                  | VIP (regular) clients, branding                                      | D19, D28      |
| cluster head (руководитель куста)           | sits on the commission when cash is short                            | D23           |
| СВХ operator                                | receives transit cargo, sorts, makes manifests                       | D16, D22      |
| guaranteed-purchase manager (order manager) | promo codes, buying in online shops                                  | D29, D30      |
| Rostov operator for online-shop pickups     | collects bought orders, books waybills to the DNR/LNR                | D29           |
| person responsible for money transfers      | card transfers, netting                                              | D32           |
| head office's money department              | e-wallet top-up requests                                             | D31           |
| commercial manager (commercial department)  | commercial trips, broker documents, trip report                      | D08, D09      |
| Russian / DNR broker (external)             | customs clearance                                                    | D02, D08      |
| courier (driver-forwarder)                  | DNR/LNR ↔ Rostov-on-Don trip, customs formalities for personal goods | D22, D24      |
| head of logistics                           | courier routes, approving oversize items                             | D22, D25      |
| head of security                            | receives office opening and closing reports                          | D16           |
| methods department                          | approves mailings and subscriptions                                  | D20           |
| system / 1C administrator                   | 1C access, deleting waybills                                         | D18           |
| call centre                                 | advice, taking orders, finding recipients through messengers         | D04, D14, D17 |

## 1.5. Strategy

### Goal and mission

Sources: [D03].

- **Goal:** deliver cargo, documents and correspondence across Donbass and Russia, the Customs Union and other countries "at a convenient time to the right place".
- **Mission:** build a wide network so that clients can grow their business steadily.

### Positioning

**Competitive advantages** the company claimed [D03]:

- the first to link Donbass and Russia;
- the client pays only for direct costs;
- elderly people get parcels booked at home at no extra charge;
- an individual approach that takes the client's ability to pay into account;
- long- and medium-term contracts cost less.

**Compared with the state Donbass Post** [D01]:

- Donbass Post has a wide office network, couriers and a call centre;
- «Почта по-новому» has express delivery in 1–3 days, no limits on size or kind of cargo, flexible prices and packages for regular clients, customs clearance, work with online shops in Russia and the DNR, and delivery to Russia, the LNR and "worldwide".
- Donbass Post later became a last-mile partner inside the DNR [D42, D43].

**Whom they served** [D01, D06]:

- the public: personal belongings, appliances, furniture, online-shop goods, belongings of refugees and displaced people, inheritance, cultural valuables;
- traders and companies: commercial cargo with customs clearance [D05, D08];
- online shops.

### Four sales channels ("networks")

Sources: [D03].
| Network | What it is | How it earns |
| --- | --- | --- |
| Social | private individuals: a drop-off point "near home", booking by phone, courier at home, left-luggage | the service at cost, without markup; income comes from selling extra services per the "extra-services price list" |
| Subscriber | long- and medium-term contracts with companies: personal consultant, drop-off point at the client's site, insurance | priced individually; the unused amount goes into an accumulating fund that covers overruns ("payment holidays") |
| Corporate | service packages tied to the number of shipments | monthly packages (prices in [04](04-pricing.md)) |
| Dispatch | all services sold by phone, not tied to an office | the main task is to take the order |

### Delivery model (our inference from D10–D13, D36–D43)

A hybrid model:

- **Own trunk line:** own offices and sorting hubs, own trips across the border — Rostov-on-Don ↔ Makeevka / Luhansk, plus a Crimea line.
- **Partners at both ends:**
  - first and last mile in Russia: Russian Post, CDEK, PEK, KIT, Delovye Linii, Energia, ZhelDor, DPD, Baikal-Service, GTD and others;
  - last mile in the DNR: Donbass Post;
  - in Crimea: Crimea Post.
- **Mobile offices**: intake and hand-over points that work on a client's request in small towns; cheap coverage without rent [D45].

### How the income is structured (per [D21])

Inside, the service price splits into four components:

1. **Terminal service** — running the office. This part is the office's gross income.
2. **Transit service** — moving the cargo.
3. **Forwarding (экспедирование)** — accompanying the cargo through customs.
4. **Other carriers** — paying a third-party carrier; a pass-through amount, not income.

Income and costs by year weren't provided (question in [08](08-open-questions.md)).

### Directions that were planned or tried

- **Fulfilment** [D05]: storing, sorting and handing over suppliers' goods with guaranteed payment; buying from various suppliers for resellers. A "customer map" for suppliers' advertising.
- **Buying goods in Russia under an agency or commission agreement**, paid at a DNR bank [D05].
- **A call-centre CRM** [D04]: client cards, packages, "km/kg" balances, a calendar, cold calls, SMS/e-mail campaigns, online payment on the website.
- **Delivery to the EAEU via KIT** — Kazakhstan, Belarus, Armenia [D38].
- **Delivery to Ukraine** through partners: the list of algorithms has «Ин-Тайм (Украина)» [D35]; the directory has «Аист-почта» (UKR) [D44].
- **Buying at the Sadovod and Temernik markets** and carrying sealed bags of new clothing [D22, D24]. In 2021 the website had separate request forms for this (`orders_sadovod`, `orders_temernik`) [R02, R03].

## 1.6. How many requests came through the website

Sources: [R03].
Row counts in the legacy MySQL tables, all years. They show how often each function was used; they can guide what to migrate first.

| Table                                      | What it is (from its fields and the e-mail titles [R02])                                                                     | Years     | Total                                                           |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------- |
| `orders_aliexpress`                        | track registration for an AliExpress parcel going to Rostov-on-Don                                                           | 2019–2026 | 88,938                                                          |
| `orders_iz-rf`                             | track registration for a parcel from any Russian carrier (CDEK, Russian Post, Avito, etc.)                                   | 2019–2026 | 23,794                                                          |
| `orders_dostavka-rus`                      | guaranteed-purchase request for a Russian online shop (ИМ)                                                                   | 2019–2026 | 15,357                                                          |
| `orders_banki-rf`                          | request to send money to a Russian bank card                                                                                 | 2019–2026 | 15,190                                                          |
| `orders_dostavka-ali`                      | guaranteed-purchase request for AliExpress / Joom (АЛИ)                                                                      | 2020–2026 | 7,343                                                           |
| `orders_call-back`                         | call-back request                                                                                                            | 2019–2026 | 7,005                                                           |
| `orders_aliexpress_krym`                   | AliExpress track registration for Crimea                                                                                     | 2019–2025 | 3,729                                                           |
| `orders_fromabroad`                        | track registration for a parcel from abroad                                                                                  | 2021–2026 | 582                                                             |
| `orders_cart`                              | application for a regular-client (VIP) card                                                                                  | 2019–2026 | 576                                                             |
| `orders_commers`                           | commercial-cargo request (links, amount, weight)                                                                             | 2019–2023 | 179                                                             |
| `zabor_gruza` (+ `DNR`, `Krym`, `LNR`)     | courier pickup request                                                                                                       | 2019–2024 | 121 + 14 + 11 + 7                                               |
| `orders_hotline`                           | complaint to the hotline                                                                                                     | 2019–2020 | 120                                                             |
| `mobile_office` (+ `_krym`, `_lnr`)        | mobile-office call-out                                                                                                       | 2021–2025 | 56 + 35 + 23                                                    |
| `orders_aist`                              | cargo via «Аист» (our inference: the Ukrainian partner «Аист-почта» [D44])                                                   | 2019–2022 | 44                                                              |
| `orders_call-backDO`, `orders_call-backGO` | call-backs for the "ДО" and "ГО" lines (meaning unknown)                                                                     | 2021–2022 | 34 + 8                                                          |
| `orders_doski`                             | paying for and delivering an order from classified-ad boards (our inference: fields are carrier, track, card number, amount) | 2019–2023 | 31                                                              |
| `orders_sadovod`, `orders_temernik`        | purchases at the Sadovod and Temernik markets                                                                                | 2021      | 6 + 6                                                           |
| `orders_iz_krim_ldnr`                      | registering cargo from Crimea to the DNR/LNR                                                                                 | 2019–2022 | 5                                                               |
| `zabor_commerc`                            | commercial-cargo pickup                                                                                                      | 2020      | 1                                                               |
| `zayvka_form`                              | generic "name, e-mail, phone" form                                                                                           | 2023–2026 | 999,983, of which 999,962 in 2026: automated spam, not requests |

Orders without the spam:

- 163,236 requests in total;
- more than half of them (54.5 %) are AliExpress parcel registrations;
- the peak is 2020: 39,949 requests, about 110 a day.

The decline in 2025–2026 is only recorded here, with no conclusions about its causes.
