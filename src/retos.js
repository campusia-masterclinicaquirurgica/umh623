/* ══ Retos de los 8 laboratorios de umh623: se GENERAN y se CORRIGEN por código (lógica pura, sin DOM; se prueba en Node: tests/retos_test.cjs).
   Un reto guarda DATOS, no frases: el enunciado es una referencia a LABS[lab].retos[plantilla] y sus huecos ({0}, {1}…) son números,
   textos {es,en,pt} o plantillas anidadas {t, a}. La interfaz lo traduce al pintar, en el idioma del momento.
   Misma semilla → mismo reto (el profesorado puede reproducir cualquier variante). ══ */

/* semilla a partir de un texto (FNV-1a de 32 bits) */
function hashStr(s) { let h = 0x811c9dc5; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
const elige = (r, a) => a[Math.floor(r() * a.length)];
function mezcla(a, r) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
/* opción múltiple: la correcta y los distractores, mezclados; devuelve {opc, ok} */
function om(r, buena, malas) { const o = mezcla([buena, ...malas], r); return {opc: o, ok: o.indexOf(buena)}; }
const entre = (r, a, b, paso = 1) => a + Math.floor(r() * (Math.floor((b - a) / paso) + 1)) * paso;

/* formato de números dentro de los retos: cadenas ya con la coma o el punto de cada idioma, para que la interfaz no redondee */
const fx = (x, d = 1) => { const s = Number(x).toFixed(d); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };
const nfr = (x, d = 1) => Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : fx(x, d);
const sg = x => { const s = (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(2); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };
const num2 = x => { const s = String(+Number(x).toPrecision(6)); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };

/* plantillas de post-test de cada laboratorio (la «pre» es el reto de predicción, siempre el primero) */
const PLANTILLAS = {contingencia: ['contingencia', 'norma', 'afirma'], indices: ['incidencia', 'frecuencia', 'gravedad', 'afirma'], ruido: ['suma', 'diario', 'accion', 'afirma'], quimicos: ['diaria', 'indice', 'afirma'],
  calor: ['wbgt', 'formula', 'afirma'], vigilancia: ['tipo', 'obliga', 'quien', 'afirma'], smr: ['razon', 'esperadas', 'interpreta', 'afirma'], pericial: ['criterio', 'grado', 'afirma']};
/* tema del programa que trabaja cada plantilla */
const _T = (lab, tema) => Object.fromEntries(['pre', ...PLANTILLAS[lab]].map(p => [p, tema]));
const TEMA_PL = {contingencia: _T('contingencia', '1.1'), indices: _T('indices', '1.1'), ruido: _T('ruido', '2.1'), quimicos: _T('quimicos', '2.1'), calor: _T('calor', '2.1'), vigilancia: _T('vigilancia', '2.1'), smr: _T('smr', '3.1'), pericial: _T('pericial', '3.1')};

const tpl = (t, ...a) => ({t, a});                        // plantilla anidada: se rellena al pintar
const VF = v => v ? LABS.meta.vf.v : LABS.meta.vf.f;
function deBanco(r, banco, cats, n = 4, por = null) {
  const x = elige(r, banco), otras = mezcla(Object.keys(cats).filter(k => k !== String(x.k)), r).slice(0, n - 1);
  return {tipo: 'om', ...om(r, cats[x.k], otras.map(k => cats[k])), a: [x.txt], solA: [x.txt, cats[x.k], por ? x[por] : ''], clave: [cats[x.k]], data: {i: banco.indexOf(x), k: x.k}};
}
const deAfirma = (r, lista) => { const x = elige(r, lista); return {tipo: 'vf', ok: x.v, a: [x.txt], solA: [x.txt, VF(x.v), x.por], clave: [], data: {i: lista.indexOf(x)}}; };
const deDic = (r, dic, k, n = 4) => ({tipo: 'om', ...om(r, dic[k], mezcla(Object.keys(dic).filter(x => String(x) !== String(k)), r).slice(0, n - 1).map(x => dic[x])), clave: [dic[k]]});

const preDe = lab => r => { const O = LABS[lab].preOp; return {tipo: 'om', ...om(r, O[0], O.slice(1)), clave: [O[0]]}; };
const numR = (v, d, a, solA, unidad = '', tolAbs) => ({tipo: 'num', ok: v, tolAbs: tolAbs !== undefined ? tolAbs : 0.5 * 10 ** -d + 1e-9, unidad, a, solA, numeros: [v], data: {}});
const GEN = {
  contingencia: {
    pre: preDe('contingencia'),
    contingencia: r => deBanco(r, LABS.contingencia.banco, LABS.contingencia.cont, 4, 'por'),
    norma: r => { const N = LABS.contingencia.norma; return {...deDic(r, N, 'rd1299', 4), a: [], solA: [N.rd1299], data: {}}; },
    afirma: r => deAfirma(r, LABS.contingencia.afirma)
  },
  indices: {
    pre: preDe('indices'),
    incidencia: r => { const acc = elige(r, [3, 4, 6, 8, 12, 15]), tr = elige(r, [200, 250, 400, 500, 800]), v = redondea(indIncidencia(acc, tr), 1); return numR(v, 1, [acc, tr], [acc, tr, nfr(v)]); },
    frecuencia: r => { const acc = elige(r, [3, 4, 6, 8, 12, 15]), h = elige(r, [200000, 320000, 400000, 640000, 800000]), v = redondea(indFrecuencia(acc, h), 2); return numR(v, 2, [acc, h], [acc, h, nfr(v, 2)]); },
    gravedad: r => { const j = elige(r, [120, 240, 300, 450, 600]), h = elige(r, [200000, 320000, 400000, 640000, 800000]), v = redondea(indGravedad(j, h), 3); return numR(v, 3, [j, h], [j, h, nfr(v, 3)]); },
    afirma: r => deAfirma(r, LABS.indices.afirma)
  },
  ruido: {
    pre: preDe('ruido'),
    suma: r => { const L1 = entre(r, 80, 95), L2 = entre(r, 80, 95), v = redondea(sumaDb([L1, L2]), 1); return numR(v, 1, [L1, L2], [L1, L2, nfr(v)], 'dB(A)', 0.15); },
    diario: r => { const L = elige(r, [86, 88, 90, 92, 94, 96]), h = elige(r, [1, 2, 4, 6]), v = redondea(laeqD(L, h), 1); return numR(v, 1, [L, h], [L, h, nfr(v)], 'dB(A)', 0.15); },
    accion: r => { const L = elige(r, [76, 78, 81, 83, 84, 86, 86.5, 88, 90, 93]), k = accionRuido(L), A = LABS.ruido.acc; return {...deDic(r, A, k, 4), a: [nfr(L)], solA: [nfr(L), A[k]], data: {L, k}}; },
    afirma: r => deAfirma(r, LABS.ruido.afirma)
  },
  quimicos: {
    pre: preDe('quimicos'),
    diaria: r => { const c1 = elige(r, [10, 20, 40, 60, 80]), t1 = elige(r, [2, 3, 4]), c2 = elige(r, [5, 10, 20, 30]), t2 = elige(r, [1, 2, 3]), v = redondea(expDiaria([[c1, t1], [c2, t2]]), 2); return numR(v, 2, [c1, t1, c2, t2], [c1, t1, c2, t2, nfr(v, 2)], 'mg/m³'); },
    indice: r => { const vla = elige(r, [20, 50, 100, 200]), f = elige(r, [0.05, 0.08, 0.3, 0.6, 0.9, 1.2, 1.5, 2]), ed = redondea(vla * f, 2), I = ed / vla, k = I <= 0.1 ? 'bajo' : I <= 1 ? 'medio' : 'supera', N = LABS.quimicos.nivel;
      return {...deDic(r, N, k, 3), a: [nfr(ed, 2), vla], solA: [nfr(ed, 2), vla, nfr(redondea(I, 2), 2), N[k]], data: {ed, vla, k}}; },
    afirma: r => deAfirma(r, LABS.quimicos.afirma)
  },
  calor: {
    pre: preDe('calor'),
    wbgt: r => { const C = LABS.calor, sol = r() < 0.5, tnw = entre(r, 20, 28), tg = tnw + entre(r, 5, 20), ta = tnw + entre(r, 3, 10), v = redondea(wbgt(tnw, tg, ta, sol), 1);
      return {...numR(v, 1, [C.lugar[sol ? 'ext' : 'int'], tnw, tg, ta], [C.lugar[sol ? 'ext' : 'int'], tnw, tg, ta, fx(v, 1)], '°C', 0.06), data: {sol}}; },
    formula: r => { const C = LABS.calor, sol = r() < 0.5, k = sol ? 'ext' : 'int'; return {...deDic(r, C.form, k, 4), a: [C.lugar[k]], solA: [C.lugar[k], C.form[k]], data: {sol}}; },
    afirma: r => deAfirma(r, LABS.calor.afirma)
  },
  vigilancia: {
    pre: preDe('vigilancia'),
    tipo: r => deBanco(r, LABS.vigilancia.banco, LABS.vigilancia.tipo, 3, 'por'),
    obliga: r => deBanco(r, LABS.vigilancia.banco2, LABS.vigilancia.obl, 3, 'por'),
    quien: r => { const Q = LABS.vigilancia.quien; return {...deDic(r, Q, 'apt', 4), a: [], solA: [Q.apt], data: {}}; },
    afirma: r => deAfirma(r, LABS.vigilancia.afirma)
  },
  smr: {
    pre: preDe('smr'),
    razon: r => { const o = elige(r, [8, 12, 15, 20, 30, 45]), e = elige(r, [10, 12.5, 16, 20, 25]), v = redondea(smr(o, e), 2); return numR(v, 2, [o, nfr(e)], [o, nfr(e), nfr(v, 2)]); },
    esperadas: r => { const py = [elige(r, [2000, 3000, 4000]), elige(r, [1500, 2500, 3500]), elige(r, [500, 1000, 1500])], ts = [elige(r, [1, 2]), elige(r, [4, 5, 6]), elige(r, [10, 12, 15])], v = redondea(esperados(ts, py) / 1000, 2);
      return numR(v, 2, [...py, ...ts], [...py, ...ts, nfr(v, 2)]); },
    interpreta: r => { const [o, e] = elige(r, [[30, 20], [45, 30], [12, 10], [8, 10], [20, 18], [10, 20], [15, 30], [60, 40]]), [lo, hi] = icSmr(o, e), k = lo > 1 ? 'exceso' : hi < 1 ? 'defecto' : 'nada', I = LABS.smr.interp;
      const a = [o, e, fx(o / e, 2), fx(lo, 2), fx(hi, 2)]; return {...deDic(r, I, k, 4), a, solA: [...a, I[k]], data: {o, e, k}}; },
    afirma: r => deAfirma(r, LABS.smr.afirma)
  },
  pericial: {
    pre: preDe('pericial'),
    criterio: r => deBanco(r, LABS.pericial.banco, LABS.pericial.crit, 4, 'por'),
    grado: r => deBanco(r, LABS.pericial.banco2, LABS.pericial.grado, 4, 'por'),
    afirma: r => deAfirma(r, LABS.pericial.afirma)
  }
};

/* reto completo a partir de laboratorio, plantilla y semilla */
function nuevoReto(lab, pl, seed) {
  const s = seed >>> 0, g = GEN[lab][pl](prng(s), s);
  return {id: `${lab}.${pl}#${s}`, lab, pl, seed: s, pre: pl === 'pre', tema: g.tema || TEMA_PL[lab][pl], tipo: g.tipo, a: g.a || [], opc: g.opc, ok: g.ok,
    tolAbs: g.tolAbs, tolRel: g.tolRel, unidad: g.unidad || '', pares: g.pares, orden: g.orden, pistaA: g.pistaA || g.a || [], solA: g.solA || g.a || [],
    clave: g.clave || [], numeros: g.numeros || [], data: g.data || {}};
}
/* corrección: el código decide; devuelve si es correcta y la puntuación con la penalización del programa (para el simulacro) */
function corrige(reto, resp) { const p = puntuaItem(reto, resp); return {ok: p === 1, p}; }

/* siguiente plantilla dentro de un laboratorio: primero las que tocan repaso (Leitner), luego la caja más baja y la más antigua;
   nunca la misma dos veces seguidas (práctica intercalada). Devuelve también el motivo, para enseñarlo. */
function eligePlantilla(lab, cajas, ultima, ahora = Date.now()) {
  const pls = PLANTILLAS[lab], est = pls.map((pl, i) => { const c = cajas[lab + '.' + pl]; return {pl, i, nueva: !c, toca: tocaRepasar(c, ahora), caja: c ? c.caja : 0, ts: c ? c.ts : 0}; });
  const cand = est.filter(e => e.pl !== ultima || pls.length === 1);
  cand.sort((a, b) => (b.toca - a.toca) || (a.caja - b.caja) || (a.ts - b.ts) || (a.i - b.i));
  const e = cand[0]; return {pl: e.pl, motivo: e.nueva ? 'nueva' : e.toca ? 'toca_repaso' : 'menor_caja'};
}
/* repasos pendientes en todos los laboratorios (plantillas ya vistas a las que les toca según su caja) */
const pendientesRepaso = (cajas, ahora = Date.now()) => Object.keys(cajas).filter(k => tocaRepasar(cajas[k], ahora)).sort((a, b) => cajas[a].caja - cajas[b].caja || cajas[a].ts - cajas[b].ts);

/* pre/post por laboratorio: pre = reto de predicción; post = primeros 3 retos de práctica. Solo cuentan los laboratorios con los dos. */
function prePost(labs) {
  const pares = Object.keys(labs || {}).map(k => labs[k]).filter(l => l && l.pre && l.post && l.post.length).map(l => ({pre: l.pre.ok ? 1 : 0, post: media(l.post.slice(0, 3).map(x => x.ok ? 1 : 0))}));
  if (!pares.length) return {n: 0, pre: null, post: null, g: null};
  const pre = media(pares.map(x => x.pre)), post = media(pares.map(x => x.post));
  return {n: pares.length, pre: redondea(pre * 100, 0), post: redondea(post * 100, 0), g: gananciaNorm(pre * 100, post * 100, 100)};
}

/* ── registro exportado y panel del profesorado ── */
const ESQUEMA = 'umh623-registro';
const DICCIONARIO = [
  ['esquema', 'texto', 'Siempre «umh623-registro»'], ['version', 'entero', 'Versión del formato'], ['app', 'texto', 'Identificador de la app (umh623)'],
  ['pid', 'texto', 'Seudónimo aleatorio creado en el navegador; no identifica a la persona'], ['dia', 'fecha', 'Día de la exportación (AAAA-MM-DD), sin hora'], ['idioma', 'texto', 'Idioma de la interfaz (es, en, pt)'],
  ['eventos[].t', 'entero', 'Segundos desde el primer evento registrado'], ['eventos[].v', 'texto', 'Tipo: respuesta, pista, solucion, tutor, explicacion, experimento, casos (descarga de los casos clínicos), simulacro (simulacro de test terminado)'],
  ['eventos[].lab', 'texto', 'Laboratorio (contingencia, indices, ruido, quimicos, calor, vigilancia, smr, pericial)'], ['eventos[].pl', 'texto', 'Plantilla del reto (pre = predicción)'],
  ['eventos[].tema', 'texto', 'Tema del programa (1.1–3.1)'], ['eventos[].ok', 'lógico', 'Respuesta correcta (solo en «respuesta»)'], ['eventos[].pre', 'lógico', 'Es el reto de predicción (pre-test)'],
  ['eventos[].ms', 'entero', 'Milisegundos desde que se mostró el reto hasta la respuesta'], ['eventos[].pistas', 'entero', 'Pistas vistas antes de responder'],
  ['eventos[].conf', 'entero', 'Confianza declarada en la predicción (1 = poca, 3 = mucha)'], ['eventos[].conceptos', 'entero', 'Conceptos clave detectados en la explicación (no se exporta el texto salvo que la persona lo marque)'],
  ['eventos[].texto', 'texto', 'Solo si la persona lo autoriza: texto de su explicación'], ['eventos[].n', 'entero', 'En «busqueda», resultados que dio PubMed (no se exporta la ecuación); en «informe», ecuaciones incluidas; en «proyecto» e «importa617», apartados'], ['resumen.pre', 'número', '% de acierto en las predicciones (laboratorios con pre y post)'],
  ['resumen.post', 'número', '% de acierto en los 3 primeros retos de práctica de esos laboratorios'], ['resumen.g', 'número', 'Ganancia normalizada de Hake: (post − pre) / (100 − pre)'],
  ['resumen.dominio', 'objeto', 'Probabilidad de dominio (BKT con olvido) por tema al exportar']
];
function validaRegistro(j) { return !!(j && j.esquema === ESQUEMA && Array.isArray(j.eventos) && typeof j.pid === 'string'); }
const pearson = (x, y) => { const n = x.length; if (n < 3) return null; const mx = media(x), my = media(y); let sxy = 0, sx = 0, sy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; } return sx && sy ? redondea(sxy / Math.sqrt(sx * sy), 2) : null; };
/* agrega los registros de varios estudiantes: dificultad (p) y discriminación (correlación ítem-resto) por plantilla, dominio por tema y propuestas */
function agrega(regs) {
  const ok = regs.filter(validaRegistro), por = {}, est = [];
  ok.forEach(j => { const resp = j.eventos.filter(e => e.v === 'respuesta'), m = {}; resp.forEach(e => { const k = e.lab + '.' + e.pl; (m[k] = m[k] || []).push(e.ok ? 1 : 0); }); est.push({m, todos: resp.map(e => e.ok ? 1 : 0)}); });
  const claves = [...new Set(est.flatMap(e => Object.keys(e.m)))].sort();
  claves.forEach(k => {
    const con = est.filter(e => e.m[k]), it = con.map(e => media(e.m[k])), resto = con.map(e => { const o = Object.keys(e.m).filter(x => x !== k).flatMap(x => e.m[x]); return o.length ? media(o) : null; });
    const v = it.map((x, i) => [x, resto[i]]).filter(x => x[1] !== null);
    por[k] = {n: con.length, intentos: con.reduce((s, e) => s + e.m[k].length, 0), p: con.length ? redondea(media(it), 2) : null, disc: pearson(v.map(x => x[0]), v.map(x => x[1]))};
  });
  const res = ok.map(j => j.resumen || {}), num = a => a.filter(x => typeof x === 'number');
  const dom = {}; ok.forEach(j => Object.entries((j.resumen || {}).dominio || {}).forEach(([t, p]) => (dom[t] = dom[t] || []).push(p)));
  const domM = {}; Object.keys(dom).sort().forEach(t => domM[t] = redondea(media(dom[t]), 2));
  const propuestas = [];
  Object.entries(por).forEach(([k, x]) => {
    if (x.n >= 3 && x.p !== null && x.p < 0.3) propuestas.push({tipo: 'dificil', k, v: x.p});
    if (x.n >= 5 && x.p !== null && x.p > 0.95) propuestas.push({tipo: 'facil', k, v: x.p});
    if (x.n >= 5 && x.disc !== null && x.disc < 0.1) propuestas.push({tipo: 'discrimina', k, v: x.disc});
  });
  Object.entries(domM).forEach(([t, p]) => { if (dom[t].length >= 3 && p < 0.4) propuestas.push({tipo: 'tema', k: t, v: p}); });
  const pre = num(res.map(x => x.pre)), post = num(res.map(x => x.post)), g = num(res.map(x => x.g));
  return {n: ok.length, descartados: regs.length - ok.length, pre: pre.length ? redondea(media(pre), 1) : null, post: post.length ? redondea(media(post), 1) : null,
    g: g.length ? redondea(media(g), 2) : null, nG: g.length, items: por, dominio: domM, propuestas};
}

/* ¿un labs.json cargado por el profesorado tiene la misma forma que el original? (mismas claves y textos en los tres idiomas) */
function validaLabs(nuevo, base = LABS) {
  const errores = [];
  const recorre = (a, b, ruta) => {
    if (errores.length > 20) return;
    if (b && typeof b === 'object' && !Array.isArray(b) && 'es' in b && typeof b.es === 'string') {
      ['es', 'en', 'pt'].forEach(l => { if (!a || typeof a[l] !== 'string' || !a[l].trim()) errores.push(ruta + '.' + l); });
      const hu = s => [...new Set(String(s).match(/\{\d+\}/g) || [])].sort().join();
      if (a && ['es', 'en', 'pt'].some(l => typeof a[l] === 'string' && a[l].trim() && hu(a[l]) !== hu(b.es))) errores.push(ruta + ' {n}'); return;
    }
    if (Array.isArray(b)) { if (!Array.isArray(a) || a.length !== b.length) { errores.push(ruta + '[]'); return; } b.forEach((x, i) => recorre(a[i], x, ruta + '[' + i + ']')); return; }
    if (b && typeof b === 'object') { if (!a || typeof a !== 'object') { errores.push(ruta); return; } Object.keys(b).forEach(k => recorre(a[k], b[k], ruta ? ruta + '.' + k : k)); return; }
    if (typeof a !== typeof b) errores.push(ruta);
  };
  recorre(nuevo, base, ''); return errores;
}

if (typeof module !== 'undefined') module.exports = {hashStr, mezcla, om, PLANTILLAS, TEMA_PL, GEN, nuevoReto, corrige, eligePlantilla, pendientesRepaso, prePost, ESQUEMA, DICCIONARIO, validaRegistro, agrega, validaLabs, pearson};
