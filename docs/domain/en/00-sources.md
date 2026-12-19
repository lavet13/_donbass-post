# 0. Sources and how to read these notes

## How to read

- **[Dxx]** points to one of the company's internal documents listed below. **[R01]…[R03]** are other sources (the director's text, this repository's code, data exports).
- **"Our inference"** marks something the documents don't say directly and we worked out ourselves. Confirm it with the director or against the data.
- The documents were written in different years. A date is given where the document itself has one. A rule described only in a 2016 document isn't necessarily still in force.
- Money is in Russian roubles (₽) unless stated otherwise. Weight in kilograms, dimensions in centimetres.

## Abbreviations (Russian terms are kept because they appear in data and code)

| Term      | Meaning                                                                                                                    |
| --------- | -------------------------------------------------------------------------------------------------------------------------- |
| НП        | «Наша Почта» ("Our Post"): what the documents call the whole network, whichever legal entity                               |
| ТТН       | waybill (товарно-транспортная накладная): the main document of each shipment; its number is the shipment's main identifier |
| ТЛП       | goods for personal use; «база ТЛП» is the main database for private parcels                                                |
| СВХ       | temporary storage warehouse; the documents also use it for the sorting and transit hubs (Makeevka, Luhansk, Rostov-on-Don) |
| ЦК        | central cash office / head office in Makeevka (office no. 1, Makeevka-1)                                                   |
| ДС, ДГ    | cash (денежные средства), cash consignment (денежный груз): money sent as valuable cargo                                   |
| ТК        | transport/courier company (CDEK, PEK, KIT, Delovye Linii, Russian Post, etc.)                                              |
| ИМ        | internet shop; an "ИМ promo code" is an order in a Russian online shop placed through the guaranteed-purchase service      |
| АЛИ       | AliExpress; an "АЛИ promo code" is an AliExpress order through the same service                                            |
| ПД        | the state postal operator «Почта Донбасса» (Donbass Post)                                                                  |
| ВВР, КУРО | statement of work done, book of cash operations (cash reporting)                                                           |
| ПТД       | passenger customs declaration                                                                                              |

## The company's internal documents

48 files were sent; 4 are duplicates, so 46 entries below.

