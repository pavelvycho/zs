/* Tlačítko „Nahlásit chybu / námět“ – společné pro všechny stránky.
   Zprávy odesílá služba Web3Forms (https://web3forms.com) na e-mail, ke kterému patří klíč.
   KLÍČ: vlož sem přístupový klíč z Web3Forms (je veřejný, smí být ve stránce). */
const FEEDBACK_KEY = "f4f811af-43fe-4215-a349-4b132ad58c22";

(function () {
  const css = `
  .fb-btn{position:fixed;right:14px;bottom:86px;z-index:60;font:700 15px Nunito,system-ui,sans-serif;background:#fff;color:#2b2a35;
    border:2px solid #e3dccf;border-radius:999px;padding:8px 14px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.12)}
  .fb-btn:hover{border-color:#4f7cff}
  .fb-ov{position:fixed;inset:0;background:rgba(30,25,20,.45);display:none;place-items:center;z-index:400;padding:16px}
  .fb-ov.show{display:grid}
  .fb-box{background:#fff;border-radius:20px;padding:22px;max-width:440px;width:100%;font:16px Nunito,system-ui,sans-serif;color:#2b2a35;box-shadow:0 20px 50px rgba(0,0,0,.25)}
  .fb-box h3{margin:0 0 6px;font-size:1.3rem}
  .fb-box p{margin:0 0 12px;color:#6f6c7d;font-size:.95rem}
  .fb-box label{display:block;font-weight:800;margin:10px 0 4px;font-size:.95rem}
  .fb-box select,.fb-box textarea,.fb-box input[type=text]{width:100%;box-sizing:border-box;font:inherit;border:2px solid #e3dccf;border-radius:12px;padding:8px 10px}
  .fb-box textarea{min-height:110px;resize:vertical}
  .fb-row{display:flex;gap:10px;justify-content:flex-end;margin-top:16px}
  .fb-row button{font:800 15px Nunito,system-ui,sans-serif;border-radius:12px;padding:10px 16px;cursor:pointer;border:2px solid #e3dccf;background:#fff}
  .fb-row button.go{background:#ff7a45;border-color:#ff7a45;color:#fff}
  .fb-msg{margin-top:10px;font-weight:800}
  .fb-msg.ok{color:#21a366}.fb-msg.err{color:#e5484d}
  .fb-hp{display:none}
  @media print{.fb-btn{display:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'fb-btn'; btn.textContent = '✉️ Nahlásit chybu / námět';
  const ov = document.createElement('div'); ov.className = 'fb-ov';
  ov.innerHTML = `<form class="fb-box" novalidate>
    <h3>✉️ Chyba nebo námět</h3>
    <p>Našli jste chybu, nebo máte nápad na nové cvičení? Napište nám. Stránku a číslo testu doplníme sami.</p>
    <label for="fb-type">Co posíláte</label>
    <select id="fb-type" name="typ"><option>Chyba v úloze</option><option>Námět na cvičení</option><option>Něco jiného</option></select>
    <label for="fb-text">Zpráva</label>
    <textarea id="fb-text" name="zprava" required placeholder="Např. v úloze 3 je u slova … špatná odpověď"></textarea>
    <label for="fb-from">Jméno nebo e-mail <span style="font-weight:600;color:#6f6c7d">(nepovinné, když chcete odpověď)</span></label>
    <input id="fb-from" type="text" name="od" autocomplete="email">
    <input class="fb-hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off">
    <div class="fb-msg" aria-live="polite"></div>
    <div class="fb-row"><button type="button" class="no">Zavřít</button><button type="submit" class="go">Odeslat</button></div>
  </form>`;
  const add = () => { document.body.appendChild(btn); document.body.appendChild(ov); };
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);

  const form = ov.querySelector('form'), msg = ov.querySelector('.fb-msg'), go = ov.querySelector('.go');
  const close = () => ov.classList.remove('show');
  btn.onclick = () => { msg.textContent = ''; msg.className = 'fb-msg'; ov.classList.add('show'); setTimeout(() => form.zprava.focus(), 50); };
  ov.querySelector('.no').onclick = close;
  ov.addEventListener('click', e => { if (e.target === ov) close(); });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const text = form.zprava.value.trim();
    if (!text) { msg.textContent = 'Napište prosím zprávu.'; msg.className = 'fb-msg err'; return; }
    if (form.botcheck.checked) return;
    if (!FEEDBACK_KEY || FEEDBACK_KEY.startsWith('SEM_')) { msg.textContent = 'Formulář ještě není nastavený. Zkuste to prosím později.'; msg.className = 'fb-msg err'; return; }
    const test = (document.getElementById('testNo') || {}).textContent || '';
    go.disabled = true; msg.textContent = 'Odesílám…'; msg.className = 'fb-msg';
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: FEEDBACK_KEY,
          subject: `Procvičování ZŠ: ${form.typ.value} – ${document.title}`,
          from_name: 'Procvičování pro ZŠ',
          'Co': form.typ.value, 'Zpráva': text, 'Od': form.od.value.trim() || '(neuvedeno)',
          'Stránka': document.title, 'Adresa': location.href, 'Číslo testu': test || '–'
        })
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.success !== false) { msg.textContent = 'Děkujeme, zpráva je odeslaná! 🎄'; msg.className = 'fb-msg ok'; form.reset(); setTimeout(close, 2200); }
      else throw new Error(j.message || r.status);
    } catch (err) { msg.textContent = 'Zprávu se nepodařilo odeslat. Zkuste to prosím znovu.'; msg.className = 'fb-msg err'; }
    go.disabled = false;
  });
})();
