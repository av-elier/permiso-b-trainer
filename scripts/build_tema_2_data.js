/**
 * Builder script for Tema 2 Linguistic Rules and 1:1 Quiz Bank
 * Generates data/tema_2_linguistic_rules.json and data/tema_2_quiz.json
 * with 100% atomic coverage, deontic analysis, and authentic DGT distractors.
 */

const fs = require('fs');
const path = require('path');

const rules = [
  // SECTION 0: General Introduction & Limits
  {
    id: "T02_S01",
    section_num: 0,
    section_title_es: "0. Límites generales de personas",
    section_title_ru: "0. Общие ограничения по числу пассажиров",
    source_text_es: "El número de personas transportadas en un vehículo no podrá ser superior al de las plazas que tenga autorizadas.",
    translation_ru: "Количество перевозимых в транспортном средстве людей не может превышать число разрешенных мест.",
    linguistic_breakdown: {
      syntax_pattern: "Oración simple enunciativa negativa con perífrasis modal de posibilidad/prohibición ('no podrá ser superior a').",
      deontic_modality: "PROHIBITION / LIMIT",
      modality_marker: "no podrá ser superior",
      subject_target: "Número de personas transportadas en el vehículo",
      scope_categories: ["Todo tipo de vehículos a motor y remolques", "Permiso de circulación y ficha técnica"],
      action_predicate: "Limitación estricta al número de plazas homologadas en la ficha técnica",
      conditions_exceptions: "Ninguna; no se permite rebasar el número de plazas bajo ningún concepto ni para trayectos cortos",
      legal_consequences: "Infracción grave o muy grave por exceso de ocupación (> 50% de las plazas autorizadas conlleva inmovilización del vehículo y retirada de puntos)"
    },
    key_vocabulary: [
      { term: "personas transportadas", pos: "sustantivo + participio", translation_ru: "перевозимые лица / пассажиры", note: "Включает водителя и всех пассажиров независимо от возраста" },
      { term: "plazas autorizadas", pos: "sustantivo + adjetivo", translation_ru: "разрешенные (по паспорту) места", note: "Указывается в Permiso de Circulación (casilla S.1)" },
      { term: "no podrá ser superior", pos: "perífrasis modal negativa", translation_ru: "не может быть больше", note: "Категорический юридический запрет превышения" }
    ]
  },
  {
    id: "T02_S02",
    section_num: 0,
    section_title_es: "0. Límite de Masa Máxima Autorizada",
    section_title_ru: "0. Ограничение разрешенной максимальной массы",
    source_text_es: "En ningún caso podrá sobrepasarse, entre viajeros y equipaje, la masa máxima autorizada para el vehículo.",
    translation_ru: "Ни в коем случае нельзя превышать разрешенную максимальную массу транспортного средства за счет пассажиров и багажа.",
    linguistic_breakdown: {
      syntax_pattern: "Oración pasiva refleja con locución adverbial enfática de negación absoluta ('En ningún caso se podrá sobrepasar...').",
      deontic_modality: "PROHIBITION",
      modality_marker: "En ningún caso se podrá sobrepasar",
      subject_target: "Conductor y titular del vehículo",
      scope_categories: ["Masa Máxima Autorizada (MMA)", "Cómputo combinado de ocupantes y carga"],
      action_predicate: "Prohibición de circular con sobrecarga respecto a la MMA homologada",
      conditions_exceptions: "Sin excepciones; la MMA es el límite técnico y legal infranqueable",
      legal_consequences: "Sanción económica e inmovilización inmediata del vehículo si se detecta exceso de peso en báscula"
    },
    key_vocabulary: [
      { term: "en ningún caso", pos: "locución adverbial", translation_ru: "ни в коем случае", note: "Маркер абсолютного запрета без исключений" },
      { term: "masa máxima autorizada (MMA)", pos: "locución sustantiva técnica", translation_ru: "разрешенная максимальная масса (РММ)", note: "Максимальный вес ТС с полной нагрузкой для движения по дорогам" },
      { term: "sobrepasar", pos: "verbo transitivo", translation_ru: "превышать", note: "Превосходить лимит массы" }
    ]
  },

  // SECTION 1: Emplazamiento y acondicionamiento de las personas
  {
    id: "T02_S03",
    section_num: 1,
    section_title_es: "1. Uso universal de sistemas de retención",
    section_title_ru: "1. Всеобщее использование систем безопасности",
    source_text_es: "El conductor y los ocupantes de los vehículos estarán obligados a utilizar, debidamente abrochados, los cinturones de seguridad homologados, tanto en la circulación por vías urbanas como interurbanas.",
    translation_ru: "Лица, находящиеся в транспортном средстве, обязаны использовать ремень безопасности или другие омологированные удерживающие устройства, адаптированные к их росту и весу.",
    linguistic_breakdown: {
      syntax_pattern: "Oración con perífrasis deóntica de obligación directa ('deben utilizar...') y régimen disyuntivo ('u otros sistemas homologados').",
      deontic_modality: "OBLIGATION",
      modality_marker: "deben utilizar",
      subject_target: "Todos los ocupantes del vehículo (conductor y pasajeros)",
      scope_categories: ["Cinturón de seguridad de tres puntos", "Sistemas de retención infantil (SRI) homologados"],
      action_predicate: "Uso obligatorio, correcto y abrochado de sistemas de sujeción homologados",
      conditions_exceptions: "Adaptación estricta a la talla y el peso del ocupante; exenciones médicas acreditadas",
      legal_consequences: "Infracción grave: multa de 200 € y retirada de 4 puntos al conductor (si no lo lleva el conductor; los pasajeros responden de su propia multa sin puntos)"
    },
    key_vocabulary: [
      { term: "sistemas de retención homologados", pos: "sustantivo + adjetivo", translation_ru: "омологированные удерживающие устройства", note: "Сертифицированные по евростандартам (ECE R44/04 или R129 i-Size)" },
      { term: "talla y peso", pos: "sustantivo + conjunción + sustantivo", translation_ru: "рост и вес", note: "Критерий подбора удерживающей системы (не возраст!)" },
      { term: "cinturón de seguridad", pos: "sustantivo compuesto", translation_ru: "ремень безопасности", note: "Основное средство пассивной безопасности" }
    ]
  },
  {
    id: "T02_S04",
    section_num: 1,
    section_title_es: "1. Regla de oro de menores: estatura <= 1,35 m y plazas traseras",
    section_title_ru: "1. Золотое правило детей: рост <= 1,35 м и задние сиденья",
    source_text_es: "En todo caso, los menores de edad de estatura igual o inferior a 135 centímetros deberán utilizar sistemas de retención infantil y situarse en el vehículo de acuerdo con lo dispuesto en los apartados siguientes. Dichos ocupantes deberán utilizar sistemas de retención infantil homologados debidamente adaptados a su talla y peso y deberán situarse en los asientos traseros.",
    translation_ru: "Несовершеннолетние дети, чей рост равен или менее 1,35 м, обязаны занимать задние сиденья автомобиля, всегда используя омологированное удерживающее устройство в соответствии с их ростом и весом.",
    linguistic_breakdown: {
      syntax_pattern: "Oración de relativo especificativa con cuantificador de umbral ('igual o inferior a 1,35 m') y adverbio deóntico ('obligatoriamente').",
      deontic_modality: "OBLIGATION / DGT GOLDEN RULE",
      modality_marker: "ocuparán obligatoriamente / utilizando siempre",
      subject_target: "Menores de edad con estatura <= 135 cm",
      scope_categories: ["Asientos traseros", "Dispositivos de Retención Infantil (SRI)"],
      action_predicate: "Obligación de viajar en plazas traseras con silla homologada adaptada",
      conditions_exceptions: "Únicamente 3 excepciones tasadas reglamentariamente",
      legal_consequences: "Multa de 200 €, retirada de 4 puntos al conductor e inmovilización cautelar del vehículo si viaja sin SRI"
    },
    key_vocabulary: [
      { term: "estatura igual o inferior a 1,35 m", pos: "sintagma cuantitativo", translation_ru: "рост 135 см или менее", note: "Главный порог DGT: именно 1,35 м, а не возраст (не 12 лет!)" },
      { term: "ocuparán obligatoriamente", pos: "futuro con valor deóntico + adverbio", translation_ru: "обязаны занимать", note: "Императивное предписание закона" },
      { term: "asientos traseros", pos: "sustantivo + adjetivo", translation_ru: "задние сиденья", note: "Самое безопасное место для ребенка в автомобиле" }
    ]
  },
  {
    id: "T02_S05",
    section_num: 1,
    section_title_es: "1. Excepción 1 asiento delantero: Vehículo sin asientos traseros",
    section_title_ru: "1. Исключение 1 для переднего сиденья: Автомобиль без задних мест",
    source_text_es: "Excepcionalmente, los menores de estatura igual o inferior a 1,35 m podrán viajar en el asiento delantero si el vehículo no dispone de asientos traseros.",
    translation_ru: "В порядке исключения дети ростом 1,35 м и менее могут ехать на переднем сиденье, если в транспортном средстве нет задних сидений.",
    linguistic_breakdown: {
      syntax_pattern: "Oración concesiva/excepcional con adverbio inicial ('Excepcionalmente') y prótasis condicional ('si el vehículo no dispone de...').",
      deontic_modality: "PERMISSION / EXCEPTION",
      modality_marker: "Excepcionalmente... podrán",
      subject_target: "Menores de estatura <= 1,35 m en vehículos biplaza o furgonetas sin plazas traseras",
      scope_categories: ["Asiento del copiloto", "Vehículos biplaza", "Vehículos comerciales"],
      action_predicate: "Permisión legal de instalar el SRI en el asiento del copiloto",
      conditions_exceptions: "Que el vehículo carezca por diseño de plazas traseras homologadas",
      legal_consequences: "Uso legal del asiento delantero siempre que se use el SRI correspondiente y se observe la norma del airbag"
    },
    key_vocabulary: [
      { term: "excepcionalmente", pos: "adverbio modal", translation_ru: "в виде исключения", note: "Допускается только при невозможности соблюсти общее правило" },
      { term: "no dispone de asientos traseros", pos: "cláusula negativa", translation_ru: "не имеет задних сидений", note: "Например, спортивный двухместный автомобиль или коммерческий фургон" },
      { term: "podrán viajar", pos: "perífrasis modal de permiso", translation_ru: "могут ехать", note: "Право, а не обязанность" }
    ]
  },
  {
    id: "T02_S06",
    section_num: 1,
    section_title_es: "1. Excepción 2 asiento delantero: Plazas traseras ocupadas por otros menores",
    section_title_ru: "1. Исключение 2 для переднего сиденья: Задние места заняты другими детьми",
    source_text_es: "Podrán ocupar el asiento delantero cuando todas las plazas traseras estén ya ocupadas por otros menores de edad en las mismas condiciones (con su correspondiente sistema de retención).",
    translation_ru: "Они могут занять переднее сиденье, когда все задние места уже заняты другими несовершеннолетними в тех же условиях (со своими детскими креслами).",
    linguistic_breakdown: {
      syntax_pattern: "Oración subordinada temporal-condicional ('cuando todas las plazas traseras estén ya ocupadas...').",
      deontic_modality: "PERMISSION / EXCEPTION",
      modality_marker: "Podrán ocupar cuando estén ocupadas",
      subject_target: "Menor adicional que no cabe atrás con silla homologada",
      scope_categories: ["Familias numerosas", "Vehículos con 3 o más niños pequeños"],
      action_predicate: "Ubicación del menor en el asiento delantero con su SRI",
      conditions_exceptions: "Todas las plazas traseras deben estar efectivamente ocupadas por menores con sus sillitas",
      legal_consequences: "Conducción conforme a la norma sin sanción"
    },
    key_vocabulary: [
      { term: "plazas traseras ocupadas", pos: "sustantivo + adjetivo", translation_ru: "занятые задние места", note: "Должны быть заняты именно детьми в креслах, а не багажом!" },
      { term: "en las mismas condiciones", pos: "locución adverbial", translation_ru: "в тех же условиях", note: "Рост <= 1,35 м и использование детского кресла" }
    ]
  },
  {
    id: "T02_S07",
    section_num: 1,
    section_title_es: "1. Excepción 3 asiento delantero: Imposibilidad técnica de instalar SRI atrás",
    section_title_ru: "1. Исключение 3 для переднего сиденья: Техническая невозможность установки кресла сзади",
    source_text_es: "Podrán viajar en el asiento delantero cuando no sea posible instalar en los asientos traseros todos los sistemas de retención infantil necesarios.",
    translation_ru: "Они могут ехать на переднем сиденье, когда на задних сиденьях невозможно установить все необходимые детские удерживающие системы.",
    linguistic_breakdown: {
      syntax_pattern: "Oración subordinada adverbial con predicado de imposibilidad física/técnica ('cuando no sea posible instalar...').",
      deontic_modality: "PERMISSION / EXCEPTION",
      modality_marker: "Podrán viajar cuando no sea posible",
      subject_target: "Menor de estatura <= 1,35 m",
      scope_categories: ["Incompatibilidad de anchura del asiento trasero", "Falta de cinturones de seguridad o anclajes Isofix traseros"],
      action_predicate: "Autorización para colocar el SRI en la plaza delantera",
      conditions_exceptions: "Imposibilidad real y demostrable de encajar todas las sillitas en la banqueta trasera",
      legal_consequences: "Permite la circulación legal sin infracción"
    },
    key_vocabulary: [
      { term: "no sea posible instalar", pos: "cláusula modal de imposibilidad", translation_ru: "невозможно установить", note: "Техническая или физическая несовместимость (например, 3 кресла не помещаются по ширине)" },
      { term: "sistemas de retención infantil (SRI)", pos: "locución sustantiva técnica", translation_ru: "детские удерживающие системы (ДУУ)", note: "Официальное обозначение автокресел и бустеров" }
    ]
  },
  {
    id: "T02_S08",
    section_num: 1,
    section_title_es: "1. Airbag frontal y sentido contrario a la marcha",
    section_title_ru: "1. Фронтальная подушка безопасности и кресло против хода движения",
    source_text_es: "En caso de que ocupen los asientos delanteros y el vehículo disponga de airbag frontal, únicamente podrán utilizar sistemas de retención orientados hacia atrás si el airbag ha sido desactivado.",
    translation_ru: "В случае если они занимают передние сиденья и автомобиль оснащен фронтальной подушкой безопасности, использовать кресла против хода движения разрешается исключительно при условии отключения подушки.",
    linguistic_breakdown: {
      syntax_pattern: "Estructura condicional compleja ('En caso de que...') con operador restrictivo exclusivo ('únicamente podrán... si...').",
      deontic_modality: "CONDITIONAL PERMISSION / CRITICAL SAFETY PROHIBITION",
      modality_marker: "únicamente podrán... si el airbag ha sido desactivado",
      subject_target: "Menor en asiento delantero con sillita a contramarcha",
      scope_categories: ["Airbag frontal de pasajero", "Sistemas en sentido contrario a la marcha (Grupo 0 / 0+)"],
      action_predicate: "Desconexión obligatoria del airbag antes de colocar la silla hacia atrás",
      conditions_exceptions: "Si el airbag no se puede desactivar, está TERMINANTEMENTE PROHIBIDO poner la silla a contramarcha delante",
      legal_consequences: "Peligro mortal para el menor en caso de colisión; infracción muy grave con responsabilidad del conductor"
    },
    key_vocabulary: [
      { term: "orientados hacia atrás", pos: "adjetivo participial + locución adverbial", translation_ru: "направленные против хода движения (спиной вперед)", note: "Положение 'a contramarcha' — самое безопасное для шеи младенцев" },
      { term: "airbag frontal desactivado", pos: "sustantivo + adjetivo + participio", translation_ru: "отключенная фронтальная подушка безопасности", note: "Срабатывание подушки при ударе ломает корпус кресла и приводит к гибели ребенка" },
      { term: "únicamente", pos: "adverbio de exclusión", translation_ru: "исключительно / только", note: "Строгое непреложное условие" }
    ]
  },
  {
    id: "T02_S09",
    section_num: 1,
    section_title_es: "1. Menores con estatura superior a 1,35 m",
    section_title_ru: "1. Дети ростом более 1,35 м",
    source_text_es: "Los menores de edad de estatura superior a 135 centímetros no están obligados a utilizar sistemas de retención infantil ni a situarse en los asientos traseros. En todo caso, deberán utilizar, debidamente abrochado, el cinturón de seguridad homologado.",
    translation_ru: "Когда рост несовершеннолетних превышает 1,35 м, они могут занимать переднее сиденье, используя ремень безопасности для взрослых.",
    linguistic_breakdown: {
      syntax_pattern: "Oración subordinada temporal con valor condicional de umbral superado ('Cuando la estatura... sea superior a 1,35 m, podrán...').",
      deontic_modality: "PERMISSION / LEGAL THRESHOLD",
      modality_marker: "podrán ocupar utilizando",
      subject_target: "Menores de estatura > 1,35 m (hasta 1,50 m recomendable)",
      scope_categories: ["Asiento delantero o trasero", "Cinturón de seguridad para adultos"],
      action_predicate: "Habilitación legal para prescindir del SRI y utilizar el cinturón estándar delante",
      conditions_exceptions: "Aunque es legal el cinturón directo a partir de 1,36 m, la DGT recomienda continuar usando elevador con respaldo hasta 1,50 m",
      legal_consequences: "Uso plenamente legal del cinturón de adultos en cualquier plaza del vehículo"
    },
    key_vocabulary: [
      { term: "estatura superior a 1,35 m", pos: "sintagma cuantitativo", translation_ru: "рост более 1,35 м", note: "Граница перехода на взрослый ремень безопасности" },
      { term: "cinturón para adultos", pos: "sustantivo + prep + sustantivo", translation_ru: "ремень безопасности для взрослых", note: "Штатный трехточечный ремень автомобиля" }
    ]
  },
  {
    id: "T02_S10",
    section_num: 1,
    section_title_es: "1. Prohibición de transporte en emplazamientos indebidos",
    section_title_ru: "1. Запрет перевозки людей в непредназначенных местах",
    source_text_es: "Está prohibido transportar personas en emplazamiento distinto al destinado y acondicionado para ellas en los vehículos.",
    translation_ru: "Запрещено перевозить людей в местах, отличных от предназначенных и оборудованных для них.",
    linguistic_breakdown: {
      syntax_pattern: "Oración impersonal con predicado pasivo de prohibición categórica ('Está prohibido transportar...').",
      deontic_modality: "PROHIBITION",
      modality_marker: "Está prohibido",
      subject_target: "Conductor del vehículo",
      scope_categories: ["Maleteros", "Cajas abiertas de camionetas o camiones", "Techos, capós o remolques de carga"],
      action_predicate: "Prohibición radical de llevar personas fuera de los asientos homologados",
      conditions_exceptions: "Ninguna en turismos y furgonetas corrientes",
      legal_consequences: "Infracción grave o muy grave por conducción temeraria e inmovilización cautelar"
    },
    key_vocabulary: [
      { term: "emplazamientos distintos", pos: "sustantivo + adjetivo", translation_ru: "непредназначенные места", note: "Кузов пикапа, багажник, грузовой отсек" },
      { term: "acondicionado para ellas", pos: "participio + prep + pronombre", translation_ru: "оборудованные для них", note: "Оснащенные сиденьями и ремнями безопасности" }
    ]
  },
  {
    id: "T02_S11",
    section_num: 1,
    section_title_es: "1. Protección adecuada entre carga y ocupantes en vehículos mixtos",
    section_title_ru: "1. Защитная перегородка между грузом и людьми в грузопассажирских авто",
    source_text_es: "Los vehículos autorizados a transportar simultáneamente personas y carga deberán estar provistos de una protección adecuada a la carga que transporten, de manera que no estorbe a los ocupantes ni pueda dañarlos en caso de ser proyectada.",
    translation_ru: "Транспортные средства, допущенные к одновременной перевозке людей и грузов, должны быть оснащены защитой, соответствующей типу перевозимого груза, так чтобы этот груз не мешал пассажирам и не мог травмировать их в случае вылета при торможении или ударе.",
    linguistic_breakdown: {
      syntax_pattern: "Oración directiva con perífrasis de deber ('deberán estar provistos...') y consecutiva-final ('de tal manera que no estorbe ni pueda dañarlos').",
      deontic_modality: "OBLIGATION / PHYSICAL SAFETY",
      modality_marker: "deberán estar provistos",
      subject_target: "Vehículos mixtos adaptables y derivados de turismo",
      scope_categories: ["Rejas divisorias", "Redes de contención homologadas", "Carga en maletero contiguo a asientos"],
      action_predicate: "Instalación de barrera de protección entre espacio de carga y habitáculo de pasajeros",
      conditions_exceptions: "Obligatorio siempre que se comparta habitáculo con bultos pesados",
      legal_consequences: "Infracción grave por acondicionamiento deficiente de la carga con riesgo para la integridad física"
    },
    key_vocabulary: [
      { term: "vehículos mixtos adaptables", pos: "sustantivo + adjetivos", translation_ru: "грузопассажирские автомобили", note: "ТС, предназначенные для одновременной перевозки груза и людей" },
      { term: "protección adecuada", pos: "sustantivo + adjetivo", translation_ru: "надлежащая защита (сетка, решетка)", note: "Предотвращает эффект 'снаряда' при экстренном торможении" },
      { term: "salir proyectada", pos: "locución verbal pasiva", translation_ru: "вылететь вперед (при ударе/торможении)", note: "Физическое явление инерции тяжелых предметов" }
    ]
  },

  // SECTION 2: Normas relativas a ciclos, ciclomotores y motocicletas
  {
    id: "T02_S12",
    section_num: 2,
    section_title_es: "2. Ocupantes en bicicletas: menor de hasta 7 años",
    section_title_ru: "2. Пассажиры на велосипеде: ребенок до 7 лет",
    source_text_es: "Los ciclos no podrán ser ocupados por más de una persona cuando hayan sido construidos para una sola. Aunque podrán transportar, cuando el conductor sea mayor de edad, un menor de hasta siete años en un asiento adicional homologado.",
    translation_ru: "Велосипеды не могут быть заняты более чем одним человеком, если они сконструированы для одного. Однако совершеннолетний водитель может перевозить ребенка в возрасте до семи лет на дополнительном омологированном сиденье.",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta adversativa-concesiva ('no podrán... Aunque podrán transportar... cuando el conductor sea mayor de edad...').",
      deontic_modality: "PROHIBITION WITH EXCEPTION",
      modality_marker: "no podrán... Aunque podrán transportar cuando",
      subject_target: "Conductores de bicicletas y ciclos",
      scope_categories: ["Ciclos monoplaza", "Asiento adicional infantil homologado"],
      action_predicate: "Autorización condicionada para llevar a un niño de hasta 7 años",
      conditions_exceptions: "1) Conductor mayor de edad (>= 18 años); 2) Menor de hasta 7 años; 3) Asiento adicional homologado",
      legal_consequences: "Multa si el conductor es menor de edad, si el niño supera los 7 años o si el asiento no está homologado"
    },
    key_vocabulary: [
      { term: "menor de hasta siete años", pos: "sintagma cuantitativo", translation_ru: "ребенок в возрасте до 7 лет (включительно)", note: "Точный возрастной предел для велосипеда (не 12 лет!)" },
      { term: "conductor mayor de edad", pos: "sustantivo + locución adjetival", translation_ru: "совершеннолетний водитель (от 18 лет)", note: "Подросток 16-17 лет не имеет права везти ребенка на велосипеде" },
      { term: "asiento adicional homologado", pos: "sustantivo + adjetivos", translation_ru: "дополнительное омологированное сиденье (велокресло)", note: "Кресло с ремнями и защитой для ног от спиц" }
    ]
  },
  {
    id: "T02_S13",
    section_num: 2,
    section_title_es: "2. Casco en vehículos a motor y ciclomotores",
    section_title_ru: "2. Шлем на моторных ТС и мопедах",
    source_text_es: "El conductor y ocupantes de vehículos a motor y ciclomotores están obligados a utilizar el cinturón de seguridad, el casco y demás elementos de protección en los términos que reglamentariamente se determine.",
    translation_ru: "Водитель и пассажиры механических транспортных средств и мопедов обязаны использовать ремень безопасности, шлем и другие защитные элементы в соответствии с правилами.",
    linguistic_breakdown: {
      syntax_pattern: "Oración pasiva con adjetivo participial deóntico ('están obligados a utilizar...') y coordinación copulativa de elementos.",
      deontic_modality: "OBLIGATION",
      modality_marker: "están obligados a utilizar",
      subject_target: "Conductor y pasajeros de motos, ciclomotores, quads y automóviles",
      scope_categories: ["Casco de protección homologado", "Cinturón de seguridad"],
      action_predicate: "Uso obligatorio del casco abrochado en motos y ciclomotores (o cinturón si tiene estructura de autoprotección)",
      conditions_exceptions: "Motos con cabina o estructura de autoprotección y cinturón están exentas de casco",
      legal_consequences: "Multa de 200 € y pérdida de 4 puntos para el conductor de moto/ciclomotor sin casco o mal abrochado"
    },
    key_vocabulary: [
      { term: "están obligados", pos: "perífrasis de obligación", translation_ru: "обязаны", note: "Прямая безусловная обязанность" },
      { term: "casco de protección", pos: "sustantivo compuesto", translation_ru: "защитный шлем", note: "Обязан быть правильно застегнут (abrochado)" },
      { term: "elementos de protección", pos: "sustantivo + prep + sustantivo", translation_ru: "элементы защиты", note: "Перчатки, куртки, очки" }
    ]
  },
  {
    id: "T02_S14",
    section_num: 2,
    section_title_es: "2. Casco en Vehículos de Movilidad Personal (VMP)",
    section_title_ru: "2. Шлем на электросамокатах (VMP)",
    source_text_es: "El conductor de un vehículo de movilidad personal estará obligado a utilizar casco de protección en los términos que reglamentariamente se determine.",
    translation_ru: "Водитель средства персональной мобильности (электросамоката) обязан использовать защитный шлем на условиях, определенных нормативными актами.",
    linguistic_breakdown: {
      syntax_pattern: "Oración deóntica en futuro legal ('estará obligado a utilizar casco...').",
      deontic_modality: "OBLIGATION",
      modality_marker: "estará obligado a utilizar",
      subject_target: "Conductor de patinete eléctrico / VMP",
      scope_categories: ["VMP (patinetes de 1 o más ruedas)", "Ordenanzas municipales y normativa DGT"],
      action_predicate: "Uso obligatorio de casco al circular en patinete eléctrico",
      conditions_exceptions: "Regulado por la Ley de Tráfico y concretado por las ordenanzas de cada ayuntamiento",
      legal_consequences: "Multa de 200 € por circular sin casco en los municipios donde es preceptivo e inmovilización cautelar"
    },
    key_vocabulary: [
      { term: "vehículo de movilidad personal (VMP)", pos: "locución sustantiva legal", translation_ru: "средство персональной мобильности (электросамокат)", note: "Одноместное ТС с электроприводом со скоростью 6-25 км/ч" },
      { term: "estará obligado", pos: "futuro de obligación jurídica", translation_ru: "будет обязан / обязан", note: "Правовая норма Закона о дорожном движении" }
    ]
  },
  {
    id: "T02_S15",
    section_num: 2,
    section_title_es: "2. Regulación del casco en bicicletas",
    section_title_ru: "2. Правила ношения шлема велосипедистами",
    source_text_es: "El conductor y, en su caso, los ocupantes de bicicletas estarán obligados a utilizar el casco de protección en las vías interurbanas, y siempre en cualquier vía los menores de dieciséis años.",
    translation_ru: "Водитель и пассажиры велосипедов обязаны использовать защитный шлем на загородных дорогах, а несовершеннолетние младше шестнадцати лет — всегда на любых дорогах.",
    linguistic_breakdown: {
      syntax_pattern: "Coordinación de regímenes espaciales y de edad ('en vías interurbanas, y siempre en cualquier vía los menores de 16 años').",
      deontic_modality: "OBLIGATION / DUAL REGIME",
      modality_marker: "estarán obligados... siempre... menores de 16",
      subject_target: "Ciclistas (adultos y menores)",
      scope_categories: ["Vías interurbanas (todos)", "Vías urbanas (menores de 16 obligados; mayores recomendable)"],
      action_predicate: "Uso de casco ciclista homologado",
      conditions_exceptions: "En vías interurbanas los adultos pueden no usarlo por: 1) rampas ascendentes prolongadas; 2) calor extremo; 3) razones médicas justificadas",
      legal_consequences: "Multa de 200 € sin pérdida de puntos (la infracción de menores la abonan los padres)"
    },
    key_vocabulary: [
      { term: "menores de dieciséis años", pos: "sintagma de edad", translation_ru: "лица моложе 16 лет", note: "Обязаны носить шлем ВЕЗДЕ, включая город и велодорожки!" },
      { term: "vías interurbanas", pos: "sustantivo + adjetivo", translation_ru: "загородные (междугородные) дороги", note: "Вне города шлем обязателен для всех велосипедистов" },
      { term: "rampas prolongadas", pos: "sustantivo + adjetivo", translation_ru: "затяжные подъемы", note: "Одно из трех исключений для взрослых на трассе" }
    ]
  },
  {
    id: "T02_S16",
    section_num: 2,
    section_title_es: "2. Pasajero en moto y ciclomotor: regla general de 12 años",
    section_title_ru: "2. Пассажир мотоцикла и мопеда: общее правило 12 лет",
    source_text_es: "En ciclomotores y motocicletas puede viajar, siempre que así conste en su permiso de circulación, un pasajero mayor de 12 años, con casco, a horcajadas, con los pies en los reposapiés laterales y en el asiento correspondiente detrás del conductor.",
    translation_ru: "На мопедах и мотоциклах может ехать (при условии, что это указано в свидетельстве о регистрации) пассажир старше 12 лет, в шлеме, верхом, с ногами на боковых подножках и на соответствующем сиденье позади водителя.",
    linguistic_breakdown: {
      syntax_pattern: "Oración permisiva condicionada con enumeración acumulativa de 5 requisitos técnicos y posturales indispensables.",
      deontic_modality: "PERMISSION WITH RIGID CONDITIONS",
      modality_marker: "puede viajar, siempre que...",
      subject_target: "Pasajero en ciclomotor o motocicleta",
      scope_categories: ["Permiso de circulación (2 plazas)", "Postura y seguridad del acompañante"],
      action_predicate: "Transporte legal de un segundo ocupante en vehículo de 2 ruedas",
      conditions_exceptions: "5 condiciones: 1) Homologado para 2 plazas; 2) > 12 años; 3) Casco; 4) A horcajadas detrás; 5) Pies en reposapiés",
      legal_consequences: "Infracción grave por transportar pasajeros sin cumplir los requisitos reglamentarios"
    },
    key_vocabulary: [
      { term: "mayor de doce años", pos: "sintagma de edad", translation_ru: "старше 12 лет", note: "Базовый возрастной порог пассажира двухколесного ТС" },
      { term: "a horcajadas", pos: "locución adverbial", translation_ru: "верхом (ноги по обе стороны сиденья)", note: "Категорически запрещено сидеть боком" },
      { term: "reposapiés laterales", pos: "sustantivo + adjetivo", translation_ru: "боковые подножки", note: "Ноги обязаны твердо стоять на подножках" },
      { term: "detrás del conductor", pos: "locución preposicional", translation_ru: "позади водителя", note: "Единственно разрешенное место пассажира" }
    ]
  },
  {
    id: "T02_S17",
    section_num: 2,
    section_title_es: "2. Prohibición de pasajero intermedio en motos",
    section_title_ru: "2. Запрет нахождения пассажира между водителем и рулем",
    source_text_es: "En ningún caso podrá situarse el pasajero en lugar intermedio entre la persona que conduce y el manillar de dirección del ciclomotor o motocicleta.",
    translation_ru: "Ни в коем случае пассажир не может располагаться на промежуточном месте между водителем и рулем мопеда или мотоцикла.",
    linguistic_breakdown: {
      syntax_pattern: "Oración enfática con locución de negación radical ('En ningún caso podrá situarse...') y régimen locativo ('entre... y...').",
      deontic_modality: "ABSOLUTE PROHIBITION",
      modality_marker: "En ningún caso podrá situarse",
      subject_target: "Pasajero (especialmente niños pequeños)",
      scope_categories: ["Ciclomotores y motocicletas", "Puesto de conducción"],
      action_predicate: "Prohibición tajante de sentar al niño o adulto entre el conductor y el manillar",
      conditions_exceptions: "Cero excepciones; altamente peligroso por interferir con el manejo de la dirección",
      legal_consequences: "Infracción muy grave por negligencia severa y riesgo inminente de accidente"
    },
    key_vocabulary: [
      { term: "lugar intermedio", pos: "sustantivo + adjetivo", translation_ru: "промежуточное место (между водителем и рулем)", note: "Типичная опасная привычка, строго преследуемая DGT" },
      { term: "manillar de dirección", pos: "sustantivo + prep + sustantivo", translation_ru: "руль мотоцикла/мопеда", note: "Орган управления направлением движения" }
    ]
  },
  {
    id: "T02_S18",
    section_num: 2,
    section_title_es: "2. Excepción de 7 años para hijos en motos",
    section_title_ru: "2. Исключение: дети от 7 лет при поездке с родителями на мотоцикле",
    source_text_es: "Excepcionalmente, los mayores de siete años podrán circular en motocicletas o ciclomotores conducidos por su padre, madre, tutor o personas mayores de edad autorizadas por ellos, siempre que utilicen casco homologado y se cumplan los demás requisitos.",
    translation_ru: "В порядке исключения дети старше семи лет могут ехать на мотоциклах или мопедах под управлением отца, матери, опекуна или уполномоченных ими совершеннолетних лиц, при условии использования омологированного шлема и соблюдения остальных требований.",
    linguistic_breakdown: {
      syntax_pattern: "Oración concesiva con sujeto cuantificado ('mayores de siete años') y cláusula condicional compuesta ('siempre que utilicen... y se cumplan...').",
      deontic_modality: "PERMISSION / EXCEPTION",
      modality_marker: "Excepcionalmente... podrán circular... siempre que",
      subject_target: "Menores de 7 a 11 años",
      scope_categories: ["Padres, tutores o adultos autorizados", "Ciclomotores y motocicletas de 2 plazas"],
      action_predicate: "Rebaja de la edad de 12 a 7 años para hijos o pupilos",
      conditions_exceptions: "1) Conductor: padre, madre, tutor o mayor autorizado; 2) Casco homologado; 3) Llegar a los reposapiés; 4) Sentado detrás a horcajadas",
      legal_consequences: "Si no llega a los reposapiés con los pies, no puede viajar aunque tenga más de 7 años"
    },
    key_vocabulary: [
      { term: "mayores de siete años", pos: "sintagma de edad", translation_ru: "дети старше 7 лет", note: "Минимальный абсолютный возраст для мотоцикла даже с родителями" },
      { term: "padre, madre o tutor", pos: "coordinación sustantiva", translation_ru: "отец, мать или опекун", note: "Круг лиц с родительскими правами" },
      { term: "personas autorizadas", pos: "sustantivo + participio", translation_ru: "уполномоченные лица", note: "Обязательно совершеннолетние (mayores de edad)" }
    ]
  },
  {
    id: "T02_S19",
    section_num: 2,
    section_title_es: "2. Arrastre de remolque por motos, ciclomotores y bicicletas",
    section_title_ru: "2. Буксировка прицепа мотоциклами, мопедами и велосипедами",
    source_text_es: "Las motocicletas, ciclomotores y bicicletas podrán arrastrar un remolque o semirremolque, siempre que no superen el 50 por ciento de la masa en vacío del vehículo tractor, circulen de día y con buena visibilidad, reduzcan la velocidad un 10 por ciento y no transporten personas en él.",
    translation_ru: "Мотоциклы, мопеды и велосипеды могут буксировать прицеп или полуприцеп при условии, что его масса не превышает 50 процентов массы порожнего тягача, движение осуществляется днем и в условиях хорошей видимости, скорость снижена на 10 процентов и в прицепе не перевозятся люди.",
    linguistic_breakdown: {
      syntax_pattern: "Oración habilitadora con cuádruple restricción coordinada ('siempre que no superen el 50%... circulen de día... reduzcan... y no transporten personas').",
      deontic_modality: "CONDITIONAL AUTHORIZATION",
      modality_marker: "podrán arrastrar... siempre que",
      subject_target: "Vehículos de 2 ruedas (motos, ciclomotores, bicis)",
      scope_categories: ["Remolques ligeros de moto", "Normas de circulación diurna"],
      action_predicate: "Autorización de arrastrar remolque con 4 condiciones cumulativas",
      conditions_exceptions: "1) Remolque <= 50% masa en vacío del tractor; 2) Solo de DÍA y con buena visibilidad (NUNCA de noche); 3) Velocidad máxima -10%; 4) Prohibido transportar personas",
      legal_consequences: "Prohibición estricta de arrastrar remolque de noche o con niebla"
    },
    key_vocabulary: [
      { term: "masa en vacío", pos: "locución sustantiva", translation_ru: "масса без нагрузки (тара)", note: "База для расчета 50% веса прицепа" },
      { term: "reducida en un 10 por ciento", pos: "participio + sintagma cuantitativo", translation_ru: "снижена на 10 процентов", note: "Например, если лимит трассы 90, лимит с прицепом = 81 км/ч" },
      { term: "en ningún caso personas", pos: "locución negativa absoluta", translation_ru: "ни в коем случае не перевозить людей в прицепе", note: "Частая ловушка экзаменационных тестов!" }
    ]
  },
  {
    id: "T02_S20",
    section_num: 2,
    section_title_es: "2. Remolques de dos ruedas en vías urbanas",
    section_title_ru: "2. Прицепы для двухколесных ТС на городских улицах",
    source_text_es: "En circulación urbana para el arrastre de remolques por motocicletas, ciclomotores y ciclos se estará a lo dispuesto por las ordenanzas municipales correspondientes.",
    translation_ru: "При движении по городу касательно буксировки прицепов мотоциклами, мопедами и велосипедами применяются положения соответствующих муниципальных постановлений.",
    linguistic_breakdown: {
      syntax_pattern: "Fórmula de remisión competencial ('se estará a lo dispuesto por las ordenanzas municipales').",
      deontic_modality: "LEGAL DELEGATION / MUNICIPAL SCOPE",
      modality_marker: "se estará a lo dispuesto",
      subject_target: "Motos y bicis con remolque en poblado",
      scope_categories: ["Vías urbanas", "Ordenanzas de Movilidad Municipal"],
      action_predicate: "Sujeción a la normativa local de cada ayuntamiento",
      conditions_exceptions: "El municipio puede restringir o regular específicamente el uso de remolques urbanos",
      legal_consequences: "Posible sanción local si la ordenanza municipal prohíbe remolques en determinadas calles peatonales"
    },
    key_vocabulary: [
      { term: "ordenanzas municipales", pos: "sustantivo + adjetivo", translation_ru: "муниципальные постановления (местные законы города)", note: "Регулируют детали движения внутри конкретного населенного пункта" },
      { term: "circulación urbana", pos: "sustantivo + adjetivo", translation_ru: "городское движение (в черте города)", note: "Дороги внутри знаков 'Poblado'" }
    ]
  },

  // SECTION 3: Limitación de dimensiones en los vehículos
  {
    id: "T02_S21",
    section_num: 3,
    section_title_es: "3. Anchura máxima autorizada de los vehículos",
    section_title_ru: "3. Максимальная разрешенная ширина транспортных средств",
    source_text_es: "Como norma general, la anchura máxima autorizada para los vehículos, incluida la carga, es de 2,55 metros, excepto para los vehículos acondicionados que es de 2,60 metros.",
    translation_ru: "Как общее правило, максимальная разрешенная ширина транспортных средств с учетом груза составляет 2,55 метра, за исключением изотермических (рефрижераторных) ТС, для которых она составляет 2,60 метра.",
    linguistic_breakdown: {
      syntax_pattern: "Oración copulativa atributiva con locución modal generalizadora ('Como norma general...') y excepción cualificada ('excepto...').",
      deontic_modality: "TECHNICAL STANDARD / NUMERICAL LIMIT",
      modality_marker: "Como norma general... es de 2,55 m, excepto... 2,60 m",
      subject_target: "Todos los vehículos a motor y remolques (incluida la carga)",
      scope_categories: ["Anchura general: 2,55 metros", "Vehículos acondicionados (frigoríficos, caloríficos): 2,60 metros"],
      action_predicate: "Prohibición de rebasar la cota lateral reglamentaria",
      conditions_exceptions: "Vehículos acondicionados con paredes aislantes >= 45 mm pueden medir hasta 2,60 m",
      legal_consequences: "Requiere autorización especial de transporte especial si supera estas dimensiones"
    },
    key_vocabulary: [
      { term: "anchura máxima autorizada", pos: "sustantivo + adjetivos", translation_ru: "максимальная разрешенная ширина", note: "Стандарт: 2,55 метра" },
      { term: "vehículos acondicionados", pos: "sustantivo + participio", translation_ru: "изотермические / рефрижераторные ТС", note: "С толщиной стенок от 45 мм имеют лимит 2,60 м" },
      { term: "incluida la carga", pos: "participio + sustantivo", translation_ru: "включая груз", note: "Груз не дает права превышать этот предел" }
    ]
  },
  {
    id: "T02_S22",
    section_num: 3,
    section_title_es: "3. Altura máxima autorizada de los vehículos",
    section_title_ru: "3. Максимальная разрешенная высота транспортных средств",
    source_text_es: "La altura máxima incluida la carga, como norma general, es de 4 metros, excepto autobuses urbanos (4,20 metros) y vehículos portavehículos, grúas o contenedores homologados (4,50 metros).",
    translation_ru: "Максимальная высота с учетом груза, как общее правило, составляет 4 метра, за исключением городских автобусов (4,20 метра) и автовозов, эвакуаторов или омологированных контейнеровозов (4,50 метра).",
    linguistic_breakdown: {
      syntax_pattern: "Oración copulativa de límite métrico con enumeración de excepciones tarifadas ('4 m, excepto 4,20 m y 4,50 m').",
      deontic_modality: "TECHNICAL STANDARD / NUMERICAL LIMIT",
      modality_marker: "como norma general es de 4 metros, excepto...",
      subject_target: "Cualquier vehículo que circule por las vías públicas",
      scope_categories: ["Altura estándar: 4,00 m", "Autobuses urbanos: 4,20 m", "Portavehículos y contenedores: 4,50 m"],
      action_predicate: "Respeto del gálibo vertical bajo puentes, catenarias y túneles",
      conditions_exceptions: "Transportes especiales que requieren escolta y permiso",
      legal_consequences: "Infracción grave e inmovilización inmediata por riesgo de impacto con puentes y pasos elevados"
    },
    key_vocabulary: [
      { term: "altura máxima", pos: "sustantivo + adjetivo", translation_ru: "максимальная высота", note: "Общий стандарт: 4,00 метра" },
      { term: "autobuses urbanos", pos: "sustantivo + adjetivo", translation_ru: "городские автобусы", note: "Исключение: до 4,20 м" },
      { term: "portavehículos", pos: "sustantivo compuesto", translation_ru: "автовозы", note: "Исключение: до 4,50 м" }
    ]
  },
  {
    id: "T02_S23",
    section_num: 3,
    section_title_es: "3. Longitudes máximas de vehículos y conjuntos",
    section_title_ru: "3. Максимальная длина транспортных средств и автопоездов",
    source_text_es: "La longitud máxima autorizada es de 12 metros para vehículos rígidos de motor, 16,50 metros para vehículos articulados (tráiler) y 18,75 metros para trenes de carretera.",
    translation_ru: "Максимальная разрешенная длина составляет 12 метров для одиночных жестких моторных ТС, 16,50 метров для сочлененных ТС (тягач с полуприцепом / трейлер) и 18,75 метров для автопоездов.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva con coordinación tripartita de tipologías vehiculares y sus correspondientes límites lineales.",
      deontic_modality: "TECHNICAL STANDARD / LENGTH LIMIT",
      modality_marker: "longitud máxima autorizada es de...",
      subject_target: "Vehículos pesados de transporte de mercancías y viajeros",
      scope_categories: ["Camiones rígidos: 12 m", "Vehículos articulados: 16,50 m", "Trenes de carretera: 18,75 m"],
      action_predicate: "Control de la envolvente de giro y longitud máxima sobre la calzada",
      conditions_exceptions: "Autobuses articulados: 18,75 m; megacamiones especiales (EMS) con permiso especial hasta 25,25 m",
      legal_consequences: "Prohibición de circular sin autorización complementaria de circulación"
    },
    key_vocabulary: [
      { term: "vehículos rígidos", pos: "sustantivo + adjetivo", translation_ru: "одиночные жесткие ТС", note: "Предел длины: 12 метров" },
      { term: "vehículo articulado", pos: "sustantivo + adjetivo", translation_ru: "сочлененное ТС (седельный тягач + полуприцеп)", note: "Предел длины: 16,50 метра" },
      { term: "tren de carretera", pos: "locución sustantiva", translation_ru: "автопоезд (грузовик + прицеп)", note: "Предел длины: 18,75 метра" }
    ]
  },
  {
    id: "T02_S24",
    section_num: 3,
    section_title_es: "3. Señalización V-6 para vehículos de longitud > 12 metros",
    section_title_ru: "3. Знак V-6 для транспортных средств длиной более 12 метров",
    source_text_es: "Los vehículos o conjuntos de vehículos cuya longitud rebase los 12 metros estarán obligados a llevar en su parte posterior la placa V-6 (fondo amarillo reflectante con borde rojo fluorescente).",
    translation_ru: "Транспортные средства или автопоезда, длина которых превышает 12 метров, обязаны нести в задней части табличку V-6 (светоотражающий желтый фон с флуоресцентной красной каймой).",
    linguistic_breakdown: {
      syntax_pattern: "Oración deóntica relativa ('cuya longitud rebase los 12 metros estarán obligados a llevar...').",
      deontic_modality: "OBLIGATION / SIGNPOSTING",
      modality_marker: "estarán obligados a llevar la placa V-6",
      subject_target: "Vehículos y conjuntos de más de 12 metros",
      scope_categories: ["Señal V-6", "Seguridad en adelantamientos"],
      action_predicate: "Advertencia a los conductores que circulan detrás de la gran longitud del vehículo",
      conditions_exceptions: "Puede llevar 1 placa centrada de 1.300 x 250 mm o 2 placas de 500 mm simétricas en los extremos",
      legal_consequences: "Infracción grave por circular sin la señalización reglamentaria de dimensiones"
    },
    key_vocabulary: [
      { term: "rebase los doce metros", pos: "verbo subjuntivo + numeral", translation_ru: "превышает 12 метров", note: "Критерий обязательности знака V-6" },
      { term: "placa V-6", pos: "nombre técnico de señal", translation_ru: "табличка 'Длинномерное ТС' (V-6)", note: "Желтый светоотражающий фон + красная рамка" },
      { term: "borde rojo fluorescente", pos: "sustantivo + adjetivos", translation_ru: "красная флуоресцентная кайма", note: "Ширина каймы 40 мм" }
    ]
  },

  // SECTION 4: Limitación de peso
  {
    id: "T02_S25",
    section_num: 4,
    section_title_es: "4. Límite estricto de peso en carga (por vehículo, ejes y vía)",
    section_title_ru: "4. Строгий лимит фактической массы (по ТС, осям и дороге)",
    source_text_es: "En ningún caso podrá sobrepasarse la masa máxima autorizada para el vehículo, que es la masa máxima para la utilización de un vehículo con carga en circulación por las vías públicas, ni la masa máxima autorizada por eje, que es la masa máxima de un eje o grupo de ejes con carga para utilización en circulación por las vías públicas.",
    translation_ru: "Фактический вес транспортного средства с грузом ни в коем случае не должен превышать максимальный разрешенный вес для самого ТС, для его осей или для дороги, по которой оно движется.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prohibitiva con perífrasis negativa obligativa ('no deberá rebasar en ningún caso...') y coordinación distributiva.",
      deontic_modality: "PROHIBITION",
      modality_marker: "no deberá rebasar en ningún caso",
      subject_target: "Todos los vehículos de transporte de viajeros o mercancías",
      scope_categories: ["MMA del vehículo", "Masa máxima por eje", "Limitación específica de la vía (puentes/calles)"],
      action_predicate: "Imposibilidad jurídica de sobrecargar el vehículo o sus componentes mecánicos",
      conditions_exceptions: "Cero excepciones sin autorización especial de transporte",
      legal_consequences: "Sanciones escalonadas según el porcentaje de exceso de peso e inmovilización forzosa"
    },
    key_vocabulary: [
      { term: "peso en carga", pos: "sustantivo + locución", translation_ru: "фактическая масса с грузом", note: "Реальный вес ТС на весах в данный момент" },
      { term: "peso máximo para sus ejes", pos: "sintagma técnico", translation_ru: "максимальная масса на ось", note: "Предотвращает разрушение дорожного полотна" },
      { term: "vía por la que circula", pos: "sustantivo + relativa", translation_ru: "дорога, по которой осуществляется движение", note: "Знаки R-106 (ограничение массы) и R-107 (на ось)" }
    ]
  },

  // SECTION 5: Disposición de la carga
  {
    id: "T02_S26",
    section_num: 5,
    section_title_es: "5. Acondicionamiento y sujeción segura de la carga",
    section_title_ru: "5. Безопасное размещение и крепление груза",
    source_text_es: "La carga debe estar dispuesta y sujeta de tal forma que no pueda arrastrar, caer, comprometer la estabilidad del vehículo, producir ruidos o molestias ni ocultar luces o matrículas.",
    translation_ru: "Груз должен быть размещен и закреплен таким образом, чтобы он не мог волочиться, падать, нарушать устойчивость автомобиля, создавать шум или неудобства, а также закрывать световые приборы или номерные знаки.",
    linguistic_breakdown: {
      syntax_pattern: "Estructura deóntica de finalidad preventiva coordinada negativa ('de tal forma que no pueda arrastrar, caer, comprometer ni ocultar...').",
      deontic_modality: "OBLIGATION / DANGER PREVENTION",
      modality_marker: "debe estar dispuesta y sujeta de tal forma que no pueda",
      subject_target: "Conductor y persona que realiza la estiba",
      scope_categories: ["Estabilidad dinámica", "Visibilidad de matrículas y luces", "Integridad del tráfico"],
      action_predicate: "Estiba, amarre y equilibrado correcto de todos los bultos",
      conditions_exceptions: "Afecta a todo vehículo: turismos con baca, furgones, remolques y camiones",
      legal_consequences: "Multa de 200 € e inmovilización si la carga corre peligro inminente de caída"
    },
    key_vocabulary: [
      { term: "dispuesta y sujeta", pos: "participios adjetivales", translation_ru: "размещен и закреплен", note: "Два обязательных условия правильной перевозки груза" },
      { term: "comprometer la estabilidad", pos: "verbo + sustantivo", translation_ru: "нарушать устойчивость (опрокидывание)", note: "Опасность смещения центра тяжести в поворотах" },
      { term: "ocultar los dispositivos de alumbrado", pos: "verbo + sintagma nominal", translation_ru: "закрывать световые приборы", note: "Требует дублирования световых приборов на внешнем багажнике" }
    ]
  },
  {
    id: "T02_S27",
    section_num: 5,
    section_title_es: "5. Transporte de materias pulverulentas cubiertas totalmente",
    section_title_ru: "5. Перевозка сыпучих и пылящих грузов под тентом",
    source_text_es: "El transporte de materias que produzcan polvo o puedan caer se efectuará siempre cubriéndolas total y eficazmente.",
    translation_ru: "Перевозка материалов, образующих пыль или способных выпасть, всегда осуществляется с их полным и эффективным укрытием.",
    linguistic_breakdown: {
      syntax_pattern: "Oración pasiva refleja con adverbio temporal de universalidad ('se efectuará siempre...') y gerundio modal instrumental ('cubriéndolas totalmente').",
      deontic_modality: "OBLIGATION",
      modality_marker: "se efectuará siempre cubriéndolas totalmente",
      subject_target: "Camiones y remolques de transporte de arena, tierra, escombros o grano",
      scope_categories: ["Materias pulverulentas", "Lonas y toldos de estiba"],
      action_predicate: "Cubrición hermética de la caja con lona homologada",
      conditions_exceptions: "Siempre que el material pueda despedir polvo o fragmentos que golpeen a otros vehículos",
      legal_consequences: "Infracción grave por poner en peligro la seguridad vial por desprendimiento de objetos"
    },
    key_vocabulary: [
      { term: "materias que produzcan polvo", pos: "sustantivo + relativa", translation_ru: "пылящие материалы (песок, цемент, гравий)", note: "Опасны ослеплением водителей сзади и загрязнением" },
      { term: "cubriéndolas totalmente", pos: "gerundio + adverbio", translation_ru: "полностью укрывая их (тентом)", note: "Не допускается частичное или неплотное покрытие" },
      { term: "de forma eficaz", pos: "locución adverbial", translation_ru: "эффективным образом", note: "Тент не должен развеваться или пропускать частицы" }
    ]
  },

  // SECTION 6 & 8: Dimensiones de la carga sobresaliente
  {
    id: "T02_S28",
    section_num: 6,
    section_title_es: "6. Regla general: Prohibición de sobresalir de la planta del vehículo",
    section_title_ru: "6. Общее правило: запрет выступания груза за габариты ТС",
    source_text_es: "Como norma general, la carga no sobresaldrá de la proyección en planta del vehículo, salvo en los casos y condiciones expresamente previstos.",
    translation_ru: "Как общее правило, груз не должен выступать за пределы проекции транспортного средства в плане, кроме прямо предусмотренных случаев и условий.",
    linguistic_breakdown: {
      syntax_pattern: "Oración de futuro negativo prohibitivo ('no sobresaldrá...') con cláusula de salvedad reglamentaria ('salvo en los casos y condiciones...').",
      deontic_modality: "GENERAL PROHIBITION WITH EXCEPTIONS",
      modality_marker: "no sobresaldrá... salvo en los casos previstos",
      subject_target: "Todo tipo de carga en cualquier vehículo",
      scope_categories: ["Proyección en planta (perímetro del vehículo)", "Casos reglamentarios tasados"],
      action_predicate: "Contención del bulto dentro de las medidas exteriores del coche o camión",
      conditions_exceptions: "Solo se tolera sobresalir en las cuantías milimétricas autorizadas según la clase de vehículo",
      legal_consequences: "Sanción económica por carga que sobresale antirreglamentariamente"
    },
    key_vocabulary: [
      { term: "proyección en planta", pos: "locución técnica geométrica", translation_ru: "проекция в плане (вид сверху / габариты кузова)", note: "Границы кузова и бамперов автомобиля" },
      { term: "no sobresaldrá", pos: "futuro negativo de prohibición", translation_ru: "не должен выступать", note: "Категорическое требование" },
      { term: "salvo en los casos previstos", pos: "locución preposicional exceptiva", translation_ru: "за исключением предусмотренных случаев", note: "Отсылает к точным цифрам для легковых, грузовых и мотоциклов" }
    ]
  },
  {
    id: "T02_S29",
    section_num: 6,
    section_title_es: "6. Carga en turismos: nada delante/lados, 10% divisible o 15% indivisible detrás",
    section_title_ru: "6. Груз на легковых авто: 0 спереди/по бокам, сзади 10% (делимый) или 15% (неделимый)",
    source_text_es: "En los turismos y vehículos no destinados exclusivamente al transporte de mercancías, la carga no podrá sobresalir nada por delante ni por los laterales; por detrás podrá sobresalir hasta un 10 por ciento de su longitud si fuera divisible, o un 15 por ciento si fuera indivisible.",
    translation_ru: "В легковых автомобилях и ТС, не предназначенных исключительно для перевозки грузов, груз не может выступать спереди и по бокам ни на сколько; сзади он может выступать до 10 процентов длины ТС, если он делимый, или 15 процентов, если неделимый.",
    linguistic_breakdown: {
      syntax_pattern: "Estructura bimembre coordinada: prohibición total frontal/lateral ('no podrá sobresalir nada') + permisión cuantitativa posterior condicional ('10% si divisible, o 15% si indivisible').",
      deontic_modality: "DGT GOLDEN RULE / ASYMMETRIC PERMISSION",
      modality_marker: "no podrá sobresalir nada... podrá sobresalir hasta 10%... o 15%",
      subject_target: "Turismos, vehículos mixtos particulares, autocaravanas",
      scope_categories: ["Delante: 0 cm", "Laterales: 0 cm", "Detrás divisible: 10%", "Detrás indivisible: 15%"],
      action_predicate: "Cálculo matemático exacto del saliente posterior (ej. coche de 4 m -> máx. 40 cm o 60 cm)",
      conditions_exceptions: "Carga indivisible (p. ej. bicicleta en portabicis trasero o tabla de surf) permite hasta el 15%",
      legal_consequences: "Multa de 200 € si sobresale por delante o supera los porcentajes por detrás"
    },
    key_vocabulary: [
      { term: "vehículos no destinados exclusivamente", pos: "sintagma clasificatorio", translation_ru: "ТС, не предназначенные исключительно для перевозки грузов (легковые авто)", note: "Ключевая формулировка билетов DGT" },
      { term: "carga divisible", pos: "sustantivo + adjetivo", translation_ru: "делимый груз (можно разобрать на части)", note: "Предел сзади: ровно 10% длины" },
      { term: "carga indivisible", pos: "sustantivo + adjetivo", translation_ru: "неделимый груз (монолит: велосипед, лодка)", note: "Предел сзади: ровно 15% длины" },
      { term: "por los laterales nada", pos: "sintagma prohibitivo", translation_ru: "по бокам ни на сколько", note: "Частая ловушка: на легковом авто груз сбоку выступать НЕ МОЖЕТ!" }
    ]
  },
  {
    id: "T02_S30",
    section_num: 6,
    section_title_es: "6. Mercancías exclusivas > 5 m: 2 m delante y 3 m detrás",
    section_title_ru: "6. Грузовики длиной > 5 м: 2 м спереди и 3 м сзади",
    source_text_es: "En vehículos destinados exclusivamente al transporte de mercancías con longitud superior a 5 metros, las cargas indivisibles podrán sobresalir 2 metros por la parte anterior y 3 metros por la posterior.",
    translation_ru: "На транспортных средствах, предназначенных исключительно для перевозки грузов, длиной более 5 метров, неделимые грузы могут выступать на 2 метра спереди и на 3 метра сзади.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva con limitación métrica absoluta ('podrán sobresalir 2 metros por la parte anterior y 3 metros por la posterior').",
      deontic_modality: "TECHNICAL PERMISSION",
      modality_marker: "podrán sobresalir 2 m... y 3 m...",
      subject_target: "Camiones de mercancías > 5 metros",
      scope_categories: ["Parte anterior: 2 metros", "Parte posterior: 3 metros", "Cargas de longitud indivisible (postes, vigas, tubos)"],
      action_predicate: "Transporte de elementos largos en camiones de gran porte",
      conditions_exceptions: "Solo para cargas indivisibles y cumpliendo las condiciones de estiba y señalización luminosa/reflectante",
      legal_consequences: "Infracción grave por rebasar las cotas sin autorización de transporte especial"
    },
    key_vocabulary: [
      { term: "longitud superior a cinco metros", pos: "sintagma métrico condicional", translation_ru: "длина более 5 метров", note: "Критерий применения правила '2 м спереди / 3 м сзади'" },
      { term: "parte anterior", pos: "sustantivo + adjetivo", translation_ru: "передняя часть (спереди)", note: "Максимум 2 метра" },
      { term: "parte posterior", pos: "sustantivo + adjetivo", translation_ru: "задняя часть (сзади)", note: "Максимум 3 метра" }
    ]
  },
  {
    id: "T02_S31",
    section_num: 6,
    section_title_es: "6. Mercancías exclusivas <= 5 m: 1/3 de la longitud delante y detrás",
    section_title_ru: "6. Грузовики длиной <= 5 м: 1/3 длины спереди и сзади",
    source_text_es: "En vehículos destinados exclusivamente al transporte de mercancías con longitud igual o inferior a 5 metros, la carga indivisible podrá sobresalir un tercio de la longitud del vehículo por cada extremo, anterior y posterior.",
    translation_ru: "На транспортных средствах, предназначенных исключительно для перевозки грузов, длиной 5 метров или менее, неделимый груз может выступать на одну треть длины автомобиля с каждого конца: переднего и заднего.",
    linguistic_breakdown: {
      syntax_pattern: "Oración de permisión fraccionaria simétrica ('podrá sobresalir un tercio de la longitud... por cada extremo, anterior y posterior').",
      deontic_modality: "TECHNICAL PERMISSION",
      modality_marker: "podrá sobresalir un tercio... por cada extremo",
      subject_target: "Camionetas y furgones pequeños de mercancías (<= 5 m)",
      scope_categories: ["Delante: 1/3 de la longitud", "Detrás: 1/3 de la longitud"],
      action_predicate: "Fórmula de tercio simétrico para vehículos de mercancías cortos",
      conditions_exceptions: "Carga indivisible exclusivamente",
      legal_consequences: "Exceder el tercio invalida la legalidad del transporte"
    },
    key_vocabulary: [
      { term: "igual o inferior a cinco metros", pos: "sintagma comparativo", translation_ru: "равно или менее 5 метров", note: "Критерий применения правила 'одной трети'" },
      { term: "un tercio de la longitud", pos: "fracción cuantitativa", translation_ru: "одна треть длины ТС (1/3)", note: "Спереди 1/3 и сзади 1/3" },
      { term: "por cada extremo", pos: "locución distributiva", translation_ru: "с каждого конца (спереди и сзади)", note: "Одинаковая пропорция для обоих свесов" }
    ]
  },
  {
    id: "T02_S32",
    section_num: 6,
    section_title_es: "6. Mercancías exclusivas: saliente lateral de 40 cm hasta 2,55 m",
    section_title_ru: "6. Грузовики: боковой вылет 40 см при ширине до 2,55 м",
    source_text_es: "En vehículos de mercancías, si la dimensión menor de la carga indivisible es superior al ancho del vehículo, podrá sobresalir hasta 40 centímetros por cada lateral, siempre que el ancho total no supere 2,55 metros.",
    translation_ru: "На грузовых автомобилях, если наименьший размер неделимого груза превышает ширину ТС, он может выступать до 40 сантиметров с каждого бока, при условии что общая ширина не превысит 2,55 метра.",
    linguistic_breakdown: {
      syntax_pattern: "Estructura condicional técnica con doble cota ('podrá sobresalir hasta 40 cm por cada lateral, siempre que el ancho total no supere 2,55 m').",
      deontic_modality: "TECHNICAL PERMISSION WITH CEILING",
      modality_marker: "podrá sobresalir hasta 40 cm... siempre que no supere 2,55 m",
      subject_target: "Vehículos exclusivos de mercancías",
      scope_categories: ["Saliente lateral: 40 cm máx. por lado", "Ancho total tope: 2,55 metros"],
      action_predicate: "Tolerancia lateral para planchas o piezas anchas indivisibles",
      conditions_exceptions: "Jamás puede superar los 2,55 m totales reglamentarios",
      legal_consequences: "Si la suma excede 2,55 m, requiere autorización y señalización especial de vehículo especial"
    },
    key_vocabulary: [
      { term: "cuarenta centímetros por cada lateral", pos: "sintagma métrico distributivo", translation_ru: "до 40 см с каждого бока", note: "Только для грузовых, никогда для легковых!" },
      { term: "ancho total no supere 2,55 metros", pos: "cláusula limitativa", translation_ru: "общая ширина не превышает 2,55 м", note: "Жесткий потолок габарита дороги" }
    ]
  },
  {
    id: "T02_S33",
    section_num: 6,
    section_title_es: "6. Carga en vehículos de anchura < 1 m (motos): 0 delante, 25 cm detrás, 50 cm lados",
    section_title_ru: "6. Груз на мотоциклах (ширина < 1 м): 0 спереди, 25 см сзади, 50 см от оси по бокам",
    source_text_es: "En vehículos de anchura inferior a 1 metro, la carga no podrá sobresalir por delante; por detrás podrá sobresalir un máximo de 25 centímetros; y por los laterales no más de 50 centímetros a cada lado del eje longitudinal del vehículo.",
    translation_ru: "На транспортных средствах шириной менее 1 метра груз не может выступать спереди; сзади он может выступать максимум на 25 сантиметров; а по бокам — не более 50 сантиметров в каждую сторону от продольной оси ТС.",
    linguistic_breakdown: {
      syntax_pattern: "Regulación tripartita específica para vehículos estrechos: frontal nulo, posterior métrico (25 cm) y lateral desde el eje central (50 cm).",
      deontic_modality: "SPECIFIC TECHNICAL REGIME",
      modality_marker: "no podrá sobresalir por delante... máximo 25 cm detrás... no más de 50 cm lados",
      subject_target: "Motocicletas, ciclomotores, vehículos de 3 ruedas estrechos y bicicletas",
      scope_categories: ["Delante: 0 cm", "Detrás: 25 cm", "Laterales: 50 cm desde el eje longitudinal central"],
      action_predicate: "Fijación estricta de bultos en portaequipajes de motos y bicicletas",
      conditions_exceptions: "El cálculo lateral se mide DESDE EL EJE CENTRAL (eje longitudinal), no desde el borde exterior",
      legal_consequences: "Infracción grave por inestabilidad del vehículo de dos ruedas"
    },
    key_vocabulary: [
      { term: "anchura inferior a un metro", pos: "sintagma cuantitativo", translation_ru: "ширина менее 1 метра", note: "Категория мотоциклов и мопедов" },
      { term: "veinticinco centímetros por la posterior", pos: "sintagma métrico", translation_ru: "25 см сзади", note: "Максимальный выступ сзади на мотоцикле" },
      { term: "cincuenta centímetros del eje longitudinal", pos: "sintagma métrico referencial", translation_ru: "50 см от продольной оси", note: "От центральной линии мотоцикла вправо и влево (общая ширина груза до 1 м)" }
    ]
  },
  {
    id: "T02_S34",
    section_num: 6,
    section_title_es: "6. Señalización de la carga sobresaliente con panel V-20",
    section_title_ru: "6. Обозначение выступающего сзади груза знаком V-20",
    source_text_es: "Siempre que la carga sobresalga por detrás del vehículo (excepto los de anchura inferior a 1 metro), deberá ser señalizada obligatoriamente por medio de un panel V-20 de 50 por 50 centímetros con franjas diagonales rojas y blancas.",
    translation_ru: "Всегда, когда груз выступает позади автомобиля (кроме ТС шириной менее 1 метра), он должен быть обязательно обозначен панелью V-20 размером 50 на 50 сантиметров с диагональными красно-белыми полосами.",
    linguistic_breakdown: {
      syntax_pattern: "Oración de obligación universal condicionada ('Siempre que la carga sobresalga... deberá ser señalizada obligatoriamente...').",
      deontic_modality: "OBLIGATION / SIGNPOSTING",
      modality_marker: "Siempre que... deberá ser señalizada obligatoriamente",
      subject_target: "Turismos, furgonetas y camiones con carga sobresaliente por detrás",
      scope_categories: ["Panel V-20 (50 x 50 cm)", "Colocación perpendicular al eje del vehículo en el extremo de la carga"],
      action_predicate: "Instalación del panel de franjas diagonales alternas rojas y blancas",
      conditions_exceptions: "Exentos los vehículos de anchura inferior a 1 m (motos/bicis sin carrocería)",
      legal_consequences: "Multa de 80 € a 200 € por circular con carga sobresaliente sin la preceptiva placa V-20"
    },
    key_vocabulary: [
      { term: "panel V-20", pos: "nombre propio técnico de señal", translation_ru: "панель V-20", note: "Квадрат 50x50 см, красно-белые светоотражающие диагональные полосы" },
      { term: "franjas diagonales rojas y blancas", pos: "sustantivo + adjetivos", translation_ru: "красно-белые диагональные полосы", note: "Характерный рисунок предупреждающего щита" },
      { term: "perpendicular al eje del vehículo", pos: "locución adverbial espacial", translation_ru: "перпендикулярно продольной оси ТС", note: "Лицевой стороной строго назад к попутным водителям" }
    ]
  },
  {
    id: "T02_S35",
    section_num: 6,
    section_title_es: "6. Dos paneles V-20 en V invertida cuando sobresale por todo el ancho",
    section_title_ru: "6. Два знака V-20 в виде перевернутой буквы V на всю ширину",
    source_text_es: "Cuando la carga sobresalga longitudinalmente por toda la anchura de la parte posterior del vehículo, se colocarán transversalmente dos paneles V-20, uno en cada extremo de la carga, formando una geometría de V invertida.",
    translation_ru: "Когда груз выступает продольно по всей ширине задней части автомобиля, поперечно устанавливаются две панели V-20: по одной на каждом краю груза, образуя геометрию перевернутой буквы V.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva pasiva refleja con distribución dual ('se colocarán transversalmente dos paneles V-20... formando una V invertida').",
      deontic_modality: "OBLIGATION / DUAL SIGNPOSTING",
      modality_marker: "se colocarán dos paneles V-20 formando una V invertida",
      subject_target: "Vehículos con carga ancha sobresaliente (ej. turismos con portabicicletas ancho)",
      scope_categories: ["Dos paneles V-20", "Geometría de franjas en V invertida (/\)"],
      action_predicate: "Colocación de dos paneles en los extremos izquierdo y derecho",
      conditions_exceptions: "Obligatorio cuando el bulto ocupa todo el ancho posterior del vehículo",
      legal_consequences: "Infracción por señalización incompleta o incorrecta de la carga"
    },
    key_vocabulary: [
      { term: "toda la anchura", pos: "sintagma de cobertura total", translation_ru: "вся ширина задней части", note: "Критерий необходимости двух панелей вместо одной" },
      { term: "dos paneles V-20", pos: "numeral + sustantivo", translation_ru: "две панели V-20", note: "По одной на каждом внешнем крае груза" },
      { term: "V invertida", pos: "sustantivo + participio", translation_ru: "перевернутая буква V (знак шеврона /\\)", note: "Полосы обоих знаков должны сходиться кверху" }
    ]
  },
  {
    id: "T02_S36",
    section_num: 6,
    section_title_es: "6. Señalización nocturna de la carga: luces rojas y blancas",
    section_title_ru: "6. Обозначение груза в темное время: красные и белые огни",
    source_text_es: "Entre la puesta y la salida del sol o con visibilidad reducida, la carga sobresaliente deberá señalizarse además con una luz roja por detrás; y si sobresale por delante, con una luz blanca y un reflectante blanco.",
    translation_ru: "В период между заходом и восходом солнца или при сниженной видимости выступающий груз должен быть дополнительно обозначен красным огнем сзади; а если он выступает спереди — белым огнем и белым катафотом.",
    linguistic_breakdown: {
      syntax_pattern: "Condición temporal-ambiental combinada ('Entre la puesta y salida del sol o...') con prescripción lumínica cromática diferenciada (rojo atrás, blanco delante).",
      deontic_modality: "OBLIGATION / NIGHT VISIBILITY",
      modality_marker: "deberá señalizarse además con luz roja... y luz blanca",
      subject_target: "Cualquier vehículo con carga sobresaliente de noche o con niebla/lluvia",
      scope_categories: ["Noche / baja visibilidad", "Detrás: luz roja + catadióptrico rojo + V-20", "Delante: luz blanca + catadióptrico blanco"],
      action_predicate: "Iluminación activa y reflectante de las extremidades salientes",
      conditions_exceptions: "También si sobresale lateralmente más de 40 cm respecto a las luces de posición",
      legal_consequences: "Infracción grave por peligro extremo de colisión por alcance en oscuridad"
    },
    key_vocabulary: [
      { term: "entre la puesta y salida del sol", pos: "locución temporal", translation_ru: "между заходом и восходом солнца (ночью)", note: "Официальный временной интервал ночного режима движения" },
      { term: "luz roja por detrás", pos: "sustantivo + adjetivo + locución", translation_ru: "красный свет сзади", note: "Никогда не белый сзади!" },
      { term: "luz blanca por delante", pos: "sustantivo + adjetivo + locución", translation_ru: "белый свет спереди", note: "Стандарт передних огней" }
    ]
  },

  // SECTION 7: Operaciones de carga y descarga
  {
    id: "T02_S37",
    section_num: 7,
    section_title_es: "7. Operaciones de carga y descarga: fuera de la vía y sin depositar en calzada",
    section_title_ru: "7. Погрузка и разгрузка: вне дороги и без оставления груза на проезжей части",
    source_text_es: "Las operaciones de carga y descarga deberán realizarse fuera de la vía pública; excepcionalmente en la vía se harán por el lado más próximo al borde de la calzada, con rapidez, evitando ruidos y quedando prohibido depositar la mercancía en la calzada, arcén y aceras.",
    translation_ru: "Погрузочно-разгрузочные работы должны осуществляться вне проезжей части дороги; в виде исключения на дороге они производятся со стороны, ближайшей к краю проезжей части, быстро, без шума, при этом запрещается складывать груз на проезжую часть, обочину и тротуары.",
    linguistic_breakdown: {
      syntax_pattern: "Oración de principio general imperativo ('deberán realizarse fuera...') con excepción reglamentada y prohibición final absoluta ('quedando prohibido depositar...').",
      deontic_modality: "OBLIGATION / ABSOLUTE PROHIBITION OF DEPOSIT",
      modality_marker: "deberán realizarse fuera... quedando prohibido depositar",
      subject_target: "Transportistas, repartidores y conductores",
      scope_categories: ["Fuera de la vía como regla", "Lado del borde de la calzada", "Prohibición de dejar bultos en el suelo público"],
      action_predicate: "Prohibición tajante de acopiar cajas o mercancías en la calzada, acera o arcén",
      conditions_exceptions: "La mercancía debe pasar directamente del vehículo al inmueble o viceversa",
      legal_consequences: "Multa por obstaculización de la vía pública y desobediencia a las ordenanzas de carga y descarga"
    },
    key_vocabulary: [
      { term: "fuera de la vía pública", pos: "locución preposicional", translation_ru: "вне дороги общего пользования (во дворах, разгрузочных доках)", note: "Главное базовое требование DGT" },
      { term: "lado más próximo al borde", pos: "sustantivo + adjetivos", translation_ru: "сторона, ближайшая к краю проезжей части", note: "Для защиты грузчика от потока попутных машин" },
      { term: "queda prohibido depositar la mercancía", pos: "perífrasis pasiva de prohibición", translation_ru: "запрещено складывать груз на асфальт/тротуар", note: "Частая ловушка: нельзя выгружать паллеты на тротуар 'на пару минут'!" }
    ]
  },

  // SECTION 9: Señales en los vehículos (Ángulos muertos)
  {
    id: "T02_S38",
    section_num: 9,
    section_title_es: "9. Señal voluntaria de advertencia de ángulos muertos",
    section_title_ru: "9. Добровольный знак предупреждения о слепых зонах",
    source_text_es: "La señal de advertencia de peligro de ángulos muertos en vehículos comerciales y pesados identifica zonas no visibles para proteger usuarios vulnerables; su colocación es voluntaria y consta de tres señales colocadas en laterales y parte trasera.",
    translation_ru: "Знак предупреждения об опасности слепых (мертвых) зон на коммерческих и тяжелых ТС указывает невидимые зоны для защиты уязвимых участников движения; его установка является добровольной и состоит из трех знаков, размещаемых по бокам и сзади.",
    linguistic_breakdown: {
      syntax_pattern: "Oración informativa-dispositiva con cláusula de carácter no vinculante ('su colocación es voluntaria y consta de tres señales...').",
      deontic_modality: "VOLUNTARY STANDARD / OPTIONAL SAFETY MEASURE",
      modality_marker: "su uso es voluntario, no obligatorio",
      subject_target: "Vehículos pesados de mercancías, furgones y autobuses de más de 9 plazas",
      scope_categories: ["Señal de ángulos muertos (DGT)", "Protección de peatones y ciclistas urbanos"],
      action_predicate: "Alerta visual a los usuarios vulnerables para evitar que se posicionen en puntos ciegos",
      conditions_exceptions: "En España su colocación es voluntaria (a diferencia de Francia, donde es obligatoria)",
      legal_consequences: "Si se instala, debe cumplir estrictamente las especificaciones técnicas y no tapar luces ni placas"
    },
    key_vocabulary: [
      { term: "ángulos muertos", pos: "sustantivo + adjetivo", translation_ru: "слепые / мертвые зоны", note: "Сектора вокруг ТС, не просматриваемые водителем в зеркала" },
      { term: "uso voluntario", pos: "sustantivo + adjetivo", translation_ru: "добровольное использование (не обязательное!)", note: "Ключевая экзаменационная ловушка DGT: в Испании это НЕ обязательно" },
      { term: "usuarios vulnerables", pos: "sustantivo + adjetivo", translation_ru: "уязвимые участники движения", note: "Пешеходы, велосипедисты, владельцы самокатов (VMP), мотоциклисты" }
    ]
  }
];

