// Tanımlar Wordex'in kendi sözlüğünden.
const WORDS = {
  sıradan: ['sıfat', 'Benzerlerinden ayrılan bir yanı bulunmayan.'],
  örtük: ['sıfat', 'Açıkça söylenmeyen, sezdirilen.'],
  yalın: ['sıfat', 'Süsten ve gereksiz öğelerden uzak.'],
  kalıcı: ['sıfat', 'Uzun süre varlığını sürdüren.'],
  izlenim: ['isim', 'Bir durumun insanın zihninde bıraktığı etki.'],
  tekdüze: ['sıfat', 'Hiç değişmediği için sıkıcı olan.'],
  gerekçe: ['isim', 'Bir kararın ya da davranışın dayandırıldığı neden.'],
};
const card = document.getElementById('card');
const text = document.getElementById('text');
const buttons = [...text.querySelectorAll('button')];

function el(tag, className, content) {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = content;
  return node;
}
const shuffled = (list) => list.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

function showWord(word) {
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === word)));
  const ask = el('button', 'go', 'Şimdi bana sor');
  ask.addEventListener('click', () => question(word));
  card.replaceChildren(el('p', 'word', word), el('p', 'kind', WORDS[word][0]), el('p', 'def', WORDS[word][1]), ask);
}

function question(word) {
  const answer = WORDS[word][1];
  const others = shuffled(Object.keys(WORDS).filter((w) => w !== word)).slice(0, 3).map((w) => WORDS[w][1]);
  const options = shuffled([answer, ...others]).map((o) => el('button', 'option', o));
  options.forEach((b) => b.addEventListener('click', () => {
    options.forEach((o) => { o.disabled = true; if (o.textContent === answer) o.classList.add('right'); });
    const ok = b.textContent === answer;
    if (!ok) b.classList.add('wrong');
    const again = el('button', 'go', 'Başka bir kelime seç');
    again.addEventListener('click', () => buttons.find((x) => x.textContent !== word).focus());
    card.append(el('p', 'result', ok ? 'Doğru. Bu kelimenin tekrarı daha ileri bir güne kalır.' : 'Yanlış. Bu kelime kısa süre sonra yeniden sorulur.'), again);
  }));
  const title = el('p', 'def', `“${word}” ne demek?`);
  title.tabIndex = -1;
  card.replaceChildren(title, ...options);
  title.focus();
}
buttons.forEach((b) => { b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => showWord(b.textContent)); });
