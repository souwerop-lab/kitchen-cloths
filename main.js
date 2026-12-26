const PRICE = 350; // цена для примера
const prints = [
  ['blue', 'Овощи на голубом', '#8fd0ee'],
  ['pink', 'Овощи на розовом', '#dd96a9'],
  ['sand', 'Овощи на песочном', '#d6bd9d'],
  ['grey', 'Кофе на сером', '#b9c0c6'],
  ['coffee', 'Кофе на песочном', '#c9b894'],
];
const packs = [[1, '1'], [3, '3'], [6, '6']];
const $ = id => document.getElementById(id);
const radio = (name, value, i, inner) => `<label><input type="radio" name="${name}" value="${value}"${i ? '' : ' checked'}>${inner}</label>`;
$('prints').innerHTML = prints.map(([id, t, c], i) => radio('print', id, i, `<i style="--c:${c}"></i>${t}`)).join('');
$('packs').innerHTML = packs.map(([n, t], i) => radio('pack', n, i, t)).join('');
const form = $('form');
const word = n => n === 1 ? 'рулон' : n < 5 ? 'рулона' : 'рулонов';
function update() {
  const p = prints.find(x => x[0] === form.print.value), n = +form.pack.value;
  const img = $('view');
  if (!img.src.endsWith(`p-${p[0]}.jpg`)) {
    img.src = `assets/p-${p[0]}.jpg`;
    img.alt = 'Рулон: ' + p[1].toLowerCase();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      img.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], { duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)' });
  }
  $('total').innerHTML = (PRICE * n).toLocaleString('ru-RU') + ' <span class="rub">₽</span>';
  $('done').hidden = true;
}
form.addEventListener('change', update);
form.addEventListener('submit', e => {
  e.preventDefault();
  const p = prints.find(x => x[0] === form.print.value), n = +form.pack.value;
  $('done').textContent = `${p[1]}, ${n} ${word(n)}. Это образец, поэтому заявка никуда не ушла.`;
  $('done').hidden = false;
});
prints.forEach(([id]) => { new Image().src = `assets/p-${id}.jpg`; });
update();
