# 5. Processes, step by step

Each process is described as the documents describe it. "Artifacts" are the documents and files a process creates or changes. They are candidates for API entities and events.

## 5.1. The operator's working day

Sources: [D16].

1. The operator arrives 15 minutes before opening and reports to the office head.
2. Tidies the workplace, checks supplies.
3. Starts Skype and 1C (or the temporary database file «БАЗА.xls»), connects to the server.
4. If the office head is absent, messages the head of security on Skype: "The … office has opened. All is well."
5. At the end of the day:
   - saves the reports;
   - closes the programs;
   - messages on Skype: "… closed without incidents";
   - hands the premises over to the guard service.

## 5.2. Intake and booking a waybill

Sources: [D16], [D18], [D14], [D25].

1. Cargo is accepted **open**. Bags are preferred for personal belongings.
2. In front of the client the operator:
   - inspects for prohibited items;
   - writes the contents list;
   - weighs the cargo;
   - measures it and works out the volumetric weight.
3. Takes the sender's passport and makes a copy.
4. Fills in the waybill.

**Waybill fields** (combined from D16, D18, D14, D25):

| Group          | Fields                                                                                                                                                                              |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header         | waybill number (automatic on save in 1C), date, sending town and office, staff member                                                                                               |
| Sender         | full name, passport series and number, mobile phone; for delivery across Russia, postcode and address                                                                               |
| Recipient      | town, НП office (or address), full name, mobile phone; for DL/PEK, passport and tax number                                                                                          |
| Payment        | who pays: sender, recipient, split; "Клиент Донбасс" or "Клиент РФ" for another carrier; bank transfer yes/no; promo code                                                           |
| Shipment       | kind (letter, document, valuable document, parcel, valuable cargo), delivery type, category and description, units, pieces, actual and volumetric weight, packaging, declared value |
| Services       | cash on delivery (yes/no, amount, who pays), extra services, surcharges, "Additional information" (contents or note)                                                                |
| Other carriers | carrier, postcode, town, address or point number, price, packaging, who pays; the «Вся РФ» tab                                                                                      |
| Inspection     | which carrier it arrived from; inspected or not; in the client's presence or not; prohibited items; cargo variants with category, share of weight, price and proof of price         |
| Goods register | list of goods with quantities (the «Товары реестр» tab in 1C)                                                                                                                       |

Corporate clients' card numbers and codes pull in their details [D14].

Then:

5. For sending from the DNR/LNR to Russia, the operator fills in a passenger customs declaration if needed [D16]. In 1C it prints together with the waybill [D18].
6. Print the waybill in 3 copies plus the request-instruction:
   - copy 1, with the receipt-instruction, travels with the cargo;
   - copy 2 goes to the client;
   - copy 3 stays with the operator.

   The client checks and signs wherever it says "sender" [D16].

7. Payment, if the sender pays: delivery cost and surcharges. A receipt is issued per the cash rules [D21].
8. Labelling: a sticker with the destination town and waybill number goes on the cargo [D16].
9. The cargo is entered in the "dispatched cargo register"; the loading date and vehicle are left blank for now [D16].
10. **Once printed and signed, the waybill may not be changed** [D16].
11. In 1C the cargo counts as accepted only after pressing "OK" after printing: a green tick appears next to the waybill number [D18].

**Artifacts:** waybill, request-instruction / receipt-instruction, «Вся РФ», passenger declaration, receipt, sticker, a row in the dispatched register.

## 5.3. Dispatch from the office: loading

Sources: [D16], [D18], [D14].

1. The operator makes a manifest (багажная ведомость). Fields: sender's name, sender's town, recipient's town, waybill no., forwarding cost, transport cost, kind of cargo [D16].
2. In the Excel version [D14]:
   - header: destination, route, date, vehicle number, driver's name, unloading warehouse (money to «СВХ ФО», cargo to «СВХ МАК2»);
   - the manifest is saved into the «Багажка» folder and printed in 3 copies: 1 stays, 2 go with the driver.
3. The driver checks the manifest against the cargo and signs. The operator tells the driver about the contents of each shipment. Loading is done together.
4. The "dispatched cargo register" (in Excel, «Ведомость груза») gets the dispatch date and vehicle or manifest number. **The register is updated daily** [D14].
5. In 1C the equivalent is the «Маршрутный лист» (route sheet) document [D18]:
   - "Main data" tab: vehicle, driver, origin, destination;
   - the "Pick" button selects the waybills to load;
   - the "Loading" and "Dispatched" ticks;
   - printing the manifest.
