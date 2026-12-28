/* ══ umh623 · los ocho simuladores. Dibujos en SVG a mano; los cálculos salen de src/nucleo.js ══ */
const SIM = {};
const CL = {rojo: '#BD2A34', rosa: '#E7A9AD', azul: '#1D6A9C', verde: '#2B7157', ambar: '#A66A00', gris: '#5F5759', tinta: '#1F1B1C', claro: '#E9E2E1', morado: '#6A4C93'};
const r1 = v => Math.round(v * 10) / 10;
const esc1 = (lo, hi, a, b) => v => a + (v - lo) / (hi - lo) * (b - a);
const dec = (v, d = 2) => isFinite(v) ? v.toLocaleString(locale(), {minimumFractionDigits: d, maximumFractionDigits: d}) : '∞';
const por = (v, d = 1) => dec(v * 100, d) + ' %';
const pval = p => p < 0.001 ? '< ' + dec(0.001, 3) : dec(p, 3);
const lectura = pares => `<div class="fa-read">${pares.map(([k, v]) => `<div><small>${esc(k)}</small><b>${v}</b></div>`).join('')}</div>`;
const sl = (id, k, v, min, max, step, lbl, unidad = '') => `<label>${esc(lbl)} <output id="o-${id}-${k}">${fmtN(v)} ${unidad}</output><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${esc(lbl)}"></label>`;
const segB = (k, ops, val, et = '') => `<div class="seg" role="group"${et ? ` aria-label="${esc(et)}"` : ''}>${ops.map(([v, txt]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(val) === String(v)}">${esc(txt)}</button>`).join('')}</div>`;
const svgT = (w, h, tit, dentro) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(tit)}"><title>${esc(tit)}</title>${dentro}</svg>`;
/* enlaza controles: los deslizadores repintan solo lo calculado; los botones, todo el simulador */
function enlaza(id, box, recalcula) {
  const Sm = lab(id).sim;
  box.querySelectorAll('input[type=range][data-k]').forEach(i => i.oninput = () => { Sm[i.dataset.k] = +i.value; recalcula(); experimento(id); });
  box.querySelectorAll('button[data-k][data-v]').forEach(b => b.onclick = () => { const {k, v} = b.dataset; Sm[k] = isNaN(+v) ? v : +v; experimento(id); pintaSim(id); const q = $('sim-' + id).querySelector(`[data-k="${k}"][data-v="${v}"]`); if (q) q.focus({preventScroll: true}); });
}
const salida = (id, k, v, u = '') => { const o = $('o-' + id + '-' + k); if (o) o.textContent = (typeof v === 'string' ? v : fmtN(v)) + (u ? ' ' + u : ''); };
const ini = (Sm, o) => { Object.keys(o).forEach(k => { if (Sm[k] === undefined) Sm[k] = o[k]; }); return Sm; };

const barra = (v, c, et) => `<div class="fa-bar" style="--c:${c}" role="img" aria-label="${esc(et + ': ' + por(v, 0))}"><span style="width:${Math.max(0.5, v * 100)}%"></span></div>`;
const sn = () => [[1, t('sí')], [0, t('no')]];
const fila = (Sm, et, k, ops) => `<div class="fa-ctl"><span>${esc(et)}</span>${segB(k, ops, Sm[k], et)}</div>`;
const big = (c, txt, id = '') => `<div class="fa-big" style="--c:${c}"${id ? ` id="${id}"` : ''} aria-live="polite">${esc(txt)}</div>`;
const simBanco = (id, ico0, tit, dic, extra) => ({pinta(box) {
  const B = LABS[id], Sm = ini(lab(id).sim, {i: 0}), banco = B[extra && extra.banco || 'banco'], x = banco[Sm.i], D = B[dic];
  box.innerHTML = `<h3>${ico(ico0)} ${esc(t(tit))}</h3>${fila(Sm, t('Situación'), 'i', banco.map((b, j) => [j, L(b.txt)]))}${big(CL.azul, L(D[x.k]))}<div class="fa-fb ok">${esc(L(x.por))}</div>${extra && extra.help ? `<p class="help">${esc(t(extra.help))}</p>` : ''}`;
  enlaza(id, box, () => {});
}});

/* 1 · contingencia */
SIM.contingencia = simBanco('contingencia', 'shield', 'Casos', 'cont');

