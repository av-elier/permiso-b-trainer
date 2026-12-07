/**
 * Generator script for Tema 13: Técnicas de conducción eficiente y preventiva
 * Produces:
 *  - data/tema_13_linguistic_rules.json (38 atomic deontic statements with linguistic breakdown & legal vocabulary)
 *  - data/tema_13_quiz.json (38 verified DGT questions with 13 A, 13 B, 12 C distribution, authentic distractors and explanations)
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

const rules = [
    // Section 1: Principios de conducción preventiva y técnica de visión (S01-S05)
    {
        id: "T13_S01",
        section_num: 1,
        source_text_es: "La conducción preventiva (o defensiva) es una técnica activa que capacita al conductor para anticipar situaciones de peligro inminente, reaccionar con margen temporal suficiente y evitar el siniestro vial adaptando permanentemente su comportamiento a las circunstancias del tráfico y de la vía.",
        translation_ru: "Защитное (или превентивное) вождение — это активная техника, которая позволяет водителю заблаговременно предвидеть опасные ситуации, реагировать с достаточным запасом времени и избегать дорожно-транспортных происшествий, постоянно адаптируя свое поведение к дорожным условиям.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('La conducción preventiva') + Definición con oración subordinada adjetiva ('es una técnica activa que capacita...') + Finalidades en infinitivo ('para anticipar...', 'reaccionar...', 'evitar el siniestro') + Gerundio modal instrumental ('adaptando permanentemente...')",
            deontic_modality: "Definición metodológica y principio rector de seguridad",
            modality_markers: ["conducción preventiva", "anticipar situaciones de peligro", "adaptando permanentemente"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Aplica en todo momento y tipo de vía sin excepción.",
            legal_consequences: "Reduce la siniestralidad vial en más de un 80% al neutralizar el factor sorpresa."
        },
        key_vocabulary: [
            { term_es: "conducción preventiva / defensiva", term_ru: "защитное / превентивное вождение", context: "método proactivo de anticipación" },
            { term_es: "anticipar peligros", term_ru: "предвидеть опасности", context: "detectar riesgos antes de que se materialicen" },
            { term_es: "margen temporal", term_ru: "запас времени", context: "segundos de reacción disponibles" },
            { term_es: "factor sorpresa", term_ru: "фактор внезапности", context: "causa primaria de colisión evitable" }
        ]
    },
    {
        id: "T13_S02",
        section_num: 1,
        source_text_es: "La técnica de visión en la conducción preventiva exige mirar a lo lejos (hacia donde estará el vehículo en los próximos 15 a 20 segundos) y no limitar la mirada únicamente a la parte trasera del automóvil que nos precede, garantizando una anticipación panorámica.",
        translation_ru: "Техника обзора в защитном вождении требует смотреть вдаль (туда, где автомобиль окажется в ближайшие 15–20 секунд) и не ограничивать взгляд только задней частью впереди идущего автомобиля, обеспечивая панорамное предвидение обстановки.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('La técnica de visión') + Verbo de exigencia deóntica ('exige mirar a lo lejos') + Proyección temporal ('los próximos 15 a 20 segundos') + Exclusión restrictiva ('y no limitar la mirada únicamente...') + Gerundio de resultado",
            deontic_modality: "Mandato metodológico de exploración visual",
            modality_markers: ["exige mirar a lo lejos", "no limitar únicamente", "próximos 15 a 20 segundos"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Mirar solo al coche de delante reduce el tiempo de reacción ante frenazos en cadena.",
            legal_consequences: "Permite decelerar con suavidad mucho antes de que el peligro se acerque."
        },
        key_vocabulary: [
            { term_es: "mirar a lo lejos", term_ru: "смотреть вдаль", context: "focalización a larga distancia" },
            { term_es: "15 a 20 segundos", term_ru: "15–20 секунд вперед", context: "horizonte visual temporal recomendado por DGT" },
            { term_es: "visión panorámica", term_ru: "панорамный обзор", context: "percepción periférica completa" },
            { term_es: "vehículo que precede", term_ru: "впереди идущее ТС", context: "coche inmediatamente delante" }
        ]
    },
    {
        id: "T13_S03",
        section_num: 1,
        source_text_es: "El conductor debe consultar con regularidad los espejos retrovisores: en tráfico urbano denso cada 5 a 10 segundos, y en autopistas o vías interurbanas cada 10 a 15 segundos, además de hacerlo preceptivamente con anterioridad a cualquier frenada, maniobra o cambio de carril.",
        translation_ru: "Водитель обязан регулярно контролировать зеркала заднего вида: в плотном городском потоке каждые 5–10 секунд, а на автомагистралях или загородных дорогах каждые 10–15 секунд, а также в обязательном порядке перед любым торможением, маневром или перестроением.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('El conductor') + Perífrasis deóntica obligativa ('debe consultar con regularidad') + Complemento directo ('los espejos retrovisores') + Cifras de cadencia temporal diferenciadas por entorno ('cada 5 a 10 s en ciudad', 'cada 10 a 15 s en autopista') + Adverbio deóntico ('preceptivamente con anterioridad')",
            deontic_modality: "Obligación de vigilancia periódica y previa a maniobras",
            modality_markers: ["debe consultar con regularidad", "preceptivamente con anterioridad", "cada 5 a 10 segundos"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "En ciudad la frecuencia debe ser mayor debido a la presencia constante de motos, bicis y patinetes.",
            legal_consequences: "Omitir mirar el retrovisor antes de frenar o cambiar de carril provoca colisiones por alcance y rozamientos laterales."
        },
        key_vocabulary: [
            { term_es: "espejos retrovisores", term_ru: "зеркала заднего вида", context: "elementos de visión indirecta" },
            { term_es: "cada 5 a 10 segundos", term_ru: "каждые 5–10 секунд", context: "frecuencia de retrovisores en ciudad" },
            { term_es: "cada 10 a 15 segundos", term_ru: "каждые 10–15 секунд", context: "frecuencia de retrovisores en autopista" },
            { term_es: "antes de frenar", term_ru: "перед торможением", context: "regla de oro de verificación trasera" }
        ]
    },
    {
        id: "T13_S04",
        section_num: 1,
        source_text_es: "Al aproximarse a una intersección, paso para peatones o zona de visibilidad reducida, el conductor debe efectuar un barrido visual activo explorando los laterales de la vía de izquierda a derecha antes de alcanzar el cruce para cerciorarse de la presencia de otros usuarios.",
        translation_ru: "При приближении к перекрестку, пешеходному переходу или зоне ограниченной видимости водитель обязан выполнить активное визуальное сканирование, осматривая стороны дороги слева направо до выезда на пересечение, чтобы убедиться в отсутствии других участников движения.",
        linguistic_breakdown: {
            syntax_pattern: "Circunstancial temporal ('Al aproximarse a una intersección...') + Sujeto ('el conductor') + Deóntico ('debe efectuar un barrido visual activo') + Gerundio ('explorando los laterales de izquierda a derecha...') + Finalidad",
            deontic_modality: "Mandato de técnica de exploración visual activa",
            modality_markers: ["debe efectuar un barrido visual", "de izquierda a derecha", "antes de alcanzar el cruce"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Se mira primero a la izquierda por ser el tráfico con el que nos cruzaremos en primer lugar.",
            legal_consequences: "Previene atropellos en pasos de cebra e impactos en cruces por desatención lateral."
        },
        key_vocabulary: [
            { term_es: "barrido visual", term_ru: "визуальное сканирование / осмотр", context: "movimiento amplio de ojos y cabeza" },
            { term_es: "de izquierda a derecha", term_ru: "слева направо", context: "orden cronológico de mirada en cruces" },
            { term_es: "visibilidad reducida", term_ru: "ограниченная видимость", context: "entorno que exige aminorar" },
            { term_es: "usuarios vulnerables", term_ru: "уязвимые участники движения", context: "peatones, ciclistas, VMP" }
        ]
    },
    {
        id: "T13_S05",
        section_num: 1,
        source_text_es: "El efecto túnel estrecha peligrosamente el campo visual periférico del conductor a medida que aumenta la velocidad, por lo que a velocidades elevadas o bajo estados de fatiga y estrés se debe forzar activamente el movimiento de los ojos para conservar una percepción visual global del entorno.",
        translation_ru: "Эффект туннельного зрения опасно сужает периферическое поле зрения водителя по мере роста скорости, поэтому на высоких скоростях или в состоянии усталости и стресса необходимо активно перемещать взгляд, чтобы сохранить целостное восприятие окружающей обстановки.",
        linguistic_breakdown: {
            syntax_pattern: "Exposición del fenómeno físico-psicológico ('El efecto túnel estrecha...') + Conector ilativo de consecuencia ('por lo que a velocidades elevadas...') + Deóntico pasivo ('se debe forzar activamente el movimiento de los ojos...') + Finalidad de conservación",
            deontic_modality: "Prescripción psicofisiológica compensatoria",
            modality_markers: ["efecto túnel", "se debe forzar activamente"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "A 130 km/h el ángulo de visión se reduce a apenas 30º frente a los 110º en reposo.",
            legal_consequences: "La incapacidad de percibir señales laterales o peatones en bordes de calzada por efecto túnel causa accidentes severos."
        },
        key_vocabulary: [
            { term_es: "efecto túnel", term_ru: "эффект туннельного зрения", context: "estrechamiento del campo visual por velocidad" },
            { term_es: "campo visual periférico", term_ru: "периферическое поле зрения", context: "visión lateral involuntaria" },
            { term_es: "visión global", term_ru: "панорамный охват", context: "control visual del entorno total" },
            { term_es: "movimiento de ojos", term_ru: "перемещение взгляда", context: "antídoto contra la mirada fija" }
        ]
    },

    // Section 2: Técnicas de anticipación y desconfianza (S06-S09)
    {
        id: "T13_S06",
        section_num: 2,
        source_text_es: "El principio de desconfianza en la conducción preventiva presupone que los demás usuarios de la vía pueden cometer errores o infracciones imprevistas en cualquier instante (no ceder el paso, cruzar sin mirar, abrir una puerta), por lo que el conductor debe prever de antemano una vía de escape.",
        translation_ru: "Принцип здорового недоверия в защитном вождении предполагает, что другие участники движения могут совершить ошибку или непредвиденное нарушение в любой момент (не уступить дорогу, перебежать не глядя, открыть дверь), поэтому водитель обязан заранее предусматривать путь для безопасного маневра уклонения.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto doctrinal ('El principio de desconfianza...') + Verbo presuposicional ('presupone que los demás usuarios pueden cometer errores...') + Consecuencia obligatoria ('por lo que el conductor debe prever de antemano una vía de escape')",
            deontic_modality: "Principio rector de actitud defensiva",
            modality_markers: ["principio de desconfianza", "debe prever de antemano", "vía de escape"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "No se trata de circular con miedo, sino de no asumir ciegamente que todos respetarán las normas.",
            legal_consequences: "Neutraliza colisiones cuando un tercero comete un error grosero en una intersección."
        },
        key_vocabulary: [
            { term_es: "principio de desconfianza", term_ru: "принцип здорового недоверия", context: "pilar de la conducción defensiva" },
            { term_es: "vía de escape", term_ru: "путь уклонения / путь отхода", context: "espacio libre previsto para esquivar" },
            { term_es: "error ajeno", term_ru: "чужая ошибка", context: "fallo de otro conductor o peatón" },
            { term_es: "prever de antemano", term_ru: "предвидеть заранее", context: "acción proactiva antes de que ocurra" }
        ]
    },
    {
        id: "T13_S07",
        section_num: 2,
        source_text_es: "Para permitir que los demás conductores anticipen nuestras maniobras y puedan reaccionar con seguridad, es preceptivo advertir con suficiente antelación cualquier desplazamiento lateral, giro, parada o deceleración utilizando los intermitentes y las luces de freno.",
        translation_ru: "Чтобы позволить другим водителям предугадать наши маневры и безопасно среагировать, обязательно заранее предупреждать о любом перестроении, повороте, остановке или замедлении с помощью указателей поворота и стоп-сигналов.",
        linguistic_breakdown: {
            syntax_pattern: "Cláusula de finalidad colaborativa ('Para permitir que los demás conductores anticipen...') + Predicado deóntico ('es preceptivo advertir con suficiente antelación...') + Enumeración de maniobras + Instrumental lumínico",
            deontic_modality: "Obligación de comunicación óptica anticipada",
            modality_markers: ["es preceptivo advertir", "con suficiente antelación"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Señalizar no otorga preferencia de paso, solo avisa de la intención.",
            legal_consequences: "Girar o frenar sin señalizar constituye infracción grave y causa colisiones por alcance lateral."
        },
        key_vocabulary: [
            { term_es: "comunicación óptica", term_ru: "световая сигнализация", context: "uso de intermitentes y luces" },
            { term_es: "suficiente antelación", term_ru: "достаточная заблаговременность", context: "tiempo previo necesario para avisar" },
            { term_es: "indicadores de dirección (intermitentes)", term_ru: "указатели поворота", context: "luces ámbar de aviso" },
            { term_es: "desplazamiento lateral", term_ru: "боковое смещение / перестроение", context: "cambio de posición en la vía" }
        ]
    },
    {
        id: "T13_S08",
        section_num: 2,
        source_text_es: "Ante la presencia de niños, ancianos, personas con movilidad reducida o animales en las proximidades de la calzada, el conductor debe moderar preventivamente la velocidad y retirar el pie del acelerador colocándolo suspendido sobre el pedal de freno para suprimir el tiempo de reacción mecánica.",
        translation_ru: "При наличии детей, пожилых людей, лиц с ограниченной мобильностью или животных вблизи проезжей части водитель обязан превентивно снизить скорость и убрать ногу с педали газа, перенеся её на педаль тормоза, чтобы исключить механическое время переноса ноги.",
        linguistic_breakdown: {
            syntax_pattern: "Condición situacional de vulnerabilidad ('Ante la presencia de niños, ancianos...') + Sujeto ('el conductor') + Deónticos coordinados ('debe moderar preventivamente la velocidad y retirar el pie... colocándolo sobre el freno') + Finalidad biomecánica ('para suprimir el tiempo de reacción')",
            deontic_modality: "Obligación de alerta preventiva ante usuarios vulnerables",
            modality_markers: ["debe moderar preventivamente", "pie sobre el pedal de freno", "suprimir tiempo de reacción"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Colocar el pie sobre el pedal no significa frenar en seco, sino estar listo para hacerlo al instante.",
            legal_consequences: "Ahorra entre 0,5 y 0,75 segundos de traslado del pie, equivalentes a 10-15 metros a velocidad urbana."
        },
        key_vocabulary: [
            { term_es: "pie suspendido sobre el freno", term_ru: "нога занесена над педалью тормоза", context: "posición de guardia preventiva" },
            { term_es: "usuarios vulnerables", term_ru: "уязвимые участники движения", context: "colectivos de alto riesgo de atropello" },
            { term_es: "tiempo de reacción biomecánico", term_ru: "время переноса ноги", context: "tiempo que tarda el pie en alcanzar el pedal" },
            { term_es: "distancia ganada", term_ru: "выигранные метры тормозного пути", context: "espacio ahorrado al anticipar la frenada" }
        ]
    },
    {
        id: "T13_S09",
        section_num: 2,
        source_text_es: "Si un vehículo en sentido contrario invade parcialmente nuestro carril o inicia un adelantamiento antirreglamentario, el conductor debe ceñirse al borde derecho de su calzada, desacelerar de forma progresiva y advertir del peligro inminente mediante ráfagas luminosas o señales acústicas.",
        translation_ru: "Если встречное транспортное средство частично выезжает на нашу полосу или начинает обгон с нарушением правил, водитель обязан прижаться как можно правее к правому краю своей проезжей части, плавно замедлиться и предупредить об опасности кратковременным переключением фар или звуковым сигналом.",
        linguistic_breakdown: {
            syntax_pattern: "Condicional crítica ('Si un vehículo en sentido contrario invade...') + Deónticos de maniobra evasiva coordinados ('debe ceñirse al borde derecho...', 'desacelerar de forma progresiva...', 'y advertir mediante ráfagas o claxon')",
            deontic_modality: "Mandato de maniobra evasiva de autoprotección",
            modality_markers: ["debe ceñirse al borde derecho", "desacelerar progresivamente", "advertir del peligro"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Nunca debe invadirse el carril contrario creyendo que el infractor volverá a su carril.",
            legal_consequences: "Evita la colisión frontal, que es el tipo de accidente más letal en carretera convencional."
        },
        key_vocabulary: [
            { term_es: "colisión frontal", term_ru: "лобовое столкновение", context: "choque de máxima lesividad" },
            { term_es: "ceñirse al borde derecho", term_ru: "прижаться к правому краю", context: "maniobra para maximizar espacio libre" },
            { term_es: "ráfagas luminosas", term_ru: "мигание дальним светом", context: "aviso óptico de emergencia de día o noche" },
            { term_es: "adelantamiento antirreglamentario ajeno", term_ru: "чужой обгон с нарушением ПДД", context: "situación de máximo peligro en sentido contrario" }
        ]
    },

    // Section 3: Gestión del espacio frontal: regla de 2 segundos (S10-S13)
    {
        id: "T13_S10",
        section_num: 3,
        source_text_es: "La regla de los dos segundos establece la distancia frontal mínima de seguridad en condiciones óptimas de circulación, consistente en mantener un intervalo de tiempo de al menos dos segundos completos respecto al vehículo que nos precede, tomando como referencia un punto fijo en la vía.",
        translation_ru: "Правило двух секунд устанавливает минимальную безопасную дистанцию до впереди идущего автомобиля в идеальных условиях движения, заключаясь в поддержании временного интервала не менее двух полных секунд от неподвижного ориентира на дороге.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto técnico ('La regla de los dos segundos') + Verbo prescriptivo ('establece la distancia frontal mínima...') + Construcción modal ('consistente en mantener un intervalo de al menos dos segundos completos...') + Complemento circunstancial de método",
            deontic_modality: "Prescripción métrica práctica de seguridad vial",
            modality_markers: ["regla de los dos segundos", "al menos dos segundos completos", "en condiciones óptimas"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Aplica en asfalto seco, con buena visibilidad y sin fatiga; en malas condiciones debe aumentarse.",
            legal_consequences: "Garantiza detener el vehículo sin colisionar en caso de frenazo imprevisto del precedente."
        },
        key_vocabulary: [
            { term_es: "regla de los dos segundos", term_ru: "правило двух секунд", context: "método práctico de cálculo de distancia de seguridad" },
            { term_es: "punto fijo de referencia", term_ru: "неподвижный ориентир (столб, знак)", context: "hito visual para iniciar la cuenta 1001, 1002" },
            { term_es: "intervalo de tiempo", term_ru: "временной интервал", context: "tiempo que separa a dos vehículos sucesivos" },
            { term_es: "colisión por alcance", term_ru: "попутное столкновение (въезд сзади)", context: "accidente típico por no respetar la distancia" }
        ]
    },
    {
        id: "T13_S11",
        section_num: 3,
        source_text_es: "Cuando las condiciones de la vía o meteorológicas sean desfavorables (pavimento mojado, lluvia intensa, nieve, hielo o niebla), o cuando el conductor se encuentre fatigado o disminuido, la distancia frontal de seguridad debe incrementarse obligatoriamente al menos a tres o cuatro segundos.",
        translation_ru: "Когда дорожные или погодные условия неблагоприятны (мокрый асфальт, сильный дождь, снег, лед или туман), или когда водитель утомлен, безопасная дистанция должна быть в обязательном порядке увеличена как минимум до трех или четырех секунд.",
        linguistic_breakdown: {
            syntax_pattern: "Condición climática o psicofísica adversa ('Cuando las condiciones... sean desfavorables...') + Sujeto ('la distancia frontal de seguridad') + Perífrasis de obligación legal ('debe incrementarse obligatoriamente') + Cantidad deóntica mínima ('al menos a tres o cuatro segundos')",
            deontic_modality: "Obligación de ampliación de margen de seguridad",
            modality_markers: ["debe incrementarse obligatoriamente", "al menos a tres o cuatro segundos"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "En hielo o nieve extrema puede ser necesario multiplicar la distancia por 5 o 10 veces.",
            legal_consequences: "Compensa el aumento sustancial de la distancia de frenado por pérdida de adherencia."
        },
        key_vocabulary: [
            { term_es: "tres o cuatro segundos", term_ru: "три или четыре секунды", context: "distancia obligatoria en mojado o fatiga" },
            { term_es: "pavimento mojado", term_ru: "мокрый асфальт", context: "condición que duplica la distancia de frenado" },
            { term_es: "pérdida de adherencia", term_ru: "потеря сцепления", context: "menor rozamiento neumático-suelo" },
            { term_es: "condiciones desfavorables", term_ru: "неблагоприятные условия", context: "lluvia, hielo, niebla, nieve" }
        ]
    },
    {
        id: "T13_S12",
        section_num: 3,
        source_text_es: "Si un vehículo que circula detrás lo hace excesivamente pegado a nuestra parte trasera ('acoso por alcance'), queda taxativamente prohibido frenar de golpe para asustarle; el conductor debe aumentar la distancia frontal respecto al vehículo de delante para disponer de margen para frenar suavemente y facilitar el adelantamiento.",
        translation_ru: "Если сзади идущий автомобиль прижимается вплотную к нашему бамперу («давление сзади»), категорически запрещается резко тормозить, чтобы проучить его; водитель обязан увеличить дистанцию до впереди идущего автомобиля, чтобы иметь запас для плавного торможения и облегчить обгон сзади идущему.",
        linguistic_breakdown: {
            syntax_pattern: "Condición de acoso trasero ('Si un vehículo... circula pegado...') + Prohibición categórica ('queda taxativamente prohibido frenar de golpe...') + Obligación estratégica de espacio ('el conductor debe aumentar la distancia frontal...') + Doble finalidad preventiva ('para disponer de margen... y facilitar el adelantamiento')",
            deontic_modality: "Prohibición de represalia y obligación de ampliación de espacio frontal",
            modality_markers: ["taxativamente prohibido frenar de golpe", "debe aumentar la distancia frontal"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Frenar en seco para 'dar un susto' es una temeridad sancionada penalmente.",
            legal_consequences: "Aumentar el espacio delantero permite decelerar de forma progresiva sin ser embestido por detrás."
        },
        key_vocabulary: [
            { term_es: "acoso por alcance / vehículo pegado", term_ru: "«висение на хвосте» / несоблюдение дистанции сзади", context: "presión indebida del coche de atrás" },
            { term_es: "no frenar de golpe", term_ru: "не тормозить резко в пол", context: "prohibición estricta de represalia" },
            { term_es: "aumentar distancia delantera", term_ru: "увеличить дистанцию спереди", context: "maniobra preventiva correcta recomendada por DGT" },
            { term_es: "facilitar el adelantamiento", term_ru: "облегчить обгон", context: "permitir que el infractor nos rebase" }
        ]
    },
    {
        id: "T13_S13",
        section_num: 3,
        source_text_es: "Al detenerse en una caravana, retención o ante un semáforo rojo detrás de otro vehículo, el conductor debe guardar una distancia de seguridad suficiente que le permita ver apoyadas sobre el pavimento las ruedas traseras del automóvil precedente (aproximadamente 2 a 3 metros).",
        translation_ru: "При остановке в заторе, тянучке или перед красным сигналом светофора позади другого автомобиля водитель обязан выдерживать достаточную дистанцию, позволяющую видеть задние колеса впереди стоящего автомобиля, стоящими на асфальте (примерно 2–3 метра).",
        linguistic_breakdown: {
            syntax_pattern: "Circunstancial temporal de detención en tráfico ('Al detenerse en una caravana...') + Sujeto ('el conductor') + Perífrasis de obligación ('debe guardar una distancia suficiente') + Cláusula relativa de comprobación visual ('que le permita ver apoyadas las ruedas traseras...') + Cifra métrica aproximada ('2 a 3 metros')",
            deontic_modality: "Prescripción de referencia visual en detención",
            modality_markers: ["debe guardar una distancia", "ver apoyadas las ruedas traseras"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Permite maniobrar para salir del carril si el coche de delante sufre una avería, y evita choques en cadena si nos golpean por detrás.",
            legal_consequences: "Estar demasiado pegado impide maniobrar y empuja nuestro coche contra el de delante ante un golpe trasero."
        },
        key_vocabulary: [
            { term_es: "ver las ruedas traseras apoyadas", term_ru: "видеть задние колеса на асфальте", context: "regla visual de oro en detención" },
            { term_es: "retención de tráfico", term_ru: "затор / пробка", context: "fila de coches parados" },
            { term_es: "margen de maniobra", term_ru: "запас для маневра", context: "espacio para esquivar sin dar marcha atrás" },
            { term_es: "choque en cadena", term_ru: "цепная авария", context: "impactos sucesivos por falta de separación" }
        ]
    },

    // Section 4: Gestión del espacio trasero, lateral y detenciones (S14-S17)
    {
        id: "T13_S14",
        section_num: 4,
        source_text_es: "La distancia total de detención o parada técnica es el espacio que recorre el vehículo desde que el conductor percibe el estímulo u obstáculo hasta que el vehículo queda completamente detenido, componiéndose de la suma estricta de la distancia de reacción más la distancia de frenado.",
        translation_ru: "Полный остановочный путь — это расстояние, которое проходит автомобиль с момента, когда водитель замечает препятствие, до полной остановки автомобиля, состоящее из строгой суммы времени реакции (пути реакции) и пути чистого торможения.",
        linguistic_breakdown: {
            syntax_pattern: "Definición conceptual ('La distancia de detención es el espacio que recorre...') + Intervalo temporal origen-fin ('desde que percibe... hasta que queda detenido') + Fórmula aditiva constitutiva ('componiéndose de la suma estricta de distancia de reacción + distancia de frenado')",
            deontic_modality: "Definición física y técnica obligatoria",
            modality_markers: ["distancia de detención", "suma estricta de reacción y frenado"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "La distancia de reacción depende del conductor; la de frenado depende del vehículo, la velocidad y la vía.",
            legal_consequences: "Comprender la fórmula evita colisiones al adecuar la velocidad a la visibilidad disponible."
        },
        key_vocabulary: [
            { term_es: "distancia de detención / parada técnica", term_ru: "остановочный путь", context: "distancia total (reacción + frenado)" },
            { term_es: "distancia de reacción", term_ru: "путь за время реакции", context: "espacio recorrido durante el tiempo de reacción (aprox. 0,75 s)" },
            { term_es: "distancia de frenado", term_ru: "тормозной путь", context: "espacio recorrido desde que se pisa el freno hasta parar" },
            { term_es: "tiempo de reacción", term_ru: "время реакции водителя", context: "lapso psicofisiológico medio de 0,75 segundos" }
        ]
    },
    {
        id: "T13_S15",
        section_num: 4,
        source_text_es: "El concepto de 'colchón de seguridad' en la conducción preventiva exige mantener permanentemente un espacio libre de vehículos u obstáculos alrededor de todo el perímetro del automóvil (delante, detrás y a ambos costados), de modo que siempre exista una zona de escape utilizable ante imprevistos.",
        translation_ru: "Понятие «подушки безопасности» (пространственного буфера) в защитном вождении требует постоянного поддержания свободного от автомобилей и препятствий пространства по всему периметру машины (спереди, сзади и по бокам), чтобы всегда существовала доступная зона для маневра уклонения в случае неожиданности.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto temático ('El concepto de colchón de seguridad') + Verbo prescriptivo ('exige mantener permanentemente...') + Perímetro envolvente ('alrededor de todo el perímetro: delante, detrás y a ambos costados') + Cláusula consecutiva de garantía ('de modo que siempre exista una zona de escape')",
            deontic_modality: "Mandato de gestión espacial envolvente",
            modality_markers: ["exige mantener permanentemente", "alrededor de todo el perímetro", "zona de escape"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "En tráfico denso puede reducirse, pero el conductor debe buscar activamente huecos protectores.",
            legal_consequences: "Minimiza la probabilidad de accidentes múltiples al disponer siempre de una salida libre."
        },
        key_vocabulary: [
            { term_es: "colchón de seguridad", term_ru: "пространственная подушка безопасности", context: "espacio libre perimetral alrededor del coche" },
            { term_es: "perímetro del vehículo", term_ru: "периметр автомобиля", context: "frente, trasera y laterales" },
            { term_es: "zona de escape", term_ru: "зона для маневра уклонения", context: "hueco libre donde esquivar un peligro" },
            { term_es: "gestión del espacio", term_ru: "управление пространством", context: "tercer pilar de la conducción preventiva" }
        ]
    },
    {
        id: "T13_S16",
        section_num: 4,
        source_text_es: "En vías dotadas de varios carriles para el mismo sentido, se debe evitar deliberadamente circular en paralelo prolongado junto a otros vehículos situados en ángulos muertos laterales, acelerando o decelerando de manera suave para despejar los flancos.",
        translation_ru: "На дорогах с несколькими полосами в одном направлении следует сознательно избегать длительного параллельного движения рядом с другими автомобилями в слепых (мертвых) зонах их зеркал, плавно ускоряясь или замедляясь для освобождения боковых интервалов.",
        linguistic_breakdown: {
            syntax_pattern: "Circunstancial locativo ('En vías dotadas de varios carriles...') + Deóntico pasivo de evitación ('se debe evitar deliberadamente circular en paralelo prolongado...') + Causal técnica ('situados en ángulos muertos laterales') + Gerundios de acción correctora ('acelerando o decelerando suavemente')",
            deontic_modality: "Prescripción de posicionamiento dinámico preventivo",
            modality_markers: ["se debe evitar deliberadamente", "en paralelo prolongado", "ángulos muertos"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Circular en el ángulo muerto de un camión o autobús es especialmente peligroso por su nula visibilidad.",
            legal_consequences: "Previene que el otro conductor cambie de carril bruscamente e impacte contra nuestro lateral."
        },
        key_vocabulary: [
            { term_es: "circular en paralelo", term_ru: "ехать параллельно бок о бок", context: "situación de riesgo en vías multicarril" },
            { term_es: "ángulos muertos", term_ru: "слепые / мертвые зоны", context: "sectores no visibles por los retrovisores" },
            { term_es: "despejar los flancos", term_ru: "освободить боковые интервалы", context: "salir de la zona ciega de otros coches" },
            { term_es: "posicionamiento dinámico", term_ru: "динамическое позиционирование", context: "buscar el lugar más seguro en el carril" }
        ]
    },
    {
        id: "T13_S17",
        section_num: 4,
        source_text_es: "Al rebasar a una hilera de vehículos estacionados en una calle urbana, se debe guardar un margen lateral de seguridad prudencial (al menos un metro) y moderar la velocidad previendo la apertura intempestiva de una puerta o la irrupción súbita de un peatón entre coches.",
        translation_ru: "При опережении ряда припаркованных автомобилей на городской улице необходимо выдерживать разумный боковой интервал безопасности (не менее одного метра) и снижать скорость, предвидя внезапное открытие двери или неожиданный выход пешехода из-за машин.",
        linguistic_breakdown: {
            syntax_pattern: "Circunstancial temporal ('Al rebasar a una hilera de vehículos...') + Deónticos de cautela ('se debe guardar un margen lateral... y moderar la velocidad') + Cifra orientativa ('al menos un metro') + Gerundio anticipatorio ('previendo la apertura intempestiva o irrupción')",
            deontic_modality: "Obligación de separación lateral y velocidad moderada",
            modality_markers: ["se debe guardar un margen lateral", "al menos un metro", "previendo la apertura intempestiva"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Especial atención a niños que persiguen pelotas o personas descargando maleteros.",
            legal_consequences: "Arrancar una puerta o atropellar a un peatón que sale entre coches se evita con esta distancia de guardia."
        },
        key_vocabulary: [
            { term_es: "margen lateral de un metro", term_ru: "боковой интервал не менее 1 метра", context: "distancia de seguridad ante coches aparcados" },
            { term_es: "apertura intempestiva de puertas", term_ru: "внезапное открытие двери", context: "riesgo clásico en ciudad" },
            { term_es: "irrupción de peatones", term_ru: "внезапный выход пешеходов", context: "cruce inesperado entre coches aparcados" },
            { term_es: "vehículos estacionados", term_ru: "припаркованные автомобили", context: "fuente constante de obstáculos imprevistos" }
        ]
    },

    // Section 5: Conducción eficiente: ventajas y arranque del motor (S18-S21)
    {
        id: "T13_S18",
        section_num: 5,
        source_text_es: "La conducción eficiente es un estilo de manejo inteligente que permite reducir el consumo medio de carburante entre un 15% y un 20%, recortar las emisiones de gases contaminantes y de efecto invernadero, atenuar la contaminación acústica y rebajar el estrés del conductor y el desgaste mecánico.",
        translation_ru: "Экологичное (эффективное) вождение — это разумный стиль управления автомобилем, позволяющий снизить средний расход топлива на 15–20%, сократить выбросы вредных газов и парникового эффекта, уменьшить шумовое загрязнение, а также снизить стресс водителя и износ узлов автомобиля.",
        linguistic_breakdown: {
            syntax_pattern: "Definición técnica de conducción eficiente + Serie de infinitivos coordinados de beneficio ambiental y económico ('reducir el consumo...', 'recortar emisiones...', 'atenuar contaminación acústica...', 'rebajar el estrés y desgaste')",
            deontic_modality: "Definición de beneficios y parámetros de eficiencia",
            modality_markers: ["conducción eficiente", "reducir el consumo entre un 15% y un 20%"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "No implica circular a velocidades anormalmente lentas, sino optimizar la energía del motor.",
            legal_consequences: "Ahorro económico notable en combustible y menor probabilidad de averías en embrague y frenos."
        },
        key_vocabulary: [
            { term_es: "conducción eficiente / ecológica", term_ru: "экологичное / эффективное вождение", context: "conducción económica y limpia" },
            { term_es: "ahorro de 15% a 20%", term_ru: "экономия от 15% до 20%", context: "cifra oficial DGT de ahorro de combustible" },
            { term_es: "emisiones contaminantes", term_ru: "вредные выбросы", context: "gases CO2 y NOx" },
            { term_es: "desgaste mecánico reducido", term_ru: "сниженный износ деталей", context: "mayor vida útil de frenos y embrague" }
        ]
    },
    {
        id: "T13_S19",
        section_num: 5,
        source_text_es: "En los automóviles modernos equipados con inyección electrónica, el arranque del motor debe realizarse sin pisar jamás el pedal del acelerador, debiendo la centralita electrónica dosificar de forma automática e instantánea la mezcla óptima de combustible y aire.",
        translation_ru: "В современных автомобилях с электронной системой впрыска запуск двигателя должен производиться ни в коем случае не нажимая педаль газа; электронный блок управления автоматически и мгновенно дозирует оптимальную топливовоздушную смесь.",
        linguistic_breakdown: {
            syntax_pattern: "Sintagma inicial de especificación técnica ('En los automóviles modernos...') + Deóntico categórico de prohibición ('el arranque debe realizarse sin pisar jamás el acelerador') + Obligación pasiva de la centralita ('debiendo la centralita dosificar de forma automática...')",
            deontic_modality: "Mandato imperativo de técnica de arranque",
            modality_markers: ["debe realizarse sin pisar jamás el acelerador", "dosificar de forma automática"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Pisar el acelerador al arrancar es una costumbre obsoleta de los motores de carburador que hoy solo malgasta gasolina.",
            legal_consequences: "Pisar el acelerador ahoga la inyección, dispara la emisión de hidrocarburos no quemados y fatiga el motor de arranque."
        },
        key_vocabulary: [
            { term_es: "arrancar sin pisar el acelerador", term_ru: "заводить не нажимая на газ", context: "regla básica de arranque eficiente" },
            { term_es: "inyección electrónica", term_ru: "электронный впрыск топлива", context: "sistema moderno dosificador automático" },
            { term_es: "centralita electrónica (ECU)", term_ru: "электронный блок управления двигателем", context: "ordenador que regula la mezcla" },
            { term_es: "costumbre obsoleta", term_ru: "устаревшая привычка", context: "error heredado de los coches con carburador" }
        ]
    },
    {
        id: "T13_S20",
        section_num: 5,
        source_text_es: "Tras el arranque de un motor de gasolina se debe iniciar la marcha de manera inmediata y suave; por el contrario, en los motores diésel sobrealimentados se aconseja esperar unos segundos (aproximadamente entre 3 y 5 segundos) al ralentí antes de acelerar para permitir que el aceite alcance el turbocompresor.",
        translation_ru: "После запуска бензинового двигателя следует начинать движение немедленно и плавно; напротив, на дизельных двигателях с турбонаддувом рекомендуется подождать несколько секунд (примерно 3–5 секунд) на холостом ходу перед нажатием на газ, чтобы масло успело смазать турбокомпрессор.",
        linguistic_breakdown: {
            syntax_pattern: "Oración coordinada adversativa que contrapone gasolina ('Tras el arranque de motor de gasolina se debe iniciar de manera inmediata...') frente a diésel ('en motores diésel se aconseja esperar unos segundos al ralentí...') + Justificación de lubricación ('para permitir que el aceite alcance el turbocompresor')",
            deontic_modality: "Prescripción diferenciada por tipo de combustible",
            modality_markers: ["se debe iniciar de manera inmediata", "se aconseja esperar 3 y 5 segundos"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Calentar el coche parado al ralentí durante minutos está totalmente desaconsejado: calienta mal y gasta combustible inútilmente.",
            legal_consequences: "Acelerar bruscamente en frío en un motor diésel rompe los rodamientos del turbo por falta de engrase."
        },
        key_vocabulary: [
            { term_es: "inicio inmediato en gasolina", term_ru: "немедленное начало движения на бензине", context: "avanzar sin esperar tras arrancar" },
            { term_es: "esperar 3 a 5 segundos en diésel", term_ru: "подождать 3–5 секунд на дизеле", context: "tiempo mínimo para engrasar el turbo" },
            { term_es: "turbocompresor (turbo)", term_ru: "турбокомпрессор (турбина)", context: "elemento sensible que requiere lubricación inmediata" },
            { term_es: "no calentar al ralentí", term_ru: "не греть машину на холостых минутами", context: "recomendación de eficiencia DGT" }
        ]
    },
    {
        id: "T13_S21",
        section_num: 5,
        source_text_es: "La primera velocidad debe utilizarse exclusivamente para vencer la inercia e iniciar el movimiento del vehículo, debiendo cambiarse a segunda relación de forma casi inmediata, transcurridos aproximadamente dos segundos o tras haber rodado apenas unos 5 o 6 metros.",
        translation_ru: "Первая передача должна использоваться исключительно для преодоления инерции покоя и начала движения автомобиля; переключаться на вторую передачу следует практически сразу — примерно через две секунды или проехав всего около 5–6 метров.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('La primera velocidad') + Deóntico restrictivo ('debe utilizarse exclusivamente para vencer la inercia...') + Deóntico de cambio inmediato ('debiendo cambiarse a segunda relación de forma casi inmediata...') + Parámetros de tiempo y distancia ('2 segundos o 5-6 metros')",
            deontic_modality: "Mandato de brevedad en el uso de la primera marcha",
            modality_markers: ["debe utilizarse exclusivamente", "cambiarse de forma casi inmediata", "dos segundos o 5 o 6 metros"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Solo se mantiene la 1ª en rampas muy pronunciadas de garaje o situaciones de fuerza extrema.",
            legal_consequences: "La primera marcha es la que más combustible consume por metro recorrido y la que más revoluciona el motor."
        },
        key_vocabulary: [
            { term_es: "primera velocidad", term_ru: "первая передача", context: "marcha de inicio de movimiento" },
            { term_es: "dos segundos o 5-6 metros", term_ru: "2 секунды или 5–6 метров", context: "parámetro DGT para pasar a segunda" },
            { term_es: "vencer la inercia", term_ru: "преодолеть инерцию покоя", context: "única misión de la 1ª marcha" },
            { term_es: "marcha de gran consumo", term_ru: "передача с наибольшим расходом топлива", context: "desperdicio energético si se alarga" }
        ]
    },

    // Section 6: Utilización de marchas: marchas largas y momentos de cambio (S22-S26)
    {
        id: "T13_S22",
        section_num: 6,
        source_text_es: "La pauta fundamental de la conducción eficiente reside en circular el mayor tiempo posible en las marchas más largas posibles (4ª, 5ª o 6ª velocidad) con el motor girando a bajas revoluciones, realizando aceleraciones suaves, progresivas y continuas sin pisar a fondo el pedal.",
        translation_ru: "Главное правило экологичного вождения заключается в том, чтобы двигаться как можно дольше на максимально высоких передачах (4-я, 5-я или 6-я скорость) при низких оборотах двигателя, выполняя плавные, прогрессивные и равномерные ускорения без нажатия педали газа в пол.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto doctrinal ('La pauta fundamental de la conducción eficiente') + Verbo de localización ('reside en circular el mayor tiempo posible...') + Sintagma preposicional de marcha ('en las marchas más largas posibles...') + Complemento modal de aceleración ('realizando aceleraciones suaves sin pisar a fondo')",
            deontic_modality: "Regla de oro de la técnica de cambio y aceleración",
            modality_markers: ["pauta fundamental", "el mayor tiempo posible en marchas más largas", "bajas revoluciones"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Siempre que el motor responda con suavidad sin dar tirones ni vibrar excesivamente.",
            legal_consequences: "Reduce drásticamente el consumo, pues el motor trabaja con menor fricción interna por minuto."
        },
        key_vocabulary: [
            { term_es: "marchas largas", term_ru: "высокие передачи (4-я, 5-я, 6-я)", context: "relaciones de transmisión multiplicadoras" },
            { term_es: "bajas revoluciones", term_ru: "низкие обороты двигателя", context: "régimen de bajo consumo de combustible" },
            { term_es: "aceleración progresiva", term_ru: "плавный разгон", context: "apertura suave de la mariposa de gases" },
            { term_es: "no pisar a fondo", term_ru: "не выжимать газ до упора", context: "evitar sobreinyección de enriquecimiento" }
        ]
    },
    {
        id: "T13_S23",
        section_num: 6,
        source_text_es: "En los vehículos impulsados por motor de gasolina, el régimen óptimo de giro para efectuar el cambio hacia una marcha superior se sitúa generalmente entre las 2.000 y las 2.500 revoluciones por minuto (rpm).",
        translation_ru: "В автомобилях с бензиновым двигателем оптимальный диапазон оборотов для переключения на более высокую передачу обычно находится в пределах от 2000 до 2500 оборотов в минуту (об/мин).",
        linguistic_breakdown: {
            syntax_pattern: "Sintagma inicial de combustible ('En los vehículos con motor de gasolina...') + Sujeto ('el régimen óptimo de giro...') + Rango numérico estricto ('entre 2.000 y 2.500 rpm')",
            deontic_modality: "Parámetro técnico de referencia DGT para gasolina",
            modality_markers: ["régimen óptimo", "entre 2.000 y 2.500 rpm"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "En pendientes ascendentes puede ser necesario apurar ligeramente hasta 2.500-3.000 rpm para no ahogar el motor.",
            legal_consequences: "Cambiar antes de 2.500 rpm mantiene el consumo en cifras mínimas homologadas."
        },
        key_vocabulary: [
            { term_es: "motor de gasolina", term_ru: "бензиновый двигатель", context: "motor de ciclo Otto" },
            { term_es: "2.000 a 2.500 rpm", term_ru: "от 2000 до 2500 об/мин", context: "horquilla de cambio en motores de gasolina" },
            { term_es: "marcha superior", term_ru: "повышенная передача", context: "subir de relación en la caja de cambios" },
            { term_es: "cuentarrevoluciones (tacómetro)", term_ru: "тахометр", context: "reloj que marca las rpm del motor" }
        ]
    },
    {
        id: "T13_S24",
        section_num: 6,
        source_text_es: "En los automóviles dotados de motor diésel, el cambio hacia una relación de marcha más larga debe anticiparse a un régimen más bajo, situándose la franja óptima recomendada entre las 1.500 y las 2.000 revoluciones por minuto (rpm) gracias a su elevado par motor a bajas vueltas.",
        translation_ru: "В автомобилях с дизельным двигателем переключение на более высокую передачу должно производиться при еще более низких оборотах: рекомендуемый оптимальный диапазон составляет от 1500 до 2000 оборотов в минуту (об/мин) благодаря высокому крутящему моменту на низах.",
        linguistic_breakdown: {
            syntax_pattern: "Sintagma diésel ('En los automóviles dotados de motor diésel...') + Deóntico ('debe anticiparse a un régimen más bajo...') + Rango métrico ('entre 1.500 y 2.000 rpm') + Justificación mecánica ('gracias a su elevado par motor a bajas vueltas')",
            deontic_modality: "Parámetro técnico de referencia DGT para diésel",
            modality_markers: ["debe anticiparse a un régimen más bajo", "entre 1.500 y 2.000 rpm"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Los motores diésel entregan su fuerza máxima a regímenes muy reducidos, no requiriendo estirar marchas.",
            legal_consequences: "Superar las 2.000 rpm en diésel de forma habitual dispara el consumo y la emisión de óxidos de nitrógeno (NOx)."
        },
        key_vocabulary: [
            { term_es: "motor diésel", term_ru: "дизельный двигатель", context: "motor de encendido por compresión" },
            { term_es: "1.500 a 2.000 rpm", term_ru: "от 1500 до 2000 об/мин", context: "horquilla de cambio en motores diésel" },
            { term_es: "par motor", term_ru: "крутящий момент", context: "fuerza de empuje del propulsor" },
            { term_es: "bajas vueltas", term_ru: "«низы» / низкие обороты", context: "zona baja del tacómetro" }
        ]
    },
    {
        id: "T13_S25",
        section_num: 6,
        source_text_es: "Al soltar por completo el pie del pedal del acelerador manteniendo una marcha engranada (sin pisar el embrague ni pasar a punto muerto), la centralita electrónica interrumpe por completo la inyección de combustible, siendo el consumo instantáneo estrictamente de 0,0 litros / 100 km.",
        translation_ru: "При полном снятии ноги с педали газа при включенной передаче (не нажимая сцепление и не переходя на нейтраль) электронный блок управления полностью перекрывает подачу топлива, так что мгновенный расход составляет строго 0,0 литра на 100 км.",
        linguistic_breakdown: {
            syntax_pattern: "Condición operativa ('Al soltar por completo el pie del acelerador...') + Cláusulas negativas concomitantes ('sin pisar el embrague ni pasar a punto muerto') + Acción de corte electrónico ('la centralita interrumpe por completo la inyección') + Dato cuantitativo exacto ('consumo instantáneo estrictamente 0,0 l/100 km')",
            deontic_modality: "Principio técnico fundamental de consumo nulo",
            modality_markers: ["sin pisar embrague ni punto muerto", "interrumpe por completo", "estrictamente 0,0 l/100 km"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Aplica mientras las ruedas hagan girar el motor por inercia por encima de las 1.000-1.200 rpm.",
            legal_consequences: "Aprovechar la retención del motor ahorra litros de combustible en cada deceleración y bajada."
        },
        key_vocabulary: [
            { term_es: "consumo cero (0,0 l/100 km)", term_ru: "нулевой расход топлива (0.0 л/100 км)", context: "corte total de inyección al retener marcha" },
            { term_es: "corte de inyección (cut-off)", term_ru: "отсечка подачи топлива (cut-off)", context: "función electrónica en deceleración" },
            { term_es: "marcha engranada", term_ru: "включенная передача", context: "conexión rígida motor-ruedas" },
            { term_es: "freno motor retenedor", term_ru: "торможение двигателем", context: "resistencia por compresión sin combustible" }
        ]
    },
    {
        id: "T13_S26",
        section_num: 6,
        source_text_es: "Descender una pendiente prolongada en punto muerto (o manteniendo el embrague pisado) es una práctica sumamente peligrosa e ineficiente: desactiva el freno motor sobrecalentando los frenos de servicio y consume carburante al obligar al motor a mantenerse encendido al ralentí (entre 0,5 y 1,0 litros/hora).",
        translation_ru: "Спуск по затяжному уклону на нейтральной передаче (или с выжатым сцеплением) — крайне опасная и неэффективная практика: она отключает торможение двигателем, перегревая рабочие тормоза, и расходует топливо на поддержание работы мотора на холостом ходу (от 0,5 до 1,0 л/час).",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto sustantivado de error ('Descender una pendiente en punto muerto...') + Juicio de valor técnico-legal ('es una práctica sumamente peligrosa e ineficiente') + Doble consecuencia lesiva coordinada ('desactiva el freno motor sobrecalentando frenos... y consume carburante al ralentí')",
            deontic_modality: "Prohibición técnica categórica por riesgo y derroche",
            modality_markers: ["sumamente peligrosa e ineficiente", "desactiva el freno motor", "consume carburante al ralentí"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Bajar en punto muerto NUNCA ahorra combustible: gasta más que bajar con una marcha metida.",
            legal_consequences: "Pérdida de frenos por 'fading' y riesgo extremo de salida de vía o colisión en bajadas."
        },
        key_vocabulary: [
            { term_es: "bajar en punto muerto", term_ru: "спуск на нейтралке", context: "falso mito peligroso y derrochador" },
            { term_es: "consumo al ralentí", term_ru: "расход на холостом ходу (0,5–1,0 л/ч)", context: "gasto inútil de combustible en punto muerto" },
            { term_es: "sobrecalentamiento de frenos", term_ru: "перегрев тормозов", context: "consecuencia directa de no usar freno motor" },
            { term_es: "pérdida de control", term_ru: "потеря контроля", context: "coche suelto sin tracción ni retención" }
        ]
    },

    // Section 7: Deceleración, retención y consumo cero (S27-S29)
    {
        id: "T13_S27",
        section_num: 7,
        source_text_es: "Al aproximarse a una detención prevista (semáforo en rojo, glorieta o intersección), se debe levantar con antelación el pie del acelerador aprovechando la inercia del vehículo en la marcha que se lleva, frenando con suavidad y postergando la reducción de marchas hasta el último instante antes de detenerse.",
        translation_ru: "При приближении к запланированной остановке (красный сигнал светофора, круговое движение или перекресток) необходимо заблаговременно убрать ногу с педали газа, используя инерцию автомобиля на текущей передаче, плавно притормаживая и откладывая переключение на пониженные передачи до самого последнего момента перед остановкой.",
        linguistic_breakdown: {
            syntax_pattern: "Circunstancial temporal de aproximación a parada ('Al aproximarse a una detención prevista...') + Deónticos coordinados ('se debe levantar con antelación el pie...', 'aprovechando la inercia...', 'frenando con suavidad y postergando la reducción de marchas hasta el último instante')",
            deontic_modality: "Técnica obligatoria de deceleración eficiente",
            modality_markers: ["se debe levantar con antelación", "aprovechando la inercia", "postergando la reducción hasta el final"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "No es necesario reducir 5ª-4ª-3ª-2ª en detenciones normales; basta rodar en la marcha larga hasta casi parar y pisar embrague.",
            legal_consequences: "Maximiza los metros recorridos con consumo 0,0 y reduce el desgaste del disco de embrague."
        },
        key_vocabulary: [
            { term_es: "detención prevista", term_ru: "запланированная остановка", context: "semáforo rojo o ceda visible a distancia" },
            { term_es: "aprovechar la inercia", term_ru: "использовать накат на передаче", context: "rodar sin acelerar a coste cero" },
            { term_es: "postergar la reducción", term_ru: "отложить переключение вниз", context: "no bajar marchas una a una innecesariamente" },
            { term_es: "frenar con suavidad", term_ru: "плавное торможение", context: "deceleración uniforme y progresiva" }
        ]
    },
    {
        id: "T13_S28",
        section_num: 7,
        source_text_es: "En detenciones del vehículo que vayan a prolongarse previsiblemente por encima de los 60 segundos (retenciones kilométricas, pasos a nivel cerrados o atascos parados), se debe apagar el motor térmico para suprimir el consumo innecesario de combustible y las emisiones de gases nocivos.",
        translation_ru: "При остановках автомобиля, которые предположительно продлятся более 60 секунд (многокилометровые пробки, закрытые железнодорожные переезды или глухие заторы), необходимо выключать двигатель для устранения бесполезного расхода топлива и вредных выбросов.",
        linguistic_breakdown: {
            syntax_pattern: "Circunstancial temporal con umbral numérico ('En detenciones que vayan a prolongarse por encima de los 60 segundos...') + Deóntico ('se debe apagar el motor térmico') + Finalidad de ahorro y ecología ('para suprimir el consumo y las emisiones')",
            deontic_modality: "Prescripción de parada de motor por umbral temporal",
            modality_markers: ["por encima de los 60 segundos", "se debe apagar el motor"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "El consumo del arranque de un motor caliente equivale a unos 10-15 segundos al ralentí; por encima de 60 s el ahorro es contundente.",
            legal_consequences: "Ahorra combustible y evita acumulación de monóxido de carbono y humos tóxicos en la calzada."
        },
        key_vocabulary: [
            { term_es: "detenciones de más de 60 segundos", term_ru: "остановки более 60 секунд", context: "umbral DGT para apagar el motor" },
            { term_es: "apagar el motor", term_ru: "глушить двигатель", context: "acción recomendada en paradas largas" },
            { term_es: "sistema Start-Stop", term_ru: "система «старт-стоп»", context: "automatismo que apaga el motor en semáforos" },
            { term_es: "paso a nivel cerrado", term_ru: "закрытый ж/д переезд", context: "caso típico de detención prolongada" }
        ]
    },
    {
        id: "T13_S29",
        section_num: 7,
        source_text_es: "Mantener una velocidad constante y uniforme constituye uno de los pilares del ahorro de carburante, ya que las fluctuaciones continuas de ritmo con aceleraciones bruscas y frenazos innecesarios son las responsables directas de disparar el consumo medio hasta en un 30%.",
        translation_ru: "Поддержание постоянной и равномерной скорости является одним из столпов экономии топлива, так как непрерывные колебания темпа с резкими разгонами и неоправданными торможениями напрямую ответственны за скачок среднего расхода топлива вплоть до 30%.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto sustantivado ('Mantener una velocidad constante y uniforme') + Afirmación copulativa ('constituye uno de los pilares del ahorro...') + Causal técnica explicativa ('ya que las fluctuaciones continuas con aceleraciones bruscas... son responsables de disparar el consumo hasta un 30%')",
            deontic_modality: "Principio de uniformidad de marcha",
            modality_markers: ["velocidad constante y uniforme", "disparar el consumo hasta en un 30%"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "En autopista, el uso del control de crucero en llano ayuda a mantener esta velocidad fija.",
            legal_consequences: "Conducción más segura, menor desgaste de frenos y neumáticos y notable ahorro económico."
        },
        key_vocabulary: [
            { term_es: "velocidad constante y uniforme", term_ru: "постоянная и равномерная скорость", context: "ritmo de marcha sin tirones" },
            { term_es: "fluctuaciones de velocidad", term_ru: "колебания скорости", context: "acelerones y frenazos continuos" },
            { term_es: "aumento de consumo hasta un 30%", term_ru: "рост расхода топлива до 30%", context: "penalización del estilo agresivo" },
            { term_es: "control de crucero (tempomat)", term_ru: "круиз-контроль", context: "asistente para fijar velocidad en viaje" }
        ]
    },

    // Section 8: Paradas prolongadas > 60 segundos y velocidad uniforme (S30-S32)
    {
        id: "T13_S30",
        section_num: 8,
        source_text_es: "El funcionamiento del sistema de aire acondicionado o climatizador incrementa el consumo de combustible del automóvil entre un 5% y un 20%, recomendándose regular el termostato a una temperatura templada confortable (en torno a 21 °C - 23 °C) para no sobrecargar el compresor.",
        translation_ru: "Работа системы кондиционирования или климат-контроля увеличивает расход топлива автомобиля на 5–20%; рекомендуется выставлять термостат на комфортную умеренную температуру (около 21–23 °C), чтобы не перегружать компрессор кондиционера.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('El funcionamiento del aire acondicionado') + Verbo transitivo cuantificado ('incrementa el consumo entre un 5% y un 20%') + Recomendación deóntica ('recomendándose regular el termostato a una temperatura templada en torno a 21-23 °C')",
            deontic_modality: "Recomendación técnica de uso de accesorios de confort",
            modality_markers: ["incrementa el consumo entre un 5% y un 20%", "regular en torno a 21 °C - 23 °C"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Poner el aire a 18 ºC dispara el consumo y puede causar somnolencia o resfriados.",
            legal_consequences: "El compresor resta entre 2 y 5 CV de potencia al motor mientras está acoplado."
        },
        key_vocabulary: [
            { term_es: "aire acondicionado / climatizador", term_ru: "кондиционер / климат-контроль", context: "sistema de refrigeración del habitáculo" },
            { term_es: "aumento de consumo (5% a 20%)", term_ru: "рост расхода от 5% до 20%", context: "impacto energético del climatizador" },
            { term_es: "temperatura recomendada (21-23 °C)", term_ru: "рекомендованная температура 21–23 °C", context: "climatización óptima DGT" },
            { term_es: "compresor de aire", term_ru: "компрессор кондиционера", context: "órgano mecánico movido por correa del motor" }
        ]
    },
    {
        id: "T13_S31",
        section_num: 8,
        source_text_es: "Al circular a alta velocidad por carretera, autovía o autopista (más de 80-90 km/h), resulta más eficiente y económico desde el punto de vista aerodinámico conectar el aire acondicionado con las ventanillas cerradas que viajar con las ventanillas bajadas, ya que el aire que penetra genera un fuerte freno aerodinámico.",
        translation_ru: "При движении с высокой скоростью по шоссе, автостраде или автомагистрали (более 80–90 км/ч) с аэродинамической точки зрения экономичнее и эффективнее включить кондиционер с закрытыми окнами, чем ехать с открытыми окнами, так как врывающийся воздух создает мощное аэродинамическое сопротивление.",
        linguistic_breakdown: {
            syntax_pattern: "Circunstancial de velocidad elevada ('Al circular a más de 80-90 km/h...') + Juicio comparativo de eficiencia ('resulta más eficiente conectar el aire con ventanillas cerradas que viajar con ventanillas bajadas...') + Causal aerodinámica ('ya que el aire que penetra genera un fuerte freno aerodinámico')",
            deontic_modality: "Comparativa técnica obligatoria de eficiencia aerodinámica",
            modality_markers: ["más de 80-90 km/h", "más eficiente aire acondicionado con ventanillas cerradas"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "A velocidades bajas urbanas (< 50 km/h) sí es más eficiente bajar ventanillas que conectar el aire.",
            legal_consequences: "Las ventanillas abiertas a 120 km/h pueden elevar el consumo más de un 15% por pura resistencia al avance."
        },
        key_vocabulary: [
            { term_es: "ventanillas bajadas a alta velocidad", term_ru: "открытые окна на высокой скорости", context: "ruina aerodinámica en carretera" },
            { term_es: "freno aerodinámico", term_ru: "аэродинамическое сопротивление / торможение", context: "fuerza del viento opuesta al avance" },
            { term_es: "ventanillas cerradas con aire", term_ru: "закрытые окна с кондиционером", context: "opción más eficiente a más de 80-90 km/h" },
            { term_es: "velocidad de corte (80-90 km/h)", term_ru: "порог скорости 80–90 км/ч", context: "frontera entre uso de ventanillas y aire" }
        ]
    },
    {
        id: "T13_S32",
        section_num: 8,
        source_text_es: "Circular con una baca o portaequipajes en el techo del vehículo (incluso vacía y sin bultos) empeora sustancialmente el coeficiente aerodinámico y puede incrementar el consumo de carburante entre un 10% y un 25%, debiendo desmontarse de inmediato cuando no se utilice.",
        translation_ru: "Езда с багажником на крыше (даже пустым, без груза) существенно ухудшает аэродинамический коэффициент и может повысить расход топлива на 10–25%, поэтому его необходимо сразу демонтировать, когда он не используется.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto sustantivado ('Circular con una baca en el techo, incluso vacía...') + Verbos de impacto ('empeora el coeficiente aerodinámico y puede incrementar el consumo entre un 10% y un 25%') + Obligación de desmontaje ('debiendo desmontarse de inmediato cuando no se utilice')",
            deontic_modality: "Obligación de retirada de accesorio parasitario aerodinámico",
            modality_markers: ["incluso vacía y sin bultos", "incrementar el consumo entre un 10% y un 25%", "debiendo desmontarse de inmediato"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Afecta más cuanto mayor sea la velocidad en autopista.",
            legal_consequences: "Desperdicio económico y generación innecesaria de ruidos y turbulencias en el habitáculo."
        },
        key_vocabulary: [
            { term_es: "baca en el techo / barras portaequipajes", term_ru: "багажник на крыше / поперечины", context: "accesorio exterior de transporte" },
            { term_es: "incluso vacía", term_ru: "даже пустой", context: "trampa clásica DGT: vacía también gasta más" },
            { term_es: "aumento de consumo (10% a 25%)", term_ru: "рост расхода от 10% до 25%", context: "penalización aerodinámica" },
            { term_es: "desmontar cuando no se use", term_ru: "демонтировать, когда не используется", context: "mandato de eficiencia" }
        ]
    },

    // Section 9: Aerodinámica, climatización, ventanillas y carga (S33-S35)
    {
        id: "T13_S33",
        section_num: 9,
        source_text_es: "La carga debe transportarse preferentemente en el interior del maletero antes que en el techo, debiendo colocarse los bultos más pesados en el fondo y lo más pegados posible al respaldo de los asientos traseros para no elevar el centro de gravedad ni desestabilizar la trayectoria.",
        translation_ru: "Груз должен перевозиться преимущественно внутри багажника, а не на крыше; при этом самые тяжелые вещи следует размещать на дне и как можно ближе к спинке задних сидений, чтобы не поднимать центр тяжести и не дестабилизировать траекторию.",
        linguistic_breakdown: {
            syntax_pattern: "Deóntico de preferencia ('La carga debe transportarse preferentemente en el interior del maletero...') + Deóntico de colocación física ('debiendo colocarse los bultos más pesados en el fondo y pegados al respaldo...') + Finalidad dinámica protectora ('para no elevar el centro de gravedad ni desestabilizar')",
            deontic_modality: "Obligación de estiba y centrado de masas",
            modality_markers: ["debe transportarse preferentemente en el maletero", "bultos más pesados en el fondo", "pegados al respaldo"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "En caso de colisión, los bultos sueltos salen disparados como proyectiles multiplicando su masa por 30-50 veces.",
            legal_consequences: "Llevar la carga mal estibada o sobre el techo eleva el centro de gravedad favoreciendo el vuelco en curvas."
        },
        key_vocabulary: [
            { term_es: "carga en el maletero", term_ru: "груз в багажнике", context: "ubicación preferente de bultos" },
            { term_es: "bultos más pesados en el fondo", term_ru: "самые тяжелые вещи на дно", context: "regla de colocación de equipaje" },
            { term_es: "centro de gravedad", term_ru: "центр тяжести автомобиля", context: "punto de equilibrio de la masa" },
            { term_es: "estiba de la carga", term_ru: "размещение и крепление груза", context: "aseguramiento físico de objetos" }
        ]
    },
    {
        id: "T13_S34",
        section_num: 9,
        source_text_es: "Los sistemas avanzados de ayuda a la conducción (ADAS, Advanced Driver Assistance Systems) tienen como misión primordial asistir al conductor para mitigar el error humano y prevenir siniestros viales mediante cámaras, radares y sensores que intervienen activamente en el frenado, dirección o aviso.",
        translation_ru: "Передовые системы помощи водителю (ADAS, Advanced Driver Assistance Systems) имеют основной задачей помощь водителю для минимизации человеческой ошибки и предотвращения ДТП с помощью камер, радаров и датчиков, активно вмешивающихся в торможение, рулевое управление или предупреждение.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto técnico con acrónimo ('Los sistemas avanzados de ayuda ADAS') + Misión primordial ('tienen como misión primordial asistir al conductor para mitigar el error humano...') + Medios tecnológicos y actuaciones",
            deontic_modality: "Definición técnica funcional de sistemas de seguridad activa",
            modality_markers: ["sistemas ADAS", "mitigar el error humano", "prevenir siniestros viales"],
            target_subjects: ["conductores", "fabricantes"],
            conditions_and_exceptions: "Son obligatorios de serie en todos los vehículos nuevos matriculados en la UE a partir de julio de 2024.",
            legal_consequences: "Reducen significativamente la gravedad de los alcances y salidas de vía."
        },
        key_vocabulary: [
            { term_es: "sistemas ADAS", term_ru: "системы помощи водителю ADAS", context: "asistentes electrónicos activos" },
            { term_es: "mitigar el error humano", term_ru: "смягчить человеческую ошибку", context: "compensar distracciones del conductor" },
            { term_es: "radares y cámaras", term_ru: "радары и камеры", context: "sensores de percepción del entorno" },
            { term_es: "seguridad activa", term_ru: "активная безопасность", context: "sistemas que actúan para evitar el accidente" }
        ]
    },
    {
        id: "T13_S35",
        section_num: 9,
        source_text_es: "La presencia e intervención de los sistemas de asistencia a la conducción ADAS en ningún caso exime al conductor de su responsabilidad legal, recayendo en todo momento sobre la persona al volante el deber exclusivo de mantener el control permanente del vehículo y la atención a la vía.",
        translation_ru: "Наличие и срабатывание систем помощи водителю ADAS ни в коем случае не освобождает водителя от юридической ответственности; на человеке за рулем в любой момент лежит исключительная обязанность сохранять постоянный контроль над автомобилем и внимание к дороге.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('La presencia de los sistemas ADAS') + Fórmula de exclusión absoluta de exención ('en ningún caso exime al conductor de su responsabilidad legal') + Asignación de responsabilidad indelegable ('recayendo en todo momento sobre la persona al volante el deber exclusivo de mantener el control')",
            deontic_modality: "Principio de responsabilidad legal indelegable",
            modality_markers: ["en ningún caso exime", "responsabilidad legal", "deber exclusivo de mantener el control"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Ningún sistema ADAS actual convierte al vehículo en autónomo; son simples asistentes de apoyo.",
            legal_consequences: "Si el coche choca mientras funcionaba el control de carril o el control de crucero, la culpa y la sanción son 100% del conductor."
        },
        key_vocabulary: [
            { term_es: "responsabilidad legal del conductor", term_ru: "юридическая ответственность водителя", context: "la culpa nunca es del sistema ADAS" },
            { term_es: "en ningún caso exime", term_ru: "ни в коем случае не освобождает", context: "principio jurídico estricto DGT" },
            { term_es: "control permanente del vehículo", term_ru: "постоянный контроль над ТС", context: "deber inexcusable de conducir" },
            { term_es: "asistente de apoyo", term_ru: "вспомогательный ассистент", context: "sistema que no sustituye al humano" }
        ]
    },

    // Section 10: Sistemas avanzados de ayuda a la conducción (ADAS) (S36-S38)
    {
        id: "T13_S36",
        section_num: 10,
        source_text_es: "El sistema de Frenado Autónomo de Emergencia (AEB, Autonomous Emergency Braking) monitoriza la distancia y velocidad de aproximación con el vehículo u obstáculo delantero, emitiendo una alerta al conductor y aplicando de forma autónoma la frenada a fondo si este no reacciona ante una colisión inminente.",
        translation_ru: "Система автоматического экстренного торможения (AEB, Autonomous Emergency Braking) отслеживает дистанцию и скорость сближения с впереди идущим автомобилем или препятствием, подавая предупреждение водителю и самостоятельно задействуя торможение «в пол», если водитель не реагирует на угрозу неминуемого столкновения.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto técnico ('El sistema de Frenado Autónomo AEB') + Verbo activo de monitorización ('monitoriza la distancia y velocidad...') + Acciones secuenciales ('emitiendo una alerta al conductor y aplicando de forma autónoma la frenada a fondo...') + Condición de emergencia ('si este no reacciona ante colisión inminente')",
            deontic_modality: "Definición operativa de sistema salvavidas obligatorio",
            modality_markers: ["frenado autónomo", "aplicando de forma autónoma frenada a fondo", "colisión inminente"],
            target_subjects: ["conductores", "vehículos nuevos"],
            conditions_and_exceptions: "Detecta vehículos, y en versiones modernas también peatones y ciclistas.",
            legal_consequences: "Evita el alcance o reduce drásticamente la energía del impacto salvando vidas."
        },
        key_vocabulary: [
            { term_es: "Frenado Autónomo de Emergencia (AEB)", term_ru: "автоматическое экстренное торможение (AEB)", context: "sistema ADAS de frenada automática" },
            { term_es: "frenada a fondo autónoma", term_ru: "самостоятельное торможение в пол", context: "frenada de máxima potencia sin pisar el pedal" },
            { term_es: "colisión inminente", term_ru: "неминуемое столкновение", context: "choque seguro si no se frena" },
            { term_es: "alerta acústica y visual", term_ru: "звуковой и световой сигнал тревоги", context: "primer aviso al conductor" }
        ]
    },
    {
        id: "T13_S37",
        section_num: 10,
        source_text_es: "El Asistente Inteligente de Velocidad (ISA, Intelligent Speed Assistance) reconoce las señales de limitación de velocidad mediante cámaras frontales y mapas de navegación GPS, advirtiendo al conductor si sobrepasa el límite legal de la vía y regulando suavemente la potencia del acelerador.",
        translation_ru: "Интеллектуальный ассистент контроля скорости (ISA, Intelligent Speed Assistance) распознает знаки ограничения скорости с помощью фронтальных камер и карт GPS, предупреждая водителя о превышении разрешенного лимита дороги и мягко ограничивая подачу мощности акселератором.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('El Asistente Inteligente de Velocidad ISA') + Medios de captación ('reconoce señales mediante cámaras y mapas GPS...') + Acciones directas ('advirtiendo al conductor si sobrepasa el límite... y regulando suavemente la potencia del acelerador')",
            deontic_modality: "Definición técnica de asistente de cumplimiento de velocidad",
            modality_markers: ["asistente inteligente de velocidad ISA", "advirtiendo si sobrepasa el límite"],
            target_subjects: ["conductores", "vehículos"],
            conditions_and_exceptions: "El conductor siempre puede anular o sobrepasar el sistema pisando con decisión el acelerador.",
            legal_consequences: "Evita multas por despiste y adecua automáticamente la velocidad a los tramos de la carretera."
        },
        key_vocabulary: [
            { term_es: "Asistente Inteligente de Velocidad (ISA)", term_ru: "интеллектуальный ассистент скорости (ISA)", context: "sistema ADAS de lectura de señales" },
            { term_es: "cámaras de reconocimiento", term_ru: "камеры распознавания знаков", context: "sensores ópticos del parabrisas" },
            { term_es: "límite legal vigente", term_ru: "действующий законный скоростной режим", context: "velocidad máxima de la vía" },
            { term_es: "desactivación por aceleración", term_ru: "пересиливание нажатием на газ", context: "posibilidad del conductor de superar el límite" }
        ]
    },
    {
        id: "T13_S38",
        section_num: 10,
        source_text_es: "El Detector de Fatiga y Somnolencia evalúa de forma continuada los patrones de dirección, las correcciones bruscas de volante y el parpadeo del conductor, mostrando en el cuadro de instrumentos el icono de una taza de café humeante y emitiendo una señal sonora para instar a realizar una pausa inmediata.",
        translation_ru: "Детектор усталости и сонливости непрерывно оценивает паттерны руления, резкие подруливания и частоту моргания глаз водителя, выводя на приборную панель значок чашки дымящегося кофе и подавая звуковой сигнал с рекомендацией немедленно сделать перерыв на отдых.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('El Detector de Fatiga y Somnolencia') + Verbo evaluador ('evalúa de forma continuada los patrones de dirección, correcciones y parpadeo...') + Acciones de advertencia ('mostrando en el cuadro el icono de una taza de café y emitiendo señal sonora...') + Finalidad de descanso",
            deontic_modality: "Definición del sistema ADAS de detección del estado psicofísico",
            modality_markers: ["evalúa de forma continuada", "icono de una taza de café", "instar a realizar una pausa"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Suele alertar también automáticamente cuando se superan dos horas consecutivas de conducción sin parar.",
            legal_consequences: "Previene la causa de hasta un 30% de los accidentes mortales en autopista debidos a somnolencia."
        },
        key_vocabulary: [
            { term_es: "detector de fatiga", term_ru: "детектор усталости и сонливости", context: "sistema ADAS de alerta de cansancio" },
            { term_es: "icono de taza de café", term_ru: "пиктограмма чашки кофе", context: "símbolo universal de aviso de descanso" },
            { term_es: "patrones de dirección", term_ru: "паттерны движений руля", context: "análisis de microcorrecciones anómalas" },
            { term_es: "pausa obligada cada 2 horas", term_ru: "перерыв каждые 2 часа", context: "regla de descanso recomendada por DGT" }
        ]
    }
];

const quizBank = [
    // Section 1: Principios de conducción preventiva y técnica de visión (Q01-Q05)
    {
        id: "quiz_t13_s01",
        statement_id: "T13_S01",
        section_num: 1,
        question_es: "¿Cuál es el objetivo primordial de la conducción preventiva o defensiva?",
        question_ru: "Какова основная цель защитного (превентивного) вождения?",
        options_es: [
            "Anticipar con tiempo suficiente los posibles peligros derivados del entorno o del comportamiento ajeno para evitar el accidente.",
            "Llegar al destino en el menor tiempo posible circulando siempre por el carril izquierdo.",
            "Obligar a los demás conductores a frenar mediante maniobras intimidatorias en los cruces."
        ],
        options_ru: [
            "Заблаговременно предвидеть возможные опасности дорожной обстановки или поведения других участников, чтобы избежать ДТП.",
            "Добраться до пункта назначения за минимальное время, двигаясь всегда по левой полосе.",
            "Вынуждать других водителей тормозить с помощью устрашающих маневров на перекрестках."
        ],
        correct_index: 0,
        explanation_es: "La conducción preventiva se fundamenta en la anticipación activa de los peligros del tráfico para tener margen de reacción y no depender de la suerte.",
        explanation_ru: "Главная цель защитного вождения — предвидеть опасность заранее и реагировать вовремя, исключая фактор неожиданности.",
        trap_warning: "Защитное вождение — это предвидение и безопасность, а не скорость или агрессия!",
        linguistic_focus: "Conducción preventiva: anticipar peligros y adaptar el comportamiento para evitar siniestros.",
        vocabulary_hints: [
            { word: "conducción preventiva", ru: "защитное вождение" },
            { word: "anticipar peligros", ru: "предвидеть опасности" }
        ]
    },
    {
        id: "quiz_t13_s02",
        statement_id: "T13_S02",
        section_num: 1,
        question_es: "Dentro de las técnicas de visión de la conducción preventiva, ¿hacia dónde debe dirigir preferentemente la mirada el conductor?",
        question_ru: "В рамках техники обзора при защитном вождении, куда водитель должен преимущественно направлять взгляд?",
        options_es: [
            "Exclusivamente hacia el parachoques trasero del vehículo que circula inmediatamente delante.",
            "Hacia el horizonte a lo lejos, anticipando el espacio donde estará el vehículo en los próximos 15 a 20 segundos.",
            "Hacia el arcén derecho fijando la vista en las líneas continuas pintadas en el suelo."
        ],
        options_ru: [
            "Исключительно на задний бампер автомобиля, едущего непосредственно впереди.",
            "Вдаль к горизонту, охватывая пространство, где автомобиль окажется в ближайшие 15–20 секунд.",
            "На правую обочину, неотрывно глядя на сплошную белую линию разметки."
        ],
        correct_index: 1,
        explanation_es: "Mirar a lo lejos (15 a 20 segundos hacia adelante) permite ver retenciones, peatones y curvas con antelación, dando tiempo a frenar con suavidad.",
        explanation_ru: "Правило DGT: смотреть вдаль на 15–20 секунд вперед, а не утыкаться взглядом в бампер передней машины!",
        trap_warning: "Ловушка: никогда не фиксируйте взгляд только на машине впереди — смотрите на 15–20 секунд вперед!",
        linguistic_focus: "Técnica de visión: mirar a lo lejos (15-20 segundos hacia adelante).",
        vocabulary_hints: [
            { word: "mirar a lo lejos", ru: "смотреть вдаль" },
            { word: "15 a 20 segundos", ru: "15–20 секунд вперед" }
        ]
    },
    {
        id: "quiz_t13_s03",
        statement_id: "T13_S03",
        section_num: 1,
        question_es: "¿Con qué frecuencia aproximada debe observar los retrovisores un conductor mientras circula por una vía urbana congestionada?",
        question_ru: "С какой примерной частотой водитель должен контролировать зеркала при движении по загруженной городской улице?",
        options_es: [
            "Una vez cada diez minutos o solo al llegar a un estacionamiento.",
            "Únicamente si la policía de tráfico hace sonar su sirena de emergencia.",
            "Con gran frecuencia, de forma aproximada cada 5 a 10 segundos y siempre antes de frenar o maniobrar."
        ],
        options_ru: [
            "Один раз в десять минут или только при заезде на парковку.",
            "Только если полиция включит сирену экстренных служб.",
            "Очень часто — примерно каждые 5–10 секунд и обязательно перед любым торможением или маневром."
        ],
        correct_index: 2,
        explanation_es: "En ciudad el entorno es muy dinámico (motos, peatones, bicis). Se deben mirar los espejos cada 5-10 segundos y antes de cualquier frenada.",
        explanation_ru: "В городе зеркала проверяют каждые 5–10 секунд (на трассе каждые 10–15 секунд), и ВСЕГДА перед торможением!",
        trap_warning: "Частота зеркал: в городе каждые 5–10 секунд; на трассе каждые 10–15 секунд!",
        linguistic_focus: "Retrovisores en ciudad: consultar cada 5 a 10 segundos y antes de frenar.",
        vocabulary_hints: [
            { word: "cada 5 a 10 segundos", ru: "каждые 5–10 секунд" },
            { word: "vía urbana congestionada", ru: "загруженная городская улица" }
        ]
    },
    {
        id: "quiz_t13_s04",
        statement_id: "T13_S04",
        section_num: 1,
        question_es: "Al acercarse a una intersección o paso de peatones, ¿cómo debe aplicar el conductor la técnica de barrido visual?",
        question_ru: "При приближении к перекрестку или пешеходному переходу, как водитель должен применять технику визуального сканирования?",
        options_es: [
            "Mover los ojos y la cabeza explorando ampliamente los laterales de izquierda a derecha antes de alcanzar el cruce.",
            "Clavar la mirada fijamente al frente sin mover los ojos bajo ningún concepto.",
            "Cerrar los ojos durante dos segundos para descansar de la fatiga lumínica."
        ],
        options_ru: [
            "Поворачивать глаза и голову, широко осматривая стороны слева направо до выезда на пересечение.",
            "Смотреть строго прямо перед собой, ни в коем случае не двигая глазами.",
            "Закрыть глаза на две секунды для отдыха от яркого света."
        ],
        correct_index: 0,
        explanation_es: "El barrido visual implica mover ojos y cabeza para ver de izquierda a derecha y detectar peatones ocultos tras coches o vehículos en calles transversales.",
        explanation_ru: "Перед перекрестком и переходами обязательно сканируют стороны слева направо, поворачивая глаза и голову.",
        trap_warning: "Не застывайте взглядом: делайте активный barrido visual de izquierda a derecha!",
        linguistic_focus: "Barrido visual: de izquierda a derecha antes de alcanzar la intersección.",
        vocabulary_hints: [
            { word: "barrido visual", ru: "визуальный осмотр" },
            { word: "de izquierda a derecha", ru: "слева направо" }
        ]
    },
    {
        id: "quiz_t13_s05",
        statement_id: "T13_S05",
        section_num: 1,
        question_es: "¿Qué peligroso efecto perceptivo provoca fijar la mirada rígidamente en un solo punto cercano al circular a alta velocidad?",
        question_ru: "Какой опасный зрительный эффект вызывает неподвижный взгляд в одну точку при движении на высокой скорости?",
        options_es: [
            "Produce visión telescópica nocturna que permite ver en la oscuridad total.",
            "Provoca el efecto túnel, estrechando el campo visual periférico e impidiendo percibir peligros procedentes de los laterales.",
            "Aumenta la agudeza visual periférica hasta los 180 grados de amplitud."
        ],
        options_ru: [
            "Создает ночное телескопическое зрение для видения в полной темноте.",
            "Вызывает эффект туннельного зрения, сужая периферический обзор и мешая заметить боковые опасности.",
            "Увеличивает периферическую резкость зрения до 180 градусов."
        ],
        correct_index: 1,
        explanation_es: "El efecto túnel estrecha el ángulo de visión con la velocidad (de 110º a menos de 30º a 130 km/h), haciendo invisibles las señales y peatones de los laterales.",
        explanation_ru: "Эффект туннельного зрения (efecto túnel) сжимает угол обзора на скорости: боковые опасности просто перестают восприниматься мозгом.",
        trap_warning: "Скорость сужает поле зрения — это 'efecto túnel'!",
        linguistic_focus: "Efecto túnel: estrechamiento del campo visual periférico con el aumento de velocidad.",
        vocabulary_hints: [
            { word: "efecto túnel", ru: "туннельное зрение" },
            { word: "campo visual periférico", ru: "периферическое поле зрения" }
        ]
    },

    // Section 2: Técnicas de anticipación y desconfianza (Q06-Q09)
    {
        id: "quiz_t13_s06",
        statement_id: "T13_S06",
        section_num: 2,
        question_es: "En la conducción preventiva, ¿en qué consiste la regla de anticipación basada en el principio de desconfianza?",
        question_ru: "В защитном вождении, в чем заключается правило предвидения, основанное на принципе здорового недоверия?",
        options_es: [
            "En confiar ciegamente en que todos los conductores cumplirán rigurosamente el código de circulación.",
            "En acelerar siempre el primero en los semáforos verdes sin mirar a los lados.",
            "En prever que los otros conductores o peatones pueden cometer fallos o infracciones imprevistas, preparando de antemano una vía de escape."
        ],
        options_ru: [
            "В слепом доверии тому, что все водители безупречно соблюдают правила дорожного движения.",
            "В стремлении всегда первым сорваться со светофора на зеленый свет, не глядя по сторонам.",
            "В предположении, что другие водители или пешеходы могут ошибиться или нарушить правила, готовя заранее путь уклонения."
        ],
        correct_index: 2,
        explanation_es: "El principio de desconfianza implica esperar lo inesperado: no asumir que el otro cederá el paso y tener siempre un hueco o plan de frenada preparado.",
        explanation_ru: "Принцип здорового недоверия: исходить из того, что другие могут ошибиться (проехать на красный, шагнуть под колеса), и иметь путь отхода.",
        trap_warning: "Никогда не надейтесь слепо на правоту — всегда просчитывайте чужую ошибку и путь отхода (vía de escape)!",
        linguistic_focus: "Principio de desconfianza: prever errores ajenos y preparar una vía de escape.",
        vocabulary_hints: [
            { word: "principio de desconfianza", ru: "принцип здорового недоверия" },
            { word: "vía de escape", ru: "путь уклонения" }
        ]
    },
    {
        id: "quiz_t13_s07",
        statement_id: "T13_S07",
        section_num: 2,
        question_es: "¿Qué medida activa de comunicación debe aplicar el conductor para facilitar la anticipación de los usuarios que le siguen?",
        question_ru: "Какую активную меру предупреждения должен применять водитель, чтобы помочь сзади едущим заранее понять его действия?",
        options_es: [
            "Señalizar con suficiente antelación cualquier maniobra mediante los intermitentes y las luces de freno.",
            "Tocar el claxon de forma continua durante todo el recorrido.",
            "Hacer señales con la mano sacando el brazo por la ventanilla únicamente después de iniciar el giro."
        ],
        options_ru: [
            "Заблаговременно сигнализировать о любом маневре с помощью указателей поворота и стоп-сигналов.",
            "Непрерывно сигналить клаксоном на протяжении всей поездки.",
            "Подавать сигналы рукой из окна только после того, как поворот уже начат."
        ],
        correct_index: 0,
        explanation_es: "La comunicación óptica mediante intermitentes y toques suaves de freno permite a los coches que vienen detrás anticipar nuestra deceleración sin sorpresa.",
        explanation_ru: "Включение поворотников заранее и легкие касания тормоза дают сзади едущим время плавно сбросить скорость.",
        trap_warning: "Поворотники включают ДО начала маневра (con suficiente antelación), а не во время поворота!",
        linguistic_focus: "Comunicación activa: señalizar con suficiente antelación con intermitentes y luces de freno.",
        vocabulary_hints: [
            { word: "suficiente antelación", ru: "достаточная заблаговременность" },
            { word: "intermitentes", ru: "указатели поворота" }
        ]
    },
    {
        id: "quiz_t13_s08",
        statement_id: "T13_S08",
        section_num: 2,
        question_es: "Si advertimos la presencia de un grupo de niños jugando en la acera junto a la calzada, ¿cuál es la conducta preventiva más adecuada?",
        question_ru: "Если мы видим группу детей, играющих на тротуаре у края дороги, каково самое грамотное превентивное действие?",
        options_es: [
            "Tocar el claxon para asustarles y acelerar para pasar deprisa.",
            "Moderar sensiblemente la velocidad y colocar el pie sobre el pedal de freno sin presionarlo aún, reduciendo el tiempo de reacción ante un posible tropiezo.",
            "Cerrar los retrovisores y continuar a la velocidad máxima permitida."
        ],
        options_ru: [
            "Посигналить, чтобы напугать их, и прибавить газ, чтобы проехать быстрее.",
            "Заметно снизить скорость и занести ногу над педалью тормоза, не нажимая её, сокращая время реакции на случай их выбегания на дорогу.",
            "Сложить зеркала и продолжать движение на максимально разрешенной скорости."
        ],
        correct_index: 1,
        explanation_es: "Llevar el pie suspendido sobre el freno elimina los 0,75 segundos del tiempo de traslado del pie, ahorrando metros vitales si un niño invade la calzada.",
        explanation_ru: "Занесение ноги над педалью тормоза убирает время на перенос ноги и спасает жизнь, если ребенок неожиданно шагнет на дорогу.",
        trap_warning: "Рядом с детьми: сбросить газ и держать ногу НАД педалью тормоза наготове!",
        linguistic_focus: "Usuarios vulnerables: pie suspendido sobre el freno para suprimir el tiempo de reacción.",
        vocabulary_hints: [
            { word: "pie sobre el freno", ru: "нога над педалью тормоза" },
            { word: "reducir tiempo de reacción", ru: "сократить время реакции" }
        ]
    },
    {
        id: "quiz_t13_s09",
        statement_id: "T13_S09",
        section_num: 2,
        question_es: "¿Cómo se debe actuar preventivamente si un vehículo en sentido contrario invade parcialmente nuestro carril en una carretera convencional?",
        question_ru: "Как действовать превентивно, если встречный автомобиль частично выезжает на нашу полосу на обычной дороге?",
        options_es: [
            "Invadir a su vez el carril contrario para esquivarlo por la izquierda.",
            "Acelerar a fondo para intentar cruzar antes de que alcance nuestra posición.",
            "Ceñirse todo lo posible al borde derecho de la calzada, frenar progresivamente y advertir del peligro mediante ráfagas o claxon."
        ],
        options_ru: [
            "Выехать на встречную полосу, чтобы объехать его слева.",
            "Нажать газ в пол в попытке проскочить раньше, чем он доедет до нас.",
            "Максимально прижаться к правому краю своей проезжей части, плавно тормозить и предупредить об опасности миганием фар или клаксоном."
        ],
        correct_index: 2,
        explanation_es: "Ante una invasión contraria, ceñirse a la derecha abre espacio y frena progresivamente. Nunca esquivar por la izquierda, pues chocaríamos si el otro rectifica.",
        explanation_ru: "При встречном разъезде: только вправо к обочине и тормозить! Уклоняться влево на встречку смертельно опасно.",
        trap_warning: "При встречной опасности ВСЕГДА прижимайтесь ВПРАВО (ceñirse al borde derecho)!",
        linguistic_focus: "Invasión contraria: ceñirse a la derecha, frenar progresivamente y avisar con ráfagas.",
        vocabulary_hints: [
            { word: "ceñirse a la derecha", ru: "прижаться вправо" },
            { word: "frenar progresivamente", ru: "плавно тормозить" }
        ]
    },

    // Section 3: Gestión del espacio frontal: regla de 2 segundos (Q10-Q13)
    {
        id: "quiz_t13_s10",
        statement_id: "T13_S10",
        section_num: 3,
        question_es: "¿En qué consiste y cuánto dura la distancia frontal mínima de seguridad en condiciones climatológicas idóneas según la regla práctica recomendada por la DGT?",
        question_ru: "В чем заключается и сколько составляет минимальная безопасная дистанция спереди в идеальных условиях по правилу DGT?",
        options_es: [
            "La regla de los dos segundos: el tiempo transcurrido desde que el vehículo precedente rebasa un punto fijo hasta que lo alcanza el nuestro debe ser de al menos 2 segundos.",
            "La regla de los diez metros exactos, independientemente de que se circule a 20 o a 120 km/h.",
            "Basta con dejar medio segundo para poder leer la matrícula del vehículo precedente."
        ],
        options_ru: [
            "Правило двух секунд: время от проезда впереди идущим автомобилем ориентира до нашего проезда должно составлять не менее 2 секунд.",
            "Правило десяти метров ровно, независимо от скорости (что на 20, что на 120 км/ч).",
            "Достаточно оставить полсекунды, чтобы свободно читать номерной знак передней машины."
        ],
        correct_index: 0,
        explanation_es: "En condiciones idóneas (seco, visibilidad perfecta) la distancia mínima frontal de seguridad equivale a un intervalo temporal de al menos dos segundos.",
        explanation_ru: "В хорошую погоду минимальная безопасная дистанция — ровно 2 секунды (regla de los 2 segundos: 1001, 1002).",
        trap_warning: "Дистанция в секундах автоматически масштабируется со скоростью: 2 секунды на сухом асфальте!",
        linguistic_focus: "Regla de los 2 segundos: intervalo temporal mínimo frontal en condiciones óptimas.",
        vocabulary_hints: [
            { word: "regla de los 2 segundos", ru: "правило двух секунд" },
            { word: "punto de referencia fijo", ru: "неподвижный ориентир" }
        ]
    },
    {
        id: "quiz_t13_s11",
        statement_id: "T13_S11",
        section_num: 3,
        question_es: "Si comienza a llover con intensidad y el pavimento se encuentra mojado, ¿cómo debe ajustarse la distancia frontal de seguridad con el vehículo precedente?",
        question_ru: "Если начался сильный дождь и асфальт мокрый, как следует скорректировать безопасную дистанцию спереди?",
        options_es: [
            "Reducirla a un segundo para que el limpiaparabrisas no se sobrecargue con el agua del asfalto.",
            "Debe incrementarse al menos a 3 o 4 segundos para compensar el mayor espacio de frenado y el riesgo de aquaplaning.",
            "Mantener exactamente medio segundo apagando las luces para ahorrar energía."
        ],
        options_ru: [
            "Уменьшить до одной секунды, чтобы брызги не заливали лобовое стекло.",
            "Увеличить как минимум до 3 или 4 секунд для компенсации возросшего тормозного пути и риска аквапланирования.",
            "Держать ровно полсекунды, выключив фары для экономии энергии."
        ],
        correct_index: 1,
        explanation_es: "Con asfalto mojado la distancia de frenado puede duplicarse; por ello, la distancia de seguridad debe elevarse a 3 o 4 segundos como mínimo.",
        explanation_ru: "В дождь и на мокрой дороге тормозной путь вырастает вдвое, поэтому дистанцию увеличивают до 3–4 секунд!",
        trap_warning: "На мокром асфальте: увеличивать дистанцию до 3–4 секунд (en mojado: 3-4 segundos)!",
        linguistic_focus: "Calzada mojada: ampliar la distancia de seguridad a 3 o 4 segundos.",
        vocabulary_hints: [
            { word: "pavimento mojado", ru: "мокрый асфальт" },
            { word: "3 o 4 segundos", ru: "3 или 4 секунды" }
        ]
    },
    {
        id: "quiz_t13_s12",
        statement_id: "T13_S12",
        section_num: 3,
        question_es: "Si advertimos por el retrovisor que un vehículo circula pegado de forma peligrosa e insistente a nuestra parte trasera, ¿cómo debemos gestionar el espacio?",
        question_ru: "Если в зеркало видно, что сзади идущий автомобиль опасно и упорно «висит на хвосте», как правильно управлять пространством?",
        options_es: [
            "Frenar de golpe para asustarle y obligarle a mantener la distancia reglamentaria.",
            "Poner las luces antiniebla traseras e insultarle sacando la mano por la ventanilla.",
            "Aumentar la distancia de seguridad con el vehículo que llevamos delante para disponer de margen para frenar con gran suavidad y facilitar que nos adelante."
        ],
        options_ru: [
            "Резко ударить по тормозам, чтобы проучить его и заставить держать дистанцию.",
            "Включить задние противотуманки и ругаться, высунув руку в окно.",
            "Увеличить дистанцию до впереди идущего автомобиля, чтобы иметь запас для максимально плавного торможения и облегчить ему обгон."
        ],
        correct_index: 2,
        explanation_es: "Si alguien nos acosa por detrás, frenar de golpe es una temeridad que provocará que nos embista. La técnica correcta es ampliar el hueco delantero para frenar muy suavemente y dejarle pasar.",
        explanation_ru: "Классическая ловушка DGT: если сзади жмут, увеличьте дистанцию СПЕРЕДИ! Это позволит тормозить плавно без риска удара в спину.",
        trap_warning: "Никогда не тормозите резко назло сзади идущему — увеличьте дистанцию спереди (aumentar distancia delantera)!",
        linguistic_focus: "Vehículo pegado detrás: aumentar distancia delantera y facilitar el adelantamiento.",
        vocabulary_hints: [
            { word: "vehículo pegado detrás", ru: "автомобиль, прижавшийся сзади" },
            { word: "aumentar distancia delantera", ru: "увеличить дистанцию спереди" }
        ]
    },
    {
        id: "quiz_t13_s13",
        statement_id: "T13_S13",
        section_num: 3,
        question_es: "Al detenernos en una caravana o semáforo detrás de otro turismo, ¿qué referencia visual garantiza una distancia de seguridad suficiente?",
        question_ru: "При остановке в пробке или на светофоре за другой машиной, какой визуальный ориентир гарантирует безопасную дистанцию?",
        options_es: [
            "Detenerse a una distancia que permita ver perfectamente las ruedas traseras del vehículo precedente apoyadas sobre el suelo.",
            "Acercarse hasta que los parachoques hagan contacto físico para no dejar huecos libres en el carril.",
            "Pegarse tanto que no se pueda ver la matrícula del coche de delante."
        ],
        options_ru: [
            "Остановиться на расстоянии, позволяющем четко видеть задние колеса переднего автомобиля, стоящими на асфальте.",
            "Подъехать вплотную до касания бамперами, чтобы не оставлять зазоров в полосе.",
            "Прижаться так близко, чтобы не было видно номерного знака передней машины."
        ],
        correct_index: 0,
        explanation_es: "Ver las ruedas traseras del coche de delante apoyadas en el asfalto asegura unos 2-3 metros de margen para maniobrar si se avería y evita que nos aplasten en un golpe por detrás.",
        explanation_ru: "Золотое правило остановки: вы должны видеть задние колеса впереди стоящей машины на асфальте (около 2–3 метров дистанции).",
        trap_warning: "В очереди на светофоре останавливайтесь так, чтобы видеть задние колеса переднего автомобиля!",
        linguistic_focus: "Detención en semáforo: ver ruedas traseras del vehículo precedente apoyadas en el suelo.",
        vocabulary_hints: [
            { word: "ruedas traseras apoyadas", ru: "задние колеса на асфальте" },
            { word: "margen de seguridad", ru: "запас безопасности" }
        ]
    },

    // Section 4: Gestión del espacio trasero, lateral y detenciones (Q14-Q17)
    {
        id: "quiz_t13_s14",
        statement_id: "T13_S14",
        section_num: 4,
        question_es: "¿Cómo se define técnicamente la 'distancia de detención' o 'distancia de parada técnica' de un vehículo?",
        question_ru: "Как технически определяется «остановочный путь» (distancia de detención) транспортного средства?",
        options_es: [
            "Es únicamente la distancia que recorre el coche desde que las pastillas tocan los discos de freno.",
            "Es la distancia total que recorre el vehículo desde que el conductor percibe el peligro hasta que se detiene por completo (reacción + frenado).",
            "Es la longitud física del vehículo multiplicada por el número de ocupantes."
        ],
        options_ru: [
            "Это исключительно расстояние с момента касания колодками тормозных дисков.",
            "Это полное расстояние, проходимое машиной от момента обнаружения опасности до полной остановки (путь реакции + тормозной путь).",
            "Это физическая длина автомобиля, умноженная на количество пассажиров."
        ],
        correct_index: 1,
        explanation_es: "Distancia de detención total = Distancia recorrida durante el tiempo de reacción + Distancia de frenado sobre el asfalto.",
        explanation_ru: "Остановочный путь = путь реакции водителя + чистый тормозной путь машины.",
        trap_warning: "Не путайте дистанцию торможения (distancia de frenado) с полной дистанцией остановки (distancia de detención)!",
        linguistic_focus: "Distancia de detención = distancia de reacción + distancia de frenado.",
        vocabulary_hints: [
            { word: "distancia de detención", ru: "остановочный путь" },
            { word: "reacción + frenado", ru: "реакция + торможение" }
        ]
    },
    {
        id: "quiz_t13_s15",
        statement_id: "T13_S15",
        section_num: 4,
        question_es: "En el contexto de la conducción preventiva, ¿qué se entiende por mantener un 'colchón de seguridad'?",
        question_ru: "В контексте защитного вождения, что понимается под сохранением «подушки безопасности» (colchón de seguridad)?",
        options_es: [
            "Llevar cojines de espuma en los asientos para amortiguar los baches.",
            "Conducir exclusivamente pegado a la mediana de hormigón en autovías.",
            "Mantener suficiente espacio libre alrededor de todo el perímetro del vehículo (delante, detrás y a los lados) que sirva como zona de escape ante una emergencia."
        ],
        options_ru: [
            "Возить поролоновые подушки на сиденьях для мягкости на кочках.",
            "Ехать исключительно вплотную к бетонному отбойнику на трассе.",
            "Сохранять достаточно свободного пространства по всему периметру машины (спереди, сзади и по бокам) как зону уклонения при ЧП."
        ],
        correct_index: 2,
        explanation_es: "El 'colchón de seguridad' es el perímetro libre que rodea al coche. Permite tener siempre un hueco donde esquivar un peligro si alguien frena o se cruza.",
        explanation_ru: "«Подушка безопасности» (colchón de seguridad) — это свободное пространство вокруг всей машины (спереди, сзади, по бокам), готовое стать зоной спасения.",
        trap_warning: "Colchón de seguridad — это свободное пространство вокруг машины, а не надувная подушка в салоне!",
        linguistic_focus: "Colchón de seguridad: espacio libre perimetral alrededor del vehículo como zona de escape.",
        vocabulary_hints: [
            { word: "colchón de seguridad", ru: "пространственный буфер" },
            { word: "zona de escape", ru: "зона для маневра" }
        ]
    },
    {
        id: "quiz_t13_s16",
        statement_id: "T13_S16",
        section_num: 4,
        question_es: "¿Por qué desaconseja la conducción preventiva circular en paralelo prolongado junto a otro vehículo en vías de varios carriles?",
        question_ru: "Почему защитное вождение не рекомендует долго ехать бок о бок с другим автомобилем на многополосных дорогах?",
        options_es: [
            "Porque podemos permanecer en su ángulo muerto lateral, arriesgándonos a que realice un cambio de carril sin advertir nuestra presencia.",
            "Porque la radio de ambos vehículos sufriría interferencias electromagnéticas graves.",
            "Porque la Guardia Civil multa automáticamente a los coches que viajan emparejados."
        ],
        options_ru: [
            "Потому что мы можем оказаться в его слепой зоне, рискуя попасть под удар, если он начнет перестраиваться не глядя.",
            "Потому что радиоприемники обеих машин создадут электромагнитные помехи.",
            "Потому что полиция штрафует любые автомобили, едущие парой."
        ],
        correct_index: 0,
        explanation_es: "Circular en paralelo nos sitúa en el ángulo muerto de los retrovisores del otro vehículo. Se debe acelerar o decelerar para no permanecer en su punto ciego.",
        explanation_ru: "Езда бок о бок опасна тем, что вы попадаете в слепую зону зеркал соседа. Либо опередите его, либо отстаньте!",
        trap_warning: "Не висите в слепой зоне соседа — избегайте длительной параллельной езды!",
        linguistic_focus: "Circular en paralelo: riesgo de permanecer en el ángulo muerto ajeno.",
        vocabulary_hints: [
            { word: "circular en paralelo", ru: "ехать параллельно бок о бок" },
            { word: "ángulo muerto", ru: "слепая/мертвая зона" }
        ]
    },
    {
        id: "quiz_t13_s17",
        statement_id: "T13_S17",
        section_num: 4,
        question_es: "Al circular junto a una hilera de coches estacionados en una calle urbana, ¿qué precaución preventiva de espacio debe adoptarse?",
        question_ru: "При проезде вдоль ряда припаркованных машин на городской улице, какую меру предосторожности следует соблюдать?",
        options_es: [
            "Pegarse al máximo a los espejos de los coches aparcados para dejar libre el centro de la calle.",
            "Guardar una separación lateral prudencial (al menos un metro) y moderar la velocidad previendo la apertura súbita de una puerta o la irrupción de un peatón.",
            "Tocar el claxon cada cinco metros para que los ocupantes cierren los pestillos."
        ],
        options_ru: [
            "Прижиматься вплотную к зеркалам припаркованных машин, освобождая середину улицы.",
            "Держать безопасный боковой интервал (не менее метра) и снизить скорость, предвидя внезапное открытие двери или выход пешехода.",
            "Сигналить каждые 5 метров, чтобы люди заперли замки изнутри."
        ],
        correct_index: 1,
        explanation_es: "Dejar al menos 1 metro de distancia lateral respecto a los coches aparcados evita colisionar si alguien abre una puerta sin mirar o si un peatón cruza entre coches.",
        explanation_ru: "Боковой интервал не менее 1 метра защищает от внезапно распахнутой двери и выскочившего из-за машин пешехода.",
        trap_warning: "Около припаркованных машин держите боковой интервал не менее 1 метра!",
        linguistic_focus: "Vehículos estacionados: margen lateral de al menos un metro ante puertas y peatones.",
        vocabulary_hints: [
            { word: "separación lateral", ru: "боковой интервал" },
            { word: "apertura súbita de puerta", ru: "внезапное открытие двери" }
        ]
    },

    // Section 5: Conducción eficiente: ventajas y arranque del motor (Q18-Q21)
    {
        id: "quiz_t13_s18",
        statement_id: "T13_S18",
        section_num: 5,
        question_es: "¿Cuáles son las ventajas demostradas que reporta la práctica habitual de la conducción eficiente o ecológica?",
        question_ru: "Каковы доказанные преимущества регулярной практики экологичного (эффективного) вождения?",
        options_es: [
            "Permite duplicar la velocidad máxima legal del vehículo sin riesgo de sanción.",
            "Hace innecesario renovar el seguro obligatorio del automóvil.",
            "Reduce el gasto de carburante entre un 15% y un 20%, disminuye las emisiones contaminantes y el ruido, y reduce el desgaste mecánico y el estrés."
        ],
        options_ru: [
            "Позволяет удваивать скорость без штрафов.",
            "Делает ненужной покупку обязательной страховки.",
            "Снижает расход топлива на 15–20%, уменьшает вредные выбросы и шум, а также снижает износ деталей и уровень стресса."
        ],
        correct_index: 2,
        explanation_es: "La conducción eficiente ahorra un 15-20% de carburante, reduce emisiones de CO2 y desgastes mecánicos, aumentando la tranquilidad del viaje.",
        explanation_ru: "Эко-вождение дает реальную экономию топлива 15–20%, снижает токсичность выхлопа, бережет колодки и снижает стресс.",
        trap_warning: "Цифра экономии DGT: от 15% до 20% снижения расхода топлива!",
        linguistic_focus: "Conducción eficiente: ahorro de carburante (15-20%), menos emisiones y menor desgaste.",
        vocabulary_hints: [
            { word: "conducción eficiente", ru: "эффективное вождение" },
            { word: "ahorro de carburante", ru: "экономия топлива" }
        ]
    },
    {
        id: "quiz_t13_s19",
        statement_id: "T13_S19",
        section_num: 5,
        question_es: "En los automóviles modernos con sistema de inyección electrónica, ¿cómo se debe arrancar el motor térmico?",
        question_ru: "В современных автомобилях с электронным впрыском, как следует производить запуск двигателя?",
        options_es: [
            "Sin pisar en ningún momento el pedal del acelerador, dejando que el sistema electrónico gestione la inyección.",
            "Pisando a fondo el acelerador para cebar la bomba de gasolina.",
            "Bombeando repetidamente el acelerador con el contacto puesto."
        ],
        options_ru: [
            "Ни в коем случае не нажимая на педаль газа: электронная система сама управляет впрыском.",
            "Выжав газ до упора, чтобы наполнить бензонасос.",
            "Многократно накачивая педаль газа при включенном зажигании."
        ],
        correct_index: 0,
        explanation_es: "Los motores modernos regulan la mezcla por centralita. Pisar el acelerador al arrancar solo malgasta combustible y contamina sin aportar nada.",
        explanation_ru: "В современных машинах запуск мотора производится СТРОГО БЕЗ НАЖАТИЯ НА ГАЗ!",
        trap_warning: "Никогда не нажимайте на педаль газа при запуске современного автомобиля!",
        linguistic_focus: "Arranque moderno: sin pisar el acelerador bajo ningún concepto.",
        vocabulary_hints: [
            { word: "sin pisar el acelerador", ru: "не нажимая на газ" },
            { word: "inyección electrónica", ru: "электронный впрыск" }
        ]
    },
    {
        id: "quiz_t13_s20",
        statement_id: "T13_S20",
        section_num: 5,
        question_es: "¿Qué diferencia existe en la puesta en marcha de un motor diésel frente a uno de gasolina según la técnica de conducción eficiente?",
        question_ru: "В чем разница при начале движения на дизельном двигателе по сравнению с бензиновым по правилам эко-вождения?",
        options_es: [
            "En gasolina se debe esperar media hora al ralentí y en diésel se arranca acelerando a fondo.",
            "En gasolina se inicia la marcha de inmediato; en diésel conviene esperar 3-5 segundos antes de avanzar para asegurar la lubricación del turbo.",
            "No existe ninguna diferencia; en ambos se debe empujar el coche manualmente en la rampa."
        ],
        options_ru: [
            "На бензине надо греть полчаса на холостых, а на дизеле трогаться с газом в пол.",
            "На бензине трогаются сразу после пуска; на дизеле рекомендуется подождать 3–5 секунд на холостых для смазки турбины.",
            "Никакой разницы нет, в обоих случаях машину надо толкать вручную."
        ],
        correct_index: 1,
        explanation_es: "En gasolina se avanza al instante. En diésel con turbo, esperar 3-5 segundos al ralentí garantiza que el aceite llegue al eje de la turbina antes de exigirle esfuerzo.",
        explanation_ru: "На бензиновом авто трогаются сразу плавно. На дизеле ждут 3–5 секунд, чтобы масло дошло до турбины.",
        trap_warning: "Бензин: сразу плавно в путь. Дизель: подождать 3–5 секунд для смазки турбины!",
        linguistic_focus: "Inicio de marcha: inmediato en gasolina; esperar 3-5 s en diésel por el turbo.",
        vocabulary_hints: [
            { word: "iniciar de inmediato", ru: "начинать сразу" },
            { word: "esperar 3-5 segundos", ru: "подождать 3–5 секунд" }
        ]
    },
    {
        id: "quiz_t13_s21",
        statement_id: "T13_S21",
        section_num: 5,
        question_es: "¿Durante cuánto tiempo o distancia debe utilizarse la primera velocidad al iniciar la marcha en una conducción eficiente?",
        question_ru: "Сколько времени или какое расстояние следует использовать первую передачу при начале движения по технике эко-вождения?",
        options_es: [
            "Durante al menos los primeros 500 metros del viaje para calentar la caja de cambios.",
            "Hasta alcanzar los 50 km/h estirando las revoluciones hasta la línea roja del tacómetro.",
            "Únicamente para poner en movimiento el coche, debiendo pasar a segunda velocidad aproximadamente a los 2 segundos o 6 metros de avance."
        ],
        options_ru: [
            "Как минимум первые 500 метров поездки для прогрева коробки передач.",
            "Пока машина не наберет 50 км/ч, раскручивая двигатель до красной зоны тахометра.",
            "Исключительно для страгивания с места: переход на вторую передачу — примерно через 2 секунды или 6 метров пути."
        ],
        correct_index: 2,
        explanation_es: "La primera velocidad es muy corta y de altísimo consumo. Solo sirve para romper la inercia; a los 2 segundos o 6 metros se debe meter segunda.",
        explanation_ru: "Первая передача — только для трогания! Переключаться на 2-ю передачу нужно уже через 2 секунды или 5–6 метров.",
        trap_warning: "Первая передача: только тронуться (2 секунды или 5-6 метров)!",
        linguistic_focus: "Primera marcha: cambiar a 2ª a los 2 segundos o 5-6 metros.",
        vocabulary_hints: [
            { word: "primera velocidad", ru: "первая передача" },
            { word: "2 segundos o 6 metros", ru: "2 секунды или 6 метров" }
        ]
    },

    // Section 6: Utilización de marchas: marchas largas y momentos de cambio (Q22-Q26)
    {
        id: "quiz_t13_s22",
        statement_id: "T13_S22",
        section_num: 6,
        question_es: "¿Cuál es la pauta básica relativa a la utilización del cambio de marchas en la conducción eficiente?",
        question_ru: "Каково базовое правило переключения передач в экологичном вождении?",
        options_es: [
            "Circular el mayor tiempo posible en las marchas más largas posibles y a bajas revoluciones de motor, con aceleraciones suaves y continuas.",
            "Circular siempre en 2ª o 3ª marcha a altas revoluciones para que el catalizador no se enfríe.",
            "Cambiar de marcha cada 10 segundos con independencia de la velocidad o pendiente."
        ],
        options_ru: [
            "Ехать как можно дольше на максимально высоких передачах при низких оборотах двигателя, разгоняясь плавно и равномерно.",
            "Всегда ехать на 2-й или 3-й передаче на высоких оборотах, чтобы не остывал катализатор.",
            "Переключать передачу каждые 10 секунд независимо от скорости или уклона дороги."
        ],
        correct_index: 0,
        explanation_es: "La regla de oro del bajo consumo es marchas largas y bajas revoluciones. Cuanto más alta la marcha, menos vueltas da el motor por metro recorrido.",
        explanation_ru: "Золотое правило эко-вождения: высокие передачи (marchas largas) и низкие обороты двигателя!",
        trap_warning: "Marchas largas a bajas revoluciones = максимальная экономия топлива!",
        linguistic_focus: "Cambio de marchas eficiente: marchas largas y bajas revoluciones con aceleraciones progresivas.",
        vocabulary_hints: [
            { word: "marchas largas", ru: "высокие передачи" },
            { word: "bajas revoluciones", ru: "низкие обороты" }
        ]
    },
    {
        id: "quiz_t13_s23",
        statement_id: "T13_S23",
        section_num: 6,
        question_es: "En un turismo con motor de gasolina, ¿a qué régimen de giro del motor se aconseja cambiar a una marcha superior para optimizar el consumo?",
        question_ru: "В автомобиле с бензиновым двигателем, при каких оборотах рекомендуется переключаться вверх для экономии топлива?",
        options_es: [
            "A las 5.000 revoluciones por minuto para limpiar las válvulas.",
            "Entre 2.000 y 2.500 revoluciones por minuto (rpm).",
            "A menos de 800 revoluciones por minuto haciendo que el motor vibre fuertemente."
        ],
        options_ru: [
            "На 5000 об/мин для прочистки клапанов.",
            "В диапазоне от 2000 до 2500 оборотов в минуту (об/мин).",
            "Менее чем на 800 об/мин с сильной вибрацией мотора."
        ],
        correct_index: 1,
        explanation_es: "En motores de gasolina el cambio hacia arriba se realiza entre 2.000 y 2.500 rpm para aprovechar el rendimiento sin quemar combustible extra.",
        explanation_ru: "На бензиновом двигателе передачу вверх переключают между 2000 и 2500 об/мин.",
        trap_warning: "Бензин: переключение между 2.000 и 2.500 rpm!",
        linguistic_focus: "Motores gasolina: cambio a marcha superior entre 2.000 y 2.500 rpm.",
        vocabulary_hints: [
            { word: "gasolina", ru: "бензин" },
            { word: "2.000 a 2.500 rpm", ru: "от 2000 до 2500 об/мин" }
        ]
    },
    {
        id: "quiz_t13_s24",
        statement_id: "T13_S24",
        section_num: 6,
        question_es: "En un vehículo con motor diésel, ¿entre qué márgenes de revoluciones por minuto se recomienda cambiar a una marcha superior?",
        question_ru: "В автомобиле с дизельным двигателем, в каких пределах оборотов рекомендуется переключаться вверх?",
        options_es: [
            "Entre 3.500 y 4.500 revoluciones por minuto.",
            "Únicamente cuando se encienda la luz roja de avería del motor.",
            "Entre 1.500 y 2.000 rpm, aprovechando el alto par motor a bajas revoluciones."
        ],
        options_ru: [
            "Между 3500 и 4500 об/мин.",
            "Только когда загорится красная лампа неисправности двигателя.",
            "В диапазоне от 1500 до 2000 об/мин, используя высокий крутящий момент на низах."
        ],
        correct_index: 2,
        explanation_es: "El motor diésel tiene mucho empuje a bajo régimen; por ello, se debe cambiar antes que en gasolina: entre 1.500 y 2.000 rpm.",
        explanation_ru: "На дизеле переключаются еще раньше, чем на бензине: в диапазоне 1500–2000 об/мин.",
        trap_warning: "Дизель: переключение между 1.500 и 2.000 rpm!",
        linguistic_focus: "Motores diésel: cambio a marcha superior entre 1.500 y 2.000 rpm.",
        vocabulary_hints: [
            { word: "diésel", ru: "дизель" },
            { word: "1.500 a 2.000 rpm", ru: "от 1500 до 2000 об/мин" }
        ]
    },
    {
        id: "quiz_t13_s25",
        statement_id: "T13_S25",
        section_num: 6,
        question_es: "Si circulando en quinta marcha a 80 km/h levantamos el pie del pedal del acelerador sin tocar el embrague ni sacar la marcha, ¿cuánto combustible consume el motor en ese tramo?",
        question_ru: "Если при движении на 5-й передаче со скоростью 80 км/ч мы снимем ногу с педали газа, не трогая сцепление и не выключая передачу, каков расход топлива?",
        options_es: [
            "Exactamente 0,0 litros / 100 km, ya que la centralita corta por completo el suministro de carburante al retener con el motor.",
            "El doble de lo normal, porque el motor tiene que frenar el coche a la fuerza.",
            "Aproximadamente 5 litros cada diez kilómetros por la fricción del embrague."
        ],
        options_ru: [
            "Ровно 0,0 литра на 100 км, так как блок управления полностью отсекает подачу топлива при торможении двигателем.",
            "Вдвое больше нормы, так как двигатель принудительно тормозит машину.",
            "Около 5 литров на каждые 10 км из-за трения в сцеплении."
        ],
        correct_index: 0,
        explanation_es: "En retención (marcha metida y sin acelerar por encima de ralentí), los inyectores se cierran totalmente: el consumo es estrictamente CERO.",
        explanation_ru: "При торможении двигателем (педаль газа отпущена, передача включена) подача топлива ПОЛНОСТЬЮ ПРЕКРАЩАЕТСЯ: расход строго 0.0 л/100км!",
        trap_warning: "На передаче без газа расход равен ровно 0,0 л/100 км (cut-off de inyección)!",
        linguistic_focus: "Retención en marcha: corte de inyección y consumo instantáneo de 0,0 l/100 km.",
        vocabulary_hints: [
            { word: "0,0 litros / 100 km", ru: "0.0 л / 100 км (расход ноль)" },
            { word: "corte de inyección", ru: "отсечка топлива" }
        ]
    },
    {
        id: "quiz_t13_s26",
        statement_id: "T13_S26",
        section_num: 6,
        question_es: "¿Por qué razón técnica y de seguridad vial no se debe bajar nunca una pendiente en punto muerto o con el embrague pisado?",
        question_ru: "По какой причине категорически нельзя спускаться под уклон на нейтралке или с выжатым сцеплением?",
        options_es: [
            "Porque la batería se sobrecarga hasta derramar ácido en el habitáculo.",
            "Porque se pierde el efecto retractor del freno motor sobrecalentando los frenos y además consume combustible para mantener el ralentí.",
            "Porque la velocidad del vehículo queda bloqueada a 30 km/h por el diferencial."
        ],
        options_ru: [
            "Потому что аккумулятор перезарядится и выльет кислоту в салон.",
            "Потому что теряется торможение двигателем с перегревом рабочих тормозов, и при этом расходуется бензин на холостой ход.",
            "Потому что скорость автомобиля заблокируется дифференциалом на отметке 30 км/ч."
        ],
        correct_index: 1,
        explanation_es: "En punto muerto el motor gasta combustible al ralentí (0,5-1 l/h) y no retiene, sobrecalentando los frenos y arriesgando un 'fading'.",
        explanation_ru: "Спуск на нейтралке опасен (перегрев тормозов) и НЕ экономит топливо (мотор жжет бензин на холостых вместо нуля на передаче)!",
        trap_warning: "Спуск на нейтралке опасен и тратит бензин (на передаче расход 0.0, на нейтралке 0.5-1.0 л/ч)!",
        linguistic_focus: "Punto muerto en bajada: peligroso por anular freno motor y más consumidor que retener.",
        vocabulary_hints: [
            { word: "punto muerto en bajada", ru: "нейтралка на спуске" },
            { word: "anular freno motor", ru: "отключить торможение двигателем" }
        ]
    },

    // Section 7: Deceleración, retención y consumo cero (Q27-Q29)
    {
        id: "quiz_t13_s27",
        statement_id: "T13_S27",
        section_num: 7,
        question_es: "Al divisar a 100 metros un semáforo en rojo, ¿cuál es la técnica de frenado y deceleración más eficiente?",
        question_ru: "Заметив в 100 метрах красный сигнал светофора, какова наиболее эффективная техника замедления?",
        options_es: [
            "Poner punto muerto y frenar con fuerza a escasos cinco metros del semáforo.",
            "Bajar rápidamente de 5ª a 1ª marcha haciendo chillar los neumáticos.",
            "Levantar el pie del acelerador de inmediato dejando rodar el coche con la marcha que lleva, frenando suavemente sin reducir marchas hasta el final."
        ],
        options_ru: [
            "Включить нейтралку и резко затормозить в пяти метрах от светофора.",
            "Быстро переключиться с 5-й на 1-ю с визгом резины.",
            "Сразу отпустить педаль газа, пустив машину накатом на текущей передаче, плавно притормаживая без лишних переключений вниз."
        ],
        correct_index: 2,
        explanation_es: "Soltar el acelerador con antelación rueda a coste cero (0,0 l/100km). Se frena suave y no se reduce marcha hasta casi estar parado.",
        explanation_ru: "Самый экономичный способ: бросить газ заранее (расход 0.0), катиться на текущей передаче и плавно тормозить перед остановкой.",
        trap_warning: "Не перебирайте передачи вниз попусту: катитесь на текущей передаче без газа с расходом 0.0!",
        linguistic_focus: "Frenado eficiente: soltar acelerador con antelación y postergar la reducción de marchas.",
        vocabulary_hints: [
            { word: "soltar el acelerador", ru: "отпустить педаль газа" },
            { word: "rodar con la marcha que lleva", ru: "катиться на включенной передаче" }
        ]
    },
    {
        id: "quiz_t13_s28",
        statement_id: "T13_S28",
        section_num: 7,
        question_es: "¿A partir de qué tiempo estimado de inmovilización en una detención en la vía se aconseja apagar el motor del vehículo para ahorrar combustible?",
        question_ru: "Начиная с какого расчетного времени неподвижности при остановке рекомендуется глушить двигатель для экономии топлива?",
        options_es: [
            "En detenciones prolongadas que vayan a superar aproximadamente los 60 segundos.",
            "Únicamente si la parada va a durar más de cuatro horas ininterrumpidas.",
            "A los tres segundos exactos en cada paso de peatones."
        ],
        options_ru: [
            "При длительных остановках, которые продлятся предположительно более 60 секунд.",
            "Только если стоянка продлится более 4 часов подряд.",
            "Ровно через 3 секунды у каждого пешеходного перехода."
        ],
        correct_index: 0,
        explanation_es: "El protocolo de eficiencia DGT establece que en detenciones de más de 60 segundos (atasco parado, paso a nivel) conviene apagar el motor.",
        explanation_ru: "Правило DGT: глушить двигатель при остановках длительностью БОЛЕЕ 60 СЕКУНД (retenciones > 60 s).",
        trap_warning: "Золотой порог глушения двигателя: более 60 секунд (más de 60 segundos)!",
        linguistic_focus: "Detenciones de más de 60 segundos: apagar el motor para ahorrar combustible.",
        vocabulary_hints: [
            { word: "más de 60 segundos", ru: "более 60 секунд" },
            { word: "apagar el motor", ru: "глушить двигатель" }
        ]
    },
    {
        id: "quiz_t13_s29",
        statement_id: "T13_S29",
        section_num: 7,
        question_es: "¿Cuál es el impacto sobre el consumo de carburante de circular dando continuos acelerones y frenazos frente a mantener una velocidad constante?",
        question_ru: "Как влияют постоянные резкие ускорения и торможения на расход топлива по сравнению с равномерной скоростью?",
        options_es: [
            "Reduce el consumo a la mitad por la recirculación forzada de gases.",
            "Dispara exponencialmente el consumo de combustible (hasta un 30% más) y acelera el desgaste mecánico frente a la velocidad uniforme y fluida.",
            "No tiene ninguna repercusión en el consumo ni en la seguridad vial."
        ],
        options_ru: [
            "Снижает расход вдвое благодаря рециркуляции газов.",
            "Резко увеличивает расход топлива (вплоть до 30% больше) и ускоряет износ деталей по сравнению с равномерной плавной ездой.",
            "Не оказывает никакого влияния ни на расход, ни на безопасность."
        ],
        correct_index: 1,
        explanation_es: "Los cambios bruscos de ritmo son el mayor enemigo de la eficiencia: acelerar gasta combustible y frenar disipa esa energía en calor.",
        explanation_ru: "Рваный темп езды (газ-тормоз) увеличивает расход топлива до 30% и ускоренно убивает тормоза и резину.",
        trap_warning: "Рваная езда увеличивает расход топлива до 30%!",
        linguistic_focus: "Velocidad constante: evita acelerones y frenazos que disparan el consumo hasta un 30%.",
        vocabulary_hints: [
            { word: "acelerones y frenazos", ru: "резкие разгоны и торможения" },
            { word: "hasta un 30% más", ru: "вплоть до 30% больше" }
        ]
    },

    // Section 8: Paradas prolongadas > 60 segundos y velocidad uniforme (Q30-Q32)
    {
        id: "quiz_t13_s30",
        statement_id: "T13_S30",
        section_num: 8,
        question_es: "¿Cómo influye la activación del sistema de aire acondicionado o climatizador en el rendimiento del vehículo?",
        question_ru: "Как влияет включение кондиционера или климат-контроля на работу автомобиля?",
        options_es: [
            "Aumenta la potencia del motor en un 25% gracias al enfriamiento del aire de admisión.",
            "Reduce el consumo de combustible a cero porque funciona con energía solar.",
            "Incrementa el consumo de combustible entre un 5% y un 20% y resta una pequeña porción de potencia efectiva al motor."
        ],
        options_ru: [
            "Увеличивает мощность двигателя на 25% за счет охлаждения впускного воздуха.",
            "Снижает расход топлива до нуля, работая на солнечной энергии.",
            "Увеличивает расход топлива на 5–20% и отбирает небольшую часть полезной мощности двигателя."
        ],
        correct_index: 2,
        explanation_es: "El compresor de aire acondicionado es accionado por el motor y consume potencia, lo que eleva el gasto de gasolina entre un 5% y un 20%.",
        explanation_ru: "Кондиционер приводится ремнем от мотора и отбирает мощность, увеличивая расход топлива на 5–20%.",
        trap_warning: "Кондиционер увеличивает расход топлива на 5–20%!",
        linguistic_focus: "Aire acondicionado: incrementa el consumo de combustible entre un 5% y un 20%.",
        vocabulary_hints: [
            { word: "aire acondicionado", ru: "кондиционер" },
            { word: "incremento de 5% a 20%", ru: "прирост от 5% до 20%" }
        ]
    },
    {
        id: "quiz_t13_s31",
        statement_id: "T13_S31",
        section_num: 8,
        question_es: "Al viajar a 120 km/h por autopista en verano, ¿qué opción es más eficiente y económica para refrigerar el habitáculo?",
        question_ru: "При движении со скоростью 120 км/ч по трассе летом, какой вариант экономичнее для охлаждения салона?",
        options_es: [
            "Conectar el aire acondicionado manteniendo las ventanillas completamente cerradas para no perjudicar la aerodinámica del automóvil.",
            "Bajar completamente las cuatro ventanillas y apagar el aire acondicionado.",
            "Abrir el portón del maletero para que circule corriente de aire longitudinal."
        ],
        options_ru: [
            "Включить кондиционер при плотно закрытых окнах, чтобы не портить аэродинамику автомобиля.",
            "Полностью опустить все четыре стекла и выключить кондиционер.",
            "Приоткрыть крышку багажника для сквозного проветривания."
        ],
        correct_index: 0,
        explanation_es: "A alta velocidad (> 80-90 km/h), las ventanillas abiertas crean un freno aerodinámico brutal que gasta más gasolina que el compresor del aire acondicionado.",
        explanation_ru: "На скорости свыше 80–90 км/ч открытые окна превращаются в «парашют». На трассе кондиционер с закрытыми окнами экономичнее!",
        trap_warning: "На трассе (120 км/ч) экономичнее кондиционер с закрытыми окнами, чем опущенные стекла!",
        linguistic_focus: "Alta velocidad en autopista: ventanillas cerradas con aire acondicionado es más eficiente.",
        vocabulary_hints: [
            { word: "alta velocidad", ru: "высокая скорость (> 80-90 км/ч)" },
            { word: "ventanillas cerradas con aire", ru: "закрытые окна с кондиционером" }
        ]
    },
    {
        id: "quiz_t13_s32",
        statement_id: "T13_S32",
        section_num: 8,
        question_es: "¿Qué efecto produce sobre el consumo de combustible llevar instalada una baca o barras portaequipajes en el techo del turismo cuando no se transporta carga?",
        question_ru: "Какой эффект на расход топлива оказывает багажник на крыше, когда на нем нет груза (пустой багажник)?",
        options_es: [
            "Reduce el consumo porque mejora la estabilidad aerodinámica en vientos cruzados.",
            "Aumenta sensiblemente la resistencia del aire y puede incrementar el consumo de combustible hasta en un 10-25%, por lo que debe retirarse si no se usa.",
            "No altera en nada el consumo si está fabricada en aluminio."
        ],
        options_ru: [
            "Снижает расход, улучшая аэродинамическую устойчивость при боковом ветре.",
            "Заметно увеличивает сопротивление воздуха и может повысить расход топлива на 10–25%, поэтому её следует снять, если она не используется.",
            "Никак не влияет на расход, если сделана из алюминия."
        ],
        correct_index: 1,
        explanation_es: "Incluso vacía, la baca rompe el flujo aerodinámico y aumenta el consumo hasta un 10-25%. Cuando no se use, debe desmontarse.",
        explanation_ru: "Даже ПУСТОЙ багажник на крыше увеличивает расход топлива на 10–25%! Его обязательно нужно снимать, когда он не нужен.",
        trap_warning: "Ловушка DGT: пустая багажная дуга на крыше ТОЖЕ увеличивает расход на 10-25%!",
        linguistic_focus: "Baca portaequipajes vacía: incrementa el consumo hasta un 10-25%, debe desmontarse.",
        vocabulary_hints: [
            { word: "baca vacía", ru: "пустой багажник на крыше" },
            { word: "incremento de 10% a 25%", ru: "прирост расхода от 10% до 25%" }
        ]
    },

    // Section 9: Aerodinámica, climatización, ventanillas y carga (Q33-Q35)
    {
        id: "quiz_t13_s33",
        statement_id: "T13_S33",
        section_num: 9,
        question_es: "¿Dónde es más aconsejable ubicar el equipaje pesado para no perjudicar el consumo ni la estabilidad dinámica del turismo?",
        question_ru: "Где правильнее всего размещать тяжелый багаж, чтобы не ухудшать расход топлива и устойчивость легкового автомобиля?",
        options_es: [
            "En la baca del techo, atado con cuerdas elásticas lo más alto posible.",
            "En el asiento del copiloto para equilibrar el peso del conductor.",
            "En el interior del maletero, colocando los bultos más pesados en el fondo y lo más pegados posible al respaldo de los asientos traseros."
        ],
        options_ru: [
            "На багажнике на крыше, привязав эластичными жгутами как можно выше.",
            "На переднем пассажирском сиденье для баланса веса водителя.",
            "Внутри багажника: самые тяжелые вещи кладут на дно и вплотную к спинке задних сидений."
        ],
        correct_index: 2,
        explanation_es: "La carga debe ir en el maletero (sin estropear la aerodinámica). Lo más pesado abajo y pegado al respaldo para mantener bajo el centro de gravedad.",
        explanation_ru: "Тяжелый груз — только в багажник, на самое дно и вплотную к спинке сидений, чтобы центр тяжести оставался внизу.",
        trap_warning: "Тяжелый багаж кладут в багажник на дно и к спинке сидений (fondo y pegado al respaldo)!",
        linguistic_focus: "Estiba de equipaje: en el maletero, lo más pesado abajo y pegado al respaldo.",
        vocabulary_hints: [
            { word: "bultos más pesados en el fondo", ru: "тяжелые вещи на дно" },
            { word: "respaldo de los asientos", ru: "спинка задних сидений" }
        ]
    },
    {
        id: "quiz_t13_s34",
        statement_id: "T13_S34",
        section_num: 9,
        question_es: "¿Cuál es la finalidad esencial de los sistemas avanzados de asistencia a la conducción conocidos como ADAS?",
        question_ru: "Какова главная цель передовых систем помощи водителю, известных как ADAS?",
        options_es: [
            "Asistir al conductor y reducir el riesgo de siniestro vial mediante la detección activa de peligros y la ayuda en el control del vehículo.",
            "Permitir al conductor dormir o utilizar el teléfono móvil libremente durante la conducción.",
            "Sustituir por completo la necesidad de obtener el permiso de conducción de la clase B."
        ],
        options_ru: [
            "Помогать водителю и снижать риск ДТП с помощью активного распознавания опасностей и помощи в управлении.",
            "Позволить водителю спать или пользоваться телефоном во время движения.",
            "Полностью отменить необходимость получения водительских прав категории B."
        ],
        correct_index: 0,
        explanation_es: "Los ADAS son asistentes de seguridad activa (frenado automático, mantenimiento de carril, etc.) diseñados para mitigar errores humanos y evitar choques.",
        explanation_ru: "Системы ADAS — это электронные помощники безопасности, созданные для компенсации человеческих ошибок и предотвращения аварий.",
        trap_warning: "ADAS помогают водителю, но не заменяют его и не разрешают отвлекаться от дороги!",
        linguistic_focus: "Sistemas ADAS: asistencia activa al conductor para mitigar el error humano.",
        vocabulary_hints: [
            { word: "sistemas ADAS", ru: "системы ADAS" },
            { word: "mitigar el error humano", ru: "снижать человеческие ошибки" }
        ]
    },
    {
        id: "quiz_t13_s35",
        statement_id: "T13_S35",
        section_num: 9,
        question_es: "Si un vehículo equipado con sistema ADAS de frenado autónomo colisiona contra otro por no llegar a frenar a tiempo, ¿sobre quién recae la responsabilidad jurídica del accidente?",
        question_ru: "Если автомобиль с системой автоматического торможения ADAS врезался в другой из-за нехватки тормозного пути, на ком лежит юридическая ответственность?",
        options_es: [
            "Sobre la empresa desarrolladora del software informático del radar.",
            "Sobre el conductor del vehículo, ya que los ADAS son ayudas y la responsabilidad legal de la conducción es siempre y exclusivamente del conductor.",
            "Sobre el fabricante de neumáticos que homologó el vehículo."
        ],
        options_ru: [
            "На компании-разработчике программного обеспечения радара.",
            "На водителе автомобиля: системы ADAS — лишь помощники, а юридическая ответственность всегда и исключительно лежит на водителе.",
            "На производителе шин, омологировавшем автомобиль."
        ],
        correct_index: 1,
        explanation_es: "Principio legal inmutable: los ADAS son asistentes de apoyo; el conductor es en todo momento el único responsable de la conducción y del siniestro.",
        explanation_ru: "Юридическая ответственность ВСЕГДА лежит ТОЛЬКО НА ВОДИТЕЛЕ. Системы ADAS не освобождают от вины!",
        trap_warning: "Вина за ДТП всегда лежит на водителе, даже если система ADAS не успела затормозить!",
        linguistic_focus: "Responsabilidad legal: siempre del conductor, los sistemas ADAS no eximen de culpa.",
        vocabulary_hints: [
            { word: "responsabilidad exclusiva del conductor", ru: "исключительная ответственность водителя" },
            { word: "no exime de culpa", ru: "не освобождает от вины" }
        ]
    },

    // Section 10: Sistemas avanzados de ayuda a la conducción (ADAS) (Q36-Q38)
    {
        id: "quiz_t13_s36",
        statement_id: "T13_S36",
        section_num: 10,
        question_es: "¿Cómo actúa el sistema ADAS de Frenado Autónomo de Emergencia (AEB) ante un peligro inminente de alcance trasero?",
        question_ru: "Как действует система автоматического экстренного торможения AEB при угрозе попутного столкновения?",
        options_es: [
            "Apaga los faros y desinfla las ruedas delanteras para frenar por rozamiento de llanta.",
            "Gira bruscamente el volante hacia el arcén izquierdo sin tocar los frenos.",
            "Advierte al conductor acústica y visualmente y, si este no reacciona, aplica automáticamente la máxima potencia de frenado para detener o mitigar el impacto."
        ],
        options_ru: [
            "Выключает фары и спускает колеса для торможения дисками об асфальт.",
            "Резко крутит руль на левую обочину, не трогая тормоза.",
            "Предупреждает водителя звуком и световым сигналом, и если тот не реагирует, автоматически бьет по тормозам на полную мощность."
        ],
        correct_index: 2,
        explanation_es: "El AEB detecta la colisión inminente; avisa al conductor y, si este no pisa el freno, frena a fondo por sí solo para evitar el impacto o reducir su violencia.",
        explanation_ru: "Система AEB сначала сигналит водителю, а при отсутствии реакции сама бьет по тормозам со всей силы до остановки.",
        trap_warning: "AEB: сначала предупреждает (alerta), а если реакции нет — тормозит сам на полную мощность!",
        linguistic_focus: "Sistema AEB: alerta y frena a fondo automáticamente ante colisión inminente.",
        vocabulary_hints: [
            { word: "frenado autónomo (AEB)", ru: "автоматическое экстренное торможение" },
            { word: "mitigar el impacto", ru: "смягчить удар" }
        ]
    },
    {
        id: "quiz_t13_s37",
        statement_id: "T13_S37",
        section_num: 10,
        question_es: "¿Qué función cumple en los vehículos modernos el sistema ADAS denominado Asistente Inteligente de Velocidad (ISA)?",
        question_ru: "Какую функцию выполняет интеллектуальный ассистент контроля скорости (ISA)?",
        options_es: [
            "Reconoce las señales de límite de velocidad mediante cámaras y cartografía GPS, advirtiendo al conductor si supera el límite legal de la vía.",
            "Obliga al coche a circular siempre a la velocidad máxima permitida aunque haya nieve o niebla.",
            "Calcula la velocidad de rotación de las lunas tintadas del vehículo."
        ],
        options_ru: [
            "Распознает дорожные знаки ограничения скорости с помощью камер и карт GPS, предупреждая водителя о превышении лимита дороги.",
            "Заставляет машину всегда ехать с максимально разрешенной скоростью даже в снег и туман.",
            "Измеряет скорость вращения тонированных стекол автомобиля."
        ],
        correct_index: 0,
        explanation_es: "El ISA lee las señales de tráfico con cámaras y mapa GPS; avisa si vas a más velocidad de la permitida y ayuda a no sobrepasar el límite.",
        explanation_ru: "Ассистент ISA считывает знаки скорости камерами и по GPS, предупреждая о превышении лимита.",
        trap_warning: "ISA — это ассистент распознавания знаков скорости и предупреждения о превышении!",
        linguistic_focus: "Sistema ISA: reconocimiento de señales de velocidad y advertencia de exceso de velocidad.",
        vocabulary_hints: [
            { word: "asistente ISA", ru: "ассистент скорости ISA" },
            { word: "reconocer señales de límite", ru: "распознавать знаки ограничений" }
        ]
    },
    {
        id: "quiz_t13_s38",
        statement_id: "T13_S38",
        section_num: 10,
        question_es: "¿Qué aviso visual muestra característicamente el cuadro de mandos cuando el detector de fatiga ADAS identifica síntomas de somnolencia al volante?",
        question_ru: "Какой визуальный символ появляется на приборной панели, когда детектор усталости ADAS замечает сонливость водителя?",
        options_es: [
            "El dibujo de una calavera con dos tibias cruzadas en color rojo brillante.",
            "El icono luminoso de una taza de café humeante acompañado de una señal acústica y el mensaje de realizar un descanso.",
            "Una bandera verde indicando que se puede seguir conduciendo sin parar."
        ],
        options_ru: [
            "Изображение черепа с двумя скрещенными костями ярко-красного цвета.",
            "Светящийся значок дымящейся чашки кофе со звуковым сигналом и рекомендацией сделать остановку на отдых.",
            "Зеленый флаг, разрешающий ехать дальше без остановок."
        ],
        correct_index: 1,
        explanation_es: "El detector de fatiga analiza movimientos del volante y parpadeo; si detecta sueño o más de 2 horas de marcha, enciende una taza de café invitando a parar.",
        explanation_ru: "Детектор усталости показывает значок чашки кофе (taza de café) со звуковым сигналом, призывая водителя остановиться и отдохнуть.",
        trap_warning: "Значок детектора усталости — чашка кофе (taza de café)!",
        linguistic_focus: "Detector de fatiga: icono de taza de café humeante para instar a descansar.",
        vocabulary_hints: [
            { word: "taza de café", ru: "чашка кофе" },
            { word: "detector de fatiga", ru: "детектор усталости" }
        ]
    }
];

console.log('Writing data files for Tema 13...');

const rulesPath = path.join(ROOT_DIR, 'data', 'tema_13_linguistic_rules.json');
const quizPath = path.join(ROOT_DIR, 'data', 'tema_13_quiz.json');

fs.writeFileSync(rulesPath, JSON.stringify(rules, null, 2), 'utf-8');
console.log(`✓ Saved ${rules.length} rules to ${rulesPath}`);

fs.writeFileSync(quizPath, JSON.stringify(quizBank, null, 2), 'utf-8');
console.log(`✓ Saved ${quizBank.length} quiz questions to ${quizPath}`);

// Verify answer distribution
const distribution = { 0: 0, 1: 0, 2: 0 };
quizBank.forEach(q => distribution[q.correct_index] = (distribution[q.correct_index] || 0) + 1);
console.log('Answer distribution:', distribution);
