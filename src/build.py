#!/usr/bin/env python3
"""Sestaví trenažéry Hejného matematiky do samostatných stránek.

Spuštění (ze složky repozitáře):  python3 src/build.py
Matematika: šablona src/matematika/_sablona.html + generátor <prostredi>.js + styl <prostredi>.css.
Prvouka: šablona src/prvouka/_sablona.html + společný styl src/spolecne.css + obsah testu <tema>.js.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src" / "matematika"

PROSTREDI = {
    "sousede": dict(
        TITLE="Sousedé", EMOJI="🏘️", COLOR="#ff7a45",
        INTRO="Doplň čísla tak, aby každá tři sousední čísla dala dohromady daný součet.",
        HELP="""<p>Vezmi <b>každá tři čísla vedle sebe</b> – jejich součet musí být vždycky stejný (číslo v barevném rámečku).</p>
<ul><li>Když znáš dvě čísla z trojice, třetí dopočítáš: např. součet 10, znáš 3 a 5 → chybí 2.</li>
<li>Čísla se v řadě <b>opakují po třech</b>: první, čtvrté a sedmé okénko mají stejné číslo.</li></ul>""",
    ),
    "soucetove-trojuhelniky": dict(
        TITLE="Součtové trojúhelníky", EMOJI="🔻", COLOR="#4f7cff",
        INTRO="Každé číslo je součtem dvou čísel, která jsou nad ním.",
        HELP="""<p>Sečti dvě čísla vedle sebe a výsledek patří do okénka <b>pod nimi</b>.</p>
<ul><li>Když znáš dolní číslo a jedno horní, to druhé horní dopočítáš odčítáním: dole 12, nahoře 5 → chybí 7.</li>
<li>Začni tam, kde ze tří čísel (dvě nahoře a jedno pod nimi) znáš dvě.</li></ul>""",
    ),
    "hadi": dict(
        TITLE="Hadi", EMOJI="🐍", COLOR="#21a366",
        INTRO="Kroužky spojují šipky. Na šipce je napsáno, o kolik je číslo, kam šipka míří, větší.",
        HELP="""<p>Šipka <b>+4</b> znamená: číslo, <b>kam šipka míří</b>, je o 4 větší.</p>
<ul><li>Jdeš <b>po šipce</b>? Přičti: 5 → +4 → 9.</li><li>Jdeš <b>proti šipce</b>? Odečti: 9 ← +4 ← 5, takže od 9 zpátky je to 5.</li>
<li>Když chybí číslo na šipce, porovnej oba kroužky: mezi 5 a 9 je to +4.</li></ul>""",
    ),
    "autobus": dict(
        TITLE="Autobus", EMOJI="🚌", COLOR="#f2994a",
        INTRO="Sleduj, kolik cestujících na zastávkách vystoupilo a nastoupilo a kolik jich jelo mezi zastávkami.",
        HELP="""<p>Řádek <b>jeli</b> je vždy <b>mezi dvěma zastávkami</b> – kolik lidí jelo z jedné zastávky na druhou.</p>
<ul><li>Kolik jelo k zastávce – kolik vystoupilo + kolik nastoupilo = kolik jelo dál.</li>
<li>Na zastávce A je autobus prázdný, nikdo nevystoupí. Na konečné E vystoupí všichni a nikdo nenastoupí.</li>
<li>Chybějící číslo dopočítej odčítáním: jelo 8, dál jelo 10, nikdo nevystoupil → nastoupili 2.</li></ul>""",
    ),
    "krokovani": dict(
        TITLE="Krokování", EMOJI="🧒", COLOR="#9b51e0",
        INTRO="Panáček chodí po číselné ose. Zelená šipka je krok vpřed, červená krok vzad.",
        HELP="""<p><b>→</b> je jeden krok vpřed – číslo se zvětší o 1. <b>←</b> je jeden krok vzad – číslo se zmenší o 1. Svislá čára │ jen odděluje skupiny kroků.</p>
