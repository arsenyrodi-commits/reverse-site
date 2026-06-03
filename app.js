/* ===== REVERSE — лендинг: калькулятор девелопера + форма ===== */

/* Куда уходит заявка (ВРЕМЕННО — почта Арсения).
   TODO: заменить на корпоративный e-mail REVERSE, либо подключить
   Telegram-лид через Cloudflare Worker, как на прошлом проекте. */
const CONTACT_EMAIL = "arseny.rodi@gmail.com";

/* ---------- калькулятор девелопера (зеркало MVP) ---------- */
const $ = id => document.getElementById(id);
const num = id => +$(id).value;

function calc(){
  const homes = num('i-homes');
  const kw     = num('i-kw');
  const tariff = num('i-tariff');
  const amen   = $('i-amen').checked;

  // подписи ползунков
  $('o-homes').textContent  = homes;
  $('o-kw').textContent     = kw;
  $('o-tariff').textContent = tariff;

  // экономия девелопера на котельной + сетях: ~0,5 млн ₽/дом
  const capexSaved = Math.round(homes * 0.5);
  $('r-capex').textContent = '≈ ' + capexSaved + ' млн ₽';

  // экономия жителей: наш тариф vs «альтернативная котельная» ~3200 ₽/Гкал
  const alt = 3200;
  const savePct = Math.round((alt - tariff) / alt * 100);
  $('r-save').textContent  = (savePct > 0 ? savePct : 0) + ' %';
  $('r-save2').textContent = 'тариф ' + tariff + ' vs ~' + alt + ' ₽/Гкал рынка + 0 ₽ капзатрат';

  // энергетика: один энергоцентр ≈ 2,12 МВт тепла
  const centerKW = 2120;
  const demandKW = homes * kw + (amen ? 400 : 0);
  const centers  = Math.max(1, Math.ceil(demandKW / centerKW));
  $('r-power').textContent = (centerKW * centers / 1000).toFixed(2) + ' МВт';
  $('r-cover').textContent = centers === 1
      ? 'покрывается одним энергоцентром'
      : 'нужно ' + centers + ' энергоцентра(ов)';
}

['i-homes','i-kw','i-tariff','i-amen'].forEach(id => {
  const el = $(id);
  if (el) el.addEventListener('input', calc);
});
calc();

/* ---------- форма заявки ---------- */
const form = $('leadForm');
if (form){
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name    = $('f-name').value.trim();
    const org     = $('f-org').value.trim();
    const homes   = $('f-homes').value.trim();
    const contact = $('f-contact').value.trim();
    const msg     = $('f-msg').value.trim();

    const subject = 'Заявка с сайта REVERSE — ' + (org || name || 'девелопер');
    const body =
      'Имя: ' + name + '\n' +
      'Посёлок / компания: ' + org + '\n' +
      'Домов в посёлке: ' + homes + '\n' +
      'Контакт: ' + contact + '\n' +
      'Комментарий: ' + msg + '\n';

    window.location.href = 'mailto:' + CONTACT_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body='    + encodeURIComponent(body);

    const hint = $('formHint');
    hint.textContent = 'Спасибо! Открылось письмо — отправьте его, и мы свяжемся с вами.';
    hint.classList.add('ok');
  });
}
