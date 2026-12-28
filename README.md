# Procvičování pro ZŠ

Interaktivní cvičení pro žáky základní školy. Běží přímo v prohlížeči na počítači, tabletu i mobilu, nic se neinstaluje.

**Web:** https://pavelvycho.github.io/zs/

## Cvičení

| Předmět | Cvičení | Ročník | Adresa |
|---|---|---|---|
| Český jazyk | Význam slov | 2. třída | [cestina/vyznam-slov](https://pavelvycho.github.io/zs/cestina/vyznam-slov/) |
| Český jazyk | Slovo, slabika, hláska | 2. třída | [cestina/slovo-slabika-hlaska](https://pavelvycho.github.io/zs/cestina/slovo-slabika-hlaska/) |
| Český jazyk | Najdi chybu (pravopis) | 2. třída | [cestina/pravopis](https://pavelvycho.github.io/zs/cestina/pravopis/) |
| Matematika | Hodiny | 2. třída | [matematika/hodiny](https://pavelvycho.github.io/zs/matematika/hodiny/) |
| Matematika (Hejný) | Sousedé | 1.–3. třída | [matematika/sousede](https://pavelvycho.github.io/zs/matematika/sousede/) |
| Matematika (Hejný) | Součtové trojúhelníky | 1.–3. třída | [matematika/soucetove-trojuhelniky](https://pavelvycho.github.io/zs/matematika/soucetove-trojuhelniky/) |
| Matematika (Hejný) | Hadi | 1.–3. třída | [matematika/hadi](https://pavelvycho.github.io/zs/matematika/hadi/) |
| Matematika (Hejný) | Autobus | 1.–3. třída | [matematika/autobus](https://pavelvycho.github.io/zs/matematika/autobus/) |
| Matematika (Hejný) | Krokování | 1.–3. třída | [matematika/krokovani](https://pavelvycho.github.io/zs/matematika/krokovani/) |
| Matematika (Hejný) | Pavučiny | 2.–3. třída | [matematika/pavuciny](https://pavelvycho.github.io/zs/matematika/pavuciny/) |
| Matematika (Hejný) | Děda Lesoň | 1.–3. třída | [matematika/deda-leson](https://pavelvycho.github.io/zs/matematika/deda-leson/) |
| Matematika (Hejný) | Rodina | 2. třída | [matematika/rodina](https://pavelvycho.github.io/zs/matematika/rodina/) |
| Matematika (Hejný) | Výstaviště | 1.–3. třída | [matematika/vystaviste](https://pavelvycho.github.io/zs/matematika/vystaviste/) |
| Matematika (Hejný) | Smíšený test | 2. třída | [matematika/smiseny-test](https://pavelvycho.github.io/zs/matematika/smiseny-test/) |
| Prvouka | Ovoce a zelenina | 2. třída | [prvouka/ovoce-zelenina](https://pavelvycho.github.io/zs/prvouka/ovoce-zelenina/) |
| Prvouka | Zvířata v zimě | 2. třída | [prvouka/zvirata-v-zime](https://pavelvycho.github.io/zs/prvouka/zvirata-v-zime/) |
| Prvouka | Čas a kalendář | 2. třída | [prvouka/cas-kalendar](https://pavelvycho.github.io/zs/prvouka/cas-kalendar/) |
| Prvouka | Rodina a povolání | 2. třída | [prvouka/rodina-povolani](https://pavelvycho.github.io/zs/prvouka/rodina-povolani/) |
| Prvouka | Stromy a domácí zvířata | 2. třída | [prvouka/stromy-zvirata](https://pavelvycho.github.io/zs/prvouka/stromy-zvirata/) |
| Prvouka | Zdraví a tělo | 2. třída | [prvouka/zdravi-telo](https://pavelvycho.github.io/zs/prvouka/zdravi-telo/) |
| Prvouka | Bezpečně | 2. třída | [prvouka/bezpecne](https://pavelvycho.github.io/zs/prvouka/bezpecne/) |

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

## Testy z prvouky

- Obsah podle ŠVP ZŠ J. A. Komenského Přerov-Předmostí pro 2. ročník.
- Každá úloha má rozklikávací **💡 Vysvětlivku** s učivem.
- Testy fungují stejně jako testy z češtiny (50 bodů, 🎲 Nový test, číslo testu v adrese).
- Obsah (databáze slov a otázek) je v `src/prvouka/<téma>.js`. Test *Najdi chybu* používá stejnou šablonu, obsah je v `src/cestina/pravopis.js`. U otázek s nabídkou se hlídá, aby žádná špatná možnost nemohla být také pravdivá.

## Trenažéry Hejného matematiky

- Úlohy se generují nekonečně – **✔ Zkontrolovat**, pak **➜ Další úloha**.
- Úroveň: ⭐ čísla do 20, ⭐⭐ do 50, ⭐⭐⭐ do 100 (prohlížeč si ji pamatuje).
- Počítá se, kolik úloh bylo správně na první pokus, a série 🔥 bez chyby.
- Každá úloha jde jednoznačně dopočítat – generátor to před zobrazením ověří.

Zdroje trenažérů jsou ve složce `src/matematika/` (společná šablona `_sablona.html` + generátor `<prostředí>.js` + styl `<prostředí>.css`).
Smíšený test (`matematika/smiseny-test/`) skládá stejné generátory dohromady; šablona je `src/matematika/_test.html`.
Po úpravě stránky znovu sestavíte příkazem `python3 src/build.py`.

## Nahlásit chybu / námět

Na každé stránce je vpravo dole tlačítko **✉️ Nahlásit chybu / námět**. Zpráva se odešle e-mailem přes službu [Web3Forms](https://web3forms.com) – automaticky s názvem stránky, adresou a číslem testu.

Klíč (Access Key) z web3forms.com je v souboru `feedback.js` v proměnné `FEEDBACK_KEY`. Klíč je veřejný a smí být ve stránce – e-mailová adresa v ní vidět není.

## Struktura

```
index.html                 přehled všech cvičení
cestina/vyznam-slov/       test Význam slov
cestina/slovo-slabika-hlaska/  test Slovo, slabika, hláska
matematika/<prostředí>/    trenažéry Hejného matematiky (sestavené)
prvouka/<téma>/            testy z prvouky (sestavené)
src/                       zdroje (šablony, obsah testů) a skript build.py
```

Nové cvičení: vytvořit složku `předmět/název/` s vlastním `index.html` a přidat odkaz na kartu v hlavním `index.html`.
