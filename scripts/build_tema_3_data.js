/**
 * Builder script for Tema 3 Linguistic Rules and 1:1 Quiz Bank
 * "Seguridad vial y factores de riesgo"
 * Generates data/tema_3_linguistic_rules.json and data/tema_3_quiz.json
 * with 100% atomic coverage, deontic analysis, and authentic DGT distractors.
 */

const fs = require('fs');
const path = require('path');

const rules = [
  // 1. FACTORES DEL TRÁFICO Y GRUPOS VULNERABLES
  {
    id: "T03_S01",
    section_num: 1,
    section_title_es: "1. Trilogía vial y prevalencia del factor humano",
    section_title_ru: "1. Дорожная трилогия и преобладание человеческого фактора",
    source_text_es: "En los accidentes de tráfico intervienen tres factores: el factor humano, el factor vía y entorno, y el factor vehículo; el factor humano es el responsable directo de entre el 70 y el 90 por ciento de los siniestros viales.",
    translation_ru: "В дорожно-транспортных происшествиях участвуют три фактора: человеческий фактор, дорожно-окружающая среда и фактор транспортного средства; человеческий фактор является прямой причиной от 70 до 90 процентов ДТП.",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta coordinada copulativa con desglose enumerativo tripartito y atribución porcentual cuantitativa ('responsable directo de entre el 70 y el 90%').",
      deontic_modality: "EPIDICTIC / CAUSAL FACTUAL ATTRIBUTION",
      modality_marker: "es el responsable directo",
      subject_target: "Conductores y usuarios de las vías públicas",
      scope_categories: ["Trilogía del tráfico", "Estadística oficial de siniestralidad DGT"],
      action_predicate: "Reconocimiento del error o fallo humano como causa dominante evitable",
      conditions_exceptions: "Los fallos del vehículo (4-13%) y de la vía (10-35%) son muy inferiores",
      legal_consequences: "Enfoque sancionador y preventivo dirigido prioritariamente al comportamiento del conductor"
    },
    key_vocabulary: [
      { term: "factor humano", pos: "sustantivo + adjetivo", translation_ru: "человеческий фактор", note: "Главная причина 70-90% аварий (скорость, алкоголь, отвлечение)" },
      { term: "siniestros viales", pos: "sustantivo + adjetivo", translation_ru: "дорожно-транспортные происшествия (ДТП)", note: "Термин DGT, подчеркивающий предотвратимость событий (не 'несчастный случай')" },
      { term: "trilogía vial", pos: "sustantivo + adjetivo", translation_ru: "дорожная трилогия (человек, дорога, авто)", note: "Три составляющие дорожной безопасности" }
    ]
  },
  {
    id: "T03_S02",
    section_num: 1,
    section_title_es: "1. Grupo vulnerable: jóvenes de 15 a 29 años",
    section_title_ru: "1. Уязвимая группа: молодежь от 15 до 29 лет",
    source_text_es: "Los accidentes de tráfico son la principal causa de mortalidad entre la población joven (de 15 a 29 años), debido principalmente al exceso de velocidad, la menor percepción del riesgo y el consumo de alcohol y drogas los fines de semana.",
    translation_ru: "Дорожно-транспортные происшествия являются главной причиной смертности среди молодежи (от 15 до 29 лет), главным образом из-за превышения скорости, заниженного восприятия риска и употребления алкоголя и наркотиков по выходным дням.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva con predicado nominal superlativo ('es la principal causa de mortalidad...') y complemento causal múltiple ('debido a...').",
      deontic_modality: "STATISTICAL RISK PATTERN",
      modality_marker: "son la principal causa de mortalidad",
      subject_target: "Población joven de 15 a 29 años",
      scope_categories: ["Conductores noveles", "Accidentes de ocio nocturno y fin de semana"],
      action_predicate: "Mayor asunción de riesgos por inexperiencia y sobrevaloración de capacidades",
      conditions_exceptions: "Mayor concentración de víctimas mortales en las noches de fin de semana",
      legal_consequences: "Normas reforzadas para noveles (tasa de alcohol reducida durante 2 años)"
    },
    key_vocabulary: [
      { term: "principal causa de mortalidad", pos: "locución nominal superlativa", translation_ru: "главная причина смертности", note: "Ключевая статистика DGT по возрастной группе 15-29 лет" },
      { term: "percepción del riesgo", pos: "sustantivo + prep + sustantivo", translation_ru: "восприятие риска", note: "У молодых водителей часто занижено" },
      { term: "fines de semana", pos: "locución temporal", translation_ru: "выходные дни", note: "Период пика аварий среди молодежи" }
    ]
  },
  {
    id: "T03_S03",
    section_num: 1,
    section_title_es: "1. Grupo vulnerable: peatones de avanzada edad",
    section_title_ru: "1. Уязвимая группа: пешеходы пожилого возраста",
    source_text_es: "Las personas mayores como peatones sufren más atropellos cuando cruzan la calzada en solitario que cuando van acompañando a un menor, debido a la disminución de sus capacidades sensoriales y motoras.",
    translation_ru: "Пожилые люди в качестве пешеходов чаще попадают под колеса, когда переходят проезжую часть в одиночку, чем когда сопровождают ребенка, из-за снижения сенсорных и моторных способностей.",
    linguistic_breakdown: {
      syntax_pattern: "Oración comparativa de desigualdad correlativa ('sufren más atropellos cuando... en solitario que cuando... acompañando a un menor').",
      deontic_modality: "BEHAVIORAL RISK ANALYSIS",
      modality_marker: "sufren más atropellos en solitario que acompañando",
      subject_target: "Peatones de la tercera edad",
      scope_categories: ["Pasos de peatones", "Vías urbanas", "Travesías"],
      action_predicate: "Mayor precaución y atención extrema al velar por la seguridad de un niño",
      conditions_exceptions: "Al ir solos bajan la guardia o calculan mal la velocidad del vehículo que se aproxima",
      legal_consequences: "Obligación de los conductores de extremar la precaución ante personas ancianas"
    },
    key_vocabulary: [
      { term: "en solitario", pos: "locución adverbial", translation_ru: "в одиночку", note: "Парадоксальный фактор: одни пожилые люди чаще совершают ошибки при переходе" },
      { term: "acompañando a un menor", pos: "gerundio + locución sustantiva", translation_ru: "сопровождая ребенка", note: "Повышает концентрацию внимания пожилого пешехода" },
      { term: "capacidades sensoriales", pos: "sustantivo + adjetivo", translation_ru: "сенсорные способности (зрение, слух)", note: "Ухудшаются с возрастом" }
    ]
  },

  // 2. TIEMPO DE REACCIÓN, DISTANCIAS Y DINÁMICA DE FRENADO
  {
    id: "T03_S04",
    section_num: 2,
    section_title_es: "2. Tiempo medio de reacción: 0,75 segundos",
    section_title_ru: "2. Среднее время реакции: 0,75 секунды",
    source_text_es: "El tiempo de reacción es el intervalo que transcurre desde que el conductor percibe un estímulo u obstáculo hasta que pisa el freno o realiza una maniobra; su valor medio oscila entre 0,5 y 1 segundo, tomándose reglamentariamente 0,75 segundos.",
    translation_ru: "Время реакции — это интервал, проходящий с момента, когда водитель замечает стимул или препятствие, до момента нажатия на тормоз или выполнения маневра; его среднее значение колеблется от 0,5 до 1 секунды, нормативно принимаясь равным 0,75 секунды.",
    linguistic_breakdown: {
      syntax_pattern: "Oración definitoria con cláusula de relativo temporal ('intervalo que transcurre desde que... hasta que...') y cuantificación paramétrica ('oscila entre 0,5 y 1 s; media 0,75 s').",
      deontic_modality: "TECHNICAL DEFINITION / REFERENCE STANDARD",
      modality_marker: "su valor medio oscila entre 0,5 y 1 segundo",
      subject_target: "Cualquier conductor en condiciones psicofísicas normales",
      scope_categories: ["Tiempo de reacción", "Percepción y procesamiento cerebral"],
      action_predicate: "Respuesta neuro-motora ante un imprevisto vial",
      conditions_exceptions: "El tiempo de reacción NUNCA es cero; siempre existe demora psicofísica",
      legal_consequences: "Base de cálculo pericial para determinar la culpabilidad en alcances traseros"
    },
    key_vocabulary: [
      { term: "tiempo de reacción", pos: "locución sustantiva técnica", translation_ru: "время реакции", note: "В норме: 0,75 секунды (от 0,5 до 1 с)" },
      { term: "percibe un estímulo", pos: "verbo + sustantivo", translation_ru: "замечает стимул / видит опасность", note: "Начальная точка отсчета времени реакции" },
      { term: "valor medio", pos: "sustantivo + adjetivo", translation_ru: "среднее значение (0,75 с)", note: "Золотой стандарт расчетов DGT" }
    ]
  },
  {
    id: "T03_S05",
    section_num: 2,
    section_title_es: "2. Factores que aumentan el tiempo de reacción",
    section_title_ru: "2. Факторы, увеличивающие время реакции",
    source_text_es: "El alcohol, las drogas, los medicamentos sedantes, el sueño, la fatiga, el estrés, la edad avanzada y el uso del teléfono móvil aumentan el tiempo de reacción (se tarda más en responder), nunca lo disminuyen.",
    translation_ru: "Алкоголь, наркотики, седативные препараты, сонливость, усталость, стресс, пожилой возраст и использование мобильного телефона увеличивают время реакции (водитель реагирует дольше) и никогда его не уменьшают.",
    linguistic_breakdown: {
      syntax_pattern: "Enumeración distributiva acumulativa de factores perturbadores con verbo causativo transitivo ('aumentan el tiempo de reacción') y negación rotunda ('nunca lo disminuyen').",
      deontic_modality: "PSYCHOPHYSICAL LAW / DGT TRAP",
      modality_marker: "aumentan el tiempo... nunca lo disminuyen",
      subject_target: "Capacidad psicofísica del conductor",
      scope_categories: ["Factores de riesgo endógenos", "Distracciones tecnológicas"],
      action_predicate: "Ralentización de los reflejos y del procesamiento sensorial",
      conditions_exceptions: "Ninguna sustancia tóxica disminuye el tiempo de reacción",
      legal_consequences: "Agravante de responsabilidad por conducir con las facultades mermadas"
    },
    key_vocabulary: [
      { term: "aumenta el tiempo de reacción", pos: "sintagma verbal técnico", translation_ru: "увеличивает время реакции (реагирует медленнее!)", note: "Самая частая ловушка: 'увеличить время' значит 'реагировать ХУЖЕ'" },
      { term: "tardar más en responder", pos: "perífrasis temporal", translation_ru: "дольше реагировать", note: "Практический синоним увеличения времени реакции" },
      { term: "medicamentos sedantes", pos: "sustantivo + adjetivo", translation_ru: "седативные (успокоительные) лекарства", note: "Удлиняют задержку реакции" }
    ]
  },
  {
    id: "T03_S06",
    section_num: 2,
    section_title_es: "2. Distancia de reacción y su proporcionalidad con la velocidad",
    section_title_ru: "2. Дистанция реакции и ее пропорциональность скорости",
    source_text_es: "La distancia de reacción son los metros que recorre el vehículo durante el tiempo de reacción; aumenta si aumenta el tiempo de reacción del conductor o si aumenta la velocidad a la que se circula.",
    translation_ru: "Дистанция реакции — это метры, которые проезжает автомобиль за время реакции; она увеличивается, если возрастает время реакции водителя или если возрастает скорость движения.",
    linguistic_breakdown: {
      syntax_pattern: "Oración definitoria con prótasis condicionales paralelas de proporcionalidad directa ('aumenta si aumenta el tiempo... o si aumenta la velocidad').",
      deontic_modality: "PHYSICAL DYNAMICS / KINEMATIC PRINCIPLE",
      modality_marker: "aumenta si aumenta la velocidad o el tiempo",
      subject_target: "Trayectoria del vehículo antes de accionar el freno",
      scope_categories: ["Metros recorridos sin frenar", "Cinemática del vehículo"],
      action_predicate: "Avance inercial a velocidad constante durante el intervalo de reacción",
      conditions_exceptions: "El estado de los frenos o de la carretera NO influye en la distancia de reacción (solo influyen velocidad y conductor)",
      legal_consequences: "A mayor velocidad, mayor distancia recorrida a ciegas antes de reaccionar"
    },
    key_vocabulary: [
      { term: "distancia de reacción", pos: "locución sustantiva", translation_ru: "дистанция реакции (путь за время реакции)", note: "Метры, пройденные до нажатия на педаль тормоза" },
      { term: "proporcionalidad directa", pos: "sustantivo + adjetivo", translation_ru: "прямая пропорциональность", note: "Выше скорость -> больше метров за 0,75 секунды" }
    ]
  },
  {
    id: "T03_S07",
    section_num: 2,
    section_title_es: "2. Concepto y variables de la distancia de frenado",
    section_title_ru: "2. Понятие и переменные тормозного пути",
    source_text_es: "La distancia de frenado es la que recorre el vehículo desde que el conductor acciona el pedal de freno hasta que el vehículo se detiene totalmente; depende de la velocidad, de la carga, del estado de los neumáticos, frenos y amortiguadores, y de las condiciones del pavimento.",
    translation_ru: "Тормозной путь (дистанция торможения) — это расстояние, которое проходит автомобиль от момента нажатия на педаль тормоза до полной остановки; он зависит от скорости, массы груза, состояния шин, тормозов и амортизаторов, а также от состояния дорожного покрытия.",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta definitoria ('es la que recorre desde que... hasta que...') seguida de coordinación causal de factores técnicos y ambientales.",
      deontic_modality: "PHYSICAL DYNAMICS / MECHANICAL PRINCIPLE",
      modality_marker: "depende de la velocidad, carga, neumáticos y pavimento",
      subject_target: "Vehículo en fase de deceleración activa",
      scope_categories: ["Adherencia neumático-asfalto", "Eficacia del sistema de frenado"],
      action_predicate: "Disipación de la energía cinética del vehículo mediante fricción",
      conditions_exceptions: "El estado del conductor (alcohol, fatiga) NO modifica la distancia de frenado mecánica una vez pisado el freno",
      legal_consequences: "Obligación de mantener el vehículo en perfecto estado mecánico de frenos y ruedas"
    },
    key_vocabulary: [
      { term: "distancia de frenado", pos: "locución sustantiva técnica", translation_ru: "дистанция торможения (тормозной путь)", note: "От нажатия на тормоз до полной остановки" },
      { term: "detiene totalmente", pos: "verbo + adverbio", translation_ru: "полностью останавливается", note: "Конечная точка торможения" },
      { term: "condiciones del pavimento", pos: "sustantivo + prep + sustantivo", translation_ru: "состояние дорожного покрытия (сухое, мокрое, лед)", note: "Ключевой фактор сцепления шин" }
    ]
  },
  {
    id: "T03_S08",
    section_num: 2,
    section_title_es: "2. Relación cuadrática entre velocidad y distancia de frenado",
    section_title_ru: "2. Квадратичная зависимость тормозного пути от скорости",
    source_text_es: "La distancia de frenado no aumenta de forma lineal con la velocidad, sino de forma cuadrática: si se duplica la velocidad, la distancia de frenado se multiplica por cuatro; si se triplica la velocidad, se multiplica por nueve.",
    translation_ru: "Тормозной путь возрастает не линейно со скоростью, а квадратично: при удвоении скорости тормозной путь увеличивается в четыре раза; при утроении скорости — в девять раз.",
    linguistic_breakdown: {
      syntax_pattern: "Oración adversativa exclusiva ('no aumenta de forma lineal... sino cuadrática') con dos prótasis condicionales proporcionales ('si se duplica... por cuatro; si se triplica... por nueve').",
      deontic_modality: "PHYSICAL LAW / CRITICAL SPEED DYNAMICS",
      modality_marker: "no aumenta lineal... sino cuadrática (duplicar = multiplicar por 4)",
      subject_target: "Cinemática de la energía cinética ($E_c = 1/2 m v^2$)",
      scope_categories: ["Física del frenado", "Gravedad de colisiones por exceso de velocidad"],
      action_predicate: "Crecimiento exponencial de la distancia necesaria para detener el vehículo",
      conditions_exceptions: "Ley física inmutable válida en cualquier vehículo y tipo de vía",
      legal_consequences: "Fundamento científico de los límites estrictos de velocidad de la DGT"
    },
    key_vocabulary: [
      { term: "de forma cuadrática", pos: "locución adverbial", translation_ru: "квадратично (в квадрате скорости)", note: "Скорость x2 -> тормозной путь x4!" },
      { term: "duplica la velocidad", pos: "verbo + sustantivo", translation_ru: "удваивает скорость", note: "Классический вопрос тестов DGT" },
      { term: "multiplica por cuatro", pos: "locución verbal multiplicativa", translation_ru: "умножается на 4", note: "Правильный ответ при удвоении скорости" }
    ]
  },
  {
    id: "T03_S09",
    section_num: 2,
    section_title_es: "2. Distancia de frenado en mojado (doble) y con hielo/nieve (hasta 10 veces)",
    section_title_ru: "2. Тормозной путь на мокром асфальте (в 2 раза) и на льду/снегу (до 10 раз)",
    source_text_es: "En pavimento mojado la distancia de frenado puede llegar a ser el doble que en pavimento seco, y en calzadas con hielo o nieve puede llegar a multiplicarse hasta por diez.",
    translation_ru: "На мокром дорожном покрытии тормозной путь может быть в два раза больше, чем на сухом, а на дорогах со льдом или снегом — увеличиваться вплоть до десяти раз.",
    linguistic_breakdown: {
      syntax_pattern: "Coordinación copulativa de dos regímenes ambientales adversos con cuantificadores multiplicativos ('el doble' y 'hasta por diez').",
      deontic_modality: "TECHNICAL RISK FACTOR / DGT MULTIPLIERS",
      modality_marker: "puede llegar a ser el doble... hasta por diez",
      subject_target: "Vehículo en condiciones climatológicas adversas",
      scope_categories: ["Pavimento mojado (x2)", "Hielo y nieve (x10)"],
      action_predicate: "Pérdida drástica del coeficiente de rozamiento entre neumático y suelo",
      conditions_exceptions: "El neumático desgastado empeora aún más estas cifras provocando aquaplaning",
      legal_consequences: "Obligación de adaptar la velocidad y aumentar la distancia de seguridad con lluvia o hielo"
    },
    key_vocabulary: [
      { term: "el doble en mojado", pos: "sintagma multiplicativo", translation_ru: "в два раза больше на мокром асфальте", note: "Главный множитель DGT для дождя: x2" },
      { term: "hasta por diez con hielo", pos: "sintagma multiplicativo extremo", translation_ru: "до 10 раз больше на льду/снегу", note: "Главный множитель DGT для льда: x10" },
      { term: "coeficiente de adherencia", pos: "sustantivo + prep + sustantivo", translation_ru: "коэффициент сцепления шины с дорогой", note: "Падает почти до нуля на гололеде" }
    ]
  },
  {
    id: "T03_S10",
    section_num: 2,
    section_title_es: "2. Distancia de detención: suma de reacción más frenado",
    section_title_ru: "2. Дистанция полной остановки: сумма реакции и торможения",
    source_text_es: "La distancia de detención (o parada técnica) es la distancia total que recorre el vehículo desde que el conductor percibe el peligro hasta que se detiene por completo; equivale a la suma de la distancia de reacción más la distancia de frenado.",
    translation_ru: "Дистанция остановки (или технической остановки) — это общее расстояние, которое проезжает автомобиль от момента обнаружения опасности водителем до полной остановки; она равна сумме дистанции реакции и дистанции торможения.",
    linguistic_breakdown: {
      syntax_pattern: "Oración ecuacional definitoria ('es la distancia total... equivale a la suma de A más B').",
      deontic_modality: "TECHNICAL SYNTHESIS FORMULA",
      modality_marker: "equivale a la suma de reacción más frenado",
      subject_target: "Espacio total necesario para evitar el choque",
      scope_categories: ["Distancia de detención = D. Reacción + D. Frenado"],
      action_predicate: "Cálculo global de la envolvente de seguridad ante una colisión frontal",
      conditions_exceptions: "Cualquier aumento en el tiempo de reacción o en el frenado incrementa la detención total",
      legal_consequences: "Si la distancia de detención supera el espacio libre visible, la colisión es inevitable"
    },
    key_vocabulary: [
      { term: "distancia de detención", pos: "locución sustantiva técnica", translation_ru: "дистанция остановки (остановочный путь)", note: "Полный путь: реакция + торможение" },
      { term: "parada técnica", pos: "sustantivo + adjetivo", translation_ru: "техническая остановка", note: "Синоним дистанции detención" },
      { term: "suma de reacción y frenado", pos: "fórmula nominal", translation_ru: "сумма реакции и торможения", note: "Базовая формула всех задач DGT" }
    ]
  },
  {
    id: "T03_S11",
    section_num: 2,
    section_title_es: "2. Distancia de seguridad frontal: regla de los 2 segundos (3 en adverso)",
    section_title_ru: "2. Безопасная дистанция: правило 2 секунд (3 секунды в плохих условиях)",
    source_text_es: "Todo conductor debe mantener con el vehículo que le precede una distancia de seguridad que le permita detenerse en caso de frenada brusca sin colisionar con él; como regla general debe equivaler a un mínimo de dos segundos, debiendo aumentarse a tres segundos o más en condiciones adversas.",
    translation_ru: "Каждый водитель обязан сохранять до впереди идущего автомобиля безопасную дистанцию, позволяющую остановиться в случае его резкого торможения без столкновения; по общему правилу она должна составлять не менее двух секунд, а в неблагоприятных условиях должна быть увеличена до трех секунд и более.",
    linguistic_breakdown: {
      syntax_pattern: "Oración deóntica principal ('debe mantener...') con subordinada final ('que le permita detenerse...') y prescripción temporal escalonada ('mínimo 2 s... aumentarse a 3 s en adversas').",
      deontic_modality: "OBLIGATION / DGT GOLDEN RULE",
      modality_marker: "debe mantener... mínimo dos segundos... tres en adversas",
      subject_target: "Vehículo que circula detrás de otro en el mismo carril",
      scope_categories: ["Distancia de seguridad frontal", "Regla de los segundos (1001, 1002)"],
      action_predicate: "Mantenimiento de margen de detención libre de impacto por alcance",
      conditions_exceptions: "Ampliar a 3 segundos o más con lluvia, niebla, fatiga o si nos siguen demasiado pegados",
      legal_consequences: "Infracción grave: 200 € y retirada de 4 puntos por no mantener la distancia de seguridad"
    },
    key_vocabulary: [
      { term: "distancia de seguridad", pos: "locución sustantiva", translation_ru: "безопасная дистанция", note: "Позволяет затормозить без удара при экстренной остановке лидера" },
      { term: "mínimo de dos segundos", pos: "sintagma temporal cuantitativo", translation_ru: "минимум 2 секунды", note: "Общее правило для сухой дороги и ясной погоды" },
      { term: "tres segundos en adversas", pos: "sintagma temporal cuantitativo", translation_ru: "три секунды в неблагоприятных условиях", note: "При дожде, темноте или усталости" }
    ]
  },

  // 3. ESTADOS PSICOFÍSICOS: SUEÑO, ALERGIAS, ESTRÉS Y VISIÓN
  {
    id: "T03_S12",
    section_num: 3,
    section_title_es: "3. Somnolencia y peligro de los microsueños",
    section_title_ru: "3. Сонливость и опасность микроснов",
    source_text_es: "La somnolencia está implicada en entre el 20 y el 30 por ciento de los siniestros viales graves; uno de sus mayores riesgos son los microsueños, periodos de 2 a 4 segundos durante los cuales el conductor queda dormido sin ser consciente de ello.",
    translation_ru: "Сонливость является причиной от 20 до 30 процентов тяжелых ДТП; одной из ее главных опасностей являются микросны — периоды от 2 до 4 секунд, в течение которых водитель засыпает, не осознавая этого.",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta con porcentaje epidíctico ('está implicada en 20-30%') y aposición explicativa con delimitación temporal ('microsueños: periodos de 2 a 4 segundos').",
      deontic_modality: "HIGH RISK PHENOMENON",
      modality_marker: "está implicada en 20-30% / microsueños de 2 a 4 segundos",
      subject_target: "Conductores somnolientos o privados de sueño",
      scope_categories: ["Microsueños", "Salidas de vía y colisiones frontales sin huella de frenada"],
      action_predicate: "Pérdida absoluta momentánea de la consciencia al volante",
      conditions_exceptions: "A 100 km/h, en un microsueño de 3 segundos se recorren más de 80 metros a ciegas",
      legal_consequences: "La única solución eficaz contra el sueño es detenerse a dormir 20-30 minutos en un lugar seguro"
    },
    key_vocabulary: [
      { term: "microsueños", pos: "sustantivo compuesto", translation_ru: "микросны", note: "Период отключения сознания на 2-4 секунды" },
      { term: "sin ser consciente de ello", pos: "locución adverbial negativa", translation_ru: "не осознавая этого", note: "Водитель думает, что бодрствует" },
      { term: "somnolencia", pos: "sustantivo", translation_ru: "сонливость", note: "Причина 20-30% тяжелых аварий" }
    ]
  },
  {
    id: "T03_S13",
    section_num: 3,
    section_title_es: "3. Horas críticas de somnolencia: madrugada y sobremesa",
    section_title_ru: "3. Критические часы сонливости: предрассветные часы и послеобеденное время",
    source_text_es: "Las horas de mayor riesgo de accidentes causados por la somnolencia corresponden a los momentos en que el ritmo biológico induce el sueño: la madrugada (especialmente entre las 3 y las 5 de la mañana) y las primeras horas de la tarde (entre las 14 y las 16 horas).",
    translation_ru: "Часы наибольшего риска аварий из-за сонливости соответствуют моментам, когда биологический ритм вызывает сон: предрассветные часы (особенно между 3 и 5 часами утра) и ранние дневные часы после обеда (между 14 и 16 часами).",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva temporal con coordinación distributiva de franjas horarias circadiana ('entre las 3 y las 5 h' y 'entre las 14 y las 16 h').",
      deontic_modality: "CHRONOBIOLOGICAL RISK ASSESSMENT",
      modality_marker: "horas de mayor riesgo corresponden a las 3-5 h y 14-16 h",
      subject_target: "Planificación de viajes de larga distancia",
      scope_categories: ["Ritmo circadiano humano", "Prevención de la fatiga al volante"],
      action_predicate: "Coincidencia de la bajada de alerta biológica con la conducción",
      conditions_exceptions: "Comidas copiosas aumentan drásticamente el riesgo en la franja de 14 a 16 h",
      legal_consequences: "Recomendación DGT de evitar conducir en esas franjas y descansar cada 2 horas o 200 km"
    },
    key_vocabulary: [
      { term: "ritmo biológico", pos: "sustantivo + adjetivo", translation_ru: "биологический (циркадный) ритм", note: "Внутренние часы организма" },
      { term: "de 3 a 5 de la mañana", pos: "sintagma temporal", translation_ru: "с 3 до 5 часов ночи", note: "Главный пик сонливости ночью" },
      { term: "de 14 a 16 horas", pos: "sintagma temporal", translation_ru: "с 14 до 16 часов дня", note: "Послеобеденный пик сонливости" }
    ]
  },
  {
    id: "T03_S14",
    section_num: 3,
    section_title_es: "3. Alergias respiratorias y riesgo de antihistamínicos sedantes",
    section_title_ru: "3. Респираторная аллергия и опасность седативных антигистаминов",
    source_text_es: "Las crisis de alergia provocan estornudos continuos que distraen la vista de la vía, y los antihistamínicos tradicionales de primera generación producen una fuerte somnolencia, por lo que deben utilizarse preferentemente antihistamínicos modernos de tercera generación sin efectos sedantes.",
    translation_ru: "Приступы аллергии вызывают непрерывное чихание, отвлекающее взгляд от дороги, а традиционные антигистаминные препараты первого поколения вызывают сильную сонливость, поэтому предпочтительно использовать современные препараты третьего поколения без седативного эффекта.",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta coordinada ilativa ('por lo que deben utilizarse preferentemente...') con contraposición farmacológica entre 1ª y 3ª generación.",
      deontic_modality: "PHARMACOLOGICAL SAFETY RECOMMENDATION",
      modality_marker: "deben utilizarse preferentemente antihistamínicos de tercera generación",
      subject_target: "Conductores alérgicos",
      scope_categories: ["Alergia al polen", "Psicofármacos y conducción"],
      action_predicate: "Elección de fármacos que no interfieran con la vigilancia",
      conditions_exceptions: "Los antihistamínicos antiguos potencian exponencialmente su efecto sedante al combinarse con alcohol",
      legal_consequences: "Conducir bajo efectos sedantes que mermen las facultades es sancionable"
    },
    key_vocabulary: [
      { term: "crisis de alergia", pos: "sustantivo + prep + sustantivo", translation_ru: "приступ аллергии (чихание)", note: "Серия чиханий на 100 км/ч = десятки метров с закрытыми глазами" },
      { term: "antihistamínicos de primera generación", pos: "sustantivo + locución ordinal", translation_ru: "антигистаминные 1-го поколения", note: "Вызывают сильную сонливость!" },
      { term: "tercera generación sin efectos sedantes", pos: "sintagma técnico", translation_ru: "препараты 3-го поколения без сонливости", note: "Безопасны для вождения" }
    ]
  },
  {
    id: "T03_S15",
    section_num: 3,
    section_title_es: "3. Pautas de seguridad para conductores alérgicos",
    section_title_ru: "3. Правила безопасности для водителей с аллергией",
    source_text_es: "Los conductores con alergia deben viajar con las ventanillas cerradas, utilizar filtros antipolen limpios, llevar gafas de sol, evitar conducir al amanecer o atardecer por zonas húmedas y nunca automedicarse.",
    translation_ru: "Водители с аллергией должны ехать с закрытыми окнами, использовать чистые салонные противопыльцевые фильтры, надевать солнцезащитные очки, избегать поездок на рассвете и закате вблизи влажных зон и никогда не заниматься самолечением.",
    linguistic_breakdown: {
      syntax_pattern: "Oración directiva preceptiva ('deben viajar... utilizar... llevar... evitar... y nunca automedicarse') con prohibición final tajante.",
      deontic_modality: "PREVENTIVE HEALTH DIRECTIVE",
      modality_marker: "deben viajar con ventanillas cerradas... y nunca automedicarse",
      subject_target: "Conductores con alergias estacionales o crónicas",
      scope_categories: ["Habitáculo del vehículo", "Concentración de polen ambiental"],
      action_predicate: "Aislamiento del habitáculo frente a alérgenos exteriores",
      conditions_exceptions: "El aire acondicionado debe usarse suavemente para no remover partículas",
      legal_consequences: "Prevención de distracciones críticas por ataques de estornudos"
    },
    key_vocabulary: [
      { term: "ventanillas cerradas", pos: "sustantivo + participio", translation_ru: "закрытые окна", note: "Предотвращает попадание пыльцы в салон" },
      { term: "filtro antipolen", pos: "sustantivo compuesto", translation_ru: "салонный противопыльцевой фильтр", note: "Требует регулярной замены" },
      { term: "nunca automedicarse", pos: "adverbio + verbo pronominal", translation_ru: "никогда не заниматься самолечением", note: "Золотое правило безопасности DGT" }
    ]
  },
  {
    id: "T03_S16",
    section_num: 3,
    section_title_es: "3. Influencia del estrés y la depresión en la conducción",
    section_title_ru: "3. Влияние стресса и депрессии на вождение",
    source_text_es: "El estrés y la depresión aumentan la agresividad o la lentitud en la toma de decisiones, incrementan las distracciones, hacen asumir mayores riesgos y a menudo conllevan el consumo de ansiolíticos o antidepresivos que merman la capacidad de conducir.",
    translation_ru: "Стресс и депрессия повышают агрессивность или замедляют принятие решений, усиливают отвлекаемость, заставляют идти на больший риск и часто сопровождаются приемом анксиолитиков или антидепрессантов, ухудшающих способность к вождению.",
    linguistic_breakdown: {
      syntax_pattern: "Enumeración predicativa de efectos cognitivos y conductuales ('aumentan agresividad... incrementan distracciones... hacen asumir riesgos... conllevan consumo de psicofármacos').",
      deontic_modality: "PSYCHOLOGICAL RISK ASSESSMENT",
      modality_marker: "merman la capacidad de conducir",
      subject_target: "Estado emocional del conductor",
      scope_categories: ["Salud mental y tráfico", "Interacción con medicamentos"],
      action_predicate: "Deterioro del juicio prudente y pérdida de concentración",
      conditions_exceptions: "La persona con depresión a menudo no percibe adecuadamente las señales de tráfico",
      legal_consequences: "Incompatibilidad psicofísica temporal para la conducción si los fármacos generan somnolencia severa"
    },
    key_vocabulary: [
      { term: "agresividad y lentitud", pos: "coordinación nominal", translation_ru: "агрессивность и замедленность решений", note: "Два крайних проявления стресса/депрессии" },
      { term: "asumir mayores riesgos", pos: "verbo + sintagma nominal", translation_ru: "идти на повышенный риск", note: "Признак опасного психологического состояния" },
      { term: "merman la capacidad", pos: "verbo + sustantivo", translation_ru: "ухудшают / снижают способность к вождению", note: "Ключевая юридическая формулировка" }
    ]
  },
  {
    id: "T03_S17",
    section_num: 3,
    section_title_es: "3. Protocolo de seguridad ante el deslumbramiento nocturno",
    section_title_ru: "3. Протокол безопасности при ослеплении светом фар ночью",
    source_text_es: "En caso de sufrir deslumbramiento por las luces de otro vehículo, el conductor debe desviar la vista hacia la línea blanca del borde derecho de la calzada, reducir la velocidad de forma progresiva y, si fuera necesario, detenerse sin salir de su carril.",
    translation_ru: "В случае ослепления светом фар другого автомобиля водитель должен отвести взгляд в сторону белой линии правого края проезжей части, плавно снизить скорость и при необходимости остановиться, не выезжая из своей полосы.",
    linguistic_breakdown: {
      syntax_pattern: "Oración condicional de emergencia ('En caso de sufrir deslumbramiento...') con prescripción conductual tripartita ordenada ('desviar la vista... reducir velocidad... detenerse sin salir de su carril').",
      deontic_modality: "EMERGENCY SAFETY PROTOCOL",
      modality_marker: "debe desviar la vista... reducir... detenerse sin salir de su carril",
      subject_target: "Conductor deslumbrado",
      scope_categories: ["Deslumbramiento por haz de carretera o mal reglaje", "Visión nocturna"],
      action_predicate: "Evitación del impacto frontal con el foco de luz y guiado por la referencia derecha",
      conditions_exceptions: "NUNCA invadir el arcén bruscamente a ciegas ni mirar directamente a los faros",
      legal_consequences: "Cumplimiento del protocolo para evitar salidas de vía o choques frontales"
    },
    key_vocabulary: [
      { term: "deslumbramiento", pos: "sustantivo", translation_ru: "ослепление (фарами)", note: "Временная потеря зрения из-за яркого света" },
      { term: "borde derecho de la calzada", pos: "locución sustantiva locativa", translation_ru: "правый край проезжей части (белая полоса)", note: "Точка фиксации взгляда при ослеплении" },
      { term: "detenerse sin salir de su carril", pos: "locución verbal de seguridad", translation_ru: "остановиться, не покидая свою полосу", note: "Частая ловушка: нельзя съезжать на обочину вслепую" }
    ]
  },

  // 4. ALCOHOLEMIA: TASAS, FISIOLOGÍA Y DGT TASA CERO
  {
    id: "T03_S18",
    section_num: 4,
    section_title_es: "4. Tasa general de alcohol: 0,25 mg/l en aire y 0,50 g/l en sangre",
    section_title_ru: "4. Общая норма алкоголя: 0,25 мг/л в воздухе и 0,50 г/л в крови",
    source_text_es: "Para los conductores de cualquier vehículo con carácter general y ciclistas, la tasa máxima de alcohol permitida es de 0,25 miligramos por litro de aire espirado o 0,50 gramos por litro de sangre.",
    translation_ru: "Для водителей любых транспортных средств общего характера и велосипедистов предельно допустимая концентрация алкоголя составляет 0,25 миллиграмма на литр выдыхаемого воздуха или 0,50 грамма на литр крови.",
    linguistic_breakdown: {
      syntax_pattern: "Oración copulativa atributiva de límite numérico tasado con expresión dual de magnitudes métricas ('0,25 mg/l en aire o 0,50 g/l en sangre').",
      deontic_modality: "LEGAL NUMERICAL CEILING / GENERAL STANDARD",
      modality_marker: "la tasa máxima permitida es de 0,25 mg/l o 0,50 g/l",
      subject_target: "Conductores generales de turismos, motos y bicicletas (no noveles ni profesionales)",
      scope_categories: ["Tasa ordinaria DGT", "Equivalencia aire / sangre (factor 2: 0,25 mg/l aire = 0,50 g/l sangre)"],
      action_predicate: "Límite legal a partir del cual se incurre en infracción administrativa",
      conditions_exceptions: "Los ciclistas están sometidos a esta misma tasa general",
      legal_consequences: "De 0,26 a 0,50 mg/l: multa de 500 € y 4 puntos; > 0,50 mg/l: 1.000 € y 6 puntos; > 0,60 mg/l: delito penal"
    },
    key_vocabulary: [
      { term: "tasa general de alcohol", pos: "locución sustantiva legal", translation_ru: "общая норма алкоголя", note: "0,25 мг/л в воздухе / 0,50 г/л в крови" },
      { term: "miligramos por litro de aire espirado", pos: "unidad de medida", translation_ru: "мг/л в выдыхаемом воздухе", note: "Единица измерения алкотестера DGT" },
      { term: "gramos por litro de sangre", pos: "unidad de medida", translation_ru: "г/л в крови", note: "Единица анализа крови (ровно в 2 раза больше значения в воздухе)" }
    ]
  },
  {
    id: "T03_S19",
    section_num: 4,
    section_title_es: "4. Tasa de alcohol para noveles y profesionales: 0,15 mg/l en aire y 0,30 g/l en sangre",
    section_title_ru: "4. Норма алкоголя для новичков и профессионалов: 0,15 мг/л в воздухе и 0,30 г/л в крови",
    source_text_es: "Para los conductores noveles durante los dos primeros años tras la obtención del permiso, y para los conductores profesionales, la tasa máxima permitida es de 0,15 miligramos por litro de aire espirado o 0,30 gramos por litro de sangre.",
    translation_ru: "Для водителей-новичков в течение первых двух лет после получения прав и для профессиональных водителей предельно допустимая концентрация составляет 0,15 миллиграмма на литр выдыхаемого воздуха или 0,30 грамма на литр крови.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva con especificación restrictiva subjetiva y temporal ('durante los dos primeros años... es de 0,15 mg/l o 0,30 g/l').",
      deontic_modality: "REINFORCED RESTRICTIVE STANDARD / DGT GOLDEN RULE",
      modality_marker: "es de 0,15 mg/l en aire o 0,30 g/l en sangre",
      subject_target: "Conductores con antigüedad del permiso < 2 años y conductores profesionales (transporte de viajeros, mercancías, escolares, urgencias)",
      scope_categories: ["Noveles (2 años de tasa reducida)", "Profesionales"],
      action_predicate: "Exigencia de máxima sobriedad por inexperiencia o riesgo colectivo",
      conditions_exceptions: "Si se tiene carnet de moto previo y se saca el de coche, la antigüedad computa desde el primer permiso",
      legal_consequences: "Superar 0,15 mg/l supone multa de 500 € a 1.000 € y retirada de 4 a 6 puntos"
    },
    key_vocabulary: [
      { term: "conductores noveles", pos: "sustantivo + adjetivo", translation_ru: "водители-новички (первые 2 года по алкоголю)", note: "Внимание: табличка L = 1 год, но норма алкоголя 0.15 = 2 ГОДА!" },
      { term: "0,15 miligramos por litro", pos: "unidad cuantitativa", translation_ru: "0,15 мг/л в воздухе (0,30 г/л в крови)", note: "Предел для новичков и профессионалов" },
      { term: "conductores profesionales", pos: "sustantivo + adjetivo", translation_ru: "профессиональные водители (такси, автобусы, фуры)", note: "Подчиняются пониженной норме 0.15" }
    ]
  },
  {
    id: "T03_S20",
    section_num: 4,
    section_title_es: "4. Tasa Cero (0,0) absoluta de alcohol para conductores menores de edad",
    section_title_ru: "4. Абсолютная «Нулевая норма» (0,0) алкоголя для несовершеннолетних водителей",
    source_text_es: "En ningún caso el conductor menor de edad de cualquier vehículo (ciclomotores, bicicletas, vehículos de movilidad personal o cuadriciclos) podrá circular con una tasa de alcohol en sangre superior a 0 gramos por litro o de alcohol en aire superior a 0 miligramos por litro.",
    translation_ru: "Ни в коем случае несовершеннолетний водитель любого транспортного средства (мопедов, велосипедов, средств персональной мобильности или квадрициклов) не может управлять ТС с концентрацией алкоголя в крови более 0 граммов на литр или в воздухе более 0 миллиграммов на литр.",
    linguistic_breakdown: {
      syntax_pattern: "Oración de negación categórica absoluta ('En ningún caso... podrá circular...') con sujeto universal de minoría de edad y umbral cero ('superior a 0 g/l o 0 mg/l').",
      deontic_modality: "ABSOLUTE PROHIBITION / TASA CERO DGT",
      modality_marker: "En ningún caso... superior a 0 g/l o 0 mg/l (Tasa Cero)",
      subject_target: "Todos los conductores menores de 18 años (VMP, patinetes, bicis, ciclomotores AM, B1)",
      scope_categories: ["Tasa Cero DGT (Ley de Tráfico 2022)", "Minoría de edad"],
      action_predicate: "Prohibición total de cualquier presencia medible de alcohol al conducir",
      conditions_exceptions: "Cero tolerancia: si da 0,05 mg/l ya es positivo sancionable",
      legal_consequences: "Multa de 500 € a 1.000 € e inmovilización del vehículo; responsabilidad solidaria de los padres"
    },
    key_vocabulary: [
      { term: "tasa cero (0,0)", pos: "locución sustantiva regulatoria", translation_ru: "нулевая норма (0,0)", note: "В Испании для ВСЕХ несовершеннолетних действует строго 0,0!" },
      { term: "conductor menor de edad", pos: "sustantivo + adjetivo", translation_ru: "несовершеннолетний водитель (до 18 лет)", note: "На мопеде, самокате (VMP) или велосипеде" },
      { term: "en ningún caso", pos: "locución prohibitiva absoluta", translation_ru: "ни в коем случае", note: "Без каких-либо допусков" }
    ]
  },
  {
    id: "T03_S21",
    section_num: 4,
    section_title_es: "4. Curva de alcoholemia: pico máximo entre 30 y 90 minutos",
    section_title_ru: "4. Кривая концентрации алкоголя: пик между 30 и 90 минутами",
    source_text_es: "La tasa de alcohol en sangre no alcanza su valor máximo de forma inmediata tras beber, sino que sigue una curva ascendente hasta alcanzar su pico máximo entre 30 y 90 minutos después de la última ingesta.",
    translation_ru: "Концентрация алкоголя в крови не достигает максимального значения сразу после употребления, а следует восходящей кривой вплоть до достижения пика через 30–90 минут после последней порции.",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta adversativa ('no alcanza... sino que sigue una curva... hasta alcanzar su pico entre 30 y 90 minutos').",
      deontic_modality: "PHARMACOKINETIC PRINCIPLE / DGT TRAP",
      modality_marker: "alcanza su pico máximo entre 30 y 90 minutos",
      subject_target: "Metabolismo y absorción gástrica del alcohol",
      scope_categories: ["Curva de Widmark", "Falsa sensación de sobriedad al salir del bar"],
      action_predicate: "Absorción progresiva del alcohol en el torrente sanguíneo",
      conditions_exceptions: "El conductor que sale de una fiesta puede dar negativo al subir al coche y dar positivo 45 minutos después en el trayecto",
      legal_consequences: "Inadmisibilidad del argumento de 'acabo de beberlo hace 5 minutos'"
    },
    key_vocabulary: [
      { term: "pico máximo", pos: "sustantivo + adjetivo", translation_ru: "максимальный пик концентрации", note: "Наступает через 30-90 минут после выпитого" },
      { term: "curva de alcoholemia", pos: "sustantivo + prep + sustantivo", translation_ru: "кривая выведения алкоголя (кривая Видмарка)", note: "Подъем 30-90 мин, затем медленный спад" },
      { term: "última ingesta", pos: "adjetivo + sustantivo", translation_ru: "последнее употребление спиртного", note: "Точка отсчета времени абсорбции" }
    ]
  },
  {
    id: "T03_S22",
    section_num: 4,
    section_title_es: "4. Factores que aceleran la absorción del alcohol",
    section_title_ru: "4. Факторы, ускоряющие всасывание алкоголя",
    source_text_es: "El alcohol se absorbe mucho más rápidamente si se toma en ayunas (con el estómago vacío), si la bebida es destilada (licores), si se mezcla con bebidas gaseosas calientes o con gas, y en personas de menor peso o mujeres debido a su composición corporal.",
    translation_ru: "Алкоголь всасывается гораздо быстрее, если выпит натощак (на голодный желудок), если напиток крепкий дистиллированный (крепкий алкоголь), если он смешан с газированными или теплыми напитками, а также у людей меньшей массы тела и у женщин ввиду особенностей состава организма.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva con comparativo de intensidad ('se absorbe mucho más rápidamente si...') y cuádruple prótasis condicional coordinada.",
      deontic_modality: "PHYSIOLOGICAL VARIABILITY",
      modality_marker: "se absorbe mucho más rápidamente si en ayunas / destiladas",
      subject_target: "Factores moduladores de la alcoholemia",
      scope_categories: ["Bebidas fermentadas (cerveza/vino) vs destiladas (whisky/ron)", "Alimentación previa"],
      action_predicate: "Aceleración del paso del alcohol al intestino delgado y a la sangre",
      conditions_exceptions: "Comer antes retrasa la absorción pero NO disminuye la cantidad total de alcohol absorbido",
      legal_consequences: "Los 'trucos caseros' (café, chicles, aceite) son totalmente inútiles para burlar el alcoholímetro"
    },
    key_vocabulary: [
      { term: "en ayunas", pos: "locución adverbial", translation_ru: "натощак (на пустой желудок)", note: "Максимально ускоряет всасывание алкоголя" },
      { term: "bebidas destiladas", pos: "sustantivo + adjetivo", translation_ru: "крепкие дистиллированные напитки (водка, ром)", note: "Всасываются быстрее пива и вина" },
      { term: "bebidas con gas", pos: "sustantivo + prep + sustantivo", translation_ru: "газированные напитки (кола, содовая)", note: "Углекислый газ резко ускоряет всасывание" }
    ]
  },

  // 5. PRUEBAS DE DETECCIÓN Y RÉGIMEN SANCIONADOR
  {
    id: "T03_S23",
    section_num: 5,
    section_title_es: "5. Sujetos obligados a someterse a pruebas de alcoholemia",
    section_title_ru: "5. Лица, обязанные проходить проверку на алкоголь",
    source_text_es: "Todos los conductores de vehículos y bicicletas están obligados a someterse a las pruebas de detección de alcohol; los demás usuarios de la vía (incluidos los peatones) están obligados únicamente cuando se hallen implicados en un accidente de tráfico o hayan cometido una infracción.",
    translation_ru: "Все водители транспортных средств и велосипедов обязаны проходить проверку на алкоголь; остальные участники дорожного движения (включая пешеходов) обязаны делать это только в том случае, если они стали участниками ДТП или совершили нарушение.",
    linguistic_breakdown: {
      syntax_pattern: "Coordinación adversativa bimembre: obligación universal para conductores ('todos los conductores están obligados...') frente a obligación condicionada para peatones ('los demás usuarios únicamente cuando implicados...').",
      deontic_modality: "LEGAL OBLIGATION / SUBJECT SCOPE",
      modality_marker: "conductores obligados siempre / peatones únicamente en accidente o infracción",
      subject_target: "Conductores y peatones",
      scope_categories: ["Controles preventivos DGT", "Accidentes de tráfico e infracciones"],
      action_predicate: "Sometimiento preceptivo al control de aire espirado",
      conditions_exceptions: "A un peatón que camina correctamente por la acera NO se le puede someter a un control preventivo rutinario",
      legal_consequences: "La negativa acarrea consecuencias penales o administrativas graves"
    },
    key_vocabulary: [
      { term: "sujetos obligados", pos: "sustantivo + participio", translation_ru: "обязанные лица", note: "Водители — всегда; пешеходы — только при ДТП или нарушении" },
      { term: "peatones implicados en accidente", pos: "sustantivo + participio", translation_ru: "пешеходы, причастные к ДТП", note: "Обязаны дышать в алкотестер" },
      { term: "controles preventivos", pos: "sustantivo + adjetivo", translation_ru: "профилактические проверки на дорогах", note: "Законны для всех водителей в любое время" }
    ]
  },
  {
    id: "T03_S24",
    section_num: 5,
    section_title_es: "5. Procedimiento: segunda prueba con intervalo mínimo de 10 minutos",
    section_title_ru: "5. Процедура: повторная проверка с интервалом не менее 10 минут",
    source_text_es: "Si la primera prueba de alcoholemia resulta positiva o el conductor presenta síntomas evidentes, los agentes practicarán una segunda prueba con un etilómetro de precisión, mediando entre ambas pruebas un tiempo mínimo de 10 minutos.",
    translation_ru: "Если первая проверка на алкоголь оказалась положительной или водитель имеет явные симптомы опьянения, сотрудники полиции проводят вторую пробу на точном доказательном алкотестере с интервалом между пробами не менее 10 минут.",
    linguistic_breakdown: {
      syntax_pattern: "Oración condicional procesal ('Si la primera prueba resulta positiva... los agentes practicarán una segunda...') con delimitación temporal obligatoria ('mediando un tiempo mínimo de 10 minutos').",
      deontic_modality: "MANDATORY PROCEDURAL PROTOCOL",
      modality_marker: "practicarán una segunda prueba mediando mínimo 10 minutos",
      subject_target: "Agentes de la autoridad de tráfico y conductor requerido",
      scope_categories: ["Etilómetro evidencial homologado", "Garantías procesales del administrado"],
      action_predicate: "Verificación de la curva de alcohol con intervalo de garantía",
      conditions_exceptions: "El conductor tiene derecho a controlar que transcurran efectivamente los 10 minutos",
      legal_consequences: "El incumplimiento del plazo de 10 minutos puede invalidar la prueba por defecto de forma"
    },
    key_vocabulary: [
      { term: "intervalo mínimo de diez minutos", pos: "sintagma temporal obligatorio", translation_ru: "минимальный интервал 10 минут", note: "Ключевое процедурное число DGT для второй пробы" },
      { term: "etilómetro de precisión", pos: "sustantivo + prep + sustantivo", translation_ru: "высокоточный доказательный алкотестер", note: "Стационарный прибор в патрульной машине с чеком" },
      { term: "síntomas evidentes", pos: "sustantivo + adjetivo", translation_ru: "явные признаки опьянения (запах, речь, походка)", note: "Основание для второй пробы даже при первом нуле" }
    ]
  },
  {
    id: "T03_S25",
    section_num: 5,
    section_title_es: "5. Derecho a prueba de contraste (análisis de sangre) y pago de costas",
    section_title_ru: "5. Право на повторный анализ крови и оплата расходов",
    source_text_es: "El interesado tiene derecho a solicitar una prueba de contraste mediante análisis de sangre u orina; si el resultado del análisis es positivo, el importe de los gastos correrá a cargo del interesado, mientras que si es negativo correrá a cargo de la Administración.",
    translation_ru: "Заинтересованное лицо имеет право запросить контрольную экспертизу путем анализа крови или мочи; если результат анализа положителен, расходы оплачивает водитель, а если отрицателен — расходы несет администрация.",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta con atribución de derecho subjetivo y dos períodos condicionales antitéticos ('si el resultado es positivo... a cargo del interesado; si es negativo... a cargo de la Administración').",
      deontic_modality: "LEGAL RIGHT AND FINANCIAL CONTINGENCY",
      modality_marker: "tiene derecho a solicitar... correrá a cargo del interesado si positivo",
      subject_target: "Conductor que disiente del resultado del etilómetro",
      scope_categories: ["Prueba de contraste clínico", "Garantía de defensa jurídica"],
      action_predicate: "Extracción hospitalaria reglamentaria de muestras biológicas",
      conditions_exceptions: "Solo se realiza tras haber completado las pruebas en etilómetro",
      legal_consequences: "Si confirma el positivo, el conductor abona la factura médica del hospital además de la multa"
    },
    key_vocabulary: [
      { term: "prueba de contraste", pos: "sustantivo + prep + sustantivo", translation_ru: "контрольный анализ (экспертиза)", note: "Анализ крови в медицинском учреждении" },
      { term: "correrá a cargo del interesado", pos: "locución verbal de pago", translation_ru: "оплачивается водителем (при подтверждении опьянения)", note: "Частый вопрос билетов DGT" },
      { term: "a cargo de la Administración", pos: "locución preposicional", translation_ru: "за счет государства / полиции (если трезв)", note: "Возмещение расходов при ошибке прибора" }
    ]
  },
  {
    id: "T03_S26",
    section_num: 5,
    section_title_es: "5. Negativa a someterse a la prueba: delito penal e inmovilización",
    section_title_ru: "5. Отказ от прохождения освидетельствования: уголовное преступление и задержание ТС",
    source_text_es: "La negativa a someterse a las pruebas legalmente establecidas para la comprobación de las tasas de alcoholemia o drogas constituye un delito tipificado en el Código Penal, e implicará la inmediata inmovilización del vehículo por los agentes.",
    translation_ru: "Отказ от прохождения установленных законом проверок на алкоголь или наркотики является преступлением, предусмотренным Уголовным кодексом, и влечет за собой немедленное задержание (блокировку) автомобиля сотрудниками полиции.",
    linguistic_breakdown: {
      syntax_pattern: "Oración copulativa de tipificación penal ('constituye un delito...') con consecuencia administrativa forzosa coordinada ('implicará la inmediata inmovilización').",
      deontic_modality: "CRIMINAL SANCTION / COERCIVE MEASURE",
      modality_marker: "constituye un delito penal e implicará la inmovilización",
      subject_target: "Cualquier conductor que rehúse soplar o realizar el test de drogas",
      scope_categories: ["Artículo 383 del Código Penal", "Inmovilización cautelar del vehículo"],
      action_predicate: "Calificación jurídica del desacato a la orden de control",
      conditions_exceptions: "Negarse es mucho más grave que dar positivo administrativo",
      legal_consequences: "Pena de prisión de 6 meses a 1 año y privación del derecho a conducir de 1 a 4 años"
    },
    key_vocabulary: [
      { term: "negativa a someterse", pos: "sustantivo + prep + verbo", translation_ru: "отказ от прохождения освидетельствования", note: "В Испании это УГОЛОВНОЕ преступление (delito penal)!" },
      { term: "inmovilización del vehículo", pos: "sustantivo + prep + sustantivo", translation_ru: "задержание / блокировка автомобиля (эвакуация на штрафстоянку)", note: "Производится немедленно" },
      { term: "delito penal", pos: "sustantivo + adjetivo", translation_ru: "уголовное преступление", note: "Не просто административный штраф" }
    ]
  },
  {
    id: "T03_S27",
    section_num: 5,
    section_title_es: "5. Tolerancia cero a drogas ilícitas y test salival indiciario",
    section_title_ru: "5. Нулевая толерантность к наркотикам и предварительный тест слюны",
    source_text_es: "Está terminantemente prohibido conducir con presencia de drogas tóxicas, estupefacientes o psicotrópicos en el organismo (tolerancia cero), detectándose mediante una prueba indiciaria de saliva y posterior análisis toxicológico en laboratorio.",
    translation_ru: "Категорически запрещено управлять автомобилем при наличии в организме токсических наркотических, одурманивающих или психотропных веществ (нулевая толерантность); наличие выявляется предварительным тестом слюны с последующим токсикологическим анализом в лаборатории.",
    linguistic_breakdown: {
      syntax_pattern: "Oración pasiva de prohibición rotunda ('Está terminantemente prohibido conducir con presencia de drogas...') con precisión del método técnico instrumental ('prueba indiciaria de saliva').",
      deontic_modality: "ABSOLUTE PROHIBITION / ZERO TOLERANCE",
      modality_marker: "terminantemente prohibido... tolerancia cero",
      subject_target: "Todos los conductores en las vías públicas",
      scope_categories: ["Cannabis, cocaína, anfetaminas, opiáceos", "Test de fluido oral (saliva)"],
      action_predicate: "Prohibición de circular con cualquier traza activa de sustancias ilegales",
      conditions_exceptions: "Solo se exceptúan sustancias ingeridas bajo estricta prescripción médica justificada",
      legal_consequences: "Sanción administrativa de 1.000 € y 6 puntos; o pena penal si hay conducción bajo influencia evidente"
    },
    key_vocabulary: [
      { term: "presencia de drogas", pos: "sustantivo + prep + sustantivo", translation_ru: "наличие следов наркотиков в организме", note: "Достаточно самого факта присутствия, даже без признаков опьянения" },
      { term: "prueba indiciaria de saliva", pos: "locución técnica", translation_ru: "предварительный тест слюны", note: "Берется одноразовым аппликатором на дороге" },
      { term: "tolerancia cero", pos: "sustantivo + adjetivo", translation_ru: "нулевая толерантность (никаких допустимых долей)", note: "В отличие от алкоголя, для наркотиков минимальной нормы нет" }
    ]
  },

  // 6. SEGURIDAD ACTIVA: RUEDAS, FRENOS, ABS Y DIRECCIÓN
  {
    id: "T03_S28",
    section_num: 6,
    section_title_es: "6. Distinción conceptual: Seguridad Activa vs Seguridad Pasiva",
    section_title_ru: "6. Концептуальное различие: Активная и Пассивная безопасность",
    source_text_es: "Los elementos de seguridad activa (o primaria) tienen por finalidad evitar que se produzca un accidente (frenos, neumáticos, alumbrado, dirección), mientras que los de seguridad pasiva (o secundaria) actúan para minimizar las lesiones una vez producido el choque (cinturón, airbag, casco, reposacabezas, carrocería).",
    translation_ru: "Элементы активной (или первичной) безопасности предназначены для предотвращения аварии (тормоза, шины, освещение, рулевое управление), тогда как элементы пассивной (или вторичной) безопасности действуют для минимизации травм уже после того, как удар произошел (ремень, подушка безопасности, шлем, подголовник, кузов).",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta coordinada adversativa antitética con desglose de tipologías ('tienen por finalidad evitar... mientras que... actúan para minimizar una vez producido').",
      deontic_modality: "SYSTEMIC TAXONOMY / DGT FOUNDATIONAL CONCEPT",
      modality_marker: "activa = evitar accidente / pasiva = minimizar lesiones",
      subject_target: "Tecnología de seguridad del vehículo",
      scope_categories: ["Seguridad primaria (activa)", "Seguridad secundaria (pasiva)"],
      action_predicate: "Diferenciación cronológica: antes del impacto (activa) vs durante y después del impacto (pasiva)",
      conditions_exceptions: "Los neumáticos influyen en la activa (frenado) y su reventón puede generar el choque",
      legal_consequences: "Obligación de mantener en perfecto estado ambos subsistemas en la ITV"
    },
    key_vocabulary: [
      { term: "seguridad activa", pos: "sustantivo + adjetivo", translation_ru: "активная безопасность", note: "Цель: ПРЕДОТВРАТИТЬ аварию (тормоза, шины, свет)" },
      { term: "seguridad pasiva", pos: "sustantivo + adjetivo", translation_ru: "пассивная безопасность", note: "Цель: СМЯГЧИТЬ последствия удара (ремень, подушка, шлем)" },
      { term: "minimizar las lesiones", pos: "verbo + sintagma nominal", translation_ru: "минимизировать травмы", note: "Задача систем пассивной защиты" }
    ]
  },
  {
    id: "T03_S29",
    section_num: 6,
    section_title_es: "6. Mantenimiento y comprobación de presión de neumáticos en frío",
    section_title_ru: "6. Обслуживание и проверка давления шин на холодную",
    source_text_es: "Los neumáticos son la principal causa de accidentes por fallo mecánico; su presión de inflado debe comprobarse una o dos veces al mes, siempre con el neumático en frío (sin haber rodado más de 2-3 km), siguiendo escrupulosamente las indicaciones del fabricante del vehículo.",
    translation_ru: "Шины являются главной причиной аварий из-за механических неисправностей; давление в них необходимо проверять 1–2 раза в месяц, обязательно на холодную (проехав не более 2–3 км), строго следуя указаниям производителя автомобиля.",
    linguistic_breakdown: {
      syntax_pattern: "Oración deóntica de mantenimiento preventivo ('debe comprobarse una o dos veces al mes, siempre en frío...').",
      deontic_modality: "MANDATORY MAINTENANCE DIRECTIVE",
      modality_marker: "debe comprobarse una o dos veces al mes, siempre en frío",
      subject_target: "Neumáticos de todos los ejes y rueda de repuesto",
      scope_categories: ["Presión en frío", "Frecuencia quincenal / mensual"],
      action_predicate: "Medición con manómetro homologado antes de que el aire se caliente y expanda",
      conditions_exceptions: "Si se mide en caliente, NUNCA debe quitarse aire aunque la presión marque más",
      legal_consequences: "Circular con ruedas desinfladas aumenta el riesgo de reventón y duplica el desgaste"
    },
    key_vocabulary: [
      { term: "neumático en frío", pos: "sustantivo + locución adjetival", translation_ru: "холодная шина", note: "Обязательное условие точного замера давления" },
      { term: "una o dos veces al mes", pos: "frecuencia temporal", translation_ru: "1-2 раза в месяц", note: "Регламентная периодичность проверки" },
      { term: "indicaciones del fabricante", pos: "sustantivo + prep + sustantivo", translation_ru: "указания завода-изготовителя", note: "Табличка на стойке двери или лючке бензобака" }
    ]
  },
  {
    id: "T03_S30",
    section_num: 6,
    section_title_es: "6. Consecuencias del desgaste asimétrico por presión incorrecta",
    section_title_ru: "6. Последствия неравномерного износа шин при неправильном давлении",
    source_text_es: "Circular con una presión de inflado inferior a la recomendada desgasta los neumáticos de forma irregular por los laterales (hombros), aumenta el consumo de carburante y el riesgo de reventón; mientras que una presión excesiva desgasta el centro de la banda de rodadura y disminuye la adherencia.",
    translation_ru: "Движение с давлением ниже рекомендованного приводит к неравномерному износу шин по краям (боковинам/плечам), увеличивает расход топлива и риск разрыва шины; тогда как чрезмерное давление изнашивает центр протектора и снижает сцепление.",
    linguistic_breakdown: {
      syntax_pattern: "Oración coordinada adversativa paralela ('presión inferior desgasta los laterales... mientras que presión excesiva desgasta el centro').",
      deontic_modality: "TECHNICAL DEGRADATION RULE / DGT TRAP",
      modality_marker: "presión baja = desgasta laterales / presión alta = desgasta centro",
      subject_target: "Banda de rodadura y hombros del neumático",
      scope_categories: ["Baja presión vs Sobrepresión", "Consumo de combustible y estabilidad"],
      action_predicate: "Modificación de la huella de contacto del neumático con el asfalto",
      conditions_exceptions: "La baja presión es mucho más peligrosa que la sobrepresión por sobrecalentamiento interno",
      legal_consequences: "Desgaste anormal que puede invalidar la inspección técnica ITV"
    },
    key_vocabulary: [
      { term: "presión inferior a la recomendada", pos: "sintagma nominal comparativo", translation_ru: "давление ниже нормы (недокачанная шина)", note: "Изнашивает БОКА (laterales/hombros)" },
      { term: "presión excesiva", pos: "sustantivo + adjetivo", translation_ru: "чрезмерное давление (перекачанная шина)", note: "Изнашивает ЦЕНТР (centro de la banda)" },
      { term: "riesgo de reventón", pos: "sustantivo + prep + sustantivo", translation_ru: "риск разрыва колеса на скорости", note: "Главная опасность низкого давления" }
    ]
  },
  {
    id: "T03_S31",
    section_num: 6,
    section_title_es: "6. Profundidad mínima legal de la banda de rodadura en turismos: 1,6 mm y testigos TWI",
    section_title_ru: "6. Минимальная глубина протектора легковых шин: 1,6 мм и индикаторы TWI",
    source_text_es: "En los turismos y vehículos de transporte de personas hasta 8 plazas, la profundidad mínima reglamentaria del dibujo de la banda de rodadura es de 1,6 milímetros en las ranuras principales; para comprobarlo se utilizan los testigos de desgaste TWI situados en el fondo del dibujo.",
    translation_ru: "На легковых автомобилях минимальная разрешенная глубина рисунка протектора составляет 1,6 миллиметра в основных канавках; для проверки используются индикаторы износа TWI, расположенные на дне канавок.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva con determinación métrica legal obligatoria ('es de 1,6 milímetros...') y cláusula instrumental técnica ('para comprobarlo se utilizan los testigos TWI').",
      deontic_modality: "LEGAL NUMERICAL MINIMUM / DGT SAFETY THRESHOLD",
      modality_marker: "profundidad mínima reglamentaria es de 1,6 milímetros",
      subject_target: "Neumáticos de turismos y furgonetas ligeras",
      scope_categories: ["Ranuras principales de la banda de rodadura", "Testigos TWI (Tread Wear Indicator)"],
      action_predicate: "Garantía de evacuación de agua para evitar el aquaplaning",
      conditions_exceptions: "En motocicletas no existe un límite mínimo legal en mm, pero es obligatorio que mantengan el dibujo visible",
      legal_consequences: "Circular con ruedas lisas (< 1,6 mm) conlleva multa de 200 € por neumático e inmovilización cautelar"
    },
    key_vocabulary: [
      { term: "1,6 milímetros", pos: "unidad de medida obligatoria", translation_ru: "1,6 миллиметра", note: "Священное число DGT: минимальная глубина протектора легкового авто" },
      { term: "banda de rodadura", pos: "sustantivo compuesto", translation_ru: "протектор шины (беговая дорожка)", note: "Поверхность контакта с дорогой" },
      { term: "testigos TWI", pos: "siglas técnicas", translation_ru: "индикаторы износа TWI", note: "Выступы высотой ровно 1,6 мм на дне канавок" }
    ]
  },
  {
    id: "T03_S32",
    section_num: 6,
    section_title_es: "6. Antigüedad y caducidad de los neumáticos: código DOT (5 años)",
    section_title_ru: "6. Возраст и срок службы шин: код DOT (5 лет)",
    source_text_es: "La fecha de fabricación de los neumáticos figura en el flanco mediante un código DOT de cuatro cifras (las dos primeras indican la semana y las dos últimas el año); los neumáticos no tienen fecha de caducidad legal estricta, pero se recomienda sustituirlos a los 5 años debido al endurecimiento y cristalización del caucho.",
    translation_ru: "Дата изготовления шин указана на боковине четырехзначным кодом DOT (первые две цифры указывают неделю, две последние — год); закон не устанавливает жесткого срока годности шин, однако рекомендуется заменять их через 5 лет из-за старения и кристаллизации резины.",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta explicativa con precisión codificada ('código DOT de cuatro cifras: semana y año') y recomendación de vida útil ('sustituirlos a los 5 años').",
      deontic_modality: "TECHNICAL RECOMMENDATION / MATERIAL SAFETY",
      modality_marker: "se recomienda sustituirlos a los 5 años",
      subject_target: "Vida útil del caucho del neumático",
      scope_categories: ["Código DOT (ej. 1221 = semana 12 de 2021)", "Cristalización del caucho"],
      action_predicate: "Pérdida de elasticidad y agarre aunque el dibujo tenga más de 1,6 mm",
      conditions_exceptions: "Un neumático con 8 años y dibujo perfecto es peligroso porque la goma está cristalizada y patina",
      legal_consequences: "Riesgo de fallo en la ITV si presenta grietas, deformaciones o desprendimientos"
    },
    key_vocabulary: [
      { term: "código DOT", pos: "sigla técnica", translation_ru: "код DOT (дата выпуска)", note: "4 цифры: 2 недели + 2 года (напр. 3522 = 35-я неделя 2022 года)" },
      { term: "cinco años recomendados", pos: "sintagma temporal", translation_ru: "5 лет рекомендуемого срока службы", note: "Срок, после которого резина твердеет" },
      { term: "caucho cristalizado", pos: "sustantivo + participio", translation_ru: "кристаллизованная (задубевшая) резина", note: "Теряет сцепление с дорогой даже при наличии протектора" }
    ]
  },
  {
    id: "T03_S33",
    section_num: 6,
    section_title_es: "6. Función esencial del ABS: evitar el bloqueo y mantener la dirección",
    section_title_ru: "6. Главная функция ABS: предотвратить блокировку и сохранить управляемость",
    source_text_es: "El sistema antibloqueo de frenos (ABS) detecta si una rueda está a punto de bloquearse y reduce automáticamente la presión de frenado en esa rueda; su ventaja primordial no es siempre acortar la distancia de frenado, sino permitir al conductor mantener el control de la dirección para esquivar obstáculos durante una frenada a fondo.",
    translation_ru: "Антиблокировочная система тормозов (ABS) определяет момент, когда колесо готово заблокироваться, и автоматически снижает тормозное давление на этом колесе; ее главное преимущество заключается не всегда в сокращении тормозного пути, а в сохранении водителем контроля над рулевым управлением для объезда препятствий во время экстренного торможения в пол.",
    linguistic_breakdown: {
      syntax_pattern: "Oración explicativa con corrección adversativa de finalidad ('su ventaja primordial no es siempre acortar... sino permitir mantener el control de la dirección').",
      deontic_modality: "FUNCTIONAL DYNAMICS / DGT TRAP",
      modality_marker: "su ventaja primordial es mantener el control de la dirección",
      subject_target: "Sistema ABS obligatorio en todos los turismos de la UE",
      scope_categories: ["Seguridad activa", "Maniobrabilidad durante frenada de emergencia"],
      action_predicate: "Prevención del derrape incontrolado por ruedas bloqueadas",
      conditions_exceptions: "En gravilla suelta o nieve virgen, el ABS puede alargar ligeramente la distancia de parada, pero siempre mantiene la dirección",
      legal_consequences: "Equipo de serie obligatorio por normativa europea"
    },
    key_vocabulary: [
      { term: "sistema ABS", pos: "siglas técnicas", translation_ru: "система ABS (антиблокировочная система)", note: "Предотвращает блокировку колес" },
      { term: "mantener el control de la dirección", pos: "locución verbal funcional", translation_ru: "сохранить контроль над рулем (управляемость)", note: "ГЛАВНОЕ преимущество ABS по тестам DGT!" },
      { term: "frenada a fondo", pos: "sustantivo + locución", translation_ru: "торможение в пол (экстренное)", note: "Максимальное нажатие на педаль тормоза" }
    ]
  },
  {
    id: "T03_S34",
    section_num: 6,
    section_title_es: "6. Técnica de frenada de emergencia: con ABS pisar a fondo y no soltar",
    section_title_ru: "6. Техника экстренного торможения: с ABS жать в пол и не отпускать",
    source_text_es: "En una frenada de emergencia en un vehículo con ABS se debe pisar con fuerza y a fondo el pedal de freno (y el embrague) sin levantar el pie en ningún momento aunque se sientan vibraciones o ruidos en el pedal; mientras que en un vehículo sin ABS se debe frenar con fuerza dosificando la presión para no bloquear las ruedas.",
    translation_ru: "При экстренном торможении на автомобиле с ABS необходимо сильно и до упора нажать на педаль тормоза (и сцепления), ни в коем случае не отпуская ногу, даже если педаль вибрирует или издает треск; тогда как на автомобиле без ABS тормозят с силой, дозируя усилие, чтобы не заблокировать колеса.",
    linguistic_breakdown: {
      syntax_pattern: "Oración directiva doble con antítesis metodológica ('con ABS se debe pisar a fondo sin levantar el pie... mientras que sin ABS dosificando la presión').",
      deontic_modality: "OPERATIONAL DRIVING TECHNIQUE",
      modality_marker: "con ABS: pisar a fondo sin levantar el pie en ningún momento",
      subject_target: "Conductor en situación de peligro inminente",
      scope_categories: ["Técnica de frenada de emergencia", "Vibración pulsátil del pedal de freno"],
      action_predicate: "Aplicación de la máxima presión hidráulica continua",
      conditions_exceptions: "La vibración del pedal es el funcionamiento NORMAL de las válvulas del ABS: NUNCA soltar el pedal",
      legal_consequences: "Una mala técnica de frenada alarga el impacto"
    },
    key_vocabulary: [
      { term: "pisar a fondo sin levantar el pie", pos: "locución verbal imperativa", translation_ru: "жать в пол и не отпускать ногу", note: "Единственно правильное действие при наличии ABS" },
      { term: "vibraciones en el pedal", pos: "sustantivo + locución", translation_ru: "вибрация и пульсация педали тормоза", note: "Нормальная работа модулятора ABS (не поломка!)" },
      { term: "dosificar la presión", pos: "verbo + sustantivo", translation_ru: "дозировать усилие (прерывистое торможение без ABS)", note: "Только для старых авто без ABS" }
    ]
  },
  {
    id: "T03_S35",
    section_num: 6,
    section_title_es: "6. Suspensión y amortiguadores en mal estado",
    section_title_ru: "6. Неисправная подвеска и изношенные амортизаторы",
    source_text_es: "Unos amortiguadores en mal estado aumentan la distancia de frenado hasta un 50 por ciento, comprometen gravemente la estabilidad del vehículo en curvas, aumentan el balanceo y provocan un desgaste irregular de los neumáticos y deslumbramiento nocturno.",
    translation_ru: "Изношенные амортизаторы увеличивают тормозной путь вплоть до 50 процентов, серьезно ухудшают устойчивость автомобиля в поворотах, вызывают чрезмерный крен и раскачку, приводят к неравномерному износу шин и ослеплению встречных водителей ночью.",
    linguistic_breakdown: {
      syntax_pattern: "Enumeración causal múltiple acumulativa de efectos dinámicos perniciosos ('aumentan frenado hasta un 50%... comprometen estabilidad... aumentan balanceo... provocan desgaste y deslumbramiento').",
      deontic_modality: "MECHANICAL SAFETY DEGRADATION",
      modality_marker: "aumentan la distancia de frenado hasta un 50%",
      subject_target: "Sistema de suspensión del vehículo",
      scope_categories: ["Amortiguadores defectuosos", "Contacto rueda-asfalto"],
      action_predicate: "Rebotes incontrolados de la rueda que pierde contacto con el firme",
      conditions_exceptions: "El conductor a menudo no percibe el desgaste progresivo de sus propios amortiguadores",
      legal_consequences: "Defecto grave en la ITV que obliga a reparación inmediata"
    },
    key_vocabulary: [
      { term: "amortiguadores en mal estado", pos: "sustantivo + locución adjetival", translation_ru: "неисправные (изношенные) амортизаторы", note: "Увеличивают тормозной путь до 50%!" },
      { term: "balanceo en curvas", pos: "sustantivo + prep + sustantivo", translation_ru: "крен и раскачка кузова в поворотах", note: "Опасность опрокидывания ТС" },
      { term: "deslumbramiento nocturno por oscilación", pos: "sintagma nominal", translation_ru: "ослепление встречных из-за раскачки кузова", note: "Фары прыгают вверх-вниз" }
    ]
  },

  // 7. SEGURIDAD PASIVA: CINTURÓN, EFECTO SUBMARINO, AIRBAG Y REPOSACABEZAS
  {
    id: "T03_S36",
    section_num: 7,
    section_title_es: "7. Cinturón de seguridad y prevención del efecto submarino",
    section_title_ru: "7. Ремень безопасности и предотвращение эффекта подныривания (submarino)",
    source_text_es: "Para que el cinturón de seguridad sea eficaz, la cinta torácica debe pasar por el centro de la clavícula y la banda pélvica sobre los huesos de la pelvis; está prohibido utilizar cojines, almohadillas o inclinar excesivamente el respaldo, ya que producen el peligroso efecto submarino (deslizarse el cuerpo por debajo de la cinta en un impacto).",
    translation_ru: "Чтобы ремень безопасности был эффективен, плечевая лента должна проходить через центр ключицы, а поясная — по костям таза; запрещено подкладывать подушки, подстилки или чрезмерно откидывать спинку сиденья, так как это вызывает опасный эффект подныривания (выскальзывание тела вниз под ремень при ударе).",
    linguistic_breakdown: {
      syntax_pattern: "Oración deóntica de correcta colocación con prohibición coordinada causal ('debe pasar por clavícula y pelvis... está prohibido utilizar cojines ya que producen el efecto submarino').",
      deontic_modality: "OBLIGATION AND ERGONOMIC PROHIBITION / DGT TRAP",
      modality_marker: "debe pasar por clavícula y pelvis... está prohibido cojines",
      subject_target: "Todos los ocupantes sujetos por cinturón de seguridad",
      scope_categories: ["Efecto submarino (efecto submarining)", "Ajuste anatómico del cinturón de seguridad"],
      action_predicate: "Sujeción de las masas óseas duras (clavícula y pelvis) evitando la compresión visceral abdominal",
      conditions_exceptions: "Pinzas o toallas aflojan el cinturón y destruyen su eficacia protectora",
      legal_consequences: "Riesgo de graves lesiones internas en el bazo, hígado e intestinos"
    },
    key_vocabulary: [
      { term: "efecto submarino", pos: "nombre propio técnico", translation_ru: "эффект подныривания (submarino)", note: "Тело соскальзывает под ремень при ударе из-за подушек или откинутой спинки" },
      { term: "centro de la clavícula", pos: "sustantivo + prep + sustantivo", translation_ru: "центр ключицы (между шеей и плечом)", note: "Правильное положение верхней ленты ремня" },
      { term: "banda pélvica", pos: "sustantivo + adjetivo", translation_ru: "поясная (тазовая) лента ремня", note: "Должна лежать на костях таза, а не на мягком животе!" }
    ]
  },
  {
    id: "T03_S37",
    section_num: 7,
    section_title_es: "7. Airbag: elemento complementario al cinturón y distancia de seguridad de 25 cm",
    section_title_ru: "7. Подушка безопасности: дополнение к ремню и дистанция 25 см",
    source_text_es: "El airbag es un elemento de seguridad pasiva que complementa al cinturón de seguridad pero nunca lo sustituye; para que actúe de forma segura el conductor debe colocarse a una distancia mínima de unos 25 centímetros del volante.",
    translation_ru: "Подушка безопасности — это элемент пассивной безопасности, который дополняет ремень безопасности, но никогда не заменяет его; для ее безопасного срабатывания водитель должен располагаться на расстоянии не менее 25 сантиметров от руля.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva con restricción correctiva tajante ('complementa pero nunca lo sustituye') y prescripción de cota postural ('debe colocarse a una distancia mínima de 25 cm').",
      deontic_modality: "PASSIVE SAFETY STANDARD / DGT GOLDEN RULE",
      modality_marker: "nunca sustituye al cinturón / distancia mínima de unos 25 cm",
      subject_target: "Puesto del conductor frente al volante con airbag frontal",
      scope_categories: ["Airbag frontal y lateral", "Distancia ergonómica al volante"],
      action_predicate: "Despliegue pirotécnico en milisegundos sin golpear al ocupante en fase de máxima aceleración",
      conditions_exceptions: "Si se viaja sin cinturón, el impacto directo contra el airbag en apertura puede ser mortal",
      legal_consequences: "Exigencia en pruebas teóricas de la distancia de 25 cm"
    },
    key_vocabulary: [
      { term: "complementa al cinturón", pos: "verbo + sintagma preposicional", translation_ru: "дополняет ремень (но НЕ заменяет его!)", note: "Без ремня подушка травмирует или убивает" },
      { term: "distancia de unos 25 centímetros", pos: "sintagma métrico de seguridad", translation_ru: "расстояние около 25 сантиметров от руля", note: "Официальное число DGT для посадки перед рулем" },
      { term: "nunca lo sustituye", pos: "adverbio + pronombre + verbo", translation_ru: "никогда его не заменяет", note: "Главная аксиома безопасности DGT" }
    ]
  },
  {
    id: "T03_S38",
    section_num: 7,
    section_title_es: "7. Reposacabezas y prevención del latigazo cervical (4 cm)",
    section_title_ru: "7. Подголовник и предотвращение хлыстовой травмы шеи (до 4 см)",
    source_text_es: "El reposacabezas previene las graves lesiones del latigazo cervical en alcances traseros; su regulación correcta exige que la parte superior quede al mismo nivel que la coronilla o parte superior de la cabeza y que la distancia respecto a la cabeza no supere los 4 centímetros.",
    translation_ru: "Подголовник предотвращает тяжелые травмы шеи («хлыстовую травму») при ударах сзади; его правильная регулировка требует, чтобы верхний край находился на одном уровне с макушкой (верхней точкой головы), а расстояние до головы не превышало 4 сантиметров.",
    linguistic_breakdown: {
      syntax_pattern: "Oración funcional con doble exigencia métrica y postural regulada ('parte superior al nivel de la coronilla y distancia no superior a 4 cm').",
      deontic_modality: "ERGONOMIC SAFETY SPECIFICATION",
      modality_marker: "exige parte superior al nivel de coronilla y distancia <= 4 cm",
      subject_target: "Asientos dotados de reposacabezas en turismos y vehículos pesados",
      scope_categories: ["Latigazo cervical (whiplash)", "Regulación en altura y separación"],
      action_predicate: "Retención del movimiento brusco de hiperextensión cervical en impactos traseros",
      conditions_exceptions: "Llevar el reposacabezas a la altura de la nuca o cuello puede actuar como guillotina agravando la lesión",
      legal_consequences: "Elemento de seguridad pasiva imprescindible regulado en las pruebas de conducción"
    },
    key_vocabulary: [
      { term: "latigazo cervical", pos: "sustantivo + adjetivo", translation_ru: "хлыстовая травма шеи", note: "Резкое запрокидывание головы назад при ударе сзади" },
      { term: "al nivel de la parte superior de la cabeza", pos: "locución posicional", translation_ru: "на уровне макушки / верха головы", note: "Правильная высота подголовника (не на уровне шеи!)" },
      { term: "distancia no supere cuatro centímetros", pos: "sintagma métrico límite", translation_ru: "расстояние не более 4 см от затылка", note: "Максимальный зазор до подголовника" }
    ]
  }
];

