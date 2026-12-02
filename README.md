# Procvičování pro ZŠ

Interaktivní cvičení pro žáky základní školy. Běží přímo v prohlížeči na počítači, tabletu i mobilu, nic se neinstaluje.

**Web:** https://pavelvycho.github.io/zs/

## Cvičení

| Předmět | Cvičení | Ročník | Adresa |
|---|---|---|---|
| Český jazyk | Význam slov | 2. třída | [cestina/vyznam-slov](https://pavelvycho.github.io/zs/cestina/vyznam-slov/) |

## Význam slov – jak to funguje

- Slova se přetahují myší nebo prstem. Jde to i klepnutím: nejdřív na slovo, potom na místo, kam patří.
- **Zkontrolovat** označí správné a špatné odpovědi a ukáže body (z 50) a orientační známku.
- **🎲 Nový test** vylosuje z databáze slov nový test.
- **↺ Smazat odpovědi** vymaže odpovědi, test zůstane stejný.
- Každý test má své číslo, které je i v adrese (např. `…/vyznam-slov/#t4821`). Celá třída tak může dostat stejný test.

### Přidání slov do databáze

Slova jsou v souboru `cestina/vyznam-slov/index.html` v bloku **DATABÁZE SLOV**:

| Proměnná | Obsah |
|---|---|
| `SYN` | slova souznačná – `["slovo", "souznačné slovo"]` |
| `ANT` | slova protikladná, rozdělená podle slovního druhu (`adj`, `verb`, `noun`, `adv`) |
| `MNOHO` | slova mnohoznačná – slovo do mezery, základní tvar a dvě věty |
| `CATS` | skupiny pro nadřazená, podřazená a souřadná slova |
| `LICH`, `HANL` | slova lichotivá a hanlivá |
| `TROJ` | tabulka slovo – lichotivé – hanlivé + rušivé slovo do nabídky |

## Struktura

```
index.html                 přehled všech cvičení
cestina/vyznam-slov/       test Význam slov
```

Nové cvičení: vytvořit složku `předmět/název/` s vlastním `index.html` a přidat odkaz na kartu v hlavním `index.html`.
