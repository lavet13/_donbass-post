# 2. Network: offices, sorting hubs, routes, transit times

## 2.1. How cargo moves (overview)

Sources: [D10–D13], [D02], [D22].

```text
           Russia                               border               DNR / LNR
 sender → any Russian carrier ─┐
 (CDEK, PEK, KIT, DL,          │
  Russian Post, AliExpress)    ├→ sorting hub ────courier trip────→ sorting hub ─→ offices and
 НП offices in Moscow,         │   Rostov-on-Don      (forwarder)     Makeevka (DNR)    mobile points → recipient
 Saint Petersburg ─────────────┘                                      Luhansk (LNR)     (or Donbass Post)
 НП offices in Crimea ─────────────────────────────────────────────→
```

**The other way (DNR/LNR → Russia):**

1. A DNR/LNR office accepts the cargo.
2. The cargo goes to the Makeevka or Luhansk СВХ.
3. A courier trip takes it across the border to Rostov-on-Don.
4. From there it is handed over at an НП office in Rostov, Moscow or Crimea, or passed to the chosen carrier for delivery across Russia [D12, D13].

**A courier trip** [D22]:

1. Take cargo at the СВХ in Makeevka or Luhansk.
2. Leave; customs towards Russia.
3. Unload at the Rostov-on-Don СВХ.
4. Take cargo for the return.
5. Customs towards the DNR/LNR.
6. Unload at the DNR/LNR СВХ.

With nothing to take to Russia, the courier drives to Rostov empty. The head of logistics approves the route.

**Inside Rostov-on-Don** [D24]:

- the courier first collects cargo at the Temernik office;
- then drives to the main office;
- there takes the cargo going to the DNR/LNR.

**Last mile in the DNR through Donbass Post** [D42, D43]:

1. For cargo that must go through ПД, the operator enters it in the arrivals register. The "hand-over date" is the date it goes to «Отделение Донбасс».
2. The cargo goes onto a manifest addressed to «Отделение Донбасс».
3. The driver hands it to ПД.

## 2.2. Offices per the coverage tables

Sources: [D45].
The document is undated; by its content, around 2021 (our inference).

Office statuses:

- **"stationary"**: a permanent office;
- **"mobile"**: an intake and hand-over point that works "on the client's request", usually at a bus station, market or shop.

Mobile points have a compound **group/number** code: 12/… — DNR-North, 23/… — LNR, 28/… — Crimea.

| Region | Stationary (code)                                                                                                                                       | Mobile points (count, codes)                                                                                                                                                                                                                                                             |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DNR    | Donetsk-1 (1), Donetsk-2 (2), Makeevka-1 (3), Gorlovka (8), Enakievo (11), Makeevka-2 (13), Shakhtyorsk (14), Yasinovataya (20), Donetsk-3 (26) — **9** | **21**, codes 12/1–12/21: Uglegorsk, Debaltsevo, Zhdanovka, Kirovskoe, Khartsyzsk, Zugres, Torez, Snezhnoe, Starobeshevo, Kuteinikovo, Ilovaisk, Shevchenko, Nizhnyaya Krynka, Elenovka, Bulavinskoe, Olkhovatka, Ilyinka, Aleksandrovskoe, Savelyevka, Panteleimonovka, Krasny Partizan |
| LNR    | Alchevsk (09), Luhansk-1 (19), Luhansk-2 (21), Yubileinoe (23/1, marked "stationary" but works "on request"), Stakhanov (29) — **5**                    | **12**, codes 23/2–23/13: Lutugino, Bryanka, Perevalsk, Pervomaisk, Kirovsk, Krasny Luch, Antratsit, Rovenki, Sverdlovsk, Molodogvardeysk, Krasnodon, Vakhrushevo                                                                                                                        |
| Russia | Moscow (15), Rostov-on-Don-1 (06), Rostov-on-Don-2 (25) — **3**                                                                                         | —                                                                                                                                                                                                                                                                                        |
| Crimea | Simferopol (04), Sevastopol-1 (05), Evpatoria (22), Yalta (30) — **4**; the "contract service" sheet adds Alushta (34)                                  | **13** points in 12 towns, codes 28/1–28/13: Partenit, Gurzuf, Alupka, Foros, Belogorsk, Bakhchisaray, Sevastopol, Vilino, Saki, Orlovka, Lyubimovka, Alushta (2 points)                                                                                                                 |

