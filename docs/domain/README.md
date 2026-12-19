# Domain knowledge: how the delivery service works

These notes describe the business that donbass-post is migrating: the companies, their network, services, prices, everyday procedures and the information systems they used. They are the reference for moving the legacy functions to the REST API one at a time (see [`ROADMAP.md`](../../ROADMAP.md)).

Two language versions with the same structure and the same facts:

| #   | Topic                               | Русский                                                    | English                                                    |
| --- | ----------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| 0   | Sources and how to read the notes   | [ru/00-sources.md](ru/00-sources.md)                       | [en/00-sources.md](en/00-sources.md)                       |
| 1   | Company, history, strategy          | [ru/01-company.md](ru/01-company.md)                       | [en/01-company.md](en/01-company.md)                       |
| 2   | Network: offices, routes, times     | [ru/02-network.md](ru/02-network.md)                       | [en/02-network.md](en/02-network.md)                       |
| 3   | Services                            | [ru/03-services.md](ru/03-services.md)                     | [en/03-services.md](en/03-services.md)                     |
| 4   | Pricing rules and tariffs           | [ru/04-pricing.md](ru/04-pricing.md)                       | [en/04-pricing.md](en/04-pricing.md)                       |
| 5   | Processes, step by step             | [ru/05-processes.md](ru/05-processes.md)                   | [en/05-processes.md](en/05-processes.md)                   |
| 6   | Information systems, then and now   | [ru/06-information-system.md](ru/06-information-system.md) | [en/06-information-system.md](en/06-information-system.md) |
| 7   | Migration map, function by function | [ru/07-migration-map.md](ru/07-migration-map.md)           | [en/07-migration-map.md](en/07-migration-map.md)           |
| 8   | Contradictions and open questions   | [ru/08-open-questions.md](ru/08-open-questions.md)         | [en/08-open-questions.md](en/08-open-questions.md)         |

**Rules these notes follow:**

- Every fact points to its source document (`[D14]`, `[D45]`…); the list is in `00-sources.md`. A sentence without a source is our own analysis and is marked as such.
- The internal documents were written in different years (2015–2022). They describe how things were done at the time they were written; whether a rule still applies is an open question unless a later source confirms it.
- No personal data: no names of staff, entrepreneurs or clients, no phone numbers, street addresses, passport data or tax numbers. Offices are named by city and code only.
- Where two documents disagree, both values are given and the conflict is listed in `08-open-questions.md`. Nothing was "fixed" by guessing.