const quiz = [
  {
    id: "quiz_t2_s01",
    statement_id: "T02_S01",
    section_num: 0,
    question_es: "¿Está permitido transportar en un vehículo a un número de personas superior al de plazas autorizadas?",
    question_ru: "Разрешено ли перевозить в автомобиле больше людей, чем указано в разрешенном количестве мест?",
    options_es: [
      "Sí, si se trata de un trayecto corto en vías urbanas.",
      "No, en ningún caso el número de personas puede superar las plazas autorizadas.",
      "Sí, siempre que los pasajeros sobrantes sean menores de edad y compartan asiento."
    ],
    options_ru: [
      "Да, если это короткая поездка по городу.",
      "Нет, ни в коем случае количество людей не может превышать число разрешенных мест.",
      "Да, при условии, что лишние пассажиры — несовершеннолетние и сидят на одном сиденье."
    ],
    correct_index: 1,
    explanation_es: "El número de personas transportadas no podrá ser jamás superior al de plazas que tenga autorizadas el vehículo en su documentación oficial.",
    explanation_ru: "Количество перевозимых людей ни в коем случае не может превышать число разрешенных мест, зафиксированное в техническом паспорте и Permiso de Circulación.",
    trap_warning: "Ловушка 'trayecto corto' или 'niños pequeños': для DGT не существует оправданий перегруза пассажирами.",
    linguistic_focus: "Perífrasis modal de imposibilidad jurídica categórica: 'no podrá ser superior a las plazas autorizadas'.",
    vocabulary_hints: [
      { word: "plazas autorizadas", ru: "разрешенные места" },
      { word: "número de personas", ru: "число людей" }
    ]
  },
  {
    id: "quiz_t2_s02",
    statement_id: "T02_S02",
    section_num: 0,
    question_es: "¿Se puede sobrepasar la Masa Máxima Autorizada (MMA) de un turismo si la carga está bien sujeta?",
    question_ru: "Можно ли превысить разрешенную максимальную массу (MMA) легкового автомобиля, если груз хорошо закреплен?",
    options_es: [
      "Sí, hasta un 10% por encima de la MMA si no se circula por autopistas.",
      "No, en ningún caso se podrá sobrepasar la masa máxima autorizada sumando viajeros y equipaje.",
      "Sí, siempre que los neumáticos lleven la presión adecuada para soportar el sobrepeso."
    ],
    options_ru: [
      "Да, до 10% сверх MMA, если не выезжать на автомагистраль.",
      "Нет, ни в коем случае нельзя превышать разрешенную максимальную массу, складывая вес пассажиров и багажа.",
      "Да, при условии, что шины накачаны соответствующим давлением."
    ],
    correct_index: 1,
    explanation_es: "En ningún caso se podrá sobrepasar, entre viajeros y equipaje, la masa máxima autorizada para el vehículo, pues compromete los frenos y la estabilidad.",
    explanation_ru: "MMA является предельным техническим лимитом безопасности: превышать ее запрещено ни при каких обстоятельствах.",
    trap_warning: "Ловушка псевдотехнических условий ('presión de neumáticos' / 'bien sujeta'): законы физики и закон запрещают перегруз.",
    linguistic_focus: "Locución de prohibición absoluta: 'En ningún caso se podrá sobrepasar...'.",
    vocabulary_hints: [
      { word: "en ningún caso", ru: "ни в коем случае" },
      { word: "masa máxima autorizada", ru: "разрешенная максимальная масса (MMA)" }
    ]
  },
  {
    id: "quiz_t2_s03",
    statement_id: "T02_S03",
    section_num: 1,
    question_es: "¿Quiénes están obligados a utilizar el cinturón de seguridad u otros sistemas de retención homologados en un turismo?",
    question_ru: "Кто обязан использовать ремень безопасности или иные омологированные удерживающие устройства в легковом автомобиле?",
    options_es: [
      "Únicamente el conductor y el copiloto en vías interurbanas.",
      "Todas las personas que viajen en el vehículo, tanto conductor como pasajeros de todas las plazas.",
      "Solo los ocupantes de las plazas delanteras, siendo voluntario en las plazas traseras en ciudad."
    ],
    options_ru: [
      "Только водитель и пассажир спереди на загородных дорогах.",
      "Все находящиеся в автомобиле люди: как водитель, так и пассажиры на всех местах.",
      "Только находящиеся на передних сиденьях, сзади в городе — по желанию."
    ],
    correct_index: 1,
    explanation_es: "El uso del cinturón de seguridad o sistema de retención homologado es obligatorio para todos los ocupantes del vehículo en todo tipo de vías.",
    explanation_ru: "Использование ремней безопасности обязательно для всех пассажиров и водителя на всех местах и на любых типах дорог.",
    trap_warning: "Ловушка устаревших правил: когда-то сзади в городе разрешалось не пристегиваться; сейчас пристегиваться обязаны ВСЕ и ВСЕГДА.",
    linguistic_focus: "Obligación deóntica universal: 'Las personas que viajen en el vehículo deben utilizar...'.",
    vocabulary_hints: [
      { word: "cinturón de seguridad", ru: "ремень безопасности" },
      { word: "sistemas de retención homologados", ru: "омологированные удерживающие устройства" }
    ]
  },
  {
    id: "quiz_t2_s04",
    statement_id: "T02_S04",
    section_num: 1,
    question_es: "Un menor de edad mide 1,30 metros de estatura. ¿En qué asientos del vehículo debe viajar como norma general?",
    question_ru: "Рост ребенка составляет 1,30 метра. На каких сиденьях автомобиля он должен ехать по общему правилу?",
    options_es: [
      "En el asiento delantero, siempre que utilice el cinturón de seguridad para adultos.",
      "Obligatoriamente en los asientos traseros, utilizando un sistema de retención homologado adaptado a su talla y peso.",
      "En cualquier asiento indistintamente, si va acompañado por sus progenitores."
    ],
    options_ru: [
      "На переднем сиденье при условии использования ремня для взрослых.",
      "Обязательно на задних сиденьях, используя омологированное детское кресло по росту и весу.",
      "На любом сиденье без разницы, если едет с родителями."
    ],
    correct_index: 1,
    explanation_es: "Los menores de estatura igual o inferior a 1,35 metros deben ocupar obligatoriamente los asientos traseros con un SRI adaptado a su talla y peso.",
    explanation_ru: "Золотое правило DGT: дети ростом <= 1,35 м обязаны ехать сзади в автокресле (SRI).",
    trap_warning: "Ловушка возраста вместо роста: важен именно рост (порог 1,35 м), а не возраст!",
    linguistic_focus: "Cuantificador de umbral y deóntico espacial: 'igual o inferior a 1,35 m ocuparán obligatoriamente los asientos traseros'.",
    vocabulary_hints: [
      { word: "igual o inferior a 1,35 m", ru: "1,35 м или меньше" },
      { word: "asientos traseros", ru: "задние сиденья" }
    ]
  },
  {
    id: "quiz_t2_s05",
    statement_id: "T02_S05",
    section_num: 1,
    question_es: "¿Puede un niño de 1,20 m viajar en el asiento delantero de un vehículo biplaza (dos plazas) que carece de asientos traseros?",
    question_ru: "Может ли ребенок ростом 1,20 м ехать на переднем сиденье двухместного автомобиля (биплаза), в котором нет задних сидений?",
    options_es: [
      "No, los menores de 1,35 m tienen prohibido viajar en vehículos de dos plazas.",
      "Sí, excepcionalmente puede ocupar el asiento delantero utilizando un SRI homologado adaptado a su talla y peso.",
      "Sí, pero únicamente si el trayecto se realiza de día y dentro de poblado."
    ],
    options_ru: [
      "Нет, детям ниже 1,35 м запрещено ездить в двухместных авто.",
      "Да, в виде исключения он может занять переднее сиденье с омологированным детским креслом.",
      "Да, но только днем и в черте города."
    ],
    correct_index: 1,
    explanation_es: "Es una de las 3 excepciones legales: si el vehículo no dispone de asientos traseros por diseño, el menor puede ocupar el asiento delantero con su SRI.",
    explanation_ru: "Исключение 1: если задних сидений в авто конструктивно нет (двухместный спорткар/пикап), ребенок может ехать спереди в автокресле.",
    trap_warning: "Ловушка ложного запрета: многие думают, что в двухместных машинах детей возить нельзя вообще — закон прямо разрешает это как исключение.",
    linguistic_focus: "Excepción condicional sobre carencia de plazas: 'Excepcionalmente... si el vehículo no dispone de asientos traseros'.",
    vocabulary_hints: [
      { word: "biplaza", ru: "двухместный автомобиль" },
      { word: "no dispone de asientos traseros", ru: "не имеет задних сидений" }
    ]
  },
  {
    id: "quiz_t2_s06",
    statement_id: "T02_S06",
    section_num: 1,
    question_es: "Las tres plazas traseras de un turismo están ocupadas por menores con sus sillitas. ¿Puede un cuarto menor de 1,25 m viajar en el asiento delantero?",
    question_ru: "Три задних места легковушки заняты детьми в креслах. Может ли четвертый ребенок ростом 1,25 м ехать спереди?",
    options_es: [
      "No, el cuarto menor no puede ser transportado bajo ningún concepto.",
      "Sí, excepcionalmente puede viajar en el asiento delantero con su sistema de retención homologado porque las plazas traseras están ya ocupadas por otros menores.",
      "Sí, pero compartiendo el asiento trasero con otro menor."
    ],
    options_ru: [
      "Нет, четвертого ребенка нельзя перевозить ни в коем случае.",
      "Да, в виде исключения он может ехать спереди в своем кресле, так как сзади все места уже заняты другими детьми в креслах.",
      "Да, но деля одно заднее место с другим ребенком."
    ],
    correct_index: 1,
    explanation_es: "Cuando todas las plazas traseras están ocupadas por otros menores con sus sistemas de retención, se permite excepcionalmente que otro menor ocupe la plaza delantera con su SRI.",
    explanation_ru: "Исключение 2: если сзади все места заняты другими детьми с автокреслами, следующий ребенок может ехать спереди в автокресле.",
    trap_warning: "Ловушка: места сзади должны быть заняты ДЕТЬМИ в креслах, а не взрослыми или чемоданами!",
    linguistic_focus: "Condición de agotamiento de plazas traseras: 'cuando estén ya ocupadas por otros menores en las mismas condiciones'.",
    vocabulary_hints: [
      { word: "plazas traseras ocupadas", ru: "занятые задние места" },
      { word: "cuarto menor", ru: "четвертый ребенок" }
    ]
  },
  {
    id: "quiz_t2_s07",
    statement_id: "T02_S07",
    section_num: 1,
    question_es: "¿Se permite colocar a un menor de 1,30 m en el asiento delantero si en los asientos traseros es técnicamente imposible instalar su silla infantil?",
    question_ru: "Разрешается ли посадить ребенка ростом 1,30 м на переднее сиденье, если сзади технически невозможно установить детское кресло?",
    options_es: [
      "Sí, la imposibilidad técnica de instalar el sistema de retención en las plazas traseras es una excepción autorizada.",
      "No, si no cabe atrás el vehículo no puede circular.",
      "Sí, pero debe viajar en brazos de un adulto responsable en el asiento trasero."
    ],
    options_ru: [
      "Да, техническая невозможность установки кресла сзади является разрешенным исключением.",
      "Нет, если не помещается сзади, ехать нельзя.",
      "Да, но ребенок должен ехать на руках у взрослого сзади."
    ],
    correct_index: 0,
    explanation_es: "La normativa permite el uso del asiento delantero cuando resulte imposible instalar en las plazas traseras todos los sistemas de retención necesarios.",
    explanation_ru: "Исключение 3: техническая невозможность поставить кресло сзади дает законное право поставить его на переднее сиденье.",
    trap_warning: "Никогда не выбирайте 'en brazos de un adulto' — это смертельно опасно и категорически запрещено!",
    linguistic_focus: "Cláusula subordinada de imposibilidad: 'cuando no sea posible instalar en los asientos traseros...'.",
    vocabulary_hints: [
      { word: "imposible instalar", ru: "невозможно установить" },
      { word: "en brazos de un adulto", ru: "на руках у взрослого (запрещено!)" }
    ]
  },
  {
    id: "quiz_t2_s08",
    statement_id: "T02_S08",
    section_num: 1,
    question_es: "Si instala una sillita infantil en el asiento delantero orientada en sentido contrario a la marcha, ¿qué requisito es obligatorio respecto al airbag frontal?",
    question_ru: "Если вы устанавливаете детское автокресло на переднем сиденье спиной вперед (против хода движения), какое требование обязательно касательно передней подушки безопасности?",
    options_es: [
      "El airbag frontal debe permanecer siempre activado para mayor seguridad.",
      "El airbag frontal del acompañante debe estar obligatoriamente desactivado.",
      "Es indiferente, el airbag solo afecta a pasajeros adultos."
    ],
    options_ru: [
      "Подушка должна всегда оставаться включенной для большей безопасности.",
      "Фронтальная подушка безопасности пассажира должна быть обязательно отключена.",
      "Без разницы, подушка влияет только на взрослых."
    ],
    correct_index: 1,
    explanation_es: "Si se utiliza un SRI orientado hacia atrás en el asiento delantero, el airbag frontal debe desactivarse obligatoriamente; su despliegue causaría gravísimas lesiones o la muerte al menor.",
    explanation_ru: "Фронтальный аирбаг ОБЯЗАН быть отключен при установке кресла против хода движения, иначе выстрел подушки раздавит автокресло.",
    trap_warning: "Ловушка 'para mayor seguridad': аирбаг рассчитан на взрослого человека и смертельно опасен для младенца в кресле спиной вперед.",
    linguistic_focus: "Restricción absoluta de seguridad: 'únicamente podrán... si el airbag ha sido desactivado'.",
    vocabulary_hints: [
      { word: "sentido contrario a la marcha", ru: "против хода движения (спиной вперед)" },
      { word: "airbag desactivado", ru: "отключенная подушка безопасности" }
    ]
  },
  {
    id: "quiz_t2_s09",
    statement_id: "T02_S09",
    section_num: 1,
    question_es: "Un menor tiene una estatura de 1,40 metros. ¿Puede viajar en el asiento delantero utilizando el cinturón de seguridad para adultos?",
    question_ru: "Рост ребенка 1,40 метра. Может ли он ехать на переднем сиденье, пристегнувшись взрослым ремнем безопасности?",
    options_es: [
      "No, hasta los 18 años debe viajar obligatoriamente en los asientos traseros.",
      "Sí, al superar los 1,35 metros de estatura puede viajar delante utilizando el cinturón para adultos.",
      "Solo si va acompañado de un tutor legal en el asiento contiguo."
    ],
    options_ru: [
      "Нет, до 18 лет он обязан ехать исключительно сзади.",
      "Да, поскольку его рост больше 1,35 метра, он может ехать спереди со взрослым ремнем.",
      "Только если рядом сидит опекун."
    ],
    correct_index: 1,
    explanation_es: "Los menores que miden más de 1,35 metros pueden ocupar indistintamente las plazas traseras o delanteras utilizando directamente el cinturón de seguridad de adultos.",
    explanation_ru: "При росте более 1,35 м ребенок имеет законное право ехать спереди, используя штатный ремень безопасности для взрослых.",
    trap_warning: "Порог 1,35 м — водораздел между обязанностью ехать сзади в кресле и правом ехать спереди со штатным ремнем.",
    linguistic_focus: "Condición superada de umbral: 'Cuando la estatura... sea superior a 1,35 m, podrán ocupar el asiento delantero...'.",
    vocabulary_hints: [
      { word: "superior a 1,35 m", ru: "больше 1,35 м" },
      { word: "cinturón para adultos", ru: "взрослый ремень безопасности" }
    ]
  },
  {
    id: "quiz_t2_s10",
    statement_id: "T02_S10",
    section_num: 1,
    question_es: "¿Está permitido transportar personas en el maletero o en la caja de carga de una furgoneta?",
    question_ru: "Разрешено ли перевозить людей в багажнике или грузовом отсеке фургона?",
    options_es: [
      "Sí, siempre que no sobrepasen la carga máxima del vehículo.",
      "Está totalmente prohibido transportar personas en emplazamientos distintos a los destinados y acondicionados para ellas.",
      "Sí, en trayectos agrícolas o a baja velocidad."
    ],
    options_ru: [
      "Да, если не превышена грузоподъемность.",
      "Полностью запрещено перевозить людей в местах, отличных от предназначенных и оборудованных для них.",
      "Да, при сельхозработах или на низкой скорости."
    ],
    correct_index: 1,
    explanation_es: "Está terminantemente prohibido transportar personas en lugares no homologados ni equipados con asientos y cinturones, como el maletero o la caja abierta.",
    explanation_ru: "Категорически запрещено перевозить людей в багажниках, кузовах пикапов и грузовых отсеках: только на оборудованных пассажирских местах.",
    trap_warning: "Любые оговорки 'a baja velocidad' или 'trayecto corto' в данном вопросе являются дистракторами.",
    linguistic_focus: "Prohibición categórica: 'Está prohibido transportar personas en emplazamientos distintos al destinado...'.",
    vocabulary_hints: [
      { word: "emplazamientos distintos", ru: "непредназначенные места" },
      { word: "acondicionado para ellas", ru: "оборудованный для пассажиров" }
    ]
  },
  {
    id: "quiz_t2_s11",
    statement_id: "T02_S11",
    section_num: 1,
    question_es: "En un vehículo mixto adaptable que transporta personas y bultos en el mismo habitáculo, ¿qué protección debe existir?",
    question_ru: "В грузопассажирском автомобиле, перевозящем людей и груз в одном салоне, какая защита должна присутствовать?",
    options_es: [
      "No es necesaria ninguna protección si la carga va atada con cuerdas sencillas.",
      "Debe estar provisto de una protección adecuada (como red o reja homologada) para evitar que la carga se desplace o dañe a los ocupantes.",
      "Basta con advertir a los pasajeros de que no toquen los paquetes durante la marcha."
    ],
    options_ru: [
      "Защита не нужна, если груз привязан веревками.",
      "Должна быть надлежащая защита (сетка или решетка), предотвращающая смещение груза и травмирование пассажиров.",
      "Достаточно предупредить пассажиров не трогать груз."
    ],
    correct_index: 1,
    explanation_es: "Los vehículos mixtos deben contar con un elemento de protección que separe eficazmente la carga de los ocupantes para evitar el impacto de objetos proyectados.",
    explanation_ru: "Грузопассажирские авто обязаны иметь защитную решетку или прочную сетку, защищающую людей от летящего груза при торможении.",
    trap_warning: "Тяжелый багаж в салоне без перегородки при ударе на скорости 50 км/ч весит как слон (эффект 'снаряда').",
    linguistic_focus: "Exigencia de dispositivo de seguridad: 'deberán estar provistos de una protección adecuada al tipo de carga...'.",
    vocabulary_hints: [
      { word: "vehículo mixto adaptable", ru: "грузопассажирский автомобиль" },
      { word: "protección adecuada", ru: "надлежащая защита (перегородка)" }
    ]
  },
  {
    id: "quiz_t2_s12",
    statement_id: "T02_S12",
    section_num: 2,
    question_es: "¿Puede un ciclista transportar a un menor de 5 años en su bicicleta?",
    question_ru: "Может ли велосипедист перевозить 5-летнего ребенка на своем велосипеде?",
    options_es: [
      "No, las bicicletas monoplaza no pueden transportar a ninguna otra persona jamás.",
      "Sí, si el conductor es mayor de edad y lo transporta en un asiento adicional homologado (hasta los 7 años).",
      "Sí, en el manillar o sobre la barra horizontal del cuadro."
    ],
    options_ru: [
      "Нет, одноместный велосипед никогда не может перевозить второго человека.",
      "Да, если велосипедист совершеннолетний и везет его на дополнительном омологированном кресле (до 7 лет).",
      "Да, на руле или на раме."
    ],
    correct_index: 1,
    explanation_es: "Los ciclos construidos para una persona pueden transportar a un menor de hasta 7 años en asiento adicional homologado si el conductor es mayor de edad.",
    explanation_ru: "Совершеннолетний велосипедист может везти ребенка до 7 лет только в специальном детском велокресле.",
    trap_warning: "Две ловушки: 1) возраст ребенка до 7 лет (не до 12); 2) водитель обязан быть совершеннолетним (mayor de edad).",
    linguistic_focus: "Excepción cumulativa: 'conductor mayor de edad + menor de hasta 7 años + asiento adicional homologado'.",
    vocabulary_hints: [
      { word: "asiento adicional homologado", ru: "дополнительное омологированное велокресло" },
      { word: "mayor de edad", ru: "совершеннолетний (от 18 лет)" }
    ]
  },
  {
    id: "quiz_t2_s13",
    statement_id: "T02_S13",
    section_num: 2,
    question_es: "¿Es obligatorio el uso del casco de protección para el conductor de una motocicleta?",
    question_ru: "Обязательно ли использование защитного шлема для водителя мотоцикла?",
    options_es: [
      "Sí, siempre debe utilizar casco de protección homologado y debidamente abrochado.",
      "Solo en vías interurbanas, siendo optativo en ciudad.",
      "No, si la motocicleta no supera los 125 centímetros cúbicos de cilindrada."
    ],
    options_ru: [
      "Да, всегда обязан использовать омологированный и застегнутый шлем.",
      "Только на загородных дорогах, в городе по желанию.",
      "Нет, если объем двигателя не превышает 125 см³."
    ],
    correct_index: 0,
    explanation_es: "El casco es obligatorio para conductor y pasajero de motocicletas y ciclomotores en todo tipo de vías, y debe ir correctamente abrochado.",
    explanation_ru: "Шлем обязателен везде и всегда, как для водителя, так и для пассажира мотоцикла и мопеда, и должен быть обязательно застегнут.",
    trap_warning: "Езда в незастегнутом шлеме приравнивается к езде без шлема (-4 балла и 200 € штрафа).",
    linguistic_focus: "Obligación sin reservas: 'están obligados a utilizar... el casco'.",
    vocabulary_hints: [
      { word: "casco de protección", ru: "защитный шлем" },
      { word: "debidamente abrochado", ru: "должным образом застегнутый" }
    ]
  },
  {
    id: "quiz_t2_s14",
    statement_id: "T02_S14",
    section_num: 2,
    question_es: "Respecto al uso del casco en los Vehículos de Movilidad Personal (VMP como patinetes eléctricos):",
    question_ru: "Относительно использования шлема на средствах персональной мобильности (VMP, электросамокаты):",
    options_es: [
      "Está totalmente prohibido porque resta audición al usuario.",
      "El conductor de un VMP estará obligado a utilizar casco de protección en los términos que reglamentariamente se determine.",
      "Es obligatorio únicamente en autopistas y autovías."
    ],
    options_ru: [
      "Полностью запрещено, так как ухудшает слух.",
      "Водитель VMP обязан использовать защитный шлем на условиях, определенных нормативными актами.",
      "Обязательно только на автомагистралях."
    ],
    correct_index: 1,
    explanation_es: "La Ley de Tráfico establece la obligación del uso del casco para conductores de VMP conforme al desarrollo reglamentario y las ordenanzas municipales.",
    explanation_ru: "Закон о дорожном движении устанавливает обязанность ношения шлема на электросамокатах согласно регламенту и муниципальным нормам.",
    trap_warning: "VMP вообще запрещено выезжать на автострады, поэтому вариант с автострадами вдвойне абсурден.",
    linguistic_focus: "Prescripción legal futura/deóntica: 'estará obligado a utilizar casco de protección...'.",
    vocabulary_hints: [
      { word: "vehículo de movilidad personal", ru: "средство персональной мобильности" },
      { word: "términos reglamentarios", ru: "условия, установленные регламентом" }
    ]
  },
  {
    id: "quiz_t2_s15",
    statement_id: "T02_S15",
    section_num: 2,
    question_es: "Un ciclista de 15 años circula por una vía urbana (dentro de poblado). ¿Es obligatorio que lleve casco de protección?",
    question_ru: "15-летний велосипедист едет по городской улице. Обязан ли он быть в защитном шлеме?",
    options_es: [
      "No, en vías urbanas el casco nunca es obligatorio en bicicleta.",
      "Sí, los menores de 16 años están obligados a llevar casco en todo tipo de vías, tanto urbanas como interurbanas.",
      "Solo si circula por la calzada, pero no por el carril-bici."
    ],
    options_ru: [
      "Нет, в городе шлем на велосипеде никогда не обязателен.",
      "Да, несовершеннолетние до 16 лет обязаны быть в шлеме на любых дорогах: и в городе, и за городом.",
      "Только по проезжей части, на велодорожке не надо."
    ],
    correct_index: 1,
    explanation_es: "Para los menores de 16 años el casco en bicicleta es SIEMPRE obligatorio en cualquier vía (urbana, interurbana o travesía).",
    explanation_ru: "Для детей младше 16 лет шлем на велосипеде обязателен ВСЕГДА и ВЕЗДЕ: в городе, на велодорожках и на трассе.",
    trap_warning: "Взрослым в городе шлем рекомендован, но для тех, кому меньше 16 лет — СТРОГО ОБЯЗАТЕЛЕН везде.",
    linguistic_focus: "Régimen reforzado por minoría de edad: 'siendo obligatorio su uso por los menores de 16 años en cualquier vía'.",
    vocabulary_hints: [
      { word: "menores de dieciséis años", ru: "лица моложе 16 лет" },
      { word: "vía urbana", ru: "городская улица" }
    ]
  },
  {
    id: "quiz_t2_s16",
    statement_id: "T02_S16",
    section_num: 2,
    question_es: "¿Qué requisitos debe cumplir un pasajero para viajar en una motocicleta como norma general?",
    question_ru: "Каким требованиям должен отвечать пассажир мотоцикла по общему правилу?",
    options_es: [
      "Tener más de 12 años, llevar casco, ir a horcajadas con los pies en los reposapiés laterales y en el asiento trasero homologado.",
      "Tener al menos 14 años y sujetarse obligatoriamente de la cintura del conductor sin tocar los reposapiés.",
      "Tener permiso de conducir de la clase AM en vigor."
    ],
    options_ru: [
      "Быть старше 12 лет, в шлеме, верхом с ногами на подножках и на пассажирском сиденье позади водителя.",
      "Быть не младше 14 лет и держаться только за талию водителя без подножек.",
      "Иметь действующие права категории AM."
    ],
    correct_index: 0,
    explanation_es: "Como regla general: mayor de 12 años, casco homologado, a horcajadas, pies apoyados en los reposapiés y sentado detrás del conductor en moto de 2 plazas.",
    explanation_ru: "Базовые 5 условий: мотоцикл на 2 места, возраст > 12 лет, шлем, верхом (не боком), ноги на подножках, позади водителя.",
    trap_warning: "Пассажиру мотоцикла не нужны водительские права, но критически важен возраст от 12 лет и подножки.",
    linguistic_focus: "Requisitos copulativos acumulativos: 'mayor de 12 años + casco + a horcajadas + reposapiés'.",
    vocabulary_hints: [
      { word: "a horcajadas", ru: "верхом" },
      { word: "reposapiés laterales", ru: "боковые подножки" }
    ]
  },
  {
    id: "quiz_t2_s17",
    statement_id: "T02_S17",
    section_num: 2,
    question_es: "¿Puede viajar un niño situado entre el conductor y el manillar en una motocicleta?",
    question_ru: "Может ли ребенок ехать, расположившись между водителем и рулем мотоцикла?",
    options_es: [
      "Sí, si es muy pequeño y el conductor lo sostiene con una mano.",
      "En ningún caso el pasajero puede situarse entre el conductor y el manillar de dirección.",
      "Sí, siempre que no sobrepase los 20 km/h."
    ],
    options_ru: [
      "Да, если он совсем маленький и водитель придерживает его рукой.",
      "Ни в коем случае пассажир не может находиться между водителем и рулем.",
      "Да, если скорость не выше 20 км/ч."
    ],
    correct_index: 1,
    explanation_es: "En ningún caso podrá situarse el pasajero entre el conductor y el manillar, ya que obstaculiza la dirección y supone un peligro extremo.",
    explanation_ru: "Ни в коем случае! Сажать кого-либо между водителем и рулем категорически запрещено: пассажир должен сидеть ТОЛЬКО СЗАДИ.",
    trap_warning: "Ловушка мнимого родительского контроля: сидеть спереди смертельно опасно и наказывается суровым штрафом.",
    linguistic_focus: "Negación enfática absoluta: 'En ningún caso podrá situarse el pasajero en lugar intermedio...'.",
    vocabulary_hints: [
      { word: "lugar intermedio", ru: "промежуточное место (между водителем и рулем)" },
      { word: "manillar de dirección", ru: "руль мотоцикла" }
    ]
  },
  {
    id: "quiz_t2_s18",
    statement_id: "T02_S18",
    section_num: 2,
    question_es: "¿A partir de qué edad puede viajar excepcionalmente un menor en moto con su padre, madre o tutor?",
    question_ru: "С какого возраста в виде исключения ребенок может ехать на мотоцикле со своим отцом, матерью или опекуном?",
    options_es: [
      "A partir de los 5 años.",
      "A partir de los 7 años, siempre que use casco, vaya detrás a horcajadas y llegue a los reposapiés.",
      "A partir de los 10 años únicamente."
    ],
    options_ru: [
      "С 5 лет.",
      "С 7 лет, при условии что он в шлеме, сидит сзади верхом и достает ногами до подножек.",
      "Исключительно с 10 лет."
    ],
    correct_index: 1,
    explanation_es: "Excepcionalmente, los mayores de 7 años pueden viajar en moto conducida por sus padres, tutores o personas autorizadas si cumplen todos los requisitos de seguridad.",
    explanation_ru: "Исключение по возрасту: с родителями или опекунами планка снижается с 12 до 7 лет (но ребенок обязательно должен доставать до подножек!).",
    trap_warning: "Если ребенку 8 лет, но он не достает ногами до подножек, везти его НЕЛЬЗЯ даже родителям.",
    linguistic_focus: "Excepción por vínculo de tutela: 'Excepcionalmente, los mayores de 7 años conducidos por su padre, madre o tutor...'.",
    vocabulary_hints: [
      { word: "mayores de siete años", ru: "старше 7 лет" },
      { word: "padre, madre o tutor", ru: "отец, мать или опекун" }
    ]
  },
  {
    id: "quiz_t2_s19",
    statement_id: "T02_S19",
    section_num: 2,
    question_es: "¿Qué condiciones debe cumplir una motocicleta para arrastrar un remolque?",
    question_ru: "Каким условиям должен отвечать мотоцикл для буксировки прицепа?",
    options_es: [
      "Circular de día y con buena visibilidad, que el remolque no supere el 50% del peso en vacío de la moto, reducir la velocidad un 10% y no llevar personas en él.",
      "Circular exclusivamente de noche para no entorpecer el tráfico, sin límite de peso.",
      "Llevar como máximo a dos personas adultas dentro del remolque."
    ],
    options_ru: [
      "Двигаться днем при хорошей видимости, масса прицепа не более 50% массы пустой мотоцикла, скорость снижена на 10%, без перевозки людей.",
      "Двигаться исключительно ночью, чтобы не мешать движению.",
      "Перевозить в прицепе максимум двух взрослых пассажиров."
    ],
    correct_index: 0,
    explanation_es: "El remolque de moto debe pesar <= 50% del tractor en vacío, circular solo de DÍA y con buena visibilidad, velocidad -10% y JAMÁS llevar personas.",
    explanation_ru: "4 жестких условия для мотоприцепа: масса <= 50% пустой массы мотоцикла, движение ТОЛЬКО ДНЕМ, скорость -10%, людей в прицепе возить ЗАПРЕЩЕНО.",
    trap_warning: "Ловушка: ночью мотоциклам с прицепом ездить ЗАПРЕЩЕНО категорически.",
    linguistic_focus: "Enumeración de 4 condiciones limitativas para arrastre de remolques ligeros.",
    vocabulary_hints: [
      { word: "50 por ciento de la masa en vacío", ru: "50% массы в порожнем состоянии" },
      { word: "reducida en un 10 por ciento", ru: "сниженная на 10%" }
    ]
  },
  {
    id: "quiz_t2_s20",
    statement_id: "T02_S20",
    section_num: 2,
    question_es: "En una vía urbana, ¿qué normativa regula el arrastre de remolques por ciclos y motocicletas?",
    question_ru: "На городской улице какие правила регулируют буксировку прицепов велосипедами и мотоциклами?",
    options_es: [
      "El Código Civil exclusivamente.",
      "Lo dispuesto por las correspondientes ordenanzas municipales de movilidad del ayuntamiento.",
      "No existe regulación y queda al criterio del conductor."
    ],
    options_ru: [
      "Исключительно Гражданский кодекс.",
      "Положения соответствующих муниципальных постановлений мэрии по мобильности.",
      "Регулирование отсутствует, на усмотрение водителя."
    ],
    correct_index: 1,
    explanation_es: "En zona urbana, el arrastre de remolques por ciclos, ciclomotores y motos se rige por lo dispuesto en las ordenanzas municipales locales.",
    explanation_ru: "В черте города буксировка прицепов велосипедами и мотоциклами подчиняется местным муниципальным постановлениям (ordenanzas municipales).",
    trap_warning: "В Испании местное городское законодательство имеет право уточнять условия движения легких прицепов в городе.",
    linguistic_focus: "Remisión competencial: 'se estará a lo dispuesto por las ordenanzas municipales correspondientes'.",
    vocabulary_hints: [
      { word: "ordenanzas municipales", ru: "муниципальные постановления" },
      { word: "circulación urbana", ru: "городское движение" }
    ]
  },
  {
    id: "quiz_t2_s21",
    statement_id: "T02_S21",
    section_num: 3,
    question_es: "¿Cuál es la anchura máxima autorizada con carácter general para los vehículos, incluida la carga?",
    question_ru: "Какова максимальная разрешенная ширина транспортных средств общего характера с учетом груза?",
    options_es: [
      "2,50 metros.",
      "2,55 metros (y 2,60 metros para vehículos acondicionados con paredes aislantes).",
      "3,00 metros en todo caso."
    ],
    options_ru: [
      "2,50 метра.",
      "2,55 метра (и 2,60 метра для изотермических ТС с изолирующими стенками).",
      "3,00 метра в любом случае."
    ],
    correct_index: 1,
    explanation_es: "Como norma general la anchura máxima autorizada es de 2,55 metros. Los vehículos acondicionados (frigoríficos) pueden alcanzar los 2,60 metros.",
    explanation_ru: "Стандартная максимальная ширина ТС в Испании — 2,55 м. Для рефрижераторов с толстыми стенками — 2,60 м.",
    trap_warning: "Не путайте 2,55 м (общая норма) и 2,60 м (только для frigoríficos / acondicionados).",
    linguistic_focus: "Norma general y excepción tarifada: 'anchura máxima... es de 2,55 m, excepto acondicionados 2,60 m'.",
    vocabulary_hints: [
      { word: "anchura máxima autorizada", ru: "максимальная разрешенная ширина" },
      { word: "vehículos acondicionados", ru: "изотермические / рефрижераторные ТС" }
    ]
  },
  {
    id: "quiz_t2_s22",
    statement_id: "T02_S22",
    section_num: 3,
    question_es: "¿Cuál es la altura máxima reglamentaria permitida para un turismo o camión como norma general?",
    question_ru: "Какова предельная разрешенная высота для легкового автомобиля или грузовика по общему правилу?",
    options_es: [
      "3,50 metros.",
      "4 metros, incluida la carga.",
      "4,50 metros para cualquier vehículo."
    ],
    options_ru: [
      "3,50 метра.",
      "4 метра с учетом груза.",
      "4,50 метра для любого автомобиля."
    ],
    correct_index: 1,
    explanation_es: "Como norma general, la altura máxima de los vehículos, incluida la carga, es de 4 metros. Solo tienen excepciones autobuses urbanos (4,20 m) y portavehículos (4,50 m).",
    explanation_ru: "Базовый предел высоты для всех ТС с грузом — ровно 4,00 метра.",
    trap_warning: "4,50 м разрешено только специальным автовозам и контейнеровозам, но НЕ обычным машинам.",
    linguistic_focus: "Estándar numérico general: 'La altura máxima incluida la carga, como norma general, es de 4 metros'.",
    vocabulary_hints: [
      { word: "altura máxima", ru: "максимальная высота" },
      { word: "incluida la carga", ru: "включая груз" }
    ]
  },
  {
    id: "quiz_t2_s23",
    statement_id: "T02_S23",
    section_num: 3,
    question_es: "¿Cuál es la longitud máxima autorizada para un camión rígido aislado de motor?",
    question_ru: "Какова максимальная разрешенная длина для одиночного жесткого грузового автомобиля?",
    options_es: [
      "10 metros.",
      "12 metros.",
      "16,50 metros."
    ],
    options_ru: [
      "10 метров.",
      "12 метров.",
      "16,50 метра."
    ],
    correct_index: 1,
    explanation_es: "La longitud máxima autorizada para los vehículos de motor rígidos aislados es de 12 metros. Los articulados (tráiler) alcanzan 16,50 m y los trenes de carretera 18,75 m.",
    explanation_ru: "Одиночные грузовики (rígidos) имеют максимальную длину 12 метров. 16,50 м — для фур с полуприцепом, 18,75 м — для автопоездов с прицепом.",
    trap_warning: "Запомните линейку: 12 м (одиночный) -> 16,50 м (седельный тягач) -> 18,75 м (грузовик + прицеп).",
    linguistic_focus: "Distinción morfológica de vehículos de transporte: rígido (12 m) vs articulado (16,50 m).",
    vocabulary_hints: [
      { word: "vehículo rígido", ru: "одиночное (несочлененное) ТС" },
      { word: "longitud máxima", ru: "максимальная длина" }
    ]
  },
  {
    id: "quiz_t2_s24",
    statement_id: "T02_S24",
    section_num: 3,
    question_es: "Un conjunto de vehículos mide 13 metros de largo. ¿Qué señalización debe llevar obligatoriamente en su parte posterior?",
    question_ru: "Автопоезд имеет длину 13 метров. Какой опознавательный знак он обязан нести сзади?",
    options_es: [
      "Dos paneles V-20 con franjas diagonales.",
      "La placa V-6 de vehículo largo (fondo amarillo reflectante con borde rojo fluorescente).",
      "Una luz rotativa de color azul."
    ],
    options_ru: [
      "Две панели V-20 с диагональными полосами.",
      "Табличку V-6 для длинномерных ТС (желтый светоотражающий фон с красной флуоресцентной каймой).",
      "Синий проблесковый маячок."
    ],
    correct_index: 1,
    explanation_es: "Los vehículos o conjuntos de vehículos que rebasen los 12 metros de longitud deben llevar en su parte trasera la placa V-6 (fondo amarillo y borde rojo).",
    explanation_ru: "При длине ТС или автопоезда свыше 12 метров сзади обязательна табличка V-6 (желтая с красной рамкой).",
    trap_warning: "Не путайте V-20 (выступающий груз) и V-6 (длинномерное ТС более 12 метров).",
    linguistic_focus: "Señalización preceptiva por cota lineal: 'cuya longitud rebase los 12 metros... placa V-6'.",
    vocabulary_hints: [
      { word: "placa V-6", ru: "знак V-6 (длинномерное ТС)" },
      { word: "rebase los 12 metros", ru: "превышает 12 метров" }
    ]
  },
  {
    id: "quiz_t2_s25",
    statement_id: "T02_S25",
    section_num: 4,
    question_es: "¿Puede un vehículo circular rebasando la masa autorizada por eje si no supera la MMA total?",
    question_ru: "Может ли транспортное средство двигаться с превышением разрешенной массы на ось, если общая масса не превышает MMA?",
    options_es: [
      "Sí, lo que cuenta es únicamente la masa total del vehículo.",
      "No, está prohibido en todo caso rebasar la masa máxima autorizada tanto total como por eje o de la vía.",
      "Sí, pero solo por autopistas de peaje."
    ],
    options_ru: [
      "Да, значение имеет только общая масса.",
      "Нет, в любом случае запрещено превышать разрешенную массу: как общую, так и по осям или лимит дороги.",
      "Да, но только по платным автомагистралям."
    ],
    correct_index: 1,
    explanation_es: "El peso en carga jamás puede superar la MMA del vehículo, la masa técnica máxima autorizada para cada eje ni las limitaciones de peso de la vía.",
    explanation_ru: "Превышать нагрузку на ось запрещено даже при соблюдении общего веса: перегруз одной оси ломает подвеску и разрушает дорожное полотно.",
    trap_warning: "Контроль на дорогах Испании взвешивает машины поосно (báscula por ejes).",
    linguistic_focus: "Prohibición integral: 'no deberá rebasar en ningún caso... para el mismo, para sus ejes o para la vía'.",
    vocabulary_hints: [
      { word: "masa máxima por eje", ru: "максимальная масса на ось" },
      { word: "peso en carga", ru: "фактический вес с грузом" }
    ]
  },
  {
    id: "quiz_t2_s26",
    statement_id: "T02_S26",
    section_num: 5,
    question_es: "Al colocar la carga en un vehículo, ¿qué principio fundamental se debe respetar respecto a las luces y placas?",
    question_ru: "При размещении груза в автомобиле какое фундаментальное правило должно соблюдаться относительно огней и номеров?",
    options_es: [
      "La carga puede tapar la matrícula si se coloca un papel manuscrito con el número.",
      "La carga y sus amarres no deben en ningún caso ocultar los dispositivos de alumbrado ni las placas obligatorias.",
      "Las luces pueden taparse siempre que se circule exclusivamente de día."
    ],
    options_ru: [
      "Груз может закрывать номер, если прикрепить бумажку с номером.",
      "Груз и его крепления ни в коем случае не должны закрывать световые приборы и регистрационные знаки.",
      "Фары можно закрывать, если ехать днем."
    ],
    correct_index: 1,
    explanation_es: "La carga debe ir sujeta de modo que no oculte dispositivos de alumbrado, señalización luminosa ni la placa de matrícula. Si los tapa, debe instalarse un soporte supletorio homologado.",
    explanation_ru: "Груз не должен закрывать ни фары, ни фонари, ни номерной знак. Если велобагажник закрывает их — обязательна дублирующая панель с номером и фонарями.",
    trap_warning: "Запрещено закрывать номер или фонари даже 'совсем чуть-чуть' — штраф 200 €.",
    linguistic_focus: "Condición negativa de no interferencia: 'de tal forma que no puedan ocultar... placas o luces'.",
    vocabulary_hints: [
      { word: "ocultar los dispositivos de alumbrado", ru: "закрывать световые приборы" },
      { word: "placas obligatorias", ru: "обязательные номерные знаки" }
    ]
  },
  {
    id: "quiz_t2_s27",
    statement_id: "T02_S27",
    section_num: 5,
    question_es: "¿Cómo se debe transportar en un camión o remolque una carga de arena o grava susceptible de producir polvo?",
    question_ru: "Как должен перевозиться в грузовике или прицепе песок или гравий, способный пылить?",
    options_es: [
      "Humedeciendo la arena ligeramente antes de salir.",
      "Cubriéndola siempre totalmente y de forma eficaz con una lona o toldo.",
      "Circulando únicamente por el carril derecho a menos de 50 km/h."
    ],
    options_ru: [
      "Слегка смочив песок водой перед выездом.",
      "Всегда полностью и эффективно закрывая ее брезентом или тентом.",
      "Двигаясь только по правой полосе со скоростью менее 50 км/ч."
    ],
    correct_index: 1,
    explanation_es: "El transporte de materias que produzcan polvo o puedan caer debe efectuarse SIEMPRE cubriéndolas totalmente y de forma eficaz.",
    explanation_ru: "Сыпучие и пылящие грузы (песок, грунт, щебень) обязаны быть ПОЛНОСТЬЮ укрыты тентом или брезентом.",
    trap_warning: "Смачивание водой не заменяет тент: правило требует обязательного полного укрытия (cubriéndolas totalmente).",
    linguistic_focus: "Obligación de cobertura completa: 'se efectuará siempre cubriéndolas totalmente y de forma eficaz'.",
    vocabulary_hints: [
      { word: "materias que produzcan polvo", ru: "пылящие материалы" },
      { word: "cubriéndolas totalmente", ru: "полностью укрывая их" }
    ]
  },
  {
    id: "quiz_t2_s28",
    statement_id: "T02_S28",
    section_num: 6,
    question_es: "Como norma general, ¿puede la carga sobresalir de la proyección en planta del vehículo?",
    question_ru: "По общему правилу, может ли груз выступать за пределы габаритов (проекции в плане) автомобиля?",
    options_es: [
      "Sí, siempre que no sobrepase 1 metro por cada lado.",
      "No, como norma general la carga no sobresaldrá de la proyección en planta del vehículo, salvo excepciones tasadas.",
      "Sí, en cualquier turismo siempre se permite que sobresalga por delante y por detrás."
    ],
    options_ru: [
      "Да, если выступает не более чем на 1 метр с боков.",
      "Нет, как общее правило груз не должен выступать за габариты ТС, кроме прямо указанных исключений.",
      "Да, на любой легковушке всегда можно выступать спереди и сзади."
    ],
    correct_index: 1,
    explanation_es: "La regla básica de la DGT es que la carga debe quedar contenida dentro del perímetro del vehículo. Solo por excepción reglamentaria puede sobresalir.",
    explanation_ru: "Базовое правило DGT: груз не должен выступать за пределы кузова автомобиля. Выступание — это строго регламентированное исключение.",
    trap_warning: "Запомните формулировку: 'Como norma general NO puede sobresalir nada'. Все остальное — исключения.",
    linguistic_focus: "Regla general prohibitiva: 'Como norma general, la carga no sobresaldrá de la proyección en planta...'.",
    vocabulary_hints: [
      { word: "proyección en planta", ru: "проекция в плане (габариты кузова сверху)" },
      { word: "salvo en los casos previstos", ru: "кроме предусмотренных случаев" }
    ]
  },
  {
    id: "quiz_t2_s29",
    statement_id: "T02_S29",
    section_num: 6,
    question_es: "En un turismo particular, ¿cuánto puede sobresalir la carga por la parte posterior?",
    question_ru: "В частном легковом автомобиле насколько груз может выступать сзади?",
    options_es: [
      "Hasta un 10% de su longitud si es divisible, o hasta un 15% si es indivisible.",
      "Hasta 2 metros siempre que lleve la placa V-20.",
      "Un tercio de la longitud del vehículo en todo caso."
    ],
    options_ru: [
      "До 10% длины, если груз делимый, или до 15%, если неделимый.",
      "До 2 метров при наличии знака V-20.",
      "Одну треть длины автомобиля в любом случае."
    ],
    correct_index: 0,
    explanation_es: "En vehículos no destinados exclusivamente a mercancías (turismos): delante nada, laterales nada; detrás 10% si es divisible y 15% si es indivisible.",
    explanation_ru: "Золотое правило для легковых: спереди 0, сбоку 0; сзади 10% для делимого груза и 15% для неделимого (например, велосипед на багажнике).",
    trap_warning: "2 метра и 1/3 относятся к грузовым автомобилям, а не к легковым!",
    linguistic_focus: "Proporciones porcentuales asimétricas: 'hasta un 10% si fuera divisible, o 15% si fuera indivisible'.",
    vocabulary_hints: [
      { word: "carga divisible", ru: "делимый груз (10%)" },
      { word: "carga indivisible", ru: "неделимый груз (15%)" }
    ]
  },
  {
    id: "quiz_t2_s30",
    statement_id: "T02_S30",
    section_num: 6,
    question_es: "En un camión de mercancías de 8 metros de largo que transporta vigas indivisibles, ¿cuánto puede sobresalir la carga?",
    question_ru: "На грузовике длиной 8 метров, перевозящем неделимые балки, насколько груз может выступать?",
    options_es: [
      "2 metros por la parte anterior y 3 metros por la posterior.",
      "1 tercio por delante y 1 tercio por detrás.",
      "15% del largo total únicamente por detrás."
    ],
    options_ru: [
      "2 метра спереди и 3 метра сзади.",
      "1/3 спереди и 1/3 сзади.",
      "15% общей длины только сзади."
    ],
    correct_index: 0,
    explanation_es: "En vehículos de mercancías de longitud SUPERIOR a 5 metros con carga indivisible, puede sobresalir hasta 2 metros por delante y 3 metros por detrás.",
    explanation_ru: "Для грузовиков длиной БОЛЕЕ 5 метров: 2 метра спереди и 3 метра сзади.",
    trap_warning: "Мнемоника: машина > 5 м -> спереди меньше (2 м), сзади больше (3 м).",
    linguistic_focus: "Medidas métricas fijas para camiones largos: '2 metros anterior y 3 metros posterior'.",
    vocabulary_hints: [
      { word: "longitud superior a 5 metros", ru: "длина более 5 метров" },
      { word: "vigas indivisibles", ru: "неделимые балки" }
    ]
  },
  {
    id: "quiz_t2_s31",
    statement_id: "T02_S31",
    section_num: 6,
    question_es: "En una furgoneta de mercancías de 4,50 metros de longitud, ¿cuánto puede sobresalir una carga indivisible longitudinalmente?",
    question_ru: "В грузовом фургоне длиной 4,50 метра насколько неделимый груз может выступать по длине?",
    options_es: [
      "2 metros delante y 3 metros detrás.",
      "Un tercio de la longitud del vehículo por cada extremo, anterior y posterior.",
      "Únicamente un 10% por la parte trasera."
    ],
    options_ru: [
      "2 метра спереди и 3 метра сзади.",
      "Одну треть длины ТС с каждого конца: переднего и заднего.",
      "Только 10% сзади."
    ],
    correct_index: 1,
    explanation_es: "En vehículos de mercancías de longitud IGUAL O INFERIOR a 5 metros, la carga puede sobresalir 1/3 de la longitud del vehículo por delante y 1/3 por detrás.",
    explanation_ru: "Для грузовых авто длиной 5 метров ИЛИ МЕНЕЕ: одна треть (1/3) спереди и одна треть (1/3) сзади.",
    trap_warning: "Не путайте: > 5 м -> 2 м/3 м; <= 5 м -> 1/3 с каждого конца.",
    linguistic_focus: "Regla del tercio simétrico: 'un tercio de la longitud del vehículo por cada extremo, anterior y posterior'.",
    vocabulary_hints: [
      { word: "longitud igual o inferior a 5 m", ru: "длина 5 метров или менее" },
      { word: "un tercio de la longitud", ru: "одна треть длины (1/3)" }
    ]
  },
  {
    id: "quiz_t2_s32",
    statement_id: "T02_S32",
    section_num: 6,
    question_es: "En un camión de mercancías, ¿cuánto puede sobresalir lateralmente una carga indivisible?",
    question_ru: "На грузовом автомобиле насколько неделимый груз может выступать по бокам?",
    options_es: [
      "Hasta 40 centímetros por cada lateral, siempre que el ancho total no supere los 2,55 metros.",
      "Hasta 50 centímetros a cada lado sin importar la anchura final.",
      "En los laterales no puede sobresalir nada bajo ninguna circunstancia."
    ],
    options_ru: [
      "До 40 сантиметров с каждого бока при условии, что общая ширина не превысит 2,55 метра.",
      "До 50 сантиметров с каждой стороны независимо от ширины.",
      "По бокам выступать не может вообще ни при каких условиях."
    ],
    correct_index: 0,
    explanation_es: "En camiones de mercancías puede sobresalir hasta 40 cm por lateral, pero el ancho total jamás podrá superar los 2,55 m reglamentarios.",
    explanation_ru: "На грузовиках груз может выступать до 40 см с боков, но общая ширина ТС с грузом не должна превышать 2,55 м.",
    trap_warning: "50 см с боков относится к мотоциклам (от центральной оси), а для грузовиков — 40 см!",
    linguistic_focus: "Límite dimensional relativo y absoluto conjunto: 'hasta 40 cm por lateral... ancho total <= 2,55 m'.",
    vocabulary_hints: [
      { word: "cuarenta centímetros", ru: "40 см" },
      { word: "ancho total", ru: "общая ширина" }
    ]
  },
  {
    id: "quiz_t2_s33",
    statement_id: "T02_S33",
    section_num: 6,
    question_es: "En una motocicleta (vehículo de anchura inferior a 1 metro), ¿cuánto puede sobresalir la carga por los laterales?",
    question_ru: "На мотоцикле (ТС шириной менее 1 метра) насколько груз может выступать по бокам?",
    options_es: [
      "Hasta 40 centímetros desde el borde exterior del espejo.",
      "Hasta 50 centímetros a cada lado del eje longitudinal central del vehículo.",
      "No puede sobresalir nada por los lados."
    ],
    options_ru: [
      "До 40 см от зеркала.",
      "До 50 сантиметров в каждую сторону от продольной центральной оси ТС.",
      "По бокам выступать ничего не может."
    ],
    correct_index: 1,
    explanation_es: "En vehículos de anchura menor a 1 metro: delante nada, detrás máx. 25 cm, laterales máx. 50 cm a cada lado del eje longitudinal central.",
    explanation_ru: "Для мотоциклов: спереди 0, сзади 25 см, по бокам — до 50 см от центральной продольной оси.",
    trap_warning: "Ловушка точки отсчета: 50 см измеряются НЕ от руля или сиденья, а ОТ ПРОДОЛЬНОЙ ОСИ (del eje longitudinal).",
    linguistic_focus: "Medición referencial desde el eje central: '50 cm a cada lado del eje longitudinal del vehículo'.",
    vocabulary_hints: [
      { word: "eje longitudinal", ru: "продольная ось (центральная линия мотоцикла)" },
      { word: "cincuenta centímetros", ru: "50 см" }
    ]
  },
  {
    id: "quiz_t2_s34",
    statement_id: "T02_S34",
    section_num: 6,
    question_es: "Lleva unas bicicletas en la parte posterior de su turismo que sobresalen del paragolpes. ¿Qué panel debe colocar obligatoriamente?",
    question_ru: "Вы везете велосипеды на заднем багажнике легкового авто, и они выступают за задний бампер. Какой знак вы обязаны установить?",
    options_es: [
      "Un trapo o pañuelo rojo atado a la rueda de la bicicleta.",
      "El panel reglamentario V-20 de franjas diagonales rojas y blancas de 50x50 cm.",
      "La placa V-6 de vehículo pesado."
    ],
    options_ru: [
      "Красную тряпку или платок, привязанный к колесу.",
      "Регламентную панель V-20 с красно-белыми диагональными полосами размером 50х50 см.",
      "Табличку V-6 для тяжелых ТС."
    ],
    correct_index: 1,
    explanation_es: "Toda carga que sobresalga por la parte posterior de un turismo debe ir señalizada obligatoriamente con el panel homologado V-20.",
    explanation_ru: "Любой груз, выступающий сзади легковушки, обязан обозначаться знаком V-20 (квадрат 50х50 см в диагональную красно-белую полоску). Тряпки и платки запрещены!",
    trap_warning: "Тряпка ('un trapo rojo') — классическая народная привычка, которая в тестах DGT является грубой ошибкой со штрафом.",
    linguistic_focus: "Obligación instrumental de señalización: 'deberá ser señalizada obligatoriamente por medio de un panel V-20'.",
    vocabulary_hints: [
      { word: "panel V-20", ru: "знак V-20" },
      { word: "franjas diagonales alternas", ru: "чередующиеся диагональные полосы" }
    ]
  },
  {
    id: "quiz_t2_s35",
    statement_id: "T02_S35",
    section_num: 6,
    question_es: "Si la carga sobresale por toda la anchura de la parte posterior de su vehículo, ¿cuántos paneles V-20 debe colocar?",
    question_ru: "Если груз выступает по всей ширине задней части вашего автомобиля, сколько панелей V-20 необходимо установить?",
    options_es: [
      "Uno solo colocado exactamente en el centro.",
      "Dos paneles V-20 colocados transversalmente en cada extremo, formando una V invertida con sus franjas.",
      "No es necesario ningún panel si las luces traseras están encendidas."
    ],
    options_ru: [
      "Только одну, строго по центру.",
      "Две панели V-20 поперечно по краям груза, образуя полосами перевернутую букву V.",
      "Панели не нужны, если включены задние габариты."
    ],
    correct_index: 1,
    explanation_es: "Cuando la carga sobresale por toda la anchura de la parte trasera, se colocarán obligatoriamente 2 paneles V-20 en los extremos formando una V invertida.",
    explanation_ru: "Если груз занимает всю заднюю ширину кузова, ставятся ДВЕ панели V-20 по краям, причем их полосы должны сходиться вверх (как перевернутая V).",
    trap_warning: "Один знак ставят, когда груз узкий по центру; если на всю ширину — обязательно ДВА знака.",
    linguistic_focus: "Disposición geométrica en V invertida: 'dos paneles transversalmente... formando una V invertida'.",
    vocabulary_hints: [
      { word: "toda la anchura", ru: "вся ширина" },
      { word: "V invertida", ru: "перевернутая V (/\\)" }
    ]
  },
  {
    id: "quiz_t2_s36",
    statement_id: "T02_S36",
    section_num: 6,
    question_es: "De noche o en condiciones de visibilidad reducida, ¿cómo debe señalizarse la carga que sobresale por detrás?",
    question_ru: "Ночью или при сниженной видимости как должен обозначаться груз, выступающий сзади?",
    options_es: [
      "Con el panel V-20 y, además, una luz roja en el extremo saliente.",
      "Únicamente con una luz blanca intermitente.",
      "Basta con encender la luz de emergencia (warning)."
    ],
    options_ru: [
      "Панелью V-20 и дополнительно красным огнем на выступающем краю.",
      "Только белым мигающим светом.",
      "Достаточно включить аварийку."
    ],
    correct_index: 0,
    explanation_es: "De noche o con baja visibilidad, además del panel V-20 debe colocarse obligatoriamente una luz roja en el extremo posterior saliente.",
    explanation_ru: "В темноте знак V-20 дополняется красным фонарем (luz roja) сзади. Спереди (если выступает на грузовике) ставится белый фонарь.",
    trap_warning: "Цвета огней: сзади — КРАСНЫЙ (luz roja); спереди — БЕЛЫЙ (luz blanca).",
    linguistic_focus: "Coordinación de señal pasiva y activa: 'panel V-20 y además una luz roja'.",
    vocabulary_hints: [
      { word: "luz roja por detrás", ru: "красный фонарь сзади" },
      { word: "visibilidad reducida", ru: "сниженная видимость (ночь, туман)" }
    ]
  },
  {
    id: "quiz_t2_s37",
    statement_id: "T02_S37",
    section_num: 7,
    question_es: "Durante una operación de carga y descarga de mercancías en la vía pública:",
    question_ru: "Во время погрузки или разгрузки товаров на дороге общего пользования:",
    options_es: [
      "Está permitido depositar las cajas y mercancías en la acera o calzada si es por poco tiempo.",
      "Queda terminantemente prohibido depositar la mercancía en la calzada, arcén o zonas peatonales.",
      "Se debe realizar siempre por el lado izquierdo del vehículo, hacia el centro de la calzada."
    ],
    options_ru: [
      "Разрешено складывать коробки на тротуар или проезжую часть, если ненадолго.",
      "Категорически запрещено оставлять груз на проезжей части, обочине или в пешеходных зонах.",
      "Всегда должна производиться с левой стороны автомобиля, к центру дороги."
    ],
    correct_index: 1,
    explanation_es: "Está prohibido depositar mercancías en la calzada, arcén y aceras; el traslado debe ser continuo y por el lado más próximo al borde de la calzada.",
    explanation_ru: "Запрещено бросать или складировать груз на асфальте, обочине или тротуаре: выгрузка должна идти сразу в помещение без создания помех.",
    trap_warning: "Ловушка 'si es por poco tiempo': бросать паллеты на тротуар запрещено даже на 1 секунду.",
    linguistic_focus: "Prohibición categórica de ocupación del suelo público: 'queda prohibido depositar la mercancía en la calzada, arcén y zonas peatonales'.",
    vocabulary_hints: [
      { word: "operaciones de carga y descarga", ru: "погрузочно-разгрузочные работы" },
      { word: "zonas peatonales", ru: "пешеходные зоны (тротуары)" }
    ]
  },
  {
    id: "quiz_t2_s38",
    statement_id: "T02_S38",
    section_num: 9,
    question_es: "¿Es obligatoria en España la señal de advertencia de peligro de ángulos muertos en los vehículos pesados y comerciales?",
    question_ru: "Является ли обязательной в Испании табличка предупреждения о слепых зонах на тяжелых и коммерческих автомобилях?",
    options_es: [
      "Sí, es obligatoria para todos los vehículos desde el año 2021.",
      "No, su uso e instalación es voluntario, no obligatorio.",
      "Solo es obligatoria para los turismos de autoescuela."
    ],
    options_ru: [
      "Да, обязательна для всех ТС с 2021 года.",
      "Нет, ее установка и использование являются добровольными, а не обязательными.",
      "Обязательна только для учебных легковых авто."
    ],
    correct_index: 1,
    explanation_es: "En España la señalización de ángulos muertos en autobuses y camiones es voluntaria (de carácter informativo), a diferencia de otros países como Francia donde sí es obligatoria.",
    explanation_ru: "В Испании наклейка 'Angles Morts' (слепые зоны) носит ДОБРОВОЛЬНЫЙ характер (uso voluntario, no obligatorio).",
    trap_warning: "В Испании — добровольно; во Франции — обязательно. В тестах DGT вопрос на знание испанского регламента: 'voluntario'.",
    linguistic_focus: "Modalidad dispositiva facultativa: 'El uso de esta señal es voluntario, no obligatorio'.",
    vocabulary_hints: [
      { word: "ángulos muertos", ru: "слепые (мертвые) зоны" },
      { word: "uso voluntario", ru: "добровольное использование" }
    ]
  }
];

// Write output files
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

fs.writeFileSync(path.join(dataDir, 'tema_2_linguistic_rules.json'), JSON.stringify(rules, null, 2), 'utf-8');
fs.writeFileSync(path.join(dataDir, 'tema_2_quiz.json'), JSON.stringify(quiz, null, 2), 'utf-8');

console.log(`Generated tema_2_linguistic_rules.json: ${rules.length} statements`);
console.log(`Generated tema_2_quiz.json: ${quiz.length} quiz questions`);