| Code    | Document                                                                                | Date / period                                  | About                                                                                                              |
| ------- | --------------------------------------------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| D01     | «Почта по-новому. Книга 1», presentation                                                | undated, early period by content               | goals, comparison with Donbass Post, step-by-step sending RF→DNR and DNR→RF                                        |
| D02     | «Почта по-новому. Книга 2», presentation                                                | undated                                        | how the entities interact, the 12-step express-delivery algorithm with customs, internet-shop orders               |
| D03     | «ООО Наша Почта», presentation                                                          | undated                                        | goal, mission, competitive advantages, org structure, sales channels, products and packages                        |
| D04     | «Контакт-центр», presentation                                                           | undated                                        | call-centre and CRM concept: operator window, client card, calls, mailings                                         |
| D05     | «Наша Почта (коммерческий отдел)»                                                       | undated                                        | commercial cargo schemes, buying goods under agency agreements, fulfilment                                         |
| D06     | sheet «Доставки / Грузы / Услуги / Терминология»                                        | undated                                        | delivery types, cargo classes, service terminology                                                                 |
| D07     | «План организации работы с таможенным представителем», workbook                         | ≈2015 (mentions the "ATO zone")                | plan to set up customs clearance, cross-border delivery types, product tree, contract topics, customs-law extracts |
| D08     | «РФ/ДНР. Приём в РФ…»                                                                   | undated                                        | step-by-step commercial trip: documents, brokers, duty payments, trip report                                       |
| D09     | «Алгоритм работы при прибытии коммерческого груза в ДНР»                                | undated                                        | 5 steps after commercial cargo arrives                                                                             |
| D10–D13 | «Схема доставки грузов экспресс-перевозчиками» RF→DNR, RF→LNR, DNR→RF, LNR→RF (4 files) | undated                                        | which entity performs delivery, sorting hubs, forwarders, carriers                                                 |
| D14     | «Общая инструкция для оператора» (2 identical copies)                                   | undated; mentions QIWI, WebMoney, Yandex.Money | how to book a parcel, documents, money, promo codes, the cash sheet, registers, unusual situations                 |
| D15     | И-01 «Правила общения с клиентами»                                                      | 2016, Makeevka                                 | customer-service standard                                                                                          |
| D16     | И-02 operator workplace instruction                                                     | 2016                                           | operator's day, intake, hand-over, loading, unloading, cash, СВХ                                                   |
| D17     | И-03 «Правила общения по телефону»                                                      | 2016                                           | phone standard                                                                                                     |
| D18     | И-04 «Инструкция по работе с ИС 1С»                                                     | 2016                                           | waybills in 1C:Enterprise, search, statuses, route sheets, hand-over, cancellation                                 |
| D19     | И-05 «Стандарт брендирования»                                                           | 2016                                           | office branding, mandatory documents on the board                                                                  |
| D20     | И-06 corporate e-mail rules                                                             | 2016                                           | corporate mail                                                                                                     |
| D21     | И-07 «Кассовая дисциплина»                                                              | 2020                                           | receipts, daily cash sheet, ВВР, КУРО, ledgers, price components                                                   |
| D22     | И-09 «Инструкция курьера»                                                               | 2021                                           | cross-border trip, hand-over at СВХ, packaging rules                                                               |
| D23     | И-10 cash intake at the office                                                          | 2020                                           | cash waybills, sealing, shortages                                                                                  |
| D24     | «Инструкция для курьеров» (Rostov-on-Don)                                               | undated, ≈2021                                 | pickups from Rostov offices, AliExpress packaging, sealed bags                                                     |
| D25     | «Условия предоставления услуг ООО «НАША ПОЧТА»»                                         | undated                                        | public terms: size, weight, prohibited items, weight calculation, extra services                                   |
| D26     | extra-services algorithm / rules (2 versions, only the title differs)                   | undated                                        | list of extra services and prices                                                                                  |
| D27     | express-cargo algorithm                                                                 | undated                                        | limits, splitting, documents for the broker                                                                        |
| D28     | VIP-client algorithm                                                                    | undated                                        | VIP terms and levels                                                                                               |
| D29     | guaranteed purchase from a Russian internet shop (ИМ)                                   | undated                                        | buying from Russian shops by promo code                                                                            |
| D30     | guaranteed purchase on AliExpress (АЛИ)                                                 | sample register from March 2020                | the AliExpress purchase process, the 3 % guarantee fee, the order register                                         |
| D31     | topping up e-wallets                                                                    | ≤ 2020 (Yandex.Money, QIWI, WebMoney)          | wallet top-ups, tariff                                                                                             |
| D32     | money transfers from/to Russia                                                          | undated                                        | money via the company's Sberbank card and netting                                                                  |
| D33     | claims form procedure                                                                   | undated                                        | the claim form, compensation options                                                                               |
| D34     | order on technical goods + «Накладной лист»                                             | undated                                        | accepting equipment without a technical passport                                                                   |
| D35     | list of algorithms                                                                      | undated                                        | 13 algorithms (some weren't sent)                                                                                  |
| D36     | carrier PEK                                                                             | undated                                        | sending to and from Russia via PEK                                                                                 |
| D37     | carrier CDEK                                                                            | undated                                        | the same via CDEK; packaging, storage                                                                              |
| D38     | carrier KIT                                                                             | undated                                        | the same via KIT, including the EAEU                                                                               |
| D39     | carrier Delovye Linii                                                                   | undated                                        | the same via Delovye Linii                                                                                         |
| D40     | Russian Post                                                                            | undated                                        | limits, packaging, markups                                                                                         |
| D41     | Crimea Post                                                                             | undated                                        | sending to and from Crimea                                                                                         |
| D42     | Donbass Post, version with tariffs                                                      | undated                                        | delivery inside the DNR via Donbass Post, its tariffs                                                              |
| D43     | Donbass Post, version of 01.08.2022                                                     | 1 Aug 2022                                     | the same without the tariff section                                                                                |
| D44     | «Справочник отделений НП», workbook                                                     | 2022 or later (has Mariupol)                   | office codes, "base numbers", staff (not copied into these notes)                                                  |
| D45     | «Таблицы покрытия», workbook                                                            | undated, ≈2021                                 | offices with status and frequency, transit times, DNR/LNR tariffs, door-to-door tariff zones, client questionnaire |
| D46     | glossary of freight and cargo-insurance terms                                           | —                                              | generic (shipping, insurance); nothing about the company; not used                                                 |

## Other sources

| Code | Source                                                                                                                                                                   |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| R01  | The company director's text, sent in chat (December 2026): headcount, vehicles, history, geography                                                                       |
| R02  | This repository: the legacy MySQL schema (`apps/telegram-bot/src/prisma/mysql/schema.prisma`), the form handlers (`apps/telegram-bot/src/routes/index.ts`), `ROADMAP.md` |
| R03  | Orders per year exported from the legacy MySQL (27 tables, 2019–2026), made for the thesis                                                                               |
| R04  | The director's message about the company's stages of development and the difficulties it went through (December 2026)                                                    |