6. Which vehicle and driver are coming can be seen in the server folders «ДНР СВХ – Макеевка – СВХ» and «ЛНР – ЛНР СВХ»: they hold the manifests for every town [D14].

## 5.4. Transit through a СВХ

Sources: [D16].
Every office has a "СВХ workplace" on the server for cargo that continues in transit.

1. Cargo is taken from the driver against the manifest.
2. Waybill numbers are entered into the "СВХ workplace" by hand.
3. The cargo is sorted by town.
4. A new manifest is made for dispatch.

In 1C, unloading at a transit terminal is the status «Частично выполнен этап перевозки» ("transport stage partly completed") [D18].

## 5.5. Receiving cargo at the destination office

Sources: [D16], [D14], [D18].

1. Cargo is checked against the driver's manifest.
2. **Every parcel is weighed** and the weight compared with the waybill.
3. The operator signs each line in the "received by operator" column.
4. Only waybill numbers are entered into the «Ведомость прибывших» (arrivals register). The «МАЙН_обновить выдачу» button fills in the rest.
5. **Every recipient is phoned.** The call date or the reason for not getting through is recorded. If the cargo isn't collected for long, the call is repeated with a new mark.
6. In 1C: open the route sheet by the number on the manifest, tick the unloaded cargo ("Unloading"), set "Completed".

## 5.6. Handing over cargo

Sources: [D16], [D14], [D25], [D18].

1. The recipient gives the waybill number and shows a document: passport, driving licence, military ID or foreign passport. A family member can collect with the recipient's passport (as on the waybill) and their own.
2. The details are checked against the waybill. If they don't match, hand-over is refused.
3. **Passport details and money first, cargo second** [D14]:
   - if the recipient pays: delivery and surcharges;
   - if cash on delivery: its amount, for which a reverse cash waybill to the sender is booked.
4. If the client wishes, the cargo is inspected in front of the operator.
5. The waybill's "Recipient's representative" field is filled in: date, passport, name. Signature.
6. The waybill is filed in "Handed-over waybills". The hand-over date goes into the register.
7. In 1C: "Enter based on" → «Акт передачи груза» (hand-over act). Status «Исполнен» (fulfilled) [D18].

## 5.7. Unusual situations