The tables hold 67 rows in total: 21 stationary offices and 46 mobile points. Row numbering overlaps between two sheets, so the last row number (54) isn't the count.

The website had a form to call out a mobile office: tables `mobile_office`, `mobile_office_krym`, `mobile_office_lnr`, 2021–2025 [R02, R03].

## 2.3. Office directory and "base numbers"

Sources: [D44].
The directory dates from 2022 or later: it includes Mariupol (our inference).

Each office has a **code**. The «Номера баз» list maps numbers 1–100 to offices and service "bases":

| No. | What                         | No.            | What                           |
| --- | ---------------------------- | -------------- | ------------------------------ |
| 1   | Donetsk-1                    | 22             | Evpatoria                      |
| 2   | Donetsk-2                    | 23             | Rostov-Mashinostroitelny       |
| 3   | Makeevka-1 (head office, ЦК) | 24             | Krasny Luch                    |
| 4   | Simferopol                   | 25             | Rostov-Temernik                |
| 5   | Sevastopol-1                 | 26             | Donetsk-4                      |
| 6   | Rostov                       | 29             | Stakhanov                      |
| 8   | Gorlovka                     | 30             | Yalta                          |
| 9   | Alchevsk                     | 33             | Energia-1                      |
| 11  | Enakievo                     | 34             | Online CRIMEA                  |
| 12  | Snezhnoe                     | 35             | Mariupol-1                     |
| 13  | Makeevka-2 (СВХ)             | 36             | Mariupol-2                     |
| 14  | Shakhtyorsk                  | 37             | Energia-2                      |
| 15  | Moscow                       | 38             | ТК_Партнеры (partner carriers) |
| 16  | Moscow %                     | 39             | Rostov-1 %                     |
| 18  | Cash delivery from Sberbank  | 40             | Rostov-2 %                     |
| 19  | Luhansk-1                    | 41             | Rostov-3 %                     |
| 20  | Yasinovataya                 | 42             | Melitopol                      |
| 21  | Luhansk-2                    | 43             | Berdyansk                      |
|     |                              | 60, 61, 65, 66 | Rostov                         |

The same directory, on its "by republic" sheet, has service codes:

- 07 — DNR commercial department;
- 16 — "Rostov-3 commercial";
- 18 — cash delivery from Sberbank;
- 32 — "ИМ Donbass call centre";
- 37 — «Отделение Донбасс» (hand-over to Donbass Post);
- 23 — Debaltsevo;
- 34 — Alushta;
- 19 — Luhansk-3;
- no code — «Аист-почта» (UKR).

**Important for the migration:**

- **Codes were reused.** Number 23 is Rostov-Mashinostroitelny on one sheet and Debaltsevo on another, while 23/… in the coverage tables are LNR mobile points. 26 is Donetsk-4 [D44] or Donetsk-3 [D45]. 37 is Energia-2 or «Отделение Донбасс». 19 is Luhansk-1 or Luhansk-3. **An office code can't be a permanent key without a validity period.**
- **Rostov-on-Don** has several numbers (06, 60, 61, 65, 66) and separate "%" bases. What "%" means is unknown (question in [08](08-open-questions.md)).
- **Energia-1/2 and ТК_Партнеры** are "bases" for third-party carriers, not offices.
- The base number is probably part of the waybill number (our inference). Check against real waybill numbers; see [08](08-open-questions.md).

The Makeevka office (Makeevka-1) is the head office and ЦК: daily cash sheets and cash waybills are sent there [D14, D16, D32]. Makeevka-2 is the СВХ: cargo for Russia via third-party carriers goes there [D36–D40].

