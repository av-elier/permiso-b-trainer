// Complete Generator for Tema 11: Accidentes y primeros auxilios
// Rules (38 statements) + Quiz Bank (38 questions) + Verification & JSON output

const fs = require('fs');
const path = require('path');

const rules = [
  // SECCIÓN 1: MAGNITUD, CAUSAS Y COSTES DE LOS ACCIDENTES DE TRÁFICO
  {
    id: "T11_S01",
    section_num: 1,
    section_title_es: "1. El accidente de tráfico como suceso evitable y costes globales",
    section_title_ru: "1. ДТП как предотвратимое событие и общие издержки аварийности",
    source_text_es: "Los accidentes de tráfico no son sucesos debidos al azar o a la casualidad, sino acontecimientos evitables y previsibles en los que el factor humano (las decisiones, distracciones o imprudencias del conductor) interviene como causa determinante o desencadenante en entre el 70% y el 90% de los casos. Además del incalculable sufrimiento humano, conllevan cuantiosos costes económicos, sanitarios, materiales y administrativos soportados por toda la sociedad.",
    translation_ru: "Дорожно-транспортные происшествия не являются результатом слепой случайности или судьбы, а представляют собой предотвратимые и предсказуемые события, в которых человеческий фактор (ошибки, отвлечение внимания или неосторожность водителя) является определяющей или запускающей причиной в 70–90% случаев. Помимо неизмеримых человеческих страданий, ДТП влекут огромные экономические, медицинские, материальные и административные издержки, ложащиеся на все общество.",
    linguistic_breakdown: {
      syntax_pattern: "Definición causal analítica con cuantificación estadística e imputabilidad subjetiva ('no son sucesos debidos al azar sino evitables y previsibles... el factor humano interviene en el 70% al 90%... conllevan cuantiosos costes soportados por la sociedad').",
      deontic_modality: "IMPUTABILIDAD CAUSAL PREVENTIVA",
      modality_marker: "son acontecimientos evitables y previsibles, interviene como causa determinante en 70-90%",
      subject_target: "Todos los conductores y usuarios de las vías públicas",
      scope_categories: ["Factor humano (70-90%)", "Accidente evitable", "Costes sociales y sanitarios"],
      action_predicate: "Conducción preventiva y consciente para erradicar las conductas de riesgo",
      conditions_exceptions: "Los fallos puramente mecánicos o del estado de la vía representan un porcentaje inferior al 10-15%",
      legal_consequences: "La imprudencia grave o negligencia al volante genera responsabilidad penal y civil por daños a terceros"
    },
    key_vocabulary: [
      { term: "factor humano (70-90%)", pos: "sustantivo + porcentaje", translation_ru: "человеческий фактор (70-90%)", note: "Главная причина дорожных аварий" },
      { term: "suceso evitable y previsible", pos: "sustantivo + adjetivos", translation_ru: "предотвратимое и предсказуемое событие", note: "ДТП — это не случайность, а следствие ошибки" },
      { term: "costes sanitarios y materiales", pos: "sustantivo + adjetivos", translation_ru: "медицинские и материальные издержки", note: "Колоссальные расходы общества на лечение и ремонт" }
    ]
  },
  {
    id: "T11_S02",
    section_num: 1,
    section_title_es: "1. Vías y momentos de mayor riesgo: Carreteras convencionales y fines de semana",
    section_title_ru: "1. Места и время наивысшего риска: Обычные загородные трассы и выходные дни",
    source_text_es: "Las carreteras convencionales son las vías más peligrosas, concentrando más del 75% de las víctimas mortales en accidentes de tráfico interurbanos, debido principalmente a las colisiones frontales, salidas de vía e invasiones del sentido contrario. Temporalmente, el mayor número de siniestros graves se registra durante los fines de semana, los días festivos, las operaciones de salida y retorno de vacaciones, y en los desplazamientos diarios de ida o vuelta al trabajo (accidentes laborales 'in itinere').",
    translation_ru: "Обычные двухполосные загородные трассы (carreteras convencionales) являются наиболее опасными, концентрируя более 75% смертельных случаев при загородных ДТП, главным образом из-за лобовых столкновений, съездов с дороги и выездов на встречную полосу. Во временном разрезе наибольшее число тяжелых аварий фиксируется в выходные и праздничные дни, во время массовых сезонных выездов/возвращений из отпусков, а также в ежедневных поездках на работу и с работы (несчастные случаи «in itinere»).",
    linguistic_breakdown: {
      syntax_pattern: "Concentración locativa y temporal estadística ('Las carreteras convencionales son las más peligrosas concentrando más del 75% de víctimas mortales... el mayor número se registra durante los fines de semana y desplazamientos in itinere').",
      deontic_modality: "ALERTA PREVENTIVA SITUACIONAL Y LOCATIVA",
      modality_marker: "concentrando más del 75% de víctimas mortales, el mayor número se registra",
      subject_target: "Conductores en vías secundarias y en horarios de ocio o conmutación",
      scope_categories: ["Carreteras convencionales (75% muertos)", "Colisión frontal", "Fines de semana", "Accidentes in itinere"],
      action_predicate: "Incremento extremo de la cautela en trazados de doble sentido sin separación física",
      conditions_exceptions: "Aunque las autopistas tienen mayores velocidades, son estadísticamente mucho más seguras que las vías convencionales",
      legal_consequences: "La comisión de imprudencias en vías de doble sentido incrementa drásticamente la probabilidad de homicidio por imprudencia"
    },
    key_vocabulary: [
      { term: "carreteras convencionales (75% de muertes)", pos: "sustantivo + locución", translation_ru: "обычные загородные трассы (75% смертей)", note: "Самый опасный тип дорог в Испании" },
      { term: "colisión frontal", pos: "sustantivo + adjetivo", translation_ru: "лобовое столкновение", note: "Наиболее частый смертельный тип ДТП на трассе" },
      { term: "accidentes in itinere", pos: "locución jurídica latina", translation_ru: "аварии по пути на работу или с работы", note: "Классифицируются как производственные травмы" }
    ]
  },

  // SECCIÓN 2: OBLIGACIÓN LEGAL DE AUXILIO Y DELITO DE OMISIÓN DEL DEBER DE SOCORRO
  {
    id: "T11_S03",
    section_num: 2,
    section_title_es: "2. Obligación universal de auxilio a las víctimas de tráfico",
    section_title_ru: "2. Всеобщая юридическая обязанность оказания помощи пострадавшим в ДТП",
    source_text_es: "Todo usuario de las vías públicas que esté implicado en un accidente de tráfico, lo presencie o tenga conocimiento de él, está legalmente obligado a detenerse de forma inmediata si no compromete la seguridad y a prestar auxilio a las víctimas o solicitarlo con la mayor urgencia, salvo que la ayuda ya se encuentre debidamente organizada por las fuerzas de seguridad o los servicios de rescate.",
    translation_ru: "Любой участник дорожного движения, оказавшийся участником ДТП, ставший его очевидцем или узнавший о нем, обязан по закону немедленно остановиться (если это не создает угрозы безопасности) и оказать помощь пострадавшим либо незамедлительно вызвать спасательные службы, кроме случаев, когда помощь уже надлежащим образом организована полицией или экстренными службами.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato imperativo universal subjetivo con salvaguarda de seguridad y cláusula de relevo organizativo ('Todo usuario que esté implicado, lo presencie o tenga conocimiento... está legalmente obligado a detenerse y prestar auxilio... salvo que la ayuda ya se encuentre debidamente organizada').",
      deontic_modality: "OBLIGACIÓN LEGAL UNIVERSAL DE AUXILIO",
      modality_marker: "está legalmente obligado a detenerse y a prestar auxilio, salvo que la ayuda ya se encuentre organizada",
      subject_target: "Todos los usuarios de la vía (implicados, testigos y conocedores)",
      scope_categories: ["Deber de auxilio", "Parada inmediata", "Auxilio organizado", "Seguridad"],
      action_predicate: "Inmovilización cautelar del vehículo y activación de socorro sanitario",
      conditions_exceptions: "Si en el lugar ya hay ambulancias y patrullas de la Guardia Civil atendiendo, está prohibido pararse para no entorpecer el rescate",
      legal_consequences: "Abandonar el lugar del accidente sin prestar auxilio acarrea severas penas privativas de libertad"
    },
    key_vocabulary: [
      { term: "obligado a prestar auxilio", pos: "participio + locución verbal", translation_ru: "обязан оказать первую помощь", note: "Прямой долг каждого водителя и свидетеля" },
      { term: "salvo que la ayuda esté organizada", pos: "locución condicional exceptiva", translation_ru: "кроме случаев, когда помощь уже организована", note: "Если скорая на месте — проезжайте мимо" },
      { term: "usuario implicado o testigo", pos: "sustantivo coordinado", translation_ru: "участник аварии или очевидец", note: "Круг лиц, обязанных действовать" }
    ]
  },
  {
    id: "T11_S04",
    section_num: 2,
    section_title_es: "2. Delito de omisión del deber de socorro (Artículo 195 del Código Penal)",
    section_title_ru: "2. Преступление: Оставление в опасности (Статья 195 Уголовного кодекса Испании)",
    source_text_es: "El conductor que no socorra a una persona que se halle desamparada y en peligro manifiesto y grave, cuando pudiera hacerlo sin riesgo propio ni de terceros, comete el delito de omisión del deber de socorro tipificado en el artículo 195 del Código Penal, castigado con penas de prisión de seis meses a cuatro años si el accidente fue ocasionado por el propio conductor por imprudencia.",
    translation_ru: "Водитель, не оказавший помощи человеку, находящемуся в беспомощном состоянии и в явной серьезной опасности, когда он мог сделать это без риска для себя или третьих лиц, совершает уголовное преступление — оставление в опасности (omisión del deber de socorro), предусмотренное статьей 195 УК Испании, наказываемое лишением свободы на срок от 6 месяцев до 4 лет, если ДТП произошло по неосторожности самого водителя.",
    linguistic_breakdown: {
      syntax_pattern: "Tipificación penal incriminatoria condicionada a la concurrencia de desamparo, riesgo grave y viabilidad de rescate ('El conductor que no socorra a una persona desamparada y en peligro grave, cuando pudiera hacerlo sin riesgo... comete delito... castigado con penas de prisión de seis meses a cuatro años').",
      deontic_modality: "TIPIFICACIÓN PENAL SEVERA POR OMISIÓN DEBER SOCORRO",
      modality_marker: "comete el delito de omisión del deber de socorro, castigado con penas de prisión",
      subject_target: "Conductores y transeúntes que huyen o desatienden a víctimas graves",
      scope_categories: ["Delito penal art. 195 CP", "Omisión del deber de socorro", "Prisión de 6 meses a 4 años", "Fuga del siniestro"],
      action_predicate: "Auxilio directo inexcusable o llamada inmediata a los servicios de socorro",
      conditions_exceptions: "Si ayudar directamente entraña riesgo físico vital para el rescatador, cumple la ley llamando de inmediato al 112",
      legal_consequences: "Darse a la fuga tras causar un accidente con víctimas añade el delito específico de abandono del lugar del siniestro (art. 382 bis CP)"
    },
    key_vocabulary: [
      { term: "omisión del deber de socorro", pos: "locución jurídica sustantiva", translation_ru: "оставление в опасности (неоказание помощи)", note: "Тяжкое уголовное преступление" },
      { term: "desamparada y en peligro grave", pos: "locución adjetiva", translation_ru: "в беспомощном состоянии и смертельной опасности", note: "Юридический критерий статьи 195 УК" },
      { term: "penas de prisión (hasta 4 años)", pos: "sustantivo + locución", translation_ru: "тюремное заключение до 4 лет", note: "Наказание виновнику, сбежавшему с места ДТП" }
    ]
  },
  {
    id: "T11_S05",
    section_num: 2,
    section_title_es: "2. Exención de detención ante auxilio organizado y prevención del efecto mirón",
    section_title_ru: "2. Освобождение от остановки при организованной помощи и запрет «эффекта зеваки»",
    source_text_es: "Los conductores que presencien o se aproximen a un accidente en el que la asistencia sanitaria y policial ya se encuentre presente y debidamente organizada en el lugar, tienen prohibido detenerse a curiosear (efecto mirón), debiendo continuar su marcha con precaución sin reducir innecesariamente la velocidad, para evitar retenciones y nuevos accidentes por alcance.",
    translation_ru: "Водители, ставшие свидетелями или приближающиеся к месту ДТП, где медицинская помощь и полиция уже присутствуют и спасательные работы надлежащим образом организованы, не имеют права останавливаться из любопытства («эффект зеваки» / efecto mirón) и обязаны осторожно продолжать движение без неоправданного снижения скорости, чтобы не создавать заторов и вторичных попутных аварий.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción de detención superflua y mandato de fluidez cautelar ('tienen prohibido detenerse a curiosear... debiendo continuar su marcha con precaución sin reducir innecesariamente la velocidad para evitar retenciones').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE DETENCIÓN INJUSTIFICADA Y MANDATO DE CONTINUIDAD",
      modality_marker: "tienen prohibido detenerse a curiosear, debiendo continuar su marcha con precaución",
      subject_target: "Conductores que transitan junto a siniestros ya balizados y atendidos",
      scope_categories: ["Efecto mirón", "Auxilio organizado", "Prohibición de parar", "Prevención de retenciones"],
      action_predicate: "Paso continuado con atención centrada en la carretera sin mirar morbosamente",
      conditions_exceptions: "Solo se detendrán si un agente de tráfico solicita expresamente su colaboración o indica el alto",
      legal_consequences: "Frenar bruscamente para mirar o filmar un accidente con el móvil constituye infracción grave (200€ y 6 puntos si se sujeta el teléfono)"
    },
    key_vocabulary: [
      { term: "efecto mirón (curiosear)", pos: "sustantivo masculino + locución", translation_ru: "«эффект зеваки» (разглядывание аварии)", note: "Приводит к образованию многокилометровых пробок и новых аварий" },
      { term: "asistencia debidamente organizada", pos: "sustantivo + locución", translation_ru: "надлежащим образом организованная помощь", note: "Условие, освобождающее от обязанности останавливаться" },
      { term: "continuar la marcha con precaución", pos: "locución verbal", translation_ru: "осторожно продолжать движение", note: "Правильное поведение при виде скорой и полиции на месте ДТП" }
    ]
  },

  // SECCIÓN 3: PROTOCOLO P.A.S. (PROTEGER - AVISAR - SOCORRER)
  {
    id: "T11_S06",
    section_num: 3,
    section_title_es: "3. La regla de oro universal de actuación: Protocolo P.A.S.",
    section_title_ru: "3. Главное универсальное правило действий при аварии: Протокол P.A.S.",
    source_text_es: "La conducta que debe seguir todo usuario al presenciar o intervenir en un accidente de tráfico está regida de forma estricta por el protocolo universal P.A.S., cuyas siglas definen el orden cronológico e inmutable de actuación: 1º Proteger el lugar del siniestro (para evitar nuevos accidentes); 2º Avisar a los servicios de emergencias a través del teléfono 112; y 3º Socorrer a las víctimas. Alterar este orden o intentar socorrer antes de proteger y avisar constituye un gravísimo error que puede costar la vida a las víctimas y a los propios rescatadores.",
    translation_ru: "Порядок действий, которому обязан следовать любой человек при обнаружении ДТП или участии в нем, строго регламентирован универсальным протоколом P.A.S., чья аббревиатура определяет неизменную хронологическую последовательность действий: 1º Proteger — защитить и обезопасить место происшествия (во избежание новых аварий); 2º Avisar — вызвать экстренные службы по номеру 112; и 3º Socorrer — оказать первую помощь пострадавшим. Нарушение этой последовательности или попытка броситься спасать раненых до защиты места и вызова помощи — грубейшая ошибка, стоящая жизни спасателям и пострадавшим.",
    linguistic_breakdown: {
      syntax_pattern: "Trilogía secuencial cronológica obligatoria indeformable ('regida de forma estricta por el protocolo universal P.A.S.: 1º Proteger... 2º Avisar... 3º Socorrer... Alterar este orden constituye un gravísimo error').",
      deontic_modality: "ORDEN PROTOCOLARIO CRONOLÓGICO TAXATIVO",
      modality_marker: "orden cronológico e inmutable de actuación, alterar este orden constituye un gravísimo error",
      subject_target: "Todos los intervinientes en el escenario del accidente",
      scope_categories: ["Protocolo P.A.S.", "1º Proteger", "2º Avisar", "3º Socorrer", "Secuencia inmutable"],
      action_predicate: "Ejecución rigurosa paso a paso sin omitir fases de autoprotección",
      conditions_exceptions: "Nunca se debe pasar a la fase de socorro sin haber asegurado previamente la vía y comunicado la emergencia al 112",
      legal_consequences: "La falta de señalización protectora puede acarrear responsabilidad civil o penal si provoca atropellos secundarios"
    },
    key_vocabulary: [
      { term: "protocolo P.A.S.", pos: "sigla técnica", translation_ru: "протокол P.A.S. (Proteger - Avisar - Socorrer)", note: "Фундаментальная основа безопасности DGT" },
      { term: "orden cronológico e inmutable", pos: "sustantivo + adjetivos", translation_ru: "неизменный хронологический порядок", note: "Нельзя менять местами этапы спасения!" },
      { term: "evitar nuevos accidentes", pos: "verbo + sustantivo", translation_ru: "предотвратить вторичные ДТП", note: "Цель первой фазы (Proteger)" }
    ]
  },
  {
    id: "T11_S07",
    section_num: 3,
    section_title_es: "3. Fase 'P' (Proteger): Aseguramiento de la zona, corte de contacto y prohibición de fumar",
    section_title_ru: "3. Фаза «P» (Proteger): Безопасность зоны, отключение зажигания и запрет курения",
    source_text_es: "En la fase de Proteger, el rescatador debe garantizar en primer lugar su propia seguridad y la de los demás: estacionar su vehículo fuera de la calzada en lugar seguro, encender las luces de posición y de emergencia, cortar el encendido y apagar el motor de los vehículos accidentados, inmovilizarlos con el freno de estacionamiento y prohibir de forma terminante fumar o encender fuegos en las inmediaciones ante el riesgo latente de vertidos de combustible o gases inflamables.",
    translation_ru: "В фазе «Proteger» (Защитить) спасатель должен в первую очередь обеспечить собственную безопасность и безопасность окружающих: припарковать свой автомобиль за пределами проезжей части в безопасном месте, включить габаритные огни и аварийную сигнализацию, выключить зажигание и заглушить моторы разбитых машин, зафиксировать их стояночным тормозом и категорически запретить курение или открытый огонь поблизости из-за скрытого риска утечки топлива или воспламеняющихся газов.",
    linguistic_breakdown: {
      syntax_pattern: "Conjunto preceptivo de medidas de neutralización de riesgos secundarios ('debe garantizar en primer lugar su propia seguridad... estacionar fuera de la calzada... cortar el encendido... prohibir de forma terminante fumar ante el riesgo de combustible').",
      deontic_modality: "OBLIGACIÓN PREVENTIVA DE NEUTRALIZACIÓN DE RIESGOS",
      modality_marker: "debe garantizar en primer lugar, prohibir de forma terminante fumar",
      subject_target: "Primeros intervinientes en el lugar del siniestro",
      scope_categories: ["Proteger la zona", "Cortar el contacto", "Prohibición de fumar", "Riesgo de explosión"],
      action_predicate: "Desactivación de fuentes de ignición mecánica y humana",
      conditions_exceptions: "Si el vehículo accidentado está ardiendo, debe intentarse sofocar con extintor dirigiendo el chorro a la base de las llamas, nunca al humo",
      legal_consequences: "Encender un cigarrillo en un escenario de siniestro con derrame de gasolina constituye negligencia temeraria"
    },
    key_vocabulary: [
      { term: "cortar el encendido del motor", pos: "locución verbal", translation_ru: "выключить зажигание (заглушить двигатель)", note: "Предотвращает пожар от искры" },
      { term: "prohibición terminante de fumar", pos: "sustantivo + locución", translation_ru: "категорический запрет на курение", note: "Опасность возгорания пролитого бензина" },
      { term: "estacionar fuera de la calzada", pos: "locución verbal", translation_ru: "припарковаться за пределами проезжей части", note: "Не блокировать дорогу для машин скорой помощи" }
    ]
  },
  {
    id: "T11_S08",
    section_num: 3,
    section_title_es: "3. Fase 'P' (Proteger): Chaleco reflectante obligatorio antes de apearse",
    section_title_ru: "3. Фаза «P» (Proteger): Светоотражающий жилет надевается ДО выхода из машины",
    source_text_es: "Antes de salir del vehículo para auxiliar o señalizar en una vía interurbana o en su arcén, el conductor y los ocupantes están obligados a ponerse el chaleco reflectante de alta visibilidad (homologado, en color amarillo, naranja o rojo) DENTRO del habitáculo, para descender ya debidamente protegidos y visibles a gran distancia. Por ello, el chaleco debe guardarse siempre en un lugar accesible del habitáculo (como la guantera o bajo el asiento) y NUNCA en el maletero.",
    translation_ru: "Прежде чем выйти из автомобиля для оказания помощи или выставления знаков на загородной дороге или ее обочине, водитель и пассажиры обязаны надеть светоотражающий сигнальный жилет высокой видимости (сертифицированный, желтого, оранжевого или красного цвета) ВНУТРИ салона автомобиля, чтобы спускаться на дорогу уже защищенными и видимыми издалека. По этой причине жилет должен всегда храниться в доступном месте салона (в бардачке или под сиденьем) и НИ В КОЕМ СЛУЧАЕ не в багажнике.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato cronológico preventivo de equipamiento personal previo a la exposición espacial ('Antes de salir del vehículo... están obligados a ponerse el chaleco DENTRO del habitáculo... debe guardarse en lugar accesible y NUNCA en el maletero').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE EQUIPACIÓN PREVIA A LA EVACUACIÓN",
      modality_marker: "están obligados a ponerse el chaleco dentro del habitáculo, nunca en el maletero",
      subject_target: "Conductores y pasajeros que se bajan del coche en vía interurbana",
      scope_categories: ["Chaleco reflectante", "Ponerse dentro del coche", "Nunca en el maletero", "Visibilidad a 150m"],
      action_predicate: "Colocación corporal del chaleco antes de abrir la puerta del vehículo",
      conditions_exceptions: "Bajarse del coche en el arcén para abrir el maletero a buscar el chaleco es una infracción grave que genera riesgo de atropello",
      legal_consequences: "Salir del vehículo en vías interurbanas sin el chaleco reflectante acarrea sanción grave de 200€"
    },
    key_vocabulary: [
      { term: "ponerse el chaleco dentro del habitáculo", pos: "locución verbal", translation_ru: "надеть жилет ВНУТРИ салона", note: "Классическая ловушка DGT: нельзя выходить за жилетом в багажник!" },
      { term: "nunca en el maletero", pos: "locución adverbial negativa", translation_ru: "никогда не хранить в багажнике", note: "Жилет должен лежать в салоне (в бардачке)" },
      { term: "chaleco de alta visibilidad", pos: "sustantivo + locución", translation_ru: "жилет высокой видимости", note: "Заметен в темноте на расстоянии от 150 метров" }
    ]
  },
  {
    id: "T11_S09",
    section_num: 3,
    section_title_es: "3. Fase 'P' (Proteger): Preseñalización de peligro: Señal V-16 conectada y triángulos",
    section_title_ru: "3. Фаза «P» (Proteger): Предупредительный сигнал: Устройство V-16 и треугольники",
    source_text_es: "Para señalizar la presencia del vehículo inmovilizado o siniestrado en la vía se utiliza el dispositivo luminoso de preseñalización de peligro V-16, que se coloca en la parte más alta del vehículo sacando el brazo por la ventanilla sin necesidad de bajarse a la calzada, emitiendo destellos amarillos visibles a 1 km y geolocalizando el incidente en la DGT 3.0. De utilizarse los triángulos tradicionales (hasta su sustitución definitiva), deben colocarse a un mínimo de 50 metros del vehículo y ser visibles al menos a 100 metros: uno por detrás en calzadas de sentido único o dos (uno por delante y otro por detrás) en carreteras de doble sentido.",
    translation_ru: "Для обозначения неподвижного или аварийного автомобиля на дороге используется световой сигнальный прибор V-16, который устанавливается на самую верхнюю точку крыши автомобиля через приоткрытое окно руки без необходимости выходить на проезжую часть; он подает желтые проблески, видимые за 1 км, и передает координаты в систему DGT 3.0. При использовании классических аварийных треугольников они должны выставляться на расстоянии не менее 50 метров от машины и быть видимы минимум за 100 метров: один сзади на односторонней дороге, либо два (один спереди и один сзади) на дорогах с двусторонним движением.",
    linguistic_breakdown: {
      syntax_pattern: "Regulación técnica evolutiva de señalización de emergencia estática con distancias métricas mínimas ('se utiliza el dispositivo V-16 colocado sin bajarse a la calzada... triángulos a un mínimo de 50 metros y visibles al menos a 100 metros').",
      deontic_modality: "OBLIGACIÓN DE SEÑALIZACIÓN TEMPRANA CON DISTANCIAS REGLAMENTADAS",
      modality_marker: "se utiliza el dispositivo V-16 sin bajarse a la calzada, deben colocarse a un mínimo de 50 metros",
      subject_target: "Conductores de vehículos inmovilizados en calzada o arcén",
      scope_categories: ["Señal V-16", "Geolocalización DGT 3.0", "Triángulos a 50m", "Visibilidad 100m"],
      action_predicate: "Fijación magnética del V-16 en el techo o despliegue seguro de triángulos",
      conditions_exceptions: "En autopistas y autovías la DGT exime de la colocación de triángulos si caminar por el arcén entraña peligro de atropello, recomendando el dispositivo V-16",
      legal_consequences: "No señalizar reglamentariamente un obstáculo en la vía constituye infracción grave (200€)"
    },
    key_vocabulary: [
      { term: "dispositivo luminoso V-16", pos: "sustantivo + código", translation_ru: "световой маяк V-16 (DGT 3.0)", note: "Крепится на крышу из окна без выхода из машины" },
      { term: "mínimo a 50 metros", pos: "locución métrica", translation_ru: "минимум за 50 метров", note: "Дистанция установки аварийного треугольника" },
      { term: "visibles a 100 metros", pos: "locución métrica", translation_ru: "видимые как минимум за 100 метров", note: "Требование к видимости треугольника" }
    ]
  },
  {
    id: "T11_S10",
    section_num: 3,
    section_title_es: "3. Fase 'A' (Avisar): El teléfono 112 y datos críticos a transmitir",
    section_title_ru: "3. Фаза «A» (Avisar): Единый номер 112 и ключевые данные для диспетчера",
    source_text_es: "Tras proteger el lugar, se debe Avisar inmediatamente a los servicios de auxilio a través del número telefónico de emergencias 112 (gratuito en toda la Unión Europea, operativo incluso sin saldo, sin cobertura de la propia compañía telefónica o sin tarjeta SIM). Al comunicar con el operador se deben facilitar datos precisos: 1) Localización exacta del siniestro (nombre de la carretera, punto kilométrico y sentido); 2) Número y tipo de vehículos implicados; 3) Número de heridos y su gravedad aparente; y 4) Circunstancias especiales (fuga de combustible, atrapados o mercancías peligrosas). Nunca se debe colgar la llamada hasta que el operador lo autorice expresamente.",
    translation_ru: "После защиты места аварии необходимо немедленно оповестить спасательные службы по единому номеру экстренных служб 112 (бесплатный на всей территории ЕС, доступный даже без денег на счете, при отсутствии связи своего оператора или без SIM-карты). При разговоре с оператором необходимо четко сообщить: 1) Точное место аварии (название трассы, километровый столб PK и направление); 2) Число и тип разбитых ТС; 3) Количество пострадавших и их видимое состояние; 4) Особые обстоятельства (разлив топлива, зажатые в салоне люди, опасные грузы). Ни в коем случае нельзя вешать трубку первым, пока оператор прямо не разрешит завершить вызов.",
    linguistic_breakdown: {
      syntax_pattern: "Protocolo de radiocomunicación telefónica de emergencia con checklist de datos esenciales y prohibición de corte anticipado ('debe Avisar inmediatamente al 112... facilitar localización exacta, número de vehículos, heridos y circunstancias especiales... Nunca se debe colgar hasta que el operador lo autorice').",
      deontic_modality: "OBLIGACIÓN DE COMUNICACIÓN COMPLETA Y VERAZ",
      modality_marker: "debe avisar inmediatamente al 112, se deben facilitar datos precisos, nunca se debe colgar hasta autorización",
      subject_target: "Personas que alertan a los servicios de rescate",
      scope_categories: ["Teléfono 112", "Punto kilométrico (PK)", "Número de heridos", "No colgar la llamada"],
      action_predicate: "Transmisión serena y estructurada de la información de la emergencia",
      conditions_exceptions: "Los postes SOS de las autopistas también comunican directamente con el centro de control indicando automáticamente el punto kilométrico exacto",
      legal_consequences: "Dar avisos falsos o bromas al 112 constituye infracción administrativa muy grave sancionable con multas de hasta 600.000€"
    },
    key_vocabulary: [
      { term: "número de emergencias 112", pos: "sustantivo + cifra", translation_ru: "единый телефон экстренных служб 112", note: "Бесплатный, работает без сети и без SIM" },
      { term: "punto kilométrico (PK) y sentido", pos: "locución locativa", translation_ru: "километровый столб (PK) и направление движения", note: "Критически важный ориентир на трассе" },
      { term: "nunca colgar el primero", pos: "locución verbal prohibitiva", translation_ru: "никогда не вешать трубку первым", note: "Оператор координирует действия до конца" }
    ]
  },
  {
    id: "T11_S11",
    section_num: 3,
    section_title_es: "3. Fase 'S' (Socorrer): Triaje básico y prioridad a las víctimas silenciosas",
    section_title_ru: "3. Фаза «S» (Socorrer): Базовая сортировка и приоритет «тихим» пострадавшим",
    source_text_es: "En la fase de Socorrer, el rescatador debe realizar una evaluación rápida (triaje básico) para clasificar y priorizar a las víctimas según su gravedad vital. La regla de oro establece que se debe atender en primer lugar a los heridos inconscientes, a los que no respiran o a quienes sufren hemorragias masivas, antes que a las víctimas que gritan, chillan o lloran, puesto que el hecho de gritar o quejarse demuestra que están conscientes y tienen la vía aérea abierta y permeable.",
    translation_ru: "В фазе «Socorrer» (Помочь) спасатель должен провести быструю оценку (базовую сортировку/триаж) для определения очередности оказания помощи пострадавшим по степени угрозы жизни. Золотое правило гласит: в первую очередь помощь оказывается тем, кто лежит без сознания, не дышит или истекает кровью от массивного кровотечения, и лишь во вторую очередь — тем, кто громко кричит, стонет или плачет, поскольку способность кричать и жаловаться доказывает, что человек находится в сознании и его дыхательные пути свободны.",
    linguistic_breakdown: {
      syntax_pattern: "Criterio de discriminación médica de urgencia por signos vitales con inversión paradójica de atención ('atender en primer lugar a los inconscientes o que no respiran antes que a las víctimas que gritan... puesto que gritar demuestra que están conscientes y respiran').",
      deontic_modality: "ORDEN DE PRIORIDAD ASISTENCIAL DE EMERGENCIAS",
      modality_marker: "debe realizar evaluación rápida, se debe atender en primer lugar a los inconscientes antes que a los que gritan",
      subject_target: "Primeros auxiliadores ante múltiples víctimas",
      scope_categories: ["Triaje de heridos", "Prioridad a inconscientes", "Víctimas silenciosas", "Los que gritan respiran"],
      action_predicate: "Focalización inmediata de la reanimación en las víctimas en parada o shock",
      conditions_exceptions: "No se debe perder el tiempo consolando a personas con crisis de ansiedad mientras haya un herido con hemorragia grave desatendido",
      legal_consequences: "La mala praxis por abandonar a un herido asfixiado para atender a un ileso que llora agrava la responsabilidad civil"
    },
    key_vocabulary: [
      { term: "triaje básico de heridos", pos: "sustantivo + adjetivo", translation_ru: "базовая медицинская сортировка пострадавших", note: "Определение очередности оказания помощи" },
      { term: "atender primero a los inconscientes", pos: "locución verbal", translation_ru: "в первую очередь спасать тех, кто без сознания", note: "Они погибают от удушья за считанные минуты" },
      { term: "el que grita está consciente y respira", pos: "aforismo de primeros auxilios", translation_ru: "тот, кто кричит — в сознании и дышит", note: "Классическая ловушка тестов DGT!" }
    ]
  },

  // SECCIÓN 4: LAS REGLAS DE ORO DE LO QUE NUNCA SE DEBE HACER
  {
    id: "T11_S12",
    section_num: 4,
    section_title_es: "4. Prohibición de mover o extraer a los heridos del interior del vehículo",
    section_title_ru: "4. Запрет перемещения и извлечения раненых из автомобиля (кроме риска взрыва)",
    source_text_es: "Como norma general, está terminantemente prohibido mover, cambiar de postura o sacar a los heridos del interior de los vehículos accidentados, debiendo permanecer inmovilizados hasta la llegada del equipo de rescate especializado de bomberos y sanitarios. Únicamente se admite como excepción extraordinaria sacar a un herido cuando concurra un peligro inminente y cierto para su vida (como riesgo real de incendio, explosión del vehículo, caída por un terraplén o parada cardiorrespiratoria que exija maniobras de RCP urgente en suelo firme).",
    translation_ru: "По общему правилу, категорически запрещается перемещать, менять позу или извлекать раненых из салона разбитых автомобилей; пострадавшие должны оставаться неподвижными до прибытия специализированных спасательных бригад пожарных и медиков. Исключительно в виде чрезвычайного исключения разрешается извлечь раненого при наличии прямой и неизбежной угрозы его жизни (реальный риск пожара, взрыва автомобиля, падения в обрыв или остановки сердца/дыхания, требующей срочной реанимации на твердой поверхности).",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción general taxativa de movilización traumatológica con cláusula excepcional restrictiva de peligro vital ('está terminantemente prohibido mover o sacar a los heridos... Únicamente se admite como excepción cuando concurra un peligro inminente para su vida').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE EXTRACCIÓN CON EXCEPCIÓN DE RIESGO VITAL",
      modality_marker: "está terminantemente prohibido mover o sacar a los heridos, únicamente se admite como excepción ante peligro inminente",
      subject_target: "Auxiliadores no profesionales en el lugar del siniestro",
      scope_categories: ["Prohibición de mover al herido", "Lesión medular", "Excepción: riesgo de incendio/explosión", "RCP urgente"],
      action_predicate: "Contención e inmovilización de la víctima en el habitáculo",
      conditions_exceptions: "Si se ve humo denso o fuego en el motor, el riesgo de muerte por llamas supera al riesgo espinal y debe procederse a la extracción inmediata",
      legal_consequences: "Tirar de un herido sin justificación provocándole una sección medular irreversible acarrea gravísima responsabilidad"
    },
    key_vocabulary: [
      { term: "no mover al herido del vehículo", pos: "locución prohibitiva", translation_ru: "не двигать раненого внутри машины", note: "Главное правило предотвращения инвалидности" },
      { term: "peligro inminente de incendio o explosión", pos: "sustantivo + locución", translation_ru: "неминуемая опасность пожара или взрыва", note: "Единственное основание для срочной эвакуации" },
      { term: "llegada de bomberos y sanitarios", pos: "sustantivo + locución", translation_ru: "прибытие пожарных и медиков (дезинкарцерация)", note: "Они режут кузов гидравликой без травм" }
    ]
  },
  {
    id: "T11_S13",
    section_num: 4,
    section_title_es: "4. Prohibición de retirar el casco a un motorista accidentado",
    section_title_ru: "4. Категорический запрет на снятие шлема с мотоциклиста",
    source_text_es: "Como regla de oro inmutable, jamás se debe quitar el casco de protección a un motorista o ciclomotorista accidentado, puesto que cualquier tracción o rotación inadecuada de la cabeza puede provocar una lesión cervical irreversible, la sección de la médula espinal y la tetraplejia o muerte instantánea de la víctima. El casco únicamente puede ser retirado por personal sanitario especializado o por dos rescatadores experimentados utilizando la técnica reglada de sujeción bimanual en bloque.",
    translation_ru: "Как незыблемое золотое правило, категорически запрещено снимать защитный шлем с упавшего мотоциклиста или скутериста, поскольку любое неосторожное вытягивание или поворот головы может привести к необратимой травме шейных позвонков, разрыву спинного мозга, параличу (тетраплегии) или мгновенной смерти пострадавшего. Шлем может сниматься исключительно медицинским персоналом либо двумя опытными спасателями строго по специальной технике блочной фиксации шеи.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción biomecánica categórica de desprotección cefálica con advertencia de desenlace letal ('jamás se debe quitar el casco a un motorista... puede provocar la sección de la médula espinal... El casco únicamente puede ser retirado por personal sanitario').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE RETIRADA DE CASCO",
      modality_marker: "jamás se debe quitar el casco, únicamente puede ser retirado por personal sanitario",
      subject_target: "Todos los auxiliadores ante accidentes de vehículos de dos ruedas",
      scope_categories: ["No quitar el casco", "Motoristas", "Sección medular cervical", "Exclusivo personal sanitario"],
      action_predicate: "Mantenimiento inalterado del casco abrochado o aflojamiento cuidadoso de la barboquejo",
      conditions_exceptions: "Si el motorista tiene un vómito masivo o parada respiratoria y el casco integral impide la ventilación, solo se retirará por personal con técnica de dos personas",
      legal_consequences: "Quitar el casco a un motorista causando una parálisis medular puede imputarse como imprudencia profesional o grave"
    },
    key_vocabulary: [
      { term: "jamás quitar el casco", pos: "locución prohibitiva absoluta", translation_ru: "никогда не снимать шлем с мотоциклиста", note: "Одна из самых частых ловушек на экзамене DGT!" },
      { term: "sección de la médula espinal", pos: "sustantivo + locución", translation_ru: "разрыв / повреждение спинного мозга", note: "Смертельная опасность при смещении шеи" },
      { term: "personal sanitario especializado", pos: "sustantivo + adjetivos", translation_ru: "квалифицированный медперсонал скорой помощи", note: "Единственные, кто имеет право снимать шлем" }
    ]
  },
  {
    id: "T11_S14",
    section_num: 4,
    section_title_es: "4. Prohibición de suministrar alimentos, bebidas o medicamentos a las víctimas",
    section_title_ru: "4. Запрет поить водой, кормить или давать лекарства пострадавшим",
    source_text_es: "Queda terminantemente prohibido dar de comer, suministrar agua o cualquier otra bebida (incluidas bebidas alcohólicas o estimulantes), así como administrar medicamentos o calmantes a los heridos en un accidente de tráfico. Dar de beber a un herido puede provocar la broncoaspiración (paso de líquido a los pulmones y asfixia) en caso de pérdida sobrevenida de consciencia o vómitos, además de retrasar o impedir una intervención quirúrgica de urgencia bajo anestesia general.",
    translation_ru: "Категорически запрещается поить раненых водой или любыми другими напитками (включая алкоголь или кофе), кормить их, а также давать пострадавшим в ДТП какие-либо лекарства, анальгетики или успокоительные. Попытка напоить раненого может вызвать попадание жидкости в легкие (бронхоаспирацию и удушье) при внезапной рвоте или потере сознания, а также сделает невозможным проведение экстренной хирургической операции под общим наркозом.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción gastroentérica y farmacológica absoluta con justificación de riesgo de asfixia y bloqueo quirúrgico ('Queda terminantemente prohibido dar de comer, suministrar agua... o administrar medicamentos... puede provocar broncoaspiración e impedir una intervención quirúrgica').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE INGESTIÓN Y MEDICACIÓN",
      modality_marker: "queda terminantemente prohibido dar de comer, suministrar agua o administrar medicamentos",
      subject_target: "Auxiliadores ante heridos con traumatismos o shock",
      scope_categories: ["No dar agua ni comida", "No dar medicamentos", "Riesgo de broncoaspiración", "Anestesia en quirófano"],
      action_predicate: "Abstención total de administración de sustancias por vía oral",
      conditions_exceptions: "Si el herido tiene mucha sed o la boca seca por el shock, únicamente se permite humedecerle suavemente los labios con una gasa mojada en agua",
      legal_consequences: "Administrar fármacos que provoquen un shock anafiláctico o paro respiratorio constituye delito de imprudencia"
    },
    key_vocabulary: [
      { term: "no dar agua ni comida", pos: "locución prohibitiva", translation_ru: "не давать пить и есть раненому", note: "Ловушка DGT: даже если раненый сильно просит пить!" },
      { term: "broncoaspiración (líquido a pulmones)", pos: "sustantivo médico", translation_ru: "бронхоаспирация (захлебывание жидкостью)", note: "Смертельное осложнение при попадании воды в дыхательные пути" },
      { term: "humedecer los labios con una gasa", pos: "locución verbal", translation_ru: "смочить губы влажной марлей", note: "Единственное разрешенное действие при жажде" }
    ]
  },
  {
    id: "T11_S15",
    section_num: 4,
    section_title_es: "4. Prohibición de extraer objetos clavados en el cuerpo",
    section_title_ru: "4. Запрет на извлечение предметов, воткнутых в тело пострадавшего",
    source_text_es: "Está taxativamente prohibido extraer o retirar cualquier objeto clavado o incrustado en el cuerpo de una víctima de tráfico (como cristales, hierros, ramas o restos de chapa). Los objetos empalados taponan los vasos sanguíneos lesionados impidiendo una hemorragia masiva inmediata; su extracción por personal no quirúrgico provocaría una hemorragia incontrolable y la muerte por desangramiento del herido antes de llegar al hospital.",
    translation_ru: "Категорически запрещается извлекать или вытаскивать любые предметы, вонзившиеся или застрявшие в теле пострадавшего в ДТП (осколки стекол, куски металла, ветки или элементы кузова). Воткнутые предметы сдавливают поврежденные кровеносные сосуды, действуя как пробка против массивного кровотечения; их извлечение не в операционной приведет к неконтролируемому внутреннему или наружному кровоизлиянию и смерти от потери крови до приезда в больницу.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción de manipulación de cuerpos extraños penetrantes con principio hemodinámico de taponamiento ('Está taxativamente prohibido extraer cualquier objeto clavado... Los objetos empalados taponan vasos impidiendo hemorragia... su extracción provocaría muerte por desangramiento').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE EXTRACCIÓN DE CUERPOS CLAVADOS",
      modality_marker: "está taxativamente prohibido extraer o retirar cualquier objeto clavado",
      subject_target: "Auxiliadores ante heridos con traumatismos penetrantes",
      scope_categories: ["Objetos clavados", "Efecto tapón", "No extraer cristales o hierros", "Hemorragia mortal"],
      action_predicate: "Inmovilización del objeto fijándolo con gasas y vendajes sin apretarlo hacia adentro",
      conditions_exceptions: "Los objetos clavados solo se extraen en quirófano bajo control vascular directo por cirujanos",
      legal_consequences: "Retirar un objeto clavado acelerando la muerte por desangramiento genera responsabilidad civil y penal"
    },
    key_vocabulary: [
      { term: "objeto clavado o empalado", pos: "sustantivo + adjetivos", translation_ru: "воткнутый / застрявший в теле предмет", note: "Стекло, арматура, металл" },
      { term: "efecto tapón (hemostasia natural)", pos: "sustantivo + locución", translation_ru: "эффект пробки (сдерживание кровотечения)", note: "Предмет сам закрывает поврежденную артерию" },
      { term: "inmovilizar sin extraer", pos: "locución verbal", translation_ru: "зафиксировать бинтами, не вытаскивая", note: "Единственная правильная тактика" }
    ]
  },
  {
    id: "T11_S16",
    section_num: 4,
    section_title_es: "4. Prohibición de traslado de heridos graves en vehículos particulares",
    section_title_ru: "4. Запрет на перевозку тяжелораненых в частных автомобилях",
    source_text_es: "Los heridos graves de un accidente de tráfico no deben ser trasladados nunca en vehículos particulares o turismos convencionales, ya que carecen del equipamiento médico de soporte vital, del espacio para mantener alineada la columna y de la estabilidad necesaria para evitar el agravamiento de las lesiones. El traslado debe realizarse exclusivamente en ambulancias medicalizadas con personal especializado, salvo situaciones absolutamente extremas de aislamiento o catástrofe donde la ayuda externa sea inviable.",
    translation_ru: "Тяжелораненых в дорожно-транспортном происшествии ни в коем случае нельзя перевозить на частных легковых автомобилях, так как в них отсутствует оборудование жизнеобеспечения, нет места для фиксации прямого положения позвоночника и необходимой устойчивости, предотвращающей усугубление травм. Транспортировка должна осуществляться исключительно на реанимационных автомобилях скорой помощи со специализированным персоналом, за исключением абсолютно исключительных ситуаций полной изоляции или катастрофы, когда приезд скорой невозможен.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción de evacuación precaria no asistida con reserva exclusiva para transporte medicalizado ('no deben ser trasladados nunca en vehículos particulares... El traslado debe realizarse exclusivamente en ambulancias medicalizadas').",
      deontic_modality: "PROHIBICIÓN DE TRANSPORTE IMPROVISADO",
      modality_marker: "no deben ser trasladados nunca en vehículos particulares, debe realizarse exclusivamente en ambulancias medicalizadas",
      subject_target: "Personas que intentan evacuar heridos por su cuenta",
      scope_categories: ["No traslado en turismos", "Ambulancias medicalizadas", "Lesión vertebral en transporte", "Espera a la UVI móvil"],
      action_predicate: "Espera protegida en el lugar del accidente hasta la llegada de la UVI móvil",
      conditions_exceptions: "Meter a un herido con fractura de columna en el asiento trasero de un turismo puede dejarlo tetrapléjico de por vida en la primera curva",
      legal_consequences: "El transporte temerario de un herido en un coche particular que agrave sus lesiones es judicialmente punible"
    },
    key_vocabulary: [
      { term: "no trasladar en vehículos particulares", pos: "locución prohibitiva", translation_ru: "не перевозить на личных автомобилях", note: "Ловушка тестов: 'срочно отвезти на своей машине в больницу' — НЕВЕРНО!" },
      { term: "ambulancia medicalizada (UVI móvil)", pos: "sustantivo + adjetivo", translation_ru: "реанимобиль скорой помощи", note: "Единственный правильный транспорт для тяжелораненого" },
      { term: "soporte vital avanzado", pos: "sustantivo + adjetivo", translation_ru: "аппаратура поддержания жизнедеятельности", note: "ИВЛ, мониторы, дефибрилляторы на борту скорой" }
    ]
  },

  // SECCIÓN 5: VALORACIÓN DEL HERIDO Y VÍA AÉREA
  {
    id: "T11_S17",
    section_num: 5,
    section_title_es: "5. Valoración de constantes vitales: Secuencia de Consciencia, Respiración y Pulso",
    section_title_ru: "5. Оценка жизненно важных функций: Последовательность «Сознание - Дыхание - Пульс»",
    source_text_es: "Al valorar el estado clínico de un herido sobre el terreno, el auxiliador debe seguir un orden estricto de prioridades vitales: en primer lugar, valorar la consciencia (si responde a estímulos verbales o táctiles); en segundo lugar, comprobar la respiración (si entra y sale aire de los pulmones con normalidad); y en tercer lugar, comprobar la circulación o presencia de pulso y signos de vida.",
    translation_ru: "При оценке клинического состояния пострадавшего на месте аварии спасатель обязан следовать строгому порядку жизненных приоритетов: во-первых, оценить уровень сознания (реагирует ли на слова или прикосновения); во-вторых, проверить дыхание (входит и выходит ли воздух из легких нормально); и в-третьих, проверить кровообращение (наличие пульса и признаков жизни).",
    linguistic_breakdown: {
      syntax_pattern: "Secuencia jerárquica obligatoria de diagnóstico fisiológico primario ('debe seguir un orden estricto: en primer lugar valorar la consciencia... en segundo lugar comprobar la respiración... en tercer lugar comprobar la circulación').",
      deontic_modality: "ORDEN DIAGNÓSTICO METODOLÓGICO PRECEPTIVO",
      modality_marker: "debe seguir un orden estricto de prioridades vitales",
      subject_target: "Auxiliadores al iniciar la exploración de una víctima",
      scope_categories: ["Constantes vitales", "Consciencia", "Respiración", "Circulación"],
      action_predicate: "Ejecución sistemática del protocolo de soporte vital básico",
      conditions_exceptions: "Si no hay respiración normal, no se pierde tiempo buscando pulso: se inician de inmediato las maniobras de RCP",
      legal_consequences: "La omisión del examen respiratorio inicial retrasa críticamente el inicio del masaje cardíaco"
    },
    key_vocabulary: [
      { term: "constantes vitales", pos: "sustantivo + adjetivo", translation_ru: "жизненно важные функции организма", note: "Сознание, дыхание, кровообращение" },
      { term: "orden de valoración vital", pos: "sustantivo + locución", translation_ru: "порядок первичного осмотра", note: "1) Сознание -> 2) Дыхание -> 3) Пульс" },
      { term: "estímulos verbales y táctiles", pos: "sustantivo + adjetivos", translation_ru: "голосовые и тактильные раздражители", note: "Громкий окрик и легкое пожатие плеча" }
    ]
  },
  {
    id: "T11_S18",
    section_num: 5,
    section_title_es: "5. Apertura de la vía aérea: La maniobra frente-mentón",
    section_title_ru: "5. Открытие дыхательных путей: Прием «лоб-подбородок» (frente-mentón)",
    source_text_es: "En una persona inconsciente, los músculos se relajan y la lengua cae hacia atrás obstruyendo la laringe e impidiendo la respiración. Para abrir la vía aérea de forma inmediata se debe realizar la maniobra frente-mentón: colocar una mano sobre la frente del herido empujando suavemente hacia atrás y las yemas de los dedos de la otra mano bajo la barbilla elevando el mentón, logrando una hiperextensión moderada del cuello que despeja la garganta.",
    translation_ru: "У человека без сознания мышцы расслабляются, и корень языка западает назад, перекрывая гортань и делая дыхание невозможным. Чтобы немедленно открыть дыхательные пути, необходимо выполнить прием «лоб-подбородок» (maniobra frente-mentón): положить одну руку на лоб пострадавшего, осторожно отклоняя голову назад, а кончиками пальцев другой руки приподнять подбородок вверх, достигая умеренного запрокидывания шеи, освобождающего просвет дыхательных путей.",
    linguistic_breakdown: {
      syntax_pattern: "Procedimiento biomecánico de desobstrucción faríngea anatómica ('En persona inconsciente la lengua cae hacia atrás obstruyendo... Para abrir la vía aérea se debe realizar la maniobra frente-mentón: mano en la frente... dedos bajo la barbilla elevando el mentón').",
      deontic_modality: "TÉCNICA PRECEPTIVA DE DESOBSTRUCCIÓN DE VÍA AÉREA",
      modality_marker: "se debe realizar la maniobra frente-mentón, logrando hiperextensión moderada",
      subject_target: "Auxiliadores ante heridos que no responden",
      scope_categories: ["Maniobra frente-mentón", "Caída de la lengua", "Vía aérea permeable", "Hiperextensión suave"],
      action_predicate: "Elevación mandibular con apoyo frontal coordinado",
      conditions_exceptions: "En víctimas con sospecha de lesión cervical, el personal sanitario utiliza la tracción mandibular sin hiperextensión para proteger la médula",
      legal_consequences: "No abrir la vía aérea condena al herido inconsciente a morir asfixiado por su propia lengua en menos de 5 minutos"
    },
    key_vocabulary: [
      { term: "maniobra frente-mentón", pos: "sustantivo + locución", translation_ru: "прием «лоб-подбородок»", note: "Базовый способ открытия дыхательных путей" },
      { term: "caída de la lengua hacia atrás", pos: "locución anatómica", translation_ru: "западание языка у человека без сознания", note: "Главная причина удушья на месте ДТП" },
      { term: "elevar el mentón", pos: "verbo + sustantivo", translation_ru: "приподнять подбородок вверх", note: "Освобождает проход воздуха в легкие" }
    ]
  },
  {
    id: "T11_S19",
    section_num: 5,
    section_title_es: "5. Comprobación de la respiración: Maniobra 'Ver, Oír y Sentir' en 10 segundos",
    section_title_ru: "5. Проверка дыхания: Правило «Слышу, Вижу, Ощущаю» в течение 10 секунд",
    source_text_es: "Una vez abierta la vía aérea con la maniobra frente-mentón, se debe comprobar si la víctima respira con normalidad utilizando la regla de 'Ver, Oír y Sentir' durante un máximo de diez segundos: 1) Ver si el pecho o abdomen se eleva y desciende; 2) Oír con el oído pegado a la boca del herido los ruidos respiratorios; y 3) Sentir el flujo de aire caliente exhalado sobre la mejilla. Si en diez segundos no respira o la respiración es anormal o agónica (boqueadas/gasping), se considerará en paro respiratorio.",
    translation_ru: "После открытия дыхательных путей приемом «лоб-подбородок» необходимо проверить, дышит ли пострадавший нормально, используя правило «Слышу, Вижу, Ощущаю» (Ver, Oír y Sentir) в течение максимум десяти секунд: 1) Видеть глазами, поднимается и опускается ли грудная клетка или живот; 2) Слышать ухом у рта звуки дыхания; 3) Ощущать кожей щеки теплое дыхание выдыхаемого воздуха. Если в течение 10 секунд дыхание отсутствует, является нерегулярным или агональным (хрипы/судорожные вдохи), фиксируется остановка дыхания.",
    linguistic_breakdown: {
      syntax_pattern: "Protocolo sensorial trimodal con límite temporal estricto de diagnóstico ('se debe comprobar si respira utilizando la regla Ver, Oír y Sentir durante un máximo de diez segundos: Ver el pecho... Oír ruidos... Sentir el aire en la mejilla...').",
      deontic_modality: "OBLIGACIÓN DIAGNÓSTICA SENSORIAL TEMPORIZADA",
      modality_marker: "se debe comprobar durante un máximo de diez segundos, se considerará en paro respiratorio",
      subject_target: "Auxiliadores evaluando la respiración de una víctima inconsciente",
      scope_categories: ["Ver, Oír y Sentir", "10 segundos de observación", "Respiración agónica (gasping)", "Paro respiratorio"],
      action_predicate: "Aproximación de la cara a la boca de la víctima mirando hacia su tórax",
      conditions_exceptions: "No se deben perder más de 10 segundos valorando la respiración: ante la duda, iniciar el masaje cardíaco inmediatamente",
      legal_consequences: "Confundir boqueadas agónicas con respiración normal y no iniciar la RCP provoca daños cerebrales anóxicos irreversibles"
    },
    key_vocabulary: [
      { term: "Ver, Oír y Sentir (V.O.S.)", pos: "trilogía verbal", translation_ru: "«Слышу, Вижу, Ощущаю»", note: "Золотой стандарт проверки дыхания" },
      { term: "máximo de diez segundos", pos: "locución temporal", translation_ru: "максимум 10 секунд", note: "Не тратить больше времени на проверку" },
      { term: "respiración agónica o gasping", pos: "sustantivo + adjetivo", translation_ru: "агональное дыхание (судорожные вдохи)", note: "Приравнивается к отсутствию дыхания -> сразу RCP!" }
    ]
  },
  {
    id: "T11_S20",
    section_num: 5,
    section_title_es: "5. Posición Lateral de Seguridad (PLS): Indicación y finalidad preventiva",
    section_title_ru: "5. Устойчивое боковое положение (PLS): Показания и спасение от удушья",
    source_text_es: "Cuando un herido se encuentra inconsciente pero RESPIRA con normalidad y no se sospechan lesiones traumáticas graves en la columna, se le debe colocar obligatoriamente en la Posición Lateral de Seguridad (PLS). Esta postura mantiene la vía aérea abierta y permeable, evita que la lengua obstruya la garganta y previene que el herido se asfixie por el reflujo o inhalación de sus propios vómitos o flemas.",
    translation_ru: "Когда пострадавший находится без сознания, но ДЫШИТ нормально, и нет явных признаков тяжелой травмы позвоночника, его необходимо обязательно перевести в устойчивое боковое положение (Posición Lateral de Seguridad — PLS). Эта поза сохраняет дыхательные пути открытыми, не дает языку перекрыть горло и предотвращает захлебывание пострадавшего собственными рвотными массами или слюной.",
    linguistic_breakdown: {
      syntax_pattern: "Condicionamiento postural imperativo con triple función protectora ('Cuando se encuentra inconsciente pero RESPIRA con normalidad... se le debe colocar obligatoriamente en PLS... mantiene vía aérea abierta y evita asfixia por vómitos').",
      deontic_modality: "OBLIGACIÓN POSTURAL PREVENTIVA DE ASFIXIA",
      modality_marker: "se le debe colocar obligatoriamente en la Posición Lateral de Seguridad (PLS)",
      subject_target: "Víctimas inconscientes con respiración espontánea conservada",
      scope_categories: ["Posición Lateral de Seguridad (PLS)", "Inconsciente que respira", "Evitar asfixia por vómito"],
      action_predicate: "Giro lateral del cuerpo en bloque con pierna superior flexionada a 90 grados y mano bajo la mejilla",
      conditions_exceptions: "Si la víctima NO respira, NUNCA se coloca en PLS: se la deja boca arriba sobre plano duro para iniciar la RCP",
      legal_consequences: "Dejar boca arriba a un herido inconsciente que vomita provoca su asfixia en minutos por negligencia del auxiliador"
    },
    key_vocabulary: [
      { term: "Posición Lateral de Seguridad (PLS)", pos: "nombre propio postural", translation_ru: "устойчивое боковое положение (PLS)", note: "Поза на боку для дышащих людей без сознания" },
      { term: "inconsciente pero respira", pos: "locución condicional", translation_ru: "без сознания, но ДЫШИТ", note: "Главное условие применения положения PLS" },
      { term: "evitar asfixia por vómito", pos: "locución final", translation_ru: "предотвратить захлебывание рвотой", note: "Основная цель поворота на бок" }
    ]
  },

  // SECCIÓN 6: REANIMACIÓN CARDIOPULMONAR (RCP) Y DESFIBRILACIÓN (DESA)
  {
    id: "T11_S21",
    section_num: 6,
    section_title_es: "6. Reanimación Cardiopulmonar (RCP): Pauta 30 compresiones y 2 insuflaciones",
    section_title_ru: "6. Сердечно-легочная реанимация (СЛР / RCP): Схема 30 нажатий и 2 вдоха",
    source_text_es: "Cuando un herido está inconsciente y NO respira (o su respiración es agónica e ineficaz), se encuentra en parada cardiorrespiratoria y se debe iniciar de inmediato la Reanimación Cardiopulmonar (RCP). La pauta universal establecida por las guías internacionales es de 30 compresiones torácicas seguidas de 2 insuflaciones de rescate (relación 30:2), manteniendo un ritmo constante de entre 100 y 120 compresiones por minuto.",
    translation_ru: "Когда пострадавший находится без сознания и НЕ ДЫШИТ (или его дыхание носит агональный характер), он находится в состоянии остановки сердца и дыхания, требуя немедленного начала сердечно-легочной реанимации (СЛР / RCP). Универсальный норматив, установленный международными протоколами, составляет 30 компрессий грудной клетки с последующими 2 спасательными вдохами (соотношение 30:2) при постоянном темпе от 100 до 120 нажатий в минуту.",
    linguistic_breakdown: {
      syntax_pattern: "Protocolo cuantitativo universal de soporte vital básico en ratio fija ('se debe iniciar de inmediato la RCP... pauta universal de 30 compresiones torácicas seguidas de 2 insuflaciones (30:2) a un ritmo de 100 a 120 por minuto').",
      deontic_modality: "OBLIGACIÓN CRÍTICA VITAL EN PAUTA NUMÉRICA ESTRICTA",
      modality_marker: "se debe iniciar de inmediato la RCP, pauta universal de 30 compresiones y 2 insuflaciones",
      subject_target: "Auxiliadores ante víctimas en parada cardiorrespiratoria",
      scope_categories: ["Reanimación Cardiopulmonar (RCP)", "Pauta 30:2", "Ritmo 100-120 por minuto", "Paro cardíaco"],
      action_predicate: "Ciclos ininterrumpidos de compresiones esternal y ventilaciones boca a boca",
      conditions_exceptions: "Cada interrupción del masaje cardíaco hace caer a cero la presión de perfusión cerebral, por lo que las pausas para insuflar no deben durar más de 5 segundos",
      legal_consequences: "Iniciar la RCP precozmente duplica o triplica las probabilidades de supervivencia sin secuelas cerebrales"
    },
    key_vocabulary: [
      { term: "pauta 30:2 (compresiones e insuflaciones)", pos: "fórmula médica", translation_ru: "схема 30:2 (30 нажатий : 2 вдоха)", note: "Универсальный стандарт СЛР для взрослых" },
      { term: "ritmo de 100 a 120 por minuto", pos: "locución cinética", translation_ru: "темп от 100 до 120 нажатий в минуту", note: "Ритм песни 'Stayin' Alive'" },
      { term: "parada cardiorrespiratoria", pos: "sustantivo + adjetivo", translation_ru: "остановка сердца и дыхания", note: "Клиническая смерть, требующая немедленной RCP" }
    ]
  },
  {
    id: "T11_S22",
    section_num: 6,
    section_title_es: "6. Técnica de compresiones torácicas: Posición, profundidad de 5 a 6 cm y descompresión",
    section_title_ru: "6. Техника нажатий на грудину: Глубина 5-6 см, прямые руки и полная декомпрессия",
    source_text_es: "Para que el masaje cardíaco sea eficaz, la víctima debe estar tendida boca arriba sobre una superficie dura y plana. El auxiliador se arrodilla a su lado, coloca el talón de una mano en el centro del pecho (mitad inferior del esternón) con la otra mano entrelazada encima, y presiona con los brazos completamente rectos y perpendiculares al tórax, haciendo descender el esternón entre 5 y 6 centímetros en adultos, permitiendo que el tórax se reexpanda por completo tras cada compresión sin despegar las manos.",
    translation_ru: "Для того чтобы массаж сердца был эффективным, пострадавший должен лежать на спине на твердой ровной поверхности. Спасатель опускается на колени сбоку, кладет основание ладони одной руки на центр груди (нижнюю половину грудины), сцепляет пальцы второй руки поверх первой и нажимает полностью выпрямленными в локтях руками, перпендикулярными грудной клетке, продавливая грудину на глубину от 5 до 6 сантиметров у взрослых, позволяя грудной клетке полностью расправляться после каждого нажатия, не отрывая рук от тела.",
    linguistic_breakdown: {
      syntax_pattern: "Prescripción biomecánica cinemática precisa con cotas de profundidad y descompresión ('debe estar sobre superficie dura... brazos completamente rectos y perpendiculares... descender el esternón entre 5 y 6 centímetros, permitiendo que se reexpanda por completo').",
      deontic_modality: "TÉCNICA PRECEPTIVA BIOMECÁNICA DE COMPRESIÓN",
      modality_marker: "debe estar tendida sobre superficie dura, presiona con brazos rectos, haciendo descender 5 a 6 cm",
      subject_target: "Personas que realizan el masaje cardíaco externo",
      scope_categories: ["Técnica de RCP", "Profundidad 5 a 6 cm", "Brazos rectos perpendiculares", "Reexpansión torácica"],
      action_predicate: "Transmisión del peso del tronco a través de los brazos rígidos",
      conditions_exceptions: "Hacer el masaje en una cama blanda es ineficaz porque el cuerpo se hunde; en accidentes siempre se hace en el suelo",
      legal_consequences: "La rotura accidental de costillas durante una RCP correcta está exenta de responsabilidad legal ante la urgencia de salvar la vida"
    },
    key_vocabulary: [
      { term: "profundidad de 5 a 6 centímetros", pos: "locución métrica", translation_ru: "глубина продавливания от 5 до 6 см", note: "Стандартная глубина сжатия грудины у взрослого" },
      { term: "brazos completamente rectos", pos: "sustantivo + locución", translation_ru: "руки полностью прямые в локтях", note: "Давить весом тела, а не силой мышц рук" },
      { term: "permitir la reexpansión del tórax", pos: "locución verbal", translation_ru: "давать грудной клетке полностью расправиться", note: "Позволяет сердцу снова наполниться кровью" }
    ]
  },
  {
    id: "T11_S23",
    section_num: 6,
    section_title_es: "6. Modalidad de RCP solo con compresiones torácicas continuas",
    section_title_ru: "6. Вариант СЛР «только руками» (compresiones continuas): Без вентиляции «рот в рот»",
    source_text_es: "Si el auxiliador no ha recibido entrenamiento previo en ventilaciones, no se siente capaz o no desea realizar las insuflaciones boca a boca (por razones higiénicas, vómito o presencia de sangre), debe realizar una RCP exclusivamente con compresiones torácicas continuas e ininterrumpidas a un ritmo de 100 a 120 por minuto, sin detenerse hasta que llegue la ambulancia o la víctima dé signos evidentes de vida.",
    translation_ru: "Если спасатель не проходил обучение технике искусственного дыхания, не чувствует уверенности или не желает делать вдохи «рот в рот» (по гигиеническим соображениям, из-за рвоты или крови на лице), он обязан проводить сердечно-легочную реанимацию исключительно путем непрерывных компрессий грудной клетки с темпом от 100 до 120 нажатий в минуту, не останавливаясь до прибытия скорой помощи или появления явных признаков жизни.",
    linguistic_breakdown: {
      syntax_pattern: "Habilitación subsidiaria de soporte hemodinámico exclusivo ('Si el auxiliador no puede o no desea realizar las insuflaciones... debe realizar una RCP exclusivamente con compresiones continuas a ritmo de 100 a 120 por minuto sin detenerse').",
      deontic_modality: "MANDATO ASISTENCIAL ALTERNATIVO DE MÍNIMOS",
      modality_marker: "debe realizar una RCP exclusivamente con compresiones torácicas continuas",
      subject_target: "Auxiliadores no entrenados o sin material de barrera",
      scope_categories: ["RCP solo con las manos", "Compresiones continuas", "Sin boca a boca", "100-120 cpm"],
      action_predicate: "Bombeo cardíaco ininterrumpido sin pausas para respiración",
      conditions_exceptions: "El masaje continuo mantiene la reserva de oxígeno residual circulando hacia el cerebro durante los primeros minutos críticos",
      legal_consequences: "Realizar solo compresiones es infinitamente superior a no hacer nada por miedo al boca a boca"
    },
    key_vocabulary: [
      { term: "compresiones torácicas continuas", pos: "sustantivo + adjetivos", translation_ru: "непрерывные компрессии грудной клетки", note: "СЛР без дыхания рот в рот" },
      { term: "sin detenerse", pos: "locución adverbial", translation_ru: "не останавливаясь", note: "Каждая пауза снижает выживаемость мозга" },
      { term: "signos evidentes de vida", pos: "sustantivo + locución", translation_ru: "явные признаки жизни (движение, кашель)", note: "Повод прекратить реанимацию" }
    ]
  },
  {
    id: "T11_S24",
    section_num: 6,
    section_title_es: "6. Uso del Desfibrilador Externo Semiautomático (DESA)",
    section_title_ru: "6. Применение автоматического дефибриллятора (DESA): Голосовые инструкции и безопасность",
    source_text_es: "El Desfibrilador Externo Semiautomático (DESA) es un dispositivo médico que analiza automáticamente el ritmo cardíaco e indica si es necesaria una descarga eléctrica para revertir la fibrilación ventricular. Su uso está diseñado para legos: basta encender el equipo, colocar los parches adhesivos sobre el pecho desnudo del paciente (uno bajo la clavícula derecha y otro en el costado izquierdo bajo la axila) y seguir escrupulosamente sus instrucciones sonoras de voz, asegurándose de que NADIE toque al herido durante el análisis ni durante la administración de la descarga.",
    translation_ru: "Автоматический наружный дефибриллятор (DESA) — это медицинский прибор, который автоматически анализирует сердечный ритм и сообщает о необходимости электрического разряда для устранения фибрилляции желудочков. Его использование максимально упрощено: достаточно включить прибор, наклеить электроды на обнаженную грудь (один под правую ключицу, второй — на левый бок под мышку) и строго следовать его голосовым командам, обеспечив, чтобы НИКТО не касался пострадавшего во время анализа ритма и подачи разряда.",
    linguistic_breakdown: {
      syntax_pattern: "Prescripción de automatismo técnico con mandato de aislamiento eléctrico perimetral ('basta encender el equipo, colocar los parches sobre el pecho y seguir sus instrucciones de voz, asegurándose de que NADIE toque al herido durante el análisis o la descarga').",
      deontic_modality: "OBLIGACIÓN TÉCNICA DE SEGUIMIENTO Y SEGURIDAD ELÉCTRICA",
      modality_marker: "basta encender y seguir sus instrucciones sonoras, asegurándose de que nadie toque al herido",
      subject_target: "Cualquier persona que socorre utilizando un DESA público",
      scope_categories: ["Desfibrilador DESA", "Parches adhesivos", "Instrucciones de voz", "Nadie toque a la víctima"],
      action_predicate: "Separación física de todas las personas al grito de '¡Nadie toque!' antes de pulsar la descarga",
      conditions_exceptions: "Si el tórax está mojado por lluvia, debe secarse rápidamente antes de pegar los parches para evitar que la corriente se disperse",
      legal_consequences: "La legislación española ampara y promueve el uso del DESA por parte de cualquier ciudadano en situación de parada"
    },
    key_vocabulary: [
      { term: "Desfibrilador DESA", pos: "nombre propio instrumental", translation_ru: "автоматический дефибриллятор (DESA)", note: "Общедоступный прибор в аэропортах, метро и на трассах" },
      { term: "seguir las instrucciones de voz", pos: "locución verbal", translation_ru: "следовать голосовым командам прибора", note: "Дефибриллятор сам говорит, что делать пошагово" },
      { term: "nadie toque al herido", pos: "consigna de seguridad", translation_ru: "никто не прикасается к пострадавшему", note: "Во избежание удара током спасателя" }
    ]
  },

  // SECCIÓN 7: HEMORRAGIAS Y SHOCK
  {
    id: "T11_S25",
    section_num: 7,
    section_title_es: "7. Control de hemorragias externas: Presión directa ininterrumpida sobre la herida",
    section_title_ru: "7. Остановка наружных кровотечений: Прямое непрерывное прижатие раны",
    source_text_es: "La medida prioritaria, más eficaz y de primera elección para cohibir una hemorragia externa en un accidente de tráfico es la PRESIÓN DIRECTA sobre el punto sangrante: colocar gasas estériles o un pañuelo/trapo limpio y presionar firmemente con la mano durante al menos diez minutos seguidos. Si el primer apósito se empapa de sangre, jamás se debe retirar (para no destruir el coágulo en formación), debiendo colocarse sucesivas gasas limpias sobre la primera manteniendo la presión continua.",
    translation_ru: "Первоочередной, наиболее эффективной и базовой мерой остановки наружного кровотечения при ДТП является ПРЯМОЕ ПРИЖАТИЕ раны: наложить стерильные салфетки или чистую ткань и плотно прижимать рукой точку кровотечения непрерывно в течение не менее десяти минут. Если первая повязка полностью пропиталась кровью, ее ни в коем случае нельзя снимать (чтобы не разрушить формирующийся тромб), а следует накладывать новые чистые марлевые салфетки поверх первой, не ослабляя давления.",
    linguistic_breakdown: {
      syntax_pattern: "Técnica hemostática de primera línea con prohibición de desbridamiento de coágulos ('La medida prioritaria es la PRESIÓN DIRECTA... presionar firmemente al menos diez minutos... Si se empapa jamás se debe retirar, colocando sucesivas gasas sobre la primera').",
      deontic_modality: "TÉCNICA HEMOSTÁTICA OBLIGATORIA DE PRIMERA ELECCIÓN",
      modality_marker: "la medida prioritaria es la presión directa, jamás se debe retirar el primer apósito",
      subject_target: "Auxiliadores ante heridas sangrantes abiertas",
      scope_categories: ["Presión directa sobre la herida", "No retirar gasas empapadas", "Mínimo 10 minutos", "Hemostasia"],
      action_predicate: "Compresión manual sostenida y vendaje compresivo firme",
      conditions_exceptions: "Si tras la presión directa no cesa y se sospecha que no hay fractura, se elevará el miembro por encima del corazón",
      legal_consequences: "Retirar apósitos empapados arranca el coágulo fisiológico provocando que la herida vuelva a sangrar con mayor fuerza"
    },
    key_vocabulary: [
      { term: "presión directa sobre la herida", pos: "sustantivo + locución", translation_ru: "прямое прижатие раны", note: "Первое и главное действие при кровотечении" },
      { term: "jamás retirar las gasas empapadas", pos: "locución prohibitiva", translation_ru: "никогда не снимать пропитанные марли", note: "Классическая ловушка DGT: класть новые поверх старых!" },
      { term: "presionar al menos 10 minutos", pos: "locución temporal", translation_ru: "давить не менее 10 минут непрерывно", note: "Время, необходимое для образования тромба" }
    ]
  },
  {
    id: "T11_S26",
    section_num: 7,
    section_title_es: "7. El torniquete como medida excepcional de último recurso",
    section_title_ru: "7. Жгут (torniquete) как исключительная мера последнего шанса",
    source_text_es: "El torniquete es una medida extrema, peligrosa y de ÚLTIMO RECURSO, que solo debe aplicarse en situaciones catastróficas: amputaciones traumáticas completas de miembros o hemorragias masivas arteriales en las que hayan fracasado por completo la presión directa y el vendaje compresivo y peligre inminentemente la vida de la víctima. Si se aplica, debe colocarse siempre por encima de la herida, anotar obligatoriamente la HORA EXACTA de colocación en la frente del herido (visible para los cirujanos), dejarlo totalmente al descubierto sin tapar con mantas y NUNCA aflojarlo una vez colocado.",
    translation_ru: "Наложение жгута (torniquete) — это крайняя, опасная мера ПОСЛЕДНЕГО ШАНСА, которая применяется исключительно в катастрофических ситуациях: при травматической ампутации конечности или массивном артериальном кровотечении, когда прямое прижатие и давящая повязка полностью не сработали и жизнь раненого находится под прямой угрозой. При наложении жгут крепится выше раны, на лбу раненого обязательно записывается ТОЧНОЕ ВРЕМЯ наложения (видимое хирургам), жгут оставляется на виду (его нельзя закрывать одеждой или пледом) и его КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО ослаблять самостоятельно.",
    linguistic_breakdown: {
      syntax_pattern: "Protocolo restrictivo excepcional de contención isquémica irreversible con deberes formales de registro temporal y no ocultamiento ('El torniquete es de ÚLTIMO RECURSO en amputaciones o cuando fracase la presión... anotar la hora exacta en la frente, dejar al descubierto y NUNCA aflojarlo').",
      deontic_modality: "TÉCNICA EXCEPCIONAL CON REGLAS DE REGISTRO ESTRICTAS",
      modality_marker: "es medida de último recurso, anotar obligatoriamente la hora exacta, nunca aflojarlo",
      subject_target: "Auxiliadores ante hemorragias masivas incontrolables",
      scope_categories: ["Torniquete (último recurso)", "Amputaciones traumáticas", "Anotar hora en la frente", "Nunca aflojar el torniquete"],
      action_predicate: "Compresión circunferencial oclusiva con registro indeleble de minutos transcurridos",
      conditions_exceptions: "Aflojar el torniquete por cuenta propia libera toxinas y trombos al torrente sanguíneo provocando shock letal o parada cardíaca",
      legal_consequences: "Poner un torniquete innecesario en una herida menor puede provocar la necrosis y pérdida estéril de la extremidad"
    },
    key_vocabulary: [
      { term: "torniquete: medida de último recurso", pos: "sustantivo + locución", translation_ru: "жгут: мера последнего шанса", note: "Только при ампутациях и угрозе гибели" },
      { term: "anotar la hora exacta en la frente", pos: "locución verbal", translation_ru: "записать точное время на лбу раненого", note: "Хирурги должны знать время ишемии ткани" },
      { term: "nunca aflojar el torniquete", pos: "locución prohibitiva", translation_ru: "никогда не ослаблять наложенный жгут", note: "Снять жгут может только врач в больнице!" }
    ]
  },
  {
    id: "T11_S27",
    section_num: 7,
    section_title_es: "7. Hemorragias por orificios naturales: Otorragia y epistaxis",
    section_title_ru: "7. Кровотечения из естественных отверстий: Кровь из уха (otorragia) и из носа (epistaxis)",
    source_text_es: "Ante hemorragias por orificios naturales: 1) En hemorragias por el oído (otorragia), que suelen indicar una fractura de la base del cráneo con lesión cerebral grave, está terminantemente PROHIBIDO taponar el oído; se debe colocar al herido en Posición Lateral de Seguridad sobre el oído que sangra para permitir la salida natural de la sangre; 2) En hemorragias por la nariz (epistaxis), se debe presionar la aleta nasal inclinando la cabeza ligeramente hacia DELANTE, nunca hacia atrás, para evitar que la sangre sea tragada o pase a las vías respiratorias.",
    translation_ru: "При кровотечении из естественных отверстий: 1) При кровотечении из уха (оторрагия), которое обычно указывает на перелом основания черепа и тяжелую травму мозга, КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО затыкать (тампонировать) ухо; пострадавшего укладывают в устойчивое боковое положение на сторону кровоточащего уха, чтобы кровь свободно вытекала наружу; 2) При кровотечении из носа (эпистаксис) зажимают крыло носа, наклоняя голову слегка ВПЕРЕД, ни в коем случае не запрокидывая назад, чтобы кровь не стекала в горло и дыхательные пути.",
    linguistic_breakdown: {
      syntax_pattern: "Reglas disyuntivas posturales según el orificio anatómico con interdicción expresa de taponamiento craneal ('En hemorragias por el oído PROHIBIDO taponar, colocar en PLS sobre el oído que sangra... En hemorragias nasales cabeza hacia DELANTE, nunca hacia atrás').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE TAPONAMIENTO AUDITIVO Y REGLA POSTURAL NASAL",
      modality_marker: "terminantemente prohibido taponar el oído, cabeza ligeramente hacia delante nunca hacia atrás",
      subject_target: "Auxiliadores ante traumatismos craneoencefálicos o faciales",
      scope_categories: ["Otorragia (no taponar)", "Fractura base de cráneo", "Epistaxis (cabeza hacia delante)", "PLS sobre oído sangrante"],
      action_predicate: "Permisividad de drenaje auditivo externo y compresión nasal con flexión anterior",
      conditions_exceptions: "Taponar el oído donde sale sangre o líquido cefalorraquídeo aumenta la presión intracraneal y causa lesiones cerebrales gravísimas",
      legal_consequences: "Echar la cabeza hacia atrás en una hemorragia nasal puede causar vómitos de sangre y asfixia por aspiración"
    },
    key_vocabulary: [
      { term: "otorragia (sangrado por el oído)", pos: "sustantivo médico", translation_ru: "оторрагия (кровь из уха)", note: "Признак перелома основания черепа — НЕ затыкать!" },
      { term: "cabeza inclinada hacia delante", pos: "locución postural", translation_ru: "голова наклонена вперед", note: "Ловушка: при носовом кровотечении голову вперед, а НЕ назад!" },
      { term: "prohibido taponar el oído", pos: "locución prohibitiva", translation_ru: "запрещено затыкать ухо ватой/тампоном", note: "Кровь должна свободно вытекать" }
    ]
  },
  {
    id: "T11_S28",
    section_num: 7,
    section_title_es: "7. El estado de shock: Síntomas y posición antishock (Trendelenburg)",
    section_title_ru: "7. Травматический шок: Признаки и противошоковое положение (Тренделенбурга)",
    source_text_es: "El shock es un colapso circulatorio grave provocado por una hemorragia masiva, quemaduras extensas o traumatismos severos: el herido presenta palidez intensa, piel fría y sudorosa, pulso rápido y débil, respiración rápida y superficial, y progresiva pérdida de consciencia. Para combatirlo se debe colocar al herido en posición antishock (Trendelenburg): tumbado boca arriba con las piernas elevadas unos 30-45 cm para favorecer el retorno venoso al corazón y al cerebro, abrigarlo con mantas para evitar la hipotermia y no darle nunca de beber.",
    translation_ru: "Шок — это тяжелый сосудистый коллапс, вызванный массивной кровопотерей, обширными ожогами или тяжелыми травмами: у пострадавшего наблюдаются резкая бледность, холодная липкая кожа, частый и слабый (нитевидный) пульс, частое поверхностное дыхание и прогрессирующая спутанность сознания. Для борьбы с шоком пострадавшего укладывают в противошоковое положение (положение Тренделенбурга): лежа на спине с приподнятыми на 30–45 см ногами для притока крови к мозгу и сердцу, укутывают одеялом для предотвращения гипотермии и ни в коем случае не дают пить.",
    linguistic_breakdown: {
      syntax_pattern: "Cuadro sintomático de colapso hemodinámico con protocolo postural compensatorio gravitacional ('presenta palidez, piel fría, pulso débil... colocar en posición antishock tumbado boca arriba con las piernas elevadas, abrigarlo y no darle de beber').",
      deontic_modality: "OBLIGACIÓN POSTURAL Y TÉRMICA TERAPÉUTICA",
      modality_marker: "se debe colocar en posición antishock con las piernas elevadas, abrigarlo, no darle nunca de beber",
      subject_target: "Víctimas con signos de colapso periférico",
      scope_categories: ["Shock hipovolémico", "Posición antishock (piernas elevadas)", "Abrigarlo", "No dar de beber"],
      action_predicate: "Elevación pasiva de miembros inferiores y aislamiento térmico con manta térmica",
      conditions_exceptions: "Si se sospecha lesión craneal o fractura en las piernas, no se elevan las piernas; se le mantiene en posición horizontal neutra",
      legal_consequences: "No abrigar a un herido en shock facilita la hipotermia, que destruye los factores de coagulación sanguínea"
    },
    key_vocabulary: [
      { term: "posición antishock (Trendelenburg)", pos: "locución médica", translation_ru: "противошоковое положение (ноги приподняты на 30-45 см)", note: "Направляет кровь к жизненно важным органам" },
      { term: "piel fría, pálida y sudorosa", pos: "trilogía sintomática", translation_ru: "холодная, бледная и липкая от пота кожа", note: "Классические признаки развивающегося шока" },
      { term: "abrigar al herido", pos: "verbo + locución", translation_ru: "укутать / согреть раненого одеялом", note: "Борьба с опаснейшей гипотермией" }
    ]
  },

  // SECCIÓN 8: LESIONES MEDULARES, QUEMADURAS, FRACTURAS Y BOTIQUÍN
  {
    id: "T11_S29",
    section_num: 8,
    section_title_es: "8. Sospecha de lesión medular: Mantenimiento del eje cabeza-cuello-tronco",
    section_title_ru: "8. Подозрение на травму позвоночника: Сохранение оси «голова - шея - туловище»",
    source_text_es: "En todo accidente con deceleración brusca, caídas de motoristas o peatones atropellados debe sospecharse siempre una lesión en la columna vertebral. La regla básica es mantener inmóvil el eje cabeza-cuello-tronco formando un bloque rígido alineado, evitando cualquier flexión, torsión o inclinación de la columna. Si fuera imprescindible mover a la víctima, se debe hacer entre varios auxiliadores sosteniendo el cuerpo como si fuera una tabla rígida.",
    translation_ru: "При любой аварии с резким торможением, падением мотоциклиста или наездом на пешехода всегда следует подозревать травму позвоночника. Базовое правило — сохранять неподвижной ось «голова - шея - туловище» как единый жесткий прямой блок, не допуская никаких сгибаний, скручиваний или наклонов позвоночника. Если перемещение пострадавшего абсолютно необходимо, его выполняют слаженно в несколько человек, удерживая тело как единую жесткую доску.",
    linguistic_breakdown: {
      syntax_pattern: "Presunción clínica sistemática de riesgo espinal con mandato de inmovilización axial rígida ('debe sospecharse siempre lesión en columna... La regla básica es mantener inmóvil el eje cabeza-cuello-tronco formando un bloque rígido alineado').",
      deontic_modality: "PRINCIPIO DE PRECAUCIÓN AXIAL Y BLOQUEO CINÉTICO",
      modality_marker: "debe sospecharse siempre lesión de columna, la regla básica es mantener inmóvil el eje",
      subject_target: "Auxiliadores ante politraumatizados graves",
      scope_categories: ["Lesión de columna", "Eje cabeza-cuello-tronco", "Movilización en bloque", "Evitar torsiones"],
      action_predicate: "Sujeción bimanual neutra de la cabeza hasta la colocación del collarín cervical",
      conditions_exceptions: "Nunca flexionar el cuello para colocar una almohada debajo de la cabeza: debe permanecer recto sobre el plano del suelo",
      legal_consequences: "Flexionar la cabeza de un paciente con fractura de vértebra cervical puede provocar la sección medular instantánea"
    },
    key_vocabulary: [
      { term: "eje cabeza-cuello-tronco", pos: "locución anatómica", translation_ru: "ось «голова - шея - туловище»", note: "Должна оставаться идеально прямой без изгибов" },
      { term: "movilización en bloque", pos: "sustantivo + locución", translation_ru: "перемещение «в блоке» (как бревно)", note: "Слаженное перемещение силами 3-4 спасателей" },
      { term: "sospecha de lesión de columna", pos: "sustantivo + locución", translation_ru: "подозрение на травму позвоночника", note: "Обязательно предполагается при любых ДТП на скорости" }
    ]
  },
  {
    id: "T11_S30",
    section_num: 8,
    section_title_es: "8. Maniobra de Rautek: Extracción de emergencia en peligro de muerte inminente",
    section_title_ru: "8. Прием Раутека (maniobra de Rautek): Экстренная эвакуация при смертельной опасности",
    source_text_es: "La maniobra de Rautek es la técnica reglada de extracción rápida y urgente de un herido del interior del habitáculo, reservada EXCLUSIVAMENTE para situaciones de peligro vital inminente (incendio del vehículo o parada cardiorrespiratoria en el asiento): el rescatador pasa sus brazos bajo las axilas del herido desde atrás, sujeta con fuerza uno de los antebrazos de la víctima colocado transversalmente en el pecho y, arrastrando al herido sobre su propio cuerpo manteniendo la cabeza y el tronco alineados, lo extrae hacia el exterior de forma rápida.",
    translation_ru: "Прием Раутека (maniobra de Rautek) — это специальная техника экстренного извлечения раненого из салона автомобиля, предназначенная ИСКЛЮЧИТЕЛЬНО для ситуаций непосредственной смертельной угрозы (пожар автомобиля или остановка сердца/дыхания прямо на сиденье): спасатель просовывает руки под подмышки раненого сзади, крепко захватывает одно из предплечий пострадавшего, сложенное поперек груди, и, опирая раненого на свое тело и удерживая голову и туловище на одной линии, быстро вытаскивает его наружу.",
    linguistic_breakdown: {
      syntax_pattern: "Técnica de rescate extremo tasada para escenarios de colapso perimetral ('maniobra de Rautek es la técnica de extracción urgente reservada EXCLUSIVAMENTE para peligro vital inminente: pasar brazos bajo axilas, sujetar antebrazo transversal y arrastrar manteniendo alineación').",
      deontic_modality: "TÉCNICA EXCEPCIONALÍSIMA DE EXTRACCIÓN DE EMERGENCIA",
      modality_marker: "reservada exclusivamente para situaciones de peligro vital inminente, maniobra de Rautek",
      subject_target: "Rescatadores obligados a evacuar de urgencia ante riesgo de explosión",
      scope_categories: ["Maniobra de Rautek", "Extracción de emergencia", "Peligro de incendio", "Parada en el asiento"],
      action_predicate: "Sujeción por axilas y antebrazo con extracción axial controlada",
      conditions_exceptions: "Si no hay riesgo inminente de muerte por fuego o parada, la maniobra de Rautek está terminantemente prohibida: se debe esperar a los bomberos",
      legal_consequences: "Usar Rautek innecesariamente en una víctima atrapada puede agravar fracturas costales o espinales"
    },
    key_vocabulary: [
      { term: "maniobra de Rautek", pos: "nombre propio técnico", translation_ru: "прием Раутека (экстренное извлечение из машины)", note: "Техника спасения при пожаре автомобиля" },
      { term: "sujetar por el antebrazo bajo las axilas", pos: "locución técnica", translation_ru: "захват за предплечье под мышками", note: "Обеспечивает надежный замок для вытаскивания тела" },
      { term: "peligro vital inminente", pos: "sustantivo + adjetivos", translation_ru: "непосредственная смертельная опасность", note: "Единственный триггер для применения приема Rautek" }
    ]
  },
  {
    id: "T11_S31",
    section_num: 8,
    section_title_es: "8. Primeros auxilios ante quemaduras: Enfriar con agua, no pomadas y no despegar ropa",
    section_title_ru: "8. Первая помощь при ожогах: Охлаждение водой, запрет мазей и неотдирание одежды",
    source_text_es: "En víctimas de quemaduras por accidente: 1) Se debe enfriar inmediatamente la zona quemada aplicando agua limpia y fresca durante un período de diez a quince minutos continuados; 2) Está terminantemente PROHIBIDO aplicar pomadas, aceites, pasta de dientes o remedios caseros; 3) Jamás se deben pinchar ni romper las ampollas (flictenas); 4) No se debe despegar la ropa que esté adherida o fundida sobre la piel quemada (solo recortar alrededor); y 5) Cubrir la quemadura con apósitos o gasas limpias y estériles humedecidas.",
    translation_ru: "При термических ожогах у пострадавших в ДТП: 1) Необходимо немедленно охладить обожженное место чистой прохладной водой непрерывно в течение 10–15 минут; 2) Категорически ЗАПРЕЩАЕТСЯ наносить мази, масло, зубную пасту или народные средства; 3) Ни в коем случае нельзя прокалывать или вскрывать ожоговые пузыри; 4) Нельзя отдирать одежду, прилипшую или вплавившуюся в обожженную кожу (ее лишь аккуратно обрезают ножницами вокруг); 5) Ожог следует прикрыть чистыми стерильными влажными салфетками.",
    linguistic_breakdown: {
      syntax_pattern: "Protocolo terapéutico térmico con catálogo taxativo de interdicciones iatrogénicas ('enfriar inmediatamente con agua limpia 10-15 minutos... PROHIBIDO aplicar pomadas... jamás pinchar ampollas... no despegar ropa adherida... cubrir con gasas húmedas').",
      deontic_modality: "OBLIGACIÓN TERAPÉUTICA TÉRMICA Y PROHIBICIONES TAXATIVAS",
      modality_marker: "se debe enfriar con agua limpia, está terminantemente prohibido aplicar pomadas, jamás pinchar ampollas",
      subject_target: "Auxiliadores atendiendo a heridos por fuego o fricción",
      scope_categories: ["Quemaduras", "Enfriar con agua 10-15 min", "No pomadas", "No pinchar ampollas", "No arrancar ropa"],
      action_predicate: "Irrigación hídrica continua y vendaje estéril holgado sin compresión",
      conditions_exceptions: "No utilizar agua helada ni hielo directo porque agrava la quemadura por congelación celular",
      legal_consequences: "Romper las ampollas o aplicar aceites infecta la herida quemada y provoca sepsis hospitalaria grave"
    },
    key_vocabulary: [
      { term: "enfriar con agua limpia (10-15 minutos)", pos: "locución verbal", translation_ru: "охлаждать чистой водой 10-15 минут", note: "Первое и единственное лечебное действие при ожоге" },
      { term: "prohibido aplicar pomadas o aceites", pos: "locución prohibitiva", translation_ru: "запрещено мазать мазями, маслами или кремами", note: "Мази создают пленку и удерживают тепло внутри ткани" },
      { term: "no despegar la ropa adherida", pos: "locución prohibitiva", translation_ru: "не отдирать прилипшую одежду от кожи", note: "Одежду срезают ножницами вокруг раны" }
    ]
  },
  {
    id: "T11_S32",
    section_num: 8,
    section_title_es: "8. Actuación ante fracturas: Inmovilización en bloque sin intentar encajar los huesos",
    section_title_ru: "8. Первая помощь при переломах: Иммобилизация суставов и запрет вправления костей",
    source_text_es: "Ante la sospecha de una fractura en una extremidad: está terminantemente prohibido intentar recolocar, encajar o alinear los fragmentos óseos rotos. Se debe inmovilizar el miembro afectado abarcando de forma rígida la articulación anterior (proximal) y posterior (distal) a la fractura. En fracturas abiertas (con hueso visible que rompe la piel), no se debe presionar sobre el hueso saliente ni empujarlo al interior: se cubrirá la herida con gasas estériles húmedas para prevenir la infección.",
    translation_ru: "При подозрении на перелом конечности: категорически запрещается пытаться вправить, сопоставить или выровнять сломанные кости. Поврежденную конечность необходимо зафиксировать (иммобилизовать), жестко заблокировав сустав выше (проксимальный) и сустав ниже (дистальный) места перелома. При открытом переломе (когда кость пробила кожу наружу) нельзя давить на торчащую кость или пытаться вправить ее внутрь: рану следует прикрыть влажными стерильными салфетками для предотвращения инфекции.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción de reducción ortopédica extrahospitalaria con mandato de fijación bivalente articular ('está terminantemente prohibido intentar recolocar los huesos... inmovilizar abarcando articulación anterior y posterior... en abiertas no empujar el hueso, cubrir con gasas').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE REDUCCIÓN Y OBLIGACIÓN DE INMOVILIZACIÓN BIARTICULAR",
      modality_marker: "terminantemente prohibido intentar recolocar, se debe inmovilizar la articulación anterior y posterior",
      subject_target: "Auxiliadores ante traumatismos óseos en carretera",
      scope_categories: ["Fracturas", "Inmovilizar dos articulaciones", "No recolocar huesos", "Fracturas abiertas"],
      action_predicate: "Entablillado improvisado o fijación anatómica de la extremidad lesionada",
      conditions_exceptions: "Intentar recolocar una fractura en la calzada puede seccionar arterias principales o nervios con los bordes afilados del hueso",
      legal_consequences: "La manipulación torpe de un hueso fracturado que corte una arteria femoral puede causar la amputación o muerte por hemorragia interna"
    },
    key_vocabulary: [
      { term: "inmovilizar dos articulaciones (proximal y distal)", pos: "locución técnica", translation_ru: "обездвижить два сустава (выше и ниже перелома)", note: "Правило правильного наложения шины" },
      { term: "jamás intentar recolocar o encajar el hueso", pos: "locución prohibitiva", translation_ru: "никогда не пытаться вправить сломанную кость", note: "Ловушка тестов: вправлять кости может только хирург!" },
      { term: "fractura abierta (hueso a la vista)", pos: "sustantivo + adjetivo", translation_ru: "открытый перелом (кость пробила кожу)", note: "Накрыть стерильной салфеткой, кость не трогать" }
    ]
  },
  {
    id: "T11_S33",
    section_num: 8,
    section_title_es: "8. El botiquín de primeros auxilios y extintores en turismos particulares",
    section_title_ru: "8. Автомобильная аптечка и огнетушитель в легковых автомобилях в Испании",
    source_text_es: "En España, llevar un botiquín de primeros auxilios a bordo de un turismo particular NO es obligatorio por ley, aunque sí resulta altamente aconsejable y recomendable para poder atender cortes, hemorragias o quemaduras leves. Del mismo modo, el extintor de incendios no es obligatorio en turismos de uso privado (siendo obligatorio únicamente en vehículos de transporte de mercancías, vehículos mixtos y transporte colectivo de viajeros), aunque llevarlo es una excelente medida de seguridad preventiva.",
    translation_ru: "В Испании наличие автомобильной аптечки первой помощи на борту частного легкового автомобиля НЕ ЯВЛЯЕТСЯ обязательным по закону, хотя настоятельно рекомендуется для обработки порезов, кровотечений или небольших ожогов. Точно так же огнетушитель не является обязательным для частных легковых автомобилей (он обязателен только для грузовиков, грузопассажирских ТС и автобусов), хотя его наличие является превосходной мерой профилактической безопасности.",
    linguistic_breakdown: {
      syntax_pattern: "Delimitación técnico-reglamentaria disyuntiva entre voluntariedad aconsejada e imperatividad selectiva por categoría vehicular ('NO es obligatorio por ley en turismos particulares, aunque sí altamente aconsejable... extintor no obligatorio en turismos, siendo obligatorio en mercancías y viajeros').",
      deontic_modality: "CARÁCTER RECOMENDATORIO Y EXENCIÓN LEGAL EN TURISMOS",
      modality_marker: "no es obligatorio por ley en turismos particulares, altamente aconsejable, obligatorio en mercancías y transporte",
      subject_target: "Conductores y titulares de turismos de uso privado en España",
      scope_categories: ["Botiquín no obligatorio en turismos", "Extintor no obligatorio en turismos", "Trampa clásica DGT", "Obligatorio en camiones/buses"],
      action_predicate: "Dotación voluntaria de elementos sanitarios y extintores en el coche",
      conditions_exceptions: "En otros países de la Unión Europea (como Alemania, Francia o Portugal) el botiquín puede ser estrictamente obligatorio, pero en la normativa DGT española para turismos no lo es",
      legal_consequences: "La policía de tráfico NO puede multar a un turismo privado por no llevar botiquín o extintor en España"
    },
    key_vocabulary: [
      { term: "botiquín: aconsejable pero NO obligatorio", pos: "sustantivo + locución", translation_ru: "аптечка: рекомендуется, но НЕ обязательна в легковом авто", note: "Убойная ловушка DGT: в Испании аптечка в легковушке не обязательна!" },
      { term: "extintor obligatorio en camiones/buses", pos: "sustantivo + locución", translation_ru: "огнетушитель обязателен на грузовиках и автобусах", note: "В частных легковушках огнетушитель доброволен" },
      { term: "normativa española de turismos particulares", pos: "sustantivo + locución", translation_ru: "испанские правила для частных легковых авто", note: "Не путать с законами других стран Европы" }
    ]
  },
  {
    id: "T11_S34",
    section_num: 8,
    section_title_es: "8. Apoyo psicológico y comunicación con las víctimas conscientes",
    section_title_ru: "8. Психологическая поддержка и общение с пострадавшими в сознании",
    source_text_es: "Al atender a heridos conscientes en el lugar del accidente, el auxiliador debe brindar apoyo psicológico sereno y tranquilizador: hablar con tono calmado y seguro, identificarse como auxiliador, asegurarles que los servicios médicos están en camino, escucharles sin juzgar y evitar de forma tajante comentarios dramáticos sobre la gravedad de sus heridas o el estado de otros ocupantes, protegiendo su intimidad ante mirones o grabaciones.",
    translation_ru: "Оказывая помощь раненым в сознании на месте аварии, спасатель обязан оказывать спокойную и умиротворяющую психологическую поддержку: говорить спокойным и уверенным голосом, представиться, заверить пострадавших, что врачи скорой помощи уже в пути, внимательно слушать их без осуждения и категорически избегать драматических комментариев о тяжести их травм или состоянии других пассажиров, защищая их личное пространство от зевак и видеосъемки.",
    linguistic_breakdown: {
      syntax_pattern: "Pauta deontológica de contención emocional y comunicación asertiva ('debe brindar apoyo psicológico sereno... hablar con tono calmado, asegurarles que la ayuda está en camino, evitar comentarios dramáticos sobre la gravedad').",
      deontic_modality: "DEBER DE CONTENCIÓN EMOCIONAL Y PROTECCIÓN PSICOLÓGICA",
      modality_marker: "debe brindar apoyo psicológico sereno, evitar de forma tajante comentarios dramáticos",
      subject_target: "Auxiliadores interactuando con heridos traumatizados",
      scope_categories: ["Apoyo psicológico", "Tono calmado", "No dar detalles dramáticos", "Proteger intimidad"],
      action_predicate: "Disminución del nivel de angustia para reducir el pulso y la hemorragia",
      conditions_exceptions: "Decirle a un herido que sus heridas son gravísimas o que su acompañante ha fallecido precipita un shock cardiogénico o pánico incontrolable",
      legal_consequences: "La difusión de vídeos o fotos de las víctimas en redes sociales vulnera el derecho a la intimidad y es punible penalmente"
    },
    key_vocabulary: [
      { term: "apoyo psicológico y serenidad", pos: "sustantivo coordinado", translation_ru: "психологическая поддержка и спокойствие", note: "Снижает уровень шока и паники у раненого" },
      { term: "evitar comentarios dramáticos", pos: "locución verbal", translation_ru: "избегать пугающих драматических комментариев", note: "Не говорить раненому о тяжести его увечий" },
      { term: "proteger la intimidad de las víctimas", pos: "locución verbal", translation_ru: "защищать личное достоинство и приватность", note: "Ограждать от праздных зевак и телефонов" }
    ]
  },
  {
    id: "T11_S35",
    section_num: 8,
    section_title_es: "8. Atención específica a colectivos vulnerables: Niños y ancianos en accidentes",
    section_title_ru: "8. Специфика помощи уязвимым группам: Дети и пожилые люди при аварии",
    source_text_es: "En accidentes con niños o personas mayores se deben considerar sus especiales características fisiológicas: en niños pequeños, la cabeza es proporcionalmente mayor y sufren con facilidad traumatismos craneales e hipotermia grave, por lo que deben ser abrigados prioritariamente y mantenidos en su sillita infantil si no hay riesgo añadido; en personas mayores, los huesos son más frágiles sufriendo fracturas múltiples con facilidad, su respuesta al shock es engañosa y sus enfermedades crónicas previas complican el pronóstico vital.",
    translation_ru: "При авариях с участием детей или пожилых людей необходимо учитывать их физиологические особенности: у маленьких детей голова пропорционально тяжелее и больше, поэтому они легко получают черепно-мозговые травмы и быстро переохлаждаются (их нужно согревать в первую очередь и по возможности оставлять в детском кресле при отсутствии угрозы); у пожилых людей кости гораздо более хрупкие (остеопороз), они легко получают множественные переломы, их реакция на шок смазана, а хронические болезни отягощают прогноз.",
    linguistic_breakdown: {
      syntax_pattern: "Diferenciación etaria adaptativa de vulnerabilidad traumática y metabólica ('En niños la cabeza es proporcionalmente mayor sufriendo traumatismos e hipotermia... abrigados prioritariamente... en personas mayores huesos más frágiles y respuesta al shock engañosa').",
      deontic_modality: "DEBER DE ATENCIÓN DIFERENCIADA POR FRAGILIDAD ETARIA",
      modality_marker: "se deben considerar sus especiales características, deben ser abrigados prioritariamente",
      subject_target: "Auxiliadores ante víctimas pediátricas y geriátricas",
      scope_categories: ["Niños en accidentes", "Hipotermia infantil", "Personas mayores", "Fragilidad ósea"],
      action_predicate: "Adaptación del abrigo térmico y manipulación cuidadosa sin presiones torácicas excesivas",
      conditions_exceptions: "En niños pequeños la RCP se inicia con 5 insuflaciones de rescate antes del masaje, adaptando la fuerza a una mano o dos dedos",
      legal_consequences: "La desatención térmica a un bebé accidentado puede provocar parada por hipotermia severa"
    },
    key_vocabulary: [
      { term: "vulnerabilidad pediátrica (niños)", pos: "sustantivo + adjetivo", translation_ru: "уязвимость детей при авариях", note: "Быстрое переохлаждение и тяжелые травмы головы" },
      { term: "fragilidad ósea en ancianos", pos: "sustantivo + locución", translation_ru: "хрупкость костей у пожилых людей", note: "Высокий риск переломов таза и ребер" },
      { term: "mantener en la sillita infantil", pos: "locución verbal", translation_ru: "оставить ребенка в автокресле", note: "Служит лучшей жесткой шиной до приезда врачей" }
    ]
  },
  {
    id: "T11_S36",
    section_num: 8,
    section_title_es: "8. Actuación ante heridos atrapados en el vehículo y uso del cinturón",
    section_title_ru: "8. Действия при зажатых в салоне пострадавших и разрезание ремней",
    source_text_es: "Cuando las víctimas se encuentran atrapadas dentro de la carrocería deformada por el impacto y no pueden salir por su propio pie, el auxiliador debe abstenerse de tirar violentamente de ellas ni forzar las puertas con palancas improvisadas, ya que se pueden agravar fracturas o provocar hemorragias internas masivas. Se debe aflojar la ropa que oprima, liberar el cinturón de seguridad (cortándolo con una cuchilla si el cierre está bloqueado) asegurando que el cuerpo no caiga bruscamente, y esperar a los equipos de excarcelación de bomberos.",
    translation_ru: "Когда пострадавшие зажаты внутри деформированного ударом кузова и не могут выбраться самостоятельно, спасатель обязан воздержаться от попыток выдернуть их силой или вскрывать двери ломами и монтировками, так как это может усугубить переломы и вызвать смертельное внутреннее кровотечение. Следует расстегнуть сдавливающую одежду, освободить ремень безопасности (разрезав его стропорезом, если замок заклинило), придерживая тело от резкого падения, и дожидаться спасателей-пожарных с гидравлическим инструментом (дезинкарцерации).",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción de tracción forzada con mandato de liberación de ataduras mecánicas y espera de medios pesados ('debe abstenerse de tirar violentamente... liberar el cinturón cortándolo si está bloqueado asegurando que el cuerpo no caiga y esperar a los equipos de excarcelación').",
      deontic_modality: "PROHIBICIÓN DE TRACCIÓN Y DEBER DE LIBERACIÓN PASIVA",
      modality_marker: "debe abstenerse de tirar violentamente, liberar el cinturón cortándolo, esperar a los equipos",
      subject_target: "Auxiliadores ante vehículos deformados con atrapados",
      scope_categories: ["Heridos atrapados", "Excarcelación bomberos", "Cortar cinturón de seguridad", "No tirar con fuerza"],
      action_predicate: "Soporte manual de la cabeza y corte cuidadoso de bandas tensoras",
      conditions_exceptions: "Solo se forzará la extracción si el habitáculo comienza a incendiarse activamente",
      legal_consequences: "Tirar de un miembro atrapado desgarrando paquetes vasculonerviosos genera gravísima negligencia"
    },
    key_vocabulary: [
      { term: "víctimas atrapadas en el vehículo", pos: "sustantivo + participio", translation_ru: "пострадавшие, зажатые в салоне", note: "Требуют работы гидравлических ножниц пожарных" },
      { term: "cortar el cinturón de seguridad", pos: "locución verbal", translation_ru: "разрезать заклинивший ремень безопасности", note: "Освобождает грудь раненого от удушья" },
      { term: "equipos de excarcelación (bomberos)", pos: "sustantivo + locución", translation_ru: "спасательные бригады дезинкарцерации", note: "Специалисты по резке кузова автомобиля" }
    ]
  },
  {
    id: "T11_S37",
    section_num: 8,
    section_title_es: "8. Peligro de atropello a los auxiliadores en la calzada: La autoprotección permanente",
    section_title_ru: "8. Опасность наезда на спасателей: Принцип постоянной личной защиты",
    source_text_es: "La mayor causa de muerte de auxiliadores en accidentes de tráfico es el atropello por parte de otros vehículos que circulan por la vía y no perciben el siniestro a tiempo. La autoprotección debe ser permanente: no invadir nunca la calzada si no es imprescindible, caminar siempre por detrás de las barreras de seguridad metálicas (biondas), no colocarse jamás entre dos vehículos (peligro mortal de aplastamiento si el vehículo trasero es embestido) y mirar constantemente hacia el tráfico que se aproxima.",
    translation_ru: "Основной причиной гибели людей, оказывающих помощь при ДТП, является наезд на них других автомобилей, движущихся по трассе и вовремя не заметивших аварию. Личная безопасность должна быть непрерывной: ни в коем случае не выходить на проезжую часть без крайней необходимости, передвигаться строго за пределами металлического ограждения (отбойника/bionda), никогда не вставать между двумя стоящими машинами (смертельный риск раздавливания при ударе сзади) и постоянно контролировать взглядом приближающийся поток.",
    linguistic_breakdown: {
      syntax_pattern: "Catálogo de normas de supervivencia personal con interdicción de zonas de aplastamiento ('no invadir la calzada... caminar detrás de barreras de seguridad, no colocarse jamás entre dos vehículos por peligro de aplastamiento y mirar constantemente al tráfico').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE AUTOPROTECCIÓN VITAL",
      modality_marker: "la autoprotección debe ser permanente, no colocarse jamás entre dos vehículos",
      subject_target: "Todos los conductores y auxiliadores en el arcén o calzada",
      scope_categories: ["Riesgo de atropello secundario", "Nunca entre dos coches", "Caminar tras el quitamiedos", "Vigilar el tráfico"],
      action_predicate: "Ubicación en zona de resguardo físico fuera de la plataforma asfáltica",
      conditions_exceptions: "Entre dos coches averiados nunca se debe buscar nada en el maletero si el coche está en el arcén",
      legal_consequences: "Un socorrista atropellado se convierte en una nueva víctima multiplicando la tragedia"
    },
    key_vocabulary: [
      { term: "peligro de atropello a auxiliadores", pos: "sustantivo + locución", translation_ru: "опасность наезда на спасателей", note: "Частая причина гибели на скоростных трассах" },
      { term: "jamás entre dos vehículos", pos: "locución prohibitiva absoluta", translation_ru: "никогда не вставать между двумя машинами", note: "Смертельная зона раздавливания при ударе сзади!" },
      { term: "detrás de las barreras de seguridad", pos: "locución locativa", translation_ru: "за металлическим отбойником (bionda)", note: "Самое безопасное место ожидания на автостраде" }
    ]
  },
  {
    id: "T11_S38",
    section_num: 8,
    section_title_es: "8. El parte amistoso de accidente (Declaración Amistosa de Accidente - DAA)",
    section_title_ru: "8. Европротокол при ДТП (Declaración Amistosa de Accidente - DAA): Правила заполнения",
    source_text_es: "En accidentes de tráfico donde solo se produzcan daños materiales y no haya víctimas ni heridos, los conductores implicados deben cumplimentar la Declaración Amistosa de Accidente (DAA o parte amistoso). Consta de dos hojas autocopiadas (una para cada conductor) donde se consignan los datos de los conductores, pólizas de seguro, croquis del choque y circunstancias de las maniobras. Ambos conductores deben firmarlo de mutuo acuerdo, debiendo remitirse a las respectivas compañías de seguros en el plazo máximo de siete días naturales.",
    translation_ru: "При дорожно-транспортных происшествиях, где причинен только материальный ущерб и нет пострадавших или раненых, водители должны оформить бланк европротокола (Declaración Amistosa de Accidente — DAA). Он состоит из двух самокопирующихся листов (по одному каждому водителю), где фиксируются данные водителей, номера страховых полисов, схема столкновения и отмеченные обстоятельства маневров. Оба водителя подписывают бланк по обоюдному согласию и обязаны передать его в свои страховые компании в течение максимум 7 календарных дней.",
    linguistic_breakdown: {
      syntax_pattern: "Regulación documental convencional de siniestros sin víctimas con plazo de remisión perentorio ('deben cumplimentar la DAA... firmarlo de mutuo acuerdo, debiendo remitirse a las compañías en el plazo máximo de siete días').",
      deontic_modality: "OBLIGACIÓN CONVENCIONAL DE TRAMITACIÓN EN PLAZO",
      modality_marker: "deben cumplimentar la Declaración Amistosa, debiendo remitirse en el plazo máximo de siete días",
      subject_target: "Conductores implicados en colisiones con solo daños materiales",
      scope_categories: ["Parte amistoso (DAA)", "Solo daños materiales", "Plazo de 7 días", "Firma bilateral"],
      action_predicate: "Relleno riguroso de casillas y croquis sin tachaduras",
      conditions_exceptions: "Si no hay acuerdo sobre la culpabilidad o la otra parte se niega a firmar, NO se firma el parte y se debe llamar de inmediato a la Policía Local o Guardia Civil para que levanten atestado",
      legal_consequences: "No entregar el parte en el plazo de 7 días puede originar reclamaciones por perjuicios de la propia aseguradora"
    },
    key_vocabulary: [
      { term: "Declaración Amistosa de Accidente (DAA)", pos: "nombre propio registral", translation_ru: "европротокол (бланк DAA)", note: "Официальный бланк оформления ДТП без пострадавших" },
      { term: "plazo de siete días para entregar", pos: "locución temporal", translation_ru: "срок 7 дней для сдачи в страховую", note: "Срок уведомления своей страховой компании" },
      { term: "croquis del accidente y firma", pos: "sustantivo coordinado", translation_ru: "схема ДТП и подписи сторон", note: "Подтверждают обстоятельства происшествия" }
    ]
  }
];

