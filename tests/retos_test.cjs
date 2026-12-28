/* Pruebas de los retos, de los cálculos del núcleo, de las referencias y del panel:  node tests/retos_test.cjs */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = ['curriculum.js', 'labs.js', 'nucleo.js', 'retos.js', 'casos.js'].map(f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8')).join('\n;\n');
const ctx = vm.createContext({module: {exports: {}}, Math, Number, String, JSON, Object, Array, Set, Date, isFinite, Infinity, NaN, parseFloat, Error, console});
vm.runInContext(src + '\n;globalThis.X = {LABS, MISIONES, TEMAS, RA, CURSO, REFS, PLANTILLAS, TEMA_PL, nuevoReto, corrige, esPregunta, validaLabs, agrega, prePost, ESQUEMA, indIncidencia, indFrecuencia, indGravedad, sumaDb, laeqD, accionRuido, expDiaria, indiceExp, wbgt, smr, esperados, icSmr, preguntasSimulacro, notaSimulacro, puntoSim};', ctx);
const X = ctx.X; let fallos = 0; const ok = (c, m) => { if (!c) fallos++; console.log(c ? '✓' : '✕', m); };
const rt = (x, l) => x === null || x === undefined ? '' : typeof x === 'number' ? String(x) : typeof x === 'string' ? x : Array.isArray(x) ? x.map(y => rt(y, l)).join(' · ') : x.j ? x.j.map(y => rt(y, l)).join('; ') : x.t ? fill(x.t[l], x.a, l) : x[l] !== undefined ? x[l] : JSON.stringify(x);
const fill = (s, a, l) => String(s).replace(/\{(\d+)\}/g, (m, i) => a && a[+i] !== undefined ? rt(a[+i], l) : m);
const labs = Object.keys(X.PLANTILLAS), temas = new Set(X.TEMAS.map(t => t.id)), P = [], N = 300; let total = 0;
ok(labs.length === 8 && labs.every(l => X.MISIONES.some(m => m.id === l)), 'ocho laboratorios, uno por misión');
for (const lab of labs) {
  ok(JSON.stringify(Object.keys(X.LABS[lab].retos).sort()) === JSON.stringify(['pre', ...X.PLANTILLAS[lab]].sort()), lab + ': cada plantilla tiene textos y viceversa');
  for (const pl of ['pre', ...X.PLANTILLAS[lab]]) for (let s = 1; s <= N; s++) {
    total++; const r = X.nuevoReto(lab, pl, s * 7919), T = X.LABS[lab].retos[pl], q = m => P.push(`${lab}.${pl}#${s} ${m}`);
    if (JSON.stringify(r) !== JSON.stringify(X.nuevoReto(lab, pl, s * 7919))) q('no determinista');
    if (!temas.has(r.tema) || !X.MISIONES.find(m => m.id === lab).temas.includes(r.tema)) q('tema ' + r.tema);
    for (const l of ['es', 'en', 'pt']) for (const tx of [fill(T.enun[l], r.a, l), fill(T.sol[l], r.solA, l), ...T.pistas.map(p => fill(p[l], r.pistaA, l)), ...(r.opc || []).map(o => rt(o, l))]) if (!tx || /\{\d\}|undefined|NaN|\[object/.test(tx)) q(l + ' hueco: ' + tx);
    if (r.tipo === 'om') { if (new Set(r.opc.map(o => rt(o, 'es'))).size !== r.opc.length) q('opciones repetidas'); if (r.opc.length < 3) q('pocas opciones'); if (!X.corrige(r, r.ok).ok) q('correcta no pasa'); r.opc.forEach((_o, i) => { if (i !== r.ok && X.corrige(r, i).ok) q('mala pasa'); }); }
    else if (r.tipo === 'vf') { if (!X.corrige(r, r.ok).ok || X.corrige(r, !r.ok).ok) q('vf'); }
    else if (!isFinite(r.ok) || !X.corrige(r, String(r.ok).replace('.', ',')).ok || X.corrige(r, r.ok * 1.2 + 3).ok) q('num ' + r.ok);
  }
}
ok(!P.length, `${total} retos generados: deterministas, sin huecos en 3 idiomas, la correcta pasa y las demás no`); P.slice(0, 12).forEach(x => console.log('   ', x));
/* la posición de la correcta no delata la respuesta */
const pos = [0, 0, 0, 0]; for (let s = 1; s < 800; s++) pos[X.nuevoReto('pericial', 'criterio', s * 31).ok]++; ok(Math.min(...pos) > 140, 'la correcta se reparte entre las cuatro posiciones: ' + pos);
/* cálculos del núcleo contra valores hechos a mano */
ok(X.indIncidencia(12, 400) === 3000 && X.indFrecuencia(6, 400000) === 15 && X.indGravedad(300, 600000) === 0.5, 'índices de incidencia, frecuencia y gravedad (NTP 1211)');
ok(Math.abs(X.sumaDb([85, 85]) - 88.0103) < 1e-3 && Math.abs(X.laeqD(88, 4) - 84.9897) < 1e-3 && ['bajo', 'inferior', 'superior', 'limite'].join() === [79, 82, 86, 90].map(X.accionRuido).join(), 'ruido: suma de niveles, LAeq,d y valores de acción 80/85/87');
ok(X.expDiaria([[100, 4], [0, 4]]) === 50 && X.indiceExp(50, 100) === 0.5, 'agentes químicos: exposición diaria y su índice');
ok(Math.abs(X.wbgt(24, 34, 30, false) - 27) < 1e-9 && Math.abs(X.wbgt(25, 35, 30, true) - 27.5) < 1e-9, 'WBGT interior y con sol');
const ic = X.icSmr(30, 20); ok(X.smr(30, 20) === 1.5 && Math.abs(ic[0] - 1.0120) < 1e-3 && Math.abs(ic[1] - 2.1413) < 1e-3 && Math.abs(X.esperados([2, 5], [3000, 2000]) - 16000) < 1e-9, 'razón de mortalidad estandarizada con IC exacto de Poisson');
const qs = X.preguntasSimulacro(12345), R = {}; qs.forEach((q, i) => { if (i < 15) R[i] = q.ok; else if (i < 18) R[i] = q.tipo === 'vf' ? !q.ok : (q.ok + 1) % q.opc.length; });
const n = X.notaSimulacro(qs, R);
ok(qs.length === 20 && qs.every(q => q.tipo === 'om' || q.tipo === 'vf') && JSON.stringify(X.preguntasSimulacro(12345).map(q => q.id)) === JSON.stringify(qs.map(q => q.id)) && n.ac === 15 && n.fa === 3 && n.bl === 2 && Math.abs(n.nota - 7) < 1e-9, 'test: 20 preguntas deterministas; 15 aciertos, 3 fallos (−1/3) y 2 en blanco dan un 7');
/* panel */
ok(X.validaLabs(JSON.parse(JSON.stringify(X.LABS))).length === 0, 'labs.json original válido'); const roto = JSON.parse(JSON.stringify(X.LABS)); roto.ruido.retos.suma.enun.en = 'x'; ok(X.validaLabs(roto).length > 0, 'labs.json sin huecos se rechaza');
const reg = {esquema: X.ESQUEMA, pid: 'a', eventos: [{v: 'respuesta', lab: 'fuentes', pl: 'pre', ok: true}], resumen: {pre: 50, post: 80, g: 0.6, dominio: {'1.1': 0.5}}}; const A = X.agrega([reg, reg, {x: 1}]); ok(A.n === 2 && A.descartados === 1 && A.post === 80, 'agregación de registros');
ok(X.RA.length === 4 && X.RA.every(r => r.literal) && X.TEMAS.every(t => X.MISIONES.some(m => m.temas.includes(t.id))), 'los 4 objetivos literales y todos los temas tienen laboratorio');
console.log(fallos ? fallos + ' FALLOS' : 'Todo correcto'); process.exit(fallos ? 1 : 0);
