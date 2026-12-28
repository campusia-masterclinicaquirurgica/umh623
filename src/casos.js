/* ══ umh623 · «Mis casos» y «Test de 4 opciones». La guía evalúa solo con un test de 30 preguntas de cuatro opciones y una correcta, con penalización por error,
   y usa el estudio de casos como metodología. Un caso por tipo (accidente de trabajo, enfermedad profesional, vigilancia de la salud y valoración pericial).
   Se guarda en este navegador; las comprobaciones son de forma y la nota la pone el profesorado. ══ */
const TIPOS_CASO = {
  at: {n: _('Accidente de trabajo', 'Occupational accident', 'Acidente de trabalho'),
    fict: _('Caso ficticio: un mozo de almacén de 42 años nota un dolor lumbar brusco al levantar una caja de 30 kg a las 11 de la mañana. Sigue trabajando con dolor y a los dos días acude a la mutua, que lo remite al médico de cabecera como enfermedad común. Tiene una resonancia de hace tres años con una protrusión discal L4-L5.', 'Fictional case: a 42-year-old warehouse worker feels sudden low back pain lifting a 30 kg box at 11 a.m. He keeps working in pain and two days later goes to the mutual insurer, which refers him to his GP as a common illness. He has an MRI from three years ago showing an L4-L5 disc protrusion.', 'Caso fictício: um operador de armazém de 42 anos sente uma dor lombar súbita ao levantar uma caixa de 30 kg às 11 da manhã. Continua a trabalhar com dor e dois dias depois vai à mútua, que o remete ao médico de família como doença comum. Tem uma ressonância de há três anos com uma protrusão discal L4-L5.')},
  ep: {n: _('Enfermedad profesional', 'Occupational disease', 'Doença profissional'),
    fict: _('Caso ficticio: una peluquera de 35 años presenta desde hace un año eccema en las manos que mejora en vacaciones y empeora con los tintes. Las pruebas epicutáneas son positivas a parafenilendiamina. Nunca se ha comunicado como enfermedad profesional.', 'Fictional case: a 35-year-old hairdresser has had hand eczema for a year that improves on holiday and worsens with dyes. Patch tests are positive to para-phenylenediamine. It has never been reported as an occupational disease.', 'Caso fictício: uma cabeleireira de 35 anos apresenta há um ano eczema nas mãos que melhora nas férias e piora com as tintas. Os testes epicutâneos são positivos à parafenilenodiamina. Nunca foi comunicado como doença profissional.')},
  vig: {n: _('Vigilancia de la salud', 'Health surveillance', 'Vigilância da saúde'),
    fict: _('Caso ficticio: en una carpintería, la evaluación de riesgos da un nivel diario equivalente de 88 dB(A) en la sierra y de 82 dB(A) en el montaje. Hay polvo de madera dura. Diez trabajadores; tres no quieren hacerse el reconocimiento médico y el gerente pide ver las audiometrías.', 'Fictional case: in a joinery, the risk assessment gives a daily equivalent level of 88 dB(A) at the saw and 82 dB(A) in assembly. There is hardwood dust. Ten workers; three do not want the medical examination and the manager asks to see the audiograms.', 'Caso fictício: numa carpintaria, a avaliação de riscos dá um nível diário equivalente de 88 dB(A) na serra e de 82 dB(A) na montagem. Há pó de madeira dura. Dez trabalhadores; três não querem fazer o exame médico e o gerente pede para ver as audiometrias.')},
  per: {n: _('Valoración pericial', 'Expert assessment', 'Avaliação pericial'),
    fict: _('Caso ficticio: un soldador de 58 años con 30 años de oficio tiene una hipoacusia neurosensorial bilateral con caída en 4 kHz. Fuma, tiene diabetes y practicó caza durante años. Reclama que se reconozca como enfermedad profesional y una incapacidad permanente.', 'Fictional case: a 58-year-old welder with 30 years in the trade has bilateral sensorineural hearing loss with a 4 kHz notch. He smokes, has diabetes and hunted for years. He claims recognition as an occupational disease and a permanent disability.', 'Caso fictício: um soldador de 58 anos com 30 anos de ofício tem uma hipoacusia neurossensorial bilateral com queda nos 4 kHz. Fuma, tem diabetes e praticou caça durante anos. Reclama o reconhecimento como doença profissional e uma incapacidade permanente.')}
};
const SECC_CASO = [
  ['pres', 'Caso', 'Puesto, tareas, antigüedad y qué ha pasado.', 40],
  ['diag', 'Exposición y riesgo', 'A qué agentes o condiciones está expuesto, cuánto y durante cuánto tiempo; qué dice la evaluación de riesgos.', 40],
  ['estadio', 'Diagnóstico y contingencia', 'Diagnóstico clínico y si es accidente de trabajo, enfermedad profesional o contingencia común, con la norma que lo apoya.', 30],
  ['comite', 'Actuación asistencial y preventiva', 'Qué hace el servicio de prevención o la mutua: tratamiento, comunicación, vigilancia de la salud y medidas en el puesto.', 60],
  ['seg', 'Valoración pericial', 'Criterios de causalidad, estado anterior, secuelas y su repercusión laboral.', 40],
  ['refs', 'Bibliografía', 'Una referencia por línea: normas, notas técnicas y guías que apoyan tu respuesta.', 0]
];
function chkCaso(X) {
  const refs = String(X.refs || '').split('\n').filter(l => l.trim().length > 15).length;
  return [...SECC_CASO.filter(s => s[3]).map(([k, n, , m]) => [wcnt(X[k]) >= m, t('{0}: al menos {1} palabras', t(n), m)]), [refs >= 2, t('Al menos dos referencias')]];
}
function pintaCasos() {
  const S0 = S.casos || (S.casos = {tipo: 'at', d: {at: {}, ep: {}, vig: {}, per: {}}}), box = $('casoBox'), X = S0.d[S0.tipo], TC = TIPOS_CASO[S0.tipo];
    box.innerHTML = `<p>${esc(t('La guía trabaja con estudio de casos. Prepara aquí uno de cada tipo, de la exposición a la valoración pericial.'))}</p>
    <div class="fa-ctl"><span>${esc(t('Tipo de caso'))}</span>${segB('tipo', Object.keys(TIPOS_CASO).map(k => [k, L(TIPOS_CASO[k].n)]), S0.tipo, t('Tipo de caso'))}</div>
    <details class="fa-det"><summary>${esc(t('¿Aún no tienes un caso? Practica con uno ficticio'))}</summary><p class="fa-pre-w">${esc(L(TC.fict))}</p><button class="btn btn-ghost btn-sm" type="button" id="csFict">${esc(t('Usar este caso para practicar'))}</button></details>
    ${SECC_CASO.map(([k, n, ayuda]) => `<div class="field"><label for="cs-${k}">${esc(t(n))}</label><p class="help">${esc(t(ayuda))}</p><textarea class="fa-ta" id="cs-${k}" data-f="${k}" rows="${k === 'comite' ? 6 : 3}">${esc(X[k] || '')}</textarea></div>`).join('')}
    <div id="csChk" role="status"></div><div class="actions"><button class="btn btn-primary" type="button" id="csWord">${ico('download')}${esc(t('Descargar los cuatro casos en Word'))}</button></div>
    <p class="help">${esc(t('Las comprobaciones son de forma. Los casos ficticios sirven para practicar; la guía evalúa con el test.'))}</p>`;
  const chk = () => { const C = chkCaso(X); $('csChk').innerHTML = `<p class="help">${esc(t('{0} de {1} comprobaciones', C.filter(c => c[0]).length, C.length))}</p><ul class="fa-tareas">${C.map(([ok, txt]) => `<li class="${ok ? 'v-bien' : ''}">${ok ? '✓' : '○'} ${esc(txt)}</li>`).join('')}</ul>`; }; chk();
  box.querySelectorAll('button[data-k="tipo"]').forEach(b => b.onclick = () => { S0.tipo = b.dataset.v; guarda(); pintaCasos(); box.querySelector(`button[data-k="tipo"][data-v="${S0.tipo}"]`).focus(); });
  box.querySelectorAll('[data-f]').forEach(i => i.oninput = () => { X[i.dataset.f] = i.value; guarda(); chk(); });
  $('csFict').onclick = () => { if (String(X.pres || '').trim()) return toast(t('El caso ya tiene texto: bórralo si quieres usar el ficticio.'), 6000); X.pres = L(TC.fict); $('cs-pres').value = X.pres; guarda(); chk(); toast(t('Caso ficticio puesto')); };
  $('csWord').onclick = async () => {
    const pend = '*' + t('Pendiente') + '*', md0 = Object.keys(TIPOS_CASO).map(k => { const Y = S0.d[k]; return `## ${t('Caso')}: ${L(TIPOS_CASO[k].n).toLowerCase()}\n\n` + SECC_CASO.map(([s, n]) => `### ${t(n)}\n\n${String(Y[s] || '').trim() || pend}`).join('\n\n'); }).join('\n\n');
    dl('umh623_casos.docx', await wordDeMarkdown(md0, {titulo: t('Mis casos'), kicker: 'UMH 623', pie: 'umh623 · UMH 623'}), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    registro({v: 'casos', n: Object.values(S0.d).filter(Y => chkCaso(Y).every(c => c[0])).length});
  };
}

/* ── TEST DE RESPUESTA MÚLTIPLE: 20 preguntas de los ocho laboratorios; acierto +1, fallo −1/3 (por cada tres errores se resta un acierto, como dice la guía), en blanco 0; nota sobre 10 ── */
const N_SIM = 20;
function preguntasSimulacro(seed) {
  const r = prng(seed), pool = [];
  MISIONES.forEach(m => ['pre', ...PLANTILLAS[m.id]].forEach(pl => pool.push([m.id, pl])));
  const out = []; let k = 0;
  while (out.length < N_SIM && k < 400) { const [lab, pl] = pool[Math.floor(r() * pool.length)], q = nuevoReto(lab, pl, Math.floor(r() * 1e9)); k++;
    if ((q.tipo === 'om' || q.tipo === 'vf') && !out.some(x => x.pl === q.pl && JSON.stringify(x.a) === JSON.stringify(q.a))) out.push(q); }
  return out;
}
const puntoSim = (q, resp) => resp === undefined || resp === null ? 0 : (q.tipo === 'vf' ? resp === q.ok : resp === q.ok) ? 1 : -1 / 3;
function notaSimulacro(qs, R) { const ac = qs.filter((q, i) => puntoSim(q, R[i]) === 1).length, resp = qs.filter((q, i) => R[i] !== undefined && R[i] !== null).length; return {ac, fa: resp - ac, bl: qs.length - resp, nota: Math.max(0, (ac - (resp - ac) / 3) / qs.length * 10)}; }
function pintaSimulacro() {
  const X = S.simul || (S.simul = {seed: 0, R: {}, fin: false}), box = $('simBox');
  if (!X.seed) { box.innerHTML = `<p>${esc(t('20 preguntas de los ocho laboratorios. Cada acierto suma 1; cada fallo resta 1/3 (tres fallos anulan un acierto) y en blanco no cuenta. Nota sobre 10.'))}</p><p class="help">${esc(t('En la asignatura, el test tiene 30 preguntas de 4 opciones y es toda la nota; aquí las preguntas tienen de 2 a 4.'))}</p><div class="actions"><button class="btn btn-primary" type="button" id="simEmp">${esc(t('Empezar un test'))}</button></div>`;
    $('simEmp').onclick = () => { X.seed = Math.floor(Math.random() * 1e9) + 1; X.R = {}; X.fin = false; guarda(); pintaSimulacro(); }; return; }
  const qs = preguntasSimulacro(X.seed), V = LABS.meta.vf;
  const ops = (q, i) => q.tipo === 'vf' ? [[true, V.v], [false, V.f]] : q.opc.map((o, j) => [j, o]);
  box.innerHTML = `${X.fin ? (() => { const n = notaSimulacro(qs, X.R); return `<div class="fa-big" style="--c:${n.nota >= 5 ? '#2B7157' : '#BD2A34'}" aria-live="polite">${esc(t('Nota: {0} sobre 10', dec(n.nota, 2)))}</div><p class="help">${esc(t('{0} aciertos, {1} fallos y {2} en blanco.', n.ac, n.fa, n.bl))}</p>`; })() : `<p class="help">${esc(t('Contestadas: {0} de {1}', Object.keys(X.R).length, qs.length))}</p>`}
    <ol class="fa-sim">${qs.map((q, i) => `<li><p>${esc(enunciado(q))}</p><div class="fa-opc" role="group" aria-label="${esc(t('Pregunta {0}', i + 1))}">${ops(q, i).map(([v, o], j) => { const sel = X.R[i] === v, bien = X.fin && v === q.ok; return `<button type="button" data-q="${i}" data-v="${v}" aria-pressed="${sel}" ${X.fin ? 'disabled' : ''} class="${bien ? 'fa-bien' : X.fin && sel ? 'fa-mal' : ''}"><span class="fa-let">${'ABCDE'[j]}</span><span>${esc(cap(rt(o)))}</span></button>`; }).join('')}</div>${X.fin ? `<p class="help">${esc(solucion(q))}</p>` : ''}</li>`).join('')}</ol>
    <div class="actions">${X.fin ? `<button class="btn btn-primary" type="button" id="simOtro">${esc(t('Hacer otro test'))}</button>` : `<button class="btn btn-primary" type="button" id="simFin">${esc(t('Terminar y corregir'))}</button>`}</div>`;
  box.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const i = +b.dataset.q, v = b.dataset.v === 'true' ? true : b.dataset.v === 'false' ? false : +b.dataset.v; X.R[i] = X.R[i] === v ? null : v; if (X.R[i] === null) delete X.R[i]; guarda(); pintaSimulacro(); box.querySelector(`[data-q="${i}"][data-v="${b.dataset.v}"]`).focus(); });
  if ($('simFin')) $('simFin').onclick = () => { X.fin = true; guarda(); registro({v: 'simulacro', n: Math.round(notaSimulacro(qs, X.R).nota * 100) / 100}); pintaSimulacro(); window.scrollTo(0, 0); };
  if ($('simOtro')) $('simOtro').onclick = () => { X.seed = Math.floor(Math.random() * 1e9) + 1; X.R = {}; X.fin = false; guarda(); pintaSimulacro(); };
}