const quiz = [
  {
    id: "quiz_t3_s01",
    statement_id: "T03_S01",
    section_num: 1,
    question_es: "¿Cuál es el factor responsable de la gran mayoría de los accidentes de tráfico (entre el 70% y el 90%)?",
    question_ru: "Какой фактор является причиной подавляющего большинства дорожно-транспортных происшествий (от 70% до 90%)?",
    options_es: [
      "El factor vehículo, debido a averías mecánicas y fallos de fábrica.",
      "El factor humano, debido a fallos, distracciones, velocidad y conductas del conductor.",
      "El factor vía y entorno, debido al mal estado del asfalto y el clima adverso."
    ],
    options_ru: [
      "Фактор транспортного средства из-за механических поломок и заводских дефектов.",
      "Человеческий фактор из-за ошибок, невнимательности, скорости и поведения водителя.",
      "Фактор дороги и окружающей среды из-за плохого асфальта и погоды."
    ],
    correct_index: 1,
    explanation_es: "El factor humano es el responsable directo de entre el 70% y el 90% de los accidentes de tráfico. El vehículo y la vía intervienen en una proporción mucho menor.",
    explanation_ru: "Человеческий фактор отвечает за 70–90% всех аварий на дорогах. Поломки автомобиля (4-13%) и состояние дороги (10-35%) играют значительно меньшую роль.",
    trap_warning: "Водители склонны винить погоду или машину, но официальная статистика DGT возлагает вину на человеческий фактор.",
    linguistic_focus: "Atribución causal mayoritaria: 'El factor humano es el responsable directo de entre el 70% y el 90%'.",
    vocabulary_hints: [
      { word: "factor humano", ru: "человеческий фактор" },
      { word: "responsable directo", ru: "прямая причина / ответственный" }
    ]
  },
  {
    id: "quiz_t3_s02",
    statement_id: "T03_S02",
    section_num: 1,
    question_es: "¿En qué grupo de edad los accidentes de tráfico representan la principal causa de mortalidad?",
    question_ru: "В какой возрастной группе дорожно-транспортные происшествия представляют собой главную причину смертности?",
    options_es: [
      "En los ancianos de más de 70 años.",
      "En los jóvenes de 15 a 29 años.",
      "En los niños menores de 10 años."
    ],
    options_ru: [
      "У пожилых людей старше 70 лет.",
      "У молодежи от 15 до 29 лет.",
      "У детей до 10 лет."
    ],
    correct_index: 1,
    explanation_es: "Los accidentes viales son la causa número uno de muerte en la población joven (entre 15 y 29 años), con especial concentración en el ocio nocturno de fin de semana.",
    explanation_ru: "Для возрастной категории от 15 до 29 лет аварии являются главной причиной гибели, особенно в ночные часы выходных дней.",
    trap_warning: "Запомните ключевой возрастной интервал DGT для молодежи: от 15 до 29 лет.",
    linguistic_focus: "Determinación demográfica estadística: 'principal causa de mortalidad entre la población joven (15 a 29 años)'.",
    vocabulary_hints: [
      { word: "población joven", ru: "молодежь (15-29 лет)" },
      { word: "principal causa de mortalidad", ru: "главная причина смертности" }
    ]
  },
  {
    id: "quiz_t3_s03",
    statement_id: "T03_S03",
    section_num: 1,
    question_es: "Como peatones, ¿cuándo sufren más atropellos las personas mayores?",
    question_ru: "Будучи пешеходами, в каких ситуациях пожилые люди чаще попадают под колеса?",
    options_es: [
      "Cuando van acompañando a un menor, porque el niño los distrae.",
      "Cuando cruzan la calzada en solitario, al descuidar la atención o calcular mal la velocidad de los coches.",
      "Únicamente al cruzar de noche por pasos con semáforo."
    ],
    options_ru: [
      "Когда сопровождают ребенка, так как ребенок отвлекает их.",
      "Когда переходят проезжую часть в одиночку, ослабляя внимание или неверно оценивая скорость машин.",
      "Исключительно при переходе ночью по светофору."
    ],
    correct_index: 1,
    explanation_es: "Las personas mayores sufren más atropellos cuando van solas que cuando van con niños, ya que al acompañar a un menor extreman la precaución y el cuidado.",
    explanation_ru: "Пожилые пешеходы чаще попадают под машину, когда идут одни (en solitario): с ребенком они ведут себя гораздо осторожнее и собраннее.",
    trap_warning: "Ловушка интуиции: кажется, что с ребенком идти опаснее, но статистика DGT показывает обратное.",
    linguistic_focus: "Comparativa de conducta vial: 'sufren más atropellos cuando van solos que cuando van acompañando a un menor'.",
    vocabulary_hints: [
      { word: "en solitario", ru: "в одиночку (одни)" },
      { word: "acompañando a un menor", ru: "сопровождая ребенка" }
    ]
  },
  {
    id: "quiz_t3_s04",
    statement_id: "T03_S04",
    section_num: 2,
    question_es: "¿Cuál es el tiempo medio de reacción de un conductor en condiciones normales?",
    question_ru: "Каково среднее время реакции водителя в нормальных условиях?",
    options_es: [
      "0,1 segundos.",
      "Aproximadamente 0,75 segundos (oscilando entre 0,5 y 1 segundo).",
      "3 segundos completos."
    ],
    options_ru: [
      "0,1 секунды.",
      "Примерно 0,75 секунды (колеблясь от 0,5 до 1 секунды).",
      "Ровно 3 секунды."
    ],
    correct_index: 1,
    explanation_es: "El tiempo medio de reacción de una persona sana se sitúa en unos 0,75 segundos, variando normalmente entre medio segundo y un segundo.",
    explanation_ru: "Среднее нормативное время реакции человека в тестах DGT составляет 0,75 секунды (диапазон 0,5–1 с). Оно никогда не равно нулю.",
    trap_warning: "0,1 с — нереалистично быстро для человека; 3 с — катастрофически много.",
    linguistic_focus: "Magnitud temporal de referencia: 'tiempo medio de reacción oscila entre 0,5 y 1 segundo (0,75 s)'.",
    vocabulary_hints: [
      { word: "tiempo de reacción", ru: "время реакции" },
      { word: "oscila entre", ru: "колеблется между" }
    ]
  },
  {
    id: "quiz_t3_s05",
    statement_id: "T03_S05",
    section_num: 2,
    question_es: "Si un conductor toma bebidas alcohólicas o utiliza el teléfono móvil, ¿cómo afecta a su tiempo de reacción?",
    question_ru: "Если водитель употребляет алкоголь или пользуется мобильным телефоном, как это влияет на его время реакции?",
    options_es: [
      "Disminuye el tiempo de reacción, respondiendo más rápido.",
      "Aumenta el tiempo de reacción, tardando más tiempo en responder ante un peligro.",
      "El tiempo de reacción no se ve afectado en absoluto."
    ],
    options_ru: [
      "Уменьшает время реакции, позволяя среагировать быстрее.",
      "Увеличивает время реакции: на ответную реакцию на опасность уходит больше времени.",
      "Время реакции вообще никак не меняется."
    ],
    correct_index: 1,
    explanation_es: "El alcohol y el móvil AUMENTAN el tiempo de reacción (se tarda más segundos en frenar). Nunca lo disminuyen.",
    explanation_ru: "Запомните формулировку DGT: неблагоприятные факторы УВЕЛИЧИВАЮТ время реакции (aumenta el tiempo = tarda más en reaccionar).",
    trap_warning: "Классическая ловушка терминов: новички путают 'увеличить время реакции' (хуже!) и 'уменьшить способность реагировать'.",
    linguistic_focus: "Verbo de incremento temporal: 'Aumenta el tiempo de reacción (tarda más en responder)'.",
    vocabulary_hints: [
      { word: "aumenta el tiempo", ru: "увеличивает время (хуже реакции!)" },
      { word: "tarda más en responder", ru: "требуется больше времени для ответа" }
    ]
  },
  {
    id: "quiz_t3_s06",
    statement_id: "T03_S06",
    section_num: 2,
    question_es: "¿De qué factores depende directamente la distancia de reacción?",
    question_ru: "От каких факторов напрямую зависит дистанция реакции (путь за время реакции)?",
    options_es: [
      "Únicamente del estado de los amortiguadores y los neumáticos.",
      "De la velocidad a la que circula el vehículo y del estado psicofísico del conductor (tiempo de reacción).",
      "Del estado del asfalto y del líquido de frenos."
    ],
    options_ru: [
      "Исключительно от состояния амортизаторов и шин.",
      "От скорости движения автомобиля и психофизического состояния водителя (времени реакции).",
      "От состояния дорожного покрытия и тормозной жидкости."
    ],
    correct_index: 1,
    explanation_es: "Durante el tiempo de reacción el coche aún no frena; por tanto, los metros recorridos solo dependen de la velocidad y de cuánto tarde el conductor en reaccionar.",
    explanation_ru: "Пока водитель реагирует, педаль тормоза еще не нажата! Поэтому дистанция реакции зависит ТОЛЬКО от скорости и состояния человека (алкоголь, сон), но НЕ от тормозов.",
    trap_warning: "Тормоза, шины и мокрый асфальт влияют на дистанцию ФРЕНАДО, а не на РЕАКЦИОН!",
    linguistic_focus: "Separación cinemática: distancia de reacción = velocidad x tiempo del conductor.",
    vocabulary_hints: [
      { word: "distancia de reacción", ru: "дистанция реакции" },
      { word: "estado psicofísico", ru: "психофизическое состояние водителя" }
    ]
  },
  {
    id: "quiz_t3_s07",
    statement_id: "T03_S07",
    section_num: 2,
    question_es: "¿Qué es la distancia de frenado?",
    question_ru: "Что такое дистанция торможения (тормозной путь)?",
    options_es: [
      "La que recorre el vehículo desde que el conductor percibe el peligro hasta que pisa el pedal de freno.",
      "La que recorre el vehículo desde que el conductor acciona el pedal de freno hasta que queda totalmente detenido.",
      "El espacio de seguridad que dejamos con el vehículo delantero en un atasco."
    ],
    options_ru: [
      "Расстояние, которое проходит авто от обнаружения опасности до нажатия на тормоз.",
      "Расстояние, которое проходит авто от нажатия на педаль тормоза до полной остановки.",
      "Интервал безопасности до переднего автомобиля в пробке."
    ],
    correct_index: 1,
    explanation_es: "La distancia de frenado comienza en el momento exacto en que se pisa el freno y concluye cuando el vehículo se detiene.",
    explanation_ru: "Тормозной путь отсчитывается с момента физического нажатия на тормоз до момента, когда колеса полностью остановились.",
    trap_warning: "Не путайте: 'до нажатия на тормоз' — это дистанция реакции; 'после нажатия' — дистанция торможения.",
    linguistic_focus: "Definición mecánica precisa: 'desde que el conductor acciona el freno hasta que se detiene totalmente'.",
    vocabulary_hints: [
      { word: "acciona el pedal de freno", ru: "нажимает на педаль тормоза" },
      { word: "totalmente detenido", ru: "полностью остановлен" }
    ]
  },
  {
    id: "quiz_t3_s08",
    statement_id: "T03_S08",
    section_num: 2,
    question_es: "Si un vehículo duplica su velocidad (pasa de 50 km/h a 100 km/h), ¿cómo varía su distancia de frenado?",
    question_ru: "Если автомобиль удваивает скорость (с 50 до 100 км/ч), как изменяется его тормозной путь?",
    options_es: [
      "Se duplica también (se multiplica por dos).",
      "Se multiplica por cuatro, debido a la relación cuadrática de la energía cinética.",
      "Permanece inalterada si los frenos tienen sistema ABS."
    ],
    options_ru: [
      "Также удваивается (умножается на 2).",
      "Увеличивается в четыре раза из-за квадратичной зависимости кинетической энергии.",
      "Остается прежней при наличии ABS."
    ],
    correct_index: 1,
    explanation_es: "La energía cinética depende del cuadrado de la velocidad ($E_c = 1/2 m v^2$); por ello, al duplicar la velocidad la distancia de frenado se multiplica por 4.",
    explanation_ru: "Тормозной путь растет квадратично: скорость x2 -> тормозной путь x4 (в 4 раза больше!). Если скорость утроить (x3), тормозной путь вырастет в 9 раз!",
    trap_warning: "Ловушка линейности: многие ошибочно выбирают 'se multiplica por dos'.",
    linguistic_focus: "Relación cuadrática de la velocidad: 'al duplicar la velocidad, la distancia de frenado se multiplica por cuatro'.",
    vocabulary_hints: [
      { word: "duplica su velocidad", ru: "удваивает скорость (x2)" },
      { word: "se multiplica por cuatro", ru: "умножается на 4" }
    ]
  },
  {
    id: "quiz_t3_s09",
    statement_id: "T03_S09",
    section_num: 2,
    question_es: "En una calzada con pavimento mojado por la lluvia, ¿cuánto puede aumentar la distancia de frenado?",
    question_ru: "На мокрой от дождя дороге насколько может увеличиться тормозной путь?",
    options_es: [
      "No aumenta si los neumáticos son nuevos.",
      "Puede llegar a ser hasta el doble que en pavimento seco (y hasta diez veces con hielo o nieve).",
      "Aumenta un 10% únicamente."
    ],
    options_ru: [
      "Не увеличивается при новых шинах.",
      "Может стать в два раза больше, чем на сухом асфальте (и до десяти раз на льду или снегу).",
      "Увеличивается всего на 10%."
    ],
    correct_index: 1,
    explanation_es: "El agua reduce la adherencia a la mitad, por lo que la distancia de frenado puede llegar a ser el doble en mojado, y hasta 10 veces mayor con hielo o nieve.",
    explanation_ru: "На мокрой дороге тормозной путь увеличивается в 2 раза (el doble); на снегу и гололеде — до 10 раз (hasta diez veces).",
    trap_warning: "Множители DGT: дождь/мокрый асфальт = x2; лед/снег = x10.",
    linguistic_focus: "Multiplicadores ambientales: 'puede llegar a ser el doble en mojado y hasta por diez con hielo'.",
    vocabulary_hints: [
      { word: "el doble", ru: "в два раза больше (x2)" },
      { word: "hasta por diez", ru: "вплоть до 10 раз больше (x10)" }
    ]
  },
  {
    id: "quiz_t3_s10",
    statement_id: "T03_S10",
    section_num: 2,
    question_es: "¿A qué equivale matemáticamente la distancia de detención total?",
    question_ru: "Чему математически равна дистанция полной остановки (остановочный путь)?",
    options_es: [
      "A la distancia de frenado menos la distancia de reacción.",
      "A la suma de la distancia de reacción más la distancia de frenado.",
      "A la distancia de seguridad obligatoria entre vehículos."
    ],
    options_ru: [
      "Тормозному пути минус путь за время реакции.",
      "Сумме дистанции реакции и дистанции торможения.",
      "Обязательной дистанции безопасности между машинами."
    ],
    correct_index: 1,
    explanation_es: "Distancia de detención = Distancia de reacción (metros recorridos pensando) + Distancia de frenado (metros frenando).",
    explanation_ru: "Остановочный путь складывается из двух отрезков: путь за время реакции + путь торможения после нажатия на педаль.",
    trap_warning: "Detención = Reacción + Frenado. Запомните это сложение.",
    linguistic_focus: "Fórmula de síntesis: 'equivale a la suma de la distancia de reacción más la de frenado'.",
    vocabulary_hints: [
      { word: "distancia de detención", ru: "остановочный путь (полная остановка)" },
      { word: "suma de reacción más frenado", ru: "сумма реакции и торможения" }
    ]
  },
  {
    id: "quiz_t3_s11",
    statement_id: "T03_S11",
    section_num: 2,
    question_es: "¿Cuál es la distancia de seguridad que debemos mantener como norma general con el vehículo que nos precede?",
    question_ru: "Какую дистанцию безопасности мы обязаны поддерживать по общему правилу до впереди идущего автомобиля?",
    options_es: [
      "Exactamente 5 metros a cualquier velocidad.",
      "La que nos permita detenernos en caso de frenada brusca sin colisionar con él (mínimo 2 segundos, y 3 o más en condiciones adversas).",
      "Medio segundo en vías urbanas y un segundo en autopistas."
    ],
    options_ru: [
      "Ровно 5 метров на любой скорости.",
      "Ту, которая позволит остановиться без столкновения при резком торможении лидера (минимум 2 секунды, и от 3 секунд в плохих условиях).",
      "Полсекунды в городе и 1 секунду на трассе."
    ],
    correct_index: 1,
    explanation_es: "La distancia de seguridad debe permitir detenerse sin colisionar ante una frenada brusca del líder; la regla de oro equivale a un mínimo de 2 segundos (3 o más con lluvia o noche).",
    explanation_ru: "Дистанция безопасности должна гарантировать остановку без удара при резком торможении впереди идущего авто: минимум 2 секунды на сухой дороге и от 3 секунд при дожде или ночью.",
    trap_warning: "Дистанция не измеряется фиксированными метрами (5 м на скорости 120 км/ч приведут к мгновенной катастрофе) — она измеряется секундами хода!",
    linguistic_focus: "Regla del intervalo temporal: 'mínimo dos segundos, debiendo aumentarse a tres o más en condiciones adversas'.",
    vocabulary_hints: [
      { word: "distancia de seguridad", ru: "безопасная дистанция" },
      { word: "frenada brusca sin colisionar", ru: "резкое торможение без столкновения" }
    ]
  },
  {
    id: "quiz_t3_s12",
    statement_id: "T03_S12",
    section_num: 3,
    question_es: "¿Qué son los llamados 'microsueños' y qué riesgo representan al volante?",
    question_ru: "Что такое «микросны» и какую опасность они представляют за рулем?",
    options_es: [
      "Pequeñas siestas voluntarias que el conductor realiza en el arcén.",
      "Periodos involuntarios de 2 a 4 segundos durante los cuales el conductor queda dormido sin darse cuenta, recorriendo decenas de metros a ciegas.",
      "Parpadeos frecuentes que mejoran la visión nocturna."
    ],
    options_ru: [
      "Короткий добровольный сон водителя на обочине.",
      "Непроизвольные отключения на 2–4 секунды, когда водитель засыпает, не замечая этого, проезжая десятки метров вслепую.",
      "Частые моргания, улучшающие ночное зрение."
    ],
    correct_index: 1,
    explanation_es: "Los microsueños duran apenas de 2 a 4 segundos, pero a 100 km/h el vehículo recorre más de 80 metros sin ningún tipo de control.",
    explanation_ru: "Микросон длится всего 2–4 секунды, но за это время машина на скорости 100 км/ч проезжает около 100 метров абсолютно неуправляемой.",
    trap_warning: "Водитель не осознает, что заснул, поэтому аварии при микроснах происходят вообще без тормозного следа.",
    linguistic_focus: "Definición de fenómeno psicofísico: 'periodos involuntarios de 2 a 4 segundos durante los cuales queda dormido sin darse cuenta'.",
    vocabulary_hints: [
      { word: "microsueños", ru: "микросны (2-4 секунды)" },
      { word: "sin darse cuenta", ru: "не замечая этого / бессознательно" }
    ]
  },
  {
    id: "quiz_t3_s13",
    statement_id: "T03_S13",
    section_num: 3,
    question_es: "¿Cuáles son las franjas horarias de mayor riesgo de sufrir accidentes provocados por el sueño?",
    question_ru: "Какие временные интервалы представляют наибольший риск аварий из-за сонливости?",
    options_es: [
      "Entre las 8 y las 10 de la mañana exclusivamente.",
      "La madrugada (de 3 a 5 de la mañana) y las primeras horas de la tarde (de 14 a 16 horas).",
      "El mediodía entre las 12 y las 13 horas."
    ],
    options_ru: [
      "Исключительно с 8 до 10 утра.",
      "Ночные предрассветные часы (с 3 до 5 утра) и раннее послеобеденное время (с 14 до 16 часов).",
      "Полдень с 12 до 13 часов."
    ],
    correct_index: 1,
    explanation_es: "El ritmo biológico sufre dos bajadas naturales de alerta: la madrugada (3 a 5 h) y la sobremesa (14 a 16 h).",
    explanation_ru: "Два физиологических пика сонливости человека: ночью с 3 до 5 утра и днем после обеда с 14 до 16 часов.",
    trap_warning: "Помните про послеобеденное время (14-16 h): риск заснуть днем так же реален, как и ночью.",
    linguistic_focus: "Franjas horarias biológicas: 'la madrugada (3 a 5 h) y la tarde (14 a 16 h)'.",
    vocabulary_hints: [
      { word: "franjas horarias", ru: "часовые пояса / временные интервалы" },
      { word: "de 3 a 5 de la mañana", ru: "с 3 до 5 утра" }
    ]
  },
  {
    id: "quiz_t3_s14",
    statement_id: "T03_S14",
    section_num: 3,
    question_es: "Si un conductor alérgico necesita medicarse, ¿qué tipo de antihistamínicos son más seguros para conducir?",
    question_ru: "Если водителю-аллергику требуется лекарство, какие антигистаминные препараты наиболее безопасны для вождения?",
    options_es: [
      "Los de primera generación, porque eliminan la alergia al instante.",
      "Los modernos de tercera generación, ya que no producen efectos sedantes ni somnolencia.",
      "Cualquier antihistamínico siempre que se tome con un café solo."
    ],
    options_ru: [
      "Препараты первого поколения, так как действуют мгновенно.",
      "Современные препараты третьего поколения, так как они не вызывают седативного эффекта и сонливости.",
      "Любые антигистаминные, если запивать их крепким кофе."
    ],
    correct_index: 1,
    explanation_es: "Los antihistamínicos modernos (3ª generación) no producen somnolencia, a diferencia de los de 1ª generación tradicionales que provocan un fuerte efecto sedante.",
    explanation_ru: "Препараты 3-го поколения безопасны для водителей, так как не вызывают сонливости. Старые препараты 1-го поколения вызывают сильную заторможенность.",
    trap_warning: "Кофе не нейтрализует седативный эффект лекарств: пить за рулем антигистамины 1-го поколения опасно.",
    linguistic_focus: "Diferenciación farmacológica: 'tercera generación sin efectos sedantes ni somnolencia'.",
    vocabulary_hints: [
      { word: "efectos sedantes", ru: "седативный (усыпляющий) эффект" },
      { word: "antihistamínicos modernos", ru: "современные антигистаминные" }
    ]
  },
  {
    id: "quiz_t3_s15",
    statement_id: "T03_S15",
    section_num: 3,
    question_es: "¿Cuál de estos consejos es correcto para un conductor que padece alergia al polen?",
    question_ru: "Какой из этих советов верен для водителя, страдающего аллергией на пыльцу?",
    options_es: [
      "Conducir con las ventanillas bajadas para ventilar el coche de forma continua.",
      "Viajar con las ventanillas cerradas, utilizar filtros antipolen limpios y no automedicarse.",
      "Viajar preferentemente al amanecer por zonas con abundante vegetación húmeda."
    ],
    options_ru: [
      "Ехать с открытыми окнами для постоянного проветривания.",
      "Ехать с закрытыми окнами, использовать чистые фильтры против пыльцы и не заниматься самолечением.",
      "Ехать преимущественно на рассвете по влажным лесным массивам."
    ],
    correct_index: 1,
    explanation_es: "Para evitar ataques de alergia se debe mantener el habitáculo hermético con ventanillas subidas, filtro antipolen y prescripción médica sin automedicación.",
    explanation_ru: "Окна должны быть плотно закрыты, салонный фильтр заменен, самолечение строго исключено.",
    trap_warning: "Открытые окна пропускают клубы пыльцы и вызывают приступ чихания прямо во время движения.",
    linguistic_focus: "Recomendaciones de hermeticidad: 'viajar con ventanillas cerradas y no automedicarse'.",
    vocabulary_hints: [
      { word: "ventanillas cerradas", ru: "закрытые окна" },
      { word: "no automedicarse", ru: "не заниматься самолечением" }
    ]
  },
  {
    id: "quiz_t3_s16",
    statement_id: "T03_S16",
    section_num: 3,
    question_es: "¿De qué forma influyen el estrés y la depresión en el comportamiento del conductor?",
    question_ru: "Каким образом стресс и депрессия влияют на поведение водителя?",
    options_es: [
      "Hacen que el conductor esté más calmado y circule a menor velocidad.",
      "Aumentan la agresividad o la lentitud en las decisiones, incrementan las distracciones y hacen asumir riesgos innecesarios.",
      "Mejoran la agudeza visual y la atención dividida."
    ],
    options_ru: [
      "Делают водителя спокойнее и снижают скорость.",
      "Повышают агрессивность или замедляют решения, усиливают отвлекаемость и провоцируют неоправданный риск.",
      "Улучшают остроту зрения и концентрацию."
    ],
    correct_index: 1,
    explanation_es: "Los estados de estrés y depresión alteran gravemente la toma de decisiones, fomentan la hostilidad o la lentitud y provocan distracciones peligrosas.",
    explanation_ru: "Стресс вызывает агрессию и рискованные маневры, а депрессия — заторможенность, рассеянность и пропуск дорожных знаков.",
    trap_warning: "Стресс никогда не улучшает реакцию, а делает поведение нестабильным и опасным.",
    linguistic_focus: "Alteración conductual: 'aumentan agresividad o lentitud... incrementan distracciones'.",
    vocabulary_hints: [
      { word: "agresividad", ru: "агрессивность" },
      { word: "asumir riesgos innecesarios", ru: "идти на неоправданный риск" }
    ]
  },
  {
    id: "quiz_t3_s17",
    statement_id: "T03_S17",
    section_num: 3,
    question_es: "Si durante la conducción nocturna sufre deslumbramiento por un vehículo que circula en sentido contrario, ¿cómo debe actuar?",
    question_ru: "Если при движении ночью вас ослепил встречный автомобиль, как вы должны поступить?",
    options_es: [
      "Encender inmediatamente la luz de carretera para responder al deslumbramiento.",
      "Dirigir la vista hacia la línea blanca del borde derecho, reducir la velocidad y detenerse si es necesario sin salir de su carril.",
      "Girar el volante bruscamente hacia el arcén derecho para salir de la vía."
    ],
    options_ru: [
      "Немедленно включить дальний свет в ответ.",
      "Отвести взгляд на белую линию у правого края дороги, снизить скорость и при необходимости остановиться в своей полосе.",
      "Резко вывернуть руль на правую обочину, чтобы съехать с дороги."
    ],
    correct_index: 1,
    explanation_es: "Ante un deslumbramiento debe mirarse a la línea lateral derecha de la calzada para no perder la trayectoria, desacelerar y detenerse en el carril si la ceguera es total.",
    explanation_ru: "Смотреть на белый край справа, плавно тормозить и останавливаться прямо в полосе (не съезжая вслепую на обочину!). Ослеплять встречного в ответ категорически запрещено.",
    trap_warning: "Съезжать на обочину 'вслепую' смертельно опасно — там могут быть пешеходы, столбы или обрыв.",
    linguistic_focus: "Protocolo de contingencia visual: 'desviar la vista al borde derecho... detenerse sin salir de su carril'.",
    vocabulary_hints: [
      { word: "borde derecho", ru: "правый край дороги (разметка)" },
      { word: "sin salir de su carril", ru: "не выезжая из своей полосы" }
    ]
  },
  {
    id: "quiz_t3_s18",
    statement_id: "T03_S18",
    section_num: 4,
    question_es: "¿Cuál es la tasa máxima de alcohol permitida con carácter general para los conductores de turismos y ciclistas?",
    question_ru: "Какова предельная разрешенная норма алкоголя общего характера для водителей легковых авто и велосипедистов?",
    options_es: [
      "0,50 miligramos por litro de aire espirado.",
      "0,25 miligramos por litro de aire espirado (o 0,50 gramos por litro de sangre).",
      "0,15 miligramos por litro de aire espirado."
    ],
    options_ru: [
      "0,50 мг/л в выдыхаемом воздухе.",
      "0,25 миллиграмма на литр выдыхаемого воздуха (или 0,50 грамма на литр крови).",
      "0,15 мг/л в выдыхаемом воздухе."
    ],
    correct_index: 1,
    explanation_es: "La tasa general para conductores ordinarios y ciclistas es de 0,25 mg/l en aire (equivalente a 0,50 g/l en sangre).",
    explanation_ru: "Общая норма для опытных водителей и велосипедистов: 0,25 мг/л в воздухе (0,50 г/л в крови).",
    trap_warning: "Не путайте единицы измерения: 0,25 — это в ВОЗДУХЕ (mg/l aire); 0,50 — это в КРОВИ (g/l sangre).",
    linguistic_focus: "Diferenciación métrica de sustrato: mg/l de aire espirado frente a g/l de sangre.",
    vocabulary_hints: [
      { word: "0,25 mg/l en aire", ru: "0,25 мг/л в воздухе (общая норма)" },
      { word: "0,50 g/l en sangre", ru: "0,50 г/л в крови (общая норма)" }
    ]
  },
  {
    id: "quiz_t3_s19",
    statement_id: "T03_S19",
    section_num: 4,
    question_es: "¿Qué tasa máxima de alcohol se aplica a un conductor novel durante sus dos primeros años de carnet?",
    question_ru: "Какая предельная норма алкоголя действует для водителя-новичка в течение первых двух лет после получения прав?",
    options_es: [
      "0,25 mg/l en aire espirado.",
      "0,15 miligramos por litro de aire espirado (o 0,30 gramos por litro de sangre).",
      "0,0 miligramos por litro en todo caso."
    ],
    options_ru: [
      "0,25 мг/л в воздухе.",
      "0,15 миллиграмма на литр выдыхаемого воздуха (или 0,30 грамма на литр крови).",
      "0,0 мг/л в любом случае."
    ],
    correct_index: 1,
    explanation_es: "Para los noveles durante 2 años (y para conductores profesionales) la tasa máxima es de 0,15 mg/l en aire (0,30 g/l en sangre).",
    explanation_ru: "Для новичков (первые 2 года) и профессионалов норма снижена до 0,15 мг/л в воздухе (0,30 г/л в крови).",
    trap_warning: "Ловушка сроков: табличка 'L' вешается на 1 ГОД, но пониженная норма алкоголя 0,15 действует ДВА ГОДА!",
    linguistic_focus: "Régimen especial temporal novel: 'durante los dos primeros años... 0,15 mg/l en aire o 0,30 g/l en sangre'.",
    vocabulary_hints: [
      { word: "dos primeros años", ru: "первые 2 года (срок действия нормы 0.15)" },
      { word: "0,15 mg/l en aire", ru: "0,15 мг/л в воздухе (норма новичка)" }
    ]
  },
  {
    id: "quiz_t3_s20",
    statement_id: "T03_S20",
    section_num: 4,
    question_es: "¿Qué tasa de alcohol se permite a un menor de edad que conduce un ciclomotor, un patinete eléctrico (VMP) o una bicicleta?",
    question_ru: "Какая норма алкоголя разрешена несовершеннолетнему водителю мопеда, электросамоката (VMP) или велосипеда?",
    options_es: [
      "La tasa general de 0,25 mg/l en aire.",
      "La tasa reducida de 0,15 mg/l en aire.",
      "Tasa Cero estricta: 0,0 gramos por litro de sangre y 0,0 miligramos en aire."
    ],
    options_ru: [
      "Общая норма 0,25 мг/л в воздухе.",
      "Сниженная норма 0,15 мг/л в воздухе.",
      "Строго нулевая норма (Tasa Cero): 0,0 г/л в крови и 0,0 мг/л в воздухе."
    ],
    correct_index: 2,
    explanation_es: "Desde la reforma de la Ley de Tráfico de 2022, los menores de 18 años tienen una tasa obligatoria de 0,0 en cualquier vehículo.",
    explanation_ru: "В Испании для несовершеннолетних водителей ЛЮБЫХ ТС действует абсолютная «Tasa Cero» — строго 0,0!",
    trap_warning: "Не путайте со взрослым новичком (0,15): несовершеннолетним запрещена даже капля алкоголя (0,0).",
    linguistic_focus: "Tasa Cero absoluta para menores: 'tasa en sangre superior a 0 g/l o en aire superior a 0 mg/l'.",
    vocabulary_hints: [
      { word: "tasa cero", ru: "нулевая норма (0,0)" },
      { word: "menor de edad", ru: "несовершеннолетний (до 18 лет)" }
    ]
  },
  {
    id: "quiz_t3_s21",
    statement_id: "T03_S21",
    section_num: 4,
    question_es: "Tras consumir alcohol, ¿cuándo se alcanza por lo general la máxima concentración en sangre (el pico de alcoholemia)?",
    question_ru: "После употребления алкоголя когда обычно достигается максимальная концентрация в крови (пик опьянения)?",
    options_es: [
      "Inmediatamente en el primer minuto tras el trago.",
      "Entre 30 y 90 minutos después de haber tomado la última consumición.",
      "Exactamente a las 5 horas de haber bebido."
    ],
    options_ru: [
      "Сразу же в первую минуту после глотка.",
      "Через 30–90 минут после последней выпитой порции.",
      "Ровно через 5 часов."
    ],
    correct_index: 1,
    explanation_es: "La absorción no es instantánea: el alcohol va pasando al torrente sanguíneo alcanzando su máximo entre los 30 y 90 minutos posteriores.",
    explanation_ru: "Пик всасывания наступает через 30–90 минут после последней рюмки (кривая Видмарка).",
    trap_warning: "Водитель может чувствовать себя трезвым сразу после застолья, но через 45 минут в пути концентрация достигнет опасного пика.",
    linguistic_focus: "Curva farmacocinética: 'pico máximo entre 30 y 90 minutos después de la última ingesta'.",
    vocabulary_hints: [
      { word: "pico de alcoholemia", ru: "пик концентрации алкоголя" },
      { word: "30 y 90 minutos", ru: "от 30 до 90 минут" }
    ]
  },
  {
    id: "quiz_t3_s22",
    statement_id: "T03_S22",
    section_num: 4,
    question_es: "¿En cuál de las siguientes circunstancias el alcohol pasa más rápidamente a la sangre?",
    question_ru: "При каких из следующих обстоятельств алкоголь быстрее всего всасывается в кровь?",
    options_es: [
      "Cuando se bebe cerveza despacio después de una comida copiosa.",
      "Cuando se bebe en ayunas (estómago vacío) y se trata de bebidas destiladas o mezcladas con gas.",
      "Cuando se toma un vaso de leche fría antes de beber."
    ],
    options_ru: [
      "При медленном употреблении пива после сытного обеда.",
      "При употреблении натощак (пустой желудок) крепких дистиллированных напитков или смесей с газом.",
      "При употреблении стакана холодного молока перед выпивкой."
    ],
    correct_index: 1,
    explanation_es: "El estómago vacío no retiene el alcohol, y las bebidas destiladas y con gas aceleran drásticamente el vaciado gástrico hacia la sangre.",
    explanation_ru: "Алкоголь всасывается быстрее всего натощак (en ayunas), в виде крепких напитков (destiladas) или в смеси с газировкой.",
    trap_warning: "Еда замедляет всасывание, но на голодный желудок пик наступает моментально.",
    linguistic_focus: "Factores de absorción acelerada: 'en ayunas + bebidas destiladas + con gas'.",
    vocabulary_hints: [
      { word: "en ayunas", ru: "натощак" },
      { word: "bebidas destiladas", ru: "крепкие дистиллированные напитки" }
    ]
  },
  {
    id: "quiz_t3_s23",
    statement_id: "T03_S23",
    section_num: 5,
    question_es: "¿Puede un agente de tráfico someter a una prueba de alcoholemia a un peatón?",
    question_ru: "Может ли сотрудник дорожной полиции провести проверку на алкоголь пешеходу?",
    options_es: [
      "Sí, en cualquier momento dentro de un control preventivo rutinario en la acera.",
      "Solo cuando el peatón se halle implicado como posible responsable en un accidente de tráfico o haya cometido una infracción grave.",
      "No, los peatones están exentos de la Ley de Tráfico en todo caso."
    ],
    options_ru: [
      "Да, в любой момент в рамках обычной проверки на тротуаре.",
      "Только если пешеход причастен к ДТП или совершил нарушение правил.",
      "Нет, пешеходы полностью освобождены от проверок на алкоголь."
    ],
    correct_index: 1,
    explanation_es: "A los peatones solo se les puede obligar a la prueba de alcoholemia si están implicados en un accidente o si han cometido una infracción de tráfico.",
    explanation_ru: "Пешехода нельзя остановить для плановой проверки на алкоголь, если он ничего не нарушил. Проверка обязательна только при ДТП или нарушении им ПДД.",
    trap_warning: "Водителей проверяют профилактически ВСЕГДА; пешеходов — ТОЛЬКО при ДТП или нарушении.",
    linguistic_focus: "Régimen diferencial: 'peatones obligados únicamente cuando implicados en accidente o infracción'.",
    vocabulary_hints: [
      { word: "peatón implicado en accidente", ru: "пешеход, причастный к ДТП" },
      { word: "control preventivo", ru: "профилактический контроль" }
    ]
  },
  {
    id: "quiz_t3_s24",
    statement_id: "T03_S24",
    section_num: 5,
    question_es: "Si en un control de alcoholemia la primera prueba da positivo, ¿cuánto tiempo mínimo debe transcurrir antes de realizar la segunda prueba de precisión?",
    question_ru: "Если на контроле алкотестер показал положительный результат, сколько времени минимум должно пройти до повторной пробы на точном приборе?",
    options_es: [
      "No hay tiempo de espera, se hace de inmediato en el mismo segundo.",
      "Un tiempo mínimo de 10 minutos entre ambas pruebas.",
      "Exactamente 1 hora."
    ],
    options_ru: [
      "Ожидания нет, делается сразу же в ту же секунду.",
      "Минимальный интервал в 10 минут между пробами.",
      "Ровно 1 час."
    ],
    correct_index: 1,
    explanation_es: "Entre la primera y la segunda prueba debe mediar un tiempo mínimo de 10 minutos para comprobar la evolución y garantizar el derecho de defensa.",
    explanation_ru: "Закон требует выдержать паузу минимум 10 минут между первой и второй пробой на выдохе.",
    trap_warning: "Число 10 минут — стандарт регламента DGT при повторном тесте.",
    linguistic_focus: "Garantía temporal procedimental: 'mediando entre ambas pruebas un tiempo mínimo de 10 minutos'.",
    vocabulary_hints: [
      { word: "tiempo mínimo de 10 minutos", ru: "минимум 10 минут паузы" },
      { word: "segunda prueba", ru: "вторая (доказательная) проба" }
    ]
  },
  {
    id: "quiz_t3_s25",
    statement_id: "T03_S25",
    section_num: 5,
    question_es: "Si un conductor pide una prueba de contraste en sangre tras dar positivo en aire, ¿quién pagará los gastos hospitalarios si el análisis confirma el positivo?",
    question_ru: "Если водитель требует анализ крови после положительного теста на выдохе, кто оплатит расходы больницы, если анализ подтвердит опьянение?",
    options_es: [
      "La Dirección General de Tráfico en cualquier caso.",
      "El propio conductor interesado, al haber resultado positivo.",
      "La compañía aseguradora del vehículo."
    ],
    options_ru: [
      "Главное управление дорожного движения в любом случае.",
      "Сам водитель, поскольку результат подтвердился (оказался положительным).",
      "Страховая компания автомобиля."
    ],
    correct_index: 1,
    explanation_es: "Si el análisis de sangre confirma el positivo, los gastos del hospital corren a cargo del conductor. Si diese negativo, los paga la Administración.",
    explanation_ru: "Если анализ крови подтверждает алкоголь (positivo), расходы на забор и лабораторию оплачивает сам водитель. Если трезв (negativo) — платит полиция.",
    trap_warning: "Не думайте, что государство платит за капризы: подтвержденный положительный анализ оплачивает нарушитель из своего кармана.",
    linguistic_focus: "Distribución de costas: 'correrá a cargo del interesado si el resultado es positivo'.",
    vocabulary_hints: [
      { word: "prueba de contraste", ru: "контрольный анализ крови" },
      { word: "a cargo del interesado", ru: "за счет заявителя (водителя)" }
    ]
  },
  {
    id: "quiz_t3_s26",
    statement_id: "T03_S26",
    section_num: 5,
    question_es: "¿Qué consecuencias tiene negarse a realizar las pruebas de alcoholemia legalmente ordenadas por un agente?",
    question_ru: "Каковы последствия отказа от прохождения проверки на алкоголь, законно затребованной полицейским?",
    options_es: [
      "Únicamente una sanción leve de 100 euros sin retirada de puntos.",
      "Constituye un delito castigado con pena de prisión de 6 meses a 1 año y retirada del carnet de 1 a 4 años, además de la inmovilización del vehículo.",
      "Ninguna consecuencia, someterse a la prueba es voluntario."
    ],
    options_ru: [
      "Только мелкий штраф 100 евро без снятия баллов.",
      "Это уголовное преступление с наказанием в виде тюрьмы от 6 месяцев до 1 года и лишения прав от 1 до 4 лет, плюс задержание автомобиля.",
      "Никаких последствий, прохождение проверки добровольное."
    ],
    correct_index: 1,
    explanation_es: "La negativa a soplar es un delito penal grave (art. 383 CP) que conlleva cárcel, pérdida del carnet e inmovilización inmediata del vehículo.",
    explanation_ru: "Отказ дышать в трубку в Испании — это УГОЛОВНОЕ преступление (тюрьма от 6 месяцев до 1 года, лишение прав до 4 лет и немедленная эвакуация авто).",
    trap_warning: "Отказ от теста наказывается жестче, чем само превышение нормы алкоголя.",
    linguistic_focus: "Calificación penal y sancionadora: 'constituye un delito en el Código Penal e inmovilización'.",
    vocabulary_hints: [
      { word: "negativa a someterse", ru: "отказ от прохождения проверки" },
      { word: "delito castigado con prisión", ru: "преступление, караемое тюрьмой" }
    ]
  },
  {
    id: "quiz_t3_s27",
    statement_id: "T03_S27",
    section_num: 5,
    question_es: "¿Cuál es la tasa permitida de drogas (estupefacientes o psicotrópicos) para circular como conductor?",
    question_ru: "Какова разрешенная норма наркотиков (токсических или психотропных веществ) для управления автомобилем?",
    options_es: [
      "Hasta 0,15 mg por litro de saliva.",
      "Tolerancia cero: está terminantemente prohibido conducir con cualquier presencia de drogas en el organismo.",
      "Se permite en pequeñas dosis si el conductor demuestra que no alteran sus reflejos."
    ],
    options_ru: [
      "До 0,15 мг на литр слюны.",
      "Нулевая толерантность: категорически запрещено управлять ТС при наличии любых следов наркотиков в организме.",
      "Разрешено в малых дозах, если водитель докажет отсутствие влияния."
    ],
    correct_index: 1,
    explanation_es: "En materia de drogas la legislación española aplica tolerancia cero: la simple presencia de sustancias ilegales en el organismo constituye infracción muy grave (1.000 € y 6 puntos).",
    explanation_ru: "В отличие от алкоголя, для наркотиков никаких допусков нет: действует строгая нулевая толерантность (штраф 1.000 € и 6 баллов).",
    trap_warning: "Не путайте: для алкоголя есть порог (0,25 / 0,15), а для наркотиков — СТРОГО НОЛЬ.",
    linguistic_focus: "Prohibición categórica absoluta: 'tolerancia cero: prohibido conducir con presencia de drogas'.",
    vocabulary_hints: [
      { word: "tolerancia cero", ru: "нулевая толерантность" },
      { word: "presencia de drogas", ru: "наличие следов наркотиков" }
    ]
  },
  {
    id: "quiz_t3_s28",
    statement_id: "T03_S28",
    section_num: 6,
    question_es: "¿Cuál es el objetivo principal de los elementos de seguridad activa de un vehículo?",
    question_ru: "Какова главная цель элементов активной безопасности автомобиля?",
    options_es: [
      "Proteger a los ocupantes absorbiendo la energía del impacto una vez chocado el vehículo.",
      "Evitar que se produzca el accidente antes de que ocurra (frenos, neumáticos, alumbrado, dirección).",
      "Garantizar la comodidad del conductor mediante climatización y música."
    ],
    options_ru: [
      "Защитить пассажиров, поглощая энергию удара уже после столкновения.",
      "Предотвратить возникновение аварии до ее наступления (тормоза, шины, освещение, рулевое управление).",
      "Обеспечить комфорт водителя кондиционером и музыкой."
    ],
    correct_index: 1,
    explanation_es: "Seguridad ACTIVA = EVITAR el accidente (antes del choque). Seguridad PASIVA = REDUCIR daños (durante y después del choque).",
    explanation_ru: "Активная безопасность действует ДО удара и предотвращает ДТП (тормоза, шины, свет, руль). Пассивная — спасает жизнь ВО ВРЕМЯ удара (ремень, подушка, шлем).",
    trap_warning: "Вопрос-классика DGT: активная безопасность работает ДО удара, чтобы его НЕ БЫЛО.",
    linguistic_focus: "Distinción teleológica: 'Seguridad activa: evitar que se produzca el accidente'.",
    vocabulary_hints: [
      { word: "seguridad activa", ru: "активная безопасность (предотвращает аварию)" },
      { word: "seguridad pasiva", ru: "пассивная безопасность (смягчает удар)" }
    ]
  },
  {
    id: "quiz_t3_s29",
    statement_id: "T03_S29",
    section_num: 6,
    question_es: "¿Cómo y con qué frecuencia se debe comprobar la presión de inflado de los neumáticos?",
    question_ru: "Как и с какой периодичностью необходимо проверять давление в шинах?",
    options_es: [
      "Una o dos veces al año tras un viaje muy largo con los neumáticos bien calientes.",
      "Una o dos veces al mes, siempre con los neumáticos en frío y según las tablas del fabricante.",
      "Únicamente cuando pasemos la inspección técnica periódica (ITV)."
    ],
    options_ru: [
      "1-2 раза в год после долгой поездки на горячих шинах.",
      "1-2 раза в месяц, обязательно на холодную и по таблице производителя автомобиля.",
      "Только при прохождении техосмотра (ITV)."
    ],
    correct_index: 1,
    explanation_es: "La presión debe medirse 1 o 2 veces al mes (y antes de viajes largos), siempre EN FRÍO, ya que al rodar el aire se calienta y daría una lectura falsamente alta.",
    explanation_ru: "Давление проверяют 1–2 раза в месяц, строго НА ХОЛОДНЫХ шинах. На горячих шинах воздух расширяется, стравливать его запрещено!",
    trap_warning: "Никогда не спускайте воздух из горячих шин: замер производится только 'en frío'.",
    linguistic_focus: "Pauta periódica de mantenimiento: 'una o dos veces al mes, siempre en frío'.",
    vocabulary_hints: [
      { word: "en frío", ru: "на холодную (без предварительной езды)" },
      { word: "una o dos veces al mes", ru: "1-2 раза в месяц" }
    ]
  },
  {
    id: "quiz_t3_s30",
    statement_id: "T03_S30",
    section_num: 6,
    question_es: "Si circula con una presión de inflado inferior a la recomendada por el fabricante, ¿por dónde se desgastará el neumático?",
    question_ru: "Если вы едете с давлением ниже рекомендованного (недокачанная шина), в каком месте сотрется шина?",
    options_es: [
      "Por el centro de la banda de rodadura de forma exclusiva.",
      "Por los laterales o bordes exteriores (hombros) del neumático.",
      "El neumático no se desgasta más si la presión es baja."
    ],
    options_ru: [
      "Исключительно по центру протектора.",
      "По краям или внешним сторонам (плечам) шины.",
      "Шина не изнашивается сильнее при низком давлении."
    ],
    correct_index: 1,
    explanation_es: "Presión BAJA = desgaste por los LATERALES (hombros), mayor consumo y riesgo de reventón. Presión ALTA = desgaste por el CENTRO.",
    explanation_ru: "Недокачанная шина провисает в центре и трется БОКАМИ (laterales/hombros). Перекачанная шина выгибается и стирается ЦЕНТРОМ.",
    trap_warning: "Мнемоника: Низкое давление -> стираются края (бока); Высокое давление -> стирается середина (центр).",
    linguistic_focus: "Asimetría de desgaste según presión: 'presión inferior = desgaste por los laterales (hombros)'.",
    vocabulary_hints: [
      { word: "laterales u hombros", ru: "боковины / плечевые зоны протектора" },
      { word: "presión inferior", ru: "пониженное давление" }
    ]
  },
  {
    id: "quiz_t3_s31",
    statement_id: "T03_S31",
    section_num: 6,
    question_es: "¿Cuál es la profundidad mínima legal permitida para el dibujo de la banda de rodadura en los turismos?",
    question_ru: "Какова минимальная разрешенная законом глубина рисунка протектора для легковых автомобилей?",
    options_es: [
      "1,6 milímetros.",
      "3 milímetros en cualquier vía.",
      "0,5 milímetros si no llueve."
    ],
    options_ru: [
      "1,6 миллиметра.",
      "3 миллиметра на любых дорогах.",
      "0,5 мм, если нет дождя."
    ],
    correct_index: 0,
    explanation_es: "El límite legal absoluto en turismos es de 1,6 mm en las ranuras principales de la banda de rodadura (marcado por los testigos TWI).",
    explanation_ru: "Законный минимум глубины протектора для легковых машин в Испании и ЕС — ровно 1,6 мм. Меньше — езда 'на лысой резине' со штрафом 200 € за колесо.",
    trap_warning: "3 мм — это рекомендация безопасности при дожде, но ЗАКОННЫЙ МИНИМУМ — жестко 1,6 мм.",
    linguistic_focus: "Cota milimétrica mínima: 'profundidad mínima de 1,6 milímetros en ranuras principales'.",
    vocabulary_hints: [
      { word: "1,6 milímetros", ru: "1,6 мм (законный минимум протектора)" },
      { word: "testigos de desgaste", ru: "индикаторы износа (выступы TWI)" }
    ]
  },
  {
    id: "quiz_t3_s32",
    statement_id: "T03_S32",
    section_num: 6,
    question_es: "¿Tienen los neumáticos una fecha de caducidad estricta fijada por ley?",
    question_ru: "Имеют ли шины жесткий срок годности, установленный законом?",
    options_es: [
      "Sí, caducan obligatoriamente a los dos años de su fabricación.",
      "No tienen fecha de caducidad legal fija, pero se recomienda sustituirlos a los 5 años porque el caucho envejece y se endurece.",
      "Sí, caducan a los 100.000 kilómetros obligatoriamente."
    ],
    options_ru: [
      "Да, строго выходят из строя через 2 года с момента выпуска.",
      "Они не имеют фиксированного законом срока годности, но их рекомендуется менять через 5 лет из-за старения и затвердевания резины.",
      "Да, срок годности строго 100 000 км."
    ],
    correct_index: 1,
    explanation_es: "La ley no fija una fecha de caducidad en el calendario, pero los fabricantes y la DGT recomiendan sustituirlos a los 5 años por la cristalización del caucho.",
    explanation_ru: "Закон не устанавливает точной даты 'смерти' шины, но эксперты DGT рекомендуют менять шины старше 5 лет, так как резина 'дубеет' (cristaliza) и перестает держать дорогу.",
    trap_warning: "Дата выпуска зашифрована в коде DOT на боковине (неделя и год).",
    linguistic_focus: "Distinción entre obligación legal y recomendación técnica: 'no tienen caducidad legal, recomendación a los 5 años'.",
    vocabulary_hints: [
      { word: "fecha de caducidad", ru: "срок годности" },
      { word: "endurecimiento del caucho", ru: "затвердевание (кристаллизация) резины" }
    ]
  },
  {
    id: "quiz_t3_s33",
    statement_id: "T03_S33",
    section_num: 6,
    question_es: "¿Cuál es la ventaja primordial que ofrece el sistema ABS durante una frenada de emergencia?",
    question_ru: "В чем заключается главное преимущество системы ABS при экстренном торможении?",
    options_es: [
      "Que el vehículo frena siempre en la mitad de metros que cualquier otro coche.",
      "Que evita el bloqueo de las ruedas y permite al conductor mantener el control de la dirección para esquivar obstáculos.",
      "Que frena automáticamente el coche sin necesidad de pisar el pedal."
    ],
    options_ru: [
      "Машина тормозит ровно за вдвое меньшее расстояние.",
      "Она предотвращает блокировку колес и позволяет водителю сохранять контроль над рулем для объезда препятствий.",
      "Она тормозит сама без нажатия на педаль."
    ],
    correct_index: 1,
    explanation_es: "La gran ventaja del ABS es que al no bloquearse las ruedas, las ruedas directrices siguen respondiendo al volante y el conductor puede esquivar el obstáculo mientras frena.",
    explanation_ru: "Главный плюс ABS — не столько сокращение тормозного пути, сколько сохранение управляемости: колеса не скользят юзом, и машина слушается руля даже при педали в пол!",
    trap_warning: "ABS не тормозит сама (это делает система AEB) и не всегда сокращает тормозной путь на рыхлом грунте.",
    linguistic_focus: "Finalidad primordial del ABS: 'evitar el bloqueo y mantener el control de la dirección'.",
    vocabulary_hints: [
      { word: "bloqueo de las ruedas", ru: "блокировка колес (юз)" },
      { word: "control de la dirección", ru: "контроль над направлением движения (руль)" }
    ]
  },
  {
    id: "quiz_t3_s34",
    statement_id: "T03_S34",
    section_num: 6,
    question_es: "En una frenada de emergencia en un turismo equipado con ABS, ¿cómo debe actuar sobre el pedal de freno?",
    question_ru: "При экстренном торможении на легковом авто с ABS, как нужно действовать педалью тормоза?",
    options_es: [
      "Bombear el pedal pisando y soltando repetidas veces.",
      "Pisar con fuerza a fondo y no levantar el pie en ningún momento, a pesar de notar vibraciones en el pedal.",
      "Pisar suavemente para que el pedal no vibre."
    ],
    options_ru: [
      "Качать педаль, нажимая и отпуская ее многократно.",
      "Нажать изо всех сил в пол и не отпускать ногу ни на секунду, несмотря на вибрацию педали.",
      "Нажимать мягко, чтобы педаль не вибрировала."
    ],
    correct_index: 1,
    explanation_es: "Con ABS se debe pisar el pedal a fondo y mantener la presión continua sin asustarse por el temblor o vibración del pedal, que es el síntoma de que el ABS está funcionando.",
    explanation_ru: "При наличии ABS — нажать педаль со всей силы до упора и держать! Вибрация и треск под ногой — это нормальная работа клапанов ABS, отпускать нельзя ни в коем случае!",
    trap_warning: "Качать педаль ('bombear') требовалось на 'жигулях' без ABS. С ABS это категорически запрещено!",
    linguistic_focus: "Técnica de pisada continua: 'pisar con fuerza a fondo y no levantar el pie en ningún momento'.",
    vocabulary_hints: [
      { word: "pisar con fuerza a fondo", ru: "жать с силой в пол" },
      { word: "vibraciones en el pedal", ru: "вибрация педали (нормальная работа ABS)" }
    ]
  },
  {
    id: "quiz_t3_s35",
    statement_id: "T03_S35",
    section_num: 6,
    question_es: "¿Qué grave peligro provocan unos amortiguadores en mal estado?",
    question_ru: "Какую серьезную опасность вызывают неисправные (изношенные) амортизаторы?",
    options_es: [
      "Que el vehículo consuma un 50% menos de combustible.",
      "Que la distancia de frenado aumente hasta un 50% y el vehículo pierda estabilidad y adherencia en curvas.",
      "Que el volante quede totalmente bloqueado."
    ],
    options_ru: [
      "Автомобиль расходует на 50% меньше бензина.",
      "Тормозной путь увеличивается вплоть до 50%, а машина теряет устойчивость и сцепление в поворотах.",
      "Руль полностью заклинивает."
    ],
    correct_index: 1,
    explanation_es: "Con amortiguadores gastados las ruedas rebotan en el asfalto perdiendo contacto; la distancia de frenado puede crecer hasta un 50% y el balanceo en curva es crítico.",
    explanation_ru: "Плохие амортизаторы заставляют колесо прыгать по кочкам, теряя контакт с дорогой: тормозной путь увеличивается до 50%, а в поворотах машину сносит с дороги.",
    trap_warning: "Многие забывают про амортизаторы: они влияют на торможение так же сильно, как и сами тормоза.",
    linguistic_focus: "Degradación del rendimiento dinámico: 'la distancia de frenado aumenta hasta un 50% y pierde estabilidad'.",
    vocabulary_hints: [
      { word: "amortiguadores en mal estado", ru: "изношенные амортизаторы" },
      { word: "aumenta hasta un 50%", ru: "увеличивается вплоть до 50%" }
    ]
  },
  {
    id: "quiz_t3_s36",
    statement_id: "T03_S36",
    section_num: 7,
    question_es: "¿Qué es el 'efecto submarino' y cómo se evita?",
    question_ru: "Что такое «эффект подныривания» (submarino) и как его избежать?",
    options_es: [
      "Es la pérdida de adherencia por lluvia profunda; se evita acelerando a fondo.",
      "Es el deslizamiento del cuerpo del ocupante por debajo del cinturón en un choque; se evita no usando cojines ni reclinando en exceso el respaldo.",
      "Es el inflado del airbag sumergido en agua."
    ],
    options_ru: [
      "Это потеря сцепления в глубокой луже; избегается нажатием газа в пол.",
      "Это соскальзывание тела пассажира вниз под ремень при ударе; избегается отказом от подушек под попу и чрезмерного наклона спинки.",
      "Это раскрытие подушки безопасности под водой."
    ],
    correct_index: 1,
    explanation_es: "El efecto submarino ocurre cuando el cuerpo se desliza por debajo de la cinta abdominal en un impacto; se previene colocando bien el cinturón sin cojines ni toallas.",
    explanation_ru: "Эффект подныривания (efecto submarino) — выскальзывание тела под ремень вниз при лобовом ударе. Чтобы его не было, нельзя подкладывать подушки на сиденье и сильно откидывать спинку назад.",
    trap_warning: "Подушка под попу на кресле водителя — частая бытовая ошибка, приводящая к тяжелейшим разрывам внутренних органов ремнем при ДТП.",
    linguistic_focus: "Fenómeno cinemático de eyección interna: 'deslizarse el cuerpo por debajo del cinturón en un impacto'.",
    vocabulary_hints: [
      { word: "efecto submarino", ru: "эффект выскальзывания под ремень" },
      { word: "inclinar el respaldo", ru: "откидывать спинку сиденья" }
    ]
  },
  {
    id: "quiz_t3_s37",
    statement_id: "T03_S37",
    section_num: 7,
    question_es: "¿A qué distancia mínima respecto al volante debe colocarse el conductor para que el airbag actúe con seguridad?",
    question_ru: "На каком минимальном расстоянии от руля должен располагаться водитель, чтобы подушка безопасности сработала безопасно?",
    options_es: [
      "A unos 5 centímetros como máximo.",
      "A una distancia mínima de unos 25 centímetros.",
      "A más de 1 metro obligatoriamente."
    ],
    options_ru: [
      "Не более 5 см.",
      "На расстоянии не менее примерно 25 сантиметров.",
      "Обязательно далее 1 метра."
    ],
    correct_index: 1,
    explanation_es: "La distancia idónea entre el pecho y el centro del volante con airbag es de unos 25 cm para permitir su hinchado antes del impacto.",
    explanation_ru: "Правильное расстояние между грудью водителя и рулем — около 25 см (не ближе!), чтобы подушка успела раскрыться до удара о тело.",
    trap_warning: "Сидеть 'вплотную к рулю' смертельно опасно: выстрел пиропатрона подушки на скорости 300 км/ч сломает ребра и шею.",
    linguistic_focus: "Cota ergonómica reglamentaria: 'distancia mínima de unos 25 centímetros del volante'.",
    vocabulary_hints: [
      { word: "25 centímetros", ru: "25 см (дистанция до руля)" },
      { word: "complementa al cinturón", ru: "дополняет ремень безопасности" }
    ]
  },
  {
    id: "quiz_t3_s38",
    statement_id: "T03_S38",
    section_num: 7,
    question_es: "¿Cómo debe regularse el reposacabezas del asiento para evitar el latigazo cervical?",
    question_ru: "Как должен быть отрегулирован подголовник сиденья, чтобы избежать хлыстовой травмы шеи?",
    options_es: [
      "A la altura de la nuca y a 15 centímetros de distancia.",
      "La parte superior debe quedar a la altura de la parte superior de la cabeza (coronilla) y la separación no superar los 4 centímetros.",
      "Lo más bajo posible para no tapar la visibilidad trasera."
    ],
    options_ru: [
      "На уровне шеи и на расстоянии 15 сантиметров.",
      "Верхний край должен быть на уровне макушки (верха головы), а расстояние до затылка не должно превышать 4 сантиметров.",
      "Как можно ниже, чтобы не закрывать обзор назад."
    ],
    correct_index: 1,
    explanation_es: "El reposacabezas debe estar a la altura de la coronilla (nunca en el cuello) y a una distancia no superior a 4 cm de la cabeza.",
    explanation_ru: "Правильная настройка подголовника: верхний край на уровне макушки (parte superior de la cabeza), а зазор до затылка — не более 4 см.",
    trap_warning: "Подголовник на уровне шеи при ударе сзади сработает как рычаг и сломает позвонки шеи.",
    linguistic_focus: "Parámetros de ajuste anatómico: 'altura a nivel de la parte superior de la cabeza y separación máxima de 4 cm'.",
    vocabulary_hints: [
      { word: "latigazo cervical", ru: "хлыстовая травма шеи" },
      { word: "separación de 4 cm", ru: "зазор не более 4 см" }
    ]
  }
];

// Write output files
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

fs.writeFileSync(path.join(dataDir, 'tema_3_linguistic_rules.json'), JSON.stringify(rules, null, 2), 'utf-8');
fs.writeFileSync(path.join(dataDir, 'tema_3_quiz.json'), JSON.stringify(quiz, null, 2), 'utf-8');

console.log(`Generated tema_3_linguistic_rules.json: ${rules.length} statements`);
console.log(`Generated tema_3_quiz.json: ${quiz.length} quiz questions`);
