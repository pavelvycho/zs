#!/usr/bin/env python3
"""Sestaví trenažéry Hejného matematiky do samostatných stránek.

Spuštění (ze složky repozitáře):  python3 src/build.py
Každá stránka vznikne ze šablony src/matematika/_sablona.html
+ generátoru <prostredi>.js + stylu <prostredi>.css.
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
        INTRO="Had jde po šipkách. Na každé šipce je napsáno, o kolik se číslo změní.",
        HELP="""<p>Šipka <b>+4</b> znamená: k číslu v kroužku přičti 4. Šipka <b>−3</b>: odečti 3.</p>
<ul><li>Když jdeš <b>proti šipce</b> (zprava doleva), dělej opak: místo +4 odečti 4.</li>
<li>Když chybí číslo na šipce, porovnej oba kroužky: z 5 na 9 je to +4.</li></ul>""",
    ),
    "autobus": dict(
        TITLE="Autobus", EMOJI="🚌", COLOR="#f2994a",
        INTRO="Sleduj, kolik lidí na zastávkách vystoupí a nastoupí a kolik jich jede dál.",
        HELP="""<p>Na každé zastávce: <b>kolik jelo – vystoupilo + nastoupilo = jede dál</b>.</p>
<ul><li>Na zastávce A je autobus prázdný, takže jede dál tolik lidí, kolik nastoupilo.</li>
<li>Na konečné E vystoupí všichni, kdo přijeli z D.</li>
<li>Chybějící číslo dopočítej odčítáním: jelo 8, jede dál 10, nikdo nevystoupil → nastoupili 2.</li></ul>""",
    ),
}

def main():
    tpl = (SRC / "_sablona.html").read_text(encoding="utf-8")
    for slug, meta in PROSTREDI.items():
        html = tpl
        for key, val in meta.items():
            html = html.replace("{{%s}}" % key, val)
        html = html.replace("{{EXTRA_CSS}}", (SRC / f"{slug}.css").read_text(encoding="utf-8"))
        html = html.replace("{{GEN_JS}}", (SRC / f"{slug}.js").read_text(encoding="utf-8"))
        out = ROOT / "matematika" / slug / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(html, encoding="utf-8")
        print("✓", out.relative_to(ROOT))

if __name__ == "__main__":
    main()
