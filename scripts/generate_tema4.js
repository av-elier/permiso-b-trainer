// Generator script for Tema 4: La vía y utilización de carriles
// Deontic & Linguistic breakdown (38 statements) + 1:1 DGT Permiso B Quiz Bank (38 questions)

const fs = require('fs');
const path = require('path');

const rules = [
  {
    id: "T04_S01",
    section_num: 1,
    section_title_es: "1. Vía urbana y vía interurbana",
    section_title_ru: "1. Городская улица и загородная дорога",
    source_text_es: "La vía es el camino terrestre por donde se circula y transita. Se distingue la vía interurbana, que es toda vía pública situada fuera de poblado, y la vía urbana, que es toda vía pública situada dentro de poblado, excepto las travesías.",
    translation_ru: "Дорога — это наземный путь, по которому осуществляется движение и проезд. Различают загородную дорогу (vía interurbana), являющуюся любой дорогой общего пользования вне населенного пункта, и городскую улицу (vía urbana), являющуюся любой дорогой общего пользования внутри населенного пункта, за исключением сквозных проездов (травесий).",
    linguistic_breakdown: {
      syntax_pattern: "Oración compuesta copulativa y adversativa con cláusula exceptiva estricta ('excepto las travesías').",
      deontic_modality: "DEFINICIÓN NORMATIVA TAXATIVA",
      modality_marker: "se distingue, es toda vía pública situada..., excepto",
      subject_target: "Todos los conductores y usuarios de la vía",
      scope_categories: ["Conceptos generales de vías", "Ámbito territorial urbano e interurbano"],
      action_predicate: "Delimitación conceptual y jurídica del espacio público de circulación",
      conditions_exceptions: "Las travesías transcurren por poblado pero conservan carácter interurbano especial",
      legal_consequences: "Aplicación diferenciada del régimen de velocidades, alumbrado y preferencia según el tipo de vía"
    },
    key_vocabulary: [
      { term: "vía interurbana", pos: "sustantivo + adjetivo", translation_ru: "загородная дорога", note: "Всякая дорога общего пользования вне населенного пункта" },
      { term: "vía urbana", pos: "sustantivo + adjetivo", translation_ru: "городская улица", note: "Дорога в черте города, за исключением травесий" },
      { term: "poblado", pos: "sustantivo", translation_ru: "населенный пункт", note: "Пространство между въездным и выездным знаками города" }
    ]
  },
  {
    id: "T04_S02",
    section_num: 1,
    section_title_es: "1. Travesía y variante de población",
    section_title_ru: "1. Травесия и объездная дорога",
    source_text_es: "Travesía es el tramo de carretera que discurre por poblado. No tendrán la consideración de travesías aquellos tramos que dispongan de una alternativa viaria o variante a la cual tiene acceso.",
    translation_ru: "Травесия (travesía) — это участок загородной дороги, проходящий через территорию населенного пункта. Участки дороги, имеющие объездную альтернативу или вариант объезда (variante) с доступом к нему, не считаются травесией.",
    linguistic_breakdown: {
      syntax_pattern: "Oración con definición legal principal y condición resolutoria/negativa de exclusión ('No tendrán la consideración...').",
      deontic_modality: "DEFINICIÓN / EXCLUSIÓN NORMATIVA",
      modality_marker: "es el tramo de carretera, no tendrán la consideración",
      subject_target: "Conductores y administraciones públicas",
      scope_categories: ["Clasificación de carreteras", "Tramos urbanos especiales"],
      action_predicate: "Calificación jurídica del tramo de carretera en función de la existencia de circunvalación o variante",
      conditions_exceptions: "Si existe una variante practicable que absorbe el tráfico de paso, el tramo pierde la condición legal de travesía",
      legal_consequences: "En travesía rigen límites generales de poblado (50 km/h) pero reglas de uso de carril interurbanas"
    },
    key_vocabulary: [
      { term: "travesía", pos: "sustantivo", translation_ru: "травесия (сквозной проезд трассы через город)", note: "Участок загородной дороги в пределах городской черты" },
      { term: "variante de población", pos: "sustantivo + locución", translation_ru: "обход населенного пункта", note: "Объездная дорога, исключающая движение транзита через центр" },
      { term: "alternativa viaria", pos: "sustantivo + adjetivo", translation_ru: "альтернативный объездной путь", note: "Маршрут в объезд жилой зоны" }
    ]
  },
  {
    id: "T04_S03",
    section_num: 1,
    section_title_es: "1. Autopista y sus características exclusivas",
    section_title_ru: "1. Автомагистраль и ее исключительные характеристики",
    source_text_es: "Autopista es la carretera especialmente proyectada, construida y señalizada como tal para la exclusiva circulación de automóviles, que no tiene acceso a las propiedades colindantes, no cruza a nivel ninguna otra vía o línea de ferrocarril, y consta de distintas calzadas para cada sentido separadas por una franja no destinada a la circulación.",
    translation_ru: "Автомагистраль (autopista) — это дорога, специально спроектированная, построенная и обозначенная для исключительного движения автомобилей, которая не имеет прямого доступа к прилегающим территориям, не пересекается на одном уровне с другими путями или ж/д линиями и состоит из раздельных проезжих частей для каждого направления, разделенных полосой, не предназначенной для движения.",
    linguistic_breakdown: {
      syntax_pattern: "Oración compleja con predicación de exclusividad ('exclusiva circulación') y enumeración cumulativa negativa de condiciones técnicas ('no tiene acceso...', 'no cruza a nivel...').",
      deontic_modality: "DEFINICIÓN CON RESERVA EXCLUSIVA Y PROHIBICIÓN ESTRUCTURAL",
      modality_marker: "para la exclusiva circulación, no tiene acceso a las propiedades, no cruza a nivel",
      subject_target: "Automóviles y usuarios de la red de alta capacidad",
      scope_categories: ["Red de carreteras de alta capacidad", "Autopistas"],
      action_predicate: "Reserva absoluta para vehículos automóviles y blindaje ante accesos directos o cruces a nivel",
      conditions_exceptions: "Prohibido a peatones, ciclos, ciclomotores, vehículos agrícolas y de tracción animal",
      legal_consequences: "Velocidad genérica 120 km/h y prohibición radical de cambio de sentido en calzada o marcha atrás"
    },
    key_vocabulary: [
      { term: "autopista", pos: "sustantivo", translation_ru: "автомагистраль", note: "Знак S-1, отсутствие прямого доступа к участкам, физическая медиана" },
      { term: "propiedades colindantes", pos: "sustantivo + adjetivo", translation_ru: "прилегающие земельные участки / владения", note: "Участки вдоль дороги, к которым у автописты нет прямого съезда" },
      { term: "cruce a nivel", pos: "sustantivo + locución", translation_ru: "пересечение в одном уровне", note: "Категорически запрещено и конструктивно исключено на автопистах" }
    ]
  },
  {
    id: "T04_S04",
    section_num: 1,
    section_title_es: "1. Autovía y distinción con la autopista",
    section_title_ru: "1. Автовия и отличие от автомагистрали",
    source_text_es: "Autovía es la carretera especialmente proyectada, construida y señalizada como tal que consta de distintas calzadas para cada sentido separadas entre sí, no cruza a nivel ninguna otra vía de comunicación o servidumbre, y tiene acceso limitado a las propiedades colindantes.",
    translation_ru: "Скоростная трасса (autovía) — это дорога, специально спроектированная, построенная и обозначенная, которая состоит из раздельных проезжих частей для каждого направления движения, не имеет пересечений в одном уровне с другими путями и имеет ограниченный доступ к прилегающим территориям.",
    linguistic_breakdown: {
      syntax_pattern: "Oración técnica descriptiva con cláusula de restricción graduada ('acceso limitado a las propiedades colindantes').",
      deontic_modality: "DEFINICIÓN TÉCNICO-JURÍDICA DIFERENCIAL",
      modality_marker: "consta de distintas calzadas, tiene acceso limitado",
      subject_target: "Conductores de la red viaria",
      scope_categories: ["Vías de alta capacidad", "Autovías"],
      action_predicate: "Establecimiento de estándares de alta capacidad con acceso colindante limitado",
      conditions_exceptions: "Diferencia clave con la autopista: la autopista NO tiene ningún acceso colindante; la autovía tiene acceso LIMITADO",
      legal_consequences: "Los ciclistas mayores de 14 años pueden circular por el arcén de las autovías salvo prohibición expresa por señal"
    },
    key_vocabulary: [
      { term: "autovía", pos: "sustantivo", translation_ru: "скоростная дорога (автовия)", note: "Знак S-1a, раздельные проезжие части, доступ к участкам ограничен" },
      { term: "acceso limitado", pos: "sustantivo + adjetivo", translation_ru: "ограниченный доступ", note: "Главное отличие от автописты (где доступа нет вовсе)" },
      { term: "servidumbre de paso", pos: "sustantivo + locución", translation_ru: "сервитут проезда / проход", note: "Право прохода через чужую территорию, исключенное на трассе" }
    ]
  },
  {
    id: "T04_S05",
    section_num: 1,
    section_title_es: "1. Vía para automóviles y carretera convencional",
    section_title_ru: "1. Дорога для автомобилей и обычная дорога",
    source_text_es: "Vía para automóviles es la carretera reservada exclusivamente a la circulación de automóviles, con una sola calzada y limitación total de accesos a propiedades colindantes (señal S-3); carretera convencional es toda aquella vía pública pavimentada fuera de poblado que no reúne las características de autopista, autovía o vía para automóviles.",
    translation_ru: "Дорога для автомобилей (vía para automóviles) — это дорога, предназначенная исключительно для движения автомобилей, с единой проезжей частью и полным ограничением доступа к прилегающим территориям (знак S-3); обычная дорога (carretera convencional) — это любая загородная дорога с твердым покрытием, не отвечающая характеристикам автомагистрали, автовии или дороги для автомобилей.",
    linguistic_breakdown: {
      syntax_pattern: "Oración yuxtapuesta binaria con definición positiva de categoría específica y definición residual por exclusión ('toda aquella que no reúne...').",
      deontic_modality: "DEFINICIÓN Y CLASIFICACIÓN RESIDUAL",
      modality_marker: "reservada exclusivamente, con una sola calzada, no reúne las características",
      subject_target: "Todos los vehículos y usuarios",
      scope_categories: ["Clasificación de carreteras", "Red convencional"],
      action_predicate: "Identificación de vías de calzada única de tráfico exclusivo frente a la red convencional general",
      conditions_exceptions: "En vías para automóviles está prohibido el tráfico no motorizado y vehículos no automóviles (ciclos, ciclomotores)",
      legal_consequences: "Velocidad genérica en carretera convencional y vía para automóviles: 90 km/h para turismos"
    },
    key_vocabulary: [
      { term: "vía para automóviles", pos: "sustantivo + locución", translation_ru: "дорога для автомобилей", note: "Знак S-3, только для автомобилей, одна проезжая часть без медианы" },
      { term: "carretera convencional", pos: "sustantivo + adjetivo", translation_ru: "обычная загородная дорога", note: "Всякая трасса, не являющаяся autopista, autovía или vía para automóviles" },
      { term: "calzada única", pos: "sustantivo + adjetivo", translation_ru: "единая проезжая часть", note: "Оба встречных направления делят одно асфальтовое полотно" }
    ]
  },
  {
    id: "T04_S06",
    section_num: 1,
    section_title_es: "1. Vía de servicio, circunvalación y red arterial",
    section_title_ru: "1. Служебная дорога, окружная дорога и артериальная сеть",
    source_text_es: "La vía o calzada de servicio es un camino sensiblemente paralelo a una carretera, respecto de la cual tiene carácter secundario y sirve a las propiedades contiguas; la carretera de circunvalación es la que rodea total o parcialmente una población enlazando las vías que afluyen a ella.",
    translation_ru: "Сервисная или служебная дорога (vía de servicio) — это путь, параллельный основной дороге, носящий по отношению к ней второстепенный характер и обслуживающий прилегающие объекты; окружная дорога (carretera de circunvalación) — это дорога, огибающая населенный пункт полностью или частично и связывающая примыкающие к нему магистрали.",
    linguistic_breakdown: {
      syntax_pattern: "Oración coordinada copulativa que establece definiciones funcionales de infraestructuras auxiliares.",
      deontic_modality: "DEFINICIÓN FUNCIONAL DE INFRAESTRUCTURAS",
      modality_marker: "es un camino sensiblemente paralelo, tiene carácter secundario, rodea total o parcialmente",
      subject_target: "Conductores en accesos urbanos e interurbanos",
      scope_categories: ["Elementos viarios auxiliares", "Distribución de tráfico"],
      action_predicate: "Canalización de tráficos locales y derivación de tráficos de paso periféricos",
      conditions_exceptions: "En vías de servicio la velocidad está supeditada al tramo y los accesos a la calzada principal deben realizarse por carriles de aceleración",
      legal_consequences: "Prohíbe la incorporación indebida o directa fuera de los ramales habilitados"
    },
    key_vocabulary: [
      { term: "vía de servicio", pos: "sustantivo + locución", translation_ru: "сервисная/боковая дорога", note: "Второстепенная полоса обслуживания придорожных заправок, гостиниц и ферм" },
      { term: "carretera de circunvalación", pos: "sustantivo + locución", translation_ru: "окружная/кольцевая дорога", note: "Дорога вокруг города, соединяющая лучевые трассы" },
      { term: "carácter secundario", pos: "sustantivo + adjetivo", translation_ru: "второстепенный характер", note: "Подчиненность основной магистрали" }
    ]
  },
  {
    id: "T04_S07",
    section_num: 2,
    section_title_es: "2. Plataforma, calzada, mediana, arcén y berma",
    section_title_ru: "2. Платформа, проезжая часть, медиана, обочина и берма",
    source_text_es: "La plataforma es la zona de la carretera dedicada al uso de vehículos formada por la calzada y los arcenes; la mediana es la franja longitudinal entre dos plataformas separadas no destinada a la circulación; el arcén es la franja longitudinal afirmada contigua a la calzada no destinada al uso ordinario de automóviles; la berma es la franja comprendida entre el borde exterior del arcén y la cuneta o talud.",
    translation_ru: "Платформа (plataforma) — это зона дороги для транспортных средств, состоящая из проезжей части и обочин; медиана (mediana) — разделительная полоса между платформами, не предназначенная для движения; обочина (arcén) — укрепленная полоса вдоль проезжей части, не предназначенная для обычного движения автомобилей; берма (berma) — полоса между внешней границей обочины и кюветом/откосом.",
    linguistic_breakdown: {
      syntax_pattern: "Estructura encadenada copulativa de definiciones anatómicas de la sección transversal de la carretera.",
      deontic_modality: "DEFINICIÓN ESTRUCTURAL DE ELEMENTOS VIARIOS",
      modality_marker: "dedicada al uso, no destinada a la circulación, no destinada al uso ordinario",
      subject_target: "Todos los conductores y usuarios",
      scope_categories: ["Anatomía de la vía pública", "Partes de la carretera"],
      action_predicate: "Delimitación espacial y funcional de los componentes de la sección transversal",
      conditions_exceptions: "En la mediana está terminantemente prohibido circular, parar o estacionar en cualquier circunstancia",
      legal_consequences: "Circular indebidamente por la mediana o el arcén constituye infracción grave"
    },
    key_vocabulary: [
      { term: "plataforma", pos: "sustantivo", translation_ru: "платформа (земляное полотно)", note: "Calzada + arcenes (проезжая часть плюс обочины)" },
      { term: "calzada", pos: "sustantivo", translation_ru: "проезжая часть", note: "Часть дороги, предназначенная непосредственно для движения ТС" },
      { term: "mediana", pos: "sustantivo", translation_ru: "разделительная полоса (медиана)", note: "Полоса земли или бетона между встречными проезжими частями" },
      { term: "arcén", pos: "sustantivo", translation_ru: "обочина", note: "Укрепленная полоса сбоку проезжей части для аварийных ситуаций и спецтранспорта" },
      { term: "berma", pos: "sustantivo", translation_ru: "берма", note: "Полоса от внешнего края обочины до водоотводной канавы (cuneta)" }
    ]
  },
  {
    id: "T04_S08",
    section_num: 2,
    section_title_es: "2. Definición técnico-jurídica de carril",
    section_title_ru: "2. Понятие полосы движения",
    source_text_es: "Se define como carril la banda longitudinal en que puede estar subdividida la calzada, esté o no delimitada por marcas viales longitudinales, siempre que tenga una anchura suficiente para permitir la circulación de una fila de automóviles que no sean motocicletas.",
    translation_ru: "Полосой движения (carril) признается продольная полоса, на которую может быть разделена проезжая часть, независимо от наличия продольной разметки, при условии, что ее ширина достаточна для движения в один ряд автомобилей, не являющихся мотоциклами.",
    linguistic_breakdown: {
      syntax_pattern: "Oración condicional restrictiva ('siempre que tenga...') con cláusula concesiva de señalización ('esté o no delimitada').",
      deontic_modality: "DEFINICIÓN TÉCNICO-JURÍDICA CONDICIONAL",
      modality_marker: "esté o no delimitada, siempre que tenga una anchura suficiente",
      subject_target: "Todos los conductores",
      scope_categories: ["Subdivisión de la calzada", "Concepto normativo de carril"],
      action_predicate: "Establecimiento de la existencia jurídica de un carril por su dimensión física operativa",
      conditions_exceptions: "Dos motocicletas pueden compartir un carril en paralelo, pero la anchura del carril se mide por un turismo",
      legal_consequences: "La ausencia de líneas pintadas no anula la existencia de carriles si la anchura permite filas de automóviles"
    },
    key_vocabulary: [
      { term: "carril", pos: "sustantivo", translation_ru: "полоса движения", note: "Полоса шириной для движения одного ряда легковых авто (не мотоциклов)" },
      { term: "marcas viales longitudinales", pos: "sustantivo + adjetivo", translation_ru: "продольная дорожная разметка", note: "Линии разметки, делящие дорогу на полосы" },
      { term: "fila de automóviles", pos: "sustantivo + locución", translation_ru: "ряд автомобилей", note: "Движение друг за другом в одной струе" }
    ]
  },
  {
    id: "T04_S09",
    section_num: 3,
    section_title_es: "3. Glorieta frente a glorieta partida",
    section_title_ru: "3. Круговой перекресток и «разрезанный круг»",
    source_text_es: "La glorieta es una intersección en la que los tramos confluyentes se comunican a través de un anillo en el que se establece una circulación rotatoria alrededor de una isleta central; no tienen la consideración de glorietas las denominadas glorietas partidas en las que dos tramos opuestos se conectan directamente atravesando la isleta central sin rodearla.",
    translation_ru: "Круговой перекресток (glorieta) — это перекресток, где примыкающие дороги соединяются кольцом с круговым движением вокруг центрального островка; перекрестки с разрезанным кругом (glorietas partidas), где встречные потоки пересекают центральный островок напрямую без объезда кольца, не считаются круговыми перекрестками.",
    linguistic_breakdown: {
      syntax_pattern: "Oración distributiva con contraste excluyente taxativo ('no tienen la consideración de glorietas...').",
      deontic_modality: "DEFINICIÓN Y DISTINCIÓN NORMATIVA TAXATIVA",
      modality_marker: "circulación rotatoria alrededor de una isleta central, no tienen la consideración",
      subject_target: "Todos los conductores en intersecciones",
      scope_categories: ["Intersecciones giratorias", "Nudos viarios"],
      action_predicate: "Diferenciación reglamentaria entre anillos rotatorios puros y cruces canalizados partidos",
      conditions_exceptions: "En la glorieta partida la prioridad se rige por señales verticales o semáforos, no por la regla general de rotondas",
      legal_consequences: "En glorieta pura quien circula por el anillo tiene prioridad sobre quien accede; en glorieta partida no aplica automáticamente"
    },
    key_vocabulary: [
      { term: "glorieta", pos: "sustantivo", translation_ru: "круговой перекресток (ротонда)", note: "Круговое движение по кольцу вокруг цельного островка" },
      { term: "glorieta partida", pos: "sustantivo + adjetivo", translation_ru: "перекресток с разрезанным кругом", note: "Прямой сквозной проезд через центральный островок; не является ротондой" },
      { term: "isleta central", pos: "sustantivo + adjetivo", translation_ru: "центральный островок", note: "Возвышение или зона в центре кругового перекрестка" }
    ]
  },
  {
    id: "T04_S10",
    section_num: 4,
    section_title_es: "4. Vías ciclistas y sendas ciclopeatonales",
    section_title_ru: "4. Велосипедные пути и велопешеходные дорожки",
    source_text_es: "La vía ciclista es la vía acondicionada para bicicletas; se subdivide en carril-bici (adosado a la calzada), carril-bici protegido (con elementos físicos de separación), acera-bici (sobre la acera), pista-bici (segregada del tráfico con trazado independiente) y senda ciclopeatonal (para peatones y ciclos en espacios abiertos donde los ciclos deben reducir la velocidad ante peatones).",
    translation_ru: "Велосипедная дорожка (vía ciclista) — это путь, обустроенный для велосипедов; подразделяется на carril-bici (примыкает к проезжей части), carril-bici protegido (с физическими барьерами), acera-bici (на тротуаре), pista-bici (полностью изолированная с независимой трассировкой) и senda ciclopeatonal (совмещенная для пешеходов и велосипедов в парках, где велосипедисты обязаны снижать скорость при наличии пешеходов).",
    linguistic_breakdown: {
      syntax_pattern: "Oración enumerativa jerárquica con cláusula modal subordinada de convivencia obligatoria ('deben reducir la velocidad').",
      deontic_modality: "CLASIFICACIÓN ESTRUCTURAL Y OBLIGACIÓN CONDUCTUAL",
      modality_marker: "se subdivide en, adosado a la calzada, deben reducir la velocidad",
      subject_target: "Ciclistas, conductores de VMP y peatones",
      scope_categories: ["Movilidad ciclista", "Infraestructura ciclopeatonal"],
      action_predicate: "Tipificación de los espacios ciclistas y subordinación de velocidad en zonas compartidas",
      conditions_exceptions: "En sendas ciclopeatonales los peatones tienen preferencia y los ciclistas deben moderar la marcha",
      legal_consequences: "Los vehículos automóviles tienen prohibido invadir o circular por cualquier tipo de vía ciclista"
    },
    key_vocabulary: [
      { term: "carril-bici", pos: "sustantivo", translation_ru: "велополоса на проезжей части", note: "Выделенная полоса на проезжей части в одном или двух направлениях" },
      { term: "carril-bici protegido", pos: "sustantivo + adjetivo", translation_ru: "защищенная велополоса", note: "Имеет физические резиновые или металлические разделители" },
      { term: "acera-bici", pos: "sustantivo", translation_ru: "велодорожка на тротуаре", note: "Размечена непосредственно на пешеходном тротуаре" },
      { term: "pista-bici", pos: "sustantivo", translation_ru: "изолированная велотрасса", note: "Обособленная трасса вдали от автодорог" },
      { term: "senda ciclopeatonal", pos: "sustantivo + adjetivo", translation_ru: "велопешеходная дорожка", note: "Общая парковая дорожка, где велосипеды обязаны замедляться перед пешеходами" }
    ]
  },
  {
    id: "T04_S11",
    section_num: 5,
    section_title_es: "5. Posición en la calzada: regla general",
    section_title_ru: "5. Положение на проезжей части: общее правило",
    source_text_es: "Como norma general, se debe circular por la derecha de la calzada y lo más cerca posible de su borde derecho, especialmente en las curvas y cambios de rasante de reducida visibilidad, dejando completamente libre la mitad de la calzada que corresponda al sentido contrario.",
    translation_ru: "По общему правилу движение осуществляется по правой стороне проезжей части и как можно ближе к правому краю, особенно на поворотах и переломах продольного профиля дороги с ограниченной видимостью, оставляя полностью свободной левую половину проезжей части для встречного движения.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato general imperativo ('se debe circular por la derecha') reforzado con circunstancial enfático de riesgo ('especialmente en las curvas...').",
      deontic_modality: "OBLIGACIÓN GENERAL PRIMARIA",
      modality_marker: "como norma general, se debe circular por la derecha, lo más cerca posible",
      subject_target: "Todos los conductores de vehículos",
      scope_categories: ["Sentido de la circulación", "Posicionamiento preventivo"],
      action_predicate: "Ocupación de la mitad derecha y aproximación al borde en tramos críticos",
      conditions_exceptions: "Incluso en calzadas sin líneas divisorias pintadas rige la obligación estricta de dejar libre la mitad izquierda",
      legal_consequences: "Circular invadiendo el sentido contrario en tramos de visibilidad reducida constituye falta muy grave y delito"
    },
    key_vocabulary: [
      { term: "borde derecho", pos: "sustantivo + adjetivo", translation_ru: "правый край проезжей части", note: "Место, к которому следует держаться ближе всего" },
      { term: "cambio de rasante", pos: "sustantivo + locución", translation_ru: "перелом продольного профиля дороги", note: "Участок смены подъема на спуск, где скрывается встречный транспорт" },
      { term: "reducida visibilidad", pos: "adjetivo + sustantivo", translation_ru: "ограниченная видимость", note: "Условия, когда видимость дороги вперед недостаточна для безопасного маневра" }
    ]
  },
  {
    id: "T04_S12",
    section_num: 5,
    section_title_es: "5. Refugios, isletas y dispositivos de guía",
    section_title_ru: "5. Островки безопасности и направляющие устройства",
    source_text_es: "Cuando en la vía existan refugios, isletas o dispositivos de guía, se circulará por la parte de la calzada que quede a la derecha de éstos en el sentido de la marcha, salvo cuando estén situados en una vía de sentido único o dentro de una calzada de un solo sentido, en cuyo caso se podrá circular por cualquiera de los dos lados.",
    translation_ru: "При наличии на дороге островков безопасности (refugios), направляющих островков (isletas) или разделительных устройств, движение осуществляется справа от них по ходу движения, за исключением случаев, когда они расположены на дороге с односторонним движением, где разрешается объезжать их с любой из двух сторон.",
    linguistic_breakdown: {
      syntax_pattern: "Oración condicional reglamentaria con excepción explícita introducida por locución adversativa ('salvo cuando estén situados...').",
      deontic_modality: "OBLIGACIÓN CON EXCEPCIÓN PERMISIVA",
      modality_marker: "se circulará por la parte... a la derecha, salvo cuando, se podrá circular por cualquiera",
      subject_target: "Todos los conductores",
      scope_categories: ["Dispositivos de canalización de tráfico", "Direccionalidad"],
      action_predicate: "Dejar el refugio o isleta a la izquierda en doble sentido; libre elección en sentido único",
      conditions_exceptions: "En doble sentido es obligatorio rebasarlo por la derecha; rebasarlo por la izquierda implica invadir sentido contrario",
      legal_consequences: "Pasar un refugio por la izquierda en vía de doble sentido supone infracción muy grave"
    },
    key_vocabulary: [
      { term: "refugio", pos: "sustantivo", translation_ru: "островок безопасности", note: "Зона на проезжей части, защищающая пешеходов при переходе" },
      { term: "isleta", pos: "sustantivo", translation_ru: "направляющий островок", note: "Элемент разметки или конструкции, разделяющий транспортные потоки" },
      { term: "vía de sentido único", pos: "sustantivo + locución", translation_ru: "дорога с односторонним движением", note: "Дорога, где разрешен объезд препятствий с обеих сторон" }
    ]
  },
  {
    id: "T04_S13",
    section_num: 5,
    section_title_es: "5. Circulación en plazas y glorietas",
    section_title_ru: "5. Движение по площадям и кольцам",
    source_text_es: "En las plazas, glorietas y encuentros de vías, los vehículos deberán circular dejando a su izquierda el centro de aquéllas, girando en sentido contrario a las agujas del reloj.",
    translation_ru: "На площадях, круговых перекрестках и слияниях дорог транспортные средства обязаны двигаться, оставляя их центр слева от себя, то есть вращаясь против часовой стрелки.",
    linguistic_breakdown: {
      syntax_pattern: "Precepto imperativo directo con verbo modalizador ('deberán circular dejando a su izquierda...').",
      deontic_modality: "OBLIGACIÓN CINEMÁTICA ESTRICTA",
      modality_marker: "deberán circular dejando a su izquierda",
      subject_target: "Todos los conductores",
      scope_categories: ["Intersecciones giratorias", "Sentido de giro"],
      action_predicate: "Circulación rotatoria antihoraria obligatoria",
      conditions_exceptions: "No se permite en ningún caso girar en sentido horario (dejando el centro a la derecha)",
      legal_consequences: "Girar en sentido contrario en una glorieta se sanciona como conducción temeraria en sentido contrario"
    },
    key_vocabulary: [
      { term: "encuentro de vías", pos: "sustantivo + locución", translation_ru: "слияние/перекресток дорог", note: "Узел, где соединяются несколько дорог" },
      { term: "dejando a su izquierda", pos: "locución verbal", translation_ru: "оставляя слева от себя", note: "Золотое правило движения по кругу в Испании" },
      { term: "sentido antihorario", pos: "sustantivo + adjetivo", translation_ru: "направление против часовой стрелки", note: "Единственно разрешенное направление вращения" }
    ]
  },
  {
    id: "T04_S14",
    section_num: 5,
    section_title_es: "5. Progresión normal del tráfico",
    section_title_ru: "5. Движение в транспортном потоке",
    source_text_es: "Se entiende por progresión normal el circular dentro de la corriente del tráfico adaptándose a ella sin alterar injustificadamente la posición en la calzada, manteniendo la debida separación, velocidad adecuada y observación constante por delante, por detrás y por los costados.",
    translation_ru: "Под обычным движением в потоке (progresión normal) понимается езда в общем транспортном потоке с адаптацией к его условиям без необоснованной смены положения на полосе, с соблюдением дистанции, безопасной скорости и непрерывным наблюдением спереди, сзади и по бокам.",
    linguistic_breakdown: {
      syntax_pattern: "Definición sustantiva con predicación de principios de seguridad vial coordinados por gerundios y frases preposicionales.",
      deontic_modality: "DEFINICIÓN DOCTRINAL Y OBLIGACIÓN PREVENTIVA",
      modality_marker: "sin alterar injustificadamente, manteniendo la debida separación",
      subject_target: "Todos los conductores en circulación continua",
      scope_categories: ["Conducción fluida y segura", "Comportamiento en flujo continuo"],
      action_predicate: "Adaptación armónica a la corriente circulatoria con estabilidad posicional",
      conditions_exceptions: "Los zigzags o cambios de carril continuos injustificados están prohibidos",
      legal_consequences: "El cambio reiterado de carril sin causa entorpeciendo el tráfico acarrea sanción por conducción negligente"
    },
    key_vocabulary: [
      { term: "progresión normal", pos: "sustantivo + adjetivo", translation_ru: "движение в общем потоке", note: "Плавное движение без резких маневров и перестроений" },
      { term: "corriente del tráfico", pos: "sustantivo + locución", translation_ru: "транспортный поток", note: "Общая масса движущихся по дороге ТС" },
      { term: "observación constante", pos: "sustantivo + adjetivo", translation_ru: "постоянный круговой обзор", note: "Контроль зеркал, мертвых зон и дороги впереди" }
    ]
  },
  {
    id: "T04_S15",
    section_num: 6,
    section_title_es: "6. Peatones en poblado frente a fuera de poblado",
    section_title_ru: "6. Пешеходы в городе и вне населенного пункта",
    source_text_es: "En vías urbanas, los peatones transitarán por las zonas peatonales o por la acera y, si deben usar la calzada, lo harán por la derecha o por la izquierda según convenga; fuera de poblado y en travesías, los peatones están obligados a circular por la izquierda para ver aproximarse de frente a los vehículos.",
    translation_ru: "В населенных пунктах пешеходы двигаются по пешеходным зонам или тротуарам, а при необходимости выхода на проезжую часть — справа или слева по обстановке; вне населенных пунктов и на травесиях пешеходы обязаны двигаться по левой стороне (обочине или краю), чтобы видеть приближающиеся навстречу автомобили.",
    linguistic_breakdown: {
      syntax_pattern: "Antítesis regulatoria urbano vs interurbano con cláusula teleológica explicativa ('para ver aproximarse de frente').",
      deontic_modality: "OBLIGACIÓN DE SENTIDO DE MARCHA PEATONAL",
      modality_marker: "transitarán por, si deben usar..., están obligados a circular por la izquierda",
      subject_target: "Peatones que circulan por vías públicas",
      scope_categories: ["Seguridad peatonal", "Ubicación en la vía según zona"],
      action_predicate: "Obligación de marchar de cara al tráfico fuera de poblado para anticipar peligros",
      conditions_exceptions: "Se permite excepcionalmente ir por la derecha si por razones de visibilidad o seguridad fuera más aconsejable",
      legal_consequences: "Caminar por la derecha en carretera interurbana sin causa justificada supone sanción económica"
    },
    key_vocabulary: [
      { term: "circular por la izquierda", pos: "locución verbal", translation_ru: "двигаться по левой стороне", note: "Обязанность пешехода за городом — идти лицом к встречному потоку" },
      { term: "ver de frente", pos: "locución verbal", translation_ru: "видеть приближающиеся спереди авто", note: "Главная цель правила: зрительный контакт с приближающимся водителем" },
      { term: "zona peatonal", pos: "sustantivo + adjetivo", translation_ru: "пешеходная зона", note: "Тротуар, пешеходная улица, аллея" }
    ]
  },
  {
    id: "T04_S16",
    section_num: 6,
    section_title_es: "6. Excepciones a la marcha peatonal por la izquierda fuera de poblado",
    section_title_ru: "6. Исключения из движения пешеходов слева за городом",
    source_text_es: "Fuera de poblado, deberán circular obligatoriamente por la derecha: quienes empujen o arrastren un ciclo o ciclomotor de dos ruedas, carros de mano o similares, las personas que se desplacen en silla de ruedas, y los grupos de peatones que formen un cortejo.",
    translation_ru: "Вне населенного пункта обязаны двигаться по правой стороне: лица, толкающие или везущие двухколесный велосипед или мопед, ручные тележки; лица в инвалидных колясках; а также группы пешеходов или организованные колонны/шествия.",
    linguistic_breakdown: {
      syntax_pattern: "Oración directiva preceptiva con lista cerrada y taxativa de sujetos exceptuados de la regla general de la izquierda.",
      deontic_modality: "OBLIGACIÓN EXCEPCIONAL TAXATIVA",
      modality_marker: "deberán circular obligatoriamente por la derecha",
      subject_target: "Peatones con elementos rodantes, sillas de ruedas y comitivas",
      scope_categories: ["Excepciones de circulación peatonal", "Grupos vulnerables"],
      action_predicate: "Desplazamiento por el arcén o borde derecho para no colisionar de frente con ciclistas o coches",
      conditions_exceptions: "Los ciclos montados van por la calzada/arcén derecho; si se empujan a pie, también van por la derecha",
      legal_consequences: "Circular por la izquierda empujando un ciclomotor en carretera es antirreglamentario y peligroso"
    },
    key_vocabulary: [
      { term: "empujar un ciclo o ciclomotor", pos: "verbo + sustantivo", translation_ru: "катить велосипед или мопед", note: "Пешеход с велосипедом/мопедом обязан идти СПРАВА" },
      { term: "silla de ruedas", pos: "sustantivo + locución", translation_ru: "инвалидная коляска", note: "Лица в колясках за городом двигаются СПРАВА" },
      { term: "cortejo", pos: "sustantivo", translation_ru: "организованная колонна / процессия", note: "Группа людей в шествии идет СПРАВА" }
    ]
  },
  {
    id: "T04_S17",
    section_num: 6,
    section_title_es: "6. Visibilidad nocturna de peatones (150 metros)",
    section_title_ru: "6. Видимость пешеходов ночью (150 метров)",
    source_text_es: "Fuera de poblado, entre el ocaso y la salida del sol o bajo condiciones que disminuyan la visibilidad, los peatones que circulen por la calzada o el arcén deberán llevar un elemento luminoso o retrorreflectante homologado que sea visible a una distancia mínima de 150 metros.",
    translation_ru: "Вне населенного пункта в период между заходом и восходом солнца или при неблагоприятных погодных условиях пешеходы, идущие по проезжей части или обочине, обязаны иметь световой или световозвращающий сертифицированный элемент, видимый на расстоянии не менее 150 метров.",
    linguistic_breakdown: {
      syntax_pattern: "Prescripción legal temporal y meteorológica ('entre el ocaso y la salida del sol') con umbral métrico vinculante ('mínima de 150 metros').",
      deontic_modality: "OBLIGACIÓN DE VISIBILIDAD PASIVA CON UMBRAL MÉTRICO",
      modality_marker: "deberán llevar, visible a una distancia mínima de 150 metros",
      subject_target: "Peatones en vías interurbanas en horario nocturno",
      scope_categories: ["Alumbrado pasivo de peatones", "Prevención de atropellos"],
      action_predicate: "Porte de elementos reflectantes homologados de alta visibilidad",
      conditions_exceptions: "Los grupos de peatones deben llevar además luces blancas/amarillas delante y rojas detrás",
      legal_consequences: "Caminar de noche sin reflectante es motivo de sanción económica inmediata"
    },
    key_vocabulary: [
      { term: "ocaso", pos: "sustantivo", translation_ru: "закат / заход солнца", note: "Момент начала действия требования ночного освещения и жилетов" },
      { term: "retrorreflectante homologado", pos: "adjetivo + participio", translation_ru: "сертифицированный световозвращатель", note: "Отражающий свет фар элемент (жилет, браслет)" },
      { term: "distancia mínima de 150 metros", pos: "sustantivo + locución", translation_ru: "минимальная дистанция 150 метров", note: "Стандартный норматив DGT для видимости пешехода на трассе" }
    ]
  },
  {
    id: "T04_S18",
    section_num: 6,
    section_title_es: "6. Tránsito de animales y prohibición en vías rápidas",
    section_title_ru: "6. Прогон животных и запрет на скоростных трассах",
    source_text_es: "El tránsito de animales sólo se permitirá si no existe vía pecuaria practicable, custodiados por persona mayor de 18 años, por el arcén derecho; se prohíbe terminantemente la circulación de animales y vehículos de tracción animal por autopistas y autovías.",
    translation_ru: "Прогон животных допускается только при отсутствии альтернативной скотопрогонной дороги (vía pecuaria), под присмотром лица не моложе 18 лет, по правой обочине; движение животных и гужевого транспорта по автомагистралям и скоростным дорогам категорически запрещено.",
    linguistic_breakdown: {
      syntax_pattern: "Cláusula restrictiva habilitante supeditada a mayoría de edad ('mayor de 18 años') con interdicción absoluta en vías de alta capacidad.",
      deontic_modality: "PROHIBICIÓN ABSOLUTA EN VÍAS RÁPIDAS Y PERMISIÓN CONDICIONAL",
      modality_marker: "sólo se permitirá si no existe, custodiados por persona mayor de 18 años, se prohíbe terminantemente",
      subject_target: "Pastores, conductores de ganado y carruajes de tracción animal",
      scope_categories: ["Tránsito pecuario", "Prohibiciones de acceso"],
      action_predicate: "Conducción pegada al borde derecho en carreteras secundarias y exclusión de autopistas",
      conditions_exceptions: "Los rebaños no deben ocupar más de la mitad derecha de la calzada e ir divididos en grupos moderados",
      legal_consequences: "Introducir animales en autopista o autovía constituye delito contra la seguridad vial"
    },
    key_vocabulary: [
      { term: "vía pecuaria", pos: "sustantivo + adjetivo", translation_ru: "скотопрогонная тропа/дорога", note: "Традиционные пути перегона скота (cañadas, veredas)" },
      { term: "custodiados por persona mayor de 18 años", pos: "frase participial", translation_ru: "под присмотром совершеннолетнего лица", note: "Обязательное условие: погонщику должно быть не менее 18 лет" },
      { term: "vehículos de tracción animal", pos: "sustantivo + locución", translation_ru: "гужевой транспорт (повозки)", note: "Категорически запрещены на автомагистралях и автовиях" }
    ]
  },
  {
    id: "T04_S19",
    section_num: 7,
    section_title_es: "7. Prohibición general de circular por el arcén para automóviles",
    section_title_ru: "7. Общий запрет движения по обочине для автомобилей",
    source_text_es: "El conductor de un automóvil o de un vehículo especial con masa máxima autorizada superior a 3.500 kilogramos circulará por la calzada y nunca por el arcén, salvo por razones estrictas de emergencia o avería grave.",
    translation_ru: "Водитель автомобиля или специального транспортного средства с разрешенной максимальной массой более 3500 кг обязан двигаться по проезжей части и ни в коем случае не по обочине, за исключением экстренных ситуаций или вынужденной остановки из-за поломки.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato prohibitivo general con excepción taxativa ('salvo por razones estrictas de emergencia').",
      deontic_modality: "PROHIBICIÓN CON EXCEPCIÓN VINCULADA A EMERGENCIA",
      modality_marker: "circulará por la calzada y nunca por el arcén, salvo por razones estrictas",
      subject_target: "Conductores de turismos, camiones, autobuses y maquinaria pesada",
      scope_categories: ["Utilización de la calzada", "Protección del arcén"],
      action_predicate: "Confinamiento obligatorio del tráfico motorizado pesado y ordinario dentro de la calzada",
      conditions_exceptions: "Los automóviles sólo pueden ocupar el arcén si sufren una avería a velocidad anormalmente reducida",
      legal_consequences: "Circular por el arcén para adelantar o evitar atascos acarrea multa de 200 euros"
    },
    key_vocabulary: [
      { term: "nunca por el arcén", pos: "adverbio + locución", translation_ru: "никогда по обочине", note: "Категорический запрет для легковых авто и грузовиков" },
      { term: "vehículo especial", pos: "sustantivo + adjetivo", translation_ru: "специальное транспортное средство", note: "Тракторы, комбайны; свыше 3500 кг обязаны ехать по calzada" },
      { term: "razones estrictas de emergencia", pos: "sustantivo + adjetivo", translation_ru: "строгие причины экстренной аварии", note: "Единственное оправдание для съезда на обочину" }
    ]
  },
  {
    id: "T04_S20",
    section_num: 7,
    section_title_es: "7. Calzada de doble sentido y dos carriles",
    section_title_ru: "7. Дорога с двусторонним движением и двумя полосами",
    source_text_es: "En las calzadas con doble sentido de circulación y dos carriles, separados o no por marcas viales longitudinales, los vehículos circularán siempre por el carril situado a su derecha.",
    translation_ru: "На дорогах с двусторонним движением и двумя полосами (по одной в каждом направлении), независимо от наличия продольной разметки, транспортные средства обязаны двигаться исключительно по правой полосе.",
    linguistic_breakdown: {
      syntax_pattern: "Regla binaria de asignación unívoca del espacio viario ('circularán siempre por el carril situado a su derecha').",
      deontic_modality: "OBLIGACIÓN ESTRICTA DE SENTIDO",
      modality_marker: "circularán siempre por el carril situado a su derecha",
      subject_target: "Todos los conductores",
      scope_categories: ["Calzadas convencionales de dos carriles", "Asignación de carril"],
      action_predicate: "Uso continuo del carril derecho para circulación ordinaria",
      conditions_exceptions: "El carril izquierdo sólo se puede ocupar transitoriamente para adelantar con línea discontinua",
      legal_consequences: "Circular de forma continuada por el carril izquierdo en calzada de doble sentido supone infracción muy grave"
    },
    key_vocabulary: [
      { term: "doble sentido de circulación", pos: "sustantivo + locución", translation_ru: "двустороннее движение", note: "Два встречных потока на одной дороге" },
      { term: "carril situado a su derecha", pos: "sustantivo + locución", translation_ru: "полоса, расположенная справа", note: "Единственная полоса для движения вперед" },
      { term: "separados o no por marcas", pos: "locución participial", translation_ru: "разделенные или не разделенные разметкой", note: "Правило правой стороны действует даже при отсутствии разметки" }
    ]
  },
  {
    id: "T04_S21",
    section_num: 7,
    section_title_es: "7. Calzada de doble sentido y tres carriles con marcas discontinuas",
    section_title_ru: "7. Дорога с двусторонним движением и тремя полосами",
    source_text_es: "En calzadas con doble sentido de circulación y tres carriles separados por marcas discontinuas, se circulará por el de la derecha; el carril central se utilizará EXCLUSIVAMENTE para adelantar y cambiar de dirección a la izquierda, estando TERMINANTEMENTE PROHIBIDO circular por el carril situado más a la izquierda.",
    translation_ru: "На дорогах с двусторонним движением и тремя полосами, разделенными прерывистой разметкой, движение осуществляется по правой полосе; средняя полоса используется ИСКЛЮЧИТЕЛЬНО для обгона и поворота налево, а движение по крайней левой полосе КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО в любых ситуациях.",
    linguistic_breakdown: {
      syntax_pattern: "Oración modal mixta con permisión condicional exclusiva del carril intermedio y prohibición absoluta del carril opuesto.",
      deontic_modality: "PROHIBICIÓN RADICAL Y PERMISIÓN EXCLUSIVA SUBORDINADA",
      modality_marker: "se utilizará exclusivamente para, terminantemente prohibido circular por el carril más a la izquierda",
      subject_target: "Todos los conductores en calzadas de tres carriles compartidos",
      scope_categories: ["Sección especial de tres carriles", "Maniobras en carril central"],
      action_predicate: "Uso compartido del carril central para adelantar y virar a la izquierda con prohibición del tercer carril",
      conditions_exceptions: "En el carril central ambos sentidos pueden converger para adelantar, requiriendo máxima precaución",
      legal_consequences: "Invadir el carril izquierdo equivale a circular en sentido contrario con sanción penal y retirada de 6 puntos"
    },
    key_vocabulary: [
      { term: "carril central", pos: "sustantivo + adjetivo", translation_ru: "средняя полоса", note: "Используется ТОЛЬКО для обгона и поворота налево в обоих направлениях" },
      { term: "terminantemente prohibido", pos: "adverbio + participio", translation_ru: "категорически запрещено", note: "Выезд на крайнюю левую полосу абсолютно недопустим" },
      { term: "cambiar de dirección a la izquierda", pos: "locución verbal", translation_ru: "поворот налево", note: "Разрешенный маневр со средней полосы" }
    ]
  },
  {
    id: "T04_S22",
    section_num: 7,
    section_title_es: "7. Carriles fuera de poblado con varios carriles en el mismo sentido",
    section_title_ru: "7. Движение за городом при нескольких попутных полосах",
    source_text_es: "En calzadas fuera de poblado con más de un carril para su sentido de marcha, se circulará normalmente por el situado más a la derecha, pudiendo utilizar el resto cuando las circunstancias del tráfico o de la vía lo aconsejen, a condición de no entorpecer la marcha de otro vehículo que le siga.",
    translation_ru: "На загородных дорогах с двумя и более полосами в одном направлении движение обычно осуществляется по крайней правой полосе; левые полосы разрешено использовать только тогда, когда это целесообразно по условиям движения или дороги, при условии не создавать помех попутным транспортным средствам.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato preferencial imperativo atenuado por autorización condicional subordinada ('a condición de no entorpecer').",
      deontic_modality: "OBLIGACIÓN PRINCIPAL CON AUTORIZACIÓN SUBORDINADA",
      modality_marker: "se circulará normalmente por el situado más a la derecha, pudiendo utilizar el resto... a condición de",
      subject_target: "Todos los conductores fuera de poblado",
      scope_categories: ["Uso de carriles en autopistas y autovías", "Disciplina de carril"],
      action_predicate: "Retorno sistemático a la derecha tras efectuar adelantamientos",
      conditions_exceptions: "No está permitido quedarse 'instalado' indefinidamente en el carril izquierdo o central si el derecho está libre",
      legal_consequences: "Conducir por el carril central o izquierdo entorpeciendo es sancionado como 'síndrome del carril izquierdo' (200 €)"
    },
    key_vocabulary: [
      { term: "carril situado más a la derecha", pos: "sustantivo + locución", translation_ru: "крайняя правая полоса", note: "Основная полоса для движения за городом" },
      { term: "a condición de no entorpecer", pos: "locución condicional", translation_ru: "при условии не создавать помех", note: "Обязательное условие использования левых полос" },
      { term: "circunstancias del tráfico", pos: "sustantivo + locución", translation_ru: "обстоятельства движения (трафик)", note: "Обгоны, плотный поток" }
    ]
  },
  {
    id: "T04_S23",
    section_num: 8,
    section_title_es: "8. Restricción de tercer carril fuera de poblado para vehículos pesados y largos",
    section_title_ru: "8. Запрет третьей полосы за городом для тяжелых и длинных ТС",
    source_text_es: "Fuera de poblado, en calzadas con tres o más carriles para el mismo sentido, los camiones con MMA superior a 3.500 kg, vehículos especiales no obligados a ir por el arcén y conjuntos de vehículos de más de 7 metros de longitud deben circular por la derecha y sólo pueden usar el carril contiguo (segundo), quedándoles prohibido el tercer carril y sucesivos.",
    translation_ru: "За городом на дорогах с 3 и более полосами в одном направлении грузовикам с массой более 3500 кг, спецтехнике и автопоездам длиной более 7 метров разрешено двигаться только по правой полосе и для обгона использовать только соседнюю вторую полосу; выезд на третью и последующие полосы им строго запрещен.",
    linguistic_breakdown: {
      syntax_pattern: "Prescripción limitativa dirigida a vehículos pesados y largos con doble umbral técnico (MMA > 3.500 kg o longitud > 7 metros) y clausura del carril izquierdo.",
      deontic_modality: "PROHIBICIÓN TAXATIVA POR CONDICIÓN TÉCNICA",
      modality_marker: "deben circular por la derecha y sólo pueden usar el inmediato, quedándoles prohibido el tercer carril",
      subject_target: "Camiones > 3.500 kg, vehículos especiales pesados y conjuntos de vehículos > 7 metros",
      scope_categories: ["Limitaciones específicas de carril", "Vehículos pesados y de gran longitud"],
      action_predicate: "Confinamiento en los carriles 1 y 2 con veto absoluto a los carriles 3, 4 y superiores",
      conditions_exceptions: "Los autobuses (incluso con MMA > 3.500 kg o > 7 m) NO tienen esta prohibición y pueden usar el tercer carril",
      legal_consequences: "La invasión del tercer carril por un camión o conjunto largo acarrea sanción grave"
    },
    key_vocabulary: [
      { term: "camiones con MMA superior a 3.500 kg", pos: "sustantivo + locución", translation_ru: "грузовики с массой более 3500 кг", note: "Ограничены только 1-й и 2-й полосами" },
      { term: "conjuntos de vehículos de más de 7 metros", pos: "sustantivo + locución", translation_ru: "автопоезда длиной более 7 метров", note: "Авто с прицепом > 7 м не имеют права выезжать на 3-й ряд" },
      { term: "carril contiguo inmediato", pos: "sustantivo + adjetivos", translation_ru: "соседняя (вторая) полоса", note: "Единственная полоса, которую им разрешено использовать для обгона" }
    ]
  },
  {
    id: "T04_S24",
    section_num: 9,
    section_title_es: "9. Utilización de carriles en poblado: delimitados frente a no delimitados",
    section_title_ru: "9. Использование полос в городе: с разметкой и без",
    source_text_es: "En vías urbanas y travesías con al menos dos carriles reservados para el mismo sentido y delimitados por marcas longitudinales, se podrá utilizar el carril que mejor convenga al destino, no abandonándolo más que para maniobras; si los carriles no están delimitados, es obligatorio circular por la derecha.",
    translation_ru: "В населенных пунктах и на травесиях с двумя и более полосами в одном направлении, разграниченными разметкой, разрешается двигаться по полосе, наиболее удобной по маршруту, меняя ее только для маневров; если же разметки нет, водитель обязан ехать строго по правой стороне.",
    linguistic_breakdown: {
      syntax_pattern: "Estructura condicional binaria contrapuesta (carriles delimitados con libertad de carril vs calzada no marcada con subordinación a la derecha).",
      deontic_modality: "FACULTAD CONDICIONADA A MARCAS VIALES VS OBLIGACIÓN A LA DERECHA",
      modality_marker: "se podrá utilizar el carril que mejor convenga, no abandonándolo más que para..., es obligatorio circular por la derecha",
      subject_target: "Conductores de automóviles y vehículos especiales en zona urbana",
      scope_categories: ["Tráfico urbano", "Elección de carril en ciudad"],
      action_predicate: "Uso estratégico de carril según dirección prevista supeditado a existencia de líneas divisorias",
      conditions_exceptions: "Si los carriles no tienen líneas pintadas, se debe circular siempre por la derecha aunque sea poblado",
      legal_consequences: "Zigzaguear entre carriles en poblado sin motivo de maniobra es infracción grave"
    },
    key_vocabulary: [
      { term: "carril que mejor convenga a su destino", pos: "sustantivo + locución", translation_ru: "полоса, наиболее удобная по направлению", note: "Правило выбора полосы в городе при наличии разметки" },
      { term: "carriles delimitados", pos: "sustantivo + participio", translation_ru: "размеченные полосы", note: "Условие, открывающее право выбора любого ряда в городе" },
      { term: "no abandonándolo más que para maniobras", pos: "frase restrictiva", translation_ru: "не покидая ее, кроме как для маневров", note: "Запрет беспорядочных перестроений в городе" }
    ]
  },
  {
    id: "T04_S25",
    section_num: 10,
    section_title_es: "10. Carril reversible: delimitación y alumbrado obligatorio",
    section_title_ru: "10. Реверсивная полоса: разметка и обязательный свет",
    source_text_es: "El carril reversible está delimitado por marcas dobles discontinuas en ambos lados; los conductores que circulen por él están obligados a llevar encendida la luz de corto alcance o cruce tanto de día como de noche.",
    translation_ru: "Реверсивная полоса (carril reversible) обозначается двойными прерывистыми линиями с обеих сторон; водители, движущиеся по ней, обязаны включать ближний свет фар (luz de cruce) как днем, так и ночью.",
    linguistic_breakdown: {
      syntax_pattern: "Definición señalética descriptiva con mandato prescriptivo de alumbrado sin excepción horaria ('tanto de día como de noche').",
      deontic_modality: "OBLIGACIÓN INSTRUMENTAL DE ALUMBRADO INDEPENDIENTE DE LA HORA",
      modality_marker: "delimitado por marcas dobles discontinuas, obligados a llevar encendida la luz de cruce tanto de día como de noche",
      subject_target: "Todos los conductores autorizados que circulen por carril reversible",
      scope_categories: ["Carriles especiales", "Carril reversible", "Obligaciones de alumbrado"],
      action_predicate: "Encendido imperativo de proyectores de cruce durante toda la permanencia en el carril",
      conditions_exceptions: "La velocidad en carril reversible es la genérica de la vía (a menos que haya señal específica)",
      legal_consequences: "Circular por carril reversible sin encender la luz de cruce conlleva sanción económica de 200 €"
    },
    key_vocabulary: [
      { term: "carril reversible", pos: "sustantivo + adjetivo", translation_ru: "реверсивная полоса", note: "Полоса со сменой направления движения" },
      { term: "marcas dobles discontinuas", pos: "sustantivo + adjetivos", translation_ru: "двойные прерывистые линии", note: "Разметка, выделяющая реверсивную полосу с двух сторон" },
      { term: "luz de cruce tanto de día como de noche", pos: "sustantivo + locución", translation_ru: "ближний свет как днем, так и ночью", note: "Строго обязателен на всем протяжении реверсивной полосы" }
    ]
  },
  {
    id: "T04_S26",
    section_num: 10,
    section_title_es: "10. Semáforos de carril en carril reversible",
    section_title_ru: "10. Светофоры над реверсивной полосой",
    source_text_es: "En el carril reversible, una luz roja en forma de aspa prohíbe ocupar el carril y obliga a abandonarlo de inmediato; una luz verde en forma de flecha hacia abajo autoriza a circular por él; una flecha oblicua blanca o amarilla indica la obligación de incorporarse de forma segura al carril contiguo hacia el que apunta.",
    translation_ru: "На реверсивной полосе красный крест (aspa roja) запрещает движение и обязывает немедленно покинуть полосу; зеленая стрелка вниз разрешает движение; наклонная белая или желтая стрелка указывает на необходимость перестроиться на соседнюю полосу, куда она направлена.",
    linguistic_breakdown: {
      syntax_pattern: "Periodo tripartito taxativo de interpretación semiótica de señales luminosas de carril.",
      deontic_modality: "PROHIBICIÓN / AUTORIZACIÓN / OBLIGACIÓN DE INCORPORACIÓN",
      modality_marker: "luz roja en aspa prohíbe y obliga a abandonar, luz verde autoriza, flecha oblicua indica la obligación",
      subject_target: "Conductores que se aproximan o circulan bajo pórticos de carril",
      scope_categories: ["Señalización luminosa de carril", "Semáforos cuadrados"],
      action_predicate: "Acatamiento inmediato del estado operativo del carril indicado por el semáforo cenital",
      conditions_exceptions: "Si se enciende el aspa roja mientras se circula por el carril, se debe abandonarlo en el menor tiempo posible",
      legal_consequences: "Continuar bajo un aspa roja equivale a circular en sentido prohibido"
    },
    key_vocabulary: [
      { term: "luz roja en forma de aspa", pos: "sustantivo + locución", translation_ru: "красный свет в виде косого креста", note: "Категорический запрет въезда и требование немедленно покинуть полосу" },
      { term: "luz verde en forma de flecha", pos: "sustantivo + locución", translation_ru: "зеленая стрелка вниз", note: "Разрешает движение по данной полосе" },
      { term: "flecha oblicua blanca o amarilla", pos: "sustantivo + adjetivos", translation_ru: "наклонная стрелка перестроения", note: "Предписывает безопасное перестроение на соседнюю полосу" }
    ]
  },
  {
    id: "T04_S27",
    section_num: 10,
    section_title_es: "10. Subordinación de semáforos de carril a señales generales",
    section_title_ru: "10. Подчиненность реверсивных светофоров общим знакам",
    source_text_es: "La autorización de circular por un carril mediante flecha verde encendida no exime de la obligación de detenerse ante una luz roja circular o de obedecer cualquier señal de STOP, ceda el paso o normas generales de prioridad.",
    translation_ru: "Зеленая стрелка на реверсивной полосе разрешает лишь движение по самой полосе, но не дает приоритета на перекрестках и не освобождает от обязанности останавливаться на круглый красный сигнал светофора или выполнять требования знаков STOP и «Уступи дорогу».",
    linguistic_breakdown: {
      syntax_pattern: "Cláusula de no exoneración jurídica estricta ('no exime de la obligación de detenerse...').",
      deontic_modality: "OBLIGACIÓN SUBORDINADA Y PRELACIÓN DE SEÑALES",
      modality_marker: "no exime de la obligación de detenerse, obedecer cualquier señal de STOP",
      subject_target: "Todos los conductores bajo semáforos de carril",
      scope_categories: ["Jerarquía y alcance de señales", "Intersecciones"],
      action_predicate: "Mantenimiento de la vigencia plena de la señalización vertical y semafórica general",
      conditions_exceptions: "El semáforo de carril sólo regula la ocupación longitudinal del carril, NO el cruce en intersecciones",
      legal_consequences: "Saltarse un semáforo circular rojo alegando flecha verde de carril acarrea 4 puntos y 200 €"
    },
    key_vocabulary: [
      { term: "no exime de la obligación", pos: "locución verbal", translation_ru: "не освобождает от обязанности", note: "Ключевая формулировка DGT о подчиненности сигналов" },
      { term: "semáforo circular", pos: "sustantivo + adjetivo", translation_ru: "круглый светофор", note: "Регулирует проезд перекрестка, имеет приоритет перед стрелкой полосы" },
      { term: "prioridad de paso", pos: "sustantivo + locución", translation_ru: "право преимущественного проезда", note: "Не дается стрелкой полосы" }
    ]
  },
  {
    id: "T04_S28",
    section_num: 11,
    section_title_es: "11. Definición y concepto del carril VAO",
    section_title_ru: "11. Понятие полосы VAO (для многоместных авто)",
    source_text_es: "El carril para Vehículos de Alta Ocupación (VAO) está destinado exclusivamente a automóviles dedicados al transporte de personas con masa máxima autorizada no superior a 3.500 kg y ocupados por el número mínimo de personas fijado para cada tramo.",
    translation_ru: "Полоса для многоместных автомобилей (VAO) предназначена исключительно для легкового транспорта, предназначенного для перевозки людей, с разрешенной максимальной массой не более 3500 кг, занятых установленным минимальным числом пассажиров.",
    linguistic_breakdown: {
      syntax_pattern: "Definición limitativa tripartita condicionada por fin del vehículo, tonelaje (MMA <= 3.500 kg) y umbral cuantitativo de ocupación.",
      deontic_modality: "DEFINICIÓN HABILITANTE CON CONDICIONANTES ACUMULATIVOS",
      modality_marker: "destinado exclusivamente, con MMA no superior a 3.500 kg, ocupados por el número mínimo",
      subject_target: "Usuarios de automóviles de transporte de personas",
      scope_categories: ["Carriles especiales", "Carril VAO", "Fomento del transporte compartido"],
      action_predicate: "Reserva de capacidad para flujos con ocupación optimizada",
      conditions_exceptions: "El número mínimo suele ser 2 o 3 ocupantes según fije la Jefatura de Tráfico en paneles luminosos",
      legal_consequences: "Entrar al carril VAO sin el número preceptivo de ocupantes constituye infracción grave (200 €)"
    },
    key_vocabulary: [
      { term: "carril VAO", pos: "sustantivo", translation_ru: "полоса VAO (HOV carpool lane)", note: "Полоса для авто с несколькими пассажирами" },
      { term: "alta ocupación", pos: "sustantivo + adjetivo", translation_ru: "высокая заполненность пассажирами", note: "Минимум пассажиров, установленный знаком (обычно 2+)" },
      { term: "transporte de personas", pos: "sustantivo + locución", translation_ru: "перевозка людей", note: "Только пассажирский транспорт, не грузовой" }
    ]
  },
  {
    id: "T04_S29",
    section_num: 11,
    section_title_es: "11. Vehículos autorizados y expresamente prohibidos en carril VAO",
    section_title_ru: "11. Разрешенные и запрещенные ТС на полосе VAO",
    source_text_es: "El carril VAO puede ser utilizado exclusivamente por motocicletas, turismos y vehículos mixtos adaptables con el número de ocupantes exigido; está expresamente prohibido al resto de vehículos, incluyendo turismos con remolque, camiones, furgones, ciclos y ciclomotores.",
    translation_ru: "Полоса VAO может использоваться исключительно мотоциклами, легковыми автомобилями и универсальными авто (mixtos adaptables) с нужным числом людей; она категорически запрещена для остальных ТС, включая легковые авто с прицепом, грузовики, фургоны, велосипеды и мопеды.",
    linguistic_breakdown: {
      syntax_pattern: "Doble regla simétrica de admisión numerus clausus y prohibición expresa de composiciones con remolque e industriales.",
      deontic_modality: "AUTORIZACIÓN RESTRINGIDA Y PROHIBICIÓN FORMAL TAXATIVA",
      modality_marker: "puede ser utilizado exclusivamente por, está expresamente prohibido al resto, incluidos turismos con remolque",
      subject_target: "Todos los conductores",
      scope_categories: ["Condiciones de admisión en carril VAO", "Veto a remolques"],
      action_predicate: "Filtrado estricto tipológico de vehículos autorizados",
      conditions_exceptions: "Un turismo que cumpla el número de personas pero lleve remolque tiene TERMINANTEMENTE PROHIBIDO entrar al VAO",
      legal_consequences: "Acceder al VAO con remolque o camión se sanciona con 200 euros"
    },
    key_vocabulary: [
      { term: "turismo con remolque", pos: "sustantivo + locución", translation_ru: "легковой автомобиль с прицепом", note: "Категорически ЗАПРЕЩЕН на полосе VAO даже при наличии пассажиров!" },
      { term: "vehículo mixto adaptable", pos: "sustantivo + adjetivos", translation_ru: "грузопассажирский автомобиль", note: "Разрешен на VAO только если везет нужное число людей" },
      { term: "expresamente prohibido", pos: "adverbio + participio", translation_ru: "прямо запрещено", note: "Юридический запрет без права исключения" }
    ]
  },
  {
    id: "T04_S30",
    section_num: 11,
    section_title_es: "11. Excepciones especiales en carril VAO: señal V-15, autobuses y emergencias",
    section_title_ru: "11. Исключения на полосе VAO: знак V-15, автобусы и спецслужбы",
    source_text_es: "Podrán utilizar el carril VAO con un único ocupante (sólo el conductor) los turismos que ostenten la señal V-15 de persona con discapacidad; asimismo podrán usarlo los autobuses con MMA superior a 3.500 kg con independencia de su número de ocupantes, y los servicios de urgencia y mantenimiento.",
    translation_ru: "Использовать полосу VAO только с одним водителем (без пассажиров) разрешено автомобилям со знаком V-15 (водитель-инвалид); также полосу могут использовать автобусы с массой более 3500 кг независимо от числа пассажиров, а также машины оперативных служб и дорожного обслуживания.",
    linguistic_breakdown: {
      syntax_pattern: "Régimen de excepciones privilegiadas que derogan el requisito numérico de ocupación para colectivos tutelados.",
      deontic_modality: "EXCEPCIÓN NORMATIVA PRIVILEGIADA",
      modality_marker: "podrán utilizar... con un único ocupante, con independencia de su número de ocupantes",
      subject_target: "Conductores con señal V-15, conductores de autobús y vehículos de emergencia",
      scope_categories: ["Exenciones de ocupación VAO", "Inclusión de conductores con movilidad reducida"],
      action_predicate: "Dispensación legal del umbral mínimo de pasajeros",
      conditions_exceptions: "Los autobuses pueden circular por el VAO incluso vacíos (sólo el conductor)",
      legal_consequences: "Los vehículos con etiqueta ECO o CERO pueden tener acceso según fije la ordenanza local"
    },
    key_vocabulary: [
      { term: "señal V-15", pos: "sustantivo", translation_ru: "знак V-15 (водитель с инвалидностью)", note: "Дает право ехать по VAO водителю в одиночку" },
      { term: "autobús de más de 3.500 kg", pos: "sustantivo + locución", translation_ru: "автобус более 3500 кг", note: "Может использовать VAO с любым количеством людей (даже пустой)" },
      { term: "único ocupante", pos: "adjetivo + sustantivo", translation_ru: "единственный человек в авто (водитель)", note: "Исключение из правила многоместности" }
    ]
  },
  {
    id: "T04_S31",
    section_num: 12,
    section_title_es: "12. Carril reservado en función de la velocidad (señal S-50)",
    section_title_ru: "12. Полоса по скоростному режиму (знак S-50)",
    source_text_es: "En calzadas con carril reservado en función de la velocidad (señal S-50), el carril derecho puede ser utilizado por todos los vehículos; los carriles contiguos a la izquierda sólo podrán ser utilizados por aquellos que circulen a una velocidad igual o superior a la indicada en la señal, debiendo volver a la derecha cuando sea posible.",
    translation_ru: "На дорогах с полосой, выделенной по скоростному режиму (знак S-50), крайняя правая полоса открыта для всех ТС; по соседним полосам слева разрешено ехать только тем, кто движется со скоростью не ниже указанной на знаке, с обязанностью возвращаться в правый ряд при свободной дороге.",
    linguistic_breakdown: {
      syntax_pattern: "Estructura preceptiva escalonada con umbral cinemático mínimo condicionante para los carriles de la izquierda.",
      deontic_modality: "FACULTAD CONDICIONADA A VELOCIDAD MÍNIMA OBLIGATORIA",
      modality_marker: "sólo podrán ser utilizados por aquellos que circulen a velocidad igual o superior, debiendo volver a la derecha",
      subject_target: "Todos los conductores en pendientes ascendentes señalizadas",
      scope_categories: ["Señal S-50", "Carriles para tráfico lento y rápido en rampas"],
      action_predicate: "Restricción de acceso a carriles izquierdos para vehículos lentos que no alcancen el límite mínimo",
      conditions_exceptions: "Aunque se circule a velocidad superior a la de la señal, si el carril derecho está libre, se DEBE circular por la derecha",
      legal_consequences: "Ocupar el carril reservado circulando por debajo de la velocidad mínima indicada acarrea multa"
    },
    key_vocabulary: [
      { term: "señal S-50", pos: "sustantivo", translation_ru: "знак S-50 (полоса с минимальной скоростью)", note: "Указывает минимальную скорость на левых полосах подъема (например, 70 км/ч)" },
      { term: "velocidad igual o superior", pos: "sustantivo + adjetivos", translation_ru: "скорость равная или большая", note: "Условие допуска на левую полосу" },
      { term: "debiendo volver a la derecha", pos: "gerundio modal", translation_ru: "с обязанностью вернуться вправо", note: "Правило правой полосы продолжает действовать" }
    ]
  },
  {
    id: "T04_S32",
    section_num: 12,
    section_title_es: "12. Carril reservado para autobús y taxi (señal S-51)",
    section_title_ru: "12. Выделенная полоса для автобусов и такси (знак S-51)",
    source_text_es: "El carril bus/taxi (señal S-51) está reservado exclusivamente al transporte colectivo y taxis si consta; cuando la línea delimitadora sea discontinua, otros vehículos pueden utilizarlo únicamente para maniobras de cambio de dirección hacia ese lado, estando tajantemente prohibido parar, estacionar, adelantar o cambiar de sentido, cediendo siempre el paso.",
    translation_ru: "Полоса Bus/Taxi (знак S-51) предназначена только для маршрутного транспорта и такси (если указано); при прерывистой линии разметки другим ТС разрешается заезжать на нее исключительно для поворота в сторону полосы, при этом категорически запрещено останавливаться, стоять, обгонять или разворачиваться, всегда уступая автобусу.",
    linguistic_breakdown: {
      syntax_pattern: "Prohibición general con habilitación modal estricta para giros laterales y prohibición taxativa de parada, estacionamiento y adelantamiento.",
      deontic_modality: "PROHIBICIÓN CON PERMISIÓN RESTRINGIDA SUBORDINADA",
      modality_marker: "reservado exclusivamente, únicamente para maniobras que no sean parar, estacionar, adelantar o cambiar de sentido",
      subject_target: "Conductores ordinarios frente al transporte público colectivo",
      scope_categories: ["Carril reservado para autobús", "Señal S-51", "Marcas longitudinales discontinuas"],
      action_predicate: "Permisión puntual de invasión para giro a condición de línea discontinua y cesión de paso",
      conditions_exceptions: "Si la línea que separa el carril bus es continua, está terminantemente prohibido cruzarla para cualquier maniobra",
      legal_consequences: "Estacionar o parar en carril bus acarrea 200 euros de multa y retirada por grúa"
    },
    key_vocabulary: [
      { term: "carril bus-taxi", pos: "sustantivo", translation_ru: "выделенная полоса для автобусов и такси", note: "Обозначается знаком S-51 и широкой надписью BUS" },
      { term: "línea discontinua", pos: "sustantivo + adjetivo", translation_ru: "прерывистая линия", note: "Только она разрешает заезд для поворота (сплошную пересекать нельзя)" },
      { term: "prohibido parar o estacionar", pos: "participio + verbos", translation_ru: "запрещены остановка и стоянка", note: "Ни на секунду нельзя останавливаться на полосе bus" }
    ]
  },
  {
    id: "T04_S33",
    section_num: 13,
    section_title_es: "13. Carril en sentido contrario al habitual por motivos de fluidez",
    section_title_ru: "13. Встречная полоса для разгрузки пробок (по соображениям fluidez)",
    source_text_es: "Cuando se habilita un carril en sentido contrario al habitual por razones de fluidez del tráfico, su utilización queda limitada EXCLUSIVAMENTE a turismos sin remolque y motocicletas; queda terminantemente prohibido a camiones, furgones, vehículos mixtos y turismos con remolque.",
    translation_ru: "Когда полоса встречного направления выделяется для разгрузки пробок (по соображениям fluidez), ее разрешено использовать ИСКЛЮЧИТЕЛЬНО легковым автомобилям без прицепа и мотоциклам; въезд грузовикам, фургонам, авто с прицепом и грузопассажирским авто строго запрещен.",
    linguistic_breakdown: {
      syntax_pattern: "Habilitación restrictiva numerus clausus por motivo de fluidez viaria con exclusión absoluta de vehículos industriales y remolques.",
      deontic_modality: "AUTORIZACIÓN EXCLUSIVA Y PROHIBICIÓN EXPRESA POR RAZÓN DE FLUIDEZ",
      modality_marker: "queda limitada exclusivamente a turismos sin remolque y motocicletas, queda terminantemente prohibido",
      subject_target: "Conductores de turismos sin remolque y motos",
      scope_categories: ["Carriles en sentido contrario al habitual", "Gestión de tráfico por fluidez"],
      action_predicate: "Apertura selectiva de carril en sentido contrario para descongestionar el tráfico",
      conditions_exceptions: "Si el turismo lleva remolque, aunque sea ligero, NO PUEDE acceder a este carril por fluidez",
      legal_consequences: "Circular indebidamente por carril en sentido contrario por fluidez acarrea multa grave de 200 €"
    },
    key_vocabulary: [
      { term: "por razones de fluidez", pos: "locución adverbial", translation_ru: "для разгрузки трафика (по соображениям текучести)", note: "Причина: пробки в пиковые часы или выходные" },
      { term: "turismos sin remolque y motocicletas", pos: "sustantivos + locución", translation_ru: "легковые авто без прицепа и мотоциклы", note: "ЕДИНСТВЕННЫЕ, кому разрешен въезд по fluidez" },
      { term: "prohibido a turismos con remolque", pos: "participio + locución", translation_ru: "запрещено авто с прицепом", note: "Ловушка №1 на экзамене DGT!" }
    ]
  },
  {
    id: "T04_S34",
    section_num: 13,
    section_title_es: "13. Carril en sentido contrario al habitual por motivos de obras",
    section_title_ru: "13. Встречная полоса из-за дорожных работ (por obras)",
    source_text_es: "Cuando la autoridad habilita un carril en sentido contrario al habitual por motivos de obras o trabajos en la calzada, podrán utilizarlo TODOS los tipos de vehículos que estén autorizados a circular por la vía en obras, salvo prohibición expresa.",
    translation_ru: "Когда полоса встречного направления открывается из-за дорожных работ или ремонта полотна (por obras), по ней разрешено двигаться ВСЕМ типам транспортных средств, допущенным к проезду по данной дороге, если нет специального запрещающего знака.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato habilitante universal de suplencia por obras en contraposición directa con el régimen restringido de fluidez.",
      deontic_modality: "PERMISIÓN GENERAL POR RAZÓN DE TRABAJOS EN LA CALZADA",
      modality_marker: "por motivos de obras... podrán utilizarlo todos los tipos de vehículos, salvo prohibición expresa",
      subject_target: "Todos los conductores autorizados en la vía en obras",
      scope_categories: ["Desvíos por obras", "Carriles provisionales en sentido contrario"],
      action_predicate: "Canalización obligada de todo el flujo circulatorio a través de la calzada contraria",
      conditions_exceptions: "En caso de obras SÍ pueden circular camiones, autobuses, turismos con remolque y vehículos mixtos",
      legal_consequences: "La desobediencia a la señalización provisional de obras acarrea sanción agravada"
    },
    key_vocabulary: [
      { term: "por motivos de obras", pos: "locución adverbial", translation_ru: "по причине дорожных работ", note: "Разрешает проезд ВСЕМ ТС (в отличие от fluidez)" },
      { term: "todos los tipos de vehículos", pos: "sustantivo + cuantificador", translation_ru: "все типы транспортных средств", note: "Включая грузовики, автобусы и авто с прицепом" },
      { term: "salvo prohibición expresa", pos: "locución exceptiva", translation_ru: "если нет прямого запрещающего знака", note: "Например, ограничение по весу или габариту" }
    ]
  },
  {
    id: "T04_S35",
    section_num: 13,
    section_title_es: "13. Normas de circulación en el carril en sentido contrario al habitual",
    section_title_ru: "13. Правила движения по встречной выделенной полосе",
    source_text_es: "Los conductores que circulen por un carril en sentido contrario al habitual deben llevar encendida la luz de cruce o corto alcance día y noche, circular a velocidad entre 60 km/h (mínima) y 80 km/h (máxima) o inferior si está señalizada, y tienen prohibido desplazarse lateralmente o adelantar.",
    translation_ru: "Водители, движущиеся по полосе встречного направления, обязаны включить ближний свет фар днем и ночью, соблюдать скорость от 60 км/ч (минимум) до 80 км/ч (максимум) или ниже по знакам, и им строго запрещено перестраиваться или выезжать из полосы для обгона.",
    linguistic_breakdown: {
      syntax_pattern: "Conjunto imperativo cumulativo con prescripción de luces, banda de velocidad vinculante (60-80 km/h) e interdicción de maniobras laterales.",
      deontic_modality: "OBLIGACIÓN TRIPLE CUMULATIVA CON PROHIBICIÓN DE ADELANTAR",
      modality_marker: "deben llevar encendida la luz de cruce día y noche, circular entre 60 y 80 km/h, tienen prohibido desplazarse lateralmente",
      subject_target: "Usuarios que circulan por carril en sentido contrario al habitual",
      scope_categories: ["Régimen de circulación en sentido contrario", "Velocidad y alumbrado vinculantes"],
      action_predicate: "Cumplimiento simultáneo de los requisitos de seguridad de 60-80 km/h, luces de cruce y no rebasar conos",
      conditions_exceptions: "No se puede adelantar ni siquiera a un vehículo que circule a 20 km/h si para ello hay que cruzar la línea de conos",
      legal_consequences: "Cruzar o alterar los conos delimitadores constituye falta muy grave"
    },
    key_vocabulary: [
      { term: "velocidad máxima 80 y mínima 60 km/h", pos: "sustantivo + locución", translation_ru: "скорость максимум 80 и минимум 60 км/ч", note: "Обязательный скоростной коридор на полосе sentido contrario" },
      { term: "luz de cruce día y noche", pos: "sustantivo + locución", translation_ru: "ближний свет фар днем и ночью", note: "Обязателен независимо от погоды и времени суток" },
      { term: "prohibido desplazarse lateralmente", pos: "participio + locución", translation_ru: "запрещено перестроение и обгон", note: "Нельзя пересекать линию ограждающих конусов" }
    ]
  },
  {
    id: "T04_S36",
    section_num: 13,
    section_title_es: "13. Normas para el carril contiguo normal al habilitado en sentido contrario",
    section_title_ru: "13. Правила для соседней обычной полосы рядом со встречной",
    source_text_es: "Los conductores que circulen por el carril normal contiguo al habilitado en sentido contrario deben llevar encendida la luz de cruce día y noche; además, si disponen de un solo carril en su sentido, su velocidad estará limitada a un máximo de 80 km/h y un mínimo de 60 km/h.",
    translation_ru: "Водители, движущиеся по обычной полосе, соседствующей с открытой встречной полосой, обязаны включить ближний свет фар днем и ночью; кроме того, если для их направления осталась всего одна полоса, их скорость также ограничивается коридором 60-80 км/ч.",
    linguistic_breakdown: {
      syntax_pattern: "Prescripción simétrica de seguridad preventiva impuesta al flujo ordinario contiguo con condicionante de carril único.",
      deontic_modality: "OBLIGACIÓN CONDICIONAL DE ALUMBRADO Y VELOCIDAD",
      modality_marker: "deben llevar encendida la luz de cruce día y noche, si disponen de un solo carril... velocidad máxima 80 y mínima 60",
      subject_target: "Conductores que marchan en el sentido normal en el carril contiguo",
      scope_categories: ["Seguridad pasiva en carriles limítrofes", "Protección del carril en sentido contrario"],
      action_predicate: "Igualación de medidas preventivas para evitar colisiones frontolaterales",
      conditions_exceptions: "Si en el sentido normal hay dos o más carriles, la velocidad máxima es la genérica de la vía (ej. 120 km/h en autopista)",
      legal_consequences: "No encender el alumbrado de cruce en el carril contiguo se sanciona con 200 €"
    },
    key_vocabulary: [
      { term: "carril normal contiguo", pos: "sustantivo + adjetivos", translation_ru: "соседняя обычная полоса", note: "Полоса нормального направления, примыкающая к конусам" },
      { term: "un solo carril en su sentido", pos: "sustantivo + locución", translation_ru: "единственная полоса в данном направлении", note: "Условие, при котором скорость снижается до 60-80 км/ч" },
      { term: "elementos de balizamiento (conos)", pos: "sustantivo + locución", translation_ru: "сигнальные конусы ограждения", note: "Физическая граница между противоположными потоками" }
    ]
  },
  {
    id: "T04_S37",
    section_num: 14,
    section_title_es: "14. Vehículos obligados a circular por el arcén en vías interurbanas",
    section_title_ru: "14. Транспортные средства, обязанные двигаться по обочине",
    source_text_es: "En vías interurbanas, están obligados a circular por el arcén derecho si es transitable y suficiente: ciclos, ciclomotores, vehículos de tracción animal, vehículos para personas de movilidad reducida y vehículos especiales con MMA no superior a 3.500 kg.",
    translation_ru: "На загородных дорогах обязаны двигаться по правой обочине (если она пригодна и достаточна): велосипеды, мопеды, гужевой транспорт, инвалидные коляски с мотором и спецтехника с разрешенной максимальной массой не более 3500 кг.",
    linguistic_breakdown: {
      syntax_pattern: "Precepto atributivo cerrado con cláusula de transitabilidad ('si es transitable y suficiente') y enumeración cerrada de categorías vulnerables/lentas.",
      deontic_modality: "OBLIGACIÓN DE USO EXCLUSIVO DEL ARCÉN",
      modality_marker: "están obligados a circular por el arcén derecho si es transitable y suficiente",
      subject_target: "Ciclistas, ciclomotoristas, vehículos especiales <= 3.500 kg y vehículos PMR",
      scope_categories: ["Circulación por el arcén", "Segregación de tráfico lento"],
      action_predicate: "Evacuación de la calzada principal hacia el arcén para no obstaculizar",
      conditions_exceptions: "Si el arcén no es transitable o no existe, circularán por la parte imprescindible de la calzada a la derecha",
      legal_consequences: "Circular por la calzada en un ciclomotor existiendo arcén transitable es infracción sancionable"
    },
    key_vocabulary: [
      { term: "arcén transitable y suficiente", pos: "sustantivo + adjetivos", translation_ru: "пригодная и достаточная по ширине обочина", note: "Условие обязательного съезда на обочину" },
      { term: "vehículo para personas de movilidad reducida", pos: "sustantivo + locución", translation_ru: "транспорт для лиц с инвалидностью (коляски с мотором)", note: "Обязаны ехать по обочине" },
      { term: "vehículos especiales de hasta 3.500 kg", pos: "sustantivo + locución", translation_ru: "легкая спецтехника до 3500 кг", note: "Тракторы до 3,5 тонн обязаны двигаться по обочине" }
    ]
  },
  {
    id: "T04_S38",
    section_num: 14,
    section_title_es: "14. Circulación por el arcén en caso de emergencia a velocidad anormalmente reducida",
    section_title_ru: "14. Движение по обочине при аварии на аномально низкой скорости",
    source_text_es: "El conductor de un automóvil de hasta 3.500 kg de MMA que por avería o emergencia circule a velocidad anormalmente reducida perturbando gravemente la circulación, deberá circular por el arcén derecho; si no perturba gravemente el tráfico, deberá continuar por la calzada hasta la primera salida.",
    translation_ru: "Водитель легкового авто массой до 3500 кг, который из-за неисправности движется с аномально низкой скоростью, создавая серьезные помехи движению, обязан съехать на правую обочину; если же серьезных помех движению нет, он обязан оставаться на проезжей части до ближайшего съезда.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato biforcado condicionado al criterio de perturbación grave de la circulación ('perturbando gravemente la circulación').",
      deontic_modality: "OBLIGACIÓN DISYUNTIVA CONDICIONADA A PERTURBACIÓN GRAVE",
      modality_marker: "perturbando gravemente la circulación deberá circular por el arcén, si no perturba gravemente... por la calzada",
      subject_target: "Conductores de turismos y vehículos ligeros en emergencia mecánica",
      scope_categories: ["Emergencias mecánicas en ruta", "Velocidad anormalmente reducida"],
      action_predicate: "Uso del arcén exclusivamente cuando se genera peligro y congestión grave",
      conditions_exceptions: "Los vehículos de más de 3.500 kg NUNCA pueden circular por el arcén en marcha por avería; sólo inmovilizarse en él",
      legal_consequences: "Circular por el arcén sin perturbar gravemente o sin velocidad anormalmente reducida acarrea sanción de 200 €"
    },
    key_vocabulary: [
      { term: "velocidad anormalmente reducida", pos: "sustantivo + adjetivo", translation_ru: "аномально низкая скорость", note: "Скорость ниже минимально разрешенной для данной дороги (напр. ниже 60 на автомагистрали)" },
      { term: "perturbando gravemente la circulación", pos: "gerundio + adverbio", translation_ru: "создавая серьезные опасные помехи движению", note: "Решающий критерий для выезда на обочину" },
      { term: "primera salida", pos: "sustantivo + numeral", translation_ru: "ближайший съезд с трассы", note: "Место, где неисправное ТС обязано покинуть магистраль" }
    ]
  }
];

