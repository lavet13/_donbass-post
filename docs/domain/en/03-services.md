# 3. Services

Prices are in [04](04-pricing.md), step-by-step processes in [05](05-processes.md). This file covers what exactly is sold and under which rules.

## 3.1. Kinds of shipment

| Kind (as in the database)                                     | What it is                                                          | Source   |
| ------------------------------------------------------------- | ------------------------------------------------------------------- | -------- |
| Письмо (letter)                                               | an ordinary handwritten letter                                      | D14      |
| Документ (document; "Копии" in the tariff)                    | any photocopies                                                     | D14, D45 |
| Ценный документ (valuable document; "Оригинал" in the tariff) | original documents                                                  | D14, D45 |
| Груз (parcel)                                                 | everything else, including documents above the limit                | D14, D25 |
| Ценный груз (valuable cargo)                                  | money (a cash waybill): the amount is entered as the declared value | D14, D23 |

The limit for a "document" differs between sources:

- up to 1 kg; anything heavier is a parcel [D14];
- up to 0.5 kg and no larger than 35 × 25 × 2 cm [D25];
- for Donbass Post, up to 100 g, an A4 sleeve [D42].

## 3.2. Delivery methods

Sources: [D06], [D25].

1. **"Office to office"** — the main type: accepted at the sender's office, handed over at the recipient's office [D25].
2. **Address delivery by postal operators** — to the recipient's postal address, collected at the post office or brought by the postman. Operators: Russian Post (Russia), Crimea Post, Donbass Post (DNR), Luhansk Post (LNR), China Post.
3. **Delivery to carriers' pickup points** — DL, PEK, CDEK, KIT, Energia, DPD, ZhelDor, Baikal-Service and НП itself.
4. **"Into the hands" (to the door)** — by a carrier's or НП courier at the stated place.
5. **Cash delivery** — between НП offices; with an instruction to "pay or top up a bank card"; money from Russian banks transferred to couriers' cards is withdrawn and brought to the office.
6. **Commercial cargo** — with Russian and DNR cargo customs declarations (more in 3.7).

## 3.3. Cargo classes

Sources: [D06].
| Class | Characteristics |
| --- | --- |
| Cash | up to 100,000 ₽; a passenger declaration for unaccompanied cargo; the receipt-instruction states what to do with the money |
| Cheap small items | chargeable weight up to 100 g, value up to $6; in bulk from online marketplaces |
| Small items | up to 500 g, up to $30; in bulk from online marketplaces |
| Documents | — |
| Social cargo (personal goods) | 1–40 kg, up to $1000; quantity and kind not for commerce; forwarding costs; no papers as for goods |
| Special cargo | looks like a commercial batch or new personal goods: split across several waybills as personal goods, quantity limits, customs decides, extra costs |
| Commercial cargo | identified by commodity code; brokers at customs points; cargo customs declaration and CMR; duties; a document pack |

**Typical cargo at the border** [D06]:

- personal goods from Chinese marketplaces;
- used belongings; new items one at a time; new items by the bagful;
- cheap and expensive home appliances; furniture and large appliances; office and shop equipment;
- car parts; parts of civilian equipment;
- dry food and tinned food; meat products.

## 3.4. Core services for private customers

### Parcel between offices (DNR/LNR, Crimea, Rostov-on-Don, Moscow)

Sources: [D14].