Sources: [D14].
| Situation | What to do |
| --- | --- |
| Cargo arrived in the wrong town | "ДАТА" in the hand-over date, "Переадресация" (redirection) in the note with where and when it was sent; send on with the next vehicle |
| Cargo uncollected for over a month | "Хранение" (storage) in the hand-over date, plus the date sent to the СВХ; write "хранение" on the waybill; send to the Makeevka-1 СВХ with the next vehicle |
| Recipient refused, including cash on delivery | "refusal to accept" form with the reason; "Возврат" (return) in the hand-over date, plus town, date, waybill no. |
| Return to sender | **only on the sender's written request** at the sending office. A "mirror" waybill is created with the note "return of waybill no. …, payment under both waybills"; both waybills are stapled and travel with the cargo. If the sender says "I don't need it", the cargo goes to storage |
| Handing over returned cargo | payment under both waybills; both go into the daily cash sheet, middle part |
| Sender changed their mind, cargo still at the office | "refusal to send" form; return the cargo and the payment; take back the client's copy; staple the form to all copies. **Don't delete it from the database**; write "refusal to send" in the register; remove the waybill from the daily cash sheet |
| Sender changed their mind, cargo already gone | call the manager |
| Cash on delivery already paid out | it is **forbidden** to take the money back and return the cargo; from here on, only with the sender and on their written request |
| Shortage found at the office | weigh and compare with the waybill; check against the contents list. If it matches, explain to the client. If not, a claim; the claim, contents list and waybill (plus the refusal form if the client won't take it) go to Makeevka |
| Damage found at the office | claim, contents list, photo, waybill. The cargo **is not handed over** until the case is settled. Documents go to Makeevka |
| Client says it's "too expensive" | the same: claim, the cargo stays with the company, documents to Makeevka |
| Claim after hand-over (at home) | accept it politely. Offices display a notice: inspect your cargo on the spot, otherwise claims aren't accepted |
| No phone for the recipient, or a wrong one | contact the sender; for cargo from Crimea, message the sending office on Skype; search social networks; pass to the call centre, which searches via Viber |
| Where is my parcel? | НП website → "Tracking" |

In 1C, cancelling a shipment is the «Отклонение груза» (cargo rejection) document with a reason. The administrator marks the waybill for deletion; the data is kept (soft delete) [D18].

## 5.8. Guaranteed purchase (IM and ALI)

Sources: [D29], [D30], [D14], [D22], [D24].
**Participants:** the client, the guaranteed-purchase manager (order manager), the DNR/LNR office operator, the Rostov operator for online-shop pickups, the courier.

1. **Request.** The client presses "Place an order" on the website (or books through an operator). Fields: name, phone, e-mail, town (office), product links, description (quantity, colour, size), price.
   - Earlier the request went into the «Заявки с сайта» file and an e-mail to the manager;
   - now it goes into `orders_dostavka-rus` (ИМ) and `orders_dostavka-ali` (АЛИ), plus a Telegram notification [R02].
2. **Promo code.** The request gets a promo code (ИМ — 6 digits, АЛИ — 4 digits), and a message goes to the client.
3. **Check and preliminary calculation:**
   - the data moves into the «Заказы из интернет-магазинов» database (ИМ; only purchase staff can edit it) or the AliExpress order register (АЛИ);
   - a folder named after the promo code (order number) is created;
   - the manager checks the goods via the links and calculates: goods + 3 % + delivery of the cash consignment to Rostov + estimated delivery of the goods to the DNR/LNR or Crimea;
   - takes screenshots (name, options, price) and saves them with a PDF of the order's print form.
4. **Confirmation.** A call (ИМ) or e-mail (АЛИ) using a template: "Your order in the online shop … for a total of … Is that correct?". The client agrees or refuses (the reason is recorded; for АЛИ the row is coloured red).
   - The client receives the promo code, the order details and the screenshots.
   - They're told where and by when to pay (АЛИ — 3 days).
5. **Payment at an office (DNR/LNR):**
   - the client gives the promo code; the operator opens the folder on the server;
   - if more than a day has passed since the request, check the price with the manager (ИМ);
   - prints the screenshots and the request; the client signs;
   - books a cash waybill in the «база ДС» to Rostov: recipient «НП ИМ», internal free transfer, the "Promo code" field holds the promo code (for АЛИ, the "special-tariff code", with the order number in the note), declared value = "total to the client";
   - the money and the request are sealed inside the waybill's third copy;
   - in the register of accepted parcels, the code is written instead of the weight [D29].
6. **Purchase:**
   - every morning before 8:30 the manager reviews the registers of accepted parcels and finds the cash waybills with promo codes;
   - for paid promo codes, places the orders in the online shops;
   - the company has accounts in every shop needed; they're registered to a private person, the orders are placed in the name of ООО «НАША ПОЧТА»;
   - for АЛИ: goods are added to the cart and bought once the cash consignments have reached the manager; the purchase is marked in the register;
   - the promo codes of purchased orders are e-mailed to the Rostov operator.
7. **Track.** When the shop assigns a tracking number, the manager enters it in the table (АЛИ — from the account).
8. **Arrival in Rostov.** The operator collects the order using the database, books a waybill to the client's office (АЛИ — in the «ВИП-база», payer = recipient) and e-mails the manager: date, promo code, delivery waybill no., delivery charge.
9. **Notification.** The manager phones the client: the goods have been collected, here is the exact delivery cost. The data goes into the database.
10. **Transport.** The courier may not throw away AliExpress packaging: if opened, it must be packed back [D22, D24].
11. **Hand-over** follows the standard procedure. **Closing the order** — the closing date in the register.

**Register columns** (from the sample [D30]): promo code, order date, name, e-mail, phone, town, order amount, 3 %, to pay, cash waybill no., cash waybill total, "transferred to …" (the amount passed to a partner; who the partner is — question in [08](08-open-questions.md)), tracking number, waybill from Rostov, waybill total, closing date.

**Statuses the API already knows** — from cell fill colour in the ALI and ИМ files [R02]: `ORDER_PLACED`, `SHIPPED_BY_STORE`, `PROCESSED_IN_ROSTOV`, `DELIVERED`, `CANCELLED`.

**Manual hand-offs of data** (our count):

1. website → request file;
2. → order database;
3. → promo-code folder;
4. → cash waybill;
5. → register of accepted parcels;
6. → e-mail to Rostov;
7. → e-mail to the manager with the waybill.

That's 7 manual hand-offs and 3 calls or e-mails to the client per order. The prime candidate for automation.

## 5.9. Money

Sources: [D23], [D21], [D31], [D32], [D14].
**Accepting a cash waybill** [D23]:

1. Book the waybill.
2. Take the money and the passport; count the money.
3. Enter the passport in the waybill.
4. **Take the money first, then give the waybill to sign.**
5. Pack it in front of the client: staples along the edges and tape on three sides.
6. Cash goes to the courier only when sealed.

**If a seal is broken:**

- open it in front of two people (operator and courier);
- if the amount matches: reseal and write "checked, name, date, signature";
- if short: report to the manager; a commission of three (operator, courier, cluster head) writes an inspection act, which starts an audit.

**Ledgers of valuable cargo** (money) [D21]:

- **accepted for sending:** date, waybill no., amount, currency, signatures of operator and sender; at dispatch — date, manifest no., driver's name and signature;
- **arrived for hand-over:** date, waybill no., amount, currency, signature; at hand-over — the client's signature and date; on redirection — "redirection", date, manifest no., driver.

**Transfer to Russia** [D32, D14, D31]:

1. The operator accepts the money at the tariff.
2. The cash waybill goes to Makeevka-1 (ЦК), to the person responsible.
3. They enter it in the «Денежная ведомость» (cash register).
4. If the recipient is in Crimea or Rostov and wants cash, the money travels by vehicle.
5. Otherwise: an entry in the netting register and a transfer from the company's card to the recipient's card via Sberbank Online.
6. Wallets: the wallet number goes in the request (Yandex — digits, WebMoney — "WMR" + digits, QIWI — phone number). The client signs the request. The waybill goes to the head office's money department.

**Transfer from Russia** [D32]:

1. The sender enters on the website: name and phone, the recipient's office, the recipient's name, the amount.
2. The data lands in the «Денежные переводы» file.
3. The sender gets the company's card details and transfers the money.
4. The person responsible receives an SMS about the payment.
5. They match the payment in online banking against the file.
6. Book a cash waybill and make a netting entry.
7. Send cash from the transfer cash box.

## 5.10. The daily cash routine

Sources: [D21], [D14].
**During the day:**

- the client gets a receipt if they pay themselves: on sending — with the waybill, on hand-over — with the receipt-instruction;
- several waybills can go on one receipt;
- if the other party pays, no receipt is issued.

**The daily cash sheet** — only paid waybills go in. The waybill number is typed; the rest fills in.

Per [D21] (2020) it has three parts:

- top — accepted for sending;
- middle — handed over after crossing a regional border (Russia–DNR, LNR–DNR…);
- bottom — handed over without crossing (DNR–DNR, LNR–LNR, Russia–Russia).

[D14] divides it differently:

- top — payment for sent cargo;
- middle — for handed-over cargo;
- bottom — non-cash waybills paid by the recipient.

**The statement of work done (ВВР)** sits next to the cash sheet. It fills in automatically from the waybill number; only the receipt number is typed. The service withdrawal and КУРО are calculated from it.

**Start of day:** a "service deposit" receipt for yesterday's balance.

**End of day:**

- receipts "service withdrawal of settlements" and "service withdrawal of contributions";
- a line in the КУРО;
- a line in the income ledger (if there were payments).

**The КУРО — 8 columns:**

1. date;
2. receipt-book number;
3. first receipt;
4. last receipt;
5. service contribution (forwarding + other carriers + transit on accepted + all amounts for handed-over cross-border cargo + transit on handed-over non-cross-border);
6. service withdrawal (5 + 7);
7. settlements (terminal service on accepted and on handed-over non-cross-border cargo);
8. paid out on returns.

**The income ledger** — gross income (= КУРО column 7), non-cash income, refunds, difference.

**Float left in the till** — no more than 300 ₽.

**Refunds on refusal to send** — recorded in the income ledger (columns 3 and 4), in the КУРО (column 6 reduced by the terminal service) and in the ВВР refunds table.

**Handing in the takings:** the daily sheet is printed and signed. A waybill for the amount handed in is booked in the «база ДС» (sender — the office, recipient — «НП ЦК») and sent on the manifest to «СВХ ФО», to the accountant in Makeevka [D14, D16]. The cash file is saved in the office's folder on the server.

## 5.11. Commercial trip

Sources: [D08], [D09].

1. **Intake in Russia:**
   - the goods and an НП waybill with the list of documents;
   - explain the terms;
   - rough calculation including customs clearance and duty (determine the commodity code);
   - the client signs the waybill form and the "Russian contract of delivery and disposal of cargo";
   - make an invoice; documents to the Russian broker.
2. **DNR:** a staff member prints the same form and has the recipient sign it. The form is kept by the commercial department.
3. **Declaration released:** CMR, declaration and the Russian broker's invoice go to the DNR broker and to the staff member in the DNR.
4. **On the road:** the driver gets the carrier's and forwarder's document pack (vehicle declaration, request, certificates, driver's contract), money for the broker's invoice and trip expenses.
5. **Cargo in transit:**
   - the DNR broker reports the balance on the customs account and the amount to pay (duty + a mandatory €20 fee at the exchange rate);
   - accounting pays;
   - the payment order number goes to the broker;
   - a notification letter with photos, description and commodity code;
   - a transport-cost certificate;
   - a preliminary trip report (profit).
6. **Cargo arrived:**
   - the DNR broker gets originals and copies (declaration, CMR, carriage list, the €5 DNR customs receipt, receipts, pro forma invoice, notification letter, certificate);
   - the broker's invoice, the trip report;
   - waybills and the report go to the ЦК (Makeevka).
7. **The ЦК** checks the waybills and prepares acts of work done, invoices, expense-reimbursement acts and the "DNR contract of delivery and disposal of cargo". The trip report is agreed with the director after the broker's clearance [D09].
8. **Each client** gets copies (pro forma, CMR, Russian and DNR declarations) plus the ЦК documents in 2 copies and the НП waybill with the total for all services, all certified.
9. **Hand-over** at the office or delivery to the client. "Go for the next batch."

## 5.12. The courier's cross-border trip

Sources: [D22], [D24].
**Courier requirements:** category B licence, at least a year of driving, own car. Reports to the head of logistics.

**Taking and handing over at a СВХ:**

- only against a manifest signed by both sides;
- waybill numbers are checked; handwritten markings are checked.

**The register of carried goods:**

- the Rostov operator gives it to the courier;
- the passenger declaration is filled in from it: "Items for personal use per register no. … These items are not for commercial activity", with quantity and weight.

**The courier may:**

- travel without a paper manifest — it is printed at the unloading СВХ;
- rearrange the cargo on the way — but must restore everything before handing it over.

**Forbidden:**

- throwing away packaging (especially AliExpress);
- opening sealed bags of new clothes and shoes with a numbered sticker ("ГО" programme, the Sadovod and Temernik markets) or tearing off their stickers.

## 5.13. Claims

Sources: [D33], [D14].
**Who files:** only the sender or the recipient. Third parties' claims aren't considered.

**The form:**

1. **Reason:** damage, loss, shortage inside, wrong item, delay, other.
2. **Waybill numbers.**
3. **What to compensate:**
   - the shipment's value;
   - paid transport, storage, redirection, rerouting or return;
   - cancel the charges;
   - return at the company's expense;
   - other.
4. **The problem and the contents list.**
5. **How to compensate:**
   - with services (a discount on the next shipment);
   - in cash;
   - other.
6. **Attachments:** copy of the waybill, receipt, etc.
7. Client's signature (stamp for companies). The staff member adds date, time, position, name and signature.

The documents go to Makeevka.

Website complaints went into `orders_hotline` (2019–2020) [R02, R03].

## 5.14. Call centre

Sources: [D04], [D17].
**Channels:** inbound calls, outbound calls (calling the client base, cold calls), an online consultant on the website.

**Topics:**

- services, transit times, tariffs;
- taking an order;
- promotions;
- cargo movement;
- package "km/kg" balances.

**The planned CRM** (concept [D04]; unknown whether it was built):

- **client card:** type and category, status (actual, potential, regular), package or service, contract and fulfilment dates, promo code;
- **inbound log:** reason and source — website, a «Донбасс-Тур» dispatcher's recommendation, advertising, client recommendations;
- **outbound log:** a "call script" approved by the call-centre head;
- a staff calendar, daily statistics;
- SMS and e-mail templates by order status.

**Phone standard** [D17]:

- answer by the 3rd ring;
- greeting by time of day + company name + own name;
- hold for no more than 2 minutes;
- whoever called hangs up first.
