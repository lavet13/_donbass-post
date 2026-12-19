# 8. Contradictions and open questions

## 8.1. Where the documents disagree

| #   | Topic                            | Version 1                                                                           | Version 2                                                                                                                                       | What to do                                                      |
| --- | -------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| C1  | Free storage at the office       | a month, then the storage room [D26]                                                | 5 working days, a charge from day 6; "unclaimed" after 30 days [D25]                                                                            | ask which applies; in the API, a tariff parameter with a period |
| C2  | Declared value without receipts  | up to 5000 ₽ [D26]                                                                  | up to 10,000 ₽ [D14]                                                                                                                            | ask                                                             |
| C3  | Fee on declared value            | 0.5 % [D26]                                                                         | 0.05 %, at least 20 ₽ [D45]                                                                                                                     | probably a typo in D45; ask                                     |
| C4  | Pickup / delivery at the door    | +100 % of the base tariff [D14]                                                     | a fixed surcharge by town and zone [D45]                                                                                                        | maybe different years; ask                                      |
| C5  | What counts as a "document"      | up to 1 kg [D14]                                                                    | up to 0.5 kg and 35 × 25 × 2 cm [D25]; for ПД up to 100 g [D42]                                                                                 | take it from the current tariff                                 |
| C6  | Limit for cross-border shipments | 30 kg actual / 50 kg volumetric, side up to 80 cm [D25]                             | express cargo up to 190 kg and 140,000 ₽ with splitting [D27]                                                                                   | these are different products (parcel vs express cargo); check   |
| C7  | Office codes                     | 23 — Rostov-Mashinostroitelny; 26 — Donetsk-4; 37 — Energia-2; 19 — Luhansk-1 [D44] | 23 — Debaltsevo; 23/… — LNR mobile; 26 — Donetsk-3; 37 — «Отделение Донбасс»; 19 — Luhansk-3 [D44, D45]                                         | store codes with a validity period                              |
| C8  | Company name in the history      | «ООО Новая Почта» (September 2016) [R01]                                            | every document says ООО «НАША ПОЧТА»                                                                                                            | most likely a slip; ask                                         |
| C9  | АЛИ promo code                   | 4 digits [D14]                                                                      | the АЛИ sample register shows 600001, 6 digits; the "Promo code" field holds the "special-tariff code", the order number goes in the note [D30] | ask how codes are issued now; check `promo_orders`              |
| C10 | Parts of the daily cash sheet    | accepted / handed over with a border crossing / without [D21, 2020]                 | sent / handed over / non-cash [D14]                                                                                                             | D21 is newer; check against the cash file                       |
| C11 | Donbass Post tariffs             | present [D42]                                                                       | the section is gone from the 01.08.2022 version [D43]                                                                                           | ask whether ПД is still a partner                               |
| C12 | Transit time                     | express 1–3 days [D01]                                                              | 4–10 days depending on route [D45]                                                                                                              | early marketing vs a later table; trust D45                     |
| C13 | Saint Petersburg                 | the delivery schemes list it as ООО «НАША ПОЧТА» territory [D10–D13]                | per the director, the line was never opened because of COVID [R04]                                                                              | trust the director; the schemes show a plan, not a fact         |

## 8.2. What to check ourselves, on the data

1. **Waybill number structure.** Waybills have 8 digits. The sample register shows 30800001 and 20620001 [D30]; there is a "base numbers" list 1–100 [D44]. Check whether the leading digits encode the base or office:

   ```sql
   SELECT substr(waybill_number, 1, 3) AS prefix, count(*)
   FROM rostov_shipments GROUP BY 1 ORDER BY 2 DESC LIMIT 30;
   ```

2. **The legacy MySQL tariff tables** (`dostbezgr`, `ds`, `ekspgr`, `termgr`, `TZ`, `categoriya`, `podcategoriyaEksp`, `City`) — export them and compare `dostbezgr` with the DNR/LNR tariff matrix in [04](04-pricing.md). They hold no personal data.
3. **Where the website calculator computes today**, with workplace-post.ru switched off.
4. **Promo codes:** ranges in `promo_orders` by source — length and min/max. Do ИМ and АЛИ overlap?
5. **The VBA workbook:** once accessible, compare the ТЛП, ВИП, ДС and ДО "bases", the «МАЙН_обновить выдачу» button, «Вся РФ» and the cash sheet with [05](05-processes.md) and [06](06-information-system.md).

## 8.3. Questions for the director

The Russian version in `ru/08-open-questions.md` is the one to send; the translation is here for reference.

**A. What applies now**

1. Which of the instructions and procedures you sent are in force now, and which are outdated? Just marking the numbers is enough.
2. Is 1C:Enterprise used now? If not, roughly when did you stop, and what replaced it?
3. Are the «база ТЛП», «ВИП-база», «база ДС (Деньги)», «база ДО» and "3rd base" sheets of the shared Excel workbook with macros, or separate files or programs? Could we get access to the workbook (a copy without personal data, or read-only with it)?
4. Which offices and mobile points operate now? A list with codes, as in the office directory. Where are the sorting hubs now?
5. Which carriers do you work with now: Donbass Post, Crimea Post, CDEK, PEK, KIT, Delovye Linii, Russian Post, Energia? Do the markups (10 %; Russian Post 23–60 %; Crimea Post 30 %) and rounding to 50 ₽ still apply?
6. Is the commercial line still running? (Per the director, the customs border was removed [R04].)

**B. Prices**

7. Where can we get the tariffs in force now (a file or table)? Is the DNR/LNR tariff from the coverage tables still valid? When were tariffs last changed?
8. Is the fee on declared value 0.05 % or 0.5 %? Is the declared value without receipts capped at 5,000 or 10,000 ₽?
9. Is free storage 5 working days or a month? What does storage cost after that?
10. Is pickup and door delivery priced by the tariff-zone table or as +100 % of the tariff?
11. How many shipments a month are needed for ВИП-1, ВИП-2, ВИП-3? Are corporate packages and subscriber contracts sold now?

**C. Numbers and codes**

12. How is the 8-digit waybill number built? What do the leading digits mean? When does numbering restart?
13. What do the "%" bases mean (Moscow %, Rostov-1 %, Rostov-2 %, Rostov-3 %), and «ТК_Партнеры», «Онлайн КРЫМ»?
14. How are promo codes issued (ИМ 6 digits, АЛИ 4)? Is there one shared counter? What is the "special-tariff code"?
15. The purchase register has a "Transferred to …" column naming a partner. What role does that partner play in the purchases?
16. What do "ДО" and "ГО" stand for («база ДО», call-back ДО/ГО, "the ГО programme")?

**D. Organisation**

17. The text about September 2016 says «ООО Новая Почта». Was ООО «Наша Почта» meant? When were ООО «Почта по-новому» and ООО «Доставка по-новому» set up?
18. Which offices are your own and which are agents (the directory lists "Yasinovataya-agent")?
19. Who currently does the roles of guaranteed-purchase manager, person responsible for money transfers, СВХ operator and call centre? How many people in each?
20. How are «Наша Почта» and «Донбасс-Тур» linked today: shared drivers, trips, call centre?

**E. Document samples** (blank forms, or with personal data blacked out)

21. Blank waybill, request-instruction, «Вся РФ», manifest, arrivals register, daily cash sheet, claim, refusal-to-send and refusal-to-accept forms.