<ul><li><b>Kde skončíš?</b> Začni na začátku a projdi všechny kroky.</li>
<li><b>Kde jsi začal?</b> Jdi od konce pozpátku – kroky vpřed udělej vzad a naopak.</li>
<li><b>Kolik šipek chybí?</b> Spočítej, kde jsi bez chybějících šipek, a kolik kroků zbývá do konce.</li></ul>""",
    ),
    "pavuciny": dict(
        TITLE="Pavučiny", EMOJI="🕸️", COLOR="#2d9cdb",
        INTRO="Kroužky spojují barevné šipky. Vlevo je, o kolik je číslo na konci šipky větší.",
        HELP="""<p>Šipky stejné barvy znamenají stejné číslo – najdeš ho v kroužku vlevo u šipky. Šipka vždy vede k <b>většímu</b> číslu.</p>
<ul><li>Začni u kroužku, který už má číslo. Jdeš <b>po šipce</b>? Přičítej. Jdeš <b>proti šipce</b>? Odčítej.</li>
<li>Chybí číslo u barvy? Najdi šipku té barvy, která spojuje dva známé kroužky, a spočítej rozdíl.</li></ul>""",
    ),
    "deda-leson": dict(
        TITLE="Děda Lesoň", EMOJI="🐐", COLOR="#9b51e0",
        INTRO="Zvířátka dědy Lesoně se přetahují. Kdo má přijít na pomoc a kdo má odejít, aby byla družstva stejně silná?",
        HELP="""<p>Zvířátka seřazená podle síly – nahoře nejsilnější, dole nejslabší. Každé zvířátko je o jednu myš silnější než to pod ním.</p>
<div class="ladder-slot"></div>
<p>Zvířátka můžeš nahrazovat různými skupinkami, které jsou stejně silné – možností je víc, zkoušej.</p>
<ul><li><b>➕ přidej jedno</b> – jedno zvířátko přijde slabšímu družstvu na pomoc.</li><li><b>➖ uber jedno</b> – jedno zvířátko ze silnějšího družstva odejde.</li>
<li><b>⚖️ porovnej</b> – rozhodni, které družstvo je silnější, nebo jestli jsou stejně silná.</li>
<li><b>➕➕ přidej víc</b> – pošli na pomoc přesně tolik zvířátek, kolik je v zadání. Správných řešení bývá víc, platí každé. Po vyřešení si můžeš ukázat všechna.</li></ul>
<p>Na úrovni ⭐ je žebříček nakreslený i u úlohy.</p>""",
    ),
    "rodina": dict(
        TITLE="Rodina", EMOJI="👨‍👩‍👧‍👦", COLOR="#e5484d",
        INTRO="Rodokmen rodiny: kdo je kdo a kolik je komu let.",
        HELP="""<p>V rodokmenu jsou nahoře <b>dědeček a babička</b>, pod nimi jejich <b>děti</b> a dole <b>vnoučata</b>. Vodorovná čára spojuje manžele, svislé čáry vedou k jejich dětem.</p>
<ul><li><b>Teta a strýc</b> jsou sestra a bratr maminky nebo tatínka.</li><li><b>Neteř a synovec</b> jsou dcera a syn sestry nebo bratra.</li>
<li>Věky: <i>o 4 roky mladší</i> = odečti 4. <i>Měla 25 let, když se narodila Ema</i> = maminka je o 25 let starší. <i>Dvakrát starší</i> = dvakrát tolik let.</li></ul>
<p>Na úrovni ⭐ jsou jen vztahy, od ⭐⭐ i věky.</p>""",
    ),
    "hodiny": dict(
        TITLE="Hodiny", EMOJI="🕒", COLOR="#8a5cf6", SUFFIX="Matematika",
        L1="⭐ celé a půl", L2="⭐⭐ i čtvrt", L3="⭐⭐⭐ i odpoledne",
        INTRO="Čtení a nastavování ručičkových hodin, digitální čas – celá, čtvrt, půl, tři čtvrtě.",
        HELP="""<p><b>Velká ručička</b> ukazuje minuty, <b>malá ručička</b> hodiny.</p>
