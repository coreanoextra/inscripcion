/* Dates of the Curso Regular, used by index.html (sign-up) and aviso.html (alerts). Change a date only here.
   abre-cierra: official sign-up. Late students can still sign up until the day before inicio.
   inicio-fin: classes, 5 weeks; no class in Semana Santa. */
const CICLOS = [
  { abre: '2027-01-13', cierra: '2027-01-19', inicio: '2027-01-25', fin: '2027-02-26' },
  { abre: '2027-02-18', cierra: '2027-02-24', inicio: '2027-03-01', fin: '2027-04-09', nota: 'Semana Santa (22–28 de marzo): sin clase.' },
  { abre: '2027-04-01', cierra: '2027-04-07', inicio: '2027-04-12', fin: '2027-05-14' },
  { abre: '2027-05-06', cierra: '2027-05-12', inicio: '2027-05-17', fin: '2027-06-18' },
  { abre: '2027-06-10', cierra: '2027-06-16', inicio: '2027-06-21', fin: '2027-07-23' },
];
/** Today in Spain, as 2027-01-13. */
const hoyEspana = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
/** The course that is taking students on that day, if any. */
const cicloAbierto = hoy => CICLOS.find(c => c.abre <= hoy && hoy < c.inicio);
const diaMes = (iso, sinMes) => { const [y, m, d] = iso.split('-').map(Number);
  return d + (sinMes ? '' : ' de ' + new Intl.DateTimeFormat('es-ES', { month: 'long' }).format(new Date(y, m - 1, d))); };
const rango = (x, y) => 'del ' + diaMes(x, x.slice(0, 7) === y.slice(0, 7)) + ' al ' + diaMes(y);

/** The moment that day starts in Spain (winter or summer time), in ms. */
function medianoche(iso, masDias) {
  const g = Date.parse(iso + 'T00:00:00Z') + (masDias || 0) * 864e5;
  const hora = t => +new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', hourCycle: 'h23' }).format(new Date(t));
  return hora(g - 36e5) === 0 ? g - 36e5 : g - 72e5;
}
/** Countdown inside el (days, hours, minutes, seconds). alLlegar runs once at zero. */
function cuentaAtras(el, titulo, fin, alLlegar) {
  clearInterval(el._t);
  el.innerHTML = '<p></p><div>' + ['días', 'horas', 'min', 'seg'].map(u => '<span><b></b>' + u + '</span>').join('') + '</div>';
  el.querySelector('p').textContent = titulo;
  const n = el.querySelectorAll('b');
  const pintar = () => {
    const s = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
      .forEach((v, i) => { n[i].textContent = i ? String(v).padStart(2, '0') : v; });
    if (!s) { clearInterval(el._t); alLlegar(); }
  };
  el.hidden = false;
  el._t = setInterval(pintar, 1000);
  pintar();
}