## 2.4. Frequency and transit times

Sources: [D45].
**Within and between regions:**

| From \ To       | Own region                                                                    | DNR       | LNR       | Rostov-on-Don | Moscow    | Crimea    |
| --------------- | ----------------------------------------------------------------------------- | --------- | --------- | ------------- | --------- | --------- |
| DNR, stationary | 6×/week (Shakhtyorsk 2×/week + on request, Yasinovataya 3×/week + on request) | —         | 2×/week   | 4–7 days      | 7–10 days | 5–7 days  |
| DNR, mobile     | on request                                                                    | —         | 2×/week   | 4–7 days      | 7–10 days | 5–7 days  |
| LNR             | Luhansk 6×/week; Alchevsk, Stakhanov 2×/week; mobile on request               | 2×/week   | —         | 5–8 days      | 8–10 days | 7–10 days |
| Moscow          | —                                                                             | 7–10 days | 8–10 days | —             | —         | 7 days\*  |
| Rostov-on-Don   | —                                                                             | 4–7 days  | 5–8 days  | —             | 3 days\*  | 5 days\*  |
| Crimea          | 2×/week (Yalta 1×/week, Alushta 1×/week); mobile on request                   | 5–7 days  | 7–10 days | 3–5 days\*    | 7 days\*  | —         |

\* "additional information about the cargo is required" [D45].

For comparison, an early presentation promised express delivery in 1–3 days [D01].

**For VIP clients** [D28], counted from arrival at the office:

- sizes M and S — up to 3 days;
- sizes L–XXXL — up to 5 days.

## 2.5. Door-to-door tariff zones

Sources: [D45].
Used for pickup and delivery at an address. Prices are in [04](04-pricing.md).