<ul><li>Velká ručička nahoře na 12 – <b>celá</b> hodina. Vpravo na 3 – <b>čtvrt</b>. Dole na 6 – <b>půl</b>. Vlevo na 9 – <b>tři čtvrtě</b>.</li>
<li>U čtvrt, půl a tři čtvrtě už malá ručička odešla od hodiny, která byla – a říkáme, na kterou hodinu <b>míří</b>.</li>
<li>Digitální hodiny píšou hodiny, dvojtečku a minuty. Celá = :00, čtvrt = :15, půl = :30, tři čtvrtě = :45.</li>
<li>Odpoledne a večer digitální hodiny počítají dál přes dvanáctku – k hodině na ciferníku přičti 12.</li></ul>
<p>⭐ celé a půl · ⭐⭐ i čtvrt a tři čtvrtě · ⭐⭐⭐ i odpoledne a večer.</p>""",
    ),
    "vystaviste": dict(
        TITLE="Výstaviště", EMOJI="🏛️", COLOR="#d9822b",
        L1="⭐ 3 × 3", L2="⭐⭐ až 4 × 4", L3="⭐⭐⭐ až 5 × 4 a součet",
        INTRO="Projdi všechny místnosti výstaviště – čísla jdou za sebou a vždy do sousední místnosti.",
        HELP="""<p>Výstaviště má místnosti (čtverečky). Návštěvník jde po řadě <b>1, 2, 3 …</b> a každou místnost navštíví <b>jen jednou</b>.</p>
