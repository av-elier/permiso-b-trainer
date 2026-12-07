// Generator script for Tema 5: Velocidad
// Deontic & Linguistic breakdown (38 statements) + 1:1 DGT Permiso B Quiz Bank (38 questions)

const fs = require('fs');
const path = require('path');

const rules = [
  {
    id: "T05_S01",
    section_num: 1,
    section_title_es: "1. Conceptos de velocidad y siniestralidad",
    section_title_ru: "1. Понятия скорости и аварийность",
    source_text_es: "La velocidad excesiva o inadecuada es un grave problema para la seguridad en el tráfico. Los estudios afirman que éste es un factor de riesgo determinante en más de un 25% de los siniestros de circulación. La velocidad aumenta la frecuencia de los accidentes de tráfico e incide, de una manera especial, en su gravedad.",
    translation_ru: "Чрезмерная или неадекватная скорость представляет собой серьезную проблему для безопасности дорожного движения. Исследования подтверждают, что она является определяющим фактором риска более чем в 25% дорожно-транспортных происшествий. Скорость увеличивает частоту ДТП и оказывает особое влияние на их тяжесть.",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta copulativa con aserción cuantitativa determinante ('en más de un 25%') y gradación causal acumulativa ('aumenta la frecuencia... e incide en su gravedad').",
      deontic_modality: "PRINCIPIO DE RIESGO VIAL Y MOTIVACIÓN TELEOLÓGICA",
      modality_marker: "es un grave problema, factor determinante en más de un 25%, aumenta, incide",
      subject_target: "Todos los conductores y usuarios de la vía",
      scope_categories: ["Seguridad vial", "Factores de riesgo", "Velocidad"],
      action_predicate: "Comprensión del impacto físico de la velocidad en la probabilidad y letalidad del siniestro vial",
      conditions_exceptions: "A mayor velocidad, mayor distancia de detención y mayor energía cinética disipada en el impacto",
      legal_consequences: "Justificación de sanciones graves y muy graves con detracción de puntos y tipificación penal por excesos graves"
    },
    key_vocabulary: [
      { term: "velocidad excesiva", pos: "sustantivo + adjetivo", translation_ru: "чрезмерная скорость", note: "Скорость выше установленного законом числового предела" },
      { term: "velocidad inadecuada", pos: "sustantivo + adjetivo", translation_ru: "неадекватная скорость", note: "Скорость, не соответствующая реальным дорожным условиям" },
      { term: "gravedad del siniestro", pos: "sustantivo + locución", translation_ru: "тяжесть последствий ДТП", note: "Прямо пропорциональна квадрату скорости ТС" }
    ]
  },
  {
    id: "T05_S02",
    section_num: 1,
    section_title_es: "1. Velocidad máxima y velocidad mínima",
    section_title_ru: "1. Максимальная и минимальная скорость",
    source_text_es: "Velocidad máxima es el límite superior de velocidad permitido para la vía por la que circulamos. Velocidad mínima es el límite inferior de velocidad permitido para la vía por la que circulamos.",
    translation_ru: "Максимальная скорость — это верхний предел скорости, разрешенный для дороги, по которой мы движемся. Минимальная скорость — это нижний предел скорости, разрешенный для данной дороги.",
    linguistic_breakdown: {
      syntax_pattern: "Oraciones atributivas gemelas de definición delimitadora con términos correlativos antónimos ('límite superior' vs. 'límite inferior').",
      deontic_modality: "DEFINICIÓN NORMATIVA DE LÍMITES LEGALES",
      modality_marker: "es el límite superior permitido, es el límite inferior permitido",
      subject_target: "Todos los conductores de vehículos",
      scope_categories: ["Límites genéricos", "Régimen de velocidades"],
      action_predicate: "Fijación del intervalo legal de velocidades autorizadas para circular con normalidad",
      conditions_exceptions: "Los límites pueden estar fijados por norma genérica o alterados por señalización",
      legal_consequences: "Circular por encima de la máxima o por debajo de la mínima sin causa justificada constituye infracción"
    },
    key_vocabulary: [
      { term: "límite superior", pos: "sustantivo + adjetivo", translation_ru: "верхний предел", note: "Максимально допустимая планка скорости" },
      { term: "límite inferior", pos: "sustantivo + adjetivo", translation_ru: "нижний предел", note: "Минимально допустимая скорость для обеспечения плавности потока" },
      { term: "vía por la que circulamos", pos: "locución sustantiva", translation_ru: "дорога, по которой мы движемся", note: "Определяет применимый правовой режим скоростей" }
    ]
  },
  {
    id: "T05_S03",
    section_num: 1,
    section_title_es: "1. Velocidad excesiva y anormalmente reducida",
    section_title_ru: "1. Превышение скорости и аномально сниженная скорость",
    source_text_es: "Cuando se circula a una velocidad superior a la velocidad máxima permitida se está circulando a una velocidad excesiva. Cuando se circula a una velocidad inferior a la velocidad mínima permitida se está circulando a una velocidad anormalmente reducida.",
    translation_ru: "Когда движение осуществляется со скоростью выше максимально разрешенной, это считается чрезмерной скоростью (velocidad excesiva). Когда движение осуществляется со скоростью ниже минимально разрешенной, это считается аномально сниженной скоростью (velocidad anormalmente reducida).",
    linguistic_breakdown: {
      syntax_pattern: "Estructuras condicionales/temporales paralelas ('Cuando se circula... se está circulando a...') que tipifican conductas infractoras objetivas.",
      deontic_modality: "TIPIFICACIÓN DE INFRACCIÓN OBJETIVA",
      modality_marker: "superior a la velocidad máxima, inferior a la velocidad mínima",
      subject_target: "Conductores infractores",
      scope_categories: ["Infracciones de velocidad", "Seguridad del flujo vehicular"],
      action_predicate: "Calificación jurídica del desvío cuantitativo respecto al intervalo de velocidad autorizado",
      conditions_exceptions: "La velocidad anormalmente reducida se tolera únicamente por causa justificada (avería, tráfico, auxilio)",
      legal_consequences: "Sanción económica y eventual retirada de puntos en función del porcentaje de exceso o peligro generado"
    },
    key_vocabulary: [
      { term: "velocidad excesiva", pos: "sustantivo + adjetivo", translation_ru: "превышение скорости", note: "Движение быстрее установленного лимита" },
      { term: "velocidad anormalmente reducida", pos: "sustantivo + locución", translation_ru: "аномально заниженная скорость", note: "Движение ниже установленного минимума без уважительной причины" },
      { term: "velocidad permitida", pos: "sustantivo + participio", translation_ru: "разрешенная скорость", note: "Диапазон между минимумом и максимумом" }
    ]
  },
  {
    id: "T05_S04",
    section_num: 1,
    section_title_es: "1. Velocidad inadecuada y límites legales",
    section_title_ru: "1. Неадекватная скорость и разрешенные пределы",
    source_text_es: "Velocidad inadecuada es cuando se circula a una velocidad que no se adapta a las condiciones climatológicas o a las circunstancias de la vía, del tráfico, del vehículo o a las condiciones del conductor. Puede ser que la velocidad se encuentre dentro de los límites permitidos pero resulte inadecuada y peligrosa.",
    translation_ru: "Неадекватная скорость — это когда водитель движется со скоростью, которая не адаптирована к погодным условиям, обстоятельствам дороги, интенсивности движения, состоянию автомобиля или самочувствию самого водителя. Скорость может находиться в рамках разрешенных законом лимитов, но при этом быть неадекватной и опасной.",
    linguistic_breakdown: {
      syntax_pattern: "Oración disyuntiva y distributiva con cláusula adversativa clave ('Puede ser que... pero resulte inadecuada').",
      deontic_modality: "VALORACIÓN SITUACIONAL Y DEBER DE DILIGENCIA",
      modality_marker: "no se adapta a las condiciones, puede ser que se encuentre dentro de los límites pero resulte inadecuada",
      subject_target: "Todos los conductores",
      scope_categories: ["Adaptación de la velocidad", "Condiciones adversas"],
      action_predicate: "Subordinación del límite numérico legal a la evaluación de las condiciones reales de seguridad",
      conditions_exceptions: "Ejemplo: circular a 90 km/h con lluvia torrencial y niebla espesa en una convencional es legal numéricamente pero es velocidad inadecuada",
      legal_consequences: "Responsabilidad por imprudencia o negligencia en caso de pérdida de control o colisión"
    },
    key_vocabulary: [
      { term: "velocidad inadecuada", pos: "sustantivo + adjetivo", translation_ru: "неадекватная (несоответствующая) скорость", note: "Ловушка экзамена: может быть в пределах разрешенных км/ч, но не соответствовать дождю или туману" },
      { term: "condiciones climatológicas", pos: "sustantivo + adjetivo", translation_ru: "погодные условия", note: "Дождь, лед, снег, туман" },
      { term: "circunstancias de la vía", pos: "sustantivo + locución", translation_ru: "дорожная обстановка", note: "Ширина проезжей части, состояние асфальта, уклоны" }
    ]
  },
  {
    id: "T05_S05",
    section_num: 1,
    section_title_es: "1. Velocidad adecuada y control del vehículo",
    section_title_ru: "1. Адекватная скорость и контроль над автомобилем",
    source_text_es: "Velocidad adecuada es cuando se circula adaptando la velocidad a las condiciones cambiantes del tráfico, de la vía, del vehículo y al estado del conductor. La velocidad adecuada está siempre por debajo de la velocidad máxima y por encima de la mínima, pero no es igual a ninguna de las dos.",
    translation_ru: "Адекватная скорость — это движение с постоянной адаптацией скорости к меняющимся условиям движения, дороги, транспортного средства и состоянию водителя. Адекватная скорость всегда находится ниже максимальной и выше минимальной, но не равна в точности ни одной из них.",
    linguistic_breakdown: {
      syntax_pattern: "Oración copulativa con doble cláusula restrictiva de polaridad ('siempre por debajo de... y por encima de... pero no es igual').",
      deontic_modality: "DIRECTRIZ DE DOMINIO Y PREVENCIÓN",
      modality_marker: "adaptando la velocidad, está siempre por debajo de la máxima y por encima de la mínima",
      subject_target: "Todos los conductores diligentes",
      scope_categories: ["Conducción defensiva", "Velocidad adecuada"],
      action_predicate: "Elección dinámica y prudente de la velocidad que permite detener el vehículo ante cualquier obstáculo",
      conditions_exceptions: "No se puede circular a la velocidad máxima legal si las condiciones no son óptimas",
      legal_consequences: "Cumplimiento del deber legal de control permanente del vehículo (Art. 17 RGC)"
    },
    key_vocabulary: [
      { term: "velocidad adecuada", pos: "sustantivo + adjetivo", translation_ru: "адекватная (безопасная) скорость", note: "Всегда строго между минимумом и максимумом, позволяет безопасно остановиться" },
      { term: "condiciones cambiantes", pos: "sustantivo + adjetivo", translation_ru: "меняющиеся условия", note: "Погода, трафик, видимость" },
      { term: "control del vehículo", pos: "sustantivo + locución", translation_ru: "контроль над транспортным средством", note: "Главная цель соблюдения адекватной скорости" }
    ]
  },
  {
    id: "T05_S06",
    section_num: 1,
    section_title_es: "1. Factores asociados y distancia de detención",
    section_title_ru: "1. Сопутствующие факторы и остановочный путь",
    source_text_es: "En muchas ocasiones el factor velocidad aparece asociado a otros, como las condiciones climatológicas adversas, la inexperiencia o el consumo de alcohol. La velocidad incrementa la distancia recorrida durante el tiempo de reacción y la distancia de frenado, ampliando la distancia total de detención.",
    translation_ru: "Зачастую фактор скорости сочетается с другими факторами, такими как неблагоприятная погода, неопытность водителя или употребление алкоголя. Скорость увеличивает расстояние, проходимое за время реакции, и тормозной путь, значительно увеличивая суммарный остановочный путь.",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta expositiva con relación causal acumulativa sobre componentes físicos de la frenada.",
      deontic_modality: "PRINCIPIO FÍSICO-NORMATIVO DE SEGURIDAD",
      modality_marker: "aparece asociado a otros, incrementa la distancia, ampliando la distancia total",
      subject_target: "Todos los conductores",
      scope_categories: ["Física de la conducción", "Tiempo de reacción", "Distancia de frenado"],
      action_predicate: "Consideración obligatoria de la física del frenado al seleccionar la velocidad de marcha",
      conditions_exceptions: "La distancia de frenado aumenta proporcionalmente al cuadrado de la velocidad (al doble de velocidad, 4 veces más frenada)",
      legal_consequences: "Imposibilidad de exculpación en colisiones por alcance alegando frenada del vehículo delantero"
    },
    key_vocabulary: [
      { term: "distancia de reacción", pos: "sustantivo + locución", translation_ru: "путь за время реакции", note: "Расстояние, которое машина проезжает от обнаружения опасности до нажатия педали тормоза" },
      { term: "distancia de frenado", pos: "sustantivo + locución", translation_ru: "тормозной путь", note: "Расстояние от момента нажатия на педаль тормоза до полной остановки" },
      { term: "distancia de detención", pos: "sustantivo + locución", translation_ru: "полный остановочный путь", note: "Сумма: реакция + торможение" }
    ]
  },
  {
    id: "T05_S07",
    section_num: 2,
    section_title_es: "2. Autopistas y autovías: Turismos y motocicletas",
    section_title_ru: "2. Автомагистрали и автовии: Легковые авто и мотоциклы",
    source_text_es: "En autopistas y autovías, el límite máximo de velocidad es de 120 km/h y el mínimo de 60 km/h para turismos, motocicletas, autocaravanas de masa máxima autorizada igual o inferior a 3.500 kg y vehículos pick-up.",
    translation_ru: "На автомагистралях и скоростных трассах (автовиях) максимальный предел скорости составляет 120 км/ч, а минимальный — 60 км/ч для легковых автомобилей, мотоциклов, автодомов с разрешенной максимальной массой до 3500 кг включительно и пикапов.",
    linguistic_breakdown: {
      syntax_pattern: "Oración copulativa enumerativa cerrada que establece límites absolutos y taxativos de velocidad.",
      deontic_modality: "OBLIGACIÓN Y LÍMITE TAXATIVO",
      modality_marker: "el límite máximo es de 120 km/h y el mínimo de 60 km/h",
      subject_target: "Turismos, motocicletas, autocaravanas <= 3.500 kg y pick-ups",
      scope_categories: ["Límites genéricos", "Vías de alta capacidad"],
      action_predicate: "Circulación dentro de la horquilla reglamentaria de 60 a 120 km/h",
      conditions_exceptions: "En autopistas y autovías dentro de poblado, el límite genérico se reduce a 80 km/h",
      legal_consequences: "Exceder 120 km/h acarrea multas desde 100€; circular a menos de 60 km/h sin causa es velocidad anormalmente reducida"
    },
    key_vocabulary: [
      { term: "límite máximo 120 km/h", pos: "locución sustantiva", translation_ru: "максимальный лимит 120 км/ч", note: "Действует на autopistas y autovías для turismos, motos, pick-ups и автодомов <=3,5т" },
      { term: "límite mínimo 60 km/h", pos: "locución sustantiva", translation_ru: "минимальный лимит 60 км/ч", note: "Общий минимум для всех механических ТС на скоростных дорогах" },
      { term: "pick-up", pos: "sustantivo", translation_ru: "пикап", note: "С 2017 года приравнен по скорости к обычным легковым автомобилям (120/90)" }
    ]
  },
  {
    id: "T05_S08",
    section_num: 2,
    section_title_es: "2. Autopistas y autovías: Autobuses y derivados",
    section_title_ru: "2. Автомагистрали и автовии: Автобусы и грузопассажирские авто",
    source_text_es: "En autopistas y autovías, el límite máximo de velocidad es de 100 km/h para autobuses, vehículos mixtos adaptables y derivados de turismo. El límite mínimo es de 60 km/h.",
    translation_ru: "На автомагистралях и автовиях максимальный предел скорости составляет 100 км/ч для автобусов, грузопассажирских автомобилей (mixtos adaptables) и легковых фургонов на базе легковых (derivados de turismo). Минимальный лимит составляет 60 км/ч.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva delimitadora con atribución de categoría intermedia de velocidad (100 km/h).",
      deontic_modality: "LÍMITE NORMATIVO ESPECÍFICO DE CATEGORÍA",
      modality_marker: "es de 100 km/h, el límite mínimo es de 60 km/h",
      subject_target: "Autobuses, vehículos mixtos adaptables y derivados de turismo",
      scope_categories: ["Transporte colectivo de personas", "Vehículos mixtos"],
      action_predicate: "Respeto del escalón intermedio de 100 km/h en vías de alta capacidad",
      conditions_exceptions: "Si en un autobús viajan pasajeros de pie o no dispone de cinturones de seguridad, no puede superar 80 km/h",
      legal_consequences: "Infracción grave si un derivado de turismo o mixto supera 100 km/h en autovía"
    },
    key_vocabulary: [
      { term: "vehículo mixto adaptable", pos: "sustantivo + adjetivos", translation_ru: "грузопассажирский автомобиль (mixto adaptable)", note: "Лимит на автописте: 100 км/ч (не 120!)" },
      { term: "derivado de turismo", pos: "sustantivo + locución", translation_ru: "фургон на базе легкового автомобиля", note: "Лимит на автописте: 100 км/ч" },
      { term: "autobús", pos: "sustantivo", translation_ru: "автобус", note: "На автописте/автовии максимум 100 км/ч" }
    ]
  },
  {
    id: "T05_S09",
    section_num: 2,
    section_title_es: "2. Autopistas y autovías: Camiones, furgones y remolques",
    section_title_ru: "2. Автомагистрали и автовии: Грузовики, фургоны и прицепы",
    source_text_es: "En autopistas y autovías, el límite máximo de velocidad es de 90 km/h para camiones, tractocamiones, furgonetas, autocaravanas de masa máxima autorizada superior a 3.500 kg, vehículos articulados y automóviles con remolque.",
    translation_ru: "На автомагистралях и автовиях максимальный предел скорости составляет 90 км/ч для грузовых автомобилей, седельных тягачей, фургонов (furgonetas), автодомов с разрешенной максимальной массой более 3500 кг, сочлененных автопоездов и легковых автомобилей с прицепом.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva con enumeración exhaustiva de vehículos pesados y conjuntos de vehículos.",
      deontic_modality: "LÍMITE NORMATIVO RESTRICTIVO DE TRANSPORTE PESADO Y REMOLQUES",
      modality_marker: "el límite máximo de velocidad es de 90 km/h",
      subject_target: "Camiones, furgonetas, vehículos articulados y automóviles con remolque",
      scope_categories: ["Transporte de mercancías", "Remolques", "Alta capacidad"],
      action_predicate: "Limitación estricta a 90 km/h en autopistas y autovías",
      conditions_exceptions: "Aplica tanto a remolques ligeros (<=750 kg) como a no ligeros (>750 kg); no hay distinción de remolque para la velocidad genérica",
      legal_consequences: "Los camiones deben llevar limitador de velocidad regulado a 90 km/h"
    },
    key_vocabulary: [
      { term: "furgoneta", pos: "sustantivo", translation_ru: "фургон (грузовой)", note: "Внимание: легковой авто с прицепом и фургон на автостраде имеют максимум 90 км/ч!" },
      { term: "automóvil con remolque", pos: "sustantivo + locución", translation_ru: "автомобиль с прицепом", note: "Лимит на автописте жестко 90 км/ч независимо от веса прицепа" },
      { term: "vehículo articulado", pos: "sustantivo + adjetivo", translation_ru: "автопоезд / сочлененное ТС", note: "Максимум 90 км/ч на скоростных дорогах" }
    ]
  },
  {
    id: "T05_S10",
    section_num: 2,
    section_title_es: "2. Carreteras convencionales: Límite genérico de 90 km/h",
    section_title_ru: "2. Обычные загородные дороги: Общий лимит 90 км/ч",
    source_text_es: "En carreteras convencionales, el límite máximo de velocidad es de 90 km/h y el mínimo de 45 km/h para turismos, motocicletas, autocaravanas de MMA igual o inferior a 3.500 kg, pick-ups, autobuses, vehículos mixtos adaptables y derivados de turismo.",
    translation_ru: "На обычных загородных дорогах (carreteras convencionales) максимальный предел скорости составляет 90 км/ч, а минимальный — 45 км/ч для легковых автомобилей, мотоциклов, автодомов до 3500 кг, пикапов, автобусов, грузопассажирских авто (mixtos) и легких фургонов (derivados).",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva de estandarización unificada introducida por la reforma de tráfico para simplificar los límites en red convencional.",
      deontic_modality: "LÍMITE GENÉRICO UNIFICADO EN VÍA CONVENCIONAL",
      modality_marker: "es de 90 km/h y el mínimo de 45 km/h",
      subject_target: "Turismos, motos, autobuses y mixtos",
      scope_categories: ["Carreteras convencionales", "Límites unificados"],
      action_predicate: "Mantenimiento de la velocidad entre 45 y 90 km/h en carreteras convencionales",
      conditions_exceptions: "Si un autobús transporta pasajeros de pie o no lleva cinturones, su velocidad máxima se reduce a 80 km/h",
      legal_consequences: "La red convencional concentra el 75% de los fallecidos viales, por lo que el control del límite de 90 km/h es prioritario"
    },
    key_vocabulary: [
      { term: "carretera convencional", pos: "sustantivo + adjetivo", translation_ru: "обычная загородная дорога", note: "Общий базовый лимит для легковых авто, мотоциклов и автобусов — 90 км/ч" },
      { term: "velocidad mínima 45 km/h", pos: "locución sustantiva", translation_ru: "минимальная скорость 45 км/ч", note: "Ровно половина от общей максимальной (90 / 2 = 45)" },
      { term: "autobús en convencional", pos: "sustantivo + locución", translation_ru: "автобус на обычной дороге", note: "Имеет тот же лимит, что и легковые автомобили: 90 км/ч" }
    ]
  },
  {
    id: "T05_S11",
    section_num: 2,
    section_title_es: "2. Carreteras convencionales con separación física: 100 km/h",
    section_title_ru: "2. Обычные дороги с физическим барьером: 100 км/ч",
    source_text_es: "En carreteras convencionales con separación física de los dos sentidos de circulación, el titular de la vía podrá fijar un límite máximo de 100 km/h exclusivamente para turismos, motocicletas y autocaravanas con masa máxima autorizada igual o inferior a 3.500 kg.",
    translation_ru: "На обычных загородных дорогах с физическим разделением встречных потоков (бетонный разделитель, барьер) собственник дороги может установить максимальный лимит 100 км/ч исключительно для легковых автомобилей, мотоциклов и автодомов с РММ не более 3500 кг.",
    linguistic_breakdown: {
      syntax_pattern: "Oración facultativa condicional con habilitación administrativa potestativa ('podrá fijar') y restricción subjetiva estricta ('exclusivamente para').",
      deontic_modality: "HABILITACIÓN FACULTATIVA EXCEPCIONAL CON RESERVA DE SUJETOS",
      modality_marker: "podrá fijar un límite máximo de 100 km/h exclusivamente para",
      subject_target: "Titular de la vía; conductores de turismos, motos y autocaravanas ligeras",
      scope_categories: ["Carreteras convencionales", "Separación física", "Excepciones de velocidad"],
      action_predicate: "Fijación por señalización expresa del incremento a 100 km/h",
      conditions_exceptions: "Requiere 1) separación física de sentidos y 2) señal expresa que lo indique. NO aplica a furgonetas, camiones, autobuses ni vehículos con remolque",
      legal_consequences: "Sin señal específica que fije 100 km/h, el límite sigue siendo 90 km/h"
    },
    key_vocabulary: [
      { term: "separación física", pos: "sustantivo + adjetivo", translation_ru: "физическое разделение встречных направлений", note: "Ограждение, разделительный барьер между направлениями" },
      { term: "titular de la vía", pos: "sustantivo + locución", translation_ru: "владелец дороги (государство/автономия)", note: "Имеет право повысить лимит до 100 км/ч знаком" },
      { term: "exclusivamente para turismos y motos", pos: "locución adverbial", translation_ru: "исключительно для легковых авто и мотоциклов", note: "Грузовикам и фургонам запрещено даже при наличии знака 100" }
    ]
  },
  {
    id: "T05_S12",
    section_num: 2,
    section_title_es: "2. Carreteras convencionales: Camiones, furgones y remolques (80 km/h)",
    section_title_ru: "2. Обычные дороги: Грузовики, фургоны и прицепы (80 км/ч)",
    source_text_es: "En carreteras convencionales, el límite máximo de velocidad es de 80 km/h para camiones, tractocamiones, furgonetas, autocaravanas de más de 3.500 kg, vehículos articulados, automóviles con remolque y resto de vehículos. El límite mínimo es de 40 km/h.",
    translation_ru: "На обычных загородных дорогах максимальный предел скорости составляет 80 км/ч для грузовиков, тягачей, фургонов, автодомов тяжелее 3,5 тонн, автопоездов, автомобилей с прицепом и прочих ТС. Минимальный лимит составляет 40 км/ч.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva delimitadora que impone un escalón restrictivo de 80 km/h a vehículos de carga y combinaciones.",
      deontic_modality: "LÍMITE NORMATIVO RESTRICTIVO",
      modality_marker: "el límite máximo de velocidad es de 80 km/h, el mínimo es de 40 km/h",
      subject_target: "Camiones, furgonetas, vehículos con remolque",
      scope_categories: ["Carreteras convencionales", "Vehículos pesados y con remolque"],
      action_predicate: "Obligación de no rebasar los 80 km/h en vías convencionales",
      conditions_exceptions: "Aplica idénticamente tanto si el remolque es ligero (carro pequeño de hasta 750 kg) como no ligero",
      legal_consequences: "Un turismo que engancha un remolque ve reducida su velocidad máxima en carretera convencional de 90 a 80 km/h"
    },
    key_vocabulary: [
      { term: "límite 80 km/h", pos: "sustantivo + numeral", translation_ru: "лимит 80 км/ч", note: "Для грузовиков, фургонов и ЛЮБЫХ авто с прицепом на обычной дороге" },
      { term: "límite mínimo 40 km/h", pos: "sustantivo + numeral", translation_ru: "минимальный лимит 40 км/ч", note: "Половина от 80 км/ч" },
      { term: "furgoneta vs turismo", pos: "locución sustantiva", translation_ru: "фургон в сравнении с легковым авто", note: "Фургон на обычной трассе едет максимум 80, легковой — 90" }
    ]
  },
  {
    id: "T05_S13",
    section_num: 2,
    section_title_es: "2. Autopistas y autovías dentro de poblado: 80 km/h",
    section_title_ru: "2. Автомагистрали и автовии в черте города: 80 км/ч",
    source_text_es: "El límite genérico de velocidad en autopistas y autovías que transcurren dentro de poblado es de 80 km/h. No obstante, podrá ser ampliado por acuerdo de la Autoridad Municipal y el titular de la vía, previa señalización específica, sin rebasar en ningún caso los límites genéricos fijados fuera de poblado.",
    translation_ru: "Общий лимит скорости на автомагистралях и скоростных трассах, проходящих в черте населенного пункта (городские автомагистрали вроде M-30 или Ronda de Dalt), составляет 80 км/ч. Тем не менее, он может быть увеличен по соглашению городских властей и владельца дороги с установкой соответствующих знаков, ни в коем случае не превышая лимиты, установленные для загородных трасс (120 км/ч).",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta adversativa ('El límite genérico es de 80 km/h. No obstante, podrá ser ampliado... sin rebasar en ningún caso').",
      deontic_modality: "LÍMITE TERRITORIAL ESPECÍFICO CON CLÁUSULA TOPE INFRANQUEABLE",
      modality_marker: "es de 80 km/h, podrá ser ampliado, sin rebasar en ningún caso",
      subject_target: "Todos los conductores en autopistas urbanas",
      scope_categories: ["Vías urbanas de alta capacidad", "Límites urbanos"],
      action_predicate: "Respeto del límite de 80 km/h salvo señal expresa de incremento",
      conditions_exceptions: "El límite de 80 km/h aplica a turismos, motos, autobuses y camiones por igual salvo que una señal o norma específica fije uno inferior",
      legal_consequences: "No se puede circular a 120 km/h por una autovía urbana salvo señal expresa que lo autorice"
    },
    key_vocabulary: [
      { term: "autopistas en poblado", pos: "sustantivo + locución", translation_ru: "автомагистрали в черте города", note: "Общий лимит 80 км/ч (не 120 и не 50!)" },
      { term: "sin rebasar en ningún caso", pos: "locución adverbial", translation_ru: "ни в коем случае не превышая", note: "Абсолютный потолок — загородный предел 120 км/ч" },
      { term: "previa señalización específica", pos: "locución adverbial", translation_ru: "при условии предварительной установки знаков", note: "Повышение скорости требует обязательного дорожного знака" }
    ]
  },
  {
    id: "T05_S14",
    section_num: 2,
    section_title_es: "2. Vías sin pavimentar (caminos de tierra): 30 km/h",
    section_title_ru: "2. Дороги без покрытия (грунтовые дороги): 30 км/ч",
    source_text_es: "En las vías sin pavimentar, el límite de velocidad máximo será de 30 km/h para todo tipo de vehículos.",
    translation_ru: "На дорогах без твердого покрытия (грунтовые, гравийные, лесные дороги) максимальный предел скорости составляет 30 км/ч для всех типов транспортных средств без исключения.",
    linguistic_breakdown: {
      syntax_pattern: "Oración simple categórica con cuantificador universal absoluto ('para todo tipo de vehículos').",
      deontic_modality: "LÍMITE MÁXIMO TAXATIVO UNIVERSAL",
      modality_marker: "será de 30 km/h para todo tipo de vehículos",
      subject_target: "Todos los conductores de cualquier clase de vehículo",
      scope_categories: ["Vías sin pavimentar", "Caminos rurales", "Límites especiales"],
      action_predicate: "Limitación a 30 km/h por deficiencia de adherencia y ausencia de pavimento rígido",
      conditions_exceptions: "Aplica por igual a turismos, todoterrenos 4x4, motocicletas, camiones y tractores",
      legal_consequences: "Circular a más de 30 km/h en camino de tierra constituye infracción de velocidad"
    },
    key_vocabulary: [
      { term: "vía sin pavimentar", pos: "sustantivo + locución", translation_ru: "дорога без твердого покрытия (грунтовка)", note: "Максимум 30 км/ч для абсолютно любого транспорта" },
      { term: "todo tipo de vehículos", pos: "locución sustantiva", translation_ru: "все типы транспортных средств", note: "Включая джипы, мотоциклы и тракторы" },
      { term: "camino de tierra", pos: "sustantivo + locución", translation_ru: "грунтовая дорога", note: "Низкое сцепление и гравий" }
    ]
  },
  {
    id: "T05_S15",
    section_num: 3,
    section_title_es: "3. Vehículos de tres ruedas y cuadriciclos",
    section_title_ru: "3. Трехколесные транспортные средства и квадрициклы",
    source_text_es: "A los vehículos de tres ruedas y cuadriciclos en cualquier tipo de vía donde esté permitida su circulación se aplica el límite de 70 kilómetros por hora. Para ciclos, ciclomotores de dos y tres ruedas y cuadriciclos ligeros: 45 kilómetros por hora.",
    translation_ru: "Для трехколесных транспортных средств и тяжелых квадрициклов (cuadriciclos no ligeros) на любых загородных дорогах с твердым покрытием, где им разрешено движение, установлен предел скорости 70 км/ч. Для легких квадрициклов (cuadriciclos ligeros) этот предел составляет 45 км/ч.",
    linguistic_breakdown: {
      syntax_pattern: "Oraciones atributivas gemelas de asignación categorial específica según masa y potencia del vehículo.",
      deontic_modality: "LÍMITES ESPECÍFICOS SEGÚN CLASIFICACIÓN TÉCNICA",
      modality_marker: "se aplica el límite de 70 km/h, será de 45 km/h para",
      subject_target: "Conductores de triciclos y cuadriciclos",
      scope_categories: ["Triciclos", "Cuadriciclos", "Microcoches"],
      action_predicate: "Respeto del tope de 70 km/h (no ligeros) y 45 km/h (ligeros)",
      conditions_exceptions: "Los vehículos de 3 ruedas asimilados reglamentariamente a motocicletas siguen los límites de las motos (120/90)",
      legal_consequences: "Los cuadriciclos ligeros tienen prohibido circular por autopistas y autovías por no alcanzar la velocidad mínima de 60 km/h"
    },
    key_vocabulary: [
      { term: "cuadriciclo no ligero", pos: "sustantivo + locución", translation_ru: "тяжелый квадрицикл", note: "Лимит за городом: 70 км/ч" },
      { term: "cuadriciclo ligero", pos: "sustantivo + adjetivo", translation_ru: "легкий квадрицикл (микрокар)", note: "Лимит везде: 45 км/ч, запрещен въезд на автописты" },
      { term: "tres ruedas asimilado a moto", pos: "locución sustantiva", translation_ru: "трехколесное ТС, приравненное к мотоциклу", note: "Едет как мотоцикл (до 120 на трассе)" }
    ]
  },
  {
    id: "T05_S16",
    section_num: 3,
    section_title_es: "3. Ciclos y ciclomotores: 45 km/h y excepción en bajadas",
    section_title_ru: "3. Велосипеды и мопеды: 45 км/ч и исключение на спусках",
    source_text_es: "Para ciclos y ciclomotores de dos y tres ruedas y cuadriciclos ligeros, el límite de velocidad en carreteras convencionales es de 45 km/h. No obstante, los conductores de bicicletas podrán superar dicha velocidad máxima en aquellos tramos en que las circunstancias de la vía permitan desarrollar una velocidad superior.",
    translation_ru: "Для велосипедов, двух- и трехколесных мопедов и легких квадрициклов предел скорости на обычных загородных дорогах составляет 45 км/ч. Тем не менее, водители велосипедов могут превышать указанную максимальную скорость на тех участках (например, затяжных спусках), где дорожные условия позволяют безопасно двигаться быстрее.",
    linguistic_breakdown: {
      syntax_pattern: "Oración concesiva con autorización legal expresa de superación de límite ('No obstante, podrán superar dicha velocidad máxima...').",
      deontic_modality: "LÍMITE GENERAL CON EXCEPCIÓN FACULTATIVA PARA BICICLETAS",
      modality_marker: "es de 45 km/h, podrán superar dicha velocidad en aquellos tramos",
      subject_target: "Ciclistas y conductores de ciclomotores",
      scope_categories: ["Ciclos", "Ciclomotores", "Descensos"],
      action_predicate: "Cumplimiento del límite de 45 km/h y uso prudente de la inercia en pendientes descendentes",
      conditions_exceptions: "Los ciclomotores NUNCA pueden superar los 45 km/h bajo ningún concepto (límite constructivo); sólo las bicicletas gozan de la excepción",
      legal_consequences: "Superar 45 km/h en ciclomotor puede suponer manipulación técnica ilegal con sanción e inmovilización"
    },
    key_vocabulary: [
      { term: "ciclomotor", pos: "sustantivo", translation_ru: "мопед", note: "Жесткий максимум 45 км/ч всегда и везде, превышать запрещено" },
      { term: "ciclo / bicicleta", pos: "sustantivo", translation_ru: "велосипед", note: "Максимум 45 км/ч, но на затяжных спусках может превышать при соблюдении безопасности" },
      { term: "superar en tramos favorables", pos: "locución verbal", translation_ru: "превышать на благоприятных участках", note: "Исключительное право велосипедистов" }
    ]
  },
  {
    id: "T05_S17",
    section_num: 3,
    section_title_es: "3. Vehículos especiales: Límites de 25 km/h y 40 km/h",
    section_title_ru: "3. Спецтехника: Пределы скорости 25 км/ч и 40 км/ч",
    source_text_es: "Los vehículos especiales que carezcan de señalización de frenado, los que lleven remolque y los motocultores tienen un límite máximo de 25 km/h. Para los restantes vehículos especiales, el límite máximo con carácter general es de 40 km/h.",
    translation_ru: "Специальные транспортные средства (тракторы, спецтехника), не имеющие стоп-сигналов, буксирующие прицеп, а также мотоблоки (motocultores), имеют максимальный предел скорости 25 км/ч. Для остальных специальных транспортных средств максимальный лимит в общем порядке составляет 40 км/ч.",
    linguistic_breakdown: {
      syntax_pattern: "Oración copulativa clasificatoria con delimitación restrictiva en función de elementos mecánicos de riesgo (carencia de freno, remolque).",
      deontic_modality: "LÍMITE NORMATIVO TÉCNICO DIFERENCIAL",
      modality_marker: "tienen un límite máximo de 25 km/h, con carácter general es de 40 km/h",
      subject_target: "Conductores de vehículos especiales agrícolas y de obras",
      scope_categories: ["Vehículos especiales", "Tractores", "Seguridad técnica"],
      action_predicate: "Respeto de los techos de 25 km/h (condición precaria/remolque) y 40 km/h (general)",
      conditions_exceptions: "Si un tractor arrastra un remolque, su velocidad se reduce inmediatamente de 40 a 25 km/h",
      legal_consequences: "Los vehículos con velocidad máxima de 25 o 40 km/h tienen prohibido el acceso a autopistas y autovías"
    },
    key_vocabulary: [
      { term: "carencia de señalización de frenado", pos: "sustantivo + locución", translation_ru: "отсутствие стоп-сигналов", note: "Снижает лимит спецтехники до 25 км/ч" },
      { term: "motocultor", pos: "sustantivo", translation_ru: "мотоблок / ручной культиватор", note: "Максимальная скорость 25 км/ч" },
      { term: "vehículo especial con remolque", pos: "sustantivo + locución", translation_ru: "спецтехника с прицепом", note: "Трактор с прицепом: максимум 25 км/ч (ловушка DGT!)" }
    ]
  },
  {
    id: "T05_S18",
    section_num: 3,
    section_title_es: "3. Vehículos especiales rápidos: Límite de 70 km/h",
    section_title_ru: "3. Быстроходная спецтехника: Предел скорости 70 км/ч",
    source_text_es: "Los vehículos especiales que puedan desarrollar por construcción una velocidad superior a 60 km/h en llano tendrán un límite máximo de 70 km/h en autopistas, autovías y carreteras convencionales.",
    translation_ru: "Специальные транспортные средства, способные по своей конструкции развивать скорость более 60 км/ч на ровном участке дороги, имеют максимальный предел скорости 70 км/ч на автомагистралях, скоростных трассах и обычных дорогах.",
    linguistic_breakdown: {
      syntax_pattern: "Oración subordinada adjetiva de capacidad técnica con asignación de régimen preferente de velocidad.",
      deontic_modality: "HABILITACIÓN RESTRINGIDA DE VELOCIDAD",
      modality_marker: "puedan desarrollar por construcción superior a 60 km/h, tendrán un límite de 70 km/h",
      subject_target: "Vehículos especiales de alta velocidad (autogrúas modernas, dumpers rápidos)",
      scope_categories: ["Vehículos especiales", "Alta capacidad", "Excepciones técnicas"],
      action_predicate: "Autorización de circulación a 70 km/h y acceso condicionado a vías rápidas",
      conditions_exceptions: "Pueden circular por autopistas y autovías porque superan la velocidad mínima de 60 km/h; los que no alcancen 60 en llano tienen prohibido entrar",
      legal_consequences: "Exceder 70 km/h en estos vehículos constituye infracción grave por su gran masa e inercia"
    },
    key_vocabulary: [
      { term: "desarrollar más de 60 km/h en llano", pos: "locución verbal", translation_ru: "развивать более 60 км/ч на ровной дороге", note: "Ключевое условие для разрешения въезда на автописту и лимита 70 км/ч" },
      { term: "límite 70 km/h para vehículo especial", pos: "locución sustantiva", translation_ru: "лимит 70 км/ч для спецтехники", note: "Действует на автопистах и обычных дорогах" },
      { term: "velocidad por construcción", pos: "sustantivo + locución", translation_ru: "конструктивная скорость", note: "Паспортная скорость, заложенная заводом-изготовителем" }
    ]
  },
  {
    id: "T05_S19",
    section_num: 4,
    section_title_es: "4. Moderación ante usuarios vulnerables",
    section_title_ru: "4. Снижение скорости перед уязвимыми участниками движения",
    source_text_es: "Se circulará a velocidad moderada y, si fuera preciso, se detendrá el vehículo, cuando haya peatones en la parte de la vía que se esté utilizando o pueda preverse su irrupción, especialmente cuando se trate de niños, ancianos, invidentes u otras personas con discapacidad, así como al aproximarse a ciclistas.",
    translation_ru: "Водитель обязан двигаться с умеренной скоростью и, при необходимости, остановить транспортное средство, когда на используемой части дороги находятся пешеходы или можно предвидеть их внезапное появление, особенно если речь идет о детях, пожилых людях, незрячих или лицах с ограниченными возможностями, а также при приближении к велосипедистам.",
    linguistic_breakdown: {
      syntax_pattern: "Oración pasiva refleja con prescripción obligatoria y condicional extrema ('si fuera preciso, se detendrá el vehículo') orientada a la tutela de colectivos vulnerables.",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE MODERACIÓN Y DETENCIÓN PREVENTIVA",
      modality_marker: "se circulará a velocidad moderada y, si fuera preciso, se detendrá el vehículo",
      subject_target: "Todos los conductores",
      scope_categories: ["Usuarios vulnerables", "Peatones", "Ciclistas", "Moderación"],
      action_predicate: "Reducción activa de marcha y disposición inmediata a la frenada total",
      conditions_exceptions: "La obligación rige no sólo ante presencia efectiva, sino ante mera PREVISIBILIDAD de irrupción",
      legal_consequences: "Atropello en estas circunstancias conlleva responsabilidad penal por imprudencia grave o menos grave"
    },
    key_vocabulary: [
      { term: "velocidad moderada", pos: "sustantivo + adjetivo", translation_ru: "умеренная скорость", note: "Скорость, позволяющая среагировать и мгновенно остановиться" },
      { term: "si fuera preciso, se detendrá", pos: "locución condicional", translation_ru: "при необходимости — остановиться", note: "Прямое требование ПДД вплоть до полной остановки" },
      { term: "preverse su irrupción", pos: "locución verbal", translation_ru: "возможность предвидеть внезапный выход", note: "Зоны школ, детские площадки, парки" }
    ]
  },
  {
    id: "T05_S20",
    section_num: 4,
    section_title_es: "4. Moderación ante autobuses en situación de parada",
    section_title_ru: "4. Снижение скорости при приближении к стоящему автобусу",
    source_text_es: "Se deberá moderar la velocidad y, si fuera preciso, detener el vehículo, al aproximarse a un autobús en situación de parada, principalmente si se trata de un autobús de transporte escolar.",
    translation_ru: "Водитель обязан снизить скорость и, при необходимости, остановить транспортное средство при приближении к автобусу, находящемуся на остановке, особенно если это школьный автобус.",
    linguistic_breakdown: {
      syntax_pattern: "Oración perifrástica de obligación ('Se deberá moderar...') con focalización circunstancial agravada ('principalmente si se trata de...').",
      deontic_modality: "OBLIGACIÓN DE DILIGENCIA REFORZADA",
      modality_marker: "se deberá moderar la velocidad y, si fuera preciso, detener el vehículo, principalmente",
      subject_target: "Todos los conductores que rebasan o se cruzan con el autobús",
      scope_categories: ["Transporte escolar", "Autobuses", "Pasajeros"],
      action_predicate: "Anticipación a la salida intempestiva de peatones o niños por delante o detrás del autobús",
      conditions_exceptions: "El autobús oculta la visibilidad de los peatones que cruzan la calzada tras apearse",
      legal_consequences: "Adelantar o pasar junto a un autobús escolar sin reducir la velocidad constituye infracción grave"
    },
    key_vocabulary: [
      { term: "autobús en situación de parada", pos: "sustantivo + locución", translation_ru: "автобус на остановке", note: "Высокий риск появления выходящих пассажиров" },
      { term: "transporte escolar", pos: "sustantivo + adjetivo", translation_ru: "школьный транспорт", note: "Требует максимальной осторожности, дети непредсказуемы" },
      { term: "moderar la velocidad", pos: "verbo + sustantivo", translation_ru: "умерить скорость", note: "Снизить до уровня безопасного контроля" }
    ]
  },
  {
    id: "T05_S21",
    section_num: 4,
    section_title_es: "4. Intersecciones sin prioridad y visibilidad nula: 50 km/h",
    section_title_ru: "4. Перекрестки без приоритета с нулевой видимостью: 50 км/ч",
    source_text_es: "En las intersecciones en las que no se goce de prioridad de paso, si están debidamente señalizadas y la visibilidad de la vía es prácticamente nula, la velocidad de los vehículos no deberá exceder de 50 kilómetros por hora.",
    translation_ru: "На перекрестках, где водитель не пользуется преимуществом в движении, если они должным образом обозначены знаками и видимость на дороге практически нулевая, скорость движения транспортных средств не должна превышать 50 км/ч.",
    linguistic_breakdown: {
      syntax_pattern: "Oración condicional bimembre ('si están debidamente señalizadas y...') con prescripción negativa prohibitiva tajante ('no deberá exceder de 50 km/h').",
      deontic_modality: "PROHIBICIÓN CON LÍMITE CUANTITATIVO CONDICIONADO",
      modality_marker: "no deberá exceder de 50 kilómetros por hora",
      subject_target: "Conductores que se aproximan a una intersección sin prioridad",
      scope_categories: ["Intersecciones", "Prioridad de paso", "Visibilidad reducida"],
      action_predicate: "Tope infranqueable de 50 km/h en aproximación ciega",
      conditions_exceptions: "Cumplimiento cumulativo: 1) no tener prioridad, 2) estar señalizada la intersección, 3) visibilidad casi nula. Si no estuviera señalizada rige prioridad general de la derecha con moderación mayor",
      legal_consequences: "Exceder 50 km/h en aproximación ciega agrava la culpa en caso de colisión en intersección"
    },
    key_vocabulary: [
      { term: "no gozar de prioridad", pos: "locución verbal", translation_ru: "не иметь приоритета проезда", note: "Наличие знака Ceda el Paso, STOP или приближение второстепенного потока" },
      { term: "visibilidad prácticamente nula", pos: "sustantivo + locución", translation_ru: "практически нулевая видимость", note: "Здания, растительность или рельеф закрывают обзор" },
      { term: "no deberá exceder de 50 km/h", pos: "locución verbal de prohibición", translation_ru: "не должна превышать 50 км/ч", note: "Специальный потолок скорости по RGC" }
    ]
  },
  {
    id: "T05_S22",
    section_num: 4,
    section_title_es: "4. Deslumbramiento y detención en el carril",
    section_title_ru: "4. Ослепление и остановка в своей полосе",
    source_text_es: "En caso de deslumbramiento, el conductor reducirá la velocidad lo necesario, llegando incluso a la detención total dentro de su carril si fuera preciso, para evitar el alcance de vehículos o peatones que circulen en su mismo sentido.",
    translation_ru: "В случае ослепления светом фар водитель обязан снизить скорость настолько, насколько это необходимо, вплоть до полной остановки в пределах своей полосы движения, во избежание наезда на попутные транспортные средства или пешеходов.",
    linguistic_breakdown: {
      syntax_pattern: "Oración directiva progresiva con cláusula de detención reglamentada ('llegando incluso a la detención total dentro de su carril').",
      deontic_modality: "OBLIGACIÓN DE ACTUACIÓN ANTE PÉRDIDA DE VISIÓN",
      modality_marker: "reducirá la velocidad lo necesario, llegando incluso a la detención total dentro de su carril",
      subject_target: "Conductor deslumbrado",
      scope_categories: ["Alumbrado", "Deslumbramiento", "Emergencia"],
      action_predicate: "Frenado controlado manteniéndose estrictamente dentro de su trayectoria",
      conditions_exceptions: "REGLA DE ORO DGT: Está terminantemente prohibido dar volantazos o desviarse al arcén a ciegas; la detención se realiza DENTRO del propio carril",
      legal_consequences: "Salirse al arcén a ciegas puede provocar atropellos a ciclistas o peatones detenidos"
    },
    key_vocabulary: [
      { term: "deslumbramiento", pos: "sustantivo", translation_ru: "ослепление (светом фар)", note: "Потеря зрительного контроля из-за фар встречного ТС" },
      { term: "detención total dentro de su carril", pos: "sustantivo + locución", translation_ru: "полная остановка в своей полосе", note: "Ловушка экзамена: нельзя выезжать на обочину или встречку!" },
      { term: "peligro de alcance", pos: "sustantivo + locución", translation_ru: "опасность попутного наезда (в заднюю часть)", note: "Риск столкновения с впереди идущим ТС" }
    ]
  },
  {
    id: "T05_S23",
    section_num: 5,
    section_title_es: "5. Vías urbanas: Plataforma única (20 km/h)",
    section_title_ru: "5. Городские улицы: Единый уровень проезжей части и тротуара (20 км/ч)",
    source_text_es: "El límite genérico de velocidad en vías urbanas que dispongan de plataforma única de calzada y acera es de 20 km/h.",
    translation_ru: "Общий лимит скорости на городских улицах, где проезжая часть и тротуар выполнены на едином уровне (plataforma única, без бордюра), составляет 20 км/ч.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva delimitadora que tipifica el primer escalón del modelo 20-30-50 de la DGT para pacificación del tráfico urbano.",
      deontic_modality: "LÍMITE MÁXIMO URBANO DE PRIMER ESCALÓN",
      modality_marker: "el límite genérico de velocidad es de 20 km/h",
      subject_target: "Todos los vehículos a motor y ciclomotores en casco urbano",
      scope_categories: ["Vías urbanas", "Plataforma única", "Convivencia peatonal"],
      action_predicate: "Circulación ultra-reducida para garantizar la prioridad y seguridad de los peatones",
      conditions_exceptions: "En estas calles los peatones suelen compartir espacio físico con los vehículos",
      legal_consequences: "Superar los 20 km/h en plataforma única dispara el riesgo de lesiones mortales a peatones"
    },
    key_vocabulary: [
      { term: "plataforma única", pos: "sustantivo + adjetivo", translation_ru: "единый уровень (без бордюра между проезжей частью и тротуаром)", note: "Формула DGT: платформа уника = 20 км/ч" },
      { term: "calzada y acera al mismo nivel", pos: "locución sustantiva", translation_ru: "проезжая часть и тротуар на одном уровне", note: "Физический признак платформы уника" },
      { term: "pacificación del tráfico", pos: "sustantivo + locución", translation_ru: "успокоение дорожного движения", note: "Концепция безопасной городской среды" }
    ]
  },
  {
    id: "T05_S24",
    section_num: 5,
    section_title_es: "5. Vías urbanas: Un único carril por sentido (30 km/h)",
    section_title_ru: "5. Городские улицы: Одна полоса в направлении (30 км/ч)",
    source_text_es: "El límite genérico de velocidad en vías urbanas de un único carril por sentido de circulación es de 30 km/h. Excepcionalmente, la Autoridad Municipal podrá aumentar la velocidad en estas vías hasta un máximo de 50 km/h, previa señalización específica.",
    translation_ru: "Общий лимит скорости на городских улицах с одной полосой движения в данном направлении составляет 30 км/ч. В виде исключения городские власти могут повысить скорость на таких улицах максимум до 50 км/ч при наличии соответствующих дорожных знаков.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva general seguida de cláusula de excepción potestativa municipal acotada ('Excepcionalmente, la Autoridad Municipal podrá aumentar... previa señalización').",
      deontic_modality: "LÍMITE REGLAMENTARIO GENERAL CON EXCEPCIÓN MUNICIPAL ACOTADA",
      modality_marker: "es de 30 km/h, excepcionalmente podrá aumentar hasta un máximo de 50 previa señalización",
      subject_target: "Conductores en vías urbanas de un solo carril",
      scope_categories: ["Vías urbanas", "Calles de 1 carril", "Regla de los 30 km/h"],
      action_predicate: "Acatamiento de la norma de 30 km/h salvo señal expresa de 50 km/h",
      conditions_exceptions: "Aplica tanto a calles de sentido único de 1 carril como a calles de doble sentido con 1 carril por cada sentido",
      legal_consequences: "A 30 km/h el riesgo de muerte de un peatón atropellado es del 10%, frente al 90% a 50 km/h"
    },
    key_vocabulary: [
      { term: "un único carril por sentido", pos: "locución sustantiva", translation_ru: "одна полоса в сторону движения", note: "Формула DGT: 1 полоса = 30 км/ч" },
      { term: "excepcionalmente hasta 50 km/h", pos: "locución adverbial", translation_ru: "в виде исключения до 50 км/ч", note: "Только по решению мэрии и только со знаком!" },
      { term: "sentido único", pos: "sustantivo + adjetivo", translation_ru: "одностороннее движение", note: "Если в односторонней улице 1 полоса — лимит 30 км/ч" }
    ]
  },
  {
    id: "T05_S25",
    section_num: 5,
    section_title_es: "5. Vías urbanas: Dos o más carriles por sentido (50 km/h)",
    section_title_ru: "5. Городские улицы: Две и более полос в направлении (50 км/ч)",
    source_text_es: "El límite genérico de velocidad en vías urbanas de dos o más carriles por sentido de circulación es de 50 km/h. A estos efectos, los carriles reservados para la circulación de determinados usuarios o uso exclusivo de transporte público (como el carril bus/taxi) no serán contabilizados.",
    translation_ru: "Общий лимит скорости на городских улицах с двумя и более полосами движения в данном направлении составляет 50 км/ч. При этом выделенные полосы для определенных пользователей или общественного транспорта (такие как полоса bus/taxi) при подсчете числа полос НЕ учитываются.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva combinada con regla de cómputo negativo restrictivo ('a estos efectos, no serán contabilizados').",
      deontic_modality: "LÍMITE GENERAL CON REGLA TÉCNICA DE CÓMPUTO EXCLUYENTE",
      modality_marker: "es de 50 km/h, no serán contabilizados los carriles reservados",
      subject_target: "Todos los conductores en vías multicarril urbanas",
      scope_categories: ["Vías urbanas multicarril", "Carril bus", "Cómputo de carriles"],
      action_predicate: "Aplicación de 50 km/h si existen al menos dos carriles ordinarios de circulación general",
      conditions_exceptions: "REGLA TRAMPA CLAVE: Si una calle tiene 1 carril ordinario + 1 carril bus reservado, ¡el carril bus NO cuenta y la calle tiene legalmente UN SOLO carril, por lo que el límite es de 30 km/h!",
      legal_consequences: "Circular a 50 km/h en una calle con un carril ordinario y carril bus supone exceso de velocidad castigado con multa"
    },
    key_vocabulary: [
      { term: "dos o más carriles por sentido", pos: "locución sustantiva", translation_ru: "две и более полос в сторону движения", note: "Формула DGT: 2+ полосы = 50 км/ч" },
      { term: "no serán contabilizados", pos: "verbo pasivo", translation_ru: "не учитываются / не засчитываются", note: "Полоса BUS/TAXI не считается второй полосой для лимита скорости!" },
      { term: "carril reservado a transporte público", pos: "sustantivo + locución", translation_ru: "выделенная полоса для общественного транспорта", note: "Исключается из расчета скоростного режима" }
    ]
  },
  {
    id: "T05_S26",
    section_num: 5,
    section_title_es: "5. Travesías: Límite genérico de 50 km/h",
    section_title_ru: "5. Травесии: Общий предел скорости 50 км/ч",
    source_text_es: "El límite genérico de velocidad en travesías es de 50 km/h para todo tipo de vehículos. Este límite podrá ser rebajado por acuerdo de la Autoridad Municipal con el titular de la vía, previa señalización específica.",
    translation_ru: "Общий лимит скорости на травесиях (участках загородных трасс, проходящих через город) составляет 50 км/ч для всех типов транспортных средств. Этот лимит может быть снижен по соглашению муниципальных властей с собственником дороги при наличии специальных знаков.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva universal para travesías con cláusula potestativa de reducción ('podrá ser rebajado por acuerdo... previa señalización').",
      deontic_modality: "LÍMITE GENÉRICO UNIVERSAL EN TRAVESÍAS CON FACULTAD DE REDUCCIÓN",
      modality_marker: "es de 50 km/h para todo tipo de vehículos, podrá ser rebajado",
      subject_target: "Todos los conductores que transitan por travesía",
      scope_categories: ["Travesías", "Entorno urbano", "Límites genéricos"],
      action_predicate: "Reducción inmediata de la velocidad interurbana a 50 km/h al cruzar el cartel de entrada a población",
      conditions_exceptions: "Aplica tanto a turismos como a camiones, autobuses y motocicletas (unificado en 50 km/h)",
      legal_consequences: "La señal de entrada a poblado sobre fondo blanco (S-500) en una travesía impone de inmediato el límite de 50 km/h"
    },
    key_vocabulary: [
      { term: "travesía", pos: "sustantivo", translation_ru: "травесия (трасса через населенный пункт)", note: "Общий лимит для всех видов транспорта — 50 км/ч" },
      { term: "todo tipo de vehículos", pos: "locución sustantiva", translation_ru: "все виды транспортных средств", note: "И грузовики, и легковые авто едут максимум 50 км/ч" },
      { term: "podrá ser rebajado", pos: "locución verbal pasiva", translation_ru: "может быть снижен", note: "Мэрия может установить 40 или 30 км/ч знаками" }
    ]
  },
  {
    id: "T05_S27",
    section_num: 5,
    section_title_es: "5. Mercancías peligrosas en poblado: Máximo 40 km/h",
    section_title_ru: "5. Опасные грузы в населенном пункте: Максимум 40 км/ч",
    source_text_es: "En las vías urbanas con límite genérico de 50 km/h y en las travesías, los vehículos que transporten mercancías peligrosas circularán como máximo a 40 km/h.",
    translation_ru: "На городских улицах с общим лимитом 50 км/ч, а также на травесиях, транспортные средства, перевозящие опасные грузы, обязаны двигаться со скоростью не более 40 км/ч.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva restrictiva específica ('circularán como máximo a 40 km/h') que introduce una reducción obligatoria de 10 km/h.",
      deontic_modality: "OBLIGACIÓN RESTRICTIVA POR NATURALEZA DE LA CARGA",
      modality_marker: "circularán como máximo a 40 km/h",
      subject_target: "Conductores de vehículos de transporte de mercancías peligrosas (ADR)",
      scope_categories: ["Mercancías peligrosas", "Vías urbanas", "Travesías"],
      action_predicate: "Reducción preceptiva de la velocidad máxima urbana a 40 km/h",
      conditions_exceptions: "Si la calle tiene límite de 30 o 20 km/h, circularán a 30 o 20 km/h (el límite más restrictivo siempre prevalece)",
      legal_consequences: "Infracción muy grave de transporte por incumplimiento de velocidad en zonas residenciales"
    },
    key_vocabulary: [
      { term: "mercancías peligrosas", pos: "sustantivo + adjetivo", translation_ru: "опасные грузы (ADR)", note: "Цистерны с топливом, газом, взрывчатыми веществами" },
      { term: "máximo a 40 km/h en travesía", pos: "locución adverbial", translation_ru: "максимум 40 км/ч на травесии", note: "Специальный лимит вместо обычных 50 км/ч" },
      { term: "panel naranja ADR", pos: "sustantivo + adjetivo", translation_ru: "оранжевая табличка опасного груза", note: "Обозначает ТС с ограничением скорости" }
    ]
  },
  {
    id: "T05_S28",
    section_num: 6,
    section_title_es: "6. Velocidad mínima en autopistas y autovías: 60 km/h",
    section_title_ru: "6. Минимальная скорость на автомагистралях и автовиях: 60 км/ч",
    source_text_es: "No se deberá entorpecer la marcha normal de otro vehículo circulando sin causa justificada a velocidad anormalmente reducida. A estos efectos, se prohíbe la circulación en autopistas y autovías de vehículos a motor a una velocidad inferior a 60 kilómetros por hora, aunque no circulen otros vehículos.",
    translation_ru: "Запрещается препятствовать нормальному движению других транспортных средств, двигаясь без уважительной причины с аномально низкой скоростью. В этих целях на автомагистралях и автовиях категорически запрещается движение механических транспортных средств со скоростью менее 60 км/ч, даже если на дороге нет других автомобилей.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prohibitiva absoluta reforzada con cláusula de indiferencia fáctica ('aunque no circulen otros vehículos').",
      deontic_modality: "PROHIBICIÓN ABSOLUTA INDEPENDIENTE DEL TRÁFICO",
      modality_marker: "no se deberá entorpecer, se prohíbe la circulación a una velocidad inferior a 60 km/h, aunque no circulen otros vehículos",
      subject_target: "Todos los conductores de vehículos a motor en autopistas y autovías",
      scope_categories: ["Velocidades mínimas", "Autopistas", "Autovías"],
      action_predicate: "Mantenimiento obligatorio de al menos 60 km/h en régimen ordinario",
      conditions_exceptions: "Sólo se puede circular a menos de 60 km/h por causa de fuerza mayor, avería ineludible, retención o transporte especial autorizado",
      legal_consequences: "Circular a menos de 60 km/h sin causa en autopista acarrea sanción grave y orden de abandono de la vía"
    },
    key_vocabulary: [
      { term: "velocidad inferior a 60 km/h", pos: "locución sustantiva", translation_ru: "скорость менее 60 км/ч", note: "Абсолютный запрет на автомагистралях" },
      { term: "aunque no circulen otros vehículos", pos: "conjunción concesiva", translation_ru: "даже если нет других машин", note: "Ловушка экзамена: запрещено ВСЕГДА, даже на абсолютно пустой трассе!" },
      { term: "sin causa justificada", pos: "locución adverbial", translation_ru: "без уважительной причины", note: "Причинами являются только заторы, поломки и погодный катаклизм" }
    ]
  },
  {
    id: "T05_S29",
    section_num: 6,
    section_title_es: "6. Velocidad mínima en restantes vías: La mitad de la genérica",
    section_title_ru: "6. Минимальная скорость на остальных дорогах: Половина от общей",
    source_text_es: "En las restantes vías que no sean autopistas ni autovías, se prohíbe circular a una velocidad inferior a la mitad de la genérica señalada para cada una de ellas, aunque no circulen otros vehículos (por ejemplo: 45 km/h en carreteras convencionales de 90 km/h; 25 km/h en vías urbanas de 50 km/h; 15 km/h en calles de 30 km/h).",
    translation_ru: "На всех остальных дорогах, не являющихся автомагистралями или скоростными трассами, запрещается двигаться со скоростью ниже половины от общей установленной для данной дороги, даже если на ней нет других машин (например: 45 км/ч на обычных дорогах с лимитом 90 км/ч; 25 км/ч на городских улицах с лимитом 50 км/ч; 15 км/ч на улицах с лимитом 30 км/ч).",
    linguistic_breakdown: {
      syntax_pattern: "Oración prohibitiva con fórmula de cálculo proporcional fijo ('inferior a la mitad de la genérica').",
      deontic_modality: "PROHIBICIÓN POR REGLA DE CÁLCULO PROPORCIONAL",
      modality_marker: "se prohíbe circular a una velocidad inferior a la mitad de la genérica señalada",
      subject_target: "Todos los conductores en vías convencionales y urbanas",
      scope_categories: ["Velocidad mínima", "Cálculo proporcional", "Vías convencionales"],
      action_predicate: "Cálculo matemático de la velocidad mínima dividiendo entre dos el límite genérico de la vía",
      conditions_exceptions: "Si una señal R-301 reduce la velocidad máxima (ej. tramo a 60 en convencional), la velocidad anormalmente reducida sigue calculándose respecto a la genérica salvo señal de velocidad mínima obligatoria",
      legal_consequences: "Sanción económica por entorpecimiento y generación de riesgo de alcance"
    },
    key_vocabulary: [
      { term: "la mitad de la genérica", pos: "locución sustantiva", translation_ru: "половина от общей разрешенной скорости", note: "Формула минимальной скорости на всех дорогах, кроме autopistas/autovías" },
      { term: "mínima en convencional: 45 km/h", pos: "locución sustantiva", translation_ru: "минимум на обычной дороге: 45 км/ч", note: "90 / 2 = 45 км/ч" },
      { term: "mínima en poblado a 50: 25 km/h", pos: "locución sustantiva", translation_ru: "минимум в городе при 50: 25 км/ч", note: "50 / 2 = 25 км/ч" }
    ]
  },
  {
    id: "T05_S30",
    section_num: 6,
    section_title_es: "6. Avería y peligro de alcance: Luces de emergencia",
    section_title_ru: "6. Поломка и опасность наезда: Аварийная световая сигнализация",
    source_text_es: "Cuando un vehículo no pueda alcanzar la velocidad mínima exigida y exista peligro de alcance, se deberán utilizar durante la circulación las luces indicadoras de dirección con señal de emergencia.",
    translation_ru: "Когда транспортное средство не может развить требуемую минимальную скорость (из-за неисправности или перегруза) и существует опасность попутного столкновения, во время движения водитель обязан включить аварийную световую сигнализацию (все указатели поворота одновременно).",
    linguistic_breakdown: {
      syntax_pattern: "Oración condicional bimembre ('Cuando no pueda... y exista peligro...') con mandato de señalización activa durante la marcha ('se deberán utilizar durante la circulación').",
      deontic_modality: "OBLIGACIÓN CONDICIONADA DE SEÑALIZACIÓN ACTIVA EN MARCHA",
      modality_marker: "se deberán utilizar durante la circulación las luces indicadoras de dirección con señal de emergencia",
      subject_target: "Conductores que circulan en situación de emergencia o avería mecánica",
      scope_categories: ["Señalización de emergencia", "Velocidad anormalmente reducida", "Alumbrado"],
      action_predicate: "Activación inmediata del dispositivo de preaviso de peligro (cuatro intermitentes) en marcha",
      conditions_exceptions: "Deben concurrir ambos factores: no alcanzar la velocidad mínima Y existir peligro real de alcance por detrás",
      legal_consequences: "La señal de emergencia advierte a los vehículos que se aproximan a gran velocidad para evitar colisiones por alcance"
    },
    key_vocabulary: [
      { term: "peligro de alcance", pos: "sustantivo + locución", translation_ru: "опасность попутного наезда", note: "Опасность столкновения с машиной, едущей сзади" },
      { term: "luces con señal de emergencia", pos: "sustantivo + locución", translation_ru: "аварийная световая сигнализация (аварийка)", note: "Одновременное мигание всех поворотников в движении" },
      { term: "durante la circulación", pos: "locución adverbial", translation_ru: "во время движения", note: "Особый случай: аварийка включена прямо на ходу автомобиля!" }
    ]
  },
  {
    id: "T05_S31",
    section_num: 7,
    section_title_es: "7. Supresión de rebasar en 20 km/h al adelantar",
    section_title_ru: "7. Отмена превышения на 20 км/ч при обгоне",
    source_text_es: "Queda suprimida la posibilidad de rebasar en 20 km/h las velocidades máximas en carreteras convencionales al adelantar. A partir del 21 de marzo de 2022, los turismos y motocicletas no pueden superar bajo ningún concepto la velocidad máxima de 90 km/h durante la maniobra de adelantamiento.",
    translation_ru: "Возможность превышения максимальной скорости на 20 км/ч при обгоне на обычных загородных дорогах полностью отменена. Начиная с 21 марта 2022 года, легковым автомобилям и мотоциклам категорически запрещено превышать максимальный лимит 90 км/ч во время маневра обгона.",
    linguistic_breakdown: {
      syntax_pattern: "Oración pasiva con efecto derogatorio expreso ('Queda suprimida la posibilidad...') y prohibición categórica reforzada ('no pueden superar bajo ningún concepto').",
      deontic_modality: "PROHIBICIÓN TAXATIVA POR DEROGACIÓN LEGAL EXPRESA",
      modality_marker: "queda suprimida, no pueden superar bajo ningún concepto",
      subject_target: "Conductores de turismos y motocicletas",
      scope_categories: ["Adelantamiento", "Carreteras convencionales", "Reformas DGT"],
      action_predicate: "Respeto absoluto del techo de 90 km/h incluso al ejecutar adelantamientos",
      conditions_exceptions: "REGLA DE ORO / TRAMPA FRECUENTE N.º 1 DE DGT: La regla antigua de los +20 km/h ya NO existe. Si el vehículo precedente circula a 90 km/h, ¡está terminantemente prohibido adelantarlo!",
      legal_consequences: "Sobrepasar los 90 km/h al adelantar es detectado por radares y sancionado como exceso de velocidad ordinario"
    },
    key_vocabulary: [
      { term: "queda suprimida la norma de +20 km/h", pos: "oración pasiva", translation_ru: "норма +20 км/ч отменена", note: "С 21 марта 2022 года превышать лимит при обгоне строго запрещено!" },
      { term: "bajo ningún concepto", pos: "locución adverbial", translation_ru: "ни при каких обстоятельствах", note: "Исключений для обгона больше не существует" },
      { term: "adelantamiento en convencional", pos: "sustantivo + locución", translation_ru: "обгон на обычной дороге", note: "Максимальная скорость обгона — жестко 90 км/ч" }
    ]
  },
  {
    id: "T05_S32",
    section_num: 8,
    section_title_es: "8. Prevalencia de velocidades: Jerarquía",
    section_title_ru: "8. Превалирующие скорости: Иерархия приоритетов",
    source_text_es: "Sobre las velocidades genéricas para cada tipo de vía prevalecerán las que se fijen a través de las correspondientes señales, a determinados conductores en razón de sus circunstancias personales o a determinados vehículos por sus especiales características o por la naturaleza de su carga.",
    translation_ru: "Над общими скоростями для каждого типа дорог превалируют скорости, установленные дорожными знаками, наложенные на конкретных водителей в силу их индивидуальных обстоятельств (например, медицинские ограничения), либо установленные для конкретных транспортных средств из-за их конструктивных особенностей или характера перевозимого груза.",
    linguistic_breakdown: {
      syntax_pattern: "Oración jerárquica con verbo de primacía jurídica ('prevalecerán las que se fijen...') y enumeración distributiva de fuentes de limitación.",
      deontic_modality: "ORDEN DE PREVALENCIA Y JERARQUÍA NORMATIVA",
      modality_marker: "prevalecerán las velocidades que se fijen a través de correspondientes señales",
      subject_target: "Todos los conductores afectados por limitaciones específicas",
      scope_categories: ["Jerarquía normativa", "Señalización", "Límites prevalentes"],
      action_predicate: "Subordinación obligatoria de la norma general a la limitación específica más restrictiva",
      conditions_exceptions: "En caso de contradicción entre varias señales o límites, prevalece siempre la señal o norma más restrictiva",
      legal_consequences: "Incumplir una señal de velocidad específica escudándose en el límite genérico de la vía es sancionable"
    },
    key_vocabulary: [
      { term: "prevalecer sobre las genéricas", pos: "verbo + locución", translation_ru: "превалировать над общими", note: "Знаки и индивидуальные ограничения имеют приоритет над общими правилами дороги" },
      { term: "circunstancias personales del conductor", pos: "sustantivo + locución", translation_ru: "личные обстоятельства водителя", note: "Ограничения в водительском удостоверении по состоянию здоровья" },
      { term: "naturaleza de su carga", pos: "sustantivo + locución", translation_ru: "характер груза", note: "Опасные грузы, негабаритные перевозки" }
    ]
  },
  {
    id: "T05_S33",
    section_num: 8,
    section_title_es: "8. Señal R-301 de velocidad máxima y su finalización",
    section_title_ru: "8. Знак R-301 (Максимальная скорость) и окончание его действия",
    source_text_es: "La señal vertical de velocidad máxima (R-301) obliga desde el lugar en que esté situada hasta la próxima señal de fin de limitación de velocidad (R-501), de fin de prohibiciones (R-500) u otra señal de velocidad máxima. Cuando esté colocada en el mismo poste que una señal de peligro, finaliza cuando termine el peligro señalado; y si está en vía sin prioridad, finaliza al salir de la intersección con la vía con prioridad.",
    translation_ru: "Вертикальный знак максимальной скорости (R-301) действует с места его установки до следующего знака окончания ограничения скорости (R-501), окончания всех запретов (R-500) либо другого знака максимальной скорости. Если он установлен на одной стойке со знаком предупреждения об опасности, его действие заканчивается вместе с окончанием опасного участка; а если он стоит на второстепенной дороге перед перекрестком без приоритета, его действие прекращается сразу после выезда с перекрестка на главную дорогу.",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta con delimitación espacial inicial ('desde el lugar en que esté situada hasta...') y dos cláusulas subordinadas condicionales resolutorias de vigencia.",
      deontic_modality: "ALCANCE ESPACIAL Y EXTINCIÓN DE PROHIBICIÓN",
      modality_marker: "obliga desde... hasta, finaliza cuando termine el peligro, finaliza al salir de una intersección",
      subject_target: "Todos los conductores que rebasan la señal R-301",
      scope_categories: ["Señales de prohibición", "R-301", "Ámbito de aplicación"],
      action_predicate: "Respeto del límite numérico hasta el evento resolutorio legal exacto",
      conditions_exceptions: "REGLA DE EXAMEN DGT: Un cruce ordinario NO anula un límite de velocidad genérico salvo que la señal estuviera ligada a un cruce sin prioridad",
      legal_consequences: "Acelerar antes de rebasar la señal de fin de limitación constituye infracción de velocidad"
    },
    key_vocabulary: [
      { term: "señal R-301", pos: "sustantivo técnico", translation_ru: "знак R-301 (красный круг с числом скорости)", note: "Запрещает движение со скоростью выше указанной" },
      { term: "en el mismo poste que señal de peligro", pos: "locución adverbial", translation_ru: "на одной стойке со знаком опасности", note: "Ограничение скорости действует только на протяжении опасного участка!" },
      { term: "fin de prohibiciones (R-500)", pos: "sustantivo técnico", translation_ru: "знак R-500 (конец всех ограничений)", note: "Белый круг с диагональными черными полосами" }
    ]
  },
  {
    id: "T05_S34",
    section_num: 8,
    section_title_es: "8. Señal R-407a de velocidad mínima y marcas viales",
    section_title_ru: "8. Знак R-407a (Минимальная скорость) и дорожная разметка",
    source_text_es: "La señal redonda de fondo azul de velocidad mínima (R-407a) obliga a circular, por lo menos, a la velocidad indicada por la cifra en kilómetros por hora. Cuando una señal de velocidad máxima esté pintada sobre el pavimento en un carril delimitado por líneas longitudinales, la prohibición se refiere exclusivamente a los vehículos que circulen por dicho carril.",
    translation_ru: "Круглый синий знак минимальной скорости (R-407a) обязывает водителей двигаться со скоростью не менее указанной цифры в км/ч. Когда знак максимальной скорости нанесен краской на дорожное полотно внутри полосы движения, ограниченной продольными линиями, это ограничение распространяется исключительно на автомобили, движущиеся по данной полосе.",
    linguistic_breakdown: {
      syntax_pattern: "Oraciones atributivas coordinadas que regulan 1) señal de obligación circular azul y 2) efecto territorializado de marcas viales delimitadas.",
      deontic_modality: "OBLIGACIÓN DE VELOCIDAD MÍNIMA Y VINCULACIÓN EXCLUSIVA DE CARRIL",
      modality_marker: "obliga a circular por lo menos a, la prohibición se refiere exclusivamente a los que circulen por dicho carril",
      subject_target: "Conductores que circulan por la vía o carril afectado",
      scope_categories: ["Señales de obligación", "Marcas viales", "Uso de carril"],
      action_predicate: "Cumplimiento del mínimo prescrito o sujeción al límite pintado en el carril",
      conditions_exceptions: "Si la marca de velocidad sobre el asfalto no está en un carril delimitado, afecta a toda la calzada",
      legal_consequences: "No alcanzar la velocidad mínima señalizada por R-407a sin causa justificada es sancionable"
    },
    key_vocabulary: [
      { term: "señal R-407a", pos: "sustantivo técnico", translation_ru: "знак R-407a (синий круг с белыми цифрами)", note: "Обязывает ехать НЕ МЕНЬШЕ указанной скорости" },
      { term: "por lo menos a la velocidad indicada", pos: "locución adverbial", translation_ru: "как минимум с указанной скоростью", note: "Смысл знака предписания минимума" },
      { term: "carril delimitado por líneas", pos: "sustantivo + participio", translation_ru: "полоса, выделенная разметкой", note: "Цифра на асфальте полосы обязывает только водителей этой полосы" }
    ]
  },
  {
    id: "T05_S35",
    section_num: 8,
    section_title_es: "8. Señales de velocidad aconsejada: S-7 y S-9",
    section_title_ru: "8. Рекомендуемая скорость: Знаки S-7 и S-9",
    source_text_es: "La señal cuadrada de fondo azul de velocidad máxima aconsejada (S-7) recomienda una velocidad aproximada de circulación que se aconseja no sobrepasar, aunque las condiciones sean favorables. La señal de intervalo aconsejado (S-9) recomienda mantenerse entre ambos valores. Ninguna de estas señales prohíbe ni sanciona por sí sola el circular a otra velocidad.",
    translation_ru: "Квадратный синий знак рекомендуемой скорости (S-7) рекомендует примерную скорость движения, которую советуется не превышать даже при благоприятных погодных условиях. Знак рекомендуемого диапазона (S-9) советует удерживать скорость в указанных пределах. Ни один из этих знаков сам по себе не запрещает и не наказывает штрафом за движение с другой скоростью.",
    linguistic_breakdown: {
      syntax_pattern: "Oraciones explicativas coordinadas de valor modal de recomendación/consejo ('recomienda... se aconseja no sobrepasar... no prohíbe ni sanciona').",
      deontic_modality: "RECOMENDACIÓN TÉCNICA NO PUNITIVA",
      modality_marker: "recomienda una velocidad que se aconseja no sobrepasar, ninguna prohíbe ni sanciona",
      subject_target: "Conductores informados",
      scope_categories: ["Señales de indicación general", "Recomendación", "S-7 y S-9"],
      action_predicate: "Toma de razón del consejo técnico para adecuar la marcha con seguridad",
      conditions_exceptions: "Si colocada bajo una señal de peligro, la recomendación rige en todo el tramo peligroso",
      legal_consequences: "Circular a mayor velocidad que la aconsejada en S-7 NO es infracción en sí, salvo si se comete negligencia o pérdida de control"
    },
    key_vocabulary: [
      { term: "señal S-7", pos: "sustantivo técnico", translation_ru: "знак S-7 (квадратный синий с белыми цифрами)", note: "Рекомендуемая скорость: советует, но НЕ штрафует за превышение" },
      { term: "velocidad máxima aconsejada", pos: "sustantivo + adjetivo", translation_ru: "рекомендуемая максимальная скорость", note: "Форма квадратная = рекомендация, форма круглая = запрет/обязанность" },
      { term: "intervalo aconsejado (S-9)", pos: "sustantivo + adjetivo", translation_ru: "рекомендуемый интервал скоростей (знак S-9)", note: "Диапазон рекомендуемой скорости (напр. 70-90)" }
    ]
  },
  {
    id: "T05_S36",
    section_num: 9,
    section_title_es: "9. Reducción considerable de velocidad y advertencia previa",
    section_title_ru: "9. Значительное снижение скорости и обязательное предупреждение",
    source_text_es: "Salvo en caso de inminente peligro, todo conductor que vaya a reducir considerablemente la velocidad de su vehículo deberá cerciorarse de que puede hacerlo sin riesgo y está obligado a advertirlo previamente mediante el empleo reiterado de las luces de frenado o moviendo el brazo alternativamente de arriba abajo con movimientos cortos y rápidos.",
    translation_ru: "За исключением случаев неминуемой опасности, любой водитель, намеревающийся значительно снизить скорость своего автомобиля, обязан убедиться, что он может сделать это без риска для других, и обязан заранее предупредить об этом многократным нажатием на педаль тормоза (миганием стоп-сигналов) либо покачиванием руки вверх-вниз короткими и быстрыми движениями.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva compleja con cláusula de excepción inicial ('Salvo en caso de inminente peligro...') y dos mandatos concurrentes ('deberá cerciorarse' y 'está obligado a advertirlo').",
      deontic_modality: "OBLIGACIÓN PREVENTIVA DE SEÑALIZACIÓN CON EXCEPCIÓN DE FUERZA MAYOR",
      modality_marker: "salvo en caso de inminente peligro, deberá cerciorarse, está obligado a advertirlo previamente",
      subject_target: "Todos los conductores que disminuyen de forma drástica la marcha",
      scope_categories: ["Frenado", "Señalización de maniobras", "Prevención de alcance"],
      action_predicate: "Verificación retrovisora y emisión reiterada de pulsos lumínicos o gestuales",
      conditions_exceptions: "En caso de inminente peligro (obstáculo súbito, accidente imprevisto), la frenada de emergencia sin previo aviso está exenta de sanción",
      legal_consequences: "Frenar bruscamente sin justificación ('frenazo') es infracción grave por conducción negligente"
    },
    key_vocabulary: [
      { term: "salvo en caso de inminente peligro", pos: "locución exceptiva", translation_ru: "кроме случаев неминуемой опасности", note: "Единственное законное оправдание резкого торможения без предупреждения" },
      { term: "empleo reiterado de las luces de frenado", pos: "sustantivo + locución", translation_ru: "многократное прерывистое нажатие на тормоз", note: "Подача световых импульсов стоп-сигналами для предупреждения сзади идущих" },
      { term: "brazo de arriba abajo", pos: "locución gestual", translation_ru: "движение руки вверх-вниз короткими взмахами", note: "Официальный ручной сигнал резкого снижения скорости" }
    ]
  },
  {
    id: "T05_S37",
    section_num: 10,
    section_title_es: "10. Distancia de seguridad frontal y adelantamiento",
    section_title_ru: "10. Дистанция безопасности и интервал для обгона",
    source_text_es: "Todo conductor de un vehículo que circule detrás de otro deberá dejar entre ambos un espacio libre que le permita detenerse en caso de frenado brusco sin colisionar con él. Además, si no tiene propósito de adelantar, deberá mantener una distancia suplementaria que permita al que le siga adelantarle con seguridad. Se permite a las bicicletas circular en grupo sin mantener dicha separación.",
    translation_ru: "Любой водитель транспортного средства, движущегося позади другого, обязан соблюдать дистанцию, позволяющую остановиться в случае резкого торможения впереди идущего ТС без столкновения с ним. Кроме того, если водитель не намерен совершать обгон, он обязан держать дополнительную дистанцию, позволяющую следующему за ним автомобилю безопасно обогнать его и перестроиться. Велосипедистам разрешается двигаться в группе (пелотоне) без соблюдения этой дистанции между собой.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva doble con distinción de dos deberes jurídicos: 1) distancia de detención propia, 2) distancia de fluidez para terceros, complementada con cláusula permisiva para ciclistas.",
      deontic_modality: "DOBLE OBLIGACIÓN DE SEPARACIÓN CON EXCEPCIÓN A FAVOR DE CICLISTAS",
      modality_marker: "deberá dejar un espacio que le permita detenerse sin colisionar, deberá mantener una distancia suplementaria, se permite a las bicicletas en grupo",
      subject_target: "Todos los conductores que siguen a otro vehículo",
      scope_categories: ["Distancia de seguridad", "Adelantamiento", "Pelotón ciclista"],
      action_predicate: "Cálculo y mantenimiento de margen espacial preventivo y cooperativo",
      conditions_exceptions: "Los ciclistas en grupo constituyen una unidad de tráfico y están exentos de guardar separación mutua",
      legal_consequences: "No mantener la distancia de seguridad frontal acarrea sanción grave de 200€ y pérdida de 4 puntos"
    },
    key_vocabulary: [
      { term: "distancia de seguridad", pos: "sustantivo + locución", translation_ru: "дистанция безопасности", note: "Пространство для полной остановки без столкновения при резком торможении лидера" },
      { term: "permitir ser adelantado", pos: "locución verbal", translation_ru: "позволить себя обогнать", note: "Окно для безопасного возвращения обгоняющего в правую полосу" },
      { term: "bicicletas en grupo", pos: "sustantivo + locución", translation_ru: "велосипедисты в группе (пелотон)", note: "Им разрешено ехать вплотную друг к другу без дистанции" }
    ]
  },
  {
    id: "T05_S38",
    section_num: 10,
    section_title_es: "10. Separación obligatoria de 50 metros y excepciones",
    section_title_ru: "10. Обязательная дистанция 50 метров и 4 исключения",
    source_text_es: "Los vehículos con masa máxima autorizada superior a 3.500 kg y los vehículos y conjuntos de vehículos de más de 10 metros de longitud total deberán guardar una separación mínima de 50 metros. Esta obligación no será aplicable: 1) en poblado, 2) donde esté prohibido el adelantamiento, 3) donde haya más de un carril para su sentido, y 4) cuando la circulación esté tan saturada que no permita adelantar.",
    translation_ru: "Транспортные средства с разрешенной максимальной массой более 3500 кг, а также автомобили и автопоезда общей длиной более 10 метров обязаны соблюдать минимальную дистанцию до впереди идущего ТС не менее 50 метров. Это требование не применяется в 4 случаях: 1) в населенном пункте, 2) на участках, где обгон запрещен, 3) на дорогах, имеющих более одной полосы в данном направлении, и 4) при сильных заторах, когда обгон невозможен.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva cuantificada ('deberán guardar separación mínima de 50 metros') seguida de enumeración taxativa tetramembre de exclusiones legales ('no será aplicable: 1, 2, 3, 4').",
      deontic_modality: "OBLIGACIÓN CUANTIFICADA CON CATÁLOGO CERRADO DE EXCLUSIONES",
      modality_marker: "deberán guardar separación mínima de 50 metros, no será aplicable en las siguientes situaciones",
      subject_target: "Vehículos pesados (>3.500 kg MMA) o largos (>10 m longitud)",
      scope_categories: ["Vehículos pesados", "Conjuntos de vehículos", "Separación de 50 metros"],
      action_predicate: "Mantenimiento estricto del colchón de 50 metros en carreteras interurbanas de un solo carril por sentido",
      conditions_exceptions: "REGLA DE EXAMEN DGT: En poblado, con varios carriles, con prohibición de adelantar o en atasco NO rige la distancia de 50 metros (sólo la distancia de frenado)",
      legal_consequences: "Acercarse a menos de 50 metros impide adelantar a turismos y genera riesgo extremo de colisión por alcance masiva"
    },
    key_vocabulary: [
      { term: "separación mínima de 50 metros", pos: "sustantivo + numeral", translation_ru: "минимальная дистанция 50 метров", note: "Обязательна для грузовиков > 3,5т или длинномеров > 10м" },
      { term: "más de 10 metros de longitud", pos: "locución adjetiva", translation_ru: "длиной более 10 метров", note: "Критерий длины автопоезда или автобуса для правила 50м" },
      { term: "cuatro excepciones de los 50 m", pos: "locución sustantiva", translation_ru: "4 исключения из правила 50 метров", note: "Город, обгон запрещен, 2+ полосы в направлении, дорожный затор" }
    ]
  }
];

console.log(`Generated ${rules.length} rules.`);