| Region     | Zone | Towns / districts                                                                                      | Serving office |
| ---------- | ---- | ------------------------------------------------------------------------------------------------------ | -------------- |
| DNR-Centre | 1    | Makeevka: Tsentralno-Gorodskoy, Gornyatsky, Kirovsky, Chervonogvardeysky                               | Makeevka-1     |
| DNR-Centre | 2    | Makeevka: Daki, Khanzhenkovo, Magistralny, Pervomaisky, Sovetsky                                       | Makeevka-1     |
| DNR-Centre | 3    | Yasinovataya, Yasinovka                                                                                | Makeevka-1     |
| DNR-Centre | 4    | Donetsk: Voroshilovsky, Kievsky, Kalininsky, Kuibyshevsky                                              | Makeevka-2     |
| DNR-Centre | 5    | Donetsk: Budyonnovsky, Proletarsky, Kirovsky, Petrovsky                                                | Makeevka-2     |
| DNR-Centre | 6    | Mospino                                                                                                | Makeevka-2     |
| DNR-North  | 7    | Gorlovka: Tsentralno-Gorodskoy, 88th quarter, 5th quarter, Stroitel, Novogorlovka                      | Gorlovka       |
| DNR-North  | 8    | Gorlovka: Nikitovka, Kalinovka, Poklonsky                                                              | Gorlovka       |
| DNR-North  | 9    | Panteleimonovka, Krasny Partizan                                                                       | Gorlovka       |
| DNR-North  | 10   | Enakievo                                                                                               | Enakievo       |
| DNR-North  | 11   | Kirovskoe, Zhdanovka, Shevchenko                                                                       | Enakievo       |
| DNR-North  | 12   | Uglegorsk district: Uglegorsk, Elenovka, Bulavinskoe, Olkhovatka, Ilyinka, Aleksandrovskoe, Savelyevka | Enakievo       |
| DNR-North  | 13   | Nizhnyaya Krynka                                                                                       | Enakievo       |
| DNR-North  | 14   | Debaltsevo                                                                                             | Enakievo       |
| DNR-North  | 15   | Shakhtyorsk: Tsentralno-Gorodskoy                                                                      | Shakhtyorsk    |
| DNR-North  | 16   | Shakhtyorsk: Dorofeenko, Zarechnoe, Viktoria, Molodetskoe                                              | Shakhtyorsk    |
| DNR-North  | 17   | Snezhnoe                                                                                               | Shakhtyorsk    |
| DNR-North  | 18   | Torez                                                                                                  | Shakhtyorsk    |
| DNR-North  | 19   | Zugres                                                                                                 | Shakhtyorsk    |
| DNR-North  | 20   | Khartsyzsk                                                                                             | Shakhtyorsk    |
| DNR-North  | 21   | Ilovaisk                                                                                               | Shakhtyorsk    |
| DNR-North  | 22   | Kuteinikovo                                                                                            | Shakhtyorsk    |
| DNR-North  | 23   | Starobeshevo                                                                                           | Shakhtyorsk    |
| Crimea     | 24   | Simferopol                                                                                             | Simferopol     |
| Crimea     | 25   | Sevastopol: Balaklavsky, Gagarinsky, Leninsky                                                          | Sevastopol     |
| Crimea     | 26   | Sevastopol: Nakhimovsky, Kacha, Fruktovoe, Orlovka                                                     | Sevastopol     |
| Crimea     | 27   | Yalta                                                                                                  | Yalta          |
| LNR        | 28   | Luhansk, Yubileinoe, Lutugino                                                                          | Luhansk-3      |
| LNR        | 29   | Alchevsk                                                                                               | Luhansk-3      |
| LNR        | 30   | Stakhanov, Bryanka                                                                                     | Luhansk-3      |
| LNR        | 31   | Kirovsk, Pervomaisk                                                                                    | Luhansk-3      |
| LNR        | 32   | Krasnodon, Molodogvardeysk                                                                             | Luhansk-3      |
| LNR        | 33   | Sverdlovsk                                                                                             | Luhansk-3      |
| LNR        | 34   | Rovenki                                                                                                | Luhansk-3      |
| LNR        | 35   | Antratsit                                                                                              | Luhansk-3      |
| LNR        | 36   | Krasny Luch, Vakhrushevo                                                                               | Luhansk-3      |

The tariff regions DNR-Centre, DNR-North and LNR are the same as in the DNR/LNR tariff matrix [D45].

## 2.6. Partner carriers and where they connect

| Partner                                               | Direction                | Where it connects                                                                 | Source        |
| ----------------------------------------------------- | ------------------------ | --------------------------------------------------------------------------------- | ------------- |
| Russian Post                                          | Russia ↔ Rostov          | intake at the company's Rostov postcode; dispatch from Rostov across Russia       | D40, D14      |
| CDEK                                                  | Russia ↔ Rostov          | CDEK point in Rostov; parcels over 10 kg delivered to the НП office address       | D37           |
| PEK                                                   | Russia ↔ Rostov          | PEK terminal in Rostov; PEK door delivery within 300 km of the recipient's branch | D36           |
| KIT                                                   | Russia and EAEU ↔ Rostov | KIT office no. 2 in Rostov                                                        | D38           |
| Delovye Linii                                         | Russia ↔ Rostov          | DL terminal in Rostov                                                             | D39           |
| Energia, ZhelDor, DPD, Baikal-Service, GTD and others | Russia ↔ Rostov          | listed in the schemes and on the website; no separate instructions                | D06, D10–D13  |
| Crimea Post                                           | Crimea ↔ Simferopol      | parcels addressed to the НП office in Simferopol                                  | D41           |
| Donbass Post (state)                                  | last mile in the DNR     | «Отделение Донбасс» (code 37)                                                     | D42, D43, D44 |
| Luhansk Post                                          | last mile in the LNR     | mentioned as an option for address delivery and fulfilment                        | D05, D06      |
| «Аист-почта», «Ин-Тайм»                               | Ukraine                  | mentions only                                                                     | D35, D44      |