<ul><li>Další číslo musí být v místnosti, která má s tou předchozí <b>společnou stěnu</b> – vlevo, vpravo, nahoře nebo dole. Přes roh se nechodí.</li>
<li>Začni u čísel, která znáš. Když chybí jen jedno číslo mezi dvěma známými, musí ležet mezi nimi.</li>
<li>Hlídej rohy a kraje – z rohu se dá jít jen dvěma směry.</li>
<li>Řešení bývá víc, platí každé, které dodrží pravidla.</li></ul>
<p>Na úrovni ⭐⭐⭐ ještě sečti čísla v zadaném řádku.</p>""",
    ),
}

PRVOUKA = {
    "ovoce-zelenina": dict(TITLE="Ovoce a zelenina", EMOJI="🍎", COLOR="#e5484d",
        INTRO="Malvice, peckovice, bobule… a jakou část zeleniny jíme?"),
    "zvirata-v-zime": dict(TITLE="Zvířata v zimě", EMOJI="❄️", COLOR="#2d9cdb",
        INTRO="Kdo spí, kdo odlétá a kdo hledá potravu i ve sněhu?"),
    "cas-kalendar": dict(TITLE="Čas a kalendář", EMOJI="📅", COLOR="#9b51e0",
        INTRO="Hodiny, měsíce, dny v týdnu, roční období, včera, dnes a zítra."),
    "rodina-povolani": dict(TITLE="Rodina a povolání", EMOJI="👨‍👩‍👧", COLOR="#f2994a",
        INTRO="Kdo je kdo v rodině, kdo co dělá a jak třídíme odpad."),
    "stromy-zvirata": dict(TITLE="Stromy a domácí zvířata", EMOJI="🌳", COLOR="#21a366",
        INTRO="Listnaté a jehličnaté stromy, jejich plody, mláďata a užitek zvířat."),
    "zdravi-telo": dict(TITLE="Zdraví a tělo", EMOJI="🍏", COLOR="#27ae60",
        INTRO="Smysly, části těla, zdravé jídlo a hygiena."),
    "bezpecne": dict(TITLE="Bezpečně", EMOJI="🚸", COLOR="#eb5757",
        INTRO="Tísňová čísla, chodec na silnici, cizí lidé a bezpečí v přírodě."),
}

CESTINA = {
    "pravopis": dict(TITLE="Najdi chybu", EMOJI="🔍", COLOR="#ff7a45",
        INTRO="Hledej chyby ve větách, doplň zapomenuté čárky a háčky, i/y, písmena na konci slov a velká písmena."),
}

import re
def scope_css(css, scope):
    """Před každý selektor přidá .scope, ať se styly prostředí v testu nepřebíjejí."""
    out, i = [], 0
    def pref(sel):
        return ",".join(f".{scope} {s.strip()}" for s in sel.split(","))
    while i < len(css):
        while i < len(css) and css[i].isspace():
            i += 1
        if i >= len(css):
            break
        if css.startswith("@media", i):
            j = css.index("{", i); depth, k = 1, j + 1
            while depth:
                depth += {"{": 1, "}": -1}.get(css[k], 0); k += 1
            out.append(css[i:j + 1] + scope_css(css[j + 1:k - 1], scope) + "}"); i = k
        else:
            j = css.find("{", i)
            if j < 0: break
            k = css.index("}", j)
            sel = css[i:j].strip()
            if sel: out.append(pref(sel) + css[j:k + 1])
            i = k + 1
    return "\n".join(out)

def build_test():
    src = ROOT / "src" / "matematika"
    tpl = (src / "_test.html").read_text(encoding="utf-8")
    envs = ["sousede", "soucetove-trojuhelniky", "hadi", "autobus", "krokovani", "pavuciny", "deda-leson", "rodina", "vystaviste"]
    css, js, reg = [], [], []
    for slug in envs:
        css.append(scope_css((src / f"{slug}.css").read_text(encoding="utf-8"), f"env-{slug}"))
        code = (src / f"{slug}.js").read_text(encoding="utf-8")
        fn = "GEN_" + slug.replace("-", "_")
        js.append(f"const {fn}=(function(){{\n{code}\nif(typeof pickAnimal!=='undefined'){{window.pickAnimal=pickAnimal;window.lesAdd=lesAdd;window.lesDel=lesDel;window.lesReveal=lesReveal;window.lesAll=lesAll;}}\nif(typeof pickVal!=='undefined')window.pickVal=pickVal;if(typeof vyReveal!=='undefined'){{window.vyReveal=vyReveal;window.vyCheck=vyCheck;}}\nreturn GEN;}})();")
        m = PROSTREDI[slug]
        reg.append(f'{{slug:"{slug}",title:"{m["TITLE"]}",color:"{m["COLOR"]}",gen:{fn}}}')
    js.append("const ENVS=[" + ",".join(reg) + "];")
    html = tpl.replace("{{ENV_CSS}}", "\n".join(css)).replace("{{ENV_JS}}", "\n".join(js))
    out = ROOT / "matematika" / "smiseny-test" / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding="utf-8")
    print("✓", out.relative_to(ROOT))

def build_prvouka():
    src = ROOT / "src" / "prvouka"
    tpl = (src / "_sablona.html").read_text(encoding="utf-8")
    base_css = (ROOT / "src" / "spolecne.css").read_text(encoding="utf-8")
    jobs = [(slug, meta, "prvouka", src / f"{slug}.js") for slug, meta in PRVOUKA.items()]
    jobs += [(slug, meta, "čeština", ROOT / "src" / "cestina" / f"{slug}.js") for slug, meta in CESTINA.items()]
    for slug, meta, subj, js in jobs:
        html = tpl.replace("{{BASE_CSS}}", base_css).replace("{{SUBJ}}", subj)
        for key, val in meta.items():
            html = html.replace("{{%s}}" % key, val)
        html = html.replace("{{TEST_JS}}", js.read_text(encoding="utf-8"))
        out = ROOT / ("prvouka" if subj == "prvouka" else "cestina") / slug / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(html, encoding="utf-8")
        print("✓", out.relative_to(ROOT))

def main():
    tpl = (SRC / "_sablona.html").read_text(encoding="utf-8")
    for slug, meta in PROSTREDI.items():
        html = tpl
        meta = {"SUFFIX": "Hejného matematika", "L1": "⭐ do 20", "L2": "⭐⭐ do 50", "L3": "⭐⭐⭐ do 100", **meta}
        for key, val in meta.items():
            html = html.replace("{{%s}}" % key, val)
        html = html.replace("{{EXTRA_CSS}}", (SRC / f"{slug}.css").read_text(encoding="utf-8"))
        html = html.replace("{{GEN_JS}}", (SRC / f"{slug}.js").read_text(encoding="utf-8"))
        out = ROOT / "matematika" / slug / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(html, encoding="utf-8")
        print("✓", out.relative_to(ROOT))
    build_prvouka()
    build_test()

if __name__ == "__main__":
    main()
