// Complete Generator for Tema 6: Intersecciones, prioridad de paso y estrechamientos
// Rules (38 statements) + Quiz Bank (38 questions) + Verification & JSON output

const fs = require('fs');
const path = require('path');

const rules = [
  {
    id: "T06_S01",
    section_num: 1,
    section_title_es: "1. Concepto de intersección y cruce a nivel",
    section_title_ru: "1. Понятие перекрестка и пересечение в одном уровне",
    source_text_es: "Intersección es el nudo de la red viaria en el que todos los cruces de trayectorias posibles de los vehículos que lo utilizan se realizan a nivel. Se rige por normas específicas de preferencia para garantizar la fluidez y evitar colisiones frontolaterales.",
    translation_ru: "Перекресток — это узел дорожной сети, в котором все возможные пересечения траекторий движения использующих его транспортных средств осуществляются в одном уровне. Он регулируется специальными правилами приоритета для обеспечения плавности движения и предотвращения боковых столкновений.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva de definición técnica con subordinada adjetiva especificativa ('en el que todos los cruces... se realizan a nivel').",
      deontic_modality: "DEFINICIÓN NORMATIVA TAXATIVA",
      modality_marker: "es el nudo de la red viaria, se realizan a nivel",
      subject_target: "Todos los conductores que acceden a un nudo viario",
      scope_categories: ["Intersecciones", "Conceptos viales", "Seguridad en cruces"],
      action_predicate: "Identificación geométrica y jurídica del cruce de trayectorias a nivel",
      conditions_exceptions: "Los pasos a distinto nivel (puentes elevados, pasos subterráneos) no son intersecciones a nivel",
      legal_consequences: "Aplicación preferente de la jerarquía de señales o la regla de prioridad a la derecha"
    },
    key_vocabulary: [
      { term: "intersección", pos: "sustantivo", translation_ru: "перекресток", note: "Пересечение дорог в одном уровне" },
      { term: "cruce a nivel", pos: "sustantivo + locución", translation_ru: "пересечение в одном уровне", note: "Главный признак классического перекрестка" },
      { term: "cruce de trayectorias", pos: "sustantivo + locución", translation_ru: "пересечение траекторий движения", note: "Зона потенциального конфликта ТС" }
    ]
  },
  {
    id: "T06_S02",
    section_num: 1,
    section_title_es: "1. Obligación de ceder el paso y reducción paulatina",
    section_title_ru: "1. Обязанность уступить дорогу и плавное снижение скорости",
    source_text_es: "El conductor de un vehículo que haya de ceder el paso a otro no deberá iniciar o continuar su marcha o su maniobra, ni reemprenderlas, hasta haberse asegurado de que con ello no fuerza al conductor del vehículo que tiene la prioridad a modificar bruscamente la trayectoria o la velocidad de éste, y debe mostrar con suficiente antelación, por su forma de circular y especialmente con la reducción paulatina de la velocidad que efectivamente va a cederlo.",
    translation_ru: "Водитель транспортного средства, обязанный уступить дорогу другому, не должен начинать, продолжать или возобновлять движение или маневр до тех пор, пока не убедится, что этим он не вынудит водителя ТС, имеющего приоритет, резко изменить траекторию или скорость движения. Он обязан заблаговременно показать манерой движения, особенно постепенным снижением скорости, что действительно намерен уступить дорогу.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva prohibitiva compleja ('no deberá iniciar ni reemprender... hasta haberse asegurado') coordinada con mandato de demostración activa ('debe mostrar con suficiente antelación... con reducción paulatina').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE NO INTERFERENCIA Y PREAVISO DE ACTITUD",
      modality_marker: "no deberá iniciar o continuar, debe mostrar con suficiente antelación",
      subject_target: "Conductor obligado a ceder el paso",
      scope_categories: ["Prioridad de paso", "Ceda el paso", "Comportamiento preventivo"],
      action_predicate: "Inmovilización o deceleración progresiva que garantice la no alteración del curso del vehículo preferente",
      conditions_exceptions: "Si el vehículo preferente tiene que frenar bruscamente o esquivar, se ha cometido una infracción consumada de 'no respetar la prioridad'",
      legal_consequences: "Infracción grave con sanción económica de 200€ y detracción de 4 puntos"
    },
    key_vocabulary: [
      { term: "ceder el paso", pos: "verbo + locución", translation_ru: "уступить дорогу", note: "Не вынуждать приоритетное ТС менять скорость или направление" },
      { term: "reducción paulatina de velocidad", pos: "sustantivo + adjetivo", translation_ru: "постепенное/плавное снижение скорости", note: "Обязательный способ показать намерение уступить дорогу" },
      { term: "modificar bruscamente la trayectoria", pos: "locución verbal", translation_ru: "резко изменить траекторию", note: "Критерий нарушения приоритета" }
    ]
  },
  {
    id: "T06_S03",
    section_num: 1,
    section_title_es: "1. Intersecciones saturadas: Prohibición de bloqueo",
    section_title_ru: "1. Перегруженные перекрестки: Запрет выезда при заторе",
    source_text_es: "Aun cuando goce de prioridad de paso, ningún conductor deberá penetrar con su vehículo en una intersección o en un paso para peatones o ciclistas si la situación de la circulación es tal que, previsiblemente, pueda quedar detenido de forma que impida u obstruya la circulación transversal.",
    translation_ru: "Даже пользуясь преимуществом в движении, ни один водитель не должен въезжать на перекресток или на пешеходный/велосипедный переход, если дорожная ситуация такова, что он заведомо может остановиться на нем, создавая препятствие или перекрывая поперечное движение.",
    linguistic_breakdown: {
      syntax_pattern: "Oración concesiva ('Aun cuando goce de prioridad...') con cláusula prohibitiva absoluta negativa ('ningún conductor deberá penetrar... si previsiblemente pueda quedar detenido').",
      deontic_modality: "PROHIBICIÓN ABSOLUTA QUE ANULA LA PRIORIDAD FORMAL",
      modality_marker: "aun cuando goce de prioridad, ningún conductor deberá penetrar",
      subject_target: "Todos los conductores que acceden a cruces o pasos con tráfico lento",
      scope_categories: ["Intersecciones saturadas", "Bloqueo transversal", "Cuadrícula amarilla"],
      action_predicate: "Detención antes de la línea de cruce hasta verificar que existe espacio libre al otro lado para desalojar",
      conditions_exceptions: "La prioridad formal del semáforo verde o señal queda subordinada al deber de no colapsar la red",
      legal_consequences: "Infracción grave por bloqueo de intersección y colapso de la circulación"
    },
    key_vocabulary: [
      { term: "intersección saturada", pos: "sustantivo + adjetivo", translation_ru: "перегруженный перекресток / затор", note: "Запрещено въезжать даже на зеленый свет!" },
      { term: "obstruir la circulación transversal", pos: "locución verbal", translation_ru: "блокировать поперечное движение", note: "Главная опасность затора на перекрестке" },
      { term: "cuadrícula de líneas amarillas (marcas)", pos: "sustantivo + locución", translation_ru: "желтая вафельная разметка (V-marcas)", note: "Напоминает о запрете въезда при заторе" }
    ]
  },
  {
    id: "T06_S04",
    section_num: 2,
    section_title_es: "2. Cruces sin señalizar: Regla general de la derecha",
    section_title_ru: "2. Нерегулируемые перекрестки: Правило помехи справа",
    source_text_es: "En las intersecciones en las que no exista señalización que regule la preferencia de paso, el conductor está obligado a cederlo a los vehículos que se aproximen por su derecha, con carácter general.",
    translation_ru: "На перекрестках, где отсутствуют дорожные знаки или сигналы, регулирующие приоритет проезда, водитель по общему правилу обязан уступить дорогу транспортным средствам, приближающимся справа.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva de norma supletoria fundamental ('En las intersecciones en que no exista señalización... obligado a cederlo a los que se aproximen por su derecha').",
      deontic_modality: "OBLIGACIÓN GENERAL RESIDUAL DE PREFERENCIA A LA DERECHA",
      modality_marker: "está obligado a cederlo a los vehículos que se aproximen por su derecha",
      subject_target: "Todos los conductores en cruces sin señales",
      scope_categories: ["Prioridad por la derecha", "Intersecciones sin señalizar"],
      action_predicate: "Cesión del paso a cualquier vehículo de motor o no motorizado que provenga por el ramal derecho",
      conditions_exceptions: "Tiene cuatro excepciones tasadas por ley (vía sin pavimentar, raíles, glorietas, autopistas)",
      legal_consequences: "Colisión con vehículo que viene por la derecha presume culpa del conductor que no respetó la prioridad legal"
    },
    key_vocabulary: [
      { term: "prioridad a la derecha", pos: "sustantivo + locución", translation_ru: "приоритет справа (помеха справа)", note: "Базовое золотое правило при отсутствии любых знаков" },
      { term: "intersección sin señalizar", pos: "sustantivo + adjetivo", translation_ru: "необозначенный/нерегулируемый перекресток", note: "Нет светофоров, знаков приоритета и разметки" },
      { term: "vehículo que se aproxima por su derecha", pos: "locución sustantiva", translation_ru: "ТС, приближающееся справа", note: "Имеет безусловное преимущество" }
    ]
  },
  {
    id: "T06_S05",
    section_num: 2,
    section_title_es: "2. Excepción 1: Vía pavimentada sobre sin pavimentar",
    section_title_ru: "2. Исключение 1: Дорога с твердым покрытием над грунтовкой",
    source_text_es: "Como excepción a la regla de la derecha, tendrán derecho de preferencia de paso los vehículos que circulen por una vía pavimentada frente a los procedentes de otra vía sin pavimentar, aunque estos últimos se aproximen por la derecha.",
    translation_ru: "В виде исключения из правила помехи справа, преимущество в движении имеют транспортные средства, движущиеся по дороге с твердым покрытием, перед выезжающими с дороги без покрытия (грунтовки), даже если последние приближаются справа.",
    linguistic_breakdown: {
      syntax_pattern: "Oración concesiva de ruptura de la regla general ('frente a los procedentes de otra sin pavimentar, aunque estos últimos se aproximen por la derecha').",
      deontic_modality: "EXCEPCIÓN TAXATIVA A LA PRIORIDAD DE LA DERECHA",
      modality_marker: "tendrán derecho de preferencia los que circulen por vía pavimentada",
      subject_target: "Conductores que circulan por vías pavimentadas y conductores que salen de caminos de tierra",
      scope_categories: ["Excepciones de prioridad", "Vías pavimentadas", "Caminos de tierra"],
      action_predicate: "Prevalencia del flujo sobre calzada pavimentada",
      conditions_exceptions: "El vehículo que sale del camino de tierra debe ceder siempre el paso a ambos lados",
      legal_consequences: "Un tractor o turismo que se incorpora desde un camino rural a una carretera asfaltada carece de preferencia aunque venga por la derecha"
    },
    key_vocabulary: [
      { term: "vía pavimentada", pos: "sustantivo + adjetivo", translation_ru: "дорога с твердым покрытием (асфальт/бетон)", note: "Имеет приоритет над грунтовыми дорогами" },
      { term: "vía sin pavimentar", pos: "sustantivo + locución", translation_ru: "дорога без покрытия (грунтовка)", note: "Выезжающий с грунтовки обязан уступить всем" },
      { term: "aunque se aproximen por la derecha", pos: "conjunción concesiva", translation_ru: "даже если приближаются справа", note: "Ключевая экзаменационная ловушка DGT" }
    ]
  },
  {
    id: "T06_S06",
    section_num: 2,
    section_title_es: "2. Excepción 2: Vehículos sobre raíles (trenes y tranvías)",
    section_title_ru: "2. Исключение 2: Рельсовый транспорт (поезда и трамваи)",
    source_text_es: "Los vehículos que circulen por raíles tienen derecho de prioridad de paso sobre los demás usuarios en las intersecciones sin señalizar, cualquiera que sea el lado por el que se aproximen.",
    translation_ru: "Транспортные средства, движущиеся по рельсам (трамваи, поезда), имеют право преимущественного проезда перед остальными участниками движения на нерегулируемых перекрестках, независимо от того, с какой стороны они приближаются.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva categórica con cláusula de indiferencia posicional ('cualquiera que sea el lado por el que se aproximen').",
      deontic_modality: "PRIVILEGIO NORMATIVO POR CONDICIÓN FÍSICA Y TÉCNICA",
      modality_marker: "tienen derecho de prioridad de paso sobre los demás usuarios, cualquiera que sea el lado",
      subject_target: "Vehículos que circulan sobre raíles (tranvías) y conductores ordinarios",
      scope_categories: ["Vehículos sobre raíles", "Tranvías", "Prioridad legal"],
      action_predicate: "Cesión de paso obligatoria al tranvía que viene por la izquierda o por la derecha",
      conditions_exceptions: "Si existe señalización específica (semáforo para tranvías) que le ordene detenerse, el tranvía debe obedecerla",
      legal_consequences: "Por su mayor masa y dilatada distancia de frenado, no ceder el paso a un tranvía genera siniestros graves"
    },
    key_vocabulary: [
      { term: "vehículos que circulen por raíles", pos: "sustantivo + locución", translation_ru: "рельсовые транспортные средства", note: "Трамваи и поезда имеют преимущество перед безрельсовыми" },
      { term: "tranvía por la izquierda", pos: "sustantivo + locución", translation_ru: "трамвай слева", note: "Ловушка: трамваю уступают ДАЖЕ если он едет слева!" },
      { term: "cualquiera que sea el lado", pos: "locución adverbial", translation_ru: "с какой бы стороны он ни приближался", note: "Отменяет помеху справа в пользу рельсов" }
    ]
  },
  {
    id: "T06_S07",
    section_num: 2,
    section_title_es: "2. Excepción 3: Glorietas (prioridad dentro del anillo)",
    section_title_ru: "2. Исключение 3: Круговое движение (приоритет внутри кольца)",
    source_text_es: "En las glorietas, los que se hallen dentro de la vía circular tendrán preferencia de paso sobre los que pretendan acceder a aquellas, salvo que exista señalización que establezca lo contrario.",
    translation_ru: "На перекрестках с круговым движением (глориетах) те, кто уже находится на круговой проезжей части, имеют преимущество перед теми, кто намеревается въехать на нее, если знаками не установлено иное.",
    linguistic_breakdown: {
      syntax_pattern: "Oración distributiva de inversión de preferencia ('los que se hallen dentro... preferencia sobre los que pretendan acceder').",
      deontic_modality: "PREVALENCIA DE LA CIRCULACIÓN GIRATORIA INTERNA",
      modality_marker: "tendrán preferencia de paso los que se hallen dentro de la vía circular",
      subject_target: "Conductores dentro del anillo y conductores que acceden a la glorieta",
      scope_categories: ["Glorietas", "Rotondas", "Intersecciones giratorias"],
      action_predicate: "Detención o cesión del paso de los vehículos en los ramales de entrada",
      conditions_exceptions: "En la entrada a la glorieta el vehículo que accede ve venir al que está dentro por su izquierda, pero DEBE CEDERLE EL PASO (inversión de la regla de la derecha)",
      legal_consequences: "Colisionar al acceder a una glorieta sin ceder el paso imputa la responsabilidad al vehículo entrante"
    },
    key_vocabulary: [
      { term: "glorieta / rotonda", pos: "sustantivo", translation_ru: "перекресток с круговым движением", note: "Движение по кругу против часовой стрелки" },
      { term: "dentro de la vía circular", pos: "locución adverbial", translation_ru: "внутри круговой проезжей части", note: "Имеет приоритет перед въезжающими" },
      { term: "pretender acceder a la glorieta", pos: "locución verbal", translation_ru: "намереваться въехать на круг", note: "Обязан уступить дорогу тем, кто уже на кольце" }
    ]
  },
  {
    id: "T06_S08",
    section_num: 2,
    section_title_es: "2. Excepción 4: Autopistas y autovías (carriles de aceleración)",
    section_title_ru: "2. Исключение 4: Автомагистрали и полосы разгона",
    source_text_es: "Los vehículos que circulen por una autopista o autovía tendrán preferencia de paso sobre los que pretenden acceder a ella a través de un carril de aceleración o incorporación.",
    translation_ru: "Транспортные средства, движущиеся по автомагистрали или скоростной трассе, имеют преимущество перед теми, кто пытается выехать на нее по полосе разгона или въезда.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva de preferencia estructural para vías de alta capacidad.",
      deontic_modality: "PREFERENCIA DE FLUJO TRONCAL",
      modality_marker: "tendrán preferencia de paso sobre los que pretenden acceder a ella",
      subject_target: "Vehículos en calzada principal y vehículos en carril de aceleración",
      scope_categories: ["Autopistas", "Carril de aceleración", "Incorporación"],
      action_predicate: "Mantenimiento de la velocidad en calzada principal y obligación del incorporante de ceder o detenerse al principio del carril",
      conditions_exceptions: "Los conductores en la calzada principal deben, en la medida de lo posible y sin peligro, facilitar la maniobra cambiándose de carril",
      legal_consequences: "Obligar a frenar a un vehículo de la autopista al incorporarse constituye no respetar la preferencia de paso"
    },
    key_vocabulary: [
      { term: "carril de aceleración", pos: "sustantivo + locución", translation_ru: "полоса разгона", note: "Предназначена для набора скорости и уступки дороги основному потоку" },
      { term: "incorporación a la circulación", pos: "sustantivo + locución", translation_ru: "выезд на дорогу / перестроение в поток", note: "Выезжающий не имеет приоритета" },
      { term: "facilitar la incorporación", pos: "locución verbal", translation_ru: "облегчить перестроение", note: "Вежливость и солидарность водителей основного потока" }
    ]
  },
  {
    id: "T06_S09",
    section_num: 3,
    section_title_es: "3. Intersecciones señalizadas: Agentes y semáforos",
    section_title_ru: "3. Обозначенные перекрестки: Регулировщики и светофоры",
    source_text_es: "Los conductores que se aproximen a una intersección regulada por agentes de la circulación deberán obedecer inmediatamente sus señales, que prevalecen sobre cualquier otra norma o señal. Ante semáforos, la luz roja y la amarilla no intermitente obligan a detenerse antes de la línea o del semáforo.",
    translation_ru: "Водители, приближающиеся к перекрестку, регулируемому сотрудниками дорожной полиции (регулировщиками), обязаны немедленно подчиняться их сигналам, которые превалируют над любыми другими знаками и правилами. Перед светофорами красный свет и желтый немигающий сигнал обязывают остановиться перед стоп-линией или светофором.",
    linguistic_breakdown: {
      syntax_pattern: "Oración preceptiva escalonada que consagra la cúspide de la jerarquía normativa de las señales (Agentes > Semáforos).",
      deontic_modality: "OBLIGACIÓN DE ACATAMIENTO JERÁRQUICO INMEDIATO",
      modality_marker: "deberán obedecer inmediatamente sus señales, prevalecen sobre cualquier otra, obligan a detenerse",
      subject_target: "Todos los conductores que acceden a cruces regulados",
      scope_categories: ["Jerarquía de señales", "Agentes de tráfico", "Semáforos"],
      action_predicate: "Detención o paso condicionado a la indicación del agente o fase semafórica",
      conditions_exceptions: "La luz amarilla no intermitente permite pasar ÚNICAMENTE si cuando se enciende el vehículo está tan cerca que no puede detenerse con suficiente seguridad",
      legal_consequences: "Desobedecer la señal de un agente es infracción muy grave (multa y retirada de puntos)"
    },
    key_vocabulary: [
      { term: "agente de la circulación", pos: "sustantivo + locución", translation_ru: "регулировщик / дорожный полицейский", note: "Наивысший приоритет над светофорами и знаками" },
      { term: "luz amarilla no intermitente", pos: "sustantivo + adjetivos", translation_ru: "желтый постоянный (немигающий) сигнал", note: "Обязывает остановиться так же, как красный (кроме экстренного торможения)" },
      { term: "prevalecer sobre cualquier otra señal", pos: "locución verbal", translation_ru: "превалировать над любым другим знаком", note: "Принцип иерархии сигналов" }
    ]
  },
  {
    id: "T06_S10",
    section_num: 3,
    section_title_es: "3. Señales de prioridad: R-3 y familia P-1",
    section_title_ru: "3. Знаки приоритета: Главная дорога (R-3) и серия P-1",
    source_text_es: "Los conductores de los vehículos que circulen por una vía señalizada con la señal de calzada con prioridad (R-3) o que se aproximen a una intersección con señal de peligro con prioridad (señales P-1, P-1a, P-1b, P-1c, P-1d), tendrán prioridad de paso sobre los vehículos que circulen por la otra vía o procedan de ella.",
    translation_ru: "Водители транспортных средств, движущихся по дороге, обозначенной знаком 'Главная дорога' (R-3), либо приближающихся к перекрестку со знаком предупреждения с приоритетом (знаки серии P-1 с толстой центральной полосой), имеют право преимущественного проезда перед транспортными средствами, движущимися по пересекаемой дороге.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva de otorgamiento explícito de prioridad ('tendrán prioridad de paso sobre los que circulen por la otra vía').",
      deontic_modality: "CONCESIÓN POSITIVA DE PREFERENCIA DE PASO",
      modality_marker: "tendrán prioridad de paso sobre los vehículos que circulen por otra vía",
      subject_target: "Conductores que transitan por el eje principal señalizado",
      scope_categories: ["Señales de prioridad", "R-3", "P-1", "Calzada con prioridad"],
      action_predicate: "Cruce prioritario manteniendo la vigilancia preventiva",
      conditions_exceptions: "El conductor con prioridad debe cerciorarse de que los vehículos transversales van a respetar efectivamente su preferencia",
      legal_consequences: "En caso de colisión, la responsabilidad recae en el conductor de la vía secundaria que no cedió el paso"
    },
    key_vocabulary: [
      { term: "calzada con prioridad (R-3)", pos: "sustantivo técnico", translation_ru: "главная дорога (ромб с желтым центром)", note: "Предоставляет приоритет на всех перекрестках до знака R-4" },
      { term: "intersección con prioridad (P-1)", pos: "sustantivo técnico", translation_ru: "перекресток с второстепенной дорогой (знак P-1)", note: "Треугольный знак с широкой стрелкой и узкими боковыми ветками" },
      { term: "vía secundaria o transversal", pos: "sustantivo + adjetivo", translation_ru: "второстепенная / пересекающая дорога", note: "Обязана уступить дорогу" }
    ]
  },
  {
    id: "T06_S11",
    section_num: 3,
    section_title_es: "3. Señal P-2: Intersección con prioridad de la derecha",
    section_title_ru: "3. Знак P-2: Опасный перекресток с приоритетом справа",
    source_text_es: "La señal triangular de peligro P-2 (cruz de San Andrés negra sobre fondo blanco) indica la proximidad de una intersección en la que rige la regla general de prioridad de paso para los vehículos que vengan por la derecha.",
    translation_ru: "Предупреждающий треугольный знак P-2 (черный крест на белом фоне) предупреждает о приближении к перекрестку, на котором действует общее правило приоритета транспортных средств, приближающихся справа.",
    linguistic_breakdown: {
      syntax_pattern: "Oración declarativa de tipología de señalización preventiva ('indica la proximidad de una intersección en la que rige la regla general...').",
      deontic_modality: "ADVERTENCIA NORMATIVA DE APLICACIÓN DE LA REGLA GENERAL",
      modality_marker: "indica peligro por la proximidad de una intersección donde tienen prioridad los de la derecha",
      subject_target: "Todos los conductores que avistan la señal P-2",
      scope_categories: ["Señal P-2", "Peligro", "Prioridad por la derecha"],
      action_predicate: "Moderación de marcha y preparación para ceder el paso a la derecha",
      conditions_exceptions: "TRAMPA FRECUENTE DGT: Muchos alumnos creen que la señal P-2 da prioridad. ¡Al revés! Recuerda que debes ceder el paso a quien venga por tu DERECHA",
      legal_consequences: "No ceder el paso al vehículo de la derecha tras rebasar la señal P-2 constituye infracción grave"
    },
    key_vocabulary: [
      { term: "señal P-2", pos: "sustantivo técnico", translation_ru: "знак P-2 (крест в треугольнике)", note: "Ловушка: означает помеху справа! Ты обязан уступить правому!" },
      { term: "cruz de prioridad de la derecha", pos: "sustantivo + locución", translation_ru: "крест приоритета справа", note: "Символ действия общего правила без знаков" },
      { term: "peligro por cruce no prioritario", pos: "locución sustantiva", translation_ru: "опасность равнозначного перекрестка", note: "Требует повышенной бдительности" }
    ]
  },
  {
    id: "T06_S12",
    section_num: 3,
    section_title_es: "3. Señales de Ceda el Paso (R-1) y STOP (R-2)",
    section_title_ru: "3. Знаки Ceda el Paso (R-1) и STOP (R-2): Различия",
    source_text_es: "En las intersecciones señalizadas con Ceda el Paso (R-1) o STOP (R-2), los conductores deben ceder el paso a los vehículos que circulen por la vía preferente desde ambos lados. En la señal de STOP, la detención del vehículo es SIEMPRE obligatoria, aunque no se aproxime ningún vehículo, debiendo realizarse ante la línea de detención o inmediatamente antes de la intersección.",
    translation_ru: "На перекрестках, обозначенных знаками 'Уступи дорогу' (R-1) или 'STOP' (R-2), водители обязаны уступить дорогу ТС, движущимся по главной дороге с обоих направлений. Перед знаком STOP остановка транспортного средства ВСЕГДА обязательна, даже если на горизонте нет ни одной машины; остановка должна производиться перед стоп-линией или непосредственно перед перекрестком.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva contrastiva con cuantificador universal absoluto y condición incondicional ('detención es SIEMPRE obligatoria, aunque no se aproxime ningún vehículo').",
      deontic_modality: "OBLIGACIÓN TAXATIVA ABSOLUTA DE DETENCIÓN FÍSICA (STOP)",
      modality_marker: "deben ceder el paso desde ambos lados, es siempre obligatoria, aunque no se aproxime ninguno",
      subject_target: "Todos los conductores que encuentran la señal R-1 o R-2",
      scope_categories: ["Señal STOP", "Ceda el paso", "Línea de detención"],
      action_predicate: "Inmovilización a velocidad 0 km/h (STOP) frente a deceleración condicional (Ceda)",
      conditions_exceptions: "Si en el STOP no hay visibilidad desde la línea, debe realizarse una segunda detención donde se tenga visibilidad completa",
      legal_consequences: "Saltarse un STOP sin detenerse totalmente conlleva 200€ de multa и retirada de 4 puntos"
    },
    key_vocabulary: [
      { term: "señal STOP (R-2)", pos: "sustantivo técnico", translation_ru: "знак STOP (R-2, восьмигранник)", note: "Остановка обязательна ВСЕГДА, даже если дорога пустая" },
      { term: "señal Ceda el Paso (R-1)", pos: "sustantivo técnico", translation_ru: "знак Уступи дорогу (R-1, перевернутый треугольник)", note: "Остановка нужна ТОЛЬКО если едет другое ТС" },
      { term: "línea de detención", pos: "sustantivo + locución", translation_ru: "стоп-линия", note: "Место обязательной остановки перед знаком STOP" }
    ]
  },
  {
    id: "T06_S13",
    section_num: 4,
    section_title_es: "4. Peatones: Regla general y prioridad en pasos y aceras",
    section_title_ru: "4. Пешеходы: Общее правило и приоритет на переходах и тротуарах",
    source_text_es: "Como norma general, los conductores tienen prioridad de paso respecto de los peatones. Sin embargo, los peatones tienen preferencia absoluta en los pasos para peatones debidamente señalizados, en las aceras y en las demás zonas peatonales.",
    translation_ru: "По общему правилу водители транспортных средств имеют преимущество перед пешеходами. Однако пешеходы пользуются абсолютным приоритетом на должным образом обозначенных пешеходных переходах, на тротуарах и в остальных пешеходных зонах.",
    linguistic_breakdown: {
      syntax_pattern: "Oración adversativa binaria ('Como norma general... Sin embargo, los peatones tienen preferencia absoluta en...').",
      deontic_modality: "REGLA GENERAL CON EXCEPCIÓN ESPACIAL ABSOLUTA",
      modality_marker: "tienen prioridad respecto de los peatones, tienen preferencia absoluta en pasos y aceras",
      subject_target: "Conductores y peatones",
      scope_categories: ["Peatones", "Pasos de peatones", "Zonas peatonales"],
      action_predicate: "Detención obligatoria para permitir el cruce seguro del peatón",
      conditions_exceptions: "En los pasos de peatones regulados por semáforo, rige la indicación lumínica",
      legal_consequences: "No ceder el paso a un peatón en un paso de peatones conlleva 200€ y 4 puntos de detracción"
    },
    key_vocabulary: [
      { term: "paso para peatones", pos: "sustantivo + locución", translation_ru: "пешеходный переход (зебра)", note: "Безусловный приоритет пешеходов" },
      { term: "zona peatonal", pos: "sustantivo + adjetivo", translation_ru: "пешеходная зона", note: "Пространство, зарезервированное для пешеходов" },
      { term: "preferencia absoluta", pos: "sustantivo + adjetivo", translation_ru: "абсолютное преимущество", note: "Водитель обязан остановиться и пропустить" }
    ]
  },
  {
    id: "T06_S14",
    section_num: 4,
    section_title_es: "4. Peatones: Prioridad en giros a otra vía y paradas de autobús",
    section_title_ru: "4. Пешеходы: Приоритет при повороте на другую улицу и у остановок автобуса",
    source_text_es: "Los conductores deben ceder el paso a los peatones: 1) cuando vayan a girar con su vehículo para entrar en otra vía y haya peatones cruzándola, aunque no exista paso señalizado para éstos, y 2) cuando los peatones vayan a subir o hayan bajado de un autobús en una parada señalizada, encontrándose entre el vehículo y la zona peatonal más próxima.",
    translation_ru: "Водители обязаны уступить дорогу пешеходам: 1) когда они поворачивают на автомобиле для въезда на другую дорогу/улицу и пешеходы переходят ее, даже если там нет обозначенного пешеходного перехода, и 2) когда пешеходы садятся или выходят из рейсового автобуса на обозначенной остановке, находясь между автобусом и ближайшим тротуаром/посадочной площадкой.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva distributiva con dos hipótesis legales de protección reforzada ('1) cuando vayan a girar... aunque no exista paso; 2) cuando vayan a subir o hayan bajado...').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE PROTECCIÓN CIRCUNSTANCIAL",
      modality_marker: "deben ceder el paso a los peatones cuando vayan a girar aunque no exista paso",
      subject_target: "Todos los conductores que efectúan giros o pasan junto a paradas de autobús",
      scope_categories: ["Giros", "Peatones cruzando", "Paradas de autobús", "Protección peatonal"],
      action_predicate: "Frenado o detención total para franquear el paso a los peatones en la calzada a la que se accede",
      conditions_exceptions: "REGLA DE ORO / TRAMPA DGT: Al girar a otra calle, el peatón tiene prioridad SIEMPRE, ¡incluso si no hay líneas de paso de peatones pintadas!",
      legal_consequences: "Atropello en maniobra de giro se califica de imprudencia grave con imputación directa al conductor"
    },
    key_vocabulary: [
      { term: "girar para entrar en otra vía", pos: "locución verbal", translation_ru: "поворачивать для въезда на другую улицу", note: "Обязан уступить пешеходам, даже если зебры нет!" },
      { term: "aunque no exista paso", pos: "conjunción concesiva", translation_ru: "даже если нет пешеходного перехода", note: "Любимая ловушка экзаменационных билетов" },
      { term: "viajeros subiendo o bajando de autobús", pos: "sustantivo + locución", translation_ru: "пассажиры, входящие или выходящие из автобуса", note: "Имеют приоритет при переходе к тротуару" }
    ]
  },
  {
    id: "T06_S15",
    section_num: 4,
    section_title_es: "4. Peatones: Tropas en formación, filas escolares y comitivas",
    section_title_ru: "4. Пешеходы: Воинские колонны, группы школьников и процессии",
    source_text_es: "Los conductores tienen la obligación de ceder el paso a las tropas en formación, a las filas escolares y a las comitivas organizadas que circulen o crucen por la vía pública.",
    translation_ru: "Водители обязаны уступать дорогу организованным воинским колоннам (tropas en formación), организованным группам школьников (filas escolares) и процессиям (comitivas organizadas), движущимся по дороге или пересекающим ее.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva enumerativa de grupos de peatones organizados bajo tutela especial.",
      deontic_modality: "OBLIGACIÓN DE RESPETO A COMITIVAS Y GRUPOS ORGANIZADOS",
      modality_marker: "tienen la obligación de ceder el paso a las tropas en formación, filas escolares...",
      subject_target: "Todos los conductores",
      scope_categories: ["Colectivos organizados", "Filas escolares", "Seguridad infantil"],
      action_predicate: "Interrupción de la marcha y prohibición de cortar o atravesar la comitiva",
      conditions_exceptions: "Está terminantemente prohibido cruzar a través de una columna militar o fila escolar",
      legal_consequences: "Infracción grave de circulación y riesgo agravado de atropello múltiple"
    },
    key_vocabulary: [
      { term: "tropas en formación", pos: "sustantivo + locución", translation_ru: "воинские колонны / строй солдат", note: "Имеют преимущество при движении группой" },
      { term: "filas escolares", pos: "sustantivo + adjetivo", translation_ru: "колонны школьников (детей)", note: "Особая защита детей, запрещено разрывать строй" },
      { term: "comitiva organizada", pos: "sustantivo + adjetivo", translation_ru: "организованная процессия / шествие", note: "Похоронные процессии, праздничные шествия" }
    ]
  },
  {
    id: "T06_S16",
    section_num: 4,
    section_title_es: "4. Animales: Cañadas debidamente señalizadas",
    section_title_ru: "4. Животные: Скотопрогонные пути (Cañadas) со знаками",
    source_text_es: "Como norma general, los vehículos tienen preferencia de paso respecto a los animales. Tienen preferencia los animales únicamente: 1) en las cañadas debidamente señalizadas con la señal de paso de animales domésticos y el panel complementario con la inscripción 'CAÑADA', 2) cuando los vehículos giren para entrar en otra vía y haya animales cruzándola, y 3) cuando el vehículo cruce un arcén transitado por animales que no dispongan de cañada.",
    translation_ru: "По общему правилу транспортные средства пользуются преимуществом перед животными. Животные имеют преимущество исключительно в 3 случаях: 1) на специальных скотопрогонных путях (cañadas), должным образом обозначенных знаком P-23 с дополнительной табличкой 'CAÑADA', 2) когда автомобиль поворачивает на другую дорогу и животные переходят ее, и 3) когда автомобиль пересекает обочину, по которой идут животные при отсутствии cañada.",
    linguistic_breakdown: {
      syntax_pattern: "Oración restrictiva estricta con adverbio de exclusividad ('Tienen preferencia los animales únicamente: 1, 2, 3').",
      deontic_modality: "RÉGIMEN GENERAL DE PRIORIDAD VEHICULAR CON TRES EXCEPCIONES TASADAS",
      modality_marker: "tienen preferencia únicamente en las cañadas debidamente señalizadas",
      subject_target: "Conductores y pastores/conductores de ganado",
      scope_categories: ["Animales", "Cañadas", "Ganado", "Paso de animales"],
      action_predicate: "Detención obligatoria ante cañada señalizada o en maniobras de giro",
      conditions_exceptions: "REGLA TRAMPA DGT: La señal P-23 (paso de animales domésticos) por sí sola NO da prioridad a los animales; para que tengan prioridad debe llevar debajo el panel 'CAÑADA'",
      legal_consequences: "Atropello de ganado en cañada señalizada hace responsable económicamente al conductor"
    },
    key_vocabulary: [
      { term: "cañada debidamente señalizada", pos: "sustantivo + locución", translation_ru: "обозначенный скотопрогонный путь (каньяда)", note: "Знак P-23 + табличка CAÑADA дают приоритет животным" },
      { term: "panel complementario CAÑADA", pos: "sustantivo + locución", translation_ru: "табличка CAÑADA", note: "Без этой таблички животные приоритета НЕ имеют!" },
      { term: "paso de animales domésticos (P-23)", pos: "sustantivo técnico", translation_ru: "знак P-23 (корова в треугольнике)", note: "Предупреждает об опасности, но сам по себе приоритета скоту не дает" }
    ]
  },
  {
    id: "T06_S17",
    section_num: 5,
    section_title_es: "5. Ciclistas en grupo: Principio de la unidad móvil",
    section_title_ru: "5. Группа велосипедистов: Принцип единой подвижной единицы",
    source_text_es: "Cuando los conductores de bicicletas circulen en grupo, serán considerados como una única unidad móvil a los efectos de la prioridad de paso. Cuando el primero de los ciclistas haya iniciado ya el cruce o haya entrado en una glorieta, todo el grupo tiene prioridad de paso sobre los vehículos de motor.",
    translation_ru: "Когда велосипедисты движутся в группе (пелотоне), они рассматриваются как единая неделимая подвижная единица в отношении правил приоритета проезда. Как только первый велосипедист из группы начал пересечение перекрестка или въехал на круговое движение (глориету), вся группа пользуется приоритетом перед механическими транспортными средствами.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva de ficción jurídica unitaria ('serán considerados como una única unidad móvil') con cláusula condicional de arrastre ('cuando el primero haya iniciado... todo el grupo tiene prioridad').",
      deontic_modality: "FICCIÓN JURÍDICA DE UNIDAD COLECTIVA PREVALENTE",
      modality_marker: "serán considerados como una única unidad móvil, todo el grupo tiene prioridad",
      subject_target: "Conductores de vehículos de motor y grupos de ciclistas",
      scope_categories: ["Ciclistas en grupo", "Unidad móvil", "Glorietas", "Intersecciones"],
      action_predicate: "Espera y cesión del paso a TODOS los componentes del grupo ciclista hasta que pase el último",
      conditions_exceptions: "Está terminantemente prohibido cortar el pelotón ciclista o cruzarse entre los ciclistas",
      legal_consequences: "Interferir en el paso del grupo ciclista tras haber entrado el primero es infracción grave"
    },
    key_vocabulary: [
      { term: "única unidad móvil", pos: "sustantivo + locución", translation_ru: "единая подвижная единица", note: "Группа велосипедистов приравнивается к одному большому ТС" },
      { term: "cuando el primero haya entrado", pos: "locución condicional", translation_ru: "как только первый въехал на перекресток", note: "Приоритет автоматически получает вся группа до последнего велосипедиста" },
      { term: "pelotón ciclista", pos: "sustantivo", translation_ru: "пелотон / группа велосипедистов", note: "Запрещено вклиниваться внутрь группы" }
    ]
  },
  {
    id: "T06_S18",
    section_num: 5,
    section_title_es: "5. Ciclistas: Prioridad en carril bici, paso ciclista y arcén",
    section_title_ru: "5. Велосипедисты: Приоритет на велодорожках, велопереездах и обочинах",
    source_text_es: "Los ciclistas tienen prioridad de paso respecto a los vehículos de motor cuando circulen por un carril bici, por un paso para ciclistas debidamente señalizado o por el arcén debidamente señalizado.",
    translation_ru: "Велосипедисты пользуются преимуществом перед механическими транспортными средствами, когда они движутся по велосипедной полосе (carril bici), по обозначенному велосипедному переезду (paso para ciclistas) либо по специально обозначенной обочине.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva de derecho de paso exclusivo en infraestructura ciclista segregada o señalizada.",
      deontic_modality: "PREFERENCIA LEGAL DE INFRAESTRUCTURA CICLISTA",
      modality_marker: "tienen prioridad de paso respecto a los vehículos de motor cuando circulen por...",
      subject_target: "Ciclistas y conductores de vehículos de motor",
      scope_categories: ["Infraestructura ciclista", "Carril bici", "Paso para ciclistas"],
      action_predicate: "Cesión obligatoria del paso al ciclista que transita por su vía reservada",
      conditions_exceptions: "En pasos para ciclistas (marcas de líneas discontinuas dobles), los ciclistas no necesitan bajarse de la bicicleta (a diferencia del paso de peatones ordinario)",
      legal_consequences: "Arrollar a un ciclista en un paso ciclista acarrea máxima responsabilidad civil y penal"
    },
    key_vocabulary: [
      { term: "paso para ciclistas", pos: "sustantivo + locución", translation_ru: "велосипедный переезд", note: "Разметка из двух параллельных прерывистых линий: велосипедист едет верхом с приоритетом" },
      { term: "carril bici", pos: "sustantivo compuesto", translation_ru: "велосипедная полоса / дорожка", note: "Имеет приоритет перед автомобилями" },
      { term: "arcén señalizado", pos: "sustantivo + participio", translation_ru: "обозначенная обочина", note: "Пространство приоритетного движения велосипедов" }
    ]
  },
  {
    id: "T06_S19",
    section_num: 5,
    section_title_es: "5. Ciclistas: Prioridad ante giro de vehículo de motor",
    section_title_ru: "5. Велосипедисты: Приоритет при повороте автомобиля на другую дорогу",
    source_text_es: "Los conductores de vehículos de motor deberán ceder el paso a los ciclistas cuando, para entrar en otra vía, giren a derecha o izquierda en los supuestos permitidos y haya un ciclista en sus proximidades.",
    translation_ru: "Водители механических транспортных средств обязаны уступать дорогу велосипедистам, когда они совершают поворот направо или налево для въезда на другую дорогу (в разрешенных случаях), и поблизости находится велосипедист.",
    linguistic_breakdown: {
      syntax_pattern: "Oración preceptiva con subordinada condicional circunstancial ('cuando para entrar en otra vía giren... y haya un ciclista en sus proximidades').",
      deontic_modality: "OBLIGACIÓN PREVENTIVA DE CESIÓN EN MANIOBRAS DE GIRO",
      modality_marker: "deberán ceder el paso a los ciclistas cuando giren y haya un ciclista",
      subject_target: "Conductores de vehículos a motor que ejecutan giros transversales",
      scope_categories: ["Giros", "Ciclistas en proximidad", "Puntos ciegos"],
      action_predicate: "Verificación obligatoria de retrovisores y detención previa antes de cortar la trayectoria del ciclista",
      conditions_exceptions: "Aplica tanto si el ciclista circula en el mismo sentido como en sentido contrario en la vía a la que se accede",
      legal_consequences: "Cortar el paso a un ciclista al doblar la esquina constituye falta grave contra la seguridad vial"
    },
    key_vocabulary: [
      { term: "ciclista en sus proximidades", pos: "sustantivo + locución", translation_ru: "велосипедист поблизости", note: "Критерий обязательной уступки при любом повороте" },
      { term: "cortar la trayectoria", pos: "locución verbal", translation_ru: "подрезать / пересекать траекторию", note: "Типичная опасная авария при повороте направо" },
      { term: "giro a la derecha o izquierda", pos: "sustantivo + locución", translation_ru: "поворот направо или налево", note: "Маневр с потерей приоритета перед велосипедистами" }
    ]
  },
  {
    id: "T06_S20",
    section_num: 6,
    section_title_es: "6. Vehículos prioritarios: Régimen especial y señal V-1",
    section_title_ru: "6. Приоритетные ТС: Специальный режим и синий маячок V-1",
    source_text_es: "Los vehículos de servicios de urgencia (policía, extinción de incendios, protección civil y asistencia sanitaria) tendrán prioridad de paso sobre los demás vehículos cuando se hallen en servicio urgente. Lo advertirán mediante la señal luminosa V-1 de color azul y el avisador acústico especial. Podrán circular por encima de los límites de velocidad y no cumplir otras normas, pero harán uso ponderado de su régimen y cuidarán de no vulnerar la prioridad en intersecciones o semáforos sin antes cerciorarse de que no existe riesgo.",
    translation_ru: "Транспортные средства оперативных служб (полиция, пожарная охрана, гражданская оборона и скорая медицинская помощь) имеют преимущество перед остальными ТС, когда они выполняют неотложное служебное задание. Они обязаны предупреждать об этом с помощью синего проблескового маячка (сигнал V-1) и специального звукового сигнала (сирены). Они вправе превышать лимиты скорости и отступать от других правил, но обязаны пользоваться своим спецрежимом осмотрительно и не нарушать приоритет на перекрестках или светофорах без предварительной проверки отсутствия опасности.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva de privilegio excepcional coordinada con mandato deontológico de cautela reforzada ('harán uso ponderado... cuidarán de no vulnerar... sin antes cerciorarse').",
      deontic_modality: "HABILITACIÓN EXCEPCIONAL CON DEBER DE CAUTELA REFORZADA",
      modality_marker: "tendrán prioridad, podrán circular por encima, cuidarán de no vulnerar sin antes cerciorarse",
      subject_target: "Conductores de vehículos prioritarios",
      scope_categories: ["Vehículos prioritarios", "Señal V-1", "Servicio urgente"],
      action_predicate: "Uso simultáneo de luces y sirena y franqueo cauteloso de cruces con semáforo en rojo",
      conditions_exceptions: "Pueden apagar el sonido de noche para no perturbar si no compromete la seguridad, manteniendo sólo la luz azul V-1",
      legal_consequences: "Los conductores de ambulancias o policía responden por imprudencia si provocan un accidente al saltarse un cruce a ciegas"
    },
    key_vocabulary: [
      { term: "vehículo prioritario", pos: "sustantivo + adjetivo", translation_ru: "приоритетное транспортное средство (спецтранспорт)", note: "Полиция, пожарные, скорая помощь, гражданская оборона" },
      { term: "señal luminosa V-1 (azul)", pos: "sustantivo técnico", translation_ru: "синий проблесковый маячок V-1", note: "С 2018 года синий цвет обязателен для ВСЕХ экстренных служб (включая скорые)" },
      { term: "uso ponderado del régimen especial", pos: "sustantivo + locución", translation_ru: "взвешенное/осмотрительное использование спецрежима", note: "Обязанность не создавать слепой опасности на красном сигнале" }
    ]
  },
  {
    id: "T06_S21",
    section_num: 6,
    section_title_es: "6. Conductores ordinarios ante vehículos prioritarios",
    section_title_ru: "6. Обычные водители при приближении спецтранспорта",
    source_text_es: "Tan pronto como perciban las señales especiales (luz V-1 azul o sirena), los demás conductores deberán adoptar las medidas adecuadas para facilitar el paso al vehículo prioritario, apartándose normalmente hacia su derecha o deteniéndose si fuera preciso.",
    translation_ru: "Как только водители заметят специальные сигналы (синий маячок V-1 или сирену), они обязаны немедленно принять меры для облегчения проезда приоритетного ТС, как правило, сместившись вправо или остановившись при необходимости.",
    linguistic_breakdown: {
      syntax_pattern: "Oración temporal condicional de respuesta refleja obligatoria ('Tan pronto como perciban... deberán adoptar las medidas... apartándose hacia su derecha').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE FACILITACIÓN Y DESPEJE DE VÍA",
      modality_marker: "tan pronto como perciban, deberán adoptar las medidas adecuadas, apartándose hacia su derecha",
      subject_target: "Todos los conductores que circulan en la trayectoria del prioritario",
      scope_categories: ["Facilitación de paso", "Emergencias", "Despeje de carril"],
      action_predicate: "Desplazamiento lateral ordenado hacia el borde derecho (o apertura de pasillo de emergencia en retenciones)",
      conditions_exceptions: "En autopistas saturadas: los del carril izquierdo se pegan a la izquierda, los del derecho a la derecha (pasillo de evacuación central)",
      legal_consequences: "Obstruir voluntariamente el paso a una ambulancia o coche de bomberos es infracción grave con multa"
    },
    key_vocabulary: [
      { term: "facilitar el paso", pos: "verbo + sustantivo", translation_ru: "облегчить/освободить проезд", note: "Сместиться вправо или остановиться" },
      { term: "apartarse hacia su derecha", pos: "locución verbal", translation_ru: "сместиться в правую сторону", note: "Стандартный маневр пропуска спецмашины" },
      { term: "pasillo de emergencia", pos: "sustantivo + locución", translation_ru: "аварийный коридор спасения", note: "Формируется между рядами при заторах" }
    ]
  },
  {
    id: "T06_S22",
    section_num: 6,
    section_title_es: "6. Señal de luz roja hacia adelante del vehículo policial",
    section_title_ru: "6. Красный маячок вперед от полицейской машины: Остановка",
    source_text_es: "Cuando un vehículo de policía que manifiesta su presencia se sitúa detrás de otro vehículo y activa un dispositivo de emisión de luz roja hacia adelante de forma intermitente o destellante, el conductor de éste deberá detenerlo con las debidas precauciones en el lado derecho, delante del vehículo policial, y permanecerá en el interior del vehículo siguiendo las instrucciones por megafonía.",
    translation_ru: "Когда полицейский автомобиль, обозначающий свое присутствие, пристраивается позади другого транспортного средства и включает устройство, излучающее красный прерывистый или проблесковый свет вперед, водитель обязан остановить свой автомобиль с соблюдением мер предосторожности на правой стороне дороги впереди полицейской машины, оставаться внутри салона и выполнять указания по громкой связи.",
    linguistic_breakdown: {
      syntax_pattern: "Oración temporal-condicional precisa con mandatos copulativos sucesivos ('deberá detenerlo... en el lado derecho, delante del vehículo policial, y permanecerá en su interior').",
      deontic_modality: "ORDEN POLICIAL TAXATIVA DE DETENCIÓN GUIADA",
      modality_marker: "deberá detenerlo en el lado derecho delante del vehículo policial y permanecerá en su interior",
      subject_target: "Conductor del vehículo requerido por la policía",
      scope_categories: ["Control policial", "Luz roja hacia adelante", "Señales de agentes"],
      action_predicate: "Detención en el margen derecho e inmovilidad de ocupantes en el habitáculo",
      conditions_exceptions: "REGLA DE SEGURIDAD DGT: Está prohibido bajarse del vehículo por iniciativa propia hacia los agentes; se debe esperar sentados con el motor apagado",
      legal_consequences: "Desobedecer la orden de alto policial con luz roja constituye delito de desobediencia grave a la autoridad"
    },
    key_vocabulary: [
      { term: "luz roja hacia adelante", pos: "sustantivo + locución", translation_ru: "красный свет вперед (от полиции)", note: "Приказ остановиться перед полицейской машиной на правой обочине!" },
      { term: "delante del vehículo policial", pos: "locución adverbial", translation_ru: "впереди полицейского автомобиля", note: "Парковаться нужно перед машиной полиции, а не позади нее" },
      { term: "permanecer en su interior", pos: "verbo + locución", translation_ru: "оставаться внутри автомобиля", note: "Категорически запрещено выходить из машины без команды" }
    ]
  },
  {
    id: "T06_S23",
    section_num: 6,
    section_title_es: "6. Vehículo particular en servicio urgente de emergencia",
    section_title_ru: "6. Частный автомобиль в экстренной ситуации (перевозка больного)",
    source_text_es: "Si por causa de gravedad extrema el conductor de un vehículo particular se ve forzado a realizar un servicio urgente (traslado urgente de un herido grave al hospital), advertirá su situación mediante el claxon de forma intermitente, las luces de emergencia o agitando un pañuelo. En todo caso deberá respetar rigurosamente las normas de circulación, especialmente la prioridad en las intersecciones y las indicaciones de los semáforos.",
    translation_ru: "Если в силу крайней необходимости водитель частного легкового автомобиля вынужден выполнять неотложную поездку (срочная доставка тяжелораненого в больницу), он обязан предупреждать о своем положении прерывистыми звуковыми сигналами клаксона, аварийной сигнализацией либо размахивая платком из окна. При этом он обязан строго соблюдать все правила движения, особенно приоритет на перекрестках и сигналы светофоров.",
    linguistic_breakdown: {
      syntax_pattern: "Oración condicional con advertencia instrumental acumulativa ('utilizando claxon intermitente, luz de emergencia o agitando un pañuelo') complementada con mandato restrictivo inquebrantable ('En todo caso deberá respetar rigurosamente las normas de circulación').",
      deontic_modality: "TOLERANCIA DE PREAVISO CON OBLIGACIÓN ESTRICTA DE LEGALIDAD",
      modality_marker: "procurará advertir la especial situación, en todo caso deberá respetar las normas",
      subject_target: "Conductor particular en situación de urgencia vital",
      scope_categories: ["Emergencias particulares", "Claxon intermitente", "Pañuelo por la ventanilla"],
      action_predicate: "Petición de paso cooperativa sin vulneración de semáforos en rojo ni invasión de cruces",
      conditions_exceptions: "REGLA DE ORO / TRAMPA DGT: Un coche particular con un pañuelo NO se convierte en un vehículo prioritario; ¡NO tiene derecho a saltarse semáforos en rojo ni señales de STOP!",
      legal_consequences: "Saltarse un semáforo en rojo con un enfermo en coche particular es ilegal y punible si genera peligro"
    },
    key_vocabulary: [
      { term: "pañuelo por la ventanilla", pos: "sustantivo + locución", translation_ru: "платок в окне (сигнал срочной помощи)", note: "Предупреждает о беде, но НЕ дает права нарушать ПДД!" },
      { term: "avisador acústico intermitente", pos: "sustantivo + adjetivo", translation_ru: "прерывистый звуковой сигнал", note: "Разрешен в городе только в исключительных случаях спасения жизни" },
      { term: "respetar las normas en todo caso", pos: "locución verbal", translation_ru: "соблюдать правила в любом случае", note: "Частный автомобиль не имеет права проезжать на красный свет" }
    ]
  },
  {
    id: "T06_S24",
    section_num: 7,
    section_title_es: "7. Vehículos de auxilio en vías públicas (grúas de rescate)",
    section_title_ru: "7. Автомобили техпомощи и эвакуаторы на дорогах",
    source_text_es: "Los vehículos de auxilio en vías públicas que desarrollen una operación comunicada a la autoridad de tráfico tendrán preferencia de paso y podrán parar o estacionar en la calzada o arcén para realizar el rescate, garantizando la seguridad. En misión de acceso usarán señal luminosa (V-2/V-1) y en rescate únicamente señal luminosa, estando el avisador acústico restringido a supuestos excepcionales en poblado.",
    translation_ru: "Транспортные средства техпомощи и эвакуации (grúas), выполняющие спасательную операцию, согласованную с дорожными властями, пользуются преимуществом в движении и имеют право совершать остановку и стоянку на проезжей части или обочине для проведения эвакуации при условии обеспечения безопасности. При следовании на вызов они используют световой спецсигнал, а при выполнении работ — только световой сигнал; применение сирены в населенных пунктах носит исключительно редкий характер.",
    linguistic_breakdown: {
      syntax_pattern: "Oración atributiva compleja de régimen operacional de rescate con condiciones cumulativas de señalización diferenciada.",
      deontic_modality: "HABILITACIÓN OPERATIVA ESPECIAL DE AUXILIO",
      modality_marker: "tendrán preferencia de paso, podrán parar y estacionar, únicamente harán uso de señal luminosa",
      subject_target: "Conductores de grúas y vehículos de asistencia en carretera",
      scope_categories: ["Auxilio en vía pública", "Grúas", "Rescate de vehículos"],
      action_predicate: "Ocupación segura de la vía pública y señalización preventiva del escenario de auxilio",
      conditions_exceptions: "Los demás conductores deben reducir la velocidad y dejar al menos 1,5 metros de separación lateral al rebasar una grúa trabajando en el arcén",
      legal_consequences: "Embestir a un operario o grúa de auxilio conlleva penas agravadas por imprudencia grave"
    },
    key_vocabulary: [
      { term: "vehículo de auxilio en vía pública", pos: "sustantivo + locución", translation_ru: "автомобиль техпомощи / эвакуатор", note: "Имеет право останавливаться на автостраде для спасения ТС" },
      { term: "operación de auxilio comunicada", pos: "sustantivo + participio", translation_ru: "согласованная спасательная операция", note: "Требует передачи данных в платформу DGT 3.0" },
      { term: "separación lateral de 1,5 metros", pos: "sustantivo + numeral", translation_ru: "боковой интервал 1,5 метра", note: "Обязателен при объезде стоящей на обочине техпомощи" }
    ]
  },
  {
    id: "T06_S25",
    section_num: 8,
    section_title_es: "8. Estrechamientos señalizados: Señales R-5 y R-6",
    section_title_ru: "8. Обозначенные сужения дороги: Знаки R-5 и R-6",
    source_text_es: "En los tramos estrechos donde no sea posible el cruce simultáneo, la señal redonda R-5 (fondo blanco, flecha derecha roja y flecha izquierda negra) prohíbe el paso mientras no se pueda cruzar sin obligar a los que vengan en sentido contrario a detenerse (prioridad al sentido contrario). La señal cuadrada R-6 (fondo azul, flecha blanca hacia arriba) otorga prioridad de paso respecto al sentido contrario.",
    translation_ru: "На узких участках дороги, где невозможен одновременный разъезд встречных ТС, круглый знак R-5 (белый круг с красной стрелкой вправо и черной влево) запрещает проезд, если это вынудит встречные ТС остановиться (приоритет встречного направления). Квадратный синий знак R-6 (белая стрелка вверх) предоставляет приоритет по отношению к встречному транспорту.",
    linguistic_breakdown: {
      syntax_pattern: "Oraciones atributivas coordinadas antitéticas que regulan el par de señales vinculadas de estrechamiento (R-5 prohibitiva vs. R-6 habilitadora).",
      deontic_modality: "PROHIBICIÓN CORRELATIVA Y ATRIBUCIÓN DE PRIORIDAD",
      modality_marker: "prohíbe el paso mientras no se pueda cruzar, otorga prioridad de paso",
      subject_target: "Conductores que encaran un estrechamiento señalizado",
      scope_categories: ["Estrechamientos", "Señal R-5", "Señal R-6", "Prioridad en paso estrecho"],
      action_predicate: "Detención en el lado del signo R-5 y paso preferente en el lado del signo R-6",
      conditions_exceptions: "REGLA VISUAL DGT: Flecha roja en círculo = NO tienes prioridad, debes ceder. Flecha blanca en cuadrado = SÍ tienes prioridad.",
      legal_consequences: "Obligar a frenar al vehículo preferente en estrechamiento regulado por R-5 es infracción grave"
    },
    key_vocabulary: [
      { term: "señal R-5 (prioridad al sentido contrario)", pos: "sustantivo técnico", translation_ru: "знак R-5 (уступи встречному, круглый с красной стрелкой)", note: "Ты обязан ждать и уступить встречному!" },
      { term: "señal R-6 (prioridad sobre sentido contrario)", pos: "sustantivo técnico", translation_ru: "знак R-6 (преимущество перед встречным, квадратный синий)", note: "У тебя преимущество проезда сужения" },
      { term: "flecha roja", pos: "sustantivo + adjetivo", translation_ru: "красная стрелка на знаке", note: "Символизирует запрет и обязанность уступить" }
    ]
  },
  {
    id: "T06_S26",
    section_num: 8,
    section_title_es: "8. Estrechamiento sin señalizar: Prioridad del que entró primero",
    section_title_ru: "8. Сужение без знаков: Приоритет первого въехавшего",
    source_text_es: "En los tramos estrechos donde no haya señalización expresa que regule la preferencia de paso, tendrá derecho de prioridad de paso el vehículo que hubiere entrado primero en el estrechamiento.",
    translation_ru: "На узких участках дороги, где нет специальных знаков приоритета, правом преимущественного проезда пользуется то транспортное средство, которое въехало в сужение первым.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva residual basada en la prioridad temporal cronológica ('tendrá derecho de prioridad el que hubiere entrado primero').",
      deontic_modality: "PREFERENCIA POR PRELACIÓN TEMPORAL EFECTIVA",
      modality_marker: "tendrá derecho de prioridad de paso el que hubiere entrado primero",
      subject_target: "Vehículos que se aproximan simultáneamente o sucesivamente a un tramo estrecho",
      scope_categories: ["Estrechamiento sin señalizar", "Entrada previa", "Regla de orden"],
      action_predicate: "Retroceso obligado del vehículo que entró en segundo lugar",
      conditions_exceptions: "Si no está claro quién entró primero (caso de duda simultánea), se aplica el orden de dificultad de maniobra",
      legal_consequences: "Obligar a dar marcha atrás a un vehículo que ya estaba dentro del estrechamiento es contrario a la norma"
    },
    key_vocabulary: [
      { term: "el que hubiere entrado primero", pos: "locución sustantiva temporal", translation_ru: "тот, кто въехал первым", note: "Главное базовое правило разъезда в узком месте без знаков!" },
      { term: "tramo estrecho sin señalizar", pos: "sustantivo + adjetivos", translation_ru: "узкий участок без знаков", note: "Разъезд двух машин невозможен" },
      { term: "dar marcha atrás", pos: "locución verbal", translation_ru: "сдавать назад", note: "Обязанность того, кто заехал позже" }
    ]
  },
  {
    id: "T06_S27",
    section_num: 8,
    section_title_es: "8. Orden de vehículos: Transportes especiales, conjuntos y tracción animal",
    section_title_ru: "8. Очередность ТС: Негабариты, автопоезда и гужевой транспорт",
    source_text_es: "En caso de duda sobre qué vehículo entró primero en un estrechamiento no señalizado, tendrá prioridad el vehículo con mayores dificultades de maniobra. En primer lugar tienen preferencia los vehículos especiales y transportes especiales que excedan de masas o dimensiones reglamentarias; en segundo lugar, los conjuntos de vehículos (excepto turismos con remolque hasta 750 kg); en tercer lugar, los vehículos de tracción animal; y en cuarto lugar, los turismos que arrastren remolque de hasta 750 kg y autocaravanas.",
    translation_ru: "В случае сомнений относительно того, кто въехал в нерегулируемое узкое место первым, приоритет имеет транспортное средство, испытывающее наибольшие трудности при маневрировании. Первое место в иерархии занимают спецтранспорт и негабариты, превышающие весогабаритные нормы; второе место — автопоезда и составы ТС (кроме легковых с легким прицепом); третье место — гужевой транспорт; четвертое место — легковые автомобили с легким прицепом до 750 кг и автодома.",
    linguistic_breakdown: {
      syntax_pattern: "Oración ordinal escalonada que regula las primeras 4 categorías del catálogo legal de dificultad de maniobra.",
      deontic_modality: "ORDEN DE PREFERENCIA LEGAL TAXATIVO",
      modality_marker: "tendrá prioridad el vehículo con mayores dificultades de maniobra, en primer lugar...",
      subject_target: "Vehículos pesados, conjuntos y carros",
      scope_categories: ["Orden de estrechamientos", "Dificultad de maniobra", "Conjuntos"],
      action_predicate: "Retroceso obligado del vehículo clasificado en posición inferior en la lista",
      conditions_exceptions: "REGLA TRAMPA DGT: Un turismo con remolque ligero (puesto 4) tiene preferencia sobre un autobús (puesto 5) o camión (puesto 6) porque dar marcha atrás con remolque es más difícil",
      legal_consequences: "El orden de la tabla es vinculante por sentencia firme en atestados de tráfico"
    },
    key_vocabulary: [
      { term: "mayores dificultades de maniobra", pos: "sustantivo + locución", translation_ru: "наибольшая сложность маневрирования", note: "Критерий приоритета при одновременном въезде" },
      { term: "conjunto de vehículos", pos: "sustantivo + locución", translation_ru: "состав ТС / автопоезд (фура с полуприцепом)", note: "Занимает 2-е место в списке, выше всех одиночных машин" },
      { term: "turismo con remolque ligero", pos: "sustantivo + locución", translation_ru: "легковой авто с легким прицепом", note: "4-е место: опережает автобус и грузовик!" }
    ]
  },
  {
    id: "T06_S28",
    section_num: 8,
    section_title_es: "8. Orden de vehículos: Autobuses, camiones y turismos",
    section_title_ru: "8. Очередность ТС: Автобусы, грузовики и легковые автомобили",
    source_text_es: "Siguiendo el orden de preferencia en estrechamientos sin señalizar: en quinto lugar tienen preferencia los autobuses (transporte colectivo de viajeros); en sexto lugar, los camiones, tractocamiones y furgones; y en séptimo lugar, los turismos, derivados de turismo y vehículos mixtos adaptables.",
    translation_ru: "Продолжая порядок приоритета в узких местах без знаков: на пятом месте находятся автобусы (пассажирский транспорт общего пользования); на шестом месте — грузовые автомобили, тягачи и фургоны; на седьмом месте — легковые автомобили, легковые фургоны (derivados) и грузопассажирские авто (mixtos).",
    linguistic_breakdown: {
      syntax_pattern: "Oración ordinal progresiva que define la prelación de los vehículos comerciales y de turismo (5. Autobús > 6. Camión > 7. Turismo).",
      deontic_modality: "ORDEN DE PRELACIÓN TAXATIVO INTERMEDIO",
      modality_marker: "en quinto lugar los autobuses, en sexto los camiones, en séptimo los turismos",
      subject_target: "Conductores de autobuses, camiones y turismos",
      scope_categories: ["Orden de estrechamientos", "Autobús vs Camión", "Turismo"],
      action_predicate: "El turismo debe dar marcha atrás ante un camión o autobús; el camión debe retroceder ante un autobús",
      conditions_exceptions: "Si se encuentran dos vehículos DEL MISMO TIPO (ej. dos turismos iguales), la preferencia es del que tenga que dar marcha atrás mayor distancia; en caso de igualdad de distancia, el de mayor anchura, masa o longitud",
      legal_consequences: "Exigir que un autobús dé marcha atrás cuando el otro es un turismo infringe la normativa de estrechamientos"
    },
    key_vocabulary: [
      { term: "autobús sobre camión", pos: "locución sustantiva", translation_ru: "автобус перед грузовиком", note: "Автобус (5) имеет приоритет перед грузовиком (6)!" },
      { term: "camión sobre turismo", pos: "locución sustantiva", translation_ru: "грузовик перед легковым авто", note: "Грузовик (6) имеет приоритет перед легковым (7)" },
      { term: "vehículos del mismo tipo", pos: "locución sustantiva", translation_ru: "ТС одного типа", note: "Сдает назад тот, кому пятиться МЕНЬШЕЕ расстояние!" }
    ]
  },
  {
    id: "T06_S29",
    section_num: 8,
    section_title_es: "8. Orden de vehículos: Vehículos ligeros y de dos ruedas",
    section_title_ru: "8. Очередность ТС: Легкая техника и двухколесный транспорт",
    source_text_es: "En las últimas posiciones del orden de preferencia en estrechamientos se sitúan: en octavo lugar, los vehículos especiales sin exceso de dimensiones y cuadriciclos; en noveno lugar, los vehículos de tres ruedas y motocicletas con sidecar; y en décimo (último) lugar, las motocicletas de dos ruedas, ciclomotores y bicicletas.",
    translation_ru: "На последних позициях очередности в узких местах располагаются: на восьмом месте — легкая спецтехника стандартных габаритов и квадрициклы; на девятом месте — трехколесные ТС и мотоциклы с коляской; на десятом (последнем) месте — двухколесные мотоциклы, мопеды и велосипеды.",
    linguistic_breakdown: {
      syntax_pattern: "Oración ordinal descendente de cierre de catálogo legal (8. Cuadriciclos > 9. Tres ruedas/Sidecar > 10. Motos 2 ruedas y bicicletas).",
      deontic_modality: "ORDEN RESIDUAL DE MENOR DIFICULTAD DE MANIOBRA",
      modality_marker: "en octavo lugar... en noveno... y en décimo lugar motocicletas, ciclomotores y bicicletas",
      subject_target: "Conductores de motos, ciclomotores y bicicletas",
      scope_categories: ["Vehículos de dos ruedas", "Maniobrabilidad", "Estrechamientos"],
      action_predicate: "Retroceso obligado del vehículo de dos ruedas frente a cualquier vehículo automóvil de cuatro ruedas",
      conditions_exceptions: "Por su bajo peso y facilidad de maniobra, las motocicletas y bicicletas ceden el paso a todos los demás vehículos",
      legal_consequences: "La motocicleta de 2 ruedas siempre debe dar marcha atrás ante un turismo en estrechamiento no señalizado si entraron a la vez"
    },
    key_vocabulary: [
      { term: "vehículos de dos ruedas en estrechamientos", pos: "sustantivo + locución", translation_ru: "двухколесный транспорт в узких местах", note: "Занимает 10-е (последнее) место, пятится назад перед всеми" },
      { term: "motocicleta con sidecar", pos: "sustantivo + locución", translation_ru: "мотоцикл с коляской", note: "9-е место: имеет преимущество перед мотоциклом без коляски" },
      { term: "facilidad de maniobra", pos: "sustantivo + locución", translation_ru: "легкость маневрирования", note: "Основа низкого приоритета в узких местах" }
    ]
  },
  {
    id: "T06_S30",
    section_num: 9,
    section_title_es: "9. Tramos de gran pendiente (>= 7%): Preferencia del que sube",
    section_title_ru: "9. Участки с крутым уклоном (>= 7%): Приоритет едущего на подъем",
    source_text_es: "En los tramos de gran pendiente (inclinación mínima del 7 por ciento) sin señalizar donde no puedan cruzarse dos vehículos, la preferencia de paso la tendrá siempre el vehículo que circule en sentido ascendente, salvo si éste pudiera llegar antes a un apartadero establecido al efecto. En caso de duda se aplicará el orden de preferencia de vehículos.",
    translation_ru: "На узких участках дорог с крутым уклоном (наклон не менее 7%) без знаков приоритета, где не могут разъехаться два автомобиля, преимущество проезда ВСЕГДА имеет транспортное средство, движущееся на подъем (вверх), за исключением случаев, когда оно может раньше заехать в специальный карман (apartadero). В случае сомнений применяется общая очередность типов ТС.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva condicional con definición técnica porcentual ('inclinación mínima del 7%') y excepción topográfica específica ('salvo si pudiera llegar antes a un apartadero').",
      deontic_modality: "OBLIGACIÓN DE PRIORIDAD ASCENDENTE CON SALVEDAD DE APARTADERO",
      modality_marker: "tendrá siempre el vehículo que circule en sentido ascendente, salvo apartadero",
      subject_target: "Vehículos que se cruzan en pendientes pronunciadas",
      scope_categories: ["Gran pendiente", "7% de inclinación", "Sentido ascendente", "Apartadero"],
      action_predicate: "Detención y marcha atrás obligada del vehículo que desciende (baja)",
      conditions_exceptions: "REGLA DE ORO / ESCENARIO SIMULADOR DGT: El vehículo que baja (descendente) tiene que parar y retroceder porque reiniciar la marcha en subida es mucho más peligroso y difícil",
      legal_consequences: "Obligar a parar o retroceder al vehículo que sube en pendiente >= 7% acarrea sanción por infracción grave"
    },
    key_vocabulary: [
      { term: "gran pendiente (mínimo 7%)", pos: "sustantivo + locución", translation_ru: "крутой уклон (не менее 7%)", note: "Юридический порог крутого уклона по ПДД Испании" },
      { term: "sentido ascendente (el que sube)", pos: "sustantivo + locución", translation_ru: "движущийся на подъем (вверх)", note: "Имеет безусловный приоритет!" },
      { term: "apartadero", pos: "sustantivo", translation_ru: "разъездной карман / площадка", note: "Если у поднимающегося есть карман ближе, он заезжает туда" }
    ]
  },
  {
    id: "T06_S31",
    section_num: 9,
    section_title_es: "9. Puentes y obras de paso: Señalización y transportes especiales",
    section_title_ru: "9. Мосты и путепроводы: Знаки и спецтранспорт",
    source_text_es: "El orden de preferencia en puentes y obras de paso se realizará conforme a la señalización que lo regule (señales R-5 y R-6) y, en su defecto, por el orden de vehículos en tramos estrechos. Los vehículos que necesiten autorización especial para circular no podrán cruzarse en los puentes si el ancho de la calzada es inferior a 6 metros (menos de 3 metros por vehículo).",
    translation_ru: "Очередность проезда по узким мостам и путепроводам осуществляется согласно установленным дорожным знакам (R-5 и R-6), а при их отсутствии — по общему порядку разъезда в узких местах. Транспортные средства, требующие специального разрешения на движение (тяжеловесные и негабаритные), не имеют права разъезжаться на мостах, если ширина проезжей части менее 6 метров (менее 3 метров на каждое ТС).",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva combinada con prohibición técnica métrica dimensional ('no podrán cruzarse en los puentes si el ancho es inferior a 6 metros').",
      deontic_modality: "PROHIBICIÓN ESTRUCTURAL DIMENSIONAL EN PUENTES",
      modality_marker: "se realizará conforme a la señalización, no podrán cruzarse si el ancho es inferior a 6 metros",
      subject_target: "Transportes especiales y conductores en puentes estrechos",
      scope_categories: ["Puentes", "Obras de paso", "Transportes especiales", "Anchura de 6 metros"],
      action_predicate: "Verificación de anchura estructural del puente y espera previa al cruce de un transporte especial",
      conditions_exceptions: "Si en un puente un vehículo llega por el extremo con señal R-5 o Ceda el Paso, deberá retroceder",
      legal_consequences: "Dañar la estructura de un puente por cruce indebido de vehículos pesados acarrea severas responsabilidades patrimoniales"
    },
    key_vocabulary: [
      { term: "obras de paso / puentes", pos: "sustantivo + locución", translation_ru: "мосты и путепроводы / эстакады", note: "Искусственные дорожные сооружения" },
      { term: "ancho inferior a 6 metros", pos: "sustantivo + locución", translation_ru: "ширина менее 6 метров", note: "Запрет встречного разъезда для спецтранспорта" },
      { term: "autorización especial de circulación", pos: "sustantivo + locución", translation_ru: "специальное разрешение на проезд", note: "Требуется негабаритам и тяжеловозам" }
    ]
  },
  {
    id: "T06_S32",
    section_num: 9,
    section_title_es: "9. Obras en la vía: Colocación detrás y personal de obra",
    section_title_ru: "9. Дорожные работы: Очередь справа и указания рабочих",
    source_text_es: "En los tramos en obras, cualquier vehículo que encuentre esperando a otro llegado con anterioridad se colocará detrás de él, lo más arrimado posible al borde derecho, sin intentar adelantar. Los usuarios de la vía están obligados a seguir estrictamente las indicaciones del personal de obra destinado a regular el paso.",
    translation_ru: "На участках дорожных работ любой водитель, подъехавший к затору и обнаруживший стоящий впереди автомобиль, обязан встать позади него как можно ближе к правому краю, не пытаясь пойти на обгон. Все участники движения обязаны строго выполнять указания персонала дорожных работ (регулировщиков с жезлами или знаками), регулирующего проезд.",
    linguistic_breakdown: {
      syntax_pattern: "Oración preceptiva de disciplina de cola ('se colocará detrás de él, lo más arrimado posible al borde de la derecha') coordinada con deber de obediencia al personal de obra.",
      deontic_modality: "OBLIGACIÓN DE DISCIPLINA EN COLA Y SUMISIÓN AL PERSONAL DE OBRA",
      modality_marker: "se colocará detrás de él, están obligados a seguir las indicaciones del personal",
      subject_target: "Todos los conductores que atraviesan obras viales",
      scope_categories: ["Obras de reparación", "Personal de obras", "Disciplina de cola"],
      action_predicate: "Alineación estricta a la derecha y acatamiento de paletas manuales de paso/detención",
      conditions_exceptions: "Los vehículos de emergencia en servicio urgente pueden pasar por el trozo en obras siempre que sea posible sin peligro ni daño a la obra",
      legal_consequences: "Desobedecer las órdenes del personal de obras se equipara a desobedecer señales circunstanciales de tráfico"
    },
    key_vocabulary: [
      { term: "personal de obra", pos: "sustantivo + locución", translation_ru: "персонал дорожных работ (рабочие-регулировщики)", note: "Их сигналы обязательны для исполнения всеми водителями" },
      { term: "lo más arrimado posible a la derecha", pos: "locución adverbial", translation_ru: "как можно ближе к правому краю", note: "Обязанность при ожидании в очереди у дорожных работ" },
      { term: "prohibido adelantar en cola", pos: "locución verbal", translation_ru: "запрещено обгонять очередь", note: "Следует строго держаться за впереди идущим" }
    ]
  },
  {
    id: "T06_S33",
    section_num: 10,
    section_title_es: "10. Pasos a nivel y puentes móviles: Conducta y cruce sin demora",
    section_title_ru: "10. Железнодорожные переезды и разводные мосты: Проезд без задержек",
    source_text_es: "Al aproximarse a un paso a nivel o puente móvil, los conductores deben extremar la prudencia y reducir la velocidad. Está terminantemente prohibido penetrar si las barreras están cerradas, moviéndose o los semáforos en rojo. El cruce de la vía férrea debe realizarse sin demora y tras cerciorarse de que no existe riesgo de quedar detenido en las vías.",
    translation_ru: "При приближении к железнодорожному переезду или разводному мосту водители обязаны проявлять максимальную осторожность и снизить скорость. Категорически запрещено выезжать на переезд, если шлагбаумы закрыты, находятся в движении или горит красный сигнал светофора. Пересечение железнодорожных путей должно производиться без задержек и только после того, как водитель убедился в отсутствии риска застрять на путях.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prescriptiva compleja con mandatos preventivos ('extremar la prudencia y reducir'), prohibición tajante ('terminantemente prohibido penetrar si...') y directriz de fluidez ('sin demora').",
      deontic_modality: "PROHIBICIÓN TAJANTE DE ENTRADA Y OBLIGACIÓN DE CRUCE EXPEDITO",
      modality_marker: "deben extremar la prudencia, ningún usuario deberá penetrar, deberá realizarse sin demora",
      subject_target: "Todos los conductores que cruzan vías férreas o puentes móviles",
      scope_categories: ["Pasos a nivel", "Puentes móviles", "Vía férrea", "Barreras"],
      action_predicate: "Verificación de espacio libre al otro lado de los raíles y cruce rápido y continuo",
      conditions_exceptions: "Si el paso carece de barreras y semáforos, el conductor debe detenerse o cerciorarse visual y acústicamente de que no viene ningún tren",
      legal_consequences: "Cruzar con barreras en movimiento es infracción muy grave con sanción económica máxima y 6 puntos"
    },
    key_vocabulary: [
      { term: "paso a nivel", pos: "sustantivo + locución", translation_ru: "железнодорожный переезд", note: "Пересечение дороги с ж/д путями в одном уровне" },
      { term: "barreras en movimiento", pos: "sustantivo + locución", translation_ru: "шлагбаумы в движении (опускаются/поднимаются)", note: "Въезд запрещен категорически!" },
      { term: "sin demora", pos: "locución adverbial", translation_ru: "без задержки / непрерывно", note: "Нельзя останавливаться или замедляться на путях" }
    ]
  },
  {
    id: "T06_S34",
    section_num: 10,
    section_title_es: "10. Emergencia e inmovilización en paso a nivel",
    section_title_ru: "10. Аварийная остановка на железнодорожном переезде",
    source_text_es: "Si por causa de fuerza mayor un vehículo queda inmovilizado en un paso a nivel o cae su carga, el conductor está obligado a adoptar medidas para el rápido desalojo de los ocupantes y dejar el paso expedito en el menor tiempo posible. Si no lo consigue, advertirá inmediatamente a los maquinistas de los trenes y a los conductores que se aproximen para avisar del peligro.",
    translation_ru: "Если по причине непреодолимой силы автомобиль заглох и остался на железнодорожном переезде либо с него упал груз, водитель обязан немедленно принять меры для быстрой высадки (эвакуации) всех пассажиров и освобождения путей в кратчайшие сроки. Если освободить путь невозможно, он обязан немедленно предпринять все меры для предупреждения машинистов приближающихся поездов и других водителей об опасности.",
    linguistic_breakdown: {
      syntax_pattern: "Oración condicional de emergencia con gradación obligatoria de prioridades de salvamento: 1) desalojo de personas, 2) despeje de vías, 3) aviso a maquinistas.",
      deontic_modality: "OBLIGACIÓN SUCESIVA DE SALVAMENTO Y ADVERTENCIA FERROVIARIA",
      modality_marker: "está obligado a adoptar medidas para el rápido desalojo, advertirá inmediatamente a los maquinistas",
      subject_target: "Conductor del vehículo atrapado en la vía férrea",
      scope_categories: ["Emergencia ferroviaria", "Desalojo de ocupantes", "Aviso a maquinistas"],
      action_predicate: "Evacuación prioritaria de pasajeros y señalización manual de emergencia hacia las vías",
      conditions_exceptions: "REGLA DE ORO DGT: La vida de los ocupantes es lo primero; la evacuación de personas precede al intento de empujar el coche",
      legal_consequences: "Dejar a los ocupantes dentro del coche intentando arrancarlo es una negligencia letal penada por ley"
    },
    key_vocabulary: [
      { term: "rápido desalojo de los ocupantes", pos: "sustantivo + locución", translation_ru: "быстрая высадка/эвакуация пассажиров", note: "Первое и главное действие при застревании на путях" },
      { term: "dejar el paso expedito", pos: "locución verbal", translation_ru: "освободить переезд от препятствий", note: "Убрать автомобиль или груз с рельсов" },
      { term: "advertir a los maquinistas", pos: "verbo + sustantivo", translation_ru: "предупредить машинистов поездов", note: "Бежать навстречу поезду подавая круговые сигналы" }
    ]
  },
  {
    id: "T06_S35",
    section_num: 11,
    section_title_es: "11. Túneles y pasos inferiores: Prohibiciones y alumbrado",
    section_title_ru: "11. Тоннели и подземные переезды: Запреты и освещение",
    source_text_es: "En los túneles y pasos inferiores está terminantemente prohibido parar, estacionar, cambiar el sentido de la marcha, marchar hacia atrás y adelantar si sólo hay un carril por sentido. Además, es obligatorio encender en todo momento el alumbrado de posición y de cruce (cortas), independientemente de la iluminación del túnel.",
    translation_ru: "В тоннелях и подземных проездах категорически запрещено совершать остановку, стоянку, разворот (изменение направления движения), движение задним ходом и обгон при наличии только одной полосы в данном направлении. Кроме того, обязательно постоянное включение габаритных огней и ближнего света фар, независимо от качества искусственного освещения в тоннеле.",
    linguistic_breakdown: {
      syntax_pattern: "Oración prohibitiva acumulativa con catálogo cerrado de maniobras vetadas ('parar, estacionar, cambiar sentido, marcha atrás, adelantar') coordinada con mandato de alumbrado activo.",
      deontic_modality: "CATÁLOGO DE PROHIBICIONES Y OBLIGACIÓN FORMAL DE ALUMBRADO",
      modality_marker: "está terminantemente prohibido parar, estacionar..., es obligatorio encender el alumbrado",
      subject_target: "Todos los conductores que acceden o circulan por túneles",
      scope_categories: ["Túneles", "Maniobras prohibidas", "Alumbrado en túneles"],
      action_predicate: "Mantenimiento estricto del carril con luces de cruce activadas",
      conditions_exceptions: "En túneles con varios carriles en el mismo sentido SÍ se permite adelantar sin invadir el sentido contrario",
      legal_consequences: "Dar marcha atrás o cambiar el sentido en un túnel es infracción muy grave castigada penalmente por riesgo catastrófico"
    },
    key_vocabulary: [
      { term: "maniobras prohibidas en túneles", pos: "sustantivo + locución", translation_ru: "запрещенные маневры в тоннелях", note: "Запрещены: остановка, стоянка, разворот, задний ход и обгон (при 1 полосе)" },
      { term: "luz de cruce obligatoria en túnel", pos: "sustantivo + locución", translation_ru: "обязательный ближний свет в тоннеле", note: "Обязателен всегда, даже в идеально освещенном тоннеле днем!" },
      { term: "paso inferior", pos: "sustantivo compuesto", translation_ru: "подземный проезд / путепровод", note: "Приравнен по правилам к тоннелям" }
    ]
  },
  {
    id: "T06_S36",
    section_num: 11,
    section_title_es: "11. Distancias de seguridad en túneles (100 m y 150 m)",
    section_title_ru: "11. Дистанция безопасности в тоннелях: 100 м и 150 м",
    source_text_es: "En los túneles o pasos inferiores, cuando no se pretenda adelantar, se deberá mantener en todo momento una distancia de seguridad con el vehículo precedente de al menos 100 metros o un intervalo mínimo de 4 segundos. En el caso de vehículos con masa máxima autorizada superior a 3.500 kg, la separación mínima será de al menos 150 metros o un intervalo mínimo de 6 segundos.",
    translation_ru: "В тоннелях и подземных проездах, когда водитель не намерен совершать обгон, он обязан постоянно сохранять дистанцию безопасности до впереди идущего автомобиля не менее 100 метров или временной интервал не менее 4 секунд. Для транспортных средств с разрешенной максимальной массой более 3500 кг минимальная дистанция составляет не менее 150 метров или временной интервал не менее 6 секунд.",
    linguistic_breakdown: {
      syntax_pattern: "Oraciones prescriptivas paralelas con cuantificadores métricos y temporales dobles (100 m / 4 s para turismos; 150 m / 6 s para pesados >3.500 kg).",
      deontic_modality: "OBLIGACIÓN CUANTIFICADA DE DISTANCIA DE SEGURIDAD REFORZADA",
      modality_marker: "deberá mantener en todo momento al menos 100 metros o 4 segundos, al menos 150 metros o 6 segundos",
      subject_target: "Todos los conductores en túneles (diferenciados por masa <=3.500 kg y >3.500 kg)",
      scope_categories: ["Túneles", "Distancia de seguridad", "100 metros", "150 metros", "Intervalo temporal"],
      action_predicate: "Apertura y mantenimiento del colchón de seguridad ampliado en entornos cerrados",
      conditions_exceptions: "REGLA CLAVE DGT: Fuera de túnel la distancia es el espacio para no chocar; DENTRO de túnel son como mínimo 100 metros (turismos) o 150 metros (camiones)",
      legal_consequences: "No guardar la distancia mínima en túnel acarrea multa de 200€ y 4 puntos de detracción"
    },
    key_vocabulary: [
      { term: "distancia en túnel: 100 metros (4 s)", pos: "locución sustantiva", translation_ru: "дистанция в тоннеле: 100 м (4 секунды)", note: "Для легковых автомобилей и мотоциклов" },
      { term: "distancia en túnel: 150 metros (6 s)", pos: "locución sustantiva", translation_ru: "дистанция в тоннеле: 150 м (6 секунд)", note: "Для грузовиков и ТС тяжелее 3500 кг" },
      { term: "intervalo de seguridad en segundos", pos: "sustantivo + locución", translation_ru: "интервал безопасности в секундах", note: "Способ замера дистанции по неподвижному ориентиру" }
    ]
  },
  {
    id: "T06_S37",
    section_num: 11,
    section_title_es: "11. Emergencia e incendio dentro de un túnel",
    section_title_ru: "11. Аварийная ситуация и пожар внутри тоннеля",
    source_text_es: "Si por emergencia un vehículo queda inmovilizado en un túnel, el conductor debe apagar el motor, conectar la emergencia, mantener luces de posición y acudir al poste SOS. En caso de incendio, arrimará el vehículo a la derecha, apagará el motor, dejará las llaves puestas y las puertas abiertas sin seguro, y todos los ocupantes abandonarán el vehículo a pie hacia la salida o refugio en sentido contrario al fuego.",
    translation_ru: "Если из-за аварии или поломки автомобиль вынужден остановиться в тоннеле, водитель обязан заглушить двигатель, включить аварийную сигнализацию, оставить включенными габаритные огни и вызвать помощь через ближайший пост SOS. В случае пожара водитель обязан прижать автомобиль вправо, заглушить мотор, оставить ключи в замке зажигания, а двери незапертыми; все пассажиры должны немедленно покинуть автомобиль и направиться к выходу или аварийному убежищу в направлении, противоположном распространению огня.",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta de protocolo de seguridad con prescripciones imperativas específicas para fuego ('dejará las llaves puestas y las puertas abiertas... en sentido contrario al fuego').",
      deontic_modality: "PROTOCOLO OBLIGATORIO DE EVACUACIÓN Y SALVAMENTO EN TÚNELES",
      modality_marker: "debe apagar el motor, dejará la llave puesta y las puertas abiertas, abandonarán el vehículo",
      subject_target: "Ocupantes de vehículos atrapados por avería o incendio en túneles",
      scope_categories: ["Incendio en túnel", "Evacuación", "Poste SOS", "Llaves puestas"],
      action_predicate: "Cese de emisión de humos, desbloqueo del coche para los bomberos y huida peatonal hacia refugio",
      conditions_exceptions: "REGLA TRAMPA DGT: ¡En caso de incendio está terminantemente prohibido cerrar el coche con llave! Las llaves se dejan puestas y las puertas abiertas para que los bomberos puedan moverlo",
      legal_consequences: "Dejar el coche cerrado o bloquear la vía de evacuación puede costar vidas y constituye negligencia criminal"
    },
    key_vocabulary: [
      { term: "dejar las llaves puestas", pos: "locución verbal", translation_ru: "оставить ключи в замке зажигания", note: "Обязательно при пожаре в тоннеле, чтобы спасатели могли откатить авто!" },
      { term: "puertas abiertas sin seguro", pos: "sustantivo + locución", translation_ru: "незапертые открытые двери", note: "Обеспечивает доступ пожарным расчетам" },
      { term: "en sentido contrario al fuego", pos: "locución adverbial", translation_ru: "в направлении, противоположном огню", note: "Маршрут эвакуации людей к аварийному выходу" }
    ]
  },
  {
    id: "T06_S38",
    section_num: 11,
    section_title_es: "11. Inmovilización en túnel por necesidades del tráfico (atasco)",
    section_title_ru: "11. Остановка в тоннеле из-за пробки (затора)",
    source_text_es: "Cuando la detención en el interior de un túnel sea por necesidades de la circulación (retención o atasco), el conductor y los pasajeros NO deberán abandonar el vehículo. El conductor conectará temporalmente las luces de emergencia para advertir a los de detrás, mantendrá encendidas las luces de posición y apagará el motor, guardando la máxima distancia de seguridad con el vehículo precedente.",
    translation_ru: "Когда остановка внутри тоннеля вызвана дорожными условиями (затором или пробкой), водитель и пассажиры НЕ должны покидать салон автомобиля. Водитель обязан временно включить аварийную сигнализацию для предупреждения едущих сзади, оставить включенными габаритные огни и заглушить двигатель, сохраняя максимально возможную дистанцию до впереди стоящего автомобиля.",
    linguistic_breakdown: {
      syntax_pattern: "Oración restrictiva diferencial frente a la avería ('NO deberán abandonar el vehículo... apagará el motor y mantendrá luces de posición').",
      deontic_modality: "PROHIBICIÓN DE ABANDONO Y OBLIGACIÓN ANTICONTAMINANTE EN RETENCIÓN",
      modality_marker: "no deberán abandonar el vehículo, apagará el motor, mantendrá encendidas las luces de posición",
      subject_target: "Todos los ocupantes inmovilizados por congestión en túnel",
      scope_categories: ["Retención en túnel", "Atasco", "Apagar el motor", "No abandonar el vehículo"],
      action_predicate: "Permanencia en el habitáculo, corte de emisión de gases tóxicos y distanciamiento preventivo",
      conditions_exceptions: "REGLA CONTRASTE DGT: Por avería/incendio -> SÍ se abandona el vehículo hacia el refugio. Por atasco de tráfico -> ¡NO se abandona el vehículo!",
      legal_consequences: "Bajar a la calzada a caminar por un túnel durante un atasco está terminantemente prohibido y sancionado con multa"
    },
    key_vocabulary: [
      { term: "no abandonar el vehículo en atasco", pos: "locución verbal", translation_ru: "не покидать автомобиль при заторе в тоннеле", note: "Ловушка: выходить пешком в тоннеле при пробке запрещено!" },
      { term: "apagar el motor por retención", pos: "verbo + sustantivo", translation_ru: "заглушить двигатель в пробке в тоннеле", note: "Предотвращает накопление смертельных угарных газов (CO)" },
      { term: "luces de posición encendidas", pos: "sustantivo + adjetivo", translation_ru: "включенные габаритные огни", note: "Оставляют автомобиль видимым при заглушенном моторе" }
    ]
  }
];