/* 2 · índices de siniestralidad */
SIM.indices = {pinta(box) {
  const Sm = ini(lab('indices').sim, {acc: 12, tr: 400, h: 680, j: 300});
  box.innerHTML = `<h3>${ico('chart')} ${esc(t('Siniestralidad de un año'))}</h3>${[['acc', 0, 40, 1, t('Accidentes con baja')], ['tr', 50, 2000, 50, t('Trabajadores (plantilla media)')], ['h', 50, 3000, 10, t('Horas trabajadas (miles)')], ['j', 0, 2000, 10, t('Jornadas perdidas')]].map(([k, a, b, p, e]) => `<div class="fa-ctl">${sl('indices', k, Sm[k], a, b, p, e)}</div>`).join('')}<div id="in-out" aria-live="polite"></div>`;
  const pinta = () => { const H = Sm.h * 1000;
    $('in-out').innerHTML = lectura([[t('Índice de incidencia (por 100 000 trabajadores)'), dec(indIncidencia(Sm.acc, Sm.tr), 1)], [t('Índice de frecuencia (por millón de horas)'), dec(indFrecuencia(Sm.acc, H), 2)], [t('Índice de gravedad (por mil horas)'), dec(indGravedad(Sm.j, H), 3)]]) + `<p class="help">${esc(t('Fórmulas de la NTP 1211 del INSST (2024).'))}</p>`; };
  enlaza('indices', box, () => { ['acc', 'tr', 'h', 'j'].forEach(k => salida('indices', k, Sm[k])); pinta(); }); pinta();
}};

/* 3 · ruido */
SIM.ruido = {pinta(box) {
  const Sm = ini(lab('ruido').sim, {L: 88, L2: 60, h: 4});
  box.innerHTML = `<h3>${ico('sliders')} ${esc(t('Puesto con ruido'))}</h3><div class="fa-ctl">${sl('ruido', 'L', Sm.L, 70, 105, 1, t('Máquina 1'), 'dB(A)')}</div><div class="fa-ctl">${sl('ruido', 'L2', Sm.L2, 60, 105, 1, t('Máquina 2'), 'dB(A)')}</div><div class="fa-ctl">${sl('ruido', 'h', Sm.h, 0.5, 8, 0.5, t('Horas de exposición'), 'h')}</div><div id="ru-out" aria-live="polite"></div>`;
  const pinta = () => { const T = sumaDb([Sm.L, Sm.L2]), Ld = laeqD(T, Sm.h), k = accionRuido(Ld);
    $('ru-out').innerHTML = lectura([[t('Nivel de las dos máquinas juntas'), dec(T, 1) + ' dB(A)'], [t('Nivel diario equivalente LAeq,d'), dec(Ld, 1) + ' dB(A)']]) + big(k === 'bajo' ? CL.verde : k === 'inferior' ? CL.azul : k === 'superior' ? '#865300' : CL.rojo, L(LABS.ruido.acc[k])); };
  enlaza('ruido', box, () => { salida('ruido', 'L', Sm.L, 'dB(A)'); salida('ruido', 'L2', Sm.L2, 'dB(A)'); salida('ruido', 'h', Sm.h, 'h'); pinta(); }); pinta();
}};

/* 4 · agentes químicos */
SIM.quimicos = {pinta(box) {
  const Sm = ini(lab('quimicos').sim, {c1: 100, t1: 4, c2: 0, t2: 0}), VLA = 100;
  box.innerHTML = `<h3>${ico('flask')} ${esc(t('Dos tareas con un agente ficticio (VLA-ED 100 mg/m³)'))}</h3>${[['c1', 0, 300, 5, t('Tarea A: concentración'), 'mg/m³'], ['t1', 0, 8, 0.5, t('Tarea A: horas'), 'h'], ['c2', 0, 300, 5, t('Tarea B: concentración'), 'mg/m³'], ['t2', 0, 8, 0.5, t('Tarea B: horas'), 'h']].map(([k, a, b, p, e, u]) => `<div class="fa-ctl">${sl('quimicos', k, Sm[k], a, b, p, e, u)}</div>`).join('')}<div id="qu-out" aria-live="polite"></div>`;
  const pinta = () => { const ok = Sm.t1 + Sm.t2 <= 8, ed = expDiaria([[Sm.c1, Sm.t1], [Sm.c2, Sm.t2]]), I = indiceExp(ed, VLA), k = I <= 0.1 ? 'bajo' : I <= 1 ? 'medio' : 'supera';
    $('qu-out').innerHTML = ok ? lectura([[t('Exposición diaria ED'), dec(ed, 1) + ' mg/m³'], [t('Índice ED / VLA-ED'), dec(I, 2)]]) + big(k === 'supera' ? CL.rojo : k === 'medio' ? '#865300' : CL.verde, L(LABS.quimicos.nivel[k])) + `<p class="help">${esc(t('Los tramos del índice son una orientación de la app; la evaluación sigue la norma UNE-EN 689.'))}</p>` : `<div class="fa-fb no">${esc(t('Las dos tareas suman más de 8 horas.'))}</div>`; };
  enlaza('quimicos', box, () => { ['c1', 'c2'].forEach(k => salida('quimicos', k, Sm[k], 'mg/m³')); ['t1', 't2'].forEach(k => salida('quimicos', k, Sm[k], 'h')); pinta(); }); pinta();
}};

