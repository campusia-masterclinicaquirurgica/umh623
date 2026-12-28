"""Prueba de la interfaz de umh623 con Chromium e IA simulada:
AXE=/ruta/axe.min.js python3 tests/smoke_test.py [carpeta_capturas]"""
import asyncio, json, os, pathlib, sys, zipfile
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from forja_test import Harness
ROOT = pathlib.Path(__file__).resolve().parent.parent; CAP = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
AXE = pathlib.Path(os.environ.get('AXE', '/tmp/ax/node_modules/axe-core/axe.min.js')); LABS = ['contingencia', 'indices', 'ruido', 'quimicos', 'calor', 'vigilancia', 'smr', 'pericial']; ok = True
def check(n, c, x=''):
    global ok; ok &= bool(c); print('✓' if c else '✕', n, x if not c else '')
FUGA = ''
EXPL = {'contingencia': 'El accidente de trabajo es una lesión con ocasión o por consecuencia del trabajo; la enfermedad profesional exige agente y actividad del cuadro del Real Decreto 1299; cambian las prestaciones.',
  'indices': 'La incidencia divide por trabajadores por 100.000; la frecuencia por millón de horas trabajadas; la gravedad cuenta jornadas perdidas; así se pueden comparar empresas de distinto tamaño.',
  'ruido': 'La escala es logarítmica: dos fuentes iguales suman 3 dB; la mitad de tiempo baja 3 dB; los valores de acción son 80 y 85, y a partir de ahí protectores y audiometría.',
  'quimicos': 'Es una media ponderada a 8 horas; se compara con el valor límite VLA; el índice es el cociente; si supera hay que tomar medidas y repetir la medición.',
  'calor': 'La humedad dificulta el sudor y la evaporación; el globo mide la radiación; con sol al exterior se usa otra fórmula con el aire; el límite depende del metabolismo.',
  'vigilancia': 'Es voluntaria con excepciones; hay reconocimiento inicial, periódico y tras ausencia por salud; es confidencial y el empresario solo recibe la aptitud.',
  'smr': 'Las muertes esperadas salen de aplicar las tasas de referencia; es un cociente observadas entre esperadas; si el intervalo incluye 1 no es significativo; el efecto del trabajador sano lo baja.',
  'pericial': 'El criterio cronológico mira el tiempo; el topográfico la localización; hay que excluir otra causa y el estado anterior; la total es para la profesión habitual y la absoluta para toda profesión.'}
async def reply(prov, system, user, info): return ('t', 'Piensa en la escala. ' + FUGA + ' ¿Qué mirarías primero?')
async def axe(p, donde):
    for _ in range(40):
        if not await p.evaluate("!!document.querySelector('#toast.on')"): break
        await p.wait_for_timeout(200)
    await p.wait_for_timeout(600)
    if not AXE.exists(): return print('  (sin axe-core: accesibilidad no comprobada)')
    if not await p.evaluate("typeof axe!=='undefined'"): await p.evaluate(AXE.read_text())
    v = await p.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>v.id+': '+v.nodes.slice(0,3).map(n=>n.target.join(' ')+' '+(n.any[0]?.message||'')).join(' | ')))")
    check('accesibilidad AA: ' + donde, not v, '\n     ' + '\n     '.join(v))