// QUIZ BANK (38 questions, 1:1 mapped to statements, 13 A [0], 13 B [1], 12 C [2])
const quiz = [
  // quiz_t11_s01 -> T11_S01 (Correct: 0)
  {
    id: "quiz_t11_s01",
    statement_id: "T11_S01",
    section_num: 1,
    question_es: "¿En qué porcentaje aproximado interviene el factor humano como causa determinante o desencadenante en los accidentes de tráfico?",
    question_ru: "В каком примерном проценте случаев человеческий фактор выступает определяющей или запускающей причиной дорожно-транспортных происшествий?",
    options_es: [
      "En entre el 70% y el 90% de los accidentes de tráfico.",
      "En menos del 20%, siendo la mayoría debidos a fallos mecánicos imprevistos.",
      "Exactamente en el 50%, repartiéndose a partes iguales con el mal estado del asfalto."
    ],
    options_ru: [
      "В пределах от 70% до 90% всех дорожно-транспортных происшествий.",
      "Менее чем в 20%, так как большинство аварий вызваны непредвиденными поломками машин.",
      "Ровно в 50%, разделяясь поровну с плохим состоянием асфальта."
    ],
    correct_index: 0,
    explanation_es: "El factor humano (distracciones, alcohol, velocidad, fatiga) está presente como causa principal en entre el 70% y el 90% de los siniestros viales.",
    explanation_ru: "Человеческий фактор (ошибки, алкоголь, скорость, телефон) виновен в 70–90% всех аварий на дорогах.",
    trap_warning: "Человеческий фактор — причина от 70% до 90% всех ДТП!",
    linguistic_focus: "Factor humano: causa determinante en entre el 70% y el 90% de los accidentes.",
    vocabulary_hints: [
      { word: "factor humano", ru: "человеческий фактор" },
      { word: "entre el 70% y el 90%", ru: "от 70% до 90%" }
    ]
  },

  // quiz_t11_s02 -> T11_S02 (Correct: 1)
  {
    id: "quiz_t11_s02",
    statement_id: "T11_S02",
    section_num: 1,
    question_es: "¿En qué tipo de vías interurbanas se produce el mayor porcentaje de víctimas mortales en accidentes de tráfico?",
    question_ru: "На каких загородных дорогах погибает наибольший процент людей в дорожно-транспортных происшествиях?",
    options_es: [
      "En las autopistas y autovías, debido a que se circula a mayor velocidad.",
      "En las carreteras convencionales, donde se concentran más del 75% de los fallecidos.",
      "Únicamente en las travesías urbanas al cruzar pasos de peatones."
    ],
    options_ru: [
      "На автомагистралях и автовиях из-за высоких скоростей движения.",
      "На обычных загородных трассах (carreteras convencionales), где гибнет более 75% людей.",
      "Исключительно на транзитных городских участках при проезде пешеходных переходов."
    ],
    correct_index: 1,
    explanation_es: "Las carreteras convencionales son las más mortíferas: concentran más del 75% de las muertes en carretera por colisiones frontales y salidas de vía.",
    explanation_ru: "Более 75% смертей на дорогах Испании происходит на обычных загородных трассах (carreteras convencionales) из-за лобовых ударов.",
    trap_warning: "Самые опасные дороги по числу смертей — обычные загородные трассы (75% погибших), а не автострады!",
    linguistic_focus: "Carreteras convencionales: concentran más del 75% de las víctimas mortales.",
    vocabulary_hints: [
      { word: "carreteras convencionales", ru: "обычные загородные трассы" },
      { word: "víctimas mortales (75%)", ru: "погибшие (свыше 75%)" }
    ]
  },

  // quiz_t11_s03 -> T11_S03 (Correct: 2)
  {
    id: "quiz_t11_s03",
    statement_id: "T11_S03",
    section_num: 2,
    question_es: "¿Están obligados a detenerse y prestar auxilio los usuarios que presencien un accidente de tráfico?",
    question_ru: "Обязаны ли остановиться и оказать помощь участники дорожного движения, ставшие очевидцами ДТП?",
    options_es: [
      "Solo si son profesionales sanitarios o miembros de las fuerzas de seguridad.",
      "Únicamente si son los causantes directos del impacto.",
      "Sí, están obligados a auxiliar salvo que la ayuda médica y policial ya se encuentre debidamente organizada en el lugar."
    ],
    options_ru: [
      "Только если они являются медицинскими работниками или сотрудниками полиции.",
      "Исключительно если они являются непосредственными виновниками столкновения.",
      "Да, обязаны оказать помощь, если только медицинская и полицейская помощь уже не организована на месте."
    ],
    correct_index: 2,
    explanation_es: "Todo usuario que presencie un accidente está legalmente obligado a detenerse y ayudar, salvo que los servicios de rescate ya estén actuando en el lugar.",
    explanation_ru: "Обязанность помощи всеобщая. Единственное исключение — если скорая помощь и полиция уже работают на месте аварии.",
    trap_warning: "Помогать обязаны ВСЕ свидетели, пока на месте нет скорой помощи!",
    linguistic_focus: "Obligación de auxilio: universal salvo que la ayuda esté organizada.",
    vocabulary_hints: [
      { word: "obligados a auxiliar", ru: "обязаны оказать помощь" },
      { word: "salvo que esté organizada", ru: "если только помощь не организована" }
    ]
  },

  // quiz_t11_s04 -> T11_S04 (Correct: 0)
  {
    id: "quiz_t11_s04",
    statement_id: "T11_S04",
    section_num: 2,
    question_es: "No socorrer a una víctima desamparada y en peligro grave tras provocar un accidente por imprudencia, ¿cómo está tipificado legalmente?",
    question_ru: "Неоказание помощи беспомощному пострадавшему в смертельной опасности после совершения ДТП по неосторожности, как квалифицируется законом?",
    options_es: [
      "Como un delito de omisión del deber de socorro en el Código Penal, castigado con penas de prisión de hasta cuatro años.",
      "Como una simple infracción administrativa leve sancionada con una multa de 100 euros.",
      "Como una falta reglamentaria que solo conlleva la pérdida de 4 puntos del carné."
    ],
    options_ru: [
      "Как уголовное преступление (оставление в опасности) по УК Испании с лишением свободы на срок до четырех лет.",
      "Как простое мелкое административное правонарушение со штрафом 100 евро.",
      "Как нарушение регламента, влекущее лишь снятие 4 баллов с водительского удостоверения."
    ],
    correct_index: 0,
    explanation_es: "Omitir el auxilio a una víctima en peligro grave constituye delito penal de omisión del deber de socorro (art. 195 CP), castigado con prisión de 6 meses a 4 años.",
    explanation_ru: "Оставление в опасности (omisión del deber de socorro) — это тяжкое уголовное преступление, наказываемое тюремным заключением до 4 лет!",
    trap_warning: "Побег с места ДТП без помощи — это ТЮРЬМА (delito penal), а не просто штраф!",
    linguistic_focus: "Delito de omisión del deber de socorro: penas de prisión de hasta 4 años en el Código Penal.",
    vocabulary_hints: [
      { word: "omisión del deber de socorro", ru: "оставление в опасности" },
      { word: "penas de prisión", ru: "тюремное заключение" }
    ]
  },

  // quiz_t11_s05 -> T11_S05 (Correct: 1)
  {
    id: "quiz_t11_s05",
    statement_id: "T11_S05",
    section_num: 2,
    question_es: "Si al aproximarnos a un accidente observamos que la Guardia Civil y las ambulancias ya están atendiendo a los heridos en la calzada, ¿qué debemos hacer?",
    question_ru: "Если при приближении к аварии мы видим, что Гражданская гвардия и скорая помощь уже работают на месте, что мы обязаны сделать?",
    options_es: [
      "Detener nuestro vehículo en el arcén para bajar a ofrecer ayuda médica complementaria.",
      "Continuar la marcha con precaución sin detenernos a curiosear (evitando el efecto mirón) para no provocar retenciones ni nuevos alcances.",
      "Poner las luces de emergencia y circular a menos de 10 km/h para filmar lo ocurrido."
    ],
    options_ru: [
      "Остановиться на обочине и выйти из машины, чтобы предложить дополнительную медицинскую помощь.",
      "Осторожно продолжить движение, не останавливаясь из любопытства (избегая «эффекта зеваки»), чтобы не создавать заторов и аварий.",
      "Включить аварийку и ехать со скоростью менее 10 км/ч, снимая происходящее на телефон."
    ],
    correct_index: 1,
    explanation_es: "Cuando la ayuda ya está organizada, los conductores deben seguir su marcha con precaución; pararse a mirar (efecto mirón) genera atascos y colisiones por alcance.",
    explanation_ru: "Если скорая и полиция уже на месте, останавливаться и глазеть ЗАПРЕЩЕНО. Проезжайте аккуратно мимо, чтобы не спровоцировать новую аварию.",
    trap_warning: "Когда помощь уже организована, останавливаться ЗАПРЕЩЕНО (бороться с «эффектом зеваки»)!",
    linguistic_focus: "Ayuda organizada: continuar la marcha con precaución y evitar el efecto mirón.",
    vocabulary_hints: [
      { word: "efecto mirón", ru: "«эффект зеваки» (торможение из любопытства)" },
      { word: "continuar la marcha", ru: "продолжить движение без остановки" }
    ]
  },

  // quiz_t11_s06 -> T11_S06 (Correct: 2)
  {
    id: "quiz_t11_s06",
    statement_id: "T11_S06",
    section_num: 3,
    question_es: "¿Cuál es el orden cronológico estricto e inmutable de actuación que compone el protocolo P.A.S. ante un siniestro vial?",
    question_ru: "Каков строгий и неизменный хронологический порядок действий по протоколу P.A.S. при обнаружении ДТП?",
    options_es: [
      "1º Socorrer a las víctimas -> 2º Avisar al 112 -> 3º Proteger el lugar.",
      "1º Avisar al 112 -> 2º Socorrer a los heridos -> 3º Proteger los vehículos.",
      "1º Proteger el lugar del siniestro -> 2º Avisar a los servicios de emergencias (112) -> 3º Socorrer a las víctimas."
    ],
    options_ru: [
      "1º Оказать помощь пострадавшим -> 2º Позвонить 112 -> 3º Оградить место аварии.",
      "1º Позвонить 112 -> 2º Помочь раненым -> 3º Защитить автомобили.",
      "1º Защитить и обезопасить место ДТП (Proteger) -> 2º Вызвать спасателей 112 (Avisar) -> 3º Оказать первую помощь раненым (Socorrer)."
    ],
    correct_index: 2,
    explanation_es: "El protocolo P.A.S. exige siempre el orden: 1º Proteger (para no ser atropellado), 2º Avisar al 112 (para que vengan los médicos) y 3º Socorrer.",
    explanation_ru: "Порядок PAS незыблем: сначала Proteger (защитить себя и других), затем Avisar (звонок 112) и только потом Socorrer (помощь).",
    trap_warning: "Сначала ЗАЩИТИТЬ (P), потом ВЫЗВАТЬ 112 (A), потом ПОМОЧЬ (S)! Не спасать до защиты!",
    linguistic_focus: "Protocolo P.A.S.: 1º Proteger, 2º Avisar, 3º Socorrer.",
    vocabulary_hints: [
      { word: "protocolo P.A.S.", ru: "протокол P.A.S." },
      { word: "orden cronológico inmutable", ru: "неизменный порядок действий" }
    ]
  },

  // quiz_t11_s07 -> T11_S07 (Correct: 0)
  {
    id: "quiz_t11_s07",
    statement_id: "T11_S07",
    section_num: 3,
    question_es: "Durante la fase 'P' (Proteger), al aproximarnos a los vehículos accidentados, ¿qué medidas de seguridad inmediatas debemos adoptar?",
    question_ru: "Во время фазы «P» (Proteger) при подходе к разбитым автомобилям какие меры безопасности мы обязаны принять немедленно?",
    options_es: [
      "Inmovilizar los vehículos, cortar el encendido apagando los motores y prohibir terminantemente fumar o encender fuego en las inmediaciones.",
      "Intentar remolcar los vehículos accidentados con una cuerda antes de que se enfríen.",
      "Dar marcha atrás y marcharse del lugar si se huele a combustible."
    ],
    options_ru: [
      "Зафиксировать машины ручником, выключить зажигание (заглушить двигатели) и категорически запретить курение и открытый огонь поблизости.",
      "Попытаться оттащить разбитые машины тросом, пока они не остыли.",
      "Включить задний ход и уехать с места, если пахнет бензином."
    ],
    correct_index: 0,
    explanation_es: "En la fase Proteger es vital apagar los motores quitando el contacto y prohibir fumar para evitar explosiones por derrames de combustible.",
    explanation_ru: "Заглушить моторы и запретить курение — базовые действия фазы Proteger для предотвращения взрыва пролитого бензина.",
    trap_warning: "Выключить зажигание и категорически запретить курить — основа фазы Proteger!",
    linguistic_focus: "Fase Proteger: cortar el encendido de los motores y prohibición terminante de fumar.",
    vocabulary_hints: [
      { word: "cortar el encendido", ru: "выключить зажигание" },
      { word: "prohibir terminantemente fumar", ru: "категорически запретить курить" }
    ]
  },

  // quiz_t11_s08 -> T11_S08 (Correct: 1)
  {
    id: "quiz_t11_s08",
    statement_id: "T11_S08",
    section_num: 3,
    question_es: "Al detenernos para auxiliar en una carretera interurbana, ¿en qué momento debemos ponernos el chaleco reflectante?",
    question_ru: "Остановившись для оказания помощи на загородной дороге, в какой момент мы обязаны надеть светоотражающий жилет?",
    options_es: [
      "Una vez que hayamos bajado a la calzada y hayamos abierto el maletero para buscarlo.",
      "Dentro del habitáculo del vehículo, antes de poner un pie en la calzada o en el arcén.",
      "Solo es obligatorio ponérselo si el accidente ocurre de noche o con niebla espesa."
    ],
    options_ru: [
      "После того как мы спустились на дорогу и открыли багажник, чтобы достать его.",
      "Внутри салона автомобиля, еще до того, как нога коснется проезжей части или обочины.",
      "Жилет обязательно надевать только ночью или в густом тумане."
    ],
    correct_index: 1,
    explanation_es: "El chaleco reflectante debe ponerse siempre dentro del habitáculo antes de descender del vehículo, para salir a la carretera siendo ya visible.",
    explanation_ru: "Убойная ловушка DGT: жилет надевается ВНУТРИ САЛОНА ДО выхода на дорогу! Идти за ним в багажник строго запрещено.",
    trap_warning: "Жилет надевается ВНУТРИ САЛОНА ДО выхода из машины!",
    linguistic_focus: "Chaleco reflectante: ponerse obligatoriamente dentro del habitáculo antes de descender.",
    vocabulary_hints: [
      { word: "dentro del habitáculo", ru: "внутри салона автомобиля" },
      { word: "antes de descender", ru: "до выхода наружу" }
    ]
  },

  // quiz_t11_s09 -> T11_S09 (Correct: 2)
  {
    id: "quiz_t11_s09",
    statement_id: "T11_S09",
    section_num: 3,
    question_es: "Si utilizamos los triángulos de preseñalización de peligro para señalizar un accidente en una carretera convencional de doble sentido, ¿cómo deben colocarse?",
    question_ru: "Если мы используем аварийные треугольники для обозначения ДТП на двухполосной загородной дороге с двусторонним движением, как они должны быть установлены?",
    options_es: [
      "Un solo triángulo a 10 metros del parachoques trasero del vehículo siniestrado.",
      "Dos triángulos colocados ambos en el arcén derecho por detrás del vehículo.",
      "Dos triángulos: uno por delante y otro por detrás del vehículo, a un mínimo de 50 metros y visibles al menos a 100 metros."
    ],
    options_ru: [
      "Один треугольник в 10 метрах от заднего бампера разбитого автомобиля.",
      "Два треугольника, установленные оба на правой обочине позади машины.",
      "Два треугольника: один спереди и один сзади, на расстоянии не менее 50 метров и видимые минимум за 100 метров."
    ],
    correct_index: 2,
    explanation_es: "En vías de doble sentido sin mediana se colocan dos triángulos (delante y detrás) a un mínimo de 50 metros cada uno, visibles a 100 metros.",
    explanation_ru: "На двусторонней дороге ставятся ДВА треугольника (спереди и сзади) на расстоянии от 50 метров, видимые за 100 метров.",
    trap_warning: "На двусторонней дороге — ДВА треугольника (спереди и сзади) минимум за 50 метров!",
    linguistic_focus: "Triángulos en vía de doble sentido: uno por delante y otro por detrás a un mínimo de 50 metros.",
    vocabulary_hints: [
      { word: "vía de doble sentido", ru: "дорога с двусторонним движением" },
      { word: "mínimo de 50 metros", ru: "не менее 50 метров" }
    ]
  },

  // quiz_t11_s10 -> T11_S10 (Correct: 0)
  {
    id: "quiz_t11_s10",
    statement_id: "T11_S10",
    section_num: 3,
    question_es: "Al llamar al teléfono de emergencias 112 para alertar de un accidente, ¿cuál de los siguientes datos es el más crítico e imprescindible?",
    question_ru: "При звонке в службу спасения 112 для вызова помощи на место ДТП какая информация является наиболее критичной и обязательной?",
    options_es: [
      "La localización exacta del siniestro (nombre de la carretera, punto kilométrico y sentido de la marcha).",
      "El número de matrícula y la marca comercial de todos los turismos implicados.",
      "El nombre y los apellidos de todos los conductores para comprobar su seguro."
    ],
    options_ru: [
      "Точное место аварии (номер трассы, километровый столб PK и направление движения).",
      "Государственные номера и марки всех столкнувшихся автомобилей.",
      "Имена и фамилии водителей для проверки их страховых полисов."
    ],
    correct_index: 0,
    explanation_es: "Sin la localización exacta (carretera, PK y sentido) las ambulancias no pueden llegar. Es el dato inicial más crítico que se debe facilitar.",
    explanation_ru: "Самое важное для диспетчера 112 — точные координаты: номер дороги, километровый столбик (PK) и направление движения.",
    trap_warning: "Главное при звонке 112 — ТОЧНОЕ МЕСТО (дорога, PK и направление)!",
    linguistic_focus: "Avisar al 112: la localización exacta (carretera, punto kilométrico y sentido) es prioritaria.",
    vocabulary_hints: [
      { word: "punto kilométrico (PK)", ru: "километровый столб" },
      { word: "sentido de la marcha", ru: "направление движения" }
    ]
  },

  // quiz_t11_s11 -> T11_S11 (Correct: 1)
  {
    id: "quiz_t11_s11",
    statement_id: "T11_S11",
    section_num: 3,
    question_es: "En un accidente con múltiples heridos, encontramos a una persona que grita desesperadamente de dolor por un brazo roto y a otra que yace inmóvil y en silencio. ¿A quién debemos atender primero?",
    question_ru: "В ДТП с несколькими пострадавшими один человек отчаянно кричит от боли из-за сломанной руки, а другой лежит неподвижно и молчит. Кому мы обязаны оказать помощь в первую очередь?",
    options_es: [
      "A la persona que grita, porque sus gritos demuestran que tiene mayor sufrimiento y gravedad inmediata.",
      "A la persona que yace inmóvil y en silencio, porque puede estar inconsciente o en parada cardiorrespiratoria, mientras que el que grita respira y está consciente.",
      "A ninguna de las dos hasta que llegue el juez de guardia."
    ],
    options_ru: [
      "Человеку, который кричит, поскольку крик свидетельствует о сильнейших страданиях и непосредственной опасности.",
      "Человеку, который лежит неподвижно и молчит, так как он может быть без сознания или в состоянии клинической смерти, тогда как кричащий дышит и находится в сознании.",
      "Никому из них до прибытия дежурного судьи."
    ],
    correct_index: 1,
    explanation_es: "La regla de oro del triaje: el que grita está consciente y tiene la vía aérea abierta; el que calla e inmóvil puede estar muriendo asfixiado o en paro cardíaco.",
    explanation_ru: "Тот, кто кричит — дышит и в сознании. Тот, кто молчит — может умирать от остановки сердца или удушья. Спасают сначала «тихого»!",
    trap_warning: "Сначала спасают тех, кто МОЛЧИТ и не двигается, а НЕ тех, кто громко кричит!",
    linguistic_focus: "Triaje: atender primero a las víctimas inconscientes o silenciosas antes que a los que gritan.",
    vocabulary_hints: [
      { word: "yace inmóvil y en silencio", ru: "лежит неподвижно и в тишине" },
      { word: "el que grita respira", ru: "тот, кто кричит — дышит" }
    ]
  },

  // quiz_t11_s12 -> T11_S12 (Correct: 2)
  {
    id: "quiz_t11_s12",
    statement_id: "T11_S12",
    section_num: 4,
    question_es: "Como norma general, ¿está permitido sacar o mover a un herido del interior del habitáculo de un turismo accidentado?",
    question_ru: "По общему правилу, разрешено ли извлекать или перемещать раненого из салона разбитого легкового автомобиля?",
    options_es: [
      "Sí, siempre se debe sacar a los heridos inmediatamente y tumbarlos en el arcén.",
      "Solo si el herido es menor de edad y viaja sin acompañante.",
      "No, está prohibido moverlo salvo que exista un peligro inminente y grave para su vida (como riesgo real de incendio o explosión)."
    ],
    options_ru: [
      "Да, раненых всегда следует немедленно вытаскивать из машины и укладывать на обочину.",
      "Только если пострадавший является несовершеннолетним без сопровождения.",
      "Нет, перемещать раненого запрещено, кроме случаев непосредственной смертельной угрозы (реальный риск пожара или взрыва авто)."
    ],
    correct_index: 2,
    explanation_es: "Nunca se debe mover a un herido para no agravar posibles lesiones vertebrales, salvo riesgo inminente de muerte (fuego, explosión o parada que exija RCP).",
    explanation_ru: "Раненых НЕЛЬЗЯ трогать и вытаскивать из машины из-за риска перелома позвоночника, кроме ситуации пожара или взрыва!",
    trap_warning: "НЕ извлекайте раненого из машины, если нет угрозы пожара или взрыва!",
    linguistic_focus: "Prohibición de mover al herido: salvo peligro inminente como incendio o explosión.",
    vocabulary_hints: [
      { word: "prohibido mover al herido", ru: "запрещено перемещать раненого" },
      { word: "riesgo real de incendio o explosión", ru: "реальный риск пожара или взрыва" }
    ]
  },

  // quiz_t11_s13 -> T11_S13 (Correct: 0)
  {
    id: "quiz_t11_s13",
    statement_id: "T11_S13",
    section_num: 4,
    question_es: "Al socorrer a un motorista accidentado que yace en la calzada, ¿debemos quitarle el casco de protección?",
    question_ru: "Оказывая помощь упавшему мотоциклисту на проезжей части, обязаны ли мы снять с него защитный шлем?",
    options_es: [
      "No, jamás se debe quitar el casco a un motorista salvo que sea personal sanitario especializado.",
      "Sí, es obligatorio quitárselo de inmediato para que pueda respirar aire fresco.",
      "Solo si el motorista lleva un casco integral de color oscuro."
    ],
    options_ru: [
      "Нет, категорически запрещено снимать шлем с мотоциклиста, если вы не являетесь специализированным медработником.",
      "Да, шлем обязательно снимается немедленно, чтобы пострадавший мог свободно дышать свежим воздухом.",
      "Только если на мотоциклисте надет закрытый шлем-интеграл темного цвета."
    ],
    correct_index: 0,
    explanation_es: "Jamás se debe quitar el casco a un motorista: cualquier tirón o giro puede fracturar las vértebras cervicales y seccionar la médula espinal.",
    explanation_ru: "НИКОГДА не снимайте шлем с мотоциклиста! Это смертельно опасно и приводит к разрыву спинного мозга.",
    trap_warning: "Шлем с мотоциклиста НИКОГДА НЕ СНИМАЮТ (только медики)!",
    linguistic_focus: "Motoristas accidentados: jamás quitar el casco de protección.",
    vocabulary_hints: [
      { word: "jamás quitar el casco", ru: "никогда не снимать шлем" },
      { word: "sección medular", ru: "разрыв спинного мозга" }
    ]
  },

  // quiz_t11_s14 -> T11_S14 (Correct: 1)
  {
    id: "quiz_t11_s14",
    statement_id: "T11_S14",
    section_num: 4,
    question_es: "Un herido grave en un accidente nos pide agua con insistencia porque tiene mucha sed. ¿Qué debemos hacer?",
    question_ru: "Тяжелораненый в аварии настойчиво просит дать ему воды, так как испытывает сильную жажду. Что мы должны сделать?",
    options_es: [
      "Darle abundante agua fría para evitar la deshidratación inmediata.",
      "No darle de beber bajo ningún concepto; como máximo, humedecerle ligeramente los labios con una gasa mojada.",
      "Darle un café caliente o una bebida alcohólica para reanimarlo."
    ],
    options_ru: [
      "Дать ему обильное питье холодной воды для предотвращения обезвоживания.",
      "Ни в коем случае не давать пить; максимум — слегка смочить губы влажной марлевой салфеткой.",
      "Дать ему горячий кофе или рюмку алкоголя для приведения в чувство."
    ],
    correct_index: 1,
    explanation_es: "Está prohibido dar agua a los heridos: puede provocar asfixia por vómito y anula la anestesia si tienen que operarlo de urgencia. Solo se humedecen los labios.",
    explanation_ru: "Поить раненого водой ЗАПРЕЩЕНО: он может захлебнуться рвотой, и ему нельзя будет дать наркоз на операции. Можно только смочить губы.",
    trap_warning: "НЕ поите раненого водой! Можно только слегка смочить губы салфеткой.",
    linguistic_focus: "Prohibición de dar líquidos: jamás dar agua a un herido, solo humedecer los labios.",
    vocabulary_hints: [
      { word: "no darle de beber", ru: "не давать пить" },
      { word: "humedecer los labios con una gasa", ru: "смочить губы марлей" }
    ]
  },

  // quiz_t11_s15 -> T11_S15 (Correct: 2)
  {
    id: "quiz_t11_s15",
    statement_id: "T11_S15",
    section_num: 4,
    question_es: "Si una víctima presenta un trozo de cristal o un hierro profundamente clavado en el muslo, ¿debemos retirarlo?",
    question_ru: "Если у пострадавшего в бедро глубоко воткнулся кусок стекла или арматуры, должны ли мы вытащить его?",
    options_es: [
      "Sí, extrayéndolo con un movimiento rápido y limpio para desinfectar la herida.",
      "Solo si el objeto mide menos de cinco centímetros de longitud.",
      "No, jamás se deben extraer objetos clavados porque taponan la hemorragia; se debe inmovilizar el objeto sin moverlo."
    ],
    options_ru: [
      "Да, быстро и резко вытащив его, чтобы продезинфицировать рану.",
      "Только если предмет имеет длину менее пяти сантиметров.",
      "Нет, категорически запрещено вытаскивать воткнутые предметы, так как они сдерживают кровотечение; предмет фиксируют, не двигая."
    ],
    correct_index: 2,
    explanation_es: "Nunca se retiran objetos clavados: hacen de tapón en vasos sanguíneos rotos. Si se quitan, el herido puede desangrarse en segundos.",
    explanation_ru: "Воткнутые предметы НЕЛЬЗЯ вытаскивать! Они затыкают пробитые сосуды. Выдергивание приведет к мгновенной смерти от потери крови.",
    trap_warning: "НИКОГДА не вытаскивайте воткнутые предметы (осколки, железо) из тела!",
    linguistic_focus: "Objetos clavados: jamás extraerlos, inmovilizarlos para evitar hemorragias mortales.",
    vocabulary_hints: [
      { word: "jamás extraer objetos clavados", ru: "никогда не извлекать воткнутые предметы" },
      { word: "efecto tapón", ru: "эффект пробки против кровотечения" }
    ]
  },

  // quiz_t11_s16 -> T11_S16 (Correct: 0)
  {
    id: "quiz_t11_s16",
    statement_id: "T11_S16",
    section_num: 4,
    question_es: "¿Es correcto meter a un herido grave de tráfico en los asientos traseros de nuestro turismo para llevarlo rápidamente al hospital?",
    question_ru: "Правильно ли усадить тяжелораненого в ДТП человека на заднее сиденье своей машины, чтобы срочно отвезти его в больницу?",
    options_es: [
      "No, los heridos graves no deben trasladarse nunca en vehículos particulares; se debe esperar a la ambulancia medicalizada.",
      "Sí, siempre es mejor trasladarlo nosotros antes que perder tiempo esperando a los servicios de rescate.",
      "Solo si el hospital más cercano se encuentra a menos de diez kilómetros."
    ],
    options_ru: [
      "Нет, тяжелораненых категорически нельзя перевозить на частных автомобилях; следует ждать реанимобиль скорой помощи.",
      "Да, всегда лучше отвезти самому, чем терять время в ожидании спасательных служб.",
      "Только если ближайшая больница находится на расстоянии менее десяти километров."
    ],
    correct_index: 0,
    explanation_es: "En vehículos particulares no se puede inmovilizar la columna ni dar soporte vital: doblar a un herido en un coche particular puede dejarlo tetrapléjico o matarlo en ruta.",
    explanation_ru: "Перевозить тяжелораненого в своей легковушке ЗАПРЕЩЕНО. Любая кочка на дороге сломает ему шею. Ждите реанимобиль скорой помощи!",
    trap_warning: "НЕ везите раненого на своей машине! Ждите специализированную скорую помощь.",
    linguistic_focus: "Traslado de heridos: no realizarlo en vehículos particulares, esperar ambulancia medicalizada.",
    vocabulary_hints: [
      { word: "no trasladar en vehículos particulares", ru: "не перевозить на личных авто" },
      { word: "ambulancia medicalizada", ru: "реанимационная скорая помощь" }
    ]
  },

  // quiz_t11_s17 -> T11_S17 (Correct: 1)
  {
    id: "quiz_t11_s17",
    statement_id: "T11_S17",
    section_num: 5,
    question_es: "¿Cuál es el orden riguroso de exploración de las constantes vitales en un herido?",
    question_ru: "Каков строгий порядок проверки жизненно важных функций у пострадавшего?",
    options_es: [
      "1º Pulso -> 2º Respiración -> 3º Consciencia.",
      "1º Consciencia -> 2º Respiración -> 3º Pulso o signos de circulación.",
      "1º Fracturas óseas -> 2º Consciencia -> 3º Dilatación pupilar."
    ],
    options_ru: [
      "1º Пульс -> 2º Дыхание -> 3º Сознание.",
      "1º Сознание -> 2º Дыхание -> 3º Пульс или признаки кровообращения.",
      "1º Переломы костей -> 2º Сознание -> 3º Расширение зрачков."
    ],
    correct_index: 1,
    explanation_es: "El orden vital de evaluación es siempre: primero consciencia (¿responde?), segundo respiración (¿respira?) y tercero circulación/pulso.",
    explanation_ru: "Порядок проверки жизненных функций: 1) Сознание (реагирует ли?), 2) Дыхание (дышит ли?), 3) Пульс (есть ли кровообращение?).",
    trap_warning: "Порядок оценки: 1º Сознание -> 2º Дыхание -> 3º Пульс!",
    linguistic_focus: "Constantes vitales: secuencia 1º consciencia, 2º respiración, 3º circulación.",
    vocabulary_hints: [
      { word: "consciencia", ru: "сознание" },
      { word: "respiración y pulso", ru: "дыхание и пульс" }
    ]
  },

  // quiz_t11_s18 -> T11_S18 (Correct: 2)
  {
    id: "quiz_t11_s18",
    statement_id: "T11_S18",
    section_num: 5,
    question_es: "¿Cómo se realiza la maniobra 'frente-mentón' para abrir la vía aérea de un herido inconsciente?",
    question_ru: "Как выполняется прием «лоб-подбородок» (frente-mentón) для открытия дыхательных путей у человека без сознания?",
    options_es: [
      "Girando la cabeza del herido 90 grados hacia el hombro izquierdo.",
      "Introduciendo los dedos profundamente en la garganta para extraer la lengua.",
      "Colocando una mano sobre la frente empujando hacia atrás y las yemas de la otra mano bajo la barbilla elevando el mentón."
    ],
    options_ru: [
      "Поворотом головы раненого на 90 градусов к левому плечу.",
      "Введением пальцев глубоко в глотку, чтобы вытащить язык наружу.",
      "Наложением одной руки на лоб с легким отклонением назад и пальцев другой руки под подбородок с подъемом подбородка вверх."
    ],
    correct_index: 2,
    explanation_es: "La maniobra frente-mentón hiperextiende con suavidad el cuello mediante una mano en la frente y dedos elevando la barbilla, evitando que la lengua tape la garganta.",
    explanation_ru: "Прием «лоб-подбородок»: одна рука на лоб назад, пальцы другой под подбородок вверх. Язык поднимается и освобождает дыхание.",
    trap_warning: "Никаких пальцев в рот! Дыхательные пути открываются приемом «лоб-подбородок»!",
    linguistic_focus: "Maniobra frente-mentón: mano en la frente y dedos elevando el mentón para despejar la vía aérea.",
    vocabulary_hints: [
      { word: "maniobra frente-mentón", ru: "прием «лоб-подбородок»" },
      { word: "elevar el mentón", ru: "приподнять подбородок" }
    ]
  },

  // quiz_t11_s19 -> T11_S19 (Correct: 0)
  {
    id: "quiz_t11_s19",
    statement_id: "T11_S19",
    section_num: 5,
    question_es: "¿Cuánto tiempo como máximo debemos dedicar a comprobar si un herido inconsciente respira mediante la técnica de 'Ver, Oír y Sentir'?",
    question_ru: "Сколько времени максимум мы должны потратить на проверку дыхания человека без сознания по правилу «Слышу, Вижу, Ощущаю»?",
    options_es: [
      "Un máximo de 10 segundos.",
      "Al menos dos minutos completos para estar totalmente seguros.",
      "30 segundos alternando entre la boca y el pulso carotídeo."
    ],
    options_ru: [
      "Максимум 10 секунд.",
      "Не менее двух полных минут для абсолютной уверенности.",
      "30 секунд, чередуя проверку рта и сонной артерии."
    ],
    correct_index: 0,
    explanation_es: "La respiración se comprueba durante un máximo de 10 segundos. No se debe demorar más el inicio de la reanimación.",
    explanation_ru: "На проверку дыхания отводится МАКСИМУМ 10 секунд. Дольше ждать нельзя: мозг умирает без кислорода.",
    trap_warning: "Проверка дыхания длится МАКСИМУМ 10 СЕКУНД (не минуты)!",
    linguistic_focus: "Comprobación de respiración: máximo de 10 segundos con Ver, Oír y Sentir.",
    vocabulary_hints: [
      { word: "máximo de 10 segundos", ru: "максимум 10 секунд" },
      { word: "Ver, Oír y Sentir", ru: "Слышу, Вижу, Ощущаю" }
    ]
  },

  // quiz_t11_s20 -> T11_S20 (Correct: 1)
  {
    id: "quiz_t11_s20",
    statement_id: "T11_S20",
    section_num: 5,
    question_es: "¿A qué heridos se debe colocar obligatoriamente en la Posición Lateral de Seguridad (PLS)?",
    question_ru: "Каких пострадавших необходимо обязательно переводить в устойчивое боковое положение (PLS)?",
    options_es: [
      "A los heridos que están conscientes y tienen fracturas abiertas en las piernas.",
      "A los heridos que están inconscientes pero RESPIRAN con normalidad.",
      "A los heridos que no respiran para preparar las compresiones de RCP."
    ],
    options_ru: [
      "Раненых, которые находятся в сознании и имеют открытые переломы ног.",
      "Пострадавших, которые находятся без сознания, но ДЫШАТ нормально.",
      "Пострадавших, которые не дышат, для подготовки к массажу сердца."
    ],
    correct_index: 1,
    explanation_es: "La PLS (posición lateral de seguridad) se aplica exclusivamente a personas inconscientes que SÍ respiran, para evitar que se asfixien con vómitos o con la lengua.",
    explanation_ru: "Боковое положение (PLS) применяется ТОЛЬКО если человек без сознания, но ДЫШИТ! Если не дышит — кладут на спину для реанимации.",
    trap_warning: "Положение на боку (PLS) — ТОЛЬКО если пострадавший БЕЗ СОЗНАНИЯ, но ДЫШИТ!",
    linguistic_focus: "Posición Lateral de Seguridad (PLS): para heridos inconscientes que respiran con normalidad.",
    vocabulary_hints: [
      { word: "inconsciente pero respira", ru: "без сознания, но дышит" },
      { word: "Posición Lateral de Seguridad (PLS)", ru: "устойчивое боковое положение" }
    ]
  },

  // quiz_t11_s21 -> T11_S21 (Correct: 2)
  {
    id: "quiz_t11_s21",
    statement_id: "T11_S21",
    section_num: 6,
    question_es: "¿Cuál es la pauta reglamentaria de compresiones e insuflaciones en la Reanimación Cardiopulmonar (RCP) para adultos?",
    question_ru: "Какова нормативная схема соотношения нажатий на грудину и вдохов при сердечно-легочной реанимации (СЛР) у взрослых?",
    options_es: [
      "15 compresiones y 2 insuflaciones a un ritmo de 60 por minuto.",
      "5 compresiones y 1 insuflación de forma rápida.",
      "30 compresiones torácicas seguidas de 2 insuflaciones a un ritmo de 100 a 120 compresiones por minuto."
    ],
    options_ru: [
      "15 компрессий и 2 вдоха в темпе 60 нажатий в минуту.",
      "5 компрессий и 1 вдох в быстром темпе.",
      "30 компрессий грудной клетки с последующими 2 вдохами в темпе от 100 до 120 нажатий в минуту."
    ],
    correct_index: 2,
    explanation_es: "El estándar universal de RCP básica para adultos es 30 compresiones seguidas de 2 insuflaciones (30:2) a un ritmo de 100-120 por minuto.",
    explanation_ru: "Универсальный стандарт реанимации взрослых: 30 нажатий на грудину и 2 вдоха (30:2) со скоростью 100–120 нажатий в минуту.",
    trap_warning: "Схема СЛР: 30 нажатий : 2 вдоха со скоростью 100-120 в минуту!",
    linguistic_focus: "Pauta universal de RCP: 30 compresiones torácicas y 2 insuflaciones (30:2).",
    vocabulary_hints: [
      { word: "30 compresiones y 2 insuflaciones", ru: "30 нажатий и 2 вдоха" },
      { word: "100 a 120 compresiones por minuto", ru: "100-120 нажатий в минуту" }
    ]
  },

  // quiz_t11_s22 -> T11_S22 (Correct: 0)
  {
    id: "quiz_t11_s22",
    statement_id: "T11_S22",
    section_num: 6,
    question_es: "Durante el masaje cardíaco de una RCP en un adulto, ¿cuánto debe descender el esternón en cada compresión?",
    question_ru: "Во время непрямого массажа сердца взрослого человека на какую глубину должна продавливаться грудина при каждом нажатии?",
    options_es: [
      "Entre 5 y 6 centímetros en adultos.",
      "Al menos 10 centímetros para alcanzar el ventrículo izquierdo.",
      "Apenas 2 centímetros para no romper ninguna costilla."
    ],
    options_ru: [
      "От 5 до 6 сантиметров у взрослых.",
      "Не менее 10 сантиметров, чтобы достать до левого желудочка.",
      "Всего 2 сантиметра, чтобы не сломать ребра."
    ],
    correct_index: 0,
    explanation_es: "La profundidad correcta de compresión en un adulto es de entre 5 y 6 cm, permitiendo que el pecho vuelva a su posición original tras cada compresión.",
    explanation_ru: "Глубина продавливания грудной клетки взрослого человека при массаже сердца составляет строго от 5 до 6 см.",
    trap_warning: "Глубина продавливания груди при массаже сердца — от 5 до 6 см!",
    linguistic_focus: "Compresiones torácicas: profundidad reglamentaria de entre 5 y 6 cm en adultos.",
    vocabulary_hints: [
      { word: "descender entre 5 y 6 cm", ru: "продавливать на 5-6 см" },
      { word: "esternón", ru: "грудина" }
    ]
  },

  // quiz_t11_s23 -> T11_S23 (Correct: 1)
  {
    id: "quiz_t11_s23",
    statement_id: "T11_S23",
    section_num: 6,
    question_es: "Si un auxiliador que debe socorrer a una víctima en parada cardiorrespiratoria no se siente capaz o no desea realizar el boca a boca por presencia de sangre, ¿qué debe hacer?",
    question_ru: "Если спасатель на месте аварии не умеет или не хочет делать искусственное дыхание «рот в рот» из-за крови на лице, что он обязан предпринять?",
    options_es: [
      "Abandonar la reanimación por completo y esperar pasivamente a la ambulancia.",
      "Realizar únicamente compresiones torácicas continuas e ininterrumpidas a un ritmo de 100 a 120 por minuto.",
      "Dar palmaditas en la cara del herido e intentar sentarlo en el suelo."
    ],
    options_ru: [
      "Полностью отказаться от реанимации и пассивно ждать приезда скорой помощи.",
      "Проводить исключительно непрерывный массаж сердца (компрессии груди) со скоростью 100–120 нажатий в минуту.",
      "Похлопывать пострадавшего по щекам и попытаться посадить его на землю."
    ],
    correct_index: 1,
    explanation_es: "Si no se puede o no se quiere hacer ventilación boca a boca, se debe realizar RCP solo con compresiones torácicas continuas (100-120 cpm).",
    explanation_ru: "Если дыхание «рот в рот» невозможно или неприятно — делайте ТОЛЬКО компрессии груди (массаж сердца) непрерывно со скоростью 100-120 в минуту!",
    trap_warning: "Если не можете делать «рот в рот» — делайте НЕПРЕРЫВНЫЙ МАССАЖ СЕРДЦА без пауз!",
    linguistic_focus: "RCP solo con las manos: compresiones torácicas continuas a 100-120 por minuto.",
    vocabulary_hints: [
      { word: "compresiones torácicas continuas", ru: "непрерывный массаж сердца" },
      { word: "ritmo de 100 a 120 por minuto", ru: "темп 100-120 нажатий в минуту" }
    ]
  },

  // quiz_t11_s24 -> T11_S24 (Correct: 2)
  {
    id: "quiz_t11_s24",
    statement_id: "T11_S24",
    section_num: 6,
    question_es: "Al utilizar un Desfibrilador Externo Semiautomático (DESA) con un herido en parada cardíaca, ¿qué precaución de seguridad capital debemos observar?",
    question_ru: "При использовании автоматического дефибриллятора (DESA) у человека с остановкой сердца какую главнейшую меру безопасности необходимо соблюдать?",
    options_es: [
      "Sujetar firmemente la cabeza del paciente para que no se mueva durante la descarga.",
      "Echar un cubo de agua sobre el pecho para que la corriente fluya con menor resistencia.",
      "Asegurarse de que NADIE toque al herido mientras el DESA analiza el ritmo y durante la administración de la descarga eléctrica."
    ],
    options_ru: [
      "Крепко держать голову пострадавшего руками, чтобы она не дернулась при ударе током.",
      "Вылить ведро воды на грудь, чтобы электрический ток встречал меньшее сопротивление.",
      "Убедиться, что НИКТО не прикасается к раненому во время анализа ритма аппаратом и в момент нанесения электрического разряда."
    ],
    correct_index: 2,
    explanation_es: "Es fundamental gritar '¡Nadie toque!' y verificar que nadie roza al paciente durante el análisis y la descarga del DESA para evitar descargas accidentales al rescatador.",
    explanation_ru: "Никто не должен прикасаться к телу во время анализа ритма и разряда дефибриллятора, иначе спасателя самого ударит током!",
    trap_warning: "Во время разряда дефибриллятора НИКТО НЕ ДОЛЖЕН КАСАТЬСЯ пострадавшего!",
    linguistic_focus: "Desfibrilador DESA: nadie debe tocar al herido durante el análisis ni la descarga.",
    vocabulary_hints: [
      { word: "nadie toque al herido", ru: "никто не прикасается к пострадавшему" },
      { word: "administración de la descarga", ru: "подача электрического разряда" }
    ]
  },

  // quiz_t11_s25 -> T11_S25 (Correct: 0)
  {
    id: "quiz_t11_s25",
    statement_id: "T11_S25",
    section_num: 7,
    question_es: "Al atender una herida que sangra abundantemente en el brazo, la gasa colocada se empapa por completo de sangre a los dos minutos. ¿Qué debemos hacer?",
    question_ru: "При обработке сильно кровоточащей раны на руке марлевая салфетка полностью пропиталась кровью через две минуты. Что мы обязаны сделать?",
    options_es: [
      "Colocar nuevas gasas limpias sobre la primera sin retirarla en ningún caso, manteniendo la presión directa continua.",
      "Quitar la gasa empapada inmediatamente para limpiar la herida con alcohol y poner una nueva.",
      "Dejar de presionar para permitir que la sangre coagule al contacto con el aire."
    ],
    options_ru: [
      "Накладывать новые чистые салфетки поверх первой, ни в коем случае не снимая ее, сохраняя непрерывное прямое давление.",
      "Немедленно снять пропитанную салфетку, промыть рану спиртом и наложить свежую.",
      "Перестать давить, чтобы кровь свободно свернулась от контакта с воздухом."
    ],
    correct_index: 0,
    explanation_es: "Nunca se retira la primera gasa empapada porque se destruiría el coágulo en formación; se añaden apósitos limpios encima y se sigue apretando.",
    explanation_ru: "Первую марлю снимать ЗАПРЕЩЕНО: вы сорвете образующийся тромб. Кладите новые салфетки прямо поверх пропитанных!",
    trap_warning: "НЕ убирайте пропитанную кровью марлю! Новые салфетки кладут ПОВЕРХ старых.",
    linguistic_focus: "Hemorragias: colocar nuevos apósitos sobre el primero sin retirarlo jamás.",
    vocabulary_hints: [
      { word: "gasa empapada", ru: "пропитанная кровью марля" },
      { word: "sin retirarla en ningún caso", ru: "ни в коем случае не снимая ее" }
    ]
  },

  // quiz_t11_s26 -> T11_S26 (Correct: 1)
  {
    id: "quiz_t11_s26",
    statement_id: "T11_S26",
    section_num: 7,
    question_es: "El torniquete para cortar una hemorragia es una maniobra que:",
    question_ru: "Наложение жгута для остановки кровотечения — это манипуляция, которая:",
    options_es: [
      "Debe aplicarse de forma preventiva en cualquier herida profunda de brazos o piernas.",
      "Es una medida extrema de último recurso, reservada a amputaciones traumáticas o cuando fracasa la presión directa y peligra la vida.",
      "Debe aflojarse cada cinco minutos para oxigenar el miembro y volverse a apretar."
    ],
    options_ru: [
      "Должна применяться профилактически при любой глубокой ране рук или ног.",
      "Является крайней мерой последнего шанса, применяемой при травматических ампутациях или когда прижатие не помогло и жизни угрожает смерть.",
      "Должна ослабляться каждые пять минут для притока кислорода и снова затягиваться."
    ],
    correct_index: 1,
    explanation_es: "El torniquete solo se usa como último recurso (amputación o riesgo de muerte por hemorragia incontrolable); una vez puesto se anota la hora y no se afloja.",
    explanation_ru: "Жгут — это мера ПОСЛЕДНЕГО РЕСУРСА (ампутация конечности). Его нельзя накладывать при обычных порезах, а после наложения запрещено ослаблять!",
    trap_warning: "Жгут — это ПОСЛЕДНИЙ РЕСУРС (ампутация), а не первая помощь! И его НЕ ослабляют.",
    linguistic_focus: "Torniquete: medida extrema de último recurso en amputaciones o riesgo vital.",
    vocabulary_hints: [
      { word: "medida de último recurso", ru: "мера последнего шанса" },
      { word: "amputaciones traumáticas", ru: "травматические ампутации конечностей" }
    ]
  },

  // quiz_t11_s27 -> T11_S27 (Correct: 2)
  {
    id: "quiz_t11_s27",
    statement_id: "T11_S27",
    section_num: 7,
    question_es: "Si un herido inconsciente tras un fuerte golpe en la cabeza sangra por el oído (otorragia), ¿qué debemos hacer?",
    question_ru: "Если пострадавший без сознания после сильного удара головой истекает кровью из уха (оторрагия), что мы обязаны сделать?",
    options_es: [
      "Taponar el oído con gasas o algodón bien apretado para frenar la hemorragia.",
      "Echarle gotas de agua oxigenada para desinfectar el canal auditivo.",
      "No taponar jamás el oído y colocar al herido en posición lateral de seguridad sobre el oído que sangra para facilitar la salida de la sangre."
    ],
    options_ru: [
      "Плотно заткнуть ухо марлей или ватой, чтобы остановить кровотечение.",
      "Закапать в ухо перекись водорода для дезинфекции слухового прохода.",
      "Ни в коем случае не затыкать ухо и уложить раненого в боковое положение на сторону кровоточащего уха, чтобы кровь свободно вытекала."
    ],
    correct_index: 2,
    explanation_es: "La sangre por el oído suele indicar fractura de la base del cráneo: taponarlo aumentaría la presión dentro del cerebro. Se le tumba sobre ese lado sin taponar.",
    explanation_ru: "Кровь из уха — симптом перелома основания черепа. Затыкать ухо СТРОЖАЙШЕ ЗАПРЕЩЕНО: кровь должна вытекать, иначе разорвет мозг от давления.",
    trap_warning: "Кровь из уха НЕЛЬЗЯ ЗАТЫКАТЬ! Положить раненого на бок на больное ухо.",
    linguistic_focus: "Otorragia: jamás taponar el oído, colocar en PLS sobre el lado que sangra.",
    vocabulary_hints: [
      { word: "sangrado por el oído (otorragia)", ru: "кровь из уха" },
      { word: "jamás taponar", ru: "категорически не затыкать" }
    ]
  },

  // quiz_t11_s28 -> T11_S28 (Correct: 0)
  {
    id: "quiz_t11_s28",
    statement_id: "T11_S28",
    section_num: 7,
    question_es: "Para combatir el estado de shock en un herido que presenta palidez extrema, pulso rápido y débil y piel fría y sudorosa, ¿qué postura es la adecuada?",
    question_ru: "Для борьбы с шоковым состоянием у пострадавшего с резкой бледностью, слабым частым пульсом и холодной липкой кожей какая поза является правильной?",
    options_es: [
      "La posición antishock (Trendelenburg): tumbado boca arriba con las piernas elevadas unos 30-45 centímetros.",
      "Sentado erguido con la cabeza inclinada hacia las rodillas.",
      "De pie apoyado contra el vehículo para activar la circulación sanguínea."
    ],
    options_ru: [
      "Противошоковое положение (Тренделенбурга): лежа на спине с приподнятыми на 30–45 сантиметров ногами.",
      "Сидя прямо с наклоном головы к коленям.",
      "Стоя с опорой на автомобиль для активации кровообращения."
    ],
    correct_index: 0,
    explanation_es: "La posición antishock consiste en colocar al paciente tumbado boca arriba con las piernas elevadas para que la sangre fluya hacia el cerebro y el corazón.",
    explanation_ru: "При шоке пострадавшего кладут на спину и поднимают ноги на 30–45 см (положение Trendelenburg), чтобы кровь прилила к мозгу и сердцу.",
    trap_warning: "Положение при шоке — лежа на спине с ПРИПОДНЯТЫМИ НОГАМИ (antishock)!",
    linguistic_focus: "Posición antishock: tumbado boca arriba con piernas elevadas 30-45 cm.",
    vocabulary_hints: [
      { word: "posición antishock", ru: "противошоковое положение" },
      { word: "piernas elevadas", ru: "приподнятые ноги" }
    ]
  },

  // quiz_t11_s29 -> T11_S29 (Correct: 1)
  {
    id: "quiz_t11_s29",
    statement_id: "T11_S29",
    section_num: 8,
    question_es: "Ante un herido con sospecha de lesión en la columna vertebral, ¿cuál es la regla de oro que se debe respetar?",
    question_ru: "При подозрении на травму позвоночника у пострадавшего каково золотое правило, которого необходимо придерживаться?",
    options_es: [
      "Sentarlo inmediatamente con una almohada gruesa detrás del cuello.",
      "Mantener en todo momento alineado e inmóvil el eje cabeza-cuello-tronco como si fuera un bloque rígido.",
      "Flexionar sus piernas sobre el pecho para comprobar los reflejos medulares."
    ],
    options_ru: [
      "Немедленно посадить его, подложив толстую подушку под шею.",
      "Постоянно сохранять неподвижной и прямой ось «голова - шея - туловище» как единый жесткий блок.",
      "Согнуть его ноги к груди для проверки спинномозговых рефлексов."
    ],
    correct_index: 1,
    explanation_es: "La sospecha de fractura vertebral exige mantener el eje cabeza-cuello-tronco completamente recto e inmóvil sin doblar el cuello.",
    explanation_ru: "При травме позвоночника голова, шея и туловище должны составлять абсолютно прямую единую линию без изгибов и поворотов!",
    trap_warning: "Травма позвоночника: голова, шея и туловище должны составлять ЕДИНУЮ ПРЯМУЮ ЛИНИЮ!",
    linguistic_focus: "Lesión de columna: mantener alineado e inmóvil el eje cabeza-cuello-tronco.",
    vocabulary_hints: [
      { word: "eje cabeza-cuello-tronco", ru: "ось «голова - шея - туловище»" },
      { word: "bloque rígido alineado", ru: "жесткий выровненный блок" }
    ]
  },

  // quiz_t11_s30 -> T11_S30 (Correct: 2)
  {
    id: "quiz_t11_s30",
    statement_id: "T11_S30",
    section_num: 8,
    question_es: "¿En qué circunstancia excepcional está justificado utilizar la maniobra de Rautek para extraer rápidamente a un herido del interior de un coche?",
    question_ru: "В каком исключительном случае оправдано применение приема Раутека (maniobra de Rautek) для экстренного извлечения раненого из машины?",
    options_es: [
      "Siempre que el herido tenga frío y queramos trasladarlo a nuestro propio vehículo.",
      "Únicamente para acomodarlo mejor antes de que llegue la policía de tráfico.",
      "Exclusivamente ante peligro vital inminente para la víctima, como riesgo real de incendio del vehículo o parada cardiorrespiratoria en el asiento."
    ],
    options_ru: [
      "Всегда, когда раненому холодно и мы хотим пересадить его в свою теплую машину.",
      "Исключительно для того, чтобы удобнее уложить его до прибытия полиции.",
      "Исключительно при непосредственной смертельной угрозе, такой как реальный риск пожара автомобиля или остановка сердца/дыхания прямо на сиденье."
    ],
    correct_index: 2,
    explanation_es: "La maniobra de Rautek solo se usa ante peligro inminente de muerte (coche ardiendo o paro cardíaco); de lo contrario se espera a los bomberos.",
    explanation_ru: "Прием Раутека применяется ТОЛЬКО при угрозе гибели (пожар машины или клиническая смерть в кресле). Без огня раненого из машины НЕ вытаскивают!",
    trap_warning: "Прием Раутека — ТОЛЬКО при риске пожара/взрыва или остановке сердца в машине!",
    linguistic_focus: "Maniobra de Rautek: justificada exclusivamente ante peligro vital inminente como incendio o parada.",
    vocabulary_hints: [
      { word: "maniobra de Rautek", ru: "прием Раутека (экстренное извлечение)" },
      { word: "peligro vital inminente", ru: "непосредственная смертельная опасность" }
    ]
  },

  // quiz_t11_s31 -> T11_S31 (Correct: 0)
  {
    id: "quiz_t11_s31",
    statement_id: "T11_S31",
    section_num: 8,
    question_es: "Ante una víctima con quemaduras graves en los brazos producidas por el fuego del motor, ¿qué actuación es la correcta?",
    question_ru: "При оказании помощи пострадавшему с тяжелыми ожогами рук от вспыхнувшего двигателя какие действия являются правильными?",
    options_es: [
      "Enfriar la zona quemada con abundante agua limpia fresca durante 10-15 minutos y cubrirla con gasas estériles húmedas, sin aplicar pomadas ni despegar la ropa.",
      "Untar aceite de oliva o pasta de dientes sobre las quemaduras para aliviar el dolor.",
      "Pinchar todas las ampollas con una aguja para drenar el líquido acumulado."
    ],
    options_ru: [
      "Охладить обожженное место чистой прохладной водой в течение 10–15 минут и прикрыть влажными стерильными салфетками, не нанося мазей и не отдирая одежду.",
      "Смазать ожоги растительным маслом или зубной пастой для облегчения боли.",
      "Вскрыть все ожоговые пузыри иглой для выпуска накопившейся жидкости."
    ],
    correct_index: 0,
    explanation_es: "En quemaduras: enfriar con agua limpia 10-15 minutos, tapar con apósitos húmedos. Jamás aplicar pomadas, no pinchar ampollas y no arrancar la ropa pegada.",
    explanation_ru: "Ожоги охлаждают чистой водой 10–15 минут и накрывают мокрой стерильной салфеткой. Никаких мазей, масла, прокалывания пузырей или отдирания одежды!",
    trap_warning: "При ожогах — ТОЛЬКО вода 10-15 мин! Никаких мазей, масла и не прокалывать пузыри!",
    linguistic_focus: "Quemaduras: enfriar con agua limpia 10-15 min, sin pomadas y sin despegar ropa.",
    vocabulary_hints: [
      { word: "enfriar con agua limpia", ru: "охлаждать чистой водой" },
      { word: "no aplicar pomadas", ru: "не наносить мази" }
    ]
  },

  // quiz_t11_s32 -> T11_S32 (Correct: 1)
  {
    id: "quiz_t11_s32",
    statement_id: "T11_S32",
    section_num: 8,
    question_es: "Si sospechamos que un herido tiene una fractura en la pierna, ¿está permitido tirar del pie para intentar encajar el hueso roto?",
    question_ru: "Если мы подозреваем у раненого перелом ноги, разрешается ли потянуть за стопу, чтобы попытаться вправить сломанную кость?",
    options_es: [
      "Sí, siempre se debe colocar el hueso en su posición anatómica original antes de vendar.",
      "No, está terminantemente prohibido intentar encajar o recolocar los huesos; se debe inmovilizar la pierna tal como esté abarcando las articulaciones contiguas.",
      "Solo si la fractura es cerrada y no hay herida abierta."
    ],
    options_ru: [
      "Да, кость всегда следует вернуть в исходное анатомическое положение перед бинтованием.",
      "Нет, категорически запрещено вправлять или сопоставлять кости; ногу иммобилизуют в том положении, как есть, фиксируя суставы выше и ниже.",
      "Только если перелом закрытый и нет открытой раны."
    ],
    correct_index: 1,
    explanation_es: "Jamás se intentan recolocar los huesos rotos: se inmoviliza la fractura tal como esté sujetando la articulación superior e inferior.",
    explanation_ru: "Вправлять сломанные кости СТРОГО ЗАПРЕЩЕНО! Конечность фиксируют шиной как есть, обездвиживая суставы выше и ниже перелома.",
    trap_warning: "НИКОГДА не вправляйте сломанные кости на месте ДТП!",
    linguistic_focus: "Fracturas: terminantemente prohibido intentar recolocar los huesos, inmovilizar tal como esté.",
    vocabulary_hints: [
      { word: "jamás recolocar los huesos", ru: "никогда не вправлять кости" },
      { word: "inmovilizar articulaciones contiguas", ru: "зафиксировать соседние суставы" }
    ]
  },

  // quiz_t11_s33 -> T11_S33 (Correct: 2)
  {
    id: "quiz_t11_s33",
    statement_id: "T11_S33",
    section_num: 8,
    question_es: "En España, ¿es obligatorio llevar un botiquín de primeros auxilios a bordo de un turismo particular?",
    question_ru: "В Испании обязательно ли иметь автомобильную аптечку первой помощи на борту частного легкового автомобиля?",
    options_es: [
      "Sí, es obligatorio en todo tipo de vehículos y su ausencia se sanciona con 200 euros de multa.",
      "Solo es obligatorio si el turismo realiza viajes de largo recorrido por autopista.",
      "No es obligatorio por ley en turismos de uso privado, aunque sí resulta muy aconsejable y recomendable llevarlo."
    ],
    options_ru: [
      "Да, аптечка обязательна во всех типах автомобилей и ее отсутствие карается штрафом 200 евро.",
      "Обязательна только при дальних поездках по скоростным автомагистралям.",
      "По закону аптечка в частных легковых автомобилях НЕ обязательна, хотя ее наличие крайне желательно и рекомендуется."
    ],
    correct_index: 2,
    explanation_es: "En la normativa de tráfico española, el botiquín de primeros auxilios NO es obligatorio para turismos particulares (a diferencia de otros países europeos), aunque sí es recomendable.",
    explanation_ru: "Убойнейшая ловушка DGT: в Испании аптечка в частном легковом автомобиле НЕ ОБЯЗАТЕЛЬНА по закону (хотя и рекомендуется). Штрафа за нее нет!",
    trap_warning: "В Испании аптечка в легковом автомобиле НЕ ОБЯЗАТЕЛЬНА (но рекомендуется)!",
    linguistic_focus: "Botiquín en turismos: no es obligatorio por ley en España, aunque sí muy recomendable.",
    vocabulary_hints: [
      { word: "no es obligatorio por ley", ru: "не является обязательным по закону" },
      { word: "altamente aconsejable", ru: "крайне рекомендуется" }
    ]
  },

  // quiz_t11_s34 -> T11_S34 (Correct: 0)
  {
    id: "quiz_t11_s34",
    statement_id: "T11_S34",
    section_num: 8,
    question_es: "Al hablar con un herido consciente atrapado en su vehículo, ¿qué actitud psicológica debemos adoptar?",
    question_ru: "Разговаривая с раненым в сознании, зажатым в машине, какую психологическую позицию мы обязаны занять?",
    options_es: [
      "Transmitirle calma y serenidad, asegurarle que los médicos están en camino y evitar comentarios alarmistas sobre la gravedad de sus lesiones o de otros ocupantes.",
      "Describirle al detalle las fracturas que tiene para que se prepare para el hospital.",
      "Informarle de que su coche ha quedado siniestro total para que vaya avisando a su seguro."
    ],
    options_ru: [
      "Внушать спокойствие и уверенность, заверять, что врачи уже едут, и избегать панических высказываний о тяжести его травм или состоянии других пассажиров.",
      "Подробно описать ему его переломы, чтобы он психологически подготовился к больнице.",
      "Сообщить ему, что машина разбита вдребезги, чтобы он начал звонить в страховую."
    ],
    correct_index: 0,
    explanation_es: "El apoyo psicológico debe tranquilizar a la víctima: se le habla con calma, se le da seguridad y jamás se le da información dramática que pueda provocar un shock.",
    explanation_ru: "Раненых нужно успокаивать, говорить мягко и уверенно, не пугать и ни в коем случае не говорить о тяжести травм или гибели других людей.",
    trap_warning: "Успокаивайте раненого! НЕ сообщайте ему пугающих деталей об аварии.",
    linguistic_focus: "Apoyo psicológico: transmitir calma y evitar comentarios dramáticos o alarmistas.",
    vocabulary_hints: [
      { word: "transmitir calma y serenidad", ru: "внушать спокойствие и уверенность" },
      { word: "evitar comentarios alarmistas", ru: "избегать панических высказываний" }
    ]
  },

  // quiz_t11_s35 -> T11_S35 (Correct: 1)
  {
    id: "quiz_t11_s35",
    statement_id: "T11_S35",
    section_num: 8,
    question_es: "En un accidente en el que hay un bebé ileso en su sillita infantil y las condiciones de seguridad son buenas, ¿qué se recomienda hacer con él?",
    question_ru: "При ДТП, в котором в детском автокресле находится невредимый младенец и условия безопасности стабильны, что рекомендуется сделать?",
    options_es: [
      "Sacarlo inmediatamente en brazos y pasearlo por el arcén para que deje de llorar.",
      "Mantenerlo protegido dentro de su sillita infantil abrigado hasta que sea revisado por los sanitarios.",
      "Darle un biberón de leche caliente de inmediato."
    ],
    options_ru: [
      "Немедленно вытащить его на руки и ходить с ним по обочине, чтобы он перестал плакать.",
      "Оставить его защищенным внутри детского автокресла, укутав пледом, до осмотра медиками.",
      "Сразу дать ему бутылочку с горячим молоком."
    ],
    correct_index: 1,
    explanation_es: "La sillita infantil actúa como la mejor estructura de retención y protección espinal; si no hay fuego ni peligro, es mejor mantener al bebé dentro de ella bien abrigado.",
    explanation_ru: "Детское кресло идеально фиксирует шею и позвоночник ребенка. Если нет пожара, малыша лучше оставить в кресле и укрыть пледом до приезда врачей.",
    trap_warning: "Младенца без угрозы пожара лучше оставить в детском автокресле до приезда скорой!",
    linguistic_focus: "Niños en accidentes: mantener en su sillita infantil bien abrigados si no hay peligro añadido.",
    vocabulary_hints: [
      { word: "sillita infantil", ru: "детское автокресло" },
      { word: "bien abrigado", ru: "хорошо укутанный пледом" }
    ]
  },

  // quiz_t11_s36 -> T11_S36 (Correct: 2)
  {
    id: "quiz_t11_s36",
    statement_id: "T11_S36",
    section_num: 8,
    question_es: "Si una persona atrapada en un vehículo accidentado está consciente pero no puede desabrochar el cinturón de seguridad que le oprime el pecho, ¿qué debemos hacer?",
    question_ru: "Если человек зажат в машине, находится в сознании, но не может расстегнуть заклинивший ремень безопасности, сдавливающий грудь, что мы должны сделать?",
    options_es: [
      "Tirar fuertemente del herido hasta arrancarlo del asiento.",
      "Esperar obligatoriamente a la llegada de los bomberos sin tocar el cinturón.",
      "Cortar la banda del cinturón de seguridad con cuidado, sujetando al herido para que su cuerpo no caiga bruscamente."
    ],
    options_ru: [
      "Сильно потянуть раненого на себя, пока он не оторвется от сиденья.",
      "Обязательно дожидаться приезда пожарных, не прикасаясь к ремню.",
      "Осторожно перерезать ленту ремня безопасности, придерживая раненого, чтобы его тело резко не упало."
    ],
    correct_index: 2,
    explanation_es: "Si el cierre del cinturón está atascado y oprime a la víctima, se debe cortar la cinta con precaución, sosteniendo al paciente para evitar caídas bruscas.",
    explanation_ru: "Если замок заклинило, ремень безопасности аккуратно разрезают, придерживая пострадавшего от удара о руль или панель.",
    trap_warning: "Заклинивший ремень разрезают, ПРИДЕРЖИВАЯ тело раненого!",
    linguistic_focus: "Cinturón bloqueado: cortar la banda sujetando el cuerpo para evitar movimientos bruscos.",
    vocabulary_hints: [
      { word: "cortar la banda del cinturón", ru: "перерезать ленту ремня безопасности" },
      { word: "no caiga bruscamente", ru: "чтобы тело резко не упало" }
    ]
  },

  // quiz_t11_s37 -> T11_S37 (Correct: 0)
  {
    id: "quiz_t11_s37",
    statement_id: "T11_S37",
    section_num: 8,
    question_es: "Mientras prestamos auxilio en el arcén de una autopista, ¿en qué lugar es más peligroso situarse?",
    question_ru: "Оказывая помощь на обочине автомагистрали, где находиться опаснее всего?",
    options_es: [
      "Entre dos vehículos detenidos, por el riesgo mortal de ser aplastado si otro coche embiste por detrás.",
      "Detrás de la bionda o barrera metálica de seguridad.",
      "En el asiento del conductor con el cinturón abrochado."
    ],
    options_ru: [
      "Между двумя стоящими автомобилями из-за смертельного риска быть раздавленным при ударе сзади.",
      "За пределами металлического дорожного ограждения (отбойника).",
      "На сиденье водителя с пристегнутым ремнем безопасности."
    ],
    correct_index: 0,
    explanation_es: "Colocarse entre dos vehículos en el arcén es mortal: cualquier impacto por alcance aplasta al auxiliador entre los parachoques.",
    explanation_ru: "НИКОГДА не вставайте между двумя автомобилями на обочине! Удар сзади мгновенно раздавит человека насмерть.",
    trap_warning: "НИКОГДА не стойте между двумя машинами на обочине — это смертельная ловушка раздавливания!",
    linguistic_focus: "Autoprotección: jamás situarse entre dos vehículos por riesgo letal de aplastamiento.",
    vocabulary_hints: [
      { word: "entre dos vehículos", ru: "между двумя автомобилями" },
      { word: "riesgo mortal de aplastamiento", ru: "смертельный риск раздавливания" }
    ]
  },

  // quiz_t11_s38 -> T11_S38 (Correct: 1)
  {
    id: "quiz_t11_s38",
    statement_id: "T11_S38",
    section_num: 8,
    question_es: "Tras un accidente leve con solo daños de chapa y sin ningún herido, ¿en qué plazo máximo deben los conductores remitir la Declaración Amistosa de Accidente (DAA) firmada a sus respectivas aseguradoras?",
    question_ru: "После мелкого ДТП только с повреждением кузова и без пострадавших в какой максимальный срок водители обязаны направить подписанный европротокол (DAA) в свои страховые компании?",
    options_es: [
      "En un plazo improrrogable de 24 horas siguientes al siniestro.",
      "En el plazo máximo de siete días naturales desde que se produjo el accidente.",
      "En el plazo de 30 días junto con el recibo de la ITV."
    ],
    options_ru: [
      "В течение строго 24 часов после аварии.",
      "В течение максимум 7 календарных дней с момента происшествия.",
      "В течение 30 дней вместе с квитанцией техосмотра ITV."
    ],
    correct_index: 1,
    explanation_es: "La Ley de Contrato de Seguro fija en 7 días naturales el plazo para comunicar el siniestro y remitir el parte amistoso a la aseguradora.",
    explanation_ru: "Срок сдачи подписанного европротокола (DAA) в свою страховую компанию составляет 7 календарных дней.",
    trap_warning: "Срок передачи европротокола в страховую компанию — ровно 7 ДНЕЙ!",
    linguistic_focus: "Parte amistoso (DAA): plazo máximo de 7 días naturales para enviarlo a la aseguradora.",
    vocabulary_hints: [
      { word: "Declaración Amistosa de Accidente (DAA)", ru: "европротокол" },
      { word: "plazo de siete días", ru: "срок 7 дней" }
    ]
  }
];

console.log("Writing data files for Tema 11...");

const rulesPath = path.join(__dirname, '..', 'data', 'tema_11_linguistic_rules.json');
const quizPath = path.join(__dirname, '..', 'data', 'tema_11_quiz.json');

fs.writeFileSync(rulesPath, JSON.stringify(rules, null, 2), 'utf-8');
console.log(`✓ Saved ${rules.length} rules to ${rulesPath}`);

fs.writeFileSync(quizPath, JSON.stringify(quiz, null, 2), 'utf-8');
console.log(`✓ Saved ${quiz.length} quiz questions to ${quizPath}`);

// Verification of balanced options
const counts = { 0: 0, 1: 0, 2: 0 };
quiz.forEach(q => counts[q.correct_index] = (counts[q.correct_index] || 0) + 1);
console.log("Answer distribution:", counts);