const quiz = [
  {
    id: "quiz_t4_s01",
    statement_id: "T04_S01",
    section_num: 1,
    question_es: "¿Tiene la travesía la consideración de vía urbana?",
    question_ru: "Считается ли сквозной проезд через город (травесия) городской улицей (vía urbana)?",
    options_es: [
      "Sí, porque transcurre íntegramente dentro del casco urbano de la población.",
      "No, es el tramo de una carretera interurbana que discurre por poblado.",
      "Únicamente si la velocidad máxima autorizada está limitada a 30 km/h."
    ],
    options_ru: [
      "Да, потому что она полностью проходит в черте жилой застройки населенного пункта.",
      "Нет, это участок загородной дороги, проходящий через населенный пункт.",
      "Только если максимальная разрешенная скорость ограничена 30 км/ч."
    ],
    correct_index: 1,
    explanation_es: "La vía urbana es toda vía pública situada dentro de poblado, EXCEPTO las travesías. La travesía es el tramo de una carretera interurbana que discurre por poblado.",
    explanation_ru: "Городская улица (vía urbana) — это любая дорога в черте города, ЗА ИСКЛЮЧЕНИЕМ травесий. Травесия — это участок загородной дороги, проходящий через город.",
    trap_warning: "Ловушка категоричности: многие считают, что раз дорога внутри города, она автоматически 'vía urbana'. Закон строго исключает травесии из этого понятия.",
    linguistic_focus: "Cláusula exceptiva legal: 'excepto las travesías'.",
    vocabulary_hints: [
      { word: "travesía", ru: "участок загородной трассы в черте города" },
      { word: "vía urbana", ru: "городская улица" }
    ]
  },
  {
    id: "quiz_t4_s02",
    statement_id: "T04_S02",
    section_num: 1,
    question_es: "Un tramo de carretera que discurre por poblado, ¿cuándo NO tiene la consideración de travesía?",
    question_ru: "В каком случае участок дороги, проходящий через населенный пункт, НЕ считается травесией?",
    options_es: [
      "Cuando disponga de una alternativa viaria o variante a la cual tiene acceso.",
      "Cuando tenga más de dos carriles delimitados para cada sentido de circulación.",
      "Cuando esté iluminada por farolas durante toda la noche."
    ],
    options_ru: [
      "Когда имеется альтернативный объездной путь или объездная дорога (variante) с доступом к ней.",
      "Когда на ней более двух размеченных полос движения в каждом направлении.",
      "Когда она освещается уличными фонарями на протяжении всей ночи."
    ],
    correct_index: 0,
    explanation_es: "No tendrán la consideración de travesías aquellos tramos de carretera que dispongan de una alternativa viaria o variante a la cual se tenga acceso.",
    explanation_ru: "Участки дороги, имеющие объездную дорогу (variante) или альтернативный путь с доступом к нему, юридически не считаются травесией.",
    trap_warning: "Дистракторы часто ссылаются на число полос или фонари, но единственным юридическим критерием исключения является наличие объездной дороги (variante).",
    linguistic_focus: "Condición resolutoria de exclusión: 'No tendrán la consideración de travesías aquellos tramos que dispongan de una alternativa viaria o variante'.",
    vocabulary_hints: [
      { word: "variante de población", ru: "объездная дорога вокруг города" },
      { word: "alternativa viaria", ru: "альтернативный объезд" }
    ]
  },
  {
    id: "quiz_t4_s03",
    statement_id: "T04_S03",
    section_num: 1,
    question_es: "¿Cuál es una característica exclusiva de una autopista frente a una autovía?",
    question_ru: "Какая характеристика является исключительной особенностью автомагистрали (autopista) в отличие от скоростной трассы (autovía)?",
    options_es: [
      "Tener calzadas separadas por una mediana para cada sentido de circulación.",
      "No tener acceso directo a las propiedades colindantes en ningún tramo.",
      "Tener un límite de velocidad máximo genérico de 120 km/h."
    ],
    options_ru: [
      "Наличие раздельных проезжих частей с медианой для каждого направления.",
      "Полное отсутствие прямого доступа к прилегающим территориям на всем протяжении.",
      "Наличие общего скоростного лимита 120 км/ч."
    ],
    correct_index: 1,
    explanation_es: "La autopista se caracteriza por no tener acceso a las propiedades colindantes en ningún caso, mientras que la autovía tiene acceso limitado a las mismas.",
    explanation_ru: "Автомагистраль не имеет прямого доступа к прилегающим объектам вообще (no tiene acceso), тогда как автовия имеет ограниченный доступ (acceso limitado). Раздельные проезжие части и скорость 120 км/ч у них одинаковы.",
    trap_warning: "И автописта, и автовия имеют скорость 120 км/ч и медиану. Главная правовая разница — доступ к участкам: у autopista его НЕТ вообще, у autovía он ОГРАНИЧЕН.",
    linguistic_focus: "Diferencia deóntica clave: 'no tener acceso' (autopista) vs 'acceso limitado' (autovía).",
    vocabulary_hints: [
      { word: "autopista", ru: "автомагистраль (без съездов к домам/полям)" },
      { word: "propiedades colindantes", ru: "прилегающие земельные участки" }
    ]
  },
  {
    id: "quiz_t4_s04",
    statement_id: "T04_S04",
    section_num: 1,
    question_es: "¿Pueden las propiedades colindantes tener acceso directo a una autovía?",
    question_ru: "Могут ли прилегающие земельные участки иметь доступ к скоростной трассе (autovía)?",
    options_es: [
      "No, en ningún caso pueden tener ningún tipo de acceso.",
      "Sí, tienen acceso limitado a las propiedades colindantes.",
      "Sí, tienen acceso totalmente libre y directo como en una carretera convencional."
    ],
    options_ru: [
      "Нет, ни в коем случае не могут иметь никакого доступа.",
      "Да, они имеют ограниченный доступ (acceso limitado).",
      "Да, доступ абсолютно свободный и прямой, как на обычной трассе."
    ],
    correct_index: 1,
    explanation_es: "Por definición legal, la autovía es una carretera con distintas calzadas para cada sentido que tiene acceso limitado a las propiedades colindantes.",
    explanation_ru: "По закону автовия имеет ограниченный доступ (acceso limitado) к прилегающим территориям, в отличие от автописты, где доступа нет вовсе.",
    trap_warning: "Слово 'No, en ningún caso' — классическая ловушка категоричности, описывающая автописту, а не автовию.",
    linguistic_focus: "Gradación jurídica: 'acceso limitado' frente a 'acceso prohibido total'.",
    vocabulary_hints: [
      { word: "autovía", ru: "скоростная дорога (автовия)" },
      { word: "acceso limitado", ru: "ограниченный доступ" }
    ]
  },
  {
    id: "quiz_t4_s05",
    statement_id: "T04_S05",
    section_num: 1,
    question_es: "¿Cómo se define una «vía para automóviles» según la normativa de tráfico?",
    question_ru: "Как определяется «дорога для автомобилей» (vía para automóviles) согласно правилам?",
    options_es: [
      "Carretera de calzada única, reservada exclusivamente a automóviles, con limitación total de accesos y señalizada con la señal S-3.",
      "Cualquier autopista o autovía donde sólo pueden circular turismos y motocicletas.",
      "Carretera convencional que dispone de al menos dos carriles para cada sentido de la marcha."
    ],
    options_ru: [
      "Дорога с единой проезжей частью, предназначенная исключительно для автомобилей, с полным ограничением доступа к участкам и обозначенная знаком S-3.",
      "Любая автомагистраль или автовия, где могут двигаться только легковые авто и мотоциклы.",
      "Обычная дорога, имеющая не менее двух полос для каждого направления движения."
    ],
    correct_index: 0,
    explanation_es: "La vía para automóviles es una carretera de una sola calzada (sin mediana separadora), con limitación total de accesos a propiedades colindantes y reservada a automóviles (señal S-3).",
    explanation_ru: "Vía para automóviles имеет одну проезжую часть (без медианы), полное ограничение доступа и предназначена только для автомобилей (знак S-3).",
    trap_warning: "Не путайте с автопистой: у 'vía para automóviles' всего одна calzada (нет разделения встречных потоков медианой).",
    linguistic_focus: "Sintagma definitorio: 'con una sola calzada y limitación total de accesos'.",
    vocabulary_hints: [
      { word: "vía para automóviles", ru: "дорога для автомобилей (знак S-3)" },
      { word: "una sola calzada", ru: "единая проезжая часть без разделительной полосы" }
    ]
  },
  {
    id: "quiz_t4_s06",
    statement_id: "T04_S06",
    section_num: 1,
    question_es: "¿Qué función cumple una «vía de servicio» contigua a una carretera?",
    question_ru: "Какую функцию выполняет сервисная дорога (vía de servicio), прилегающая к трассе?",
    options_es: [
      "Permite circular a mayor velocidad que en la calzada principal para realizar adelantamientos.",
      "Es un camino sensiblemente paralelo de carácter secundario que da servicio a las propiedades o instalaciones contiguas.",
      "Está destinada exclusivamente al estacionamiento prolongado de vehículos pesados y caravanas."
    ],
    options_ru: [
      "Позволяет двигаться с большей скоростью, чем по основной трассе, для совершения обгонов.",
      "Это параллельная второстепенная дорога, обслуживающая прилегающие территории и объекты сервиса.",
      "Она предназначена исключительно для длительной стоянки грузовиков и автодомов."
    ],
    correct_index: 1,
    explanation_es: "La vía o calzada de servicio es un camino sensiblemente paralelo a una carretera, respecto de la cual tiene carácter secundario y sirve a las propiedades o edificios contiguos.",
    explanation_ru: "Сервисная дорога идет параллельно трассе, имеет второстепенный статус и обеспечивает подъезд к придорожным участкам, отелям, заправкам.",
    trap_warning: "Сервисная дорога никогда не предназначена для скоростного движения или обгона попутных машин на шоссе.",
    linguistic_focus: "Atributo relacional: 'de carácter secundario y sirve a las propiedades contiguas'.",
    vocabulary_hints: [
      { word: "vía de servicio", ru: "сервисная/боковая дорога" },
      { word: "sensiblemente paralelo", ru: "практически параллельный" }
    ]
  },
  {
    id: "quiz_t4_s07",
    statement_id: "T04_S07",
    section_num: 2,
    question_es: "¿Qué elementos componen la «plataforma» de una carretera?",
    question_ru: "Какие элементы образуют «платформу» (plataforma) дороги?",
    options_es: [
      "Únicamente la calzada destinada a la circulación rodada.",
      "La calzada y los arcenes.",
      "La calzada, los arcenes, la mediana y las bermas."
    ],
    options_ru: [
      "Исключительно проезжая часть, предназначенная для колесного движения.",
      "Проезжая часть и обочины.",
      "Проезжая часть, обочины, разделительная полоса и бермы."
    ],
    correct_index: 1,
    explanation_es: "La plataforma es la zona de la carretera dedicada al uso de vehículos, formada conjuntamente por la calzada y los arcenes.",
    explanation_ru: "Платформа (plataforma) состоит строго из проезжей части и обочин (calzada + arcenes). Медиана и бермы в состав платформы не входят.",
    trap_warning: "Классическая ловушка анатомии дороги: в plataforma входят только calzada и arcenes!",
    linguistic_focus: "Fórmula de composición anatómica: 'formada por la calzada y los arcenes'.",
    vocabulary_hints: [
      { word: "plataforma", ru: "платформа (calzada + arcenes)" },
      { word: "arcén", ru: "обочина" }
    ]
  },
  {
    id: "quiz_t4_s08",
    statement_id: "T04_S08",
    section_num: 2,
    question_es: "¿Es imprescindible que una banda longitudinal esté delimitada por marcas viales para ser considerada «carril»?",
    question_ru: "Обязательно ли полоса должна быть выделена линиями разметки, чтобы считаться «полосой движения» (carril)?",
    options_es: [
      "Sí, si no hay líneas pintadas en el suelo se considera siempre calzada de un solo carril.",
      "No, basta con que tenga una anchura suficiente para permitir la circulación de una fila de automóviles que no sean motocicletas.",
      "Sí, salvo que se trate de vías urbanas con límite de 30 km/h."
    ],
    options_ru: [
      "Да, если нет нарисованных линий на асфальте, дорога всегда считается однополосной.",
      "Нет, достаточно, чтобы ее ширина позволяла движение одного ряда автомобилей, не являющихся мотоциклами.",
      "Да, кроме городских улиц с лимитом 30 км/ч."
    ],
    correct_index: 1,
    explanation_es: "Se define como carril la banda longitudinal esté o no delimitada por marcas viales, siempre que tenga anchura suficiente para permitir la circulación de una fila de automóviles que no sean motocicletas.",
    explanation_ru: "Полоса движения признается юридически полосой независимо от наличия разметки (esté o no delimitada), если ее ширины хватает для ряда легковых машин.",
    trap_warning: "Многие думают: 'нет разметки = нет полос'. Закон прямо говорит: carril существует и без разметки по фактической ширине!",
    linguistic_focus: "Cláusula concesiva: 'esté o no delimitada por marcas viales longitudinales'.",
    vocabulary_hints: [
      { word: "esté o no delimitada", ru: "обозначена или не обозначена разметкой" },
      { word: "anchura suficiente", ru: "достаточная ширина" }
    ]
  },
  {
    id: "quiz_t4_s09",
    statement_id: "T04_S09",
    section_num: 3,
    question_es: "¿Tiene la denominada «glorieta partida» la consideración de glorieta propiamente dicha?",
    question_ru: "Считается ли «перекресток с разрезанным кругом» (glorieta partida) настоящим круговым перекрестком?",
    options_es: [
      "Sí, porque dispone de una isleta central redonda u ovalada.",
      "No, porque dos tramos se conectan directamente atravesando la isleta central sin rodearla.",
      "Sí, siempre que no existan semáforos regulando el cruce interior."
    ],
    options_ru: [
      "Да, так как на нем есть круглый или овальный центральный островок.",
      "Нет, так как два встречных направления соединяются напрямую через центральный островок без его объезда.",
      "Да, если внутри нет светофоров, регулирующих проезд."
    ],
    correct_index: 1,
    explanation_es: "No son glorietas propiamente dichas las glorietas partidas en las que dos tramos se conectan directamente a través de la isleta central, por lo que el tráfico pasa directo y no la rodea.",
    explanation_ru: "Glorieta partida не является настоящей ротондой, поскольку сквозной поток едет прямо через островок, не совершая кругового движения вокруг него.",
    trap_warning: "Внешне glorieta partida напоминает круг, но правила ротонды (приоритет находящегося на кольце) там не действуют!",
    linguistic_focus: "Negación taxativa: 'no tienen la consideración de glorietas... por lo que no la rodea'.",
    vocabulary_hints: [
      { word: "glorieta partida", ru: "перекресток с разрезанным кругом" },
      { word: "sin rodearla", ru: "не огибая ее вокруг" }
    ]
  },
  {
    id: "quiz_t4_s10",
    statement_id: "T04_S10",
    section_num: 4,
    question_es: "En una senda ciclopeatonal, ¿cómo deben actuar los ciclistas ante la presencia de peatones?",
    question_ru: "Как должны действовать велосипедисты на велопешеходной дорожке (senda ciclopeatonal) при наличии пешеходов?",
    options_es: [
      "Tienen preferencia absoluta y pueden hacer sonar el timbre para que los peatones despejen la vía.",
      "Deberán reducir su velocidad para garantizar la seguridad y la convivencia con los peatones.",
      "Tienen prohibido circular montados en la bicicleta, debiendo continuar a pie."
    ],
    options_ru: [
      "Они имеют абсолютный приоритет и могут звонить в звонок, требуя освободить путь.",
      "Они обязаны снизить скорость для обеспечения безопасности и сосуществования с пешеходами.",
      "Им запрещено ехать верхом на велосипеде, они обязаны спешиться."
    ],
    correct_index: 1,
    explanation_es: "En las sendas ciclopeatonales, en presencia de personas caminando, los ciclos deberán reducir su velocidad para garantizar la seguridad y la convivencia pacífica.",
    explanation_ru: "На совмещенных велопешеходных дорожках при наличии пешеходов велосипедисты обязаны снизить скорость ради безопасности.",
    trap_warning: "Спешиваться закон не требует, но требует обязательного снижения скорости перед пешеходами.",
    linguistic_focus: "Mandato de subordinación de velocidad: 'deberán reducir su velocidad para garantizar la seguridad'.",
    vocabulary_hints: [
      { word: "senda ciclopeatonal", ru: "велопешеходная дорожка" },
      { word: "reducir su velocidad", ru: "снизить свою скорость" }
    ]
  },
  {
    id: "quiz_t4_s11",
    statement_id: "T04_S11",
    section_num: 5,
    question_es: "Como norma general, ¿por dónde se debe circular en la calzada, especialmente en curvas de reducida visibilidad?",
    question_ru: "По какому участку проезжей части по общему правилу следует двигаться, особенно на поворотах с ограниченной видимостью?",
    options_es: [
      "Por el centro de la calzada para tener mayor margen de maniobra ante imprevistos.",
      "Por la derecha y lo más cerca posible del borde derecho de la calzada, dejando libre la mitad izquierda.",
      "Por el carril que presente el asfalto en mejores condiciones de adherencia."
    ],
    options_ru: [
      "По центру проезжей части, чтобы иметь больший запас пространства при неожиданностях.",
      "По правой стороне и как можно ближе к правому краю проезжей части, оставляя свободной левую половину.",
      "По полосе с наилучшим состоянием асфальта и сцеплением."
    ],
    correct_index: 1,
    explanation_es: "Como norma general se circulará por la derecha y, especialmente en curvas y cambios de rasante de reducida visibilidad, lo más arrimado posible al borde derecho de la calzada.",
    explanation_ru: "По общему правилу едут по правой стороне и как можно ближе к правому краю, оставляя встречную половину абсолютно свободной.",
    trap_warning: "Никакого 'движения по центру для безопасности': в слепых поворотах прижиматься к правому краю — железный закон.",
    linguistic_focus: "Superlativo relativo posicional: 'lo más cerca posible de su borde derecho'.",
    vocabulary_hints: [
      { word: "arrimado al borde", ru: "прижавшись к краю" },
      { word: "reducida visibilidad", ru: "ограниченная видимость" }
    ]
  },
  {
    id: "quiz_t4_s12",
    statement_id: "T04_S12",
    section_num: 5,
    question_es: "Al aproximarse a un refugio o isleta en una vía de doble sentido de circulación, ¿por qué lado se debe circular?",
    question_ru: "При приближении к островку безопасности (refugio) на дороге с двусторонним движением, с какой стороны его следует объезжать?",
    options_es: [
      "Por cualquiera de los dos lados indistintamente.",
      "Por la parte de la calzada que quede a la derecha del refugio o isleta.",
      "Por la izquierda, si la visibilidad es buena y no vienen vehículos de frente."
    ],
    options_ru: [
      "С любой из двух сторон по выбору водителя.",
      "По части проезжей части, которая находится СПРАВА от островка по ходу движения.",
      "Слева, если хорошая видимость и нет встречных машин."
    ],
    correct_index: 1,
    explanation_es: "En vías de doble sentido, se circulará por la parte que quede a la derecha de refugios o isletas. Sólo en vías de sentido único se puede circular por cualquiera de los dos lados.",
    explanation_ru: "При двустороннем движении островок объезжают строго СПРАВА. С любой стороны можно объезжать только на односторонней дороге (sentido único).",
    trap_warning: "С любой стороны разрешено объезжать ТОЛЬКО на дороге с односторонним движением!",
    linguistic_focus: "Regla directiva condicional: 'se circulará por la parte... a la derecha... salvo en vía de sentido único'.",
    vocabulary_hints: [
      { word: "refugio", ru: "островок безопасности" },
      { word: "vía de sentido único", ru: "дорога с односторонним движением" }
    ]
  },
  {
    id: "quiz_t4_s13",
    statement_id: "T04_S13",
    section_num: 5,
    question_es: "En las plazas y glorietas, ¿cómo deben circular los vehículos con respecto a su centro?",
    question_ru: "Как должны двигаться транспортные средства на площадях и круговых перекрестках относительно их центра?",
    options_es: [
      "Dejando a su derecha el centro de aquéllas.",
      "Dejando a su izquierda el centro de aquéllas, circulando en sentido antihorario.",
      "Por el camino más corto en línea recta si no hay tráfico circulando dentro."
    ],
    options_ru: [
      "Оставляя центр площади/круга справа от себя.",
      "Оставляя центр площади/круга СЛЕВА от себя (против часовой стрелки).",
      "По кратчайшей траектории по прямой, если на круге никого нет."
    ],
    correct_index: 1,
    explanation_es: "En las plazas, glorietas y encuentros de vías los vehículos circularán dejando siempre a su izquierda el centro de aquéllas.",
    explanation_ru: "На площадях и круговых развязках центр всегда оставляют СЛЕВА от себя (вращение против часовой стрелки).",
    trap_warning: "Оставить центр справа означало бы поехать по встречке по часовой стрелке!",
    linguistic_focus: "Orientación espacial normativa: 'dejando a su izquierda el centro de aquéllas'.",
    vocabulary_hints: [
      { word: "dejando a su izquierda", ru: "оставляя слева от себя" },
      { word: "sentido antihorario", ru: "против часовой стрелки" }
    ]
  },
  {
    id: "quiz_t4_s14",
    statement_id: "T04_S14",
    section_num: 5,
    question_es: "¿Qué se entiende en seguridad vial por «progresión normal» del vehículo?",
    question_ru: "Что понимается в безопасности дорожного движения под «нормальным движением в потоке» (progresión normal)?",
    options_es: [
      "Circular adelantando continuamente a los vehículos más lentos para dinamizar la marcha.",
      "Circular dentro de la corriente del tráfico adaptándose a ella sin alterar injustificadamente la posición en la calzada.",
      "Circular siempre a la velocidad máxima permitida de la vía en el carril izquierdo."
    ],
    options_ru: [
      "Движение с постоянным обгоном более медленных ТС для ускорения поездки.",
      "Движение в общем транспортном потоке с адаптацией к нему без необоснованной смены положения на полосе.",
      "Движение всегда с максимально разрешенной скоростью по левой полосе."
    ],
    correct_index: 1,
    explanation_es: "Progresión normal es circular dentro de la corriente del tráfico adaptándose a ella, manteniendo la debida separación, velocidad y observación sin cambios injustificados.",
    explanation_ru: "Progresión normal — это спокойное следование в потоке без неоправданных перестроений и с соблюдением безопасной дистанции.",
    trap_warning: "Постоянное 'шахматное' перестроение нарушает принцип progresión normal и наказывается штрафом.",
    linguistic_focus: "Concepto de integración pacífica: 'sin alterar injustificadamente la posición en la calzada'.",
    vocabulary_hints: [
      { word: "progresión normal", ru: "нормальное движение в потоке" },
      { word: "sin alterar injustificadamente", ru: "без необоснованного изменения" }
    ]
  },
  {
    id: "quiz_t4_s15",
    statement_id: "T04_S15",
    section_num: 6,
    question_es: "Fuera de poblado, ¿por qué lado de la calzada o del arcén deben circular con carácter general los peatones?",
    question_ru: "По какой стороне проезжей части или обочины за городом по общему правилу обязаны идти пешеходы?",
    options_es: [
      "Por la derecha, en el mismo sentido en que circulan los vehículos.",
      "Por la izquierda, para ver aproximarse de frente a los vehículos que circulan en su sentido.",
      "Por el lado que esté más limpio e iluminado, indistintamente."
    ],
    options_ru: [
      "Справа, в попутном направлении с автомобилями.",
      "Слева, чтобы видеть приближающиеся навстречу автомобили лицом к лицу.",
      "С любой стороны, где чище и светлее."
    ],
    correct_index: 1,
    explanation_es: "Fuera de poblado y en travesías, los peatones deben circular por su izquierda para ver venir de frente a los vehículos que se acercan.",
    explanation_ru: "Вне населенного пункта пешеходы идут по ЛЕВОЙ стороне, чтобы видеть приближающийся транспорт лицом к лицу.",
    trap_warning: "В городе пешеход идет по любой стороне тротуара, но за городом по трассе — строго по ЛЕВОЙ.",
    linguistic_focus: "Finalidad preventiva expresa: 'para ver aproximarse de frente a los vehículos'.",
    vocabulary_hints: [
      { word: "por la izquierda", ru: "по левой стороне" },
      { word: "de frente", ru: "навстречу лицом к потоку" }
    ]
  },
  {
    id: "quiz_t4_s16",
    statement_id: "T04_S16",
    section_num: 6,
    question_es: "Fuera de poblado, ¿quiénes están obligados por excepción a circular por la DERECHA?",
    question_ru: "Кто вне населенного пункта в виде исключения обязан двигаться по ПРАВОЙ стороне дороги?",
    options_es: [
      "Los peatones que caminen en solitario sin equipaje.",
      "Los que empujen un ciclo o ciclomotor, personas en silla de ruedas y grupos de peatones.",
      "Los peatones que lleven chaleco reflectante homologado de alta visibilidad."
    ],
    options_ru: [
      "Пешеходы-одиночки, идущие без багажа.",
      "Лица, везущие рядом велосипед/мопед, инвалиды в колясках и группы пешеходов в колонне.",
      "Пешеходы, на которых надет сертифицированный светоотражающий жилет."
    ],
    correct_index: 1,
    explanation_es: "Circularán obligatoriamente por la derecha fuera de poblado: los que empujen un ciclo o ciclomotor de 2 ruedas, carros de mano, sillas de ruedas y grupos de peatones o cortejos.",
    explanation_ru: "По правой стороне за городом идут те, кто катит велосипед или мопед, инвалиды в колясках и организованные группы пешеходов.",
    trap_warning: "Пешеход с велосипедом — это исключение! Он идет СПРАВА, а не слева.",
    linguistic_focus: "Enumeración cerrada de excepciones: 'quienes empujen un ciclo o ciclomotor, carros de mano, sillas de ruedas y grupos'.",
    vocabulary_hints: [
      { word: "empujar un ciclo", ru: "катить велосипед пешком" },
      { word: "silla de ruedas", ru: "инвалидная коляска" }
    ]
  },
  {
    id: "quiz_t4_s17",
    statement_id: "T04_S17",
    section_num: 6,
    question_es: "De noche fuera de poblado, ¿a qué distancia mínima debe ser visible el elemento reflectante que lleve un peatón?",
    question_ru: "Ночью за городом на каком минимальном расстоянии должен быть виден световозвращающий элемент пешехода?",
    options_es: [
      "A una distancia mínima de 50 metros.",
      "A una distancia mínima de 150 metros.",
      "A una distancia mínima de 100 metros."
    ],
    options_ru: [
      "На минимальном расстоянии 50 метров.",
      "На минимальном расстоянии 150 метров.",
      "На минимальном расстоянии 100 метров."
    ],
    correct_index: 1,
    explanation_es: "Fuera de poblado entre el ocaso y la salida del sol, el peatón debe llevar un elemento luminoso o retrorreflectante homologado visible a una distancia mínima de 150 metros.",
    explanation_ru: "Пешеход за городом в темноте обязан иметь светоотражающий элемент, видимый с расстояния не менее 150 метров.",
    trap_warning: "Цифра 150 м стандартна в DGT для видимости пешеходов и аварийных треугольников/знаков.",
    linguistic_focus: "Exigencia métrica reglamentaria: 'visible a una distancia mínima de 150 metros'.",
    vocabulary_hints: [
      { word: "distancia mínima de 150 m", ru: "минимальная дистанция 150 метров" },
      { word: "retrorreflectante", ru: "световозвращающий" }
    ]
  },
  {
    id: "quiz_t4_s18",
    statement_id: "T04_S18",
    section_num: 6,
    question_es: "¿Está permitida la circulación de animales o vehículos de tracción animal por autopistas y autovías?",
    question_ru: "Разрешено ли движение животных или гужевых повозок по автомагистралям и скоростным дорогам?",
    options_es: [
      "Sí, si van custodiados por una persona mayor de 18 años por el arcén derecho.",
      "No, está terminantemente prohibido en cualquier caso.",
      "Únicamente en autovías cuando no exista vía pecuaria alternativa."
    ],
    options_ru: [
      "Да, если они сопровождаются лицом старше 18 лет по правой обочине.",
      "Нет, это категорически запрещено в любых случаях.",
      "Только по автовиям, если нет альтернативной скотопрогонной дороги."
    ],
    correct_index: 1,
    explanation_es: "Se prohíbe terminantemente la circulación de animales y vehículos de tracción animal por autopistas y autovías sin ninguna excepción.",
    explanation_ru: "Движение животных и гужевого транспорта по автомагистралям и автовиям категорически запрещено без исключений.",
    trap_warning: "Правило 'совершеннолетний погонщик' действует на обычных дорогах, но на autopistas и autovías животные запрещены абсолютно!",
    linguistic_focus: "Prohibición absoluta taxativa: 'se prohíbe terminantemente la circulación... por autopistas y autovías'.",
    vocabulary_hints: [
      { word: "tracción animal", ru: "гужевая тяга (повозки)" },
      { word: "terminantemente prohibido", ru: "категорически запрещено" }
    ]
  },
  {
    id: "quiz_t4_s19",
    statement_id: "T04_S19",
    section_num: 7,
    question_es: "¿Puede un turismo circular normalmente por el arcén de una carretera para adelantar a un vehículo lento?",
    question_ru: "Может ли легковой автомобиль двигаться по обочине дороги для обгона тихоходного транспорта?",
    options_es: [
      "Sí, siempre que el arcén esté asfaltado y mida más de 1,5 metros de anchura.",
      "No, los conductores de automóviles circularán por la calzada y nunca por el arcén, salvo emergencia.",
      "Sí, haciendo destellos luminosos para advertir de la maniobra."
    ],
    options_ru: [
      "Да, если обочина заасфальтирована и шире 1,5 метров.",
      "Нет, водители автомобилей обязаны ехать по проезжей части и никогда по обочине, кроме экстренных случаев.",
      "Да, моргая дальним светом для предупреждения о маневре."
    ],
    correct_index: 1,
    explanation_es: "El conductor de un automóvil circulará por la calzada y nunca por el arcén, salvo por estrictas razones de emergencia o avería.",
    explanation_ru: "Легковой автомобиль обязан двигаться по проезжей части и никогда по обочине (только при вынужденной аварийной ситуации).",
    trap_warning: "Обочина не предназначена для движения легковых авто или обгонов, штраф 200 евро.",
    linguistic_focus: "Interdicción categórica: 'circulará por la calzada y nunca por el arcén, salvo emergencia'.",
    vocabulary_hints: [
      { word: "nunca por el arcén", ru: "никогда по обочине" },
      { word: "salvo emergencia", ru: "кроме экстренных случаев" }
    ]
  },
  {
    id: "quiz_t4_s20",
    statement_id: "T04_S20",
    section_num: 7,
    question_es: "En una calzada con doble sentido de circulación y dos carriles separados por marcas viales, ¿por cuál se debe circular?",
    question_ru: "На дороге с двусторонним движением и двумя полосами, разделенными разметкой, по какой полосе следует ехать?",
    options_es: [
      "Por el de la derecha, ocupando el izquierdo únicamente de forma transitoria para adelantar.",
      "Por cualquiera de los dos carriles indistintamente si no vienen vehículos de frente.",
      "Por el carril izquierdo si se va a circular a la velocidad máxima permitida."
    ],
    options_ru: [
      "По правой полосе, выезжая на левую лишь кратковременно для обгона.",
      "По любой из полос по выбору, если нет встречных машин.",
      "По левой полосе, если скорость равна максимальной разрешенной."
    ],
    correct_index: 0,
    explanation_es: "En calzadas con doble sentido y dos carriles se circulará siempre por el carril de la derecha, usando el izquierdo sólo para adelantar cuando esté permitido.",
    explanation_ru: "На дороге с 2 полосами и 2 направлениями едут строго по правой полосе, левая полоса — встречная.",
    trap_warning: "Скорость не дает права занимать встречную левую полосу.",
    linguistic_focus: "Prescripción de carril propio: 'circulará siempre por el de su derecha'.",
    vocabulary_hints: [
      { word: "doble sentido", ru: "двустороннее движение" },
      { word: "carril de la derecha", ru: "правая полоса" }
    ]
  },
  {
    id: "quiz_t4_s21",
    statement_id: "T04_S21",
    section_num: 7,
    question_es: "En calzada con doble sentido y TRES carriles separados por líneas discontinuas, ¿para qué se utiliza el carril central?",
    question_ru: "На дороге с двусторонним движением и ТРЕМЯ полосами с прерывистой разметкой, для чего используется средняя полоса?",
    options_es: [
      "Para circular a velocidad reducida cuando el arcén no sea transitable.",
      "Exclusivamente para efectuar adelantamientos precisos y cambiar de dirección a la izquierda.",
      "Para circular de forma continua los vehículos que marchen a más de 90 km/h."
    ],
    options_ru: [
      "Для движения с пониженной скоростью при непригодной обочине.",
      "Исключительно для совершения необходимых обгонов и для поворота налево.",
      "Для непрерывного движения тех, кто едет быстрее 90 км/ч."
    ],
    correct_index: 1,
    explanation_es: "En calzadas de 3 carriles y doble sentido, el carril central se usará EXCLUSIVAMENTE para adelantar y girar a la izquierda. El carril situado más a la izquierda está terminantemente prohibido.",
    explanation_ru: "На трехполосной дороге с двусторонним движением средняя полоса используется ТОЛЬКО для обгона и поворота налево. Крайняя левая полоса строго запрещена!",
    trap_warning: "По средней полосе нельзя ехать непрерывно — только для обгона или левого поворота. Выезд на 3-й ряд слева — встречка!",
    linguistic_focus: "Mandato de uso exclusivo: 'el carril central sólo se utilizará para efectuar los adelantamientos precisos y para cambiar de dirección a la izquierda'.",
    vocabulary_hints: [
      { word: "carril central", ru: "средняя полоса" },
      { word: "cambiar de dirección a la izquierda", ru: "поворот налево" }
    ]
  },
  {
    id: "quiz_t4_s22",
    statement_id: "T04_S22",
    section_num: 7,
    question_es: "Fuera de poblado, en calzada con tres carriles para su sentido, ¿por cuál se debe circular como norma general?",
    question_ru: "За городом на дороге с тремя попутными полосами, по какой полосе следует ехать по общему правилу?",
    options_es: [
      "Por el carril central para dejar libre el derecho a las incorporaciones.",
      "Normalmente por el situado más a su derecha, pudiendo usar los demás si el tráfico lo aconseja sin entorpecer.",
      "Por el carril que permita mantener una velocidad más constante y uniforme."
    ],
    options_ru: [
      "По средней полосе, чтобы оставить правую свободной для въезжающих машин.",
      "Обычно по крайней правой полосе, используя остальные при необходимости без создания помех.",
      "По полосе, которая позволяет держать самую равномерную скорость."
    ],
    correct_index: 1,
    explanation_es: "Fuera de poblado se circulará normalmente por el carril situado más a la derecha. Los otros carriles sólo se utilizarán cuando el tráfico lo aconseje, sin entorpecer a quien siga.",
    explanation_ru: "За городом всегда едут по крайней правой полосе. Езда по средней при свободной правой — наказуемое нарушение.",
    trap_warning: "Распространенное заблуждение: ехать посередине 'для удобства'. Закон DGT требует держаться правее.",
    linguistic_focus: "Obligación preferente: 'normalmente por el situado más a su derecha'.",
    vocabulary_hints: [
      { word: "más a su derecha", ru: "крайняя правая" },
      { word: "sin entorpecer", ru: "не создавая помех" }
    ]
  },
  {
    id: "quiz_t4_s23",
    statement_id: "T04_S23",
    section_num: 8,
    question_es: "En calzada interurbana con 3 carriles para el mismo sentido, ¿qué vehículos tienen PROHIBIDO usar el tercer carril (izquierdo)?",
    question_ru: "На загородной трассе с 3 полосами в одном направлении, каким ТС ЗАПРЕЩЕНО выезжать на третью (левую) полосу?",
    options_es: [
      "Los autobuses de más de 3.500 kg de MMA.",
      "Los camiones de más de 3.500 kg de MMA y los conjuntos de vehículos de más de 7 metros de longitud.",
      "Cualquier turismo que arrastre un remolque ligero de hasta 750 kg si mide menos de 6 metros."
    ],
    options_ru: [
      "Автобусам с максимальной массой более 3500 кг.",
      "Грузовикам с массой более 3500 кг и автопоездам длиной более 7 метров.",
      "Любому легковому авто с легким прицепом до 750 кг, если длина менее 6 м."
    ],
    correct_index: 1,
    explanation_es: "Los camiones > 3.500 kg y conjuntos de vehículos > 7 metros de longitud sólo pueden usar el carril derecho y el inmediato (segundo). El tercer carril les está terminantemente prohibido. (Los autobuses SÍ pueden usarlo).",
    explanation_ru: "Грузовикам > 3,5 т и автопоездам > 7 м запрещено выезжать на 3-ю полосу (только 1-я и 2-я). Автобусам выезд на 3-ю полосу разрешен!",
    trap_warning: "Автобусы НЕ попадают под этот запрет! Запрет касается camiones > 3.500 kg и conjuntos > 7 metros.",
    linguistic_focus: "Doble condición restrictiva: 'camiones con MMA superior a 3.500 kg y conjuntos de más de 7 metros'.",
    vocabulary_hints: [
      { word: "conjuntos de vehículos de más de 7 metros", ru: "составы ТС длиннее 7 метров" },
      { word: "tercer carril prohibido", ru: "третья полоса запрещена" }
    ]
  },
  {
    id: "quiz_t4_s24",
    statement_id: "T04_S24",
    section_num: 9,
    question_es: "En una vía urbana con tres carriles para el mismo sentido DELIMITADOS por líneas, ¿por qué carril se puede circular?",
    question_ru: "На городской улице с тремя попутными полосами, РАЗМЕЧЕННЫМИ линиями, по какой полосе разрешено ехать?",
    options_es: [
      "Estrictamente por el carril de la derecha, como si fuera una autopista.",
      "Por el carril que mejor convenga al destino, sin abandonarlo más que para preparar maniobras.",
      "Únicamente por el carril central, reservando los laterales para paradas y giros."
    ],
    options_ru: [
      "Строго по крайней правой полосе, как на автомагистрали.",
      "По полосе, которая лучше всего подходит по маршруту (que mejor convenga a su destino), меняя ее только для маневров.",
      "Исключительно по средней полосе, оставляя боковые для остановок."
    ],
    correct_index: 1,
    explanation_es: "En vías urbanas con varios carriles delimitados para el mismo sentido, se puede circular por el que mejor convenga al destino, no abandonándolo más que para maniobras.",
    explanation_ru: "В городе при наличии разметки можно ехать по полосе, наиболее удобной по маршруту, меняя ее только перед маневром.",
    trap_warning: "Если разметки НЕТ — тогда и в городе обязаны ехать по правой! Но если разметка ЕСТЬ — выбираем ту, что удобнее по маршруту.",
    linguistic_focus: "Facultad urbana reglamentaria: 'el carril que mejor convenga a su destino'.",
    vocabulary_hints: [
      { word: "mejor convenga al destino", ru: "наиболее удобна по маршруту" },
      { word: "carriles delimitados", ru: "размеченные линиями полосы" }
    ]
  },
  {
    id: "quiz_t4_s25",
    statement_id: "T04_S25",
    section_num: 10,
    question_es: "Al circular por un carril reversible, ¿qué alumbrado es obligatorio llevar encendido en el vehículo?",
    question_ru: "При движении по реверсивной полосе какое освещение обязательно должно быть включено на автомобиле?",
    options_es: [
      "Únicamente las luces de posición.",
      "La luz de corto alcance o cruce, tanto de día como de noche.",
      "La luz de largo alcance o carretera fuera de poblado si no hay niebla."
    ],
    options_ru: [
      "Исключительно габаритные огни.",
      "Ближний свет фар (corto alcance o cruce) как днем, так и ночью.",
      "Дальний свет фар за городом при отсутствии тумана."
    ],
    correct_index: 1,
    explanation_es: "En el carril reversible es obligatorio llevar encendida al menos la luz de corto alcance o cruce en todo momento, tanto de día como de noche.",
    explanation_ru: "На реверсивной полосе ближний свет обязателен ВСЕГДА, как днем, так и ночью.",
    trap_warning: "Днем водители часто забывают включить фары — на реверсивной полосе это грубое нарушение!",
    linguistic_focus: "Mandato temporal absoluto: 'tanto de día como de noche'.",
    vocabulary_hints: [
      { word: "carril reversible", ru: "реверсивная полоса" },
      { word: "luz de corto alcance o cruce", ru: "ближний свет фар" }
    ]
  },
  {
    id: "quiz_t4_s26",
    statement_id: "T04_S26",
    section_num: 10,
    question_es: "Sobre un carril se enciende una luz roja en forma de aspa fija en un semáforo de carril. ¿Qué deben hacer los conductores?",
    question_ru: "Над полосой на квадратном светофоре загорается красный свет в виде косого креста (aspa roja). Что обязаны сделать водители?",
    options_es: [
      "Detenerse inmediatamente en el mismo lugar donde se encuentran.",
      "No ocupar dicho carril y abandonarlo en el tiempo más breve posible si circulaban por él.",
      "Reducir la velocidad a 30 km/h y encender las luces de emergencia."
    ],
    options_ru: [
      "Немедленно остановиться прямо там, где находятся.",
      "Не занимать данную полосу и покинуть ее как можно быстрее, если уже ехали по ней.",
      "Снизить скорость до 30 км/ч и включить аварийную сигнализацию."
    ],
    correct_index: 1,
    explanation_es: "La luz roja en forma de aspa indica prohibición de ocupar el carril. Quienes circulen por él deberán abandonarlo en el tiempo más breve posible hacia un carril abierto.",
    explanation_ru: "Красный крест запрещает въезд на полосу, а едущие по ней обязаны немедленно перестроиться на свободную полосу.",
    trap_warning: "Нельзя экстренно бить по тормозам и стоять под крестом — нужно безопасно и быстро перестроиться.",
    linguistic_focus: "Mandato de desalojo expedito: 'deberán abandonarlo en el tiempo más breve posible'.",
    vocabulary_hints: [
      { word: "luz roja en forma de aspa", ru: "красный косой крест" },
      { word: "abandonarlo en el tiempo más breve", ru: "покинуть ее в кратчайший срок" }
    ]
  },
  {
    id: "quiz_t4_s27",
    statement_id: "T04_S27",
    section_num: 10,
    question_es: "Si circula por un carril con semáforo de carril en flecha verde y llega a una intersección con un semáforo circular en rojo, ¿qué debe hacer?",
    question_ru: "Если вы едете по полосе с зеленой стрелкой светофора над полосой и подъезжаете к перекрестку с круглым красным светофором, как следует поступить?",
    options_es: [
      "Continuar la marcha, porque la flecha verde de carril otorga prioridad absoluta de paso.",
      "Detenerse obligatoriamente ante el semáforo circular rojo, ya que la flecha verde no exime de obedecerlo.",
      "Ceder el paso sólo si se aproximan vehículos por la derecha."
    ],
    options_ru: [
      "Продолжать движение, так как зеленая стрелка полосы дает абсолютный приоритет.",
      "Обязательно остановиться перед круглым красным светофором, так как стрелка над полосой не освобождает от его выполнения.",
      "Уступить дорогу, только если справа приближаются автомобили."
    ],
    correct_index: 1,
    explanation_es: "La flecha verde de carril autoriza a circular por él, pero NO exime de obedecer un semáforo circular rojo ni concede prioridad en las intersecciones.",
    explanation_ru: "Зеленая стрелка над полосой означает лишь то, что полоса открыта, но перед круглым красным светофором на перекрестке остановка строго обязательна!",
    trap_warning: "Стрелка над полосой (квадратный светофор) не отменяет обычный круглый красный светофор на перекрестке!",
    linguistic_focus: "Principio de no exoneración: 'no exime de la obligación de detenerse ante una luz roja circular'.",
    vocabulary_hints: [
      { word: "no exime", ru: "не освобождает от обязанности" },
      { word: "semáforo circular", ru: "круглый светофор перекрестка" }
    ]
  },
  {
    id: "quiz_t4_s28",
    statement_id: "T04_S28",
    section_num: 11,
    question_es: "¿Cuál es la masa máxima autorizada (MMA) límite general para los automóviles que utilizan un carril VAO?",
    question_ru: "Каков общий предел разрешенной максимальной массы (MMA) для автомобилей, использующих полосу VAO?",
    options_es: [
      "No exceder de 3.500 kilogramos de MMA.",
      "No exceder de 2.000 kilogramos de MMA.",
      "No existe límite de peso para ningún tipo de vehículo en el VAO."
    ],
    options_ru: [
      "Не более 3500 килограммов MMA.",
      "Не более 2000 килограммов MMA.",
      "Ограничений по весу на полосе VAO нет вообще."
    ],
    correct_index: 0,
    explanation_es: "Se consideran vehículos para carril VAO aquellos automóviles destinados al transporte de personas cuya masa máxima autorizada no exceda de 3.500 kg.",
    explanation_ru: "Автомобили для полосы VAO ограничены массой до 3500 кг (кроме автобусов, которым разрешено и свыше 3500 кг).",
    trap_warning: "3.500 kg — фундаментальный весовой рубеж категории B и легковых авто на VAO.",
    linguistic_focus: "Límite cuantitativo formal: 'cuya masa máxima autorizada no exceda de 3.500 kilogramos'.",
    vocabulary_hints: [
      { word: "no exceda de 3.500 kg", ru: "не превышает 3500 кг" },
      { word: "alta ocupación", ru: "высокая заполненность" }
    ]
  },
  {
    id: "quiz_t4_s29",
    statement_id: "T04_S29",
    section_num: 11,
    question_es: "Un turismo que viaja con 3 ocupantes lleva enganchado un pequeño remolque de carga. ¿Puede utilizar el carril VAO?",
    question_ru: "Легковой автомобиль с 3 пассажирами буксирует небольшой грузовой прицеп. Может ли он заехать на полосу VAO?",
    options_es: [
      "Sí, porque supera con creces el número mínimo de ocupantes exigido.",
      "No, la utilización del carril VAO está terminantemente prohibida a los turismos con remolque.",
      "Sí, siempre que la masa del remolque no supere los 750 kg."
    ],
    options_ru: [
      "Да, так как в машине достаточное количество пассажиров.",
      "Нет, использование полосы VAO категорически запрещено легковым автомобилям с прицепом.",
      "Да, если масса прицепа не превышает 750 кг."
    ],
    correct_index: 1,
    explanation_es: "El carril VAO está terminantemente prohibido a los turismos con remolque, con independencia del número de ocupantes que viajen a bordo.",
    explanation_ru: "Легковым авто с прицепом въезд на полосу VAO СТРОГО ЗАПРЕЩЕН, даже если в салоне 5 человек!",
    trap_warning: "Одна из самых коварных ловушек DGT: любой прицеп мгновенно лишает права въезда на VAO!",
    linguistic_focus: "Prohibición categórica expresa: 'está prohibida, por tanto... incluidos los turismos con remolque'.",
    vocabulary_hints: [
      { word: "turismo con remolque", ru: "легковой авто с прицепом (ЗАПРЕЩЕН на VAO)" },
      { word: "terminantemente prohibida", ru: "категорически запрещена" }
    ]
  },
  {
    id: "quiz_t4_s30",
    statement_id: "T04_S30",
    section_num: 11,
    question_es: "¿Puede un conductor solo (único ocupante) circular legalmente por un carril VAO en su turismo?",
    question_ru: "Может ли водитель в одиночку (без пассажиров) законно ехать по полосе VAO на легковом авто?",
    options_es: [
      "No, en ningún caso porque se exige alta ocupación de personas.",
      "Sí, si el vehículo ostenta la señal oficial V-15 de persona con discapacidad.",
      "Sí, si circula fuera de las horas punta de la mañana y de la tarde."
    ],
    options_ru: [
      "Нет, ни в коем случае, так как требуется несколько пассажиров.",
      "Да, если на автомобиле установлен официальный знак V-15 лица с инвалидностью.",
      "Да, если он едет вне утренних и вечерних часов пик."
    ],
    correct_index: 1,
    explanation_es: "Los turismos que ostenten la señal oficial V-15 (discapacidad) pueden circular por el carril VAO aun cuando sólo los ocupe su conductor.",
    explanation_ru: "Автомобили со знаком V-15 (водитель с инвалидностью) имеют право использовать полосу VAO в одиночку (только водитель).",
    trap_warning: "Слово 'No, en ningún caso' здесь неверно из-за исключения для знака V-15 (инвалидность).",
    linguistic_focus: "Excepción privilegiada individual: 'aun cuando sólo los ocupe su conductor, si el vehículo ostenta la señal V-15'.",
    vocabulary_hints: [
      { word: "señal V-15", ru: "знак лица с инвалидностью" },
      { word: "único ocupante", ru: "единственный человек в машине" }
    ]
  },
  {
    id: "quiz_t4_s31",
    statement_id: "T04_S31",
    section_num: 12,
    question_es: "En una subida con carril reservado en función de la velocidad (señal S-50 con un 70), ¿quiénes pueden circular por el carril contiguo izquierdo?",
    question_ru: "На подъеме со знаком S-50 (цифра 70 на левых полосах), кто может двигаться по соседней левой полосе?",
    options_es: [
      "Todos los turismos, independientemente de la velocidad a la que puedan subir.",
      "Sólo aquellos vehículos que circulen a una velocidad igual o superior a 70 km/h.",
      "Únicamente los vehículos de policía y servicios de emergencia."
    ],
    options_ru: [
      "Все легковые авто, независимо от скорости движения на подъеме.",
      "Только те транспортные средства, которые движутся со скоростью равной или выше 70 км/ч.",
      "Исключительно полицейские и оперативные автомобили."
    ],
    correct_index: 1,
    explanation_es: "Por el carril reservado con señal S-50 sólo pueden circular los vehículos que circulen a velocidad igual o superior a la indicada en la señal (70 km/h). Si van a menor velocidad, deben usar el derecho.",
    explanation_ru: "По полосам со знаком S-50 разрешено ехать только тем, чья скорость не ниже указанной на знаке (>= 70 км/ч).",
    trap_warning: "Если машина не тянет 70 км/ч на подъеме, она обязана оставаться в правом ряду.",
    linguistic_focus: "Condición de umbral cinemático: 'a velocidad igual o superior a la indicada en la señal'.",
    vocabulary_hints: [
      { word: "señal S-50", ru: "знак минимальной скорости на выделенной полосе" },
      { word: "velocidad igual o superior", ru: "скорость равная или выше" }
    ]
  },
  {
    id: "quiz_t4_s32",
    statement_id: "T04_S32",
    section_num: 12,
    question_es: "En un carril bus delimitado por línea discontinua, ¿qué maniobra está permitida a los demás conductores?",
    question_ru: "На полосе Bus, отделенной прерывистой линией, какой маневр разрешен другим водителям?",
    options_es: [
      "Parar menos de 2 minutos para dejar a un acompañante.",
      "Cambiar de dirección hacia ese lado, cediendo siempre el paso al autobús o taxi.",
      "Adelantar a un vehículo lento acelerando rápidamente."
    ],
    options_ru: [
      "Остановиться менее чем на 2 минуты для высадки пассажира.",
      "Поворот в сторону этой полосы (смена направления), всегда уступая автобусу или такси.",
      "Обгон медленного автомобиля с быстрым ускорением."
    ],
    correct_index: 1,
    explanation_es: "Con línea discontinua en carril bus sólo se permite entrar para cambiar de dirección (girar), cediendo el paso. Está terminantemente prohibido parar, estacionar, adelantar o cambiar el sentido.",
    explanation_ru: "При прерывистой линии на полосу Bus можно заезжать ТОЛЬКО для поворота направо/налево. Остановка, стоянка, обгон и разворот строго запрещены!",
    trap_warning: "На полосе bus нельзя останавливаться даже 'на секундочку' (парада запрещена)!",
    linguistic_focus: "Autorización restrictiva excepcional: 'exclusivamente para realizar alguna maniobra que no sea parar, estacionar, cambiar de sentido o adelantar'.",
    vocabulary_hints: [
      { word: "línea discontinua", ru: "прерывистая линия" },
      { word: "prohibido parar o estacionar", ru: "запрещена остановка и стоянка" }
    ]
  },
  {
    id: "quiz_t4_s33",
    statement_id: "T04_S33",
    section_num: 13,
    question_es: "Cuando se habilita un carril en sentido contrario al habitual por razones de FLUIDEZ, ¿qué vehículos pueden utilizarlo?",
    question_ru: "Когда открывается полоса встречного направления для разгрузки движения (по соображениям FLUIDEZ), какие ТС могут по ней ехать?",
    options_es: [
      "Todos los turismos (con o sin remolque) y vehículos comerciales ligeros.",
      "Exclusivamente turismos sin remolque y motocicletas.",
      "Cualquier vehículo autorizado a circular por la autopista."
    ],
    options_ru: [
      "Все легковые авто (с прицепом или без) и легкие фургоны.",
      "Исключительно легковые автомобили БЕЗ прицепа и мотоциклы.",
      "Любые транспортные средства, допущенные на автомагистраль."
    ],
    correct_index: 1,
    explanation_es: "Por razones de fluidez, el carril en sentido contrario queda reservado EXCLUSIVAMENTE a turismos sin remolque y motocicletas. Los camiones, furgones y turismos con remolque tienen prohibido entrar.",
    explanation_ru: "Для разгрузки пробок (fluidez) на встречную полосу пускают ТОЛЬКО легковые авто без прицепа и мотоциклы. Прицепы и фургоны запрещены!",
    trap_warning: "Золотое правило DGT: Por fluidez = SOLO turismos sin remolque y motos. Por obras = TODOS los autorizados.",
    linguistic_focus: "Reserva cerrada exclusiva: 'queda limitada exclusivamente a las motocicletas y turismos sin remolque'.",
    vocabulary_hints: [
      { word: "por razones de fluidez", ru: "для разгрузки пробок" },
      { word: "turismos sin remolque", ru: "легковые автомобили БЕЗ прицепа" }
    ]
  },
  {
    id: "quiz_t4_s34",
    statement_id: "T04_S34",
    section_num: 13,
    question_es: "Si un carril en sentido contrario al habitual se habilita por motivos de OBRAS en la calzada, ¿quiénes pueden utilizarlo?",
    question_ru: "Если полоса встречного направления открывается из-за ДОРОЖНЫХ РАБОТ (obras), кто может по ней ехать?",
    options_es: [
      "Únicamente los turismos sin remolque y las motocicletas, igual que por fluidez.",
      "Todos los vehículos autorizados a circular por la vía en obras, salvo prohibición expresa.",
      "Sólo los vehículos de los equipos de conservación de carreteras y obras públicas."
    ],
    options_ru: [
      "Только легковые авто без прицепа и мотоциклы, как и при fluidez.",
      "Все транспортные средства, допущенные к проезду по данной дороге, если нет прямого запрещающего знака.",
      "Только техника дорожных служб."
    ],
    correct_index: 1,
    explanation_es: "Cuando se habilita por obras en la calzada, pueden utilizar el carril en sentido contrario TODOS los tipos de vehículos autorizados a circular por la vía en obras, incluidos camiones y remolques.",
    explanation_ru: "При дорожных работах (por obras) по встречной полосе разрешено ехать ВСЕМ типам транспорта (включая грузовики и авто с прицепом).",
    trap_warning: "Не путайте fluidez (только авто без прицепа и мото) и obras (все допущенные ТС)!",
    linguistic_focus: "Extensión universal por causa de obra: 'pudiendo, en este caso, circular todos los tipos de vehículos'.",
    vocabulary_hints: [
      { word: "por motivos de obras", ru: "из-за ремонтных работ" },
      { word: "todos los tipos de vehículos", ru: "все типы транспортных средств" }
    ]
  },
  {
    id: "quiz_t4_s35",
    statement_id: "T04_S35",
    section_num: 13,
    question_es: "Al circular por un carril en sentido contrario al habitual, ¿a qué velocidad y con qué luces se debe circular?",
    question_ru: "При движении по полосе встречного направления с какой скоростью и с каким светом фар необходимо двигаться?",
    options_es: [
      "A la velocidad genérica de la vía y con luces de posición.",
      "A una velocidad máxima de 80 km/h y mínima de 60 km/h, con luz de cruce encendida día y noche.",
      "A 100 km/h de día sin luces y a 60 km/h de noche con luz de carretera."
    ],
    options_ru: [
      "С обычной разрешенной скоростью дороги и габаритными огнями.",
      "Со скоростью максимум 80 км/ч и минимум 60 км/ч, с ближним светом фар днем и ночью.",
      "Днем 100 км/ч без фар, а ночью 60 км/ч с дальним светом."
    ],
    correct_index: 1,
    explanation_es: "En carril en sentido contrario rige: luz de cruce obligatoria día y noche, velocidad de entre 60 km/h y 80 km/h, y prohibición absoluta de adelantar o cambiar de carril.",
    explanation_ru: "На полосе встречного направления: ближний свет фар круглые сутки, скорость строго 60–80 км/ч, выезд из полосы и обгон запрещены.",
    trap_warning: "Запомните формулу: 60-80 км/ч + ближний свет день/ночь + запрет обгона.",
    linguistic_focus: "Mandato cumulativo de velocidad y alumbrado: 'velocidad máxima de 80 km/h y mínima de 60... al menos luz de cruce día y noche'.",
    vocabulary_hints: [
      { word: "máxima de 80 y mínima de 60", ru: "максимум 80 и минимум 60 км/ч" },
      { word: "luz de cruce día y noche", ru: "ближний свет днем и ночью" }
    ]
  },
  {
    id: "quiz_t4_s36",
    statement_id: "T04_S36",
    section_num: 13,
    question_es: "Usted circula en sentido normal por el carril contiguo al habilitado en sentido contrario y sólo dispone de un carril para su sentido. ¿Qué normas debe cumplir?",
    question_ru: "Вы едете в обычном направлении по полосе, соседней с открытой встречной полосой, и для вашего направления осталась всего одна полоса. Какие правила вы обязаны соблюдать?",
    options_es: [
      "Las mismas que el carril contrario: luz de cruce encendida día y noche y velocidad de 60 a 80 km/h.",
      "Ninguna especial, puede circular a 120 km/h sin luces de día.",
      "Únicamente reducir la velocidad a 50 km/h sin necesidad de encender las luces."
    ],
    options_ru: [
      "Те же, что и на встречной полосе: ближний свет фар день и ночь и скорость от 60 до 80 км/ч.",
      "Никаких особых правил, можно ехать 120 км/ч без света днем.",
      "Только снизить скорость до 50 км/ч без включения фар."
    ],
    correct_index: 0,
    explanation_es: "En el carril contiguo normal, si sólo dispone de un carril para su marcha, se debe llevar luz de cruce día y noche y la velocidad se limita también a 60-80 km/h.",
    explanation_ru: "Водитель соседней обычной полосы, если полоса осталась одна, также обязан включить ближний свет и ехать 60-80 км/ч.",
    trap_warning: "Правила 60-80 км/ч и ближнего света действуют зеркально и для соседнего обычного ряда, если он один!",
    linguistic_focus: "Obligación refleja: 'Llevarán encendida al menos la luz de cruce... y si disponen de un solo carril, velocidad máxima 80 y mínima 60'.",
    vocabulary_hints: [
      { word: "carril contiguo", ru: "соседняя полоса" },
      { word: "un solo carril", ru: "единственная полоса" }
    ]
  },
  {
    id: "quiz_t4_s37",
    statement_id: "T04_S37",
    section_num: 14,
    question_es: "En una carretera convencional con arcén transitable de 1 metro, ¿qué vehículos están obligados a circular por el arcén?",
    question_ru: "На обычной дороге с пригодной обочиной шириной 1 метр, какие ТС обязаны ехать по обочине?",
    options_es: [
      "Los turismos que circulen a menos de 70 km/h.",
      "Los ciclos, ciclomotores, vehículos para personas de movilidad reducida y vehículos especiales de hasta 3.500 kg.",
      "Todos los camiones y furgones para no entorpecer a los turismos."
    ],
    options_ru: [
      "Легковые автомобили, движущиеся со скоростью менее 70 км/ч.",
      "Велосипеды, мопеды, инвалидные коляски с мотором и легкая спецтехника до 3500 кг.",
      "Все грузовики и фургоны, чтобы не мешать легковым авто."
    ],
    correct_index: 1,
    explanation_es: "Están obligados a usar el arcén transitable: ciclos, ciclomotores, vehículos para personas de movilidad reducida, tracción animal y vehículos especiales de hasta 3.500 kg de MMA.",
    explanation_ru: "По обочине обязаны ехать велосипеды, мопеды, мотоколяски инвалидов, гужевой транспорт и спецтехника до 3,5 тонн.",
    trap_warning: "Легковым авто и грузовикам запрещено ехать по обочине просто так!",
    linguistic_focus: "Sujetos vinculados por ley: 'ciclos, ciclomotores, PMR y vehículos especiales <= 3.500 kg'.",
    vocabulary_hints: [
      { word: "arcén transitable", ru: "пригодная для движения обочина" },
      { word: "vehículo especial", ru: "специальное ТС (трактор)" }
    ]
  },
  {
    id: "quiz_t4_s38",
    statement_id: "T04_S38",
    section_num: 14,
    question_es: "Un turismo circula por avería en autopista a 50 km/h (velocidad anormalmente reducida) perturbando gravemente el tráfico. ¿Por dónde debe circular?",
    question_ru: "Легковой автомобиль из-за неисправности едет по автомагистрали со скоростью 50 км/ч (аномально низкая скорость), создавая серьезные помехи движению. Где он должен ехать?",
    options_es: [
      "Debe continuar por la calzada obligatoriamente, porque los automóviles tienen prohibido el arcén.",
      "Deberá circular por el arcén derecho hasta abandonarla por la primera salida.",
      "Debe detenerse inmediatamente en la mediana izquierda y esperar la grúa."
    ],
    options_ru: [
      "Обязан продолжать ехать по проезжей части, так как автомобилям запрещена обочина.",
      "Обязан съехать на правую обочину и следовать по ней до ближайшего съезда.",
      "Обязан немедленно остановиться на левой разделительной полосе и ждать эвакуатор."
    ],
    correct_index: 1,
    explanation_es: "Si un automóvil de hasta 3.500 kg circula a velocidad anormalmente reducida por avería perturbando gravemente la circulación, deberá circular por el arcén derecho hasta la primera salida. (Si no perturba gravemente, seguiría por la calzada).",
    explanation_ru: "Если из-за аварии легковое авто едет медленнее 60 км/ч на автописте и СЕРЬЕЗНО МЕШАЕТ движению, водитель обязан съехать на правую обочину и покинуть трассу на ближайшем съезде.",
    trap_warning: "Ключевое условие для выезда на обочину: 'perturbando gravemente la circulación'. Если помех нет — едет по calzada!",
    linguistic_focus: "Condición restrictiva de evacuación: 'circule a velocidad anormalmente reducida perturbando gravemente la circulación'.",
    vocabulary_hints: [
      { word: "velocidad anormalmente reducida", ru: "аномально низкая скорость (< 60 на автомагистрали)" },
      { word: "perturbando gravemente", ru: "создавая серьезные опасные помехи" }
    ]
  }
];

// Write rules and quiz to data/
const dataDir = path.resolve(__dirname, '..', 'data');
const rulesPath = path.join(dataDir, 'tema_4_linguistic_rules.json');
const quizPath = path.join(dataDir, 'tema_4_quiz.json');

fs.writeFileSync(rulesPath, JSON.stringify(rules, null, 2), 'utf-8');
console.log(`Successfully generated ${rules.length} linguistic rules to ${rulesPath}`);

fs.writeFileSync(quizPath, JSON.stringify(quiz, null, 2), 'utf-8');
console.log(`Successfully generated ${quiz.length} quiz questions to ${quizPath}`);