const quiz = [
  {
    id: "quiz_t6_s01",
    statement_id: "T06_S01",
    section_num: 1,
    question_es: "¿Cómo se define una intersección según la normativa de tráfico?",
    question_ru: "Как определяется перекресток согласно правилам дорожного движения?",
    options_es: [
      "El nudo de la red viaria en el que todos los cruces de trayectorias se realizan a nivel.",
      "Cualquier tramo de vía donde se cruzan dos carreteras a distinto nivel mediante puentes.",
      "El tramo de carretera convencional que discurre exclusivamente por el interior de poblado."
    ],
    options_ru: [
      "Узел дорожной сети, в котором все пересечения траекторий осуществляются в одном уровне.",
      "Любой участок дороги, где две трассы пересекаются в разных уровнях с помощью эстакад.",
      "Участок загородной дороги, проходящий исключительно внутри населенного пункта."
    ],
    correct_index: 0,
    explanation_es: "Intersección es el nudo de la red viaria en el que todos los cruces de trayectorias posibles se realizan a nivel. Los pasos elevados o subterráneos son cruces a distinto nivel.",
    explanation_ru: "Перекресток — это пересечение дорог строго в одном уровне. Мосты, эстакады и тоннели являются развязками в разных уровнях.",
    trap_warning: "Пересечение дорог на разных уровнях (через мост или эстакаду) перекрестком не считается!",
    linguistic_focus: "Definición canónica: 'nudo de la red viaria en el que todos los cruces de trayectorias se realizan a nivel'.",
    vocabulary_hints: [
      { word: "cruce a nivel", ru: "пересечение в одном уровне" },
      { word: "nudo viario", ru: "дорожный узел" }
    ]
  },
  {
    id: "quiz_t6_s02",
    statement_id: "T06_S02",
    section_num: 1,
    question_es: "El conductor que tiene la obligación de ceder el paso en una intersección, ¿cómo debe demostrar su intención?",
    question_ru: "Водитель, обязанный уступить дорогу на перекрестке, как должен показать свое намерение?",
    options_es: [
      "Acelerando rápidamente para pasar antes de que llegue el vehículo prioritario.",
      "Reduciendo paulatinamente la velocidad con antelación, sin forzar al prioritario a modificar su velocidad o trayectoria.",
      "Tocando el claxon y encendiendo las luces de cruce para avisar de que va a frenar."
    ],
    options_ru: [
      "Резко ускорившись, чтобы проскочить перекресток до приближения приоритетного ТС.",
      "Заблаговременно плавно снижая скорость, не вынуждая приоритетное ТС менять скорость или траекторию.",
      "Подавая звуковой сигнал клаксоном и включая ближний свет фар, предупреждая о торможении."
    ],
    correct_index: 1,
    explanation_es: "El conductor debe mostrar con suficiente antelación, mediante la reducción paulatina de la velocidad, que efectivamente va a ceder el paso, sin obligar al que tiene prioridad a frenar o esquivar.",
    explanation_ru: "Водитель обязан заблаговременно и плавно снизить скорость, чтобы водитель главной дороги не испытывал сомнений и не был вынужден резко тормозить или менять курс.",
    trap_warning: "Если водителю на главной дороге пришлось даже слегка нажать на тормоз из-за вашего позднего замедления — вы нарушили требование 'уступить дорогу'!",
    linguistic_focus: "Mandato de preaviso de conducta: 'reducción paulatina de velocidad sin forzar a modificar bruscamente trayectoria o marcha'.",
    vocabulary_hints: [
      { word: "reducción paulatina", ru: "постепенное/плавное снижение" },
      { word: "modificar bruscamente", ru: "резко изменять" }
    ]
  },
  {
    id: "quiz_t6_s03",
    statement_id: "T06_S03",
    section_num: 1,
    question_es: "Un conductor llega a una intersección con semáforo en verde, pero observa que la calle está atascada y puede quedar detenido en medio. ¿Qué debe hacer?",
    question_ru: "Водитель подъезжает к перекрестку с зеленым сигналом светофора, но видит, что за перекрестком пробка и он может застрять посередине. Что он обязан сделать?",
    options_es: [
      "Avanzar obligatoriamente porque el semáforo en verde le da prioridad absoluta sobre los demás.",
      "Entrar en la intersección y detenerse en el centro tocando el claxon continuamente.",
      "No penetrar en la intersección si previsiblemente puede quedar detenido bloqueando el tráfico transversal."
    ],
    options_ru: [
      "Обязательно ехать вперед, поскольку зеленый свет дает абсолютное преимущество перед всеми.",
      "Въехать на перекресток, встать по центру и непрерывно сигналить клаксоном.",
      "Не выезжать на перекресток, если заведомо есть риск остановиться и перекрыть поперечное движение."
    ],
    correct_index: 2,
    explanation_es: "Aun cuando se tenga semáforo verde o prioridad, ningún conductor debe penetrar en una intersección si la congestión del tráfico puede hacer que quede detenido obstaculizando el tráfico transversal.",
    explanation_ru: "Даже на зеленый свет категорически запрещено выезжать на перекресток, если затор не позволит освободить его и приведет к блокировке поперечного потока.",
    trap_warning: "Зеленый свет НЕ дает права блокировать перекресток! Если выезда нет — стойте перед стоп-линией.",
    linguistic_focus: "Límite a la prioridad formal: 'Aun cuando goce de prioridad, ningún conductor deberá penetrar si puede quedar detenido'.",
    vocabulary_hints: [
      { word: "obstruir la circulación transversal", ru: "блокировать поперечное движение" },
      { word: "quedar detenido", ru: "остаться заблокированным/стоящим" }
    ]
  },
  {
    id: "quiz_t6_s04",
    statement_id: "T06_S04",
    section_num: 2,
    question_es: "En una intersección donde no existe ningún tipo de señalización de prioridad, ¿a qué vehículos se debe ceder el paso?",
    question_ru: "На перекрестке, где нет никаких знаков приоритета, каким транспортным средствам необходимо уступить дорогу?",
    options_es: [
      "A los vehículos que se aproximen por la derecha, como norma general.",
      "A los vehículos que circulen a mayor velocidad, con independencia de su posición.",
      "A los vehículos que se aproximen por la izquierda si circulan en línea recta."
    ],
    options_ru: [
      "Транспортным средствам, приближающимся справа, по общему правилу.",
      "Транспортным средствам, движущимся с более высокой скоростью, независимо от их стороны.",
      "Транспортным средствам, приближающимся слева, если они едут прямо."
    ],
    correct_index: 0,
    explanation_es: "En defecto de señal que regule la preferencia, rige la regla general básica de prioridad a la derecha: se debe ceder el paso a los vehículos que se aproximen por el ramal derecho.",
    explanation_ru: "При отсутствии знаков действует базовое правило: помеха справа. Водитель уступает всем ТС, приближающимся с правой стороны.",
    trap_warning: "Скорость автомобиля или намерение ехать прямо не дают преимущества на равнозначном перекрестке без знаков!",
    linguistic_focus: "Regla supletoria universal: 'está obligado a cederlo a los vehículos que se aproximen por su derecha'.",
    vocabulary_hints: [
      { word: "prioridad a la derecha", ru: "помеха справа" },
      { word: "intersección sin señalizar", ru: "равнозначный перекресток без знаков" }
    ]
  },
  {
    id: "quiz_t6_s05",
    statement_id: "T06_S05",
    section_num: 2,
    question_es: "Un turismo circula por una carretera asfaltada (pavimentada) y por su derecha se aproxima un vehículo procedente de un camino de tierra. ¿Quién tiene prioridad?",
    question_ru: "Легковой автомобиль едет по заасфальтированной дороге, а справа к перекрестку подъезжает машина с грунтовой дороги. Кто имеет преимущество?",
    options_es: [
      "El vehículo del camino de tierra, porque se aproxima por la derecha.",
      "El turismo de la carretera asfaltada, porque la vía pavimentada tiene prioridad sobre la no pavimentada.",
      "El vehículo que llegue primero al centro de la intersección."
    ],
    options_ru: [
      "Машина с грунтовой дороги, потому что она приближается справа.",
      "Легковой автомобиль на асфальте, потому что дорога с покрытием имеет приоритет над дорогой без покрытия.",
      "Тот, кто первым подъедет к центру перекрестка."
    ],
    correct_index: 1,
    explanation_es: "Es una de las 4 excepciones a la regla de la derecha: los vehículos que circulan por una vía pavimentada tienen preferencia sobre los que proceden de una vía sin pavimentar, aunque vengan por la derecha.",
    explanation_ru: "Это исключение из помехи справа: ТС на асфальтированной дороге имеет безусловный приоритет перед выезжающим с грунтовки, даже если тот справа.",
    trap_warning: "Ловушка помехи справа: выезжающий с грунтовки (camino de tierra) ВСЕГДА уступает асфальту!",
    linguistic_focus: "Excepción tasada: 'preferencia de los que circulen por vía pavimentada frente a los procedentes de vía sin pavimentar'.",
    vocabulary_hints: [
      { word: "vía pavimentada", ru: "дорога с твердым покрытием" },
      { word: "vía sin pavimentar", ru: "грунтовая дорога" }
    ]
  },
  {
    id: "quiz_t6_s06",
    statement_id: "T06_S06",
    section_num: 2,
    question_es: "En una intersección urbana sin señales de prioridad, un tranvía se aproxima por la izquierda de un turismo. ¿Quién debe ceder el paso?",
    question_ru: "На городском перекрестке без знаков приоритета слева от легкового автомобиля приближается трамвай. Кто обязан уступить дорогу?",
    options_es: [
      "El tranvía, porque el turismo se aproxima por su derecha.",
      "El turismo sólo si el tranvía circula en servicio de urgencia con sirena.",
      "El turismo, porque los vehículos que circulan sobre raíles tienen prioridad sobre los demás usuarios cualquiera que sea el lado."
    ],
    options_ru: [
      "Трамвай, потому что легковой автомобиль приближается справа от него.",
      "Легковой автомобиль, но только если трамвай едет с сиреной.",
      "Легковой автомобиль, потому что рельсовые ТС имеют преимущество перед остальными с любой стороны."
    ],
    correct_index: 2,
    explanation_es: "Segunda excepción a la regla de la derecha: los vehículos sobre raíles (trenes y tranvías) tienen derecho de prioridad sobre los demás usuarios, cualquiera que sea el lado por el que se aproximen.",
    explanation_ru: "Второе исключение из помехи справа: трамваи и поезда имеют приоритет перед безрельсовыми ТС, с какой бы стороны они ни ехали (даже слева!).",
    trap_warning: "Правило помехи справа НЕ действует против трамваев на нерегулируемых перекрестках: трамваю уступают всегда!",
    linguistic_focus: "Privilegio de raíles: 'tienen prioridad sobre los demás usuarios, cualquiera que sea el lado por el que se aproximen'.",
    vocabulary_hints: [
      { word: "vehículos sobre raíles", ru: "рельсовый транспорт" },
      { word: "tranvía por la izquierda", ru: "трамвай слева" }
    ]
  },
  {
    id: "quiz_t6_s07",
    statement_id: "T06_S07",
    section_num: 2,
    question_es: "En una glorieta sin señalización de semáforos o agentes, ¿quién tiene preferencia de paso?",
    question_ru: "На круговом перекрестке (глориете) при отсутствии светофоров или регулировщика, кто имеет преимущество в движении?",
    options_es: [
      "Los vehículos que ya circulan dentro de la vía circular frente a los que pretenden acceder a ella.",
      "Los vehículos que entran a la glorieta por la derecha de los que están dentro.",
      "Siempre el vehículo de mayor tamaño o mayor masa autorizada."
    ],
    options_ru: [
      "Транспортные средства, уже движущиеся по кругу, перед теми, кто только намеревается въехать.",
      "Транспортные средства, въезжающие на кольцо справа от едущих по кругу.",
      "Всегда транспортное средство большего размера или массы."
    ],
    correct_index: 0,
    explanation_es: "Tercera excepción a la regla de la derecha: en las glorietas, la prioridad corresponde a los vehículos que ya están dentro del anillo giratorio frente a los que pretenden entrar.",
    explanation_ru: "Третье исключение: на кольце приоритет у тех, кто уже едет внутри круга. Въезжающий обязан уступить.",
    trap_warning: "В Испании на круге помеха справа не действует: въезжающие уступают едущим по кругу (хотя видят их слева)!",
    linguistic_focus: "Regla del anillo: 'los que se hallen dentro de la vía circular tendrán preferencia sobre los que pretendan acceder'.",
    vocabulary_hints: [
      { word: "dentro de la vía circular", ru: "внутри круговой проезжей части" },
      { word: "pretender acceder", ru: "намереваться въехать" }
    ]
  },
  {
    id: "quiz_t6_s08",
    statement_id: "T06_S08",
    section_num: 2,
    question_es: "Al incorporarse a una autopista por un carril de aceleración, ¿qué vehículo tiene la preferencia de paso?",
    question_ru: "При выезде на автомагистраль по полосе разгона, какое транспортное средство пользуется преимуществом?",
    options_es: [
      "El vehículo que se incorpora, porque entra por la derecha de la autopista.",
      "Los vehículos que circulan por la calzada principal de la autopista.",
      "El que alcance primero la velocidad de 120 km/h en el carril."
    ],
    options_ru: [
      "Выезжающий автомобиль, так как он въезжает справа от автострады.",
      "Транспортные средства, движущиеся по основной проезжей части автомагистрали.",
      "Тот, кто первым разовьет скорость 120 км/ч на полосе."
    ],
    correct_index: 1,
    explanation_es: "Cuarta excepción a la regla de la derecha: los vehículos que circulan por la autopista o autovía tienen prioridad de paso sobre los que pretenden acceder a ella por el carril de aceleración.",
    explanation_ru: "Четвертое исключение: основной поток автострады имеет безусловный приоритет перед въезжающими с полосы разгона.",
    trap_warning: "Выезжающий по полосе разгона ОБЯЗАН уступить основному потоку и при необходимости остановиться в начале полосы!",
    linguistic_focus: "Preferencia de vía troncal: 'los vehículos que circulen por autopista tendrán preferencia sobre los que acceden'.",
    vocabulary_hints: [
      { word: "carril de aceleración", ru: "полоса разгона" },
      { word: "calzada principal", ru: "основная проезжая часть" }
    ]
  },
  {
    id: "quiz_t6_s09",
    statement_id: "T06_S09",
    section_num: 3,
    question_es: "En una intersección, el semáforo está verde pero un agente de la circulación tiene el brazo levantado verticalmente. ¿Qué debe hacer el conductor?",
    question_ru: "На перекрестке светофор горит зеленым, но регулировщик поднял руку вертикально вверх. Что обязан сделать водитель?",
    options_es: [
      "Continuar la marcha porque los semáforos prevalecen sobre los agentes.",
      "Avanzar con precaución cediendo el paso a la derecha.",
      "Detenerse obligatoriamente porque las órdenes de los agentes prevalecen sobre los semáforos."
    ],
    options_ru: [
      "Продолжить движение, поскольку светофоры важнее регулировщиков.",
      "Осторожно проехать, уступая помехе справа.",
      "Обязательно остановиться, так как распоряжения регулировщика имеют высший приоритет над светофорами."
    ],
    correct_index: 2,
    explanation_es: "En la jerarquía de señales de tráfico, los agentes de la circulación ocupan el primer escalón absoluto y prevalecen sobre semáforos, señales verticales y marcas viales.",
    explanation_ru: "В иерархии сигналов жесты регулировщика стоят на самом верху и отменяют сигналы светофоров и дорожных знаков.",
    trap_warning: "Иерархия DGT: 1. Агенты > 2. Временные знаки > 3. Светофоры > 4. Вертикальные знаки > 5. Разметка > 6. Общие правила.",
    linguistic_focus: "Jerarquía absoluta: 'las señales de los agentes prevalecen sobre cualquier otra norma o señal'.",
    vocabulary_hints: [
      { word: "agente con brazo levantado", ru: "регулировщик с поднятой рукой (всем стоп)" },
      { word: "prevalecer sobre semáforos", ru: "превалировать над светофорами" }
    ]
  },
  {
    id: "quiz_t6_s10",
    statement_id: "T06_S10",
    section_num: 3,
    question_es: "¿Qué derecho otorga a los conductores la señal R-3 (calzada con prioridad, rombo blanco con centro amarillo)?",
    question_ru: "Какое право предоставляет водителям знак R-3 ('Главная дорога', белый ромб с желтым центром)?",
    options_es: [
      "Prioridad de paso en todas las intersecciones de esa calzada sobre los vehículos de las vías transversales.",
      "Obligación de circular a la velocidad máxima de la vía sin poder frenar.",
      "Preferencia de paso únicamente en la primera intersección que encuentre."
    ],
    options_ru: [
      "Приоритет проезда на всех перекрестках данной дороги перед транспортом с пересекаемых дорог.",
      "Обязанность двигаться с максимальной скоростью без права на торможение.",
      "Преимущество только на первом ближайшем перекрестке."
    ],
    correct_index: 0,
    explanation_es: "La señal R-3 indica que la vía por la que se circula es una calzada con prioridad en todas las intersecciones sucesivas hasta que aparezca la señal de fin de prioridad (R-4).",
    explanation_ru: "Знак R-3 дает приоритет на всем протяжении дороги через все перекрестки до знака R-4 'Конец главной дороги'.",
    trap_warning: "В отличие от знака P-1 (приоритет на одном конкретном перекрестке), знак R-3 действует на всем протяжении улицы/дороги!",
    linguistic_focus: "Alcance espacial continuado: 'calzada con prioridad sobre vehículos que circulen por otra vía hasta fin de prioridad'.",
    vocabulary_hints: [
      { word: "calzada con prioridad (R-3)", ru: "главная дорога" },
      { word: "vía transversal", ru: "пересекающая дорога" }
    ]
  },
  {
    id: "quiz_t6_s11",
    statement_id: "T06_S11",
    section_num: 3,
    question_es: "¿Qué advierte la señal triangular de peligro P-2 (cruz negra sobre fondo blanco)?",
    question_ru: "О чем предупреждает треугольный знак опасности P-2 (черный крест на белом фоне)?",
    options_es: [
      "Peligro por proximidad de una vía férrea sin barreras.",
      "Peligro por la proximidad de una intersección en la que rige la regla general de prioridad a la derecha.",
      "Peligro porque la calzada principal tiene preferencia sobre todos los accesos."
    ],
    options_ru: [
      "Опасность приближения к ж/д переезду без шлагбаума.",
      "Опасность приближения к перекрестку, на котором действует общее правило помехи справа.",
      "Опасность, так как главная дорога имеет преимущество перед всеми въездами."
    ],
    correct_index: 1,
    explanation_es: "La señal P-2 advierte de una intersección en la que ninguna vía tiene preferencia sobre otra, por lo que rige la norma general de ceder el paso a la derecha.",
    explanation_ru: "Знак P-2 означает равнозначный перекресток: приоритета нет ни у кого, вы обязаны уступить тем, кто едет СПРАВА.",
    trap_warning: "Опасная ловушка: знак P-2 НЕ дает вам приоритета, он напоминает, что вы обязаны пропустить помеху справа!",
    linguistic_focus: "Significado normativo preventivo: 'peligro por proximidad de intersección donde tienen prioridad los de la derecha'.",
    vocabulary_hints: [
      { word: "señal P-2", ru: "знак равнозначного перекрестка" },
      { word: "prioridad de la derecha", ru: "приоритет справа" }
    ]
  },
  {
    id: "quiz_t6_s12",
    statement_id: "T06_S12",
    section_num: 3,
    question_es: "Ante una señal de STOP (R-2), si desde la línea de detención no existe visibilidad suficiente de la vía transversal, ¿cómo se debe proceder?",
    question_ru: "Перед знаком STOP, если со стоп-линии нет достаточной видимости пересекаемой дороги, как должен поступить водитель?",
    options_es: [
      "No detenerse en la línea y avanzar directamente hasta el cruce sin parar.",
      "Detenerse una sola vez en el lugar donde haya visibilidad, ignorando la línea de detención.",
      "Detenerse obligatoriamente ante la línea de detención y luego realizar una segunda detención donde se tenga visibilidad."
    ],
    options_ru: [
      "Не останавливаться у линии, а сразу выехать на перекресток без остановки.",
      "Остановиться только один раз там, где есть видимость, игнорируя стоп-линию.",
      "Обязательно остановиться перед стоп-линией, а затем выполнить вторую остановку в месте с полной видимостью."
    ],
    correct_index: 2,
    explanation_es: "La 'regla del doble STOP': primero se detiene siempre de forma obligatoria ante la línea de detención y, si no hay visibilidad, se avanza despacio y se hace una segunda parada con visibilidad total.",
    explanation_ru: "Правило двойного STOP: первая остановка всегда строго перед стоп-линией (скорость 0), затем плавный подъезд к краю и вторая полная остановка с обзором.",
    trap_warning: "Проезд стоп-линии без остановки даже при плохой видимости — автоматический провал экзамена DGT!",
    linguistic_focus: "Obligación de doble detención: 'detenerse ante la línea de detención y realizar segunda detención con visibilidad'.",
    vocabulary_hints: [
      { word: "línea de detención", ru: "стоп-линия" },
      { word: "doble detención en STOP", ru: "двойная остановка на знаке STOP" }
    ]
  },
  {
    id: "quiz_t6_s13",
    statement_id: "T06_S13",
    section_num: 4,
    question_es: "En un paso para peatones debidamente señalizado, ¿quién tiene preferencia de paso?",
    question_ru: "На должным образом обозначенном пешеходном переходе, кто имеет преимущество в движении?",
    options_es: [
      "Los peatones tienen siempre preferencia absoluta de paso sobre los vehículos.",
      "Los turismos siempre que circulen a la velocidad máxima de la calle.",
      "Los peatones únicamente si ya han alcanzado el centro de la calzada."
    ],
    options_ru: [
      "Пешеходы всегда имеют абсолютное преимущество перед транспортными средствами.",
      "Легковые автомобили, если они едут с максимальной скоростью улицы.",
      "Пешеходы, но только если они уже дошли до середины проезжей части."
    ],
    correct_index: 0,
    explanation_es: "Los peatones gozan de preferencia absoluta en los pasos de peatones señalizados, en las aceras y en las zonas peatonales; los vehículos deben detenerse para dejarles pasar.",
    explanation_ru: "Пешеходы пользуются абсолютным приоритетом на зебрах, тротуарах и пешеходных зонах. Водитель обязан остановиться.",
    trap_warning: "Ждать, пока пешеход дойдет до середины, нельзя: как только пешеход ступил на переход (или намеревается перейти), вы обязаны уступить!",
    linguistic_focus: "Preferencia absoluta: 'los peatones tienen preferencia en pasos para peatones, aceras y zonas peatonales'.",
    vocabulary_hints: [
      { word: "paso para peatones", ru: "пешеходный переход" },
      { word: "preferencia absoluta", ru: "абсолютное преимущество" }
    ]
  },
  {
    id: "quiz_t6_s14",
    statement_id: "T06_S14",
    section_num: 4,
    question_es: "Un vehículo gira a la derecha para entrar en otra calle y hay peatones cruzando la calzada donde no existe paso de peatones señalizado. ¿Debe cederles el paso?",
    question_ru: "Автомобиль поворачивает направо для въезда на другую улицу, и там переходят дорогу пешеходы при отсутствии обозначенного перехода. Обязан ли водитель уступить им дорогу?",
    options_es: [
      "No, porque al no haber paso de peatones pintado los peatones carecen de prioridad.",
      "Sí, porque al girar para entrar en otra vía se debe ceder el paso a los peatones que la estén cruzando, aunque no haya paso.",
      "Únicamente si se trata de personas mayores con bastón o niños pequeños."
    ],
    options_ru: [
      "Нет, так как при отсутствии разметки перехода пешеходы не имеют приоритета.",
      "Да, потому что при повороте на другую дорогу водитель обязан уступить переходящим ее пешеходам, даже если зебры нет.",
      "Только если это пожилые люди с тростью или маленькие дети."
    ],
    correct_index: 1,
    explanation_es: "El Reglamento General de Circulación obliga a ceder el paso a los peatones cuando se gire con el vehículo para entrar en otra vía y haya peatones cruzándola, 'aunque no exista paso para éstos'.",
    explanation_ru: "Статья 65 RGC прямо обязывает уступать дорогу пешеходам при любом повороте на другую улицу, 'даже если там нет пешеходного перехода'.",
    trap_warning: "Супер-ловушка DGT: отсутствие нарисованной зебры при повороте на другую улицу НЕ лишает пешеходов преимущества!",
    linguistic_focus: "Tutela peatonal en giros: 'al girar para entrar en otra vía cederá el paso, aunque no exista paso para éstos'.",
    vocabulary_hints: [
      { word: "aunque no exista paso", ru: "даже если нет перехода" },
      { word: "girar para entrar en otra vía", ru: "поворачивать на другую улицу" }
    ]
  },
  {
    id: "quiz_t6_s15",
    statement_id: "T06_S15",
    section_num: 4,
    question_es: "¿Tiene un conductor la obligación de ceder el paso a una columna militar en formación o a una fila de escolares?",
    question_ru: "Обязан ли водитель уступать дорогу воинской колонне в строю или организованной колонне школьников?",
    options_es: [
      "No, salvo que crucen por un paso de peatones con semáforo verde.",
      "Únicamente si van escoltados por vehículos de la Guardia Civil.",
      "Sí, los conductores tienen la obligación de ceder el paso a tropas en formación, filas escolares y comitivas organizadas."
    ],
    options_ru: [
      "Нет, кроме случаев перехода по зебре на зеленый свет.",
      "Только если их сопровождают машины Гражданской гвардии.",
      "Да, водители обязаны уступать дорогу воинским колоннам, группам школьников и организованным процессиям."
    ],
    correct_index: 2,
    explanation_es: "La ley impone el deber de ceder el paso a tropas en formación, filas escolares y comitivas organizadas, quedando totalmente prohibido cortar o cruzar a través de ellas.",
    explanation_ru: "Водители обязаны пропускать воинские колонны, ряды школьников и организованные процессии, пересекать их строй строго запрещено.",
    trap_warning: "Категорически запрещено разрезать или вклиниваться в колонну школьников или военный строй!",
    linguistic_focus: "Obligación de respeto colectivo: 'obligación de ceder el paso a tropas en formación, filas escolares y comitivas'.",
    vocabulary_hints: [
      { word: "tropas en formación", ru: "воинские колонны" },
      { word: "filas escolares", ru: "колонны школьников" }
    ]
  },
  {
    id: "quiz_t6_s16",
    statement_id: "T06_S16",
    section_num: 4,
    question_es: "¿En cuál de los siguientes casos tienen prioridad de paso los animales frente a los vehículos de motor?",
    question_ru: "В каком из следующих случаев животные имеют преимущество в движении перед автомобилями?",
    options_es: [
      "En las cañadas debidamente señalizadas con la señal de animales domésticos acompañada del panel complementario 'CAÑADA'.",
      "En cualquier carretera convencional donde cruce un rebaño de ovejas.",
      "Siempre que los animales se aproximen por el lado derecho de la vía."
    ],
    options_ru: [
      "На скотопрогонных путях (каньядах), обозначенных знаком животных с дополнительной табличкой 'CAÑADA'.",
      "На любой обычной загородной дороге, где переходит отара овец.",
      "Всегда, когда животные приближаются с правой стороны дороги."
    ],
    correct_index: 0,
    explanation_es: "Los animales sólo tienen preferencia en cañadas debidamente señalizadas con la placa 'CAÑADA' bajo la señal P-23, o al girar el vehículo para entrar en otra vía.",
    explanation_ru: "Животные имеют приоритет только на каньядах (cañadas) с обязательной табличкой 'CAÑADA' под знаком P-23, либо при повороте ТС на другую дорогу.",
    trap_warning: "Один лишь знак с коровой P-23 приоритета животным НЕ дает — обязательна табличка с надписью 'CAÑADA'!",
    linguistic_focus: "Requisito cumulativo de señalización: 'en cañadas debidamente señalizadas con el panel CAÑADA'.",
    vocabulary_hints: [
      { word: "panel complementario CAÑADA", ru: "табличка CAÑADA" },
      { word: "preferencia de animales", ru: "приоритет животных" }
    ]
  },
  {
    id: "quiz_t6_s17",
    statement_id: "T06_S17",
    section_num: 5,
    question_es: "Un grupo de ciclistas entra en una glorieta y el primer ciclista ya ha accedido a la misma. ¿Qué prioridad tienen los demás ciclistas del grupo?",
    question_ru: "Группа велосипедистов въезжает на круговой перекресток, и первый велосипедист уже заехал на круг. Какой приоритет имеют остальные велосипедисты группы?",
    options_es: [
      "Sólo tiene prioridad el primer ciclista; los demás deben ceder el paso a los vehículos que vengan.",
      "Todo el grupo tiene prioridad de paso, porque reglamentariamente se consideran como una única unidad móvil.",
      "Deben ceder el paso todos los ciclistas que lleven una separación de más de 2 metros con el primero."
    ],
    options_ru: [
      "Приоритет имеет только первый велосипедист; остальные обязаны уступить приближающимся машинам.",
      "Вся группа пользуется приоритетом, так как по закону они рассматриваются как единая неделимая подвижная единица.",
      "Обязаны уступить все велосипедисты, которые отстали от первого более чем на 2 метра."
    ],
    correct_index: 1,
    explanation_es: "A efectos de prioridad, los ciclistas en grupo constituyen una única unidad móvil: una vez que el primer ciclista entra en la glorieta o cruce, TODO el grupo adquiere la prioridad.",
    explanation_ru: "Группа велосипедистов приравнивается к одной большой машине: как только заехал первый — вся группа пользуется преимуществом до последнего велосипедиста.",
    trap_warning: "Ни в коем случае нельзя вклиниваться внутрь пелотона: вы обязаны дождаться проезда ВСЕЙ группы!",
    linguistic_focus: "Principio de unidad móvil: 'serán considerados como una única unidad móvil; todo el grupo tiene prioridad'.",
    vocabulary_hints: [
      { word: "única unidad móvil", ru: "единая подвижная единица" },
      { word: "ciclistas en grupo", ru: "велосипедисты в группе" }
    ]
  },
  {
    id: "quiz_t6_s18",
    statement_id: "T06_S18",
    section_num: 5,
    question_es: "Cuando los ciclistas circulan por un paso para ciclistas debidamente señalizado, ¿cómo deben cruzar la calzada?",
    question_ru: "Когда велосипедисты пересекают дорогу по специально обозначенному велосипедному переезду, как они должны двигаться?",
    options_es: [
      "Deben bajarse obligatoriamente de la bicicleta y cruzar a pie empujándola.",
      "Deben ceder el paso siempre a los turismos que circulen a más de 50 km/h.",
      "Tienen prioridad de paso sobre los vehículos de motor y pueden cruzar montados en la bicicleta."
    ],
    options_ru: [
      "Обязаны слезть с велосипеда и катить его рядом пешком.",
      "Обязаны всегда уступать легковым машинам, едущим быстрее 50 км/ч.",
      "Имеют приоритет перед автомобилями и могут пересекать проезжую часть верхом на велосипеде."
    ],
    correct_index: 2,
    explanation_es: "En un paso para ciclistas (señalizado con marcas viales discontinuas paralelas), los ciclistas tienen prioridad y no están obligados a bajarse de la bicicleta (a diferencia del paso de peatones común).",
    explanation_ru: "На велосипедном переезде (две параллельные прерывистые полосы) велосипедист имеет приоритет и едет ВЕРХОМ, слезать не требуется.",
    trap_warning: "На обычной пешеходной зебре велосипедист обязан спешиться, но на специальном paso para ciclistas он едет верхом с приоритетом!",
    linguistic_focus: "Preferencia ciclista específica: 'tienen prioridad cuando circulen por carril bici o paso para ciclistas debidamente señalizado'.",
    vocabulary_hints: [
      { word: "paso para ciclistas", ru: "велосипедный переезд" },
      { word: "cruzar montado", ru: "пересекать верхом" }
    ]
  },
  {
    id: "quiz_t6_s19",
    statement_id: "T06_S19",
    section_num: 5,
    question_es: "Un turismo va a girar a la derecha para entrar en otra vía y en sus proximidades circula un ciclista en el mismo sentido. ¿Quién tiene preferencia?",
    question_ru: "Легковой автомобиль собирается повернуть направо на другую улицу, и рядом в попутном направлении едет велосипедист. Кто имеет преимущество?",
    options_es: [
      "El ciclista, porque el conductor que gira para entrar en otra vía debe ceder el paso a los ciclistas en sus proximidades.",
      "El turismo, porque los vehículos de motor tienen preferencia sobre los ciclos en los giros.",
      "El turismo, salvo que el ciclista circule por un carril bici segregado."
    ],
    options_ru: [
      "Велосипедист, так как поворачивающий на другую дорогу водитель обязан уступить находящимся поблизости велосипедистам.",
      "Легковой автомобиль, так как автомобили имеют преимущество перед велосипедами при поворотах.",
      "Легковой автомобиль, кроме случаев движения велосипеда по обособленной велодорожке."
    ],
    correct_index: 0,
    explanation_es: "Los conductores de vehículos de motor deben ceder el paso a los ciclistas cuando giren a derecha o izquierda para entrar en otra vía y haya un ciclista en sus proximidades.",
    explanation_ru: "При повороте направо или налево водитель автомобиля обязан пропустить велосипедиста, едущего рядом.",
    trap_warning: "Классическая опасная авария: водитель поворачивает направо и сбивает едущего прямо попутного велосипедиста. Виноват всегда водитель авто!",
    linguistic_focus: "Deber de cesión en giro: 'deberán ceder el paso a los ciclistas cuando giren para entrar en otra vía'.",
    vocabulary_hints: [
      { word: "en sus proximidades", ru: "в непосредственной близости" },
      { word: "giro a la derecha", ru: "поворот направо" }
    ]
  },
  {
    id: "quiz_t6_s20",
    statement_id: "T06_S20",
    section_num: 6,
    question_es: "¿De qué color es la señal luminosa V-1 instalada en ambulancias, bomberos y vehículos policiales en España en servicio urgente?",
    question_ru: "Какого цвета проблесковый маячок V-1 устанавливается в Испании на скорых, пожарных и полицейских машинах при экстренном вызове?",
    options_es: [
      "Rojo para policía, amarillo para ambulancias y azul para bomberos.",
      "Azul para todos los vehículos de servicios de urgencia (policía, bomberos, ambulancias y protección civil).",
      "Amarillo auto para todos los vehículos prioritarios."
    ],
    options_ru: [
      "Красный для полиции, желтый для скорых и синий для пожарных.",
      "Синий для всех оперативных служб (полиция, пожарные, скорая помощь и гражданская оборона).",
      "Оранжевый (автожелтый) для всех приоритетных автомобилей."
    ],
    correct_index: 1,
    explanation_es: "Desde la reforma de la señal V-1, TODOS los vehículos de servicios de urgencia (policía, bomberos, ambulancias y protección civil) utilizan la luz de color AZUL en España.",
    explanation_ru: "По закону маячок V-1 синего цвета является единым для ВСЕХ экстренных служб Испании (полиции, пожарных, скорой помощи). Оранжевый маячок V-2 — только для тихоходов, дорожников и тракторов!",
    trap_warning: "Раньше на скорых был оранжевый маяк, но сейчас в Испании СТРОГО СИНИЙ для всех экстренных служб!",
    linguistic_focus: "Unificación cromática: 'señal luminosa V-1 de color azul para todos los servicios de urgencia'.",
    vocabulary_hints: [
      { word: "señal luminosa V-1", ru: "синий проблесковый маячок экстренных служб" },
      { word: "asistencia sanitaria", ru: "скорая медицинская помощь" }
    ]
  },
  {
    id: "quiz_t6_s21",
    statement_id: "T06_S21",
    section_num: 6,
    question_es: "Al escuchar la sirena o ver los destellos azules de un vehículo de bomberos en servicio urgente, ¿cómo deben actuar los conductores?",
    question_ru: "Услышав сирену или увидев синие проблесковые маячки пожарной машины на срочном вызове, как обязаны поступить водители?",
    options_es: [
      "Acelerar para despejar el tramo lo antes posible.",
      "Continuar su marcha sin cambiar de carril para no entorpecer.",
      "Adoptar las medidas adecuadas para facilitarle el paso, apartándose normalmente hacia la derecha o deteniéndose si fuera preciso."
    ],
    options_ru: [
      "Ускориться, чтобы быстрее освободить участок дороги.",
      "Продолжать движение по своей полосе, не перестраиваясь.",
      "Принять меры для облегчения проезда, как правило, сместившись вправо или остановившись при необходимости."
    ],
    correct_index: 2,
    explanation_es: "Tan pronto perciban las señales de un vehículo prioritario, los conductores deben facilitar el paso apartándose hacia la derecha o deteniéndose para dejar la vía expedita.",
    explanation_ru: "Водители обязаны немедленно принять вправо или остановиться, освобождая коридор движения спецтранспорту.",
    trap_warning: "В пробках на автострадах действует правило спасательного коридора: левый ряд смещается влево, правые — вправо!",
    linguistic_focus: "Obligación de facilitación: 'adoptar las medidas para facilitarles el paso, apartándose hacia su derecha o deteniéndose'.",
    vocabulary_hints: [
      { word: "facilitar el paso", ru: "уступить дорогу / освободить проезд" },
      { word: "apartarse hacia la derecha", ru: "прижаться вправо" }
    ]
  },
  {
    id: "quiz_t6_s22",
    statement_id: "T06_S22",
    section_num: 6,
    question_es: "Un vehículo de policía se coloca detrás de un turismo y enciende una luz roja intermitente o destellante hacia adelante. ¿Qué debe hacer el conductor del turismo?",
    question_ru: "Полицейский автомобиль пристраивается позади легкового авто и включает красный проблесковый свет вперед. Что обязан сделать водитель?",
    options_es: [
      "Detener el vehículo con precaución en el lado derecho delante del coche policial y permanecer en el interior.",
      "Acelerar inmediatamente porque la luz roja indica que la policía le ordena despejar la vía.",
      "Detenerse inmediatamente en medio de la calzada y salir del coche con las manos en alto."
    ],
    options_ru: [
      "Осторожно остановить автомобиль на правой стороне дороги впереди полицейской машины и оставаться в салоне.",
      "Немедленно ускориться, так как красный свет означает требование освободить полосу.",
      "Немедленно остановиться посреди дороги, выйти из машины и поднять руки вверх."
    ],
    correct_index: 0,
    explanation_es: "La luz roja hacia adelante del vehículo policial es una orden de detención: el conductor debe detenerse en el margen derecho DELANTE del vehículo policial y permanecer sentado en su interior.",
    explanation_ru: "Красный свет вперед от полиции — приказ остановиться на правой обочине впереди патруля и оставаться внутри машины, ожидая указаний по мегафону.",
    trap_warning: "Категорически запрещено выходить из машины самостоятельно — оставайтесь внутри салона!",
    linguistic_focus: "Orden policial imperativa: 'detenerlo en el lado derecho delante del vehículo policial y permanecer en su interior'.",
    vocabulary_hints: [
      { word: "luz roja hacia adelante", ru: "красный свет вперед (приказ остановиться)" },
      { word: "permanecer en el interior", ru: "оставаться внутри автомобиля" }
    ]
  },
  {
    id: "quiz_t6_s23",
    statement_id: "T06_S23",
    section_num: 6,
    question_es: "Si en un caso de gravedad vital un turismo particular traslada a un herido grave al hospital usando el claxon y un pañuelo por la ventana, ¿puede saltarse un semáforo en rojo?",
    question_ru: "Если в экстренном случае частный легковой автомобиль везет раненого в больницу с клаксоном и платком в окне, может ли он проехать на красный свет?",
    options_es: [
      "Sí, porque al agitar el pañuelo tiene los mismos derechos que una ambulancia oficial.",
      "No, en ningún caso; los conductores de vehículos no prioritarios deben respetar todas las normas y semáforos.",
      "Sí, siempre que toque el claxon continuamente antes de entrar al cruce."
    ],
    options_ru: [
      "Да, потому что размахивание платком дает такие же права, как у скорой помощи.",
      "Нет, ни в коем случае; водители частных машин обязаны соблюдать все правила движения и сигналы светофоров.",
      "Да, если перед выездом на перекресток водитель непрерывно сигналит."
    ],
    correct_index: 1,
    explanation_es: "Aunque un particular señalice una urgencia vital con claxon, emergencia o pañuelo, NO tiene la consideración de vehículo prioritario y está obligado a respetar todas las normas, especialmente semáforos y STOPs.",
    explanation_ru: "Частный автомобиль с платком НЕ становится спецмашиной: проезжать на красный сигнал светофора или игнорировать STOP ему строго запрещено!",
    trap_warning: "Топ-ловушка DGT: платок и аварийка лишь просят понимания других водителей, но НИКОГДА не дают права нарушать правила!",
    linguistic_focus: "Límite legal inquebrantable: 'en todo caso se deberán respetar las normas de circulación, sobre todo en intersecciones'.",
    vocabulary_hints: [
      { word: "pañuelo por la ventanilla", ru: "платок в окне (сигнал срочной помощи)" },
      { word: "vehículo no prioritario", ru: "неприоритетное (обычное) ТС" }
    ]
  },
  {
    id: "quiz_t6_s24",
    statement_id: "T06_S24",
    section_num: 7,
    question_es: "Al rebasar a un vehículo de auxilio (grúa) que se encuentra realizando tareas de asistencia en el arcén, ¿qué separación lateral mínima debe mantenerse?",
    question_ru: "При объезде автомобиля техпомощи (эвакуатора), работающего на обочине, какой минимальный боковой интервал обязан выдержать водитель?",
    options_es: [
      "No se exige ninguna separación concreta siempre que no se pise la línea del arcén.",
      "Exactamente 50 centímetros a velocidad moderada.",
      "Reducir la velocidad y guardar una separación lateral de al menos 1,5 metros."
    ],
    options_ru: [
      "Никакого конкретного интервала не требуется, пока колеса не заезжают за сплошную линию.",
      "Ровно 50 сантиметров при умеренной скорости.",
      "Снизить скорость и выдержать боковой интервал не менее 1,5 метров."
    ],
    correct_index: 2,
    explanation_es: "La normativa de seguridad vial exige reducir la velocidad y dejar un margen de separación lateral mínimo de 1,5 metros al pasar junto a operarios y vehículos de auxilio prestando servicio.",
    explanation_ru: "Правила безопасности требуют обязательно снизить скорость и оставить боковой интервал не менее 1,5 метров при объезде машин техпомощи и людей на обочине.",
    trap_warning: "Интервал 1,5 метра обязателен не только для велосипедистов, но и для рабочих дорожных служб и эвакуаторов!",
    linguistic_focus: "Margen de seguridad obligatorio: 'reducir la velocidad y dejar al menos 1,5 metros de separación lateral'.",
    vocabulary_hints: [
      { word: "vehículo de auxilio", ru: "автомобиль техпомощи / эвакуатор" },
      { word: "separación lateral de 1,5 m", ru: "боковой интервал 1,5 м" }
    ]
  },
  {
    id: "quiz_t6_s25",
    statement_id: "T06_S25",
    section_num: 8,
    question_es: "En un tramo estrecho señalizado con la señal circular R-5 (flecha derecha roja y flecha izquierda negra), ¿quién tiene prioridad?",
    question_ru: "На узком участке дороги, обозначенном круглым знаком R-5 (красная стрелка вправо, черная влево), кто имеет приоритет?",
    options_es: [
      "Los vehículos que circulan en sentido contrario; quien encuentra la señal R-5 debe ceder el paso.",
      "El conductor que tiene la señal R-5 porque la flecha roja indica que puede avanzar.",
      "Siempre el turismo frente a cualquier camión o autobús."
    ],
    options_ru: [
      "Встречные транспортные средства; тот, перед кем стоит знак R-5, обязан уступить дорогу.",
      "Водитель, перед которым стоит знак R-5, так как красная стрелка разрешает проезд.",
      "Всегда легковой автомобиль перед любым грузовиком или автобусом."
    ],
    correct_index: 0,
    explanation_es: "La señal R-5 prohíbe el paso en estrechamientos si obliga a detenerse a los que vienen en sentido contrario (prioridad al sentido contrario). La señal contraria R-6 (cuadrada azul) da la prioridad.",
    explanation_ru: "Знак R-5 означает 'Приоритет встречного движения'. Красная стрелка с вашей стороны указывает на запрет проезда при наличии встречной машины.",
    trap_warning: "Круглый красный знак R-5 = уступи встречному! Квадратный синий знак R-6 = у тебя преимущество.",
    linguistic_focus: "Significado de señales de estrechamiento: 'R-5 prohíbe el paso si obliga a detenerse al sentido contrario'.",
    vocabulary_hints: [
      { word: "señal R-5", ru: "знак приоритета встречного движения" },
      { word: "prioridad al sentido contrario", ru: "преимущество встречного потока" }
    ]
  },
  {
    id: "quiz_t6_s26",
    statement_id: "T06_S26",
    section_num: 8,
    question_es: "En un tramo estrecho sin señales de prioridad donde no pueden cruzarse dos vehículos, ¿cuál de ellos tiene preferencia de paso?",
    question_ru: "На узком участке без знаков, где два автомобиля не могут разъехаться, кто из них имеет преимущество?",
    options_es: [
      "Siempre el vehículo más pesado, con independencia de cuándo haya llegado.",
      "El vehículo que hubiere entrado primero en el tramo estrecho.",
      "El vehículo que tenga que dar marcha atrás mayor distancia."
    ],
    options_ru: [
      "Всегда более тяжелый автомобиль, независимо от времени подъезда.",
      "Транспортное средство, которое въехало в узкий участок первым.",
      "Транспортное средство, которому придется сдавать назад большее расстояние."
    ],
    correct_index: 1,
    explanation_es: "Regla de oro de los estrechamientos sin señalizar: la preferencia de paso la tiene el que hubiere entrado primero. Sólo en caso de duda sobre quién entró primero se acude a la tabla de vehículos.",
    explanation_ru: "Главное правило нерегулируемого сужения: преимущество у того, кто ЗАЕХАЛ ПЕРВЫМ. Таблица типов машин применяется только при сомнениях (одновременном въезде)!",
    trap_warning: "Типичная ошибка: сразу смотреть таблицу ТС. Нет! Сначала проверяется, кто заехал первым.",
    linguistic_focus: "Criterio temporal prioritario: 'tendrá derecho de preferencia el que hubiere entrado primero'.",
    vocabulary_hints: [
      { word: "el que hubiere entrado primero", ru: "тот, кто заехал первым" },
      { word: "estrechamiento sin señalizar", ru: "узкое место без знаков" }
    ]
  },
  {
    id: "quiz_t6_s27",
    statement_id: "T06_S27",
    section_num: 8,
    question_es: "En un estrechamiento no señalizado entran a la vez y existe duda sobre quién entró primero entre un camión y un turismo con remolque ligero (<= 750 kg). ¿Quién tiene preferencia?",
    question_ru: "В нерегулируемое узкое место одновременно въехали грузовик и легковой автомобиль с легким прицепом (до 750 кг). Кто имеет преимущество?",
    options_es: [
      "El camión, porque tiene mayor masa autorizada que el turismo con remolque.",
      "El que circule a mayor velocidad en el momento de encontrarse.",
      "El turismo con remolque, porque ocupa el 4.º lugar en la tabla de dificultad de maniobra frente al camión que ocupa el 6.º lugar."
    ],
    options_ru: [
      "Грузовик, так как его разрешенная масса больше, чем у легкового авто с прицепом.",
      "Тот, кто ехал с большей скоростью в момент встречи.",
      "Легковой автомобиль с прицепом, так как он занимает 4-е место по сложности маневрирования, а одиночный грузовик — 6-е место."
    ],
    correct_index: 2,
    explanation_es: "En el orden oficial de estrechamientos: 4. Turismos con remolque hasta 750 kg > 5. Autobuses > 6. Camiones rígidos. El turismo con remolque tiene prioridad sobre el camión.",
    explanation_ru: "По таблице DGT маневрировать задним ходом с прицепом сложнее: легковой авто с прицепом (4) имеет приоритет перед автобусом (5) и грузовиком (6)!",
    trap_warning: "Ловушка экзамена: многие думают, что тяжелый грузовик имеет приоритет перед легковой с прицепом. Наоборот, прицеп выше в списке!",
    linguistic_focus: "Orden de maniobrabilidad: 'turismos con remolque (4.º) prevalecen sobre autobuses (5.º) y camiones (6.º)'.",
    vocabulary_hints: [
      { word: "turismo con remolque ligero", ru: "легковой автомобиль с легким прицепом" },
      { word: "dificultades de maniobra", ru: "сложности маневрирования" }
    ]
  },
  {
    id: "quiz_t6_s28",
    statement_id: "T06_S28",
    section_num: 8,
    question_es: "En un tramo estrecho sin señalizar donde existe duda sobre quién entró primero entre un autobús de viajeros y un camión, ¿cuál de los dos tiene prioridad?",
    question_ru: "В нерегулируемом узком месте при одновременном въезде автобуса и грузовика, кто из них пользуется преимуществом?",
    options_es: [
      "El autobús de viajeros, porque ocupa el quinto lugar frente al camión que ocupa el sexto lugar.",
      "El camión, porque transporta mercancías pesadas.",
      "El vehículo que tenga el conductor con mayor antigüedad en el permiso de conducir."
    ],
    options_ru: [
      "Автобус, так как он занимает 5-е место в иерархии, а грузовик — 6-е место.",
      "Грузовик, так как он перевозит тяжелые грузы.",
      "Автомобиль, чей водитель имеет больший стаж вождения."
    ],
    correct_index: 0,
    explanation_es: "En la escala de preferencia de paso: 5. Vehículos destinados al transporte colectivo de viajeros (autobuses) tienen preferencia sobre 6. Camiones, tractocamiones y furgones.",
    explanation_ru: "В таблице очередности: автобусы (5) пропускаются вперед перед грузовиками (6). Пассажирский транспорт имеет приоритет перед грузовым.",
    trap_warning: "Автобус всегда имеет приоритет перед одиночным грузовиком при разъезде в узком месте!",
    linguistic_focus: "Prelación de transporte público: 'autobuses (5.º) prevalecen sobre camiones (6.º)'.",
    vocabulary_hints: [
      { word: "transporte colectivo de viajeros", ru: "пассажирский транспорт (автобус)" },
      { word: "camión rígido", ru: "одиночный грузовик" }
    ]
  },
  {
    id: "quiz_t6_s29",
    statement_id: "T06_S29",
    section_num: 8,
    question_es: "En un estrechamiento no señalizado entran a la vez dos turismos exactamente iguales. ¿Cuál de los dos debe dar marcha atrás para dejar pasar al otro?",
    question_ru: "В узкое место без знаков одновременно въехали два абсолютно одинаковых легковых автомобиля. Кто из них обязан сдать назад, чтобы пропустить другого?",
    options_es: [
      "El vehículo de color más oscuro por motivos de visibilidad.",
      "El vehículo que tenga que dar marcha atrás menor distancia.",
      "El vehículo que haya entrado por el lado derecho de la vía."
    ],
    options_ru: [
      "Автомобиль более темного цвета из соображений видимости.",
      "Автомобиль, которому придется сдавать назад меньшее расстояние.",
      "Автомобиль, который въехал с правой стороны дороги."
    ],
    correct_index: 1,
    explanation_es: "Cuando entran a la vez dos vehículos del MISMO tipo, la preferencia es para el que tenga que retroceder mayor distancia; por tanto, debe dar marcha atrás el que tenga que recorrer MENOR distancia marcha atrás.",
    explanation_ru: "Если машины одинаковые, назад сдает тот, кому пятиться МЕНЬШЕ (а преимущество у того, кому пришлось бы сдавать назад больше).",
    trap_warning: "Внимательно читайте вопрос: преимущество у того, кому пятиться БОЛЬШЕ, а сдает назад тот, кому пятиться МЕНЬШЕ!",
    linguistic_focus: "Criterio de menor trayecto marcha atrás: 'tendrá preferencia el que deba retroceder mayor distancia'.",
    vocabulary_hints: [
      { word: "vehículos del mismo tipo", ru: "автомобили одного типа" },
      { word: "menor distancia marcha atrás", ru: "меньшее расстояние задним ходом" }
    ]
  },
  {
    id: "quiz_t6_s30",
    statement_id: "T06_S30",
    section_num: 9,
    question_es: "En un tramo de gran pendiente (inclinación >= 7%) sin señalizar donde no pueden cruzarse dos vehículos, ¿quién tiene preferencia de paso?",
    question_ru: "На узком участке с крутым уклоном (не менее 7%) без знаков, где не могут разъехаться два автомобиля, кто имеет преимущество?",
    options_es: [
      "Siempre el vehículo que desciende (baja), por tener mayor inercia y peligro de frenada.",
      "El vehículo más pesado según la tabla de estrechamientos en llano.",
      "El vehículo que circule en sentido ascendente (el que sube), salvo que pueda llegar antes a un apartadero."
    ],
    options_ru: [
      "Всегда спускающийся (едущий вниз) автомобиль, так как у него больше инерция.",
      "Более тяжелый автомобиль по общей таблице разъезда на равнине.",
      "Автомобиль, движущийся на подъем (вверх), за исключением случаев, когда он может раньше заехать в карман."
    ],
    correct_index: 2,
    explanation_es: "En tramos con gran pendiente (>= 7%), la preferencia es siempre del vehículo que sube (sentido ascendente), salvo que tenga un apartadero más cerca. Tropezar o arrancar en subida es mucho más complejo y peligroso.",
    explanation_ru: "На крутом уклоне (от 7%) преимущество ВСЕГДА у того, кто ЕДЕТ ВВЕРХ (на подъем). Тот, кто едет вниз, обязан остановиться и уступить дорогу.",
    trap_warning: "Золотое правило DGT и симулятора: на уклоне >= 7% преимущество ВСЕГДА у того, кто ПОДНИМАЕТСЯ (ascendente)!",
    linguistic_focus: "Preferencia ascendente: 'tendrá preferencia el vehículo que circule en sentido ascendente, salvo apartadero'.",
    vocabulary_hints: [
      { word: "tramo de gran pendiente", ru: "участок с крутым уклоном (>= 7%)" },
      { word: "sentido ascendente", ru: "движение на подъем (вверх)" }
    ]
  },
  {
    id: "quiz_t6_s31",
    statement_id: "T06_S31",
    section_num: 9,
    question_es: "En un puente cuya calzada tiene un ancho de 5,5 metros, ¿pueden cruzarse dos vehículos en régimen de transporte especial?",
    question_ru: "На мосту с шириной проезжей части 5,5 метров, разрешено ли разъехаться двум транспортным средствам негабаритного/тяжеловесного транспорта?",
    options_es: [
      "No, los transportes especiales no pueden cruzarse en puentes si la calzada tiene menos de 6 metros de ancho.",
      "Sí, siempre que ambos reduzcan su velocidad a menos de 20 km/h.",
      "Sí, siempre que no circulen peatones por el puente."
    ],
    options_ru: [
      "Нет, спецтранспорту запрещено разъезжаться на мостах, если ширина проезжей части менее 6 метров.",
      "Да, при условии снижения скорости обоих до 20 км/ч.",
      "Да, если по мосту не идут пешеходы."
    ],
    correct_index: 0,
    explanation_es: "La ley prohíbe taxativamente que dos vehículos que necesiten autorización especial de circulación se crucen en puentes si el ancho de la calzada es inferior a 6 metros (al menos 3 metros por sentido).",
    explanation_ru: "Закон запрещает разъезд спецтранспорта на мостах шириной менее 6 метров (требуется не менее 3 метров на полосу).",
    trap_warning: "Критерий для мостов: минимум 6 метров ширины для безопасного разъезда негабаритов!",
    linguistic_focus: "Prohibición técnica en puentes: 'no podrán cruzarse en los puentes si el ancho es inferior a 6 metros'.",
    vocabulary_hints: [
      { word: "puentes y obras de paso", ru: "мосты и путепроводы" },
      { word: "ancho inferior a 6 metros", ru: "ширина менее 6 метров" }
    ]
  },
  {
    id: "quiz_t6_s32",
    statement_id: "T06_S32",
    section_num: 9,
    question_es: "Al aproximarse a un tramo en obras donde hay vehículos detenidos esperando el paso alternativo, ¿cómo debe actuar el conductor?",
    question_ru: "При подъезде к участку дорожных работ с поочередным проездом, где стоят другие машины, как обязан поступить водитель?",
    options_es: [
      "Adelantar a los vehículos detenidos para situarse el primero junto al personal de obra.",
      "Colocarse detrás del último vehículo lo más arrimado posible a la derecha y seguir las indicaciones del personal de obra.",
      "Dar la vuelta inmediatamente para buscar un camino alternativo no asfaltado."
    ],
    options_ru: [
      "Обогнать стоящие машины и встать первым рядом с рабочими.",
      "Встать позади последнего автомобиля как можно ближе к правому краю и выполнять указания рабочих-регулировщиков.",
      "Немедленно развернуться и искать объезд по грунтовке."
    ],
    correct_index: 1,
    explanation_es: "En obras, los vehículos deben colocarse en fila uno detrás de otro lo más arrimados posible al borde derecho sin adelantar, y seguir estrictamente las órdenes del personal de obra.",
    explanation_ru: "На дорожных работах запрещено обгонять очередь: нужно встать позади в ряд как можно правее и подчиняться командам рабочих.",
    trap_warning: "Указания дорожных рабочих со знаками/жезлами обязательны для выполнения всеми водителями!",
    linguistic_focus: "Disciplina de cola en obras: 'se colocará detrás de él lo más arrimado a la derecha y seguirá las indicaciones del personal de obra'.",
    vocabulary_hints: [
      { word: "personal de obra", ru: "персонал дорожных работ" },
      { word: "lo más arrimado a la derecha", ru: "как можно ближе к правому краю" }
    ]
  },
  {
    id: "quiz_t6_s33",
    statement_id: "T06_S33",
    section_num: 10,
    question_es: "Al aproximarse a un paso a nivel cuyas barreras están en movimiento para cerrarse, ¿qué debe hacer el conductor?",
    question_ru: "При приближении к ж/д переезду, шлагбаумы которого начали опускаться, что обязан сделать водитель?",
    options_es: [
      "Acelerar para cruzar antes de que bajen del todo.",
      "Tocar el claxon para avisar al maquinista de que va a pasar.",
      "Detenerse obligatoriamente en su carril sin penetrar en el paso a nivel."
    ],
    options_ru: [
      "Ускориться, чтобы успеть проскочить до их полного закрытия.",
      "Посигналить клаксоном, предупреждая машиниста о проезде.",
      "Обязательно остановиться в своей полосе, не выезжая на переезд."
    ],
    correct_index: 2,
    explanation_es: "Está terminantemente prohibido penetrar en un paso a nivel cuando las barreras o semibarreras estén cerradas o en movimiento, o cuando el semáforo rojo lo prohíba.",
    explanation_ru: "Запрещено выезжать на пути, если шлагбаумы закрыты ИЛИ находятся в движении (начинают опускаться или подниматься).",
    trap_warning: "Движение шлагбаума (даже если он только шевельнулся) категорически запрещает въезд на рельсы!",
    linguistic_focus: "Prohibición taxativa: 'ningún usuario deberá penetrar cuyas barreras estén cerradas o en movimiento'.",
    vocabulary_hints: [
      { word: "barreras en movimiento", ru: "шлагбаумы в движении" },
      { word: "cruce sin demora", ru: "пересечение путей без задержек" }
    ]
  },
  {
    id: "quiz_t6_s34",
    statement_id: "T06_S34",
    section_num: 10,
    question_es: "Si un vehículo queda inmovilizado por avería sobre las vías férreas de un paso a nivel, ¿cuál es la primera medida que debe tomar el conductor?",
    question_ru: "Если автомобиль заглох на путях железнодорожного переезда, какое первое действие обязан предпринять водитель?",
    options_es: [
      "Desalojar rápidamente a todos los ocupantes del vehículo fuera de las vías.",
      "Intentar arrancar el motor repetidamente durante varios minutos.",
      "Colocar los triángulos de preseñalización a 50 metros sobre las vías del tren."
    ],
    options_ru: [
      "Быстро высадить (эвакуировать) всех пассажиров автомобиля за пределы путей.",
      "Пытаться непрерывно заводить мотор в течение нескольких минут.",
      "Пойти выставлять знаки аварийной остановки на рельсы за 50 метров."
    ],
    correct_index: 0,
    explanation_es: "La primera obligación ineludible es el rápido desalojo de los ocupantes para poner a salvo sus vidas. Después se intentará dejar el paso expedito y avisar a los maquinistas.",
    explanation_ru: "Первое и безусловное действие — спасение жизней: немедленно высадить всех пассажиров из машины и отвести от путей!",
    trap_warning: "Человеческая жизнь всегда важнее автомобиля: сначала высадка людей, потом попытки толкать машину!",
    linguistic_focus: "Prioridad de salvamento: 'rápido desalojo de los ocupantes del vehículo y dejar el paso expedito'.",
    vocabulary_hints: [
      { word: "rápido desalojo", ru: "быстрая высадка/эвакуация" },
      { word: "dejar el paso expedito", ru: "освободить путь" }
    ]
  },
  {
    id: "quiz_t6_s35",
    statement_id: "T06_S35",
    section_num: 11,
    question_es: "En un túnel con un solo carril para cada sentido de circulación, ¿qué maniobras están expresamente prohibidas?",
    question_ru: "В тоннеле с одной полосой для каждого направления движения, какие маневры категорически запрещены?",
    options_es: [
      "Únicamente el uso del alumbrado de posición.",
      "Parar, estacionar, cambiar el sentido de la marcha, marchar hacia atrás y adelantar.",
      "Únicamente el adelantamiento a ciclomotores."
    ],
    options_ru: [
      "Только использование габаритных огней.",
      "Остановка, стоянка, разворот, движение задним ходом и обгон.",
      "Только обгон мопедов."
    ],
    correct_index: 1,
    explanation_es: "En túneles rige la prohibición rigurosa de parar, estacionar, cambiar el sentido, marcha atrás y adelantar si sólo hay un carril por sentido. Además es obligatorio encender la luz de cruce.",
    explanation_ru: "В тоннелях запрещены остановка, стоянка, разворот, задний ход и обгон (если по одной полосе). Ближний свет фар обязателен всегда.",
    trap_warning: "В тоннеле с 1 полосой запрещены ВСЕ маневры, меняющие траекторию или направление движения!",
    linguistic_focus: "Catálogo de prohibiciones en túnel: 'prohibición de parar, estacionar, cambiar el sentido, marcha hacia atrás y adelantar'.",
    vocabulary_hints: [
      { word: "cambiar el sentido de la marcha", ru: "разворот на 180 градусов" },
      { word: "marchar hacia atrás", ru: "движение задним ходом" }
    ]
  },
  {
    id: "quiz_t6_s36",
    statement_id: "T06_S36",
    section_num: 11,
    question_es: "Dentro de un túnel, cuando no se pretenda adelantar, ¿qué distancia mínima de seguridad debe mantener un turismo con el vehículo que le precede?",
    question_ru: "Внутри тоннеля, если водитель не намерен совершать обгон, какую минимальную дистанцию безопасности обязан держать легковой автомобиль?",
    options_es: [
      "50 metros o un intervalo de 2 segundos.",
      "La distancia suficiente para no colisionar en frenazo, sin cifra fija.",
      "Al menos 100 metros o un intervalo mínimo de 4 segundos."
    ],
    options_ru: [
      "50 метров или интервал 2 секунды.",
      "Достаточную дистанцию, чтобы не врезаться, без точной цифры.",
      "Не менее 100 метров или временной интервал не менее 4 секунд."
    ],
    correct_index: 2,
    explanation_es: "En túneles la distancia de seguridad está cuantificada por ley: mínimo 100 metros (4 segundos) para vehículos de hasta 3.500 kg, y mínimo 150 metros (6 segundos) para vehículos de más de 3.500 kg.",
    explanation_ru: "В тоннелях закон устанавливает жесткую дистанцию: для легковых авто — минимум 100 метров (4 секунды); для грузовиков >3,5 т — минимум 150 метров (6 секунд).",
    trap_warning: "Вне тоннеля дистанция в метрах не фиксирована, а ВНУТРИ ТОННЕЛЯ — жестко 100 метров для легковых авто!",
    linguistic_focus: "Cuantificación métrica reforzada en túneles: 'al menos 100 metros o un intervalo mínimo de cuatro segundos'.",
    vocabulary_hints: [
      { word: "distancia en túnel: 100 m", ru: "дистанция в тоннеле 100 метров" },
      { word: "intervalo de 4 segundos", ru: "интервал 4 секунды" }
    ]
  },
  {
    id: "quiz_t6_s37",
    statement_id: "T06_S37",
    section_num: 11,
    question_es: "Si se produce un incendio en el vehículo dentro de un túnel y no es posible continuar la marcha, ¿qué debe hacer el conductor con las llaves y las puertas?",
    question_ru: "Если в автомобиле внутри тоннеля начался пожар и ехать дальше невозможно, что обязан сделать водитель с ключами и дверями?",
    options_es: [
      "Dejar las llaves puestas y las puertas abiertas sin seguro, apagando el motor y huyendo hacia el refugio en sentido contrario al fuego.",
      "Cerrar el vehículo con llave y bloquear las puertas para evitar saqueos.",
      "Llevarse las llaves consigo para que nadie pueda mover el vehículo."
    ],
    options_ru: [
      "Оставить ключи в замке зажигания, а двери открытыми и незапертыми, заглушить мотор и бежать к убежищу в направлении от огня.",
      "Запереть машину на ключ и заблокировать двери, чтобы ее не разграбили.",
      "Забрать ключи с собой, чтобы никто не мог сдвинуть автомобиль."
    ],
    correct_index: 0,
    explanation_es: "En incendio en túnel es vital dejar las llaves puestas y las puertas abiertas sin seguro para que los equipos de rescate y bomberos puedan desplazar el vehículo. Los ocupantes huyen a pie hacia la salida o refugio en sentido contrario al fuego.",
    explanation_ru: "При пожаре в тоннеле ключи ОСТАВЛЯЮТ В ЗАМКЕ, а двери НЕ ЗАПИРАЮТ, чтобы пожарные могли убрать машину с дороги. Люди бегут от огня к выходу.",
    trap_warning: "Ловушка экзамена: закрыть машину на ключ при пожаре в тоннеле категорически ЗАПРЕЩЕНО!",
    linguistic_focus: "Protocolo contra incendios en túnel: 'dejará la llave puesta y las puertas abiertas... en sentido contrario al fuego'.",
    vocabulary_hints: [
      { word: "dejar la llave puesta", ru: "оставить ключ в замке зажигания" },
      { word: "puertas abiertas sin seguro", ru: "незапертые двери" }
    ]
  },
  {
    id: "quiz_t6_s38",
    statement_id: "T06_S38",
    section_num: 11,
    question_es: "Cuando un conductor queda inmovilizado dentro de un túnel debido a una retención o atasco de tráfico, ¿debe abandonar el vehículo?",
    question_ru: "Когда водитель остановился внутри тоннеля из-за пробки (затора движения), должен ли он покидать автомобиль?",
    options_es: [
      "Sí, todos los ocupantes deben salir a la calzada para buscar la salida a pie.",
      "No, no deberán abandonar el vehículo; deben apagar el motor, conectar la emergencia y mantener luces de posición.",
      "Sí, para avisar al poste de socorro SOS del atasco."
    ],
    options_ru: [
      "Да, все пассажиры должны выйти на проезжую часть и идти пешком к выходу.",
      "Нет, покидать автомобиль запрещено; нужно заглушить мотор, включить аварийку и оставить габаритные огни.",
      "Да, чтобы добежать до будки SOS и сообщить о пробке."
    ],
    correct_index: 1,
    explanation_es: "Si la inmovilización es por tráfico (atasco), NO se abandona el vehículo por seguridad. Se debe apagar el motor para no acumular monóxido de carbono tóxico y mantener las luces de posición.",
    explanation_ru: "При пробке выходить из машины в тоннеле ЗАПРЕЩЕНО. Водитель глушит двигатель (чтобы не отравиться выхлопными газами) и оставляет габариты.",
    trap_warning: "Различие DGT: при пожаре/аварии машину покидают, при заторе/пробке — остаются внутри и глушат двигатель!",
    linguistic_focus: "Conducta en retención: 'no deberán abandonar el vehículo; apagará el motor y mantendrá luces de posición'.",
    vocabulary_hints: [
      { word: "necesidades de la circulación (atasco)", ru: "затор / дорожная пробка" },
      { word: "no abandonar el vehículo", ru: "не покидать автомобиль" }
    ]
  }
];

console.log(`Writing data files for Tema 6...`);
const dataDir = path.resolve(__dirname, '..', 'data');
const rulesPath = path.join(dataDir, 'tema_6_linguistic_rules.json');
const quizPath = path.join(dataDir, 'tema_6_quiz.json');

fs.writeFileSync(rulesPath, JSON.stringify(rules, null, 2), 'utf-8');
console.log(`✓ Saved ${rules.length} rules to ${rulesPath}`);

fs.writeFileSync(quizPath, JSON.stringify(quiz, null, 2), 'utf-8');
console.log(`✓ Saved ${quiz.length} quiz questions to ${quizPath}`);
