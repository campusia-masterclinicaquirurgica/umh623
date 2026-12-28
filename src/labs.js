/* ══ Textos de los laboratorios: el «JSON del profesorado».
   Todo el texto docente de los 8 laboratorios vive aquí, en español, inglés y portugués. El profesorado puede descargarlo desde el panel
   («labs.json»), corregirlo y volver a cargarlo sin tocar el código: la app lo valida y lo guarda en este navegador.
   Huecos {0}, {1}…: los rellena el código con los datos de cada reto.
   Todo lo que no es literal de la guía UMH es una PROPUESTA pendiente de revisión por el profesorado (meta.aviso). Los trabajadores y casos de los laboratorios son FICTICIOS. ══ */
const _ = (es, en, pt) => ({es, en, pt});
const _c = (id, txt, es, en, pt) => ({id, txt, sin: {es: es.split('|'), en: en.split('|'), pt: pt.split('|')}});
const _VF = {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Busca un ejemplo que contradiga la frase.', 'Look for an example that contradicts the statement.', 'Procure um exemplo que contradiga a frase.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')};
const _CL = (es, en, pt, pes, pen, ppt) => ({enun: _(es, en, pt), pistas: [_(pes, pen, ppt)], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')});
const LABS = {
  meta: {
    version: 1,
    aviso: _('Contenido docente propuesto por el equipo de desarrollo, pendiente de revisión por el profesorado. Los trabajadores, empresas y casos de los laboratorios son ficticios.', 'Teaching content proposed by the development team, pending review by the teaching staff. The workers, companies and cases in the labs are fictional.', 'Conteúdo didático proposto pela equipa de desenvolvimento, pendente de revisão pelos docentes. Os trabalhadores, empresas e casos dos laboratórios são fictícios.'),
    modelo: _('Para aprender: no sustituye al texto oficial de las normas, a la evaluación de riesgos ni al criterio de tu tutor.', 'For learning: it does not replace the official text of the rules, the risk assessment or your tutor’s judgement.', 'Para aprender: não substitui o texto oficial das normas, a avaliação de riscos nem o critério do seu tutor.'),
    vf: {v: _('Verdadero', 'True', 'Verdadeiro'), f: _('Falso', 'False', 'Falso')}
  },



  /* ── 1 · Contingencia ── */
  contingencia: {
    ciclo: {
      experimenta: _('Elige un caso y mira si es accidente de trabajo, enfermedad profesional o contingencia común, y por qué.', 'Choose a case and see whether it is an occupational accident, an occupational disease or a common contingency, and why.', 'Escolha um caso e veja se é acidente de trabalho, doença profissional ou contingência comum, e porquê.'),
      explica: _('Explica qué diferencia el accidente de trabajo de la enfermedad profesional, qué papel tiene el cuadro de enfermedades profesionales y por qué importa la calificación.', 'Explain what distinguishes an occupational accident from an occupational disease, the role of the list of occupational diseases and why the classification matters.', 'Explique o que distingue o acidente de trabalho da doença profissional, que papel tem a lista de doenças profissionais e porque importa a qualificação.'),
      conceptos: [
        _c('les', _('lesión con ocasión o por consecuencia del trabajo', 'injury in the course of or as a result of work', 'lesão por ocasião ou em consequência do trabalho'), 'lesion|ocasion|consecuencia', 'injur|course of|result of', 'lesao|ocasiao|consequencia'),
        _c('cuadro', _('cuadro de enfermedades profesionales', 'list of occupational diseases', 'lista de doenças profissionais'), 'cuadro|1299|lista', 'list|schedule|1299', 'lista|quadro|1299'),
        _c('agente', _('agente y actividad del cuadro', 'listed agent and activity', 'agente e atividade da lista'), 'agente|actividad|exposicion', 'agent|activit|exposure', 'agente|atividade|exposicao'),
        _c('prest', _('cambian las prestaciones', 'benefits change', 'mudam as prestações'), 'prestacion|cotizacion|mutua|indemniz', 'benefit|insurance|compensat', 'prestac|seguro|indemniz')
      ]
    },
    cont: {at: _('Accidente de trabajo', 'Occupational accident', 'Acidente de trabalho'), itinere: _('Accidente de trabajo «in itinere»', 'Commuting accident («in itinere»)', 'Acidente de trabalho «in itinere»'), ep: _('Enfermedad profesional', 'Occupational disease', 'Doença profissional'), comun: _('Contingencia común', 'Common (non-occupational) contingency', 'Contingência comum')},
    banco: [
      {k: 'at', txt: _('Un albañil se fractura un tobillo al caer de un andamio durante la jornada', 'A bricklayer breaks an ankle falling from scaffolding during the working day', 'Um pedreiro fratura o tornozelo ao cair de um andaime durante a jornada'), por: _('Lesión con ocasión del trabajo.', 'Injury in the course of work.', 'Lesão por ocasião do trabalho.')},
      {k: 'itinere', txt: _('Una enfermera sufre un accidente de tráfico yendo directamente de casa al hospital', 'A nurse has a road accident going straight from home to the hospital', 'Uma enfermeira sofre um acidente de viação a ir diretamente de casa para o hospital'), por: _('Al ir o volver del trabajo.', 'Going to or from work.', 'Ao ir ou voltar do trabalho.')},
      {k: 'ep', txt: _('Un pintor de coches con asma por isocianatos tras años de exposición', 'A car painter with isocyanate asthma after years of exposure', 'Um pintor de automóveis com asma por isocianatos após anos de exposição'), por: _('Agente y actividad del cuadro de enfermedades profesionales.', 'Agent and activity in the list of occupational diseases.', 'Agente e atividade da lista de doenças profissionais.')},
      {k: 'ep', txt: _('Una trabajadora de un matadero con hipoacusia por ruido', 'A slaughterhouse worker with noise-induced hearing loss', 'Uma trabalhadora de um matadouro com hipoacusia por ruído'), por: _('La hipoacusia por ruido figura en el cuadro.', 'Noise-induced hearing loss is on the list.', 'A hipoacusia por ruído consta da lista.')},
      {k: 'comun', txt: _('Un administrativo con una gripe contagiada en casa', 'A clerk with flu caught at home', 'Um administrativo com gripe apanhada em casa'), por: _('Sin relación con el trabajo.', 'No relation to work.', 'Sem relação com o trabalho.')},
      {k: 'at', txt: _('Un infarto en el puesto de trabajo durante la jornada, sin prueba en contra', 'A heart attack at the workplace during working hours, with no evidence to the contrary', 'Um enfarte no posto de trabalho durante a jornada, sem prova em contrário'), por: _('Se presume accidente de trabajo si ocurre en tiempo y lugar de trabajo.', 'It is presumed an occupational accident if it occurs at the time and place of work.', 'Presume-se acidente de trabalho se ocorrer no tempo e local de trabalho.')}
    ],
    norma: {rd1299: _('Real Decreto 1299/2006', 'Royal Decree 1299/2006', 'Real Decreto 1299/2006'), rd286: _('Real Decreto 286/2006', 'Royal Decree 286/2006', 'Real Decreto 286/2006'), lprl: _('Ley 31/1995', 'Law 31/1995', 'Lei 31/1995'), rd39: _('Real Decreto 39/1997', 'Royal Decree 39/1997', 'Real Decreto 39/1997')},
    preOp: [_('Enfermedad profesional', 'Occupational disease', 'Doença profissional'), _('Accidente de trabajo', 'Occupational accident', 'Acidente de trabalho'), _('Contingencia común', 'Common contingency', 'Contingência comum'), _('Accidente «in itinere»', 'Commuting accident', 'Acidente «in itinere»')],
    afirma: [
      {v: true, txt: _('Una enfermedad causada por el trabajo que no está en el cuadro puede considerarse accidente de trabajo si se prueba que su causa exclusiva es el trabajo.', 'A work-caused disease not on the list may be treated as an occupational accident if work is proved to be its exclusive cause.', 'Uma doença causada pelo trabalho que não consta da lista pode considerar-se acidente de trabalho se se provar que a sua causa exclusiva é o trabalho.'), por: _('Art. 156.2.e de la Ley General de la Seguridad Social.', 'Art. 156.2.e of the General Social Security Act.', 'Art. 156.2.e da Lei Geral da Segurança Social.')},
      {v: false, txt: _('Para que sea enfermedad profesional basta con que el médico crea que la causa es laboral.', 'For it to be an occupational disease it is enough for the doctor to believe the cause is work.', 'Para ser doença profissional basta que o médico ache que a causa é laboral.'), por: _('Hacen falta el agente y la actividad del cuadro.', 'The listed agent and activity are required.', 'São precisos o agente e a atividade da lista.')},
      {v: true, txt: _('Lo que ocurre en tiempo y lugar de trabajo se presume accidente de trabajo, salvo prueba en contrario.', 'What happens at the time and place of work is presumed an occupational accident unless proved otherwise.', 'O que ocorre no tempo e local de trabalho presume-se acidente de trabalho, salvo prova em contrário.'), por: _('Art. 156.3.', 'Art. 156.3.', 'Art. 156.3.')},
      {v: false, txt: _('Un accidente al volver del trabajo nunca es accidente de trabajo.', 'An accident on the way home from work is never an occupational accident.', 'Um acidente ao voltar do trabalho nunca é acidente de trabalho.'), por: _('Es accidente «in itinere».', 'It is a commuting accident.', 'É acidente «in itinere».')}
    ],
    retos: {
      pre: {enun: _('Un pintor de coches tiene asma por isocianatos tras años de exposición en la cabina. ¿Qué contingencia es?', 'A car painter has isocyanate asthma after years of exposure in the booth. Which contingency is it?', 'Um pintor de automóveis tem asma por isocianatos após anos de exposição na cabina. Que contingência é?'),
        pistas: [_('¿Está el agente en el cuadro y se trabaja en una actividad del cuadro?', 'Is the agent on the list and is the work a listed activity?', 'O agente consta da lista e trabalha-se numa atividade da lista?')], sol: _('Enfermedad profesional.', 'Occupational disease.', 'Doença profissional.')},
      contingencia: _CL('¿Qué contingencia es? {0}', 'Which contingency is it? {0}', 'Que contingência é? {0}', 'Accidente, «in itinere», enfermedad profesional o común.', 'Accident, commuting, occupational disease or common.', 'Acidente, «in itinere», doença profissional ou comum.'),
      norma: {enun: _('¿Qué norma aprueba el cuadro de enfermedades profesionales de la Seguridad Social española?', 'Which rule approves the list of occupational diseases of the Spanish Social Security?', 'Que norma aprova a lista de doenças profissionais da Segurança Social espanhola?'),
        pistas: [_('Es de 2006 y tiene seis grupos.', 'It dates from 2006 and has six groups.', 'É de 2006 e tem seis grupos.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: _VF
    }
  },

  /* ── 2 · Índices de siniestralidad ── */
  indices: {
    ciclo: {
      experimenta: _('Cambia los accidentes con baja, la plantilla, las horas trabajadas y las jornadas perdidas y mira los tres índices.', 'Change lost-time accidents, workforce, hours worked and days lost and see the three indices.', 'Mude os acidentes com baixa, o efetivo, as horas trabalhadas e as jornadas perdidas e veja os três índices.'),
      explica: _('Explica qué mide cada índice, por qué se multiplica por una potencia de diez y por qué la frecuencia compara mejor que el número bruto de accidentes.', 'Explain what each index measures, why it is multiplied by a power of ten and why frequency compares better than the raw number of accidents.', 'Explique o que mede cada índice, porque se multiplica por uma potência de dez e porque a frequência compara melhor do que o número bruto de acidentes.'),
      conceptos: [
        _c('inc', _('incidencia: por trabajadores', 'incidence: per workers', 'incidência: por trabalhadores'), 'incidencia|trabajadores|plantilla|100.?000', 'incidence|workers|100.?000', 'incidencia|trabalhadores|100.?000'),
        _c('frec', _('frecuencia: por millón de horas', 'frequency: per million hours', 'frequência: por milhão de horas'), 'frecuencia|millon|horas', 'frequency|million|hours', 'frequencia|milhao|horas'),
        _c('grav', _('gravedad: jornadas perdidas', 'severity: days lost', 'gravidade: jornadas perdidas'), 'gravedad|jornadas', 'severity|days lost', 'gravidade|jornadas|dias'),
        _c('comp', _('comparar empresas o periodos', 'compare companies or periods', 'comparar empresas ou períodos'), 'compar|tamano|period', 'compar|size|period', 'compar|tamanho|period')
      ]
    },
    preOp: [_('3000', '3000', '3000'), _('30', '30', '30'), _('300', '300', '300'), _('12', '12', '12')],
    afirma: [
      {v: true, txt: _('El índice de frecuencia relaciona los accidentes con las horas realmente trabajadas.', 'The frequency index relates accidents to hours actually worked.', 'O índice de frequência relaciona os acidentes com as horas realmente trabalhadas.'), por: _('Por millón de horas.', 'Per million hours.', 'Por milhão de horas.')},
      {v: false, txt: _('Dos empresas con el mismo número de accidentes tienen la misma siniestralidad.', 'Two companies with the same number of accidents have the same accident rate.', 'Duas empresas com o mesmo número de acidentes têm a mesma sinistralidade.'), por: _('Depende de la plantilla y de las horas.', 'It depends on workforce and hours.', 'Depende do efetivo e das horas.')},
      {v: true, txt: _('El índice de gravedad cuenta las jornadas perdidas por cada mil horas trabajadas.', 'The severity index counts days lost per thousand hours worked.', 'O índice de gravidade conta as jornadas perdidas por cada mil horas trabalhadas.'), por: _('NTP 1211 del INSST.', 'INSST technical note NTP 1211.', 'NTP 1211 do INSST.')},
      {v: false, txt: _('El índice de incidencia oficial español se expresa por cada 100 trabajadores.', 'The official Spanish incidence index is expressed per 100 workers.', 'O índice de incidência oficial espanhol exprime-se por cada 100 trabalhadores.'), por: _('Por cada 100 000 trabajadores.', 'Per 100 000 workers.', 'Por cada 100 000 trabalhadores.')}
    ],
    retos: {
      pre: {enun: _('En un año hay 12 accidentes con baja en una plantilla de 400 trabajadores. ¿Cuál es el índice de incidencia (por 100 000 trabajadores)?', 'In one year there are 12 lost-time accidents in a workforce of 400. What is the incidence index (per 100 000 workers)?', 'Num ano há 12 acidentes com baixa num efetivo de 400 trabalhadores. Qual é o índice de incidência (por 100 000 trabalhadores)?'),
        pistas: [_('Accidentes / trabajadores × 100 000.', 'Accidents / workers × 100 000.', 'Acidentes / trabalhadores × 100 000.')], sol: _('3000.', '3000.', '3000.')},
      incidencia: {enun: _('{0} accidentes con baja en una plantilla media de {1} trabajadores. ¿Índice de incidencia por 100 000 trabajadores?', '{0} lost-time accidents in an average workforce of {1}. Incidence index per 100 000 workers?', '{0} acidentes com baixa num efetivo médio de {1} trabalhadores. Índice de incidência por 100 000 trabalhadores?'),
        pistas: [_('Accidentes / trabajadores × 100 000.', 'Accidents / workers × 100 000.', 'Acidentes / trabalhadores × 100 000.')], sol: _('{2}.', '{2}.', '{2}.')},
      frecuencia: {enun: _('{0} accidentes con baja en {1} horas trabajadas. ¿Índice de frecuencia (por millón de horas)?', '{0} lost-time accidents in {1} hours worked. Frequency index (per million hours)?', '{0} acidentes com baixa em {1} horas trabalhadas. Índice de frequência (por milhão de horas)?'),
        pistas: [_('Accidentes / horas × 1 000 000.', 'Accidents / hours × 1 000 000.', 'Acidentes / horas × 1 000 000.')], sol: _('{2}.', '{2}.', '{2}.')},
      gravedad: {enun: _('{0} jornadas perdidas en {1} horas trabajadas. ¿Índice de gravedad (por mil horas)?', '{0} days lost in {1} hours worked. Severity index (per thousand hours)?', '{0} jornadas perdidas em {1} horas trabalhadas. Índice de gravidade (por mil horas)?'),
        pistas: [_('Jornadas / horas × 1000.', 'Days / hours × 1000.', 'Jornadas / horas × 1000.')], sol: _('{2}.', '{2}.', '{2}.')},
      afirma: _VF
    }
  },

  /* ── 3 · Ruido ── */
  ruido: {
    ciclo: {
      experimenta: _('Cambia el nivel de ruido y las horas de exposición y mira el nivel diario equivalente y qué obliga el Real Decreto 286/2006; suma dos fuentes.', 'Change the noise level and hours of exposure and see the daily equivalent level and what Royal Decree 286/2006 requires; add two sources.', 'Mude o nível de ruído e as horas de exposição e veja o nível diário equivalente e o que obriga o Real Decreto 286/2006; some duas fontes.'),
      explica: _('Explica por qué los decibelios no se suman como números normales, qué pasa al reducir a la mitad el tiempo de exposición y qué cambia en 80, 85 y 87 dB(A).', 'Explain why decibels do not add like ordinary numbers, what happens when exposure time is halved and what changes at 80, 85 and 87 dB(A).', 'Explique porque os decibéis não se somam como números normais, o que acontece ao reduzir para metade o tempo de exposição e o que muda em 80, 85 e 87 dB(A).'),
      conceptos: [
        _c('log', _('escala logarítmica', 'logarithmic scale', 'escala logarítmica'), 'logaritm|3 db|tres decibel', 'logarithm|3 db|three decibel', 'logaritm|3 db|tres decibeis'),
        _c('mitad', _('la mitad de tiempo, 3 dB menos', 'half the time, 3 dB less', 'metade do tempo, menos 3 dB'), 'mitad|3 db|tiempo', 'half|3 db|time', 'metade|3 db|tempo'),
        _c('acc', _('valores de acción 80 y 85', 'action values 80 and 85', 'valores de ação 80 e 85'), '80|85|accion', '80|85|action', '80|85|acao'),
        _c('prot', _('protectores y audiometría', 'hearing protectors and audiometry', 'protetores e audiometria'), 'protector|audiometr|tapon|orejera', 'protector|audiometr|earplug|earmuff', 'protetor|audiometr|tampao|abafador')
      ]
    },
    acc: {bajo: _('Por debajo de 80 dB(A): sin obligaciones específicas por ruido', 'Below 80 dB(A): no specific noise obligations', 'Abaixo de 80 dB(A): sem obrigações específicas por ruído'),
      inferior: _('Entre 80 y 85 dB(A): protectores a disposición, información y audiometría preventiva', '80 to 85 dB(A): protectors available, information and preventive audiometry', 'Entre 80 e 85 dB(A): protetores à disposição, informação e audiometria preventiva'),
      superior: _('Entre 85 y 87 dB(A): protectores obligatorios, señalización y programa de medidas', '85 to 87 dB(A): mandatory protectors, signage and a programme of measures', 'Entre 85 e 87 dB(A): protetores obrigatórios, sinalização e programa de medidas'),
      limite: _('Por encima de 87 dB(A): el protector debe bajarlo de 87; si no, se supera el valor límite', 'Above 87 dB(A): the protector must bring it below 87; otherwise the limit value is exceeded', 'Acima de 87 dB(A): o protetor deve baixá-lo de 87; se não, ultrapassa-se o valor-limite')},
    preOp: [_('85 dB(A)', '85 dB(A)', '85 dB(A)'), _('88 dB(A)', '88 dB(A)', '88 dB(A)'), _('44 dB(A)', '44 dB(A)', '44 dB(A)'), _('91 dB(A)', '91 dB(A)', '91 dB(A)')],
    afirma: [
      {v: true, txt: _('Dos máquinas de 85 dB(A) juntas dan unos 88 dB(A), no 170.', 'Two 85 dB(A) machines together give about 88 dB(A), not 170.', 'Duas máquinas de 85 dB(A) juntas dão cerca de 88 dB(A), não 170.'), por: _('Doblar la energía suma 3 dB.', 'Doubling energy adds 3 dB.', 'Duplicar a energia soma 3 dB.')},
      {v: false, txt: _('El valor límite de 87 dB(A) se mide sin tener en cuenta el protector auditivo.', 'The 87 dB(A) limit value is measured without taking the hearing protector into account.', 'O valor-limite de 87 dB(A) mede-se sem ter em conta o protetor auditivo.'), por: _('Para el valor límite se tiene en cuenta la atenuación del protector.', 'The protector’s attenuation is taken into account for the limit value.', 'Para o valor-limite tem-se em conta a atenuação do protetor.')},
      {v: true, txt: _('Reducir a la mitad el tiempo de exposición baja el nivel diario equivalente unos 3 dB.', 'Halving exposure time lowers the daily equivalent level by about 3 dB.', 'Reduzir para metade o tempo de exposição baixa o nível diário equivalente cerca de 3 dB.'), por: _('10·log(1/2) ≈ −3.', '10·log(1/2) ≈ −3.', '10·log(1/2) ≈ −3.')},
      {v: false, txt: _('Con 82 dB(A) diarios el uso de protectores es obligatorio.', 'At 82 dB(A) daily the use of protectors is mandatory.', 'Com 82 dB(A) diários o uso de protetores é obrigatório.'), por: _('Entre 80 y 85 basta con ponerlos a disposición.', 'Between 80 and 85 they only have to be made available.', 'Entre 80 e 85 basta pô-los à disposição.')}
    ],
    retos: {
      pre: {enun: _('Un trabajador pasa 4 horas a 88 dB(A) y el resto de la jornada en silencio. ¿Cuál es su nivel diario equivalente?', 'A worker spends 4 hours at 88 dB(A) and the rest of the day in silence. What is the daily equivalent level?', 'Um trabalhador passa 4 horas a 88 dB(A) e o resto da jornada em silêncio. Qual é o seu nível diário equivalente?'),
        pistas: [_('La mitad del tiempo resta unos 3 dB.', 'Half the time subtracts about 3 dB.', 'Metade do tempo tira cerca de 3 dB.')], sol: _('85 dB(A).', '85 dB(A).', '85 dB(A).')},
      suma: {enun: _('Dos máquinas emiten {0} dB(A) y {1} dB(A) en el mismo puesto. ¿Nivel total en dB(A)?', 'Two machines emit {0} dB(A) and {1} dB(A) at the same workstation. Total level in dB(A)?', 'Duas máquinas emitem {0} dB(A) e {1} dB(A) no mesmo posto. Nível total em dB(A)?'),
        pistas: [_('10·log10(10^(L1/10) + 10^(L2/10)).', '10·log10(10^(L1/10) + 10^(L2/10)).', '10·log10(10^(L1/10) + 10^(L2/10)).')], sol: _('{2} dB(A).', '{2} dB(A).', '{2} dB(A).')},
      diario: {enun: _('Exposición de {1} horas a {0} dB(A) y el resto en silencio. ¿Nivel diario equivalente en dB(A)?', 'Exposure of {1} hours at {0} dB(A) and silence the rest. Daily equivalent level in dB(A)?', 'Exposição de {1} horas a {0} dB(A) e o resto em silêncio. Nível diário equivalente em dB(A)?'),
        pistas: [_('LAeq,d = LAeq,T + 10·log10(T/8).', 'LAeq,d = LAeq,T + 10·log10(T/8).', 'LAeq,d = LAeq,T + 10·log10(T/8).')], sol: _('{2} dB(A).', '{2} dB(A).', '{2} dB(A).')},
      accion: {enun: _('El nivel diario equivalente de un puesto es {0} dB(A), sin protector. ¿Qué obliga el Real Decreto 286/2006?', 'The daily equivalent level of a workstation is {0} dB(A), without protector. What does Royal Decree 286/2006 require?', 'O nível diário equivalente de um posto é {0} dB(A), sem protetor. O que obriga o Real Decreto 286/2006?'),
        pistas: [_('Valores de acción: 80 y 85; valor límite: 87.', 'Action values: 80 and 85; limit value: 87.', 'Valores de ação: 80 e 85; valor-limite: 87.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 4 · Agentes químicos ── */
  quimicos: {
    ciclo: {
      experimenta: _('Cambia la concentración y el tiempo de dos tareas y mira la exposición diaria ponderada a 8 horas y el índice frente al valor límite.', 'Change the concentration and time of two tasks and see the 8-hour time-weighted daily exposure and the index against the limit value.', 'Mude a concentração e o tempo de duas tarefas e veja a exposição diária ponderada a 8 horas e o índice face ao valor-limite.'),
      explica: _('Explica cómo se calcula la exposición diaria, qué es el VLA-ED y qué se hace según el índice de exposición.', 'Explain how daily exposure is computed, what the 8-hour limit value is and what is done depending on the exposure index.', 'Explique como se calcula a exposição diária, o que é o VLA-ED e o que se faz conforme o índice de exposição.'),
      conceptos: [
        _c('pond', _('media ponderada a 8 horas', '8-hour weighted average', 'média ponderada a 8 horas'), 'pondera|8 horas|ocho horas|media', 'weighted|8.hour|eight.hour|average', 'pondera|8 horas|oito horas|media'),
        _c('vla', _('valor límite ambiental', 'occupational exposure limit', 'valor-limite ambiental'), 'vla|valor limite|limite', 'limit value|oel|limit', 'vla|valor.limite|limite'),
        _c('ind', _('índice de exposición', 'exposure index', 'índice de exposição'), 'indice|cociente|dividir', 'index|ratio|divid', 'indice|quociente|dividir'),
        _c('med', _('medidas y nueva medición', 'measures and remeasurement', 'medidas e nova medição'), 'medida|medicion|extraccion|corrector', 'measure|remeasur|extraction|control', 'medida|medicao|extracao|corretiv')
      ]
    },
    nivel: {bajo: _('Índice ≤ 0,1: exposición muy baja', 'Index ≤ 0.1: very low exposure', 'Índice ≤ 0,1: exposição muito baixa'), medio: _('Índice entre 0,1 y 1: no supera, pero hay que repetir la medición y vigilar', 'Index between 0.1 and 1: not exceeded, but measurement must be repeated and monitored', 'Índice entre 0,1 e 1: não ultrapassa, mas é preciso repetir a medição e vigiar'), supera: _('Índice > 1: supera el VLA-ED; medidas correctoras ya', 'Index > 1: the limit value is exceeded; corrective measures now', 'Índice > 1: ultrapassa o VLA-ED; medidas corretivas já')},
    preOp: [_('No supera: exposición diaria de 50 mg/m³, índice 0,5', 'Not exceeded: daily exposure 50 mg/m³, index 0.5', 'Não ultrapassa: exposição diária de 50 mg/m³, índice 0,5'), _('Supera: 100 mg/m³ es igual al límite', 'Exceeded: 100 mg/m³ equals the limit', 'Ultrapassa: 100 mg/m³ é igual ao limite'), _('Supera: el pico de 100 mg/m³ manda', 'Exceeded: the 100 mg/m³ peak rules', 'Ultrapassa: o pico de 100 mg/m³ manda'), _('No se puede saber', 'It cannot be known', 'Não se pode saber')],
    afirma: [
      {v: true, txt: _('El VLA-ED se compara con la concentración media ponderada en el tiempo para una jornada de 8 horas.', 'The 8-hour limit value is compared with the time-weighted average concentration over an 8-hour day.', 'O VLA-ED compara-se com a concentração média ponderada no tempo para uma jornada de 8 horas.'), por: _('ED = Σ cᵢ·tᵢ / 8.', 'ED = Σ cᵢ·tᵢ / 8.', 'ED = Σ cᵢ·tᵢ / 8.')},
      {v: false, txt: _('Si la exposición diaria no supera el VLA-ED, el puesto es seguro para cualquier trabajador.', 'If daily exposure does not exceed the limit value, the workstation is safe for any worker.', 'Se a exposição diária não ultrapassar o VLA-ED, o posto é seguro para qualquer trabalhador.'), por: _('Los VLA no son una frontera entre lo seguro y lo peligroso; hay personas especialmente sensibles.', 'Limit values are not a boundary between safe and dangerous; some people are particularly sensitive.', 'Os VLA não são uma fronteira entre seguro e perigoso; há pessoas especialmente sensíveis.')},
      {v: true, txt: _('Para un agente con efectos agudos puede existir además un valor límite de corta duración (VLA-EC).', 'An agent with acute effects may also have a short-term limit value.', 'Para um agente com efeitos agudos pode existir também um valor-limite de curta duração (VLA-EC).'), por: _('Para periodos de 15 minutos.', 'For 15-minute periods.', 'Para períodos de 15 minutos.')},
      {v: false, txt: _('Las horas sin exposición no cuentan en el cálculo de la exposición diaria.', 'Hours without exposure do not count in the daily exposure calculation.', 'As horas sem exposição não contam no cálculo da exposição diária.'), por: _('Cuentan con concentración cero y se divide siempre entre 8.', 'They count at zero concentration and one always divides by 8.', 'Contam com concentração zero e divide-se sempre por 8.')}
    ],
    retos: {
      pre: {enun: _('Un agente ficticio tiene un VLA-ED de 100 mg/m³. Un trabajador pasa 4 horas a 100 mg/m³ y 4 horas sin exposición. ¿Supera el valor límite?', 'A fictional agent has an 8-hour limit value of 100 mg/m³. A worker spends 4 hours at 100 mg/m³ and 4 hours without exposure. Is the limit exceeded?', 'Um agente fictício tem um VLA-ED de 100 mg/m³. Um trabalhador passa 4 horas a 100 mg/m³ e 4 horas sem exposição. Ultrapassa o valor-limite?'),
        pistas: [_('Media ponderada a 8 horas.', '8-hour weighted average.', 'Média ponderada a 8 horas.')], sol: _('No supera: exposición diaria de 50 mg/m³, índice 0,5.', 'Not exceeded: daily exposure 50 mg/m³, index 0.5.', 'Não ultrapassa: exposição diária de 50 mg/m³, índice 0,5.')},
      diaria: {enun: _('Tarea A: {0} mg/m³ durante {1} h. Tarea B: {2} mg/m³ durante {3} h. El resto de la jornada, sin exposición. ¿Exposición diaria (mg/m³)?', 'Task A: {0} mg/m³ for {1} h. Task B: {2} mg/m³ for {3} h. The rest of the day, no exposure. Daily exposure (mg/m³)?', 'Tarefa A: {0} mg/m³ durante {1} h. Tarefa B: {2} mg/m³ durante {3} h. O resto da jornada, sem exposição. Exposição diária (mg/m³)?'),
        pistas: [_('(cA·tA + cB·tB) / 8.', '(cA·tA + cB·tB) / 8.', '(cA·tA + cB·tB) / 8.')], sol: _('{4} mg/m³.', '{4} mg/m³.', '{4} mg/m³.')},
      indice: {enun: _('Exposición diaria de {0} mg/m³ para un agente con un VLA-ED de {1} mg/m³. ¿Qué indica el índice de exposición?', 'Daily exposure of {0} mg/m³ for an agent with an 8-hour limit value of {1} mg/m³. What does the exposure index indicate?', 'Exposição diária de {0} mg/m³ para um agente com um VLA-ED de {1} mg/m³. O que indica o índice de exposição?'),
        pistas: [_('Índice = exposición diaria / VLA-ED.', 'Index = daily exposure / limit value.', 'Índice = exposição diária / VLA-ED.')], sol: _('Índice {2}: {3}.', 'Index {2}: {3}.', 'Índice {2}: {3}.')},
      afirma: _VF
    }
  },

  /* ── 5 · Calor ── */
  calor: {
    ciclo: {
      experimenta: _('Cambia la temperatura húmeda natural, la de globo y la del aire, y si hay sol, y mira el índice WBGT.', 'Change the natural wet-bulb, globe and air temperatures, and whether there is sun, and see the WBGT index.', 'Mude a temperatura húmida natural, a de globo e a do ar, e se há sol, e veja o índice WBGT.'),
      explica: _('Explica qué recoge cada temperatura, por qué la húmeda pesa tanto y cuándo se usa la fórmula con temperatura del aire.', 'Explain what each temperature captures, why the wet-bulb temperature weighs so much and when the formula with air temperature is used.', 'Explique o que recolhe cada temperatura, porque a húmida pesa tanto e quando se usa a fórmula com temperatura do ar.'),
      conceptos: [
        _c('hum', _('la humedad dificulta el sudor', 'humidity hinders sweating', 'a humidade dificulta a transpiração'), 'humed|sudor|evapora', 'humid|sweat|evapora', 'humid|suor|transpira|evapora'),
        _c('rad', _('el globo mide la radiación', 'the globe measures radiation', 'o globo mede a radiação'), 'globo|radiac', 'globe|radiat', 'globo|radiac'),
        _c('sol', _('con sol, otra fórmula', 'with sun, another formula', 'com sol, outra fórmula'), 'sol|exterior|aire', 'sun|outdoor|air', 'sol|exterior|ar'),
        _c('met', _('el límite depende de la actividad física', 'the limit depends on physical activity', 'o limite depende da atividade física'), 'metabol|esfuerzo|carga|actividad|descanso', 'metabol|effort|workload|activit|rest', 'metabol|esforco|carga|atividade|descanso')
      ]
    },
    form: {int: _('0,7·Tnw + 0,3·Tg', '0.7·Tnw + 0.3·Tg', '0,7·Tnw + 0,3·Tg'), ext: _('0,7·Tnw + 0,2·Tg + 0,1·Ta', '0.7·Tnw + 0.2·Tg + 0.1·Ta', '0,7·Tnw + 0,2·Tg + 0,1·Ta'), aire: _('Solo la temperatura del aire', 'Air temperature only', 'Só a temperatura do ar'), media: _('(Tnw + Tg + Ta) / 3', '(Tnw + Tg + Ta) / 3', '(Tnw + Tg + Ta) / 3')},
    lugar: {int: _('interior, sin sol', 'indoors, no sun', 'interior, sem sol'), ext: _('al aire libre, a pleno sol', 'outdoors, in full sun', 'ao ar livre, em pleno sol')},
    preOp: [_('27,0 °C', '27.0 °C', '27,0 °C'), _('29,0 °C', '29.0 °C', '29,0 °C'), _('24,0 °C', '24.0 °C', '24,0 °C'), _('34,0 °C', '34.0 °C', '34,0 °C')],
    afirma: [
      {v: true, txt: _('En el WBGT la temperatura húmeda natural pesa un 70 %.', 'In WBGT the natural wet-bulb temperature weighs 70%.', 'No WBGT a temperatura húmida natural pesa 70 %.'), por: _('Refleja lo difícil que es evaporar el sudor.', 'It reflects how hard it is to evaporate sweat.', 'Reflete a dificuldade de evaporar o suor.')},
      {v: false, txt: _('El mismo WBGT es igual de peligroso para un trabajo sedentario que para uno con mucho esfuerzo físico.', 'The same WBGT is equally dangerous for sedentary work and for heavy physical work.', 'O mesmo WBGT é igualmente perigoso para um trabalho sedentário e para um com muito esforço físico.'), por: _('El valor de referencia baja al subir el metabolismo.', 'The reference value falls as metabolic rate rises.', 'O valor de referência baixa ao subir o metabolismo.')},
      {v: true, txt: _('A pleno sol se usa la fórmula que incluye la temperatura del aire.', 'In full sun the formula including air temperature is used.', 'Em pleno sol usa-se a fórmula que inclui a temperatura do ar.'), por: _('0,7·Tnw + 0,2·Tg + 0,1·Ta.', '0.7·Tnw + 0.2·Tg + 0.1·Ta.', '0,7·Tnw + 0,2·Tg + 0,1·Ta.')},
      {v: false, txt: _('El WBGT es la temperatura que marca un termómetro normal.', 'WBGT is the temperature shown by an ordinary thermometer.', 'O WBGT é a temperatura que marca um termómetro normal.'), por: _('Combina humedad, radiación y aire.', 'It combines humidity, radiation and air.', 'Combina humidade, radiação e ar.')}
    ],
    retos: {
      pre: {enun: _('En una nave sin sol, la temperatura húmeda natural es 24 °C y la de globo 34 °C. ¿Cuál es el WBGT?', 'In a building without sun, natural wet-bulb temperature is 24 °C and globe temperature 34 °C. What is the WBGT?', 'Num pavilhão sem sol, a temperatura húmida natural é 24 °C e a de globo 34 °C. Qual é o WBGT?'),
        pistas: [_('0,7·Tnw + 0,3·Tg.', '0.7·Tnw + 0.3·Tg.', '0,7·Tnw + 0,3·Tg.')], sol: _('27,0 °C.', '27.0 °C.', '27,0 °C.')},
      wbgt: {enun: _('Trabajo {0}: Tnw {1} °C, Tg {2} °C, Ta {3} °C. ¿WBGT en °C?', 'Work {0}: Tnw {1} °C, Tg {2} °C, Ta {3} °C. WBGT in °C?', 'Trabalho {0}: Tnw {1} °C, Tg {2} °C, Ta {3} °C. WBGT em °C?'),
        pistas: [_('Interior: 0,7·Tnw + 0,3·Tg. Con sol: 0,7·Tnw + 0,2·Tg + 0,1·Ta.', 'Indoors: 0.7·Tnw + 0.3·Tg. With sun: 0.7·Tnw + 0.2·Tg + 0.1·Ta.', 'Interior: 0,7·Tnw + 0,3·Tg. Com sol: 0,7·Tnw + 0,2·Tg + 0,1·Ta.')], sol: _('{4} °C.', '{4} °C.', '{4} °C.')},
      formula: {enun: _('Trabajo {0}. ¿Qué fórmula del WBGT se usa?', 'Work {0}. Which WBGT formula is used?', 'Trabalho {0}. Que fórmula do WBGT se usa?'),
        pistas: [_('¿Hay radiación solar directa?', 'Is there direct solar radiation?', 'Há radiação solar direta?')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 6 · Vigilancia de la salud ── */
  vigilancia: {
    ciclo: {
      experimenta: _('Elige una situación y mira qué reconocimiento corresponde, si es voluntario u obligatorio y quién puede ver los resultados.', 'Choose a situation and see which examination applies, whether it is voluntary or compulsory and who may see the results.', 'Escolha uma situação e veja que exame cabe, se é voluntário ou obrigatório e quem pode ver os resultados.'),
      explica: _('Explica cuándo la vigilancia de la salud es voluntaria y cuándo obligatoria, qué tipos hay y cómo se protege la confidencialidad.', 'Explain when health surveillance is voluntary and when compulsory, which types exist and how confidentiality is protected.', 'Explique quando a vigilância da saúde é voluntária e quando obrigatória, que tipos há e como se protege a confidencialidade.'),
      conceptos: [
        _c('vol', _('voluntaria, con excepciones', 'voluntary, with exceptions', 'voluntária, com exceções'), 'voluntari|consentimiento|excepcion', 'voluntar|consent|exception', 'voluntari|consentimento|excec'),
        _c('tipos', _('inicial, periódica y tras ausencia', 'initial, periodic and after absence', 'inicial, periódica e após ausência'), 'inicial|periodic|ausencia', 'initial|periodic|absence', 'inicial|periodic|ausencia'),
        _c('conf', _('confidencialidad', 'confidentiality', 'confidencialidade'), 'confidencial|secreto|intimidad', 'confidential|privacy', 'confidencial|sigilo|privacidade'),
        _c('apto', _('al empresario, solo la aptitud', 'to the employer, only fitness', 'ao empregador, só a aptidão'), 'apto|aptitud|conclusion', 'fit|fitness|conclusion', 'apto|aptidao|conclus')
      ]
    },
    tipo: {inicial: _('Inicial: al incorporarse o al asignar tareas con nuevos riesgos', 'Initial: on joining or on assignment to tasks with new risks', 'Inicial: ao entrar ou ao atribuir tarefas com novos riscos'), retorno: _('Tras una ausencia prolongada por motivos de salud', 'After a prolonged absence for health reasons', 'Após uma ausência prolongada por motivos de saúde'), periodica: _('Periódica', 'Periodic', 'Periódica')},
    banco: [
      {k: 'inicial', txt: _('Una soldadora entra en la empresa', 'A welder joins the company', 'Uma soldadora entra na empresa'), por: _('Tras la incorporación.', 'After joining.', 'Após a entrada.')},
      {k: 'inicial', txt: _('A un administrativo lo pasan a trabajar con disolventes', 'A clerk is moved to work with solvents', 'Um administrativo passa a trabalhar com solventes'), por: _('Nuevas tareas con nuevos riesgos.', 'New tasks with new risks.', 'Novas tarefas com novos riscos.')},
      {k: 'retorno', txt: _('Un carretillero vuelve tras seis meses de baja por una hernia discal', 'A forklift driver returns after six months off with a herniated disc', 'Um operador de empilhador volta após seis meses de baixa por hérnia discal'), por: _('Ausencia prolongada por motivos de salud.', 'Prolonged absence for health reasons.', 'Ausência prolongada por motivos de saúde.')},
      {k: 'periodica', txt: _('Un operario expuesto a ruido hace su control de cada tres años', 'A worker exposed to noise has his three-yearly check', 'Um operário exposto a ruído faz o seu controlo de três em três anos'), por: _('A intervalos según el riesgo.', 'At intervals depending on risk.', 'A intervalos conforme o risco.')}
    ],
    obl: {voluntaria: _('Voluntaria: necesita el consentimiento del trabajador', 'Voluntary: needs the worker’s consent', 'Voluntária: precisa do consentimento do trabalhador'), obligatoria: _('Obligatoria: es una de las excepciones de la Ley 31/1995', 'Compulsory: one of the exceptions of Law 31/1995', 'Obrigatória: é uma das exceções da Lei 31/1995'), empresa: _('La decide el empresario cuando quiera', 'The employer decides whenever he wants', 'Decide-a o empregador quando quiser')},
    banco2: [
      {k: 'obligatoria', txt: _('Trabajo con amianto', 'Work with asbestos', 'Trabalho com amianto'), por: _('Lo exige una norma específica.', 'A specific rule requires it.', 'Exige-o uma norma específica.')},
      {k: 'obligatoria', txt: _('Gruista cuyo estado de salud podría poner en peligro a otros', 'Crane operator whose health could endanger others', 'Gruísta cujo estado de saúde poderia pôr outros em perigo'), por: _('Riesgo para terceros.', 'Risk to third parties.', 'Risco para terceiros.')},
      {k: 'voluntaria', txt: _('Administrativo sin riesgos específicos', 'Clerk with no specific risks', 'Administrativo sem riscos específicos'), por: _('La regla general es la voluntariedad.', 'The general rule is voluntariness.', 'A regra geral é a voluntariedade.')},
      {k: 'voluntaria', txt: _('Teleoperadora en una oficina', 'Call-centre operator in an office', 'Operadora de call center num escritório'), por: _('Sin excepción aplicable.', 'No applicable exception.', 'Sem exceção aplicável.')}
    ],
    quien: {apt: _('El trabajador y el personal sanitario; el empresario solo recibe las conclusiones sobre la aptitud', 'The worker and the health staff; the employer receives only the conclusions on fitness', 'O trabalhador e o pessoal de saúde; o empregador só recebe as conclusões sobre a aptidão'), emp: _('El empresario recibe el informe médico completo', 'The employer receives the full medical report', 'O empregador recebe o relatório médico completo'), rrhh: _('Recursos humanos, para la nómina', 'Human resources, for payroll', 'Os recursos humanos, para o processamento salarial'), todos: _('Cualquier compañero que lo pida', 'Any colleague who asks', 'Qualquer colega que o peça')},
    preOp: [_('Tras una ausencia prolongada por motivos de salud', 'After a prolonged absence for health reasons', 'Após uma ausência prolongada por motivos de saúde'), _('Ninguno: ya tuvo el inicial', 'None: he already had the initial one', 'Nenhum: já teve o inicial'), _('Solo si lo pide el empresario', 'Only if the employer asks', 'Só se o empregador pedir'), _('Periódico, cuando toque', 'Periodic, when due', 'Periódico, quando calhar')],
    afirma: [
      {v: true, txt: _('Los datos de la vigilancia de la salud no pueden usarse para discriminar ni perjudicar al trabajador.', 'Health surveillance data may not be used to discriminate against or harm the worker.', 'Os dados da vigilância da saúde não podem ser usados para discriminar nem prejudicar o trabalhador.'), por: _('Art. 22.4 de la Ley 31/1995.', 'Art. 22.4 of Law 31/1995.', 'Art. 22.4 da Lei 31/1995.')},
      {v: false, txt: _('La vigilancia de la salud es siempre obligatoria para el trabajador.', 'Health surveillance is always compulsory for the worker.', 'A vigilância da saúde é sempre obrigatória para o trabalhador.'), por: _('Es voluntaria salvo excepciones.', 'It is voluntary except for exceptions.', 'É voluntária salvo exceções.')},
      {v: true, txt: _('Los reconocimientos deben ser específicos según los riesgos del puesto.', 'Examinations must be specific to the risks of the job.', 'Os exames devem ser específicos conforme os riscos do posto.'), por: _('Protocolos específicos.', 'Specific protocols.', 'Protocolos específicos.')},
      {v: false, txt: _('El empresario puede pedir el diagnóstico concreto que motivó una baja.', 'The employer may ask for the specific diagnosis behind a sick leave.', 'O empregador pode pedir o diagnóstico concreto que motivou uma baixa.'), por: _('Solo recibe conclusiones sobre la aptitud.', 'He only receives conclusions on fitness.', 'Só recebe conclusões sobre a aptidão.')}
    ],
    retos: {
      pre: {enun: _('Un carretillero vuelve al trabajo tras seis meses de baja por una hernia discal. ¿Qué reconocimiento corresponde?', 'A forklift driver returns to work after six months off with a herniated disc. Which examination applies?', 'Um operador de empilhador volta ao trabalho após seis meses de baixa por hérnia discal. Que exame cabe?'),
        pistas: [_('Mira el artículo 37 del Reglamento de los Servicios de Prevención.', 'See article 37 of the Prevention Services Regulation.', 'Veja o artigo 37 do Regulamento dos Serviços de Prevenção.')], sol: _('Tras una ausencia prolongada por motivos de salud.', 'After a prolonged absence for health reasons.', 'Após uma ausência prolongada por motivos de saúde.')},
      tipo: _CL('¿Qué reconocimiento corresponde? {0}', 'Which examination applies? {0}', 'Que exame cabe? {0}', 'Inicial, tras ausencia o periódico.', 'Initial, after absence or periodic.', 'Inicial, após ausência ou periódico.'),
      obliga: _CL('¿Voluntaria u obligatoria? {0}', 'Voluntary or compulsory? {0}', 'Voluntária ou obrigatória? {0}', 'La regla es la voluntariedad; ¿hay excepción?', 'The rule is voluntariness; is there an exception?', 'A regra é a voluntariedade; há exceção?'),
      quien: {enun: _('¿Quién puede conocer los resultados de un reconocimiento médico laboral?', 'Who may know the results of an occupational medical examination?', 'Quem pode conhecer os resultados de um exame médico laboral?'),
        pistas: [_('Confidencialidad.', 'Confidentiality.', 'Confidencialidade.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: _VF
    }
  },

  /* ── 7 · Razón de mortalidad estandarizada ── */
  smr: {
    ciclo: {
      experimenta: _('Cambia las muertes observadas y las esperadas en una cohorte laboral y mira la razón de mortalidad estandarizada y su intervalo de confianza.', 'Change observed and expected deaths in an occupational cohort and see the standardised mortality ratio and its confidence interval.', 'Mude as mortes observadas e esperadas numa coorte laboral e veja a razão de mortalidade padronizada e o seu intervalo de confiança.'),
      explica: _('Explica de dónde salen las muertes esperadas, cómo se interpreta la razón y por qué el «efecto del trabajador sano» la puede bajar.', 'Explain where expected deaths come from, how the ratio is interpreted and why the healthy worker effect can lower it.', 'Explique de onde vêm as mortes esperadas, como se interpreta a razão e porque o efeito do trabalhador saudável a pode baixar.'),
      conceptos: [
        _c('esp', _('esperadas con tasas de referencia', 'expected with reference rates', 'esperadas com taxas de referência'), 'esperad|tasa|referencia|poblacion general', 'expected|rate|reference|general population', 'esperad|taxa|referencia|populacao geral'),
        _c('oe', _('observadas entre esperadas', 'observed over expected', 'observadas sobre esperadas'), 'observad|cociente|dividir', 'observed|ratio|divid', 'observad|quociente|dividir'),
        _c('ic', _('intervalo de confianza que incluye o no 1', 'confidence interval including 1 or not', 'intervalo de confiança que inclui ou não 1'), 'intervalo|incluye 1|significativ', 'interval|includes 1|significan', 'intervalo|inclui 1|significativ'),
        _c('sano', _('efecto del trabajador sano', 'healthy worker effect', 'efeito do trabalhador saudável'), 'trabajador sano|sesgo|seleccion', 'healthy worker|bias|selection', 'trabalhador saudavel|vies|selecao')
      ]
    },
    interp: {exceso: _('Exceso de mortalidad estadísticamente significativo (el intervalo queda por encima de 1)', 'Statistically significant excess mortality (the interval lies above 1)', 'Excesso de mortalidade estatisticamente significativo (o intervalo fica acima de 1)'), defecto: _('Defecto significativo (el intervalo queda por debajo de 1)', 'Significant deficit (the interval lies below 1)', 'Défice significativo (o intervalo fica abaixo de 1)'), nada: _('Sin diferencia significativa (el intervalo incluye 1)', 'No significant difference (the interval includes 1)', 'Sem diferença significativa (o intervalo inclui 1)'), protege: _('Demuestra que ese trabajo protege la salud', 'It shows that this work protects health', 'Demonstra que esse trabalho protege a saúde')},
    preOp: [_('1,5', '1.5', '1,5'), _('0,67', '0.67', '0,67'), _('10', '10', '10'), _('50', '50', '50')],
    afirma: [
      {v: true, txt: _('Una razón de 1,5 significa un 50 % más de muertes de las esperadas.', 'A ratio of 1.5 means 50% more deaths than expected.', 'Uma razão de 1,5 significa mais 50 % de mortes do que as esperadas.'), por: _('O / E = 1,5.', 'O / E = 1.5.', 'O / E = 1,5.')},
      {v: false, txt: _('Una razón por debajo de 1 en una cohorte de trabajadores demuestra que el trabajo protege.', 'A ratio below 1 in a worker cohort proves that the job is protective.', 'Uma razão abaixo de 1 numa coorte de trabalhadores demonstra que o trabalho protege.'), por: _('Puede deberse al efecto del trabajador sano.', 'It may be due to the healthy worker effect.', 'Pode dever-se ao efeito do trabalhador saudável.')},
      {v: true, txt: _('Las muertes esperadas se calculan aplicando las tasas de la población de referencia a los años-persona de la cohorte.', 'Expected deaths are computed by applying reference population rates to the cohort’s person-years.', 'As mortes esperadas calculam-se aplicando as taxas da população de referência aos anos-pessoa da coorte.'), por: _('Por grupos de edad y sexo.', 'By age and sex group.', 'Por grupos de idade e sexo.')},
      {v: false, txt: _('Con 3 muertes observadas y 1,5 esperadas, el exceso ya es seguro.', 'With 3 observed and 1.5 expected deaths, the excess is already certain.', 'Com 3 mortes observadas e 1,5 esperadas, o excesso já é seguro.'), por: _('El intervalo es muy ancho e incluye 1.', 'The interval is very wide and includes 1.', 'O intervalo é muito largo e inclui 1.')}
    ],
    retos: {
      pre: {enun: _('En una cohorte de trabajadores de una fundición se observan 30 muertes por cáncer de pulmón y se esperaban 20. ¿Cuál es la razón de mortalidad estandarizada?', 'In a cohort of foundry workers 30 lung cancer deaths are observed and 20 were expected. What is the standardised mortality ratio?', 'Numa coorte de trabalhadores de uma fundição observam-se 30 mortes por cancro do pulmão e esperavam-se 20. Qual é a razão de mortalidade padronizada?'),
        pistas: [_('Observadas / esperadas.', 'Observed / expected.', 'Observadas / esperadas.')], sol: _('1,5.', '1.5.', '1,5.')},
      razon: {enun: _('Cohorte laboral: {0} muertes observadas y {1} esperadas. ¿Razón de mortalidad estandarizada?', 'Occupational cohort: {0} observed and {1} expected deaths. Standardised mortality ratio?', 'Coorte laboral: {0} mortes observadas e {1} esperadas. Razão de mortalidade padronizada?'),
        pistas: [_('O / E.', 'O / E.', 'O / E.')], sol: _('{2}.', '{2}.', '{2}.')},
      esperadas: {enun: _('Años-persona de la cohorte: {0} de 40-49 años, {1} de 50-59 y {2} de 60-69. Tasas de referencia por 1000 años-persona: {3}, {4} y {5}. ¿Muertes esperadas?', 'Cohort person-years: {0} aged 40-49, {1} aged 50-59 and {2} aged 60-69. Reference rates per 1000 person-years: {3}, {4} and {5}. Expected deaths?', 'Anos-pessoa da coorte: {0} de 40-49 anos, {1} de 50-59 e {2} de 60-69. Taxas de referência por 1000 anos-pessoa: {3}, {4} e {5}. Mortes esperadas?'),
        pistas: [_('Σ tasa × años-persona / 1000.', 'Σ rate × person-years / 1000.', 'Σ taxa × anos-pessoa / 1000.')], sol: _('{6}.', '{6}.', '{6}.')},
      interpreta: {enun: _('{0} muertes observadas y {1} esperadas: razón {2}, intervalo de confianza del 95 % {3}–{4}. ¿Cómo se interpreta?', '{0} observed and {1} expected deaths: ratio {2}, 95% confidence interval {3}–{4}. How is it interpreted?', '{0} mortes observadas e {1} esperadas: razão {2}, intervalo de confiança a 95 % {3}–{4}. Como se interpreta?'),
        pistas: [_('¿El intervalo incluye el 1?', 'Does the interval include 1?', 'O intervalo inclui o 1?')], sol: _('{5}.', '{5}.', '{5}.')},
      afirma: _VF
    }
  },

  /* ── 8 · Enfoque pericial ── */
  pericial: {
    ciclo: {
      experimenta: _('Elige un hallazgo de un informe pericial y mira qué criterio de causalidad apoya; elige una secuela y mira el grado de incapacidad permanente.', 'Choose a finding in an expert report and see which causality criterion it supports; choose a sequela and see the grade of permanent disability.', 'Escolha um achado de um relatório pericial e veja que critério de causalidade apoia; escolha uma sequela e veja o grau de incapacidade permanente.'),
      explica: _('Explica qué criterios usa el perito para establecer el nexo causal entre el trabajo y la lesión, y en qué se diferencian los grados de incapacidad permanente.', 'Explain which criteria the expert uses to establish the causal link between work and injury, and how the grades of permanent disability differ.', 'Explique que critérios usa o perito para estabelecer o nexo causal entre o trabalho e a lesão, e em que diferem os graus de incapacidade permanente.'),
      conceptos: [
        _c('crono', _('relación en el tiempo', 'relationship in time', 'relação no tempo'), 'cronolog|tiempo|latencia', 'chronolog|time|latency', 'cronolog|tempo|latencia'),
        _c('topo', _('localización concordante', 'matching location', 'localização concordante'), 'topograf|localiza|zona', 'topograph|location|site', 'topograf|localiza|zona'),
        _c('excl', _('excluir otras causas', 'exclude other causes', 'excluir outras causas'), 'exclu|otra causa|estado anterior', 'exclu|other cause|prior state', 'exclu|outra causa|estado anterior'),
        _c('grado', _('profesión habitual o toda profesión', 'usual occupation or any occupation', 'profissão habitual ou qualquer profissão'), 'habitual|toda profesion|absoluta|total|gran invalidez', 'usual|any occupation|absolute|total|severe', 'habitual|qualquer profissao|absoluta|total|grande invalidez')
      ]
    },
    crit: {crono: _('Criterio cronológico', 'Chronological criterion', 'Critério cronológico'), topo: _('Criterio topográfico', 'Topographic criterion', 'Critério topográfico'), intens: _('Intensidad o dosis de la exposición', 'Intensity or dose of exposure', 'Intensidade ou dose da exposição'), excl: _('Exclusión de otras causas', 'Exclusion of other causes', 'Exclusão de outras causas'), cont: _('Continuidad sintomática', 'Symptom continuity', 'Continuidade sintomática')},
    banco: [
      {k: 'crono', txt: _('Los síntomas aparecen a los dos días de empezar a usar el nuevo disolvente', 'Symptoms appear two days after starting to use the new solvent', 'Os sintomas aparecem dois dias depois de começar a usar o novo solvente'), por: _('Tiempo coherente entre exposición y efecto.', 'Consistent time between exposure and effect.', 'Tempo coerente entre exposição e efeito.')},
      {k: 'topo', txt: _('La dermatitis está justo en las manos y antebrazos que tocan el cemento', 'The dermatitis is exactly on the hands and forearms that touch cement', 'A dermatite está exatamente nas mãos e antebraços que tocam o cimento'), por: _('La lesión está donde actuó el agente.', 'The lesion is where the agent acted.', 'A lesão está onde o agente atuou.')},
      {k: 'intens', txt: _('La hipoacusia es mayor en los que llevan más años en la zona más ruidosa', 'Hearing loss is greater in those with more years in the noisiest area', 'A hipoacusia é maior nos que estão há mais anos na zona mais ruidosa'), por: _('Relación dosis-respuesta.', 'Dose-response relationship.', 'Relação dose-resposta.')},
      {k: 'excl', txt: _('Se descartan atopia, aficiones con sustancias químicas y otra dermatosis previa', 'Atopy, hobbies with chemicals and prior dermatosis are ruled out', 'Excluem-se atopia, passatempos com substâncias químicas e dermatose prévia'), por: _('No hay otra causa que lo explique.', 'No other cause explains it.', 'Não há outra causa que o explique.')},
      {k: 'cont', txt: _('El dolor lumbar empieza al levantar la carga y no desaparece hasta la cirugía', 'Low back pain starts when lifting the load and does not disappear until surgery', 'A dor lombar começa ao levantar a carga e não desaparece até à cirurgia'), por: _('Síntomas puente sin interrupción.', 'Bridging symptoms without interruption.', 'Sintomas ponte sem interrupção.')}
    ],
    grado: {parcial: _('Incapacidad permanente parcial', 'Partial permanent disability', 'Incapacidade permanente parcial'), total: _('Incapacidad permanente total para la profesión habitual', 'Total permanent disability for the usual occupation', 'Incapacidade permanente total para a profissão habitual'), absoluta: _('Incapacidad permanente absoluta', 'Absolute permanent disability', 'Incapacidade permanente absoluta'), gran: _('Gran invalidez', 'Severe disability requiring assistance (gran invalidez)', 'Grande invalidez')},
    banco2: [
      {k: 'parcial', txt: _('Rinde al menos un 33 % menos en su profesión, pero puede hacer sus tareas fundamentales', 'Performs at least 33% less in their occupation but can do the core tasks', 'Rende pelo menos 33 % menos na profissão, mas pode fazer as tarefas fundamentais'), por: _('Disminución sin impedir las tareas fundamentales.', 'Reduction without preventing core tasks.', 'Diminuição sem impedir as tarefas fundamentais.')},
      {k: 'total', txt: _('Un albañil con una secuela de hombro que le impide su oficio, pero puede trabajar de conserje', 'A bricklayer with a shoulder sequela that prevents his trade, but he can work as a caretaker', 'Um pedreiro com uma sequela de ombro que o impede do ofício, mas pode trabalhar como porteiro'), por: _('Inhabilita para la profesión habitual, no para otras.', 'Disabled for the usual occupation, not for others.', 'Inabilita para a profissão habitual, não para outras.')},
      {k: 'absoluta', txt: _('Insuficiencia respiratoria grave que impide cualquier trabajo', 'Severe respiratory failure that prevents any work', 'Insuficiência respiratória grave que impede qualquer trabalho'), por: _('Inhabilita para toda profesión u oficio.', 'Disabled for any occupation.', 'Inabilita para qualquer profissão ou ofício.')},
      {k: 'gran', txt: _('Tetraplejia: necesita a otra persona para comer, vestirse y asearse', 'Tetraplegia: needs another person to eat, dress and wash', 'Tetraplegia: precisa de outra pessoa para comer, vestir-se e lavar-se'), por: _('Necesita ayuda para los actos esenciales de la vida.', 'Needs help for the essential acts of life.', 'Precisa de ajuda para os atos essenciais da vida.')}
    ],
    preOp: [_('Criterio topográfico', 'Topographic criterion', 'Critério topográfico'), _('Criterio cronológico', 'Chronological criterion', 'Critério cronológico'), _('Exclusión de otras causas', 'Exclusion of other causes', 'Exclusão de outras causas'), _('No apoya el nexo causal', 'It does not support the causal link', 'Não apoia o nexo causal')],
    afirma: [
      {v: true, txt: _('El perito informa sobre el nexo causal, pero la calificación jurídica la deciden el INSS o el juez.', 'The expert reports on the causal link, but the legal classification is decided by the Social Security institute or the judge.', 'O perito informa sobre o nexo causal, mas a qualificação jurídica decide-a o INSS ou o juiz.'), por: _('Perito informa, el órgano decide.', 'The expert reports, the body decides.', 'O perito informa, o órgão decide.')},
      {v: false, txt: _('La incapacidad permanente total impide trabajar en cualquier profesión.', 'Total permanent disability prevents work in any occupation.', 'A incapacidade permanente total impede trabalhar em qualquer profissão.'), por: _('Eso es la absoluta; la total es para la profesión habitual.', 'That is absolute; total is for the usual occupation.', 'Isso é a absoluta; a total é para a profissão habitual.')},
      {v: true, txt: _('Un estado anterior que se agrava por el trabajo puede seguir teniendo relación con el trabajo.', 'A prior condition aggravated by work may still be related to work.', 'Um estado anterior que se agrava pelo trabalho pode continuar a ter relação com o trabalho.'), por: _('El agravamiento también cuenta.', 'Aggravation counts too.', 'O agravamento também conta.')},
      {v: false, txt: _('Que la lesión aparezca después de la exposición basta para probar el nexo causal.', 'An injury appearing after exposure is enough to prove the causal link.', 'Que a lesão apareça depois da exposição basta para provar o nexo causal.'), por: _('Hacen falta más criterios.', 'More criteria are needed.', 'São precisos mais critérios.')}
    ],
    retos: {
      pre: {enun: _('En un informe pericial consta que la dermatitis está justo en las manos y antebrazos que tocan el cemento. ¿Qué criterio de causalidad apoya?', 'An expert report notes that the dermatitis is exactly on the hands and forearms that touch cement. Which causality criterion does it support?', 'Num relatório pericial consta que a dermatite está exatamente nas mãos e antebraços que tocam o cimento. Que critério de causalidade apoia?'),
        pistas: [_('¿Dónde está la lesión?', 'Where is the lesion?', 'Onde está a lesão?')], sol: _('Criterio topográfico.', 'Topographic criterion.', 'Critério topográfico.')},
      criterio: _CL('¿Qué criterio de causalidad apoya? {0}', 'Which causality criterion does it support? {0}', 'Que critério de causalidade apoia? {0}', 'Tiempo, lugar, dosis, exclusión o continuidad.', 'Time, location, dose, exclusion or continuity.', 'Tempo, local, dose, exclusão ou continuidade.'),
      grado: _CL('¿Qué grado de incapacidad permanente es? {0}', 'Which grade of permanent disability is it? {0}', 'Que grau de incapacidade permanente é? {0}', '¿Puede hacer su trabajo, otro trabajo, ninguno, o necesita ayuda?', 'Can they do their job, another job, none, or do they need help?', 'Pode fazer o seu trabalho, outro, nenhum, ou precisa de ajuda?'),
      afirma: _VF
    }
  }
};