/* 5 · calor */
SIM.calor = {pinta(box) {
  const Sm = ini(lab('calor').sim, {tnw: 24, tg: 34, ta: 30, sol: 0});
  box.innerHTML = `<h3>${ico('thermo')} ${esc(t('Índice WBGT'))}</h3>${fila(Sm, t('A pleno sol'), 'sol', sn())}${[['tnw', t('Temperatura húmeda natural (Tnw)')], ['tg', t('Temperatura de globo (Tg)')], ['ta', t('Temperatura del aire (Ta)')]].map(([k, e]) => `<div class="fa-ctl">${sl('calor', k, Sm[k], 10, 60, 0.5, e, '°C')}</div>`).join('')}<div id="ca-out" aria-live="polite"></div>`;
  const pinta = () => { const v = wbgt(Sm.tnw, Sm.tg, Sm.ta, !!Sm.sol);
    $('ca-out').innerHTML = big(CL.azul, t('WBGT {0} °C', dec(v, 1))) + lectura([[t('Fórmula'), esc(L(LABS.calor.form[Sm.sol ? 'ext' : 'int']))]]) + `<p class="help">${esc(t('El valor de referencia depende del metabolismo de la tarea y de la aclimatación (ISO 7243).'))}</p>`; };
  enlaza('calor', box, () => { ['tnw', 'tg', 'ta'].forEach(k => salida('calor', k, Sm[k], '°C')); pinta(); }); pinta();
}};

/* 6 · vigilancia de la salud */
SIM.vigilancia = simBanco('vigilancia', 'eye', 'Situaciones', 'tipo', {help: 'Art. 37.3.b del Reglamento de los Servicios de Prevención (Real Decreto 39/1997).'});

/* 7 · razón de mortalidad estandarizada */
SIM.smr = {pinta(box) {
  const Sm = ini(lab('smr').sim, {o: 30, e: 20});
  box.innerHTML = `<h3>${ico('target')} ${esc(t('Cohorte laboral'))}</h3><div class="fa-ctl">${sl('smr', 'o', Sm.o, 0, 100, 1, t('Muertes observadas'))}</div><div class="fa-ctl">${sl('smr', 'e', Sm.e, 1, 60, 0.5, t('Muertes esperadas'))}</div><div id="sm-out" aria-live="polite"></div>`;
  const pinta = () => { const v = smr(Sm.o, Sm.e), [lo, hi] = icSmr(Sm.o, Sm.e), k = lo > 1 ? 'exceso' : hi < 1 ? 'defecto' : 'nada';
    $('sm-out').innerHTML = lectura([[t('Razón O / E'), dec(v, 2)], [t('Intervalo de confianza del 95 %'), dec(lo, 2) + '–' + dec(hi, 2)]]) + big(k === 'exceso' ? CL.rojo : k === 'defecto' ? CL.azul : CL.gris, L(LABS.smr.interp[k])) + `<p class="help">${esc(t('Intervalo exacto de Poisson (Breslow y Day, 1987).'))}</p>`; };
  enlaza('smr', box, () => { salida('smr', 'o', Sm.o); salida('smr', 'e', Sm.e); pinta(); }); pinta();
}};

/* 8 · enfoque pericial */
SIM.pericial = {pinta(box) {
  const P = LABS.pericial, Sm = ini(lab('pericial').sim, {i: 0, g: 0}), x = P.banco[Sm.i], y = P.banco2[Sm.g];
  box.innerHTML = `<h3>${ico('scale')} ${esc(t('Informe pericial'))}</h3>${fila(Sm, t('Hallazgo'), 'i', P.banco.map((b, j) => [j, L(b.txt)]))}${big(CL.azul, L(P.crit[x.k]))}<div class="fa-fb ok">${esc(L(x.por))}</div>
    ${fila(Sm, t('Secuela'), 'g', P.banco2.map((b, j) => [j, L(b.txt)]))}${big(CL.morado, L(P.grado[y.k]))}<div class="fa-fb ok">${esc(L(y.por))}</div><p class="help">${esc(t('Grados del art. 194 de la Ley General de la Seguridad Social; la calificación la decide el INSS o el juez.'))}</p>`;
  enlaza('pericial', box, () => {});
}};