async def rango(p, sel, v): await p.evaluate("([s,v])=>{const i=document.querySelector(s);i.value=v;i.dispatchEvent(new Event('input'))}", [sel, v])
RIS = """TY  - JOUR
AU  - Cook, Richard J.
AU  - Sackett, David L.
TI  - The number needed to treat: a clinically useful measure of treatment effect
T2  - BMJ
PY  - 1995
VL  - 310
IS  - 6977
SP  - 452
EP  - 4
DO  - 10.1136/bmj.310.6977.452
ER  - 
TY  - JOUR
AU  - Alonso, Pablo
TI  - Una referencia incompleta
ER  - 
"""
async def main():
    global FUGA
    async with Harness(ROOT/'index.html', reply) as h:
        p = h.page; cap = lambda n: h.shot(str(CAP/(n + '.png'))) if CAP else asyncio.sleep(0)
        if CAP: CAP.mkdir(parents=True, exist_ok=True)
        check('CSP bloquea otros orígenes', await h.csp_bloquea()); check('CSP sin bases externas', 'eutils' not in await p.evaluate("document.querySelector('meta[http-equiv=Content-Security-Policy]').content"))
        check('español por defecto', await p.evaluate('LANG') == 'es'); f = await h.faltan_traducciones(); check('no faltan traducciones', f == [], str(f))
        check('figuran los 4 autores con ORCID', await p.locator('.fa-autor').count() == 4 and await p.locator('.fa-autor a.fa-orcid').count() == 4 and await p.locator('.fa-orcid-pend').count() == 0); await cap('inicio'); await axe(p, 'inicio')
        await h.ctx.set_offline(True)                                   # toda la app funciona sin red
        for i, l in enumerate(LABS):
            await p.evaluate(f"go(hubDe('{l}'))"); check(f'{l}: simulador bloqueado hasta predecir', await p.locator(f'#sim-{l} .fa-velo').count() == 1)
            await p.locator(f'#reto-{l} [data-r]').first.click(); await p.click(f'#reto-{l} [data-conf="2"]'); await p.click(f'#reto-{l} [data-act=predice]')
            S = f'#sim-{l} '; tx = lambda: p.inner_text(S)
            ev = lambda e: p.evaluate(e)
            if l == 'contingencia':
                check('contingencia: el andamio es accidente de trabajo', await ev("L(LABS.contingencia.cont.at)") in await tx()); await p.click(S + '[data-k=i][data-v="2"]'); check('contingencia: isocianatos, enfermedad profesional', await ev("L(LABS.contingencia.cont.ep)") in await tx())
            elif l == 'indices':
                check('indices: 12 en 400 dan 3000,0; IF 17,65; IG 0,441', '3000,0' in await tx() and '17,65' in await tx() and '0,441' in await tx()); await rango(p, S + 'input[data-k=tr]', 800); check('indices: con 800 trabajadores, 1500,0', '1500,0' in await tx())
            elif l == 'ruido':
                check('ruido: 4 h a 88 dan 85,0 y valores superiores', '85,0' in await tx() and await ev("L(LABS.ruido.acc.superior)") in await tx()); await rango(p, S + 'input[data-k=h]', 8); check('ruido: 8 h a 88, por encima del valor límite', '88,0' in await tx() and await ev("L(LABS.ruido.acc.limite)") in await tx())
            elif l == 'quimicos':
                check('quimicos: 4 h a 100 dan 50,0 e índice 0,50', '50,0' in await tx() and '0,50' in await tx() and await ev("L(LABS.quimicos.nivel.medio)") in await tx()); await rango(p, S + 'input[data-k=c2]', 200); await rango(p, S + 'input[data-k=t2]', 4); check('quimicos: con la tarea B, 150,0 y supera', '150,0' in await tx() and await ev("L(LABS.quimicos.nivel.supera)") in await tx())
            elif l == 'calor':
                check('calor: interior 24 y 34 dan 27,0', '27,0' in await tx()); await p.click(S + '[data-k=sol][data-v="1"]'); check('calor: con sol, 0,7·24 + 0,2·34 + 0,1·30 = 26,6', '26,6' in await tx())
            elif l == 'vigilancia':
                await p.click(S + '[data-k=i][data-v="2"]'); check('vigilancia: tras una baja larga', await ev("L(LABS.vigilancia.tipo.retorno)") in await tx())
            elif l == 'smr':
                check('smr: 30/20 = 1,50, IC 1,01–2,14, exceso', '1,50' in await tx() and '1,01' in await tx() and '2,14' in await tx() and await ev("L(LABS.smr.interp.exceso)") in await tx()); await rango(p, S + 'input[data-k=o]', 22); check('smr: 22/20 no significativo', await ev("L(LABS.smr.interp.nada)") in await tx())
            elif l == 'pericial':
                check('pericial: cronológico', await ev("L(LABS.pericial.crit.crono)") in await tx()); await p.click(S + '[data-k=g][data-v="3"]'); check('pericial: tetraplejia, gran invalidez', await ev("L(LABS.pericial.grado.gran)") in await tx())
            await cap(f'lab{i+1}_{l}'); await axe(p, l + ' (simulador)')
            await p.click(f'#reto-{l} [data-act=comprobado]'); await p.fill(f'#expl-{l}', EXPL[l]); await p.click(f'#reto-{l} [data-act=guardaExpl]')
            n = await p.locator(f'#exc-{l} .fa-chip.ok').count(); check(f'{l}: detecta los conceptos de una buena explicación', n >= 3, str(n)); await p.click(f'#reto-{l} [data-act=aPractica]')
            for k in range(6):
                tipo, sol = await p.evaluate(f"[lab('{l}').cur.reto.tipo, lab('{l}').cur.reto.ok]")
                if tipo == 'num': await p.fill(f'#num-{l}', str(sol).replace('.', ','))
                else: await p.click(f'#reto-{l} [data-r="{str(sol).lower()}"]')
                await p.click(f'#reto-{l} [data-act=responde]')
                if not await p.locator(f'#reto-{l} .fa-fb.ok').count(): check(f'{l}: reto {k} aceptado', False)
                if k < 5: await p.click(f'#reto-{l} [data-act=siguiente]')
            await axe(p, l + ' (práctica)')
        check('48 retos acertados y laboratorios completados', await p.evaluate('hechas().length') == 8)
        # mis casos clínicos (sin red)
        await p.evaluate('go(HCAS)'); await p.click('#casoBox summary'); await p.click('#csFict'); check('casos: el caso ficticio queda puesto', 'almacén' in await p.input_value('#cs-pres'))
        larga = ' '.join(['palabra'] * 70)
        for k in ('diag', 'estadio', 'comite', 'seg'): await p.fill('#cs-' + k, larga)
        await p.fill('#cs-refs', 'Real Decreto 1299/2006, de 10 de noviembre, cuadro de enfermedades profesionales.\nINSST (2024). NTP 1211: Estadísticas de accidentabilidad en la empresa.')
        ch = await p.inner_text('#csChk'); check('casos: seis comprobaciones superadas', '6 de 6' in ch, ch)
        await p.click('#casoBox [data-k=tipo][data-v=per]'); check('casos: cada tipo se guarda aparte', await p.input_value('#cs-pres') == '')
        await p.click('#casoBox [data-k=tipo][data-v=at]'); check('casos: al volver, el caso sigue', 'almacén' in await p.input_value('#cs-pres'))
        await axe(p, 'casos'); await cap('casos')
        await h.descarga('#csWord', '/tmp/umh623_cs.docx'); x = zipfile.ZipFile('/tmp/umh623_cs.docx').read('word/document.xml').decode()
        check('casos en Word: los cuatro tipos y sus apartados', all(k in x for k in ('Caso: accidente de trabajo', 'Caso: enfermedad profesional', 'Caso: vigilancia de la salud', 'Caso: valoración pericial', 'Exposición y riesgo')))
        # test: 20 preguntas, +1 / 0
        await p.evaluate('go(HSIM)'); await p.click('#simEmp'); n = await p.locator('#simBox ol.fa-sim > li').count(); check('simulacro: 20 preguntas', n == 20, str(n))
        oks = await p.evaluate("preguntasSimulacro(S.simul.seed).map(q=>q.ok)")
        for i, o in enumerate(oks[:17]): await p.click(f'#simBox [data-q="{i}"][data-v="{str(o).lower()}"]')
        mal = await p.evaluate("(()=>{const q=preguntasSimulacro(S.simul.seed);return q.slice(17,20).map((x,i)=>x.tipo==='vf'?!x.ok:(x.ok+1)%x.opc.length)})()")
        for i, o in enumerate(mal): await p.click(f'#simBox [data-q="{17+i}"][data-v="{str(o).lower()}"]')
        await cap('simulacro'); await axe(p, 'simulacro'); await p.click('#simFin'); tx = await p.inner_text('#simBox')
        check('test: 17 bien y 3 mal dan un 8 (−1/3 por fallo)', 'Nota: 8,00 sobre 10' in tx, tx[:120]); await cap('simulacro_nota'); await axe(p, 'simulacro corregido')
        for n, i in (('ruta', 1), ('progreso', 2), ('profesorado', 'HPROF')): await p.evaluate(f'go({i})'); await cap(n); await axe(p, n)
        await h.ctx.set_offline(False)
        # tutor: la IA intenta revelar la respuesta
        await p.evaluate("localStorage.setItem('ia_openai_key','sk-test');localStorage.setItem(APP+'_prov','openai');const L0=lab('smr');L0.cur={reto:nuevoReto('smr',Object.keys(GEN.smr)[0],77),motivo:'nueva',shown:Date.now(),pistas:0,resp:null,res:null};go(hubDe('smr'))")
        FUGA = 'La respuesta es ' + await p.evaluate("okTxt(lab('smr').cur.reto)") + '.'
        await p.fill('#tin-smr', 'No sé, mi correo es ana@umh.es'); await p.click('#tutor-smr [data-tut=envia]'); await p.wait_for_selector('#mEnvio.on'); await p.check('#envioOk'); await p.click('#envioSi'); await h.esp("S.tutor.smr&&S.tutor.smr.msgs.length===2")
        await p.wait_for_selector('#tmsgs-smr .fa-msg.a'); tx = await p.inner_text('#tmsgs-smr'); check('el código quita la frase que revela la respuesta', 'La respuesta es' not in tx and 'escala' in tx, tx); check('el correo sale enmascarado', 'ana@umh.es' not in h.seen[-1]['user']); check('el tutor no resuelve los casos evaluables', 'tareas evaluables' in h.seen[-1]['system'] and 'umh623' in h.seen[-1]['system'])
        # idiomas: todas las pantallas
        for l in ('en', 'pt', 'es'):
            await h.idioma(l); mal = []; hl, hr = await p.evaluate('[HCAS, HSIM]')
            for i in range(await p.evaluate('HPROF') + 1):
                await p.evaluate(f'go({i})'); tx = await p.evaluate("document.querySelector('.screen.on').innerText")
                if 'undefined' in tx or '[object' in tx or 'NaN' in tx: mal.append(i)
                malas = {'en': (' paciente', 'Laboratorio', 'Siguiente', ' los ', ' una ', 'trabajadores', 'puesto '), 'pt': (' los ', ' una ', 'Siguiente', 'ción ', 'puesto ')}.get(l, ())
                w = [x for x in malas if x in tx.replace('Asunción', '')]
                if w and i not in (2, hl, hr): mal.append((i, w))
            check(f'todas las pantallas en {l}', not mal, str(mal)); f = await h.faltan_traducciones(); check(f'sin huecos de traducción ({l})', f == [], str(f))
        await h.idioma('en'); await p.evaluate("go(hubDe('ruido'))"); await cap('en_ruido'); await h.idioma('es')
        await p.set_viewport_size({'width': 375, 'height': 800}); mal = []
        for i in range(await p.evaluate('HPROF') + 1):
            await p.evaluate(f'go({i})'); await p.wait_for_timeout(80); w = await p.evaluate('document.documentElement.scrollWidth')
            if w > 376: mal.append((i, w))
            await cap(f'movil_{i}')
        check('sin desborde en móvil (375 px)', not mal, str(mal))
        await p.evaluate("S.labs={};guarda();go(0)"); await p.click('#btnEjemplo'); await p.wait_for_timeout(500); check('ejemplo de demostración', await p.evaluate('MODO_DEMO') and await p.evaluate('hechas().length') >= 1); await cap('movil_demo')
        check('sin errores de página', not h.errors, str(h.errors[:5]))
        cdp = await h.ctx.new_cdp_session(p); await cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4}); await p.reload(); t = await p.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd"); check(f'gama baja (CPU ×4): lista en {t/1000:.1f} s', t < 3000)
    print('TODO CORRECTO' if ok else 'HAY FALLOS'); sys.exit(0 if ok else 1)
asyncio.run(main())
