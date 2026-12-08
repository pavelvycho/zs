# Procvičování pro ZŠ

Interaktivní cvičení pro žáky základní školy. Běží přímo v prohlížeči na počítači, tabletu i mobilu, nic se neinstaluje.

**Web:** https://pavelvycho.github.io/zs/

## Cvičení

| Předmět | Cvičení | Ročník | Adresa |
|---|---|---|---|
| Český jazyk | Význam slov | 2. třída | [cestina/vyznam-slov](https://pavelvycho.github.io/zs/cestina/vyznam-slov/) |
| Český jazyk | Slovo, slabika, hláska | 2. třída | [cestina/slovo-slabika-hlaska](https://pavelvycho.github.io/zs/cestina/slovo-slabika-hlaska/) |

## Jak testy fungují

- Slova se přetahují myší nebo prstem. Jde to i klepnutím: nejdřív na slovo, potom na místo, kam patří.
- **Zkontrolovat** označí správné a špatné odpovědi a ukáže body (z 50) a orientační známku.
- **🎲 Nový test** vylosuje z databáze slov nový test.
- **↺ Smazat odpovědi** vymaže odpovědi, test zůstane stejný.
- Každý test má své číslo, které je i v adrese (např. `…/vyznam-slov/#t4821`). Celá třída tak může dostat stejný test.

### Přidání slov do databáze – Význam slov

Slova jsou v souboru `cestina/vyznam-slov/index.html` v bloku **DATABÁZE SLOV**:

| Proměnná | Obsah |
|---|---|
| `SYN` | slova souznačná – `["slovo", "souznačné slovo"]` |
| `ANT` | slova protikladná, rozdělená podle slovního druhu (`adj`, `verb`, `noun`, `adv`) |
| `MNOHO` | slova mnohoznačná – slovo do mezery, základní tvar a dvě věty |
| `CATS` | skupiny pro nadřazená, podřazená a souřadná slova |
| `LICH`, `HANL` | slova lichotivá a hanlivá |
| `TROJ` | tabulka slovo – lichotivé – hanlivé + rušivé slovo do nabídky |

### Přidání slov do databáze – Slovo, slabika, hláska

Slova jsou v souboru `cestina/slovo-slabika-hlaska/index.html` v bloku **DATABÁZE SLOV**:

| Proměnná | Obsah |
|---|---|
| `VETY` | věty pro počítání slov (počet slov se spočítá sám) |
| `DELENI` | slova rozdělená pomlčkou na slabiky – běžná, s dvojhláskou, se slabikotvorným r/l |
| `POCET_SLABIK` | `["slovo", počet slabik]` |
| `SKLADANI` | slova ke skládání ze slabik (slabiky se ve slově nesmí opakovat) |
| `HLASKY` | `["slovo", počet hlásek]` – bez ě, x a dvojhlásek, aby byl počet jednoznačný |
| `SAMO` | slova pro hledání samohlásek |
| `DOPLN` | `["slovo s _", krátká, dlouhá, správná]` |

## Struktura

```
index.html                 přehled všech cvičení
cestina/vyznam-slov/       test Význam slov
cestina/slovo-slabika-hlaska/  test Slovo, slabika, hláska
```

Nové cvičení: vytvořit složku `předmět/název/` s vlastním `index.html` a přidat odkaz na kartu v hlavním `index.html`.