1. The operator checks the contents list (if there isn't one, writes it on the spot).
2. Weighs and measures the parcel.
3. Books a waybill in the «база ТЛП».
4. The sender, the recipient, or both in part, pay.

### Parcel to any town in Russia

Sources: [D14], [D36–D40].

- Inside the network the cargo always goes to Rostov-on-Don, then via the chosen carrier: Russian Post, CDEK, KIT, DL or PEK. A carrier is chosen only where it has an office.
- **Russian Post:** only the sender pays.
- **Other carriers:** the sender pays for НП's services; the carrier's part is paid by the sender or the recipient.
- DL and PEK require the recipient's passport and tax number (ИНН).
- The operator fills in the carrier's details on the «Вся РФ» tab and in the «Другие доставщики» (other carriers) section. The client signs the waybill and the «Вся РФ» form («Заявка по РФ»).
- The cargo goes to the Makeevka-2 СВХ [D36–D40].

### Parcel from Russia to the DNR/LNR

Sources: [D01], [D02], [D36–D40], [D42], [D43].

1. The sender hands the parcel to any Russian carrier. The consignee is ООО «Наша Почта» in Rostov-on-Don, contact "Representative".
2. The sender registers the track on the website: recipient, phone, НП office, carrier, track number; for delivery via Donbass Post, also the postcode and address or "poste restante".
3. A sheet with the recipient's details goes inside the parcel.
4. An НП courier collects it in Rostov.

Usually the sender pays the carrier to Rostov and the recipient pays НП [D36–D40]. Payment options for delivery via Donbass Post are below.

On the website this is done by the track-registration forms: `orders_iz-rf`, `orders_aliexpress`, `orders_aliexpress_krym`, `orders_fromabroad`, `orders_iz_krim_ldnr` [R02].

### Crimea via Crimea Post

Sources: [D41].

- **To Crimea:**
  - the cargo is booked to Simferopol; «Другие доставщики» gets Crimea Post with the postcode, address, price and packaging;
  - the sender pays everything at once;
  - the client signs «Заявка по РФ».
- **From Crimea:**
  - the sender posts the parcel by Crimea Post to the НП office in Simferopol;
  - registers it on the website under "Delivery FROM Crimea to the DNR/LNR";
  - payment: either the recipient pays НП on collection, or the sender pays to a card in advance.

### Delivery inside the DNR via Donbass Post

Sources: [D42], [D43].
**Options:**

- to a ПД office: documents up to 100 g; parcels up to 30 kg, 425 × 265 × 380 mm or up to 800 mm as the sum of three dimensions;
- by ПД courier to the address: documents; parcels up to 5 kg in Donetsk and up to 3 kg in other towns.

**Payment from Russia — 4 options:**

1. The sender pays the carrier to Rostov. The recipient pays НП (cash on delivery via ПД) and ПД.
2. The sender pays the carrier and НП (to a Russian card). The recipient pays ПД.
3. The sender pays everything: carrier, НП and ПД (to a Russian card).
4. If the parcel was handed in at an НП office in Russia, "recipient pays" can also be chosen.

The limit on the delivery cost is in [04](04-pricing.md).

### Documents

Sources: [D14].

- Between DNR/LNR, Crimea, Rostov and Moscow offices. Kind: letter, document or valuable document.
- Across Russia — only by Russian Post, and only the sender pays. Valuable documents (passport, diploma, employment record book) have their own price [D40].

### Money

Sources: [D14], [D23], [D31], [D32].

- **Between offices** — in the «база Деньги» / «ДС»:
  - only the sender pays;
  - the cash goes inside the third copy of the waybill, which is sealed;
  - sealing: staples and tape on three sides [D23].
- **Cash on delivery** — only between НП offices. At hand-over the recipient pays the delivery, the COD amount and the money transfer; the money goes back to the sender on a reverse cash waybill [D14, D16].
- **To Russia:**
  - to a card of any Russian bank, or a QIWI, WebMoney or Yandex.Money top-up;
  - the cash waybill goes to Rostov;
  - «Другие доставщики» gets "СБ" (Sberbank) or "Другие" (other);
  - the person responsible for transfers sends it from the company's card [D14, D31, D32].
  - On the website: the `orders_banki-rf` form [R02].
- **From Russia:**
  - the sender registers the transfer on the website (the «Денежные переводы» file);
  - receives the company's Sberbank card details;
  - after the money arrives, the person responsible books a cash waybill to the recipient's office and sends cash from the transfer cash box (netting) [D32].
- **Paying another carrier from Russia** — if a parcel at a Russian carrier hasn't been paid for, the client sends money to Rostov to pay the carrier [D14].

### Guaranteed purchase (ИМ and АЛИ promo codes)

Sources: [D29], [D30], [D14].
The company buys an item in a Russian online shop (ИМ) or on AliExpress/Joom (АЛИ) in its own name, with the client's cash in the DNR/LNR. Delivery goes to the client's office.

|                           | ИМ (Russian shops)                                              | АЛИ (AliExpress)                     |
| ------------------------- | --------------------------------------------------------------- | ------------------------------------ |
| Website request           | "Place an order" → `orders_dostavka-rus`                        | `orders_dostavka-ali`                |
| Promo code                | 6 digits, assigned automatically                                | 4 digits [D14]                       |
| Server folder             | «Гарантированные закупки – промокоды ИМ»                        | «… – промокоды АЛИ»                  |
| Guarantee fee             | the sample register shows 3 % of the goods amount [D30]         | 3 % of the goods value [D30]         |
| Client's payment deadline | if more than a day has passed, check the price with the manager | within 3 days of agreeing the amount |
| Return/exchange           | 14 days from receipt, at the client's expense [D29]             | not stated                           |

The process step by step is in [05](05-processes.md#58-guaranteed-purchase-im-and-ali).

If the client orders and pays for the goods themselves, the parcel follows the standard scheme; the money-delivery fee is charged [D29, item 8].

Tracking by promo code already exists in the API (`/api/im-tracking/:promo`, data from the ALI and ИМ files) [R02].

## 3.5. Extra services

| Service                                       | What it is                                                                                       | Source        |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------- |
| Internet-shop delivery                        | for clients who used the ИМ managers' service                                                    | D26           |
| Declared (insured) value                      | the parcel's real market value; without receipts, the amount is capped                           | D25, D26, D14 |
| Fragile                                       | at the client's request or the operator's decision                                               | D26, D14      |
| Urgent                                        | urgent cargo is grouped separately at the СВХ and goes in an extra vehicle                       | D26           |
| Storage                                       | a free period, then the storage room or a charge                                                 | D25, D26      |
| Redirection                                   | between НП and «Почта по-новому» offices; ordered by the sender or the recipient with a passport | D26           |
| Delivery along the route                      | to towns without an office that the vehicle passes through; agreed with the office head          | D26           |
| Weight surcharge                              | seasonal (1 October – 30 April), above 23 kg chargeable weight                                   | D26           |
| Accompanied cargo                             | extra visual supervision in transit                                                              | D26           |
| High-value cargo                              | cargo worth more than 50,000 ₽                                                                   | D26           |
| Leak-risk cargo                               | the operator decides after inspection                                                            | D26           |
| Pickup / delivery at an address               | an НП courier collects or brings the cargo                                                       | D14, D45      |
| Packaging                                     | sleeve, bag, sack; carrier packaging per its table                                               | D14, D25      |
| Cash on delivery                              | collecting an amount from the recipient on the sender's instruction                              | D25, D14      |
| Return to sender                              | only on the sender's written request                                                             | D25, D14      |
| Waybill number recovery                       | the number is given to the sender who asks at the office                                         | D25           |
| Inspection                                    | the recipient opens and checks the parcel at the office with staff present                       | D25, D16      |
| Left-luggage, booking at home for the elderly | from the "social network"                                                                        | D03           |

Prices: [04](04-pricing.md#45-extra-services).

## 3.6. Regular, VIP and corporate clients

- **A VIP client** is a corporate client served under a special procedure [D28]:
  - levels ВИП-1, ВИП-2, ВИП-3 by shipments per month;
  - discounts, transit times, limits on deliveries;
  - a separate «ВИП-база» [D14, D30, D37].
- **The regular-client card:**
  - website application `orders_cart` (name, date of birth, passport, office) [R02];
  - the VIP card number is entered in the track-registration forms [R02];
  - corporate clients have a card number or client code that pulls in their details (refresh "ВИП" on the main sheet) [D14].
- **Corporate packages** «Оптом дешевле» and «Комфорт», and subscriber contracts with an accumulating fund [D03].
- The call-centre concept lists packages 100, 200, 500, 1000, 3000, 5000, "unlimited", "Premium", "Social", "Subscriber", with "km/kg" balances [D04].
- **The client questionnaire** for a contract [D45]:
  - who sends and receives (the client, or their suppliers/customers);
  - intake and hand-over offices;
  - pickup and door delivery with the tariff-zone number;
  - delivery by other carriers;
  - cargo: kind, value, weight and size "from/to", units per month, the price "comfortable for the client";
  - extras: keeping the original packaging, packaging, fragile, cash on delivery and return on refusal — free, at the payer's expense or at the client's;
  - payment form (cash or bank transfer); settlement (monthly package prepaid, or per waybill); who pays (sender, recipient or the contracting client);
  - company details; "cross-linking" with the client's website.

## 3.7. Express and commercial cargo

**Customs categories of express cargo** [D07]:

1. documents with no commercial value;
2. up to €200 — no customs payments;
3. up to €1000 — simplified procedure;
4. over €1000 — standard procedure.

**Personal goods**: import allowance of 31 kg and €1000 once a month per person; above it, 30 % of the value but at least €4 per kg of the excess [D07].

**Express-cargo rules** [D27]:

- at most 190 kg actual weight and 140,000 ₽ value;
- the operator offers to split the cargo or splits it (for a fee);
- each part gets its own waybill;
- one application may not exceed 70,000 ₽ and 100 kg; small waybills are combined into a "consolidated express cargo";
- needed: a proof of value (or the market price), an invoice, a packing list with photos, an application, a scan of the recipient's passport, and vehicle details for the broker.

**Commercial transport schemes** [D05]:

- **consolidated cargo** — one declaration for goods of several owners, without transfer of ownership;
- **groupage** — each owner with their own declaration in one vehicle; needed for banks and foreign-trade contracts;
- **combined cargo for an agent** — one declaration, ownership passes to the agent under agency agreements.

Also [D05]:

- pickup in Moscow and Rostov-on-Don;
- accepting cargo from any carrier addressed to НП;
- paying for goods and for other carriers on the client's instruction (cash or bank transfer);
- buying goods in Russia under an agency or commission agreement.

The commercial trip process is in [05](05-processes.md#511-commercial-trip).

**The customs rules in this section are historical.** Per the director, after Russia recognised the DNR and LNR, the customs border between them and the rest of Russia was removed [R04]. Whether the commercial line still runs is a question in [08](08-open-questions.md).

## 3.8. What isn't accepted

**Per the public terms** [D25]:

- jewellery, precious metals and stones; antiques;
- narcotic and psychotropic substances; weapons and ammunition;
- asbestos, flammable, explosive, radioactive and other dangerous goods; cylinders with liquid or gas;
- car, motorbike and farm-machine batteries;
- pornography; animals and plants;
- perishable food and goods needing a special temperature; medicines;
- items with a strong smell, dirty items, or items that could damage other cargo;
- anything prohibited by Russian customs law.

**Donbass Post** additionally prohibits [D42]:

- money, securities and payment cards;
- passports;
- items that need special procedures.

**Equipment without a technical passport** is accepted only with a «накладной лист» on which the operator writes the name, material, purpose and real value [D34].

## 3.9. Weight and size limits

| Channel                              | Actual weight                                     | Volumetric weight | Size                                                              | Source   |
| ------------------------------------ | ------------------------------------------------- | ----------------- | ----------------------------------------------------------------- | -------- |
| НП international (across the border) | up to 30 kg per piece                             | up to 50 kg       | longest side up to 80 cm (more needs logistics approval)          | D25      |
| НП without a border crossing         | up to 70 kg per piece, up to 1500 kg per shipment | —                 | height up to 170 cm, length up to 300 cm                          | D25      |
| Express cargo (with splitting)       | up to 190 kg                                      | —                 | —                                                                 | D27      |
| PEK, KIT                             | up to 30 kg                                       | up to 50 kg       | longest side up to 1 m                                            | D36, D38 |
| CDEK                                 | up to 29 kg                                       | up to 50 kg       | longest side up to 1 m                                            | D37      |
| Delovye Linii                        | up to 30 kg                                       | up to 50 kg       | longest side up to 1 m if the other two are up to 20 cm           | D39      |
| Russian Post                         | 200 g to 20 kg                                    | —                 | 425 × 265 × 380 mm or up to 800 mm as the sum of three dimensions | D40      |
| Crimea Post                          | up to 20 kg                                       | —                 | 350 × 190 × 130 cm (as written in the document)                   | D41      |
| Donbass Post, office                 | up to 30 kg                                       | —                 | 425 × 265 × 380 mm or up to 800 mm as the sum                     | D42      |
| Donbass Post, courier                | up to 5 kg in Donetsk, up to 3 kg elsewhere       | —                 | —                                                                 | D42      |
