// Complete Generator for Tema 8: Alumbrado y señalización óptica
// Rules (38 statements) + Quiz Bank (38 questions) + Verification & JSON output

const fs = require('fs');
const path = require('path');

const rules = [
  {
    id: "T08_S01",
    section_num: 1,
    section_title_es: "1. Generalidades: Prohibición de luces no autorizadas y dispositivos luminosos",
    section_title_ru: "1. Общие положения: Запрет несертифицированных огней и световых приборов",
    source_text_es: "Está prohibido instalar en los vehículos más luces que las expresamente autorizadas en el Reglamento General de Vehículos, prohibiéndose de forma taxativa el uso de pinturas, dispositivos luminosos o reflectantes no autorizados, así como emitir destellos o luces de colores no reglamentarios.",
    translation_ru: "Запрещается устанавливать на транспортные средства больше световых приборов, чем прямо предусмотрено Общим регламентом транспортных средств. Категорически запрещено использование несертифицированных красок, световых или светоотражающих устройств, а также подача проблесковых сигналов или огней непредусмотренных цветов.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción de homologación técnica taxativa con prohibición específica de elementos añadidos ('Está prohibido instalar más luces... prohibiéndose de forma taxativa el uso de pinturas o dispositivos no autorizados').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE DISPOSITIVOS LUMÍNICOS NO HOMOLOGADOS",
      modality_marker: "está prohibido instalar, prohibiéndose de forma taxativa",
      subject_target: "Titulares y conductores de todo tipo de vehículos",
      scope_categories: ["Alumbrado", "Homologación", "Dispositivos luminosos"],
      action_predicate: "Inhibición de montajes lumínicos decorativos o no contemplados en la ficha técnica",
      conditions_exceptions: "Se autoriza agrupar varias luces en un mismo piloto siempre que cada una cumpla individualmente su función reglamentaria",
      legal_consequences: "Instalar luces o ledes no autorizados acarrea sanción de 200€ y rechazo en la inspección técnica (ITV)"
    },
    key_vocabulary: [
      { term: "dispositivos luminosos no autorizados", pos: "sustantivo + locución", translation_ru: "неразрешенные световые приборы", note: "Любой самодельный тюнинг оптики" },
      { term: "homologación técnica", pos: "sustantivo + adjetivo", translation_ru: "техническая сертификация (омологация)", note: "Соответствие стандартам безопасности ЕС" },
      { term: "agrupamiento de luces", pos: "sustantivo + locución", translation_ru: "объединение световых приборов в одном блоке", note: "Например, габарит и стоп-сигнал в одной фаре" }
    ]
  },
  {
    id: "T08_S02",
    section_num: 2,
    section_title_es: "2. Luz de posición: Finalidad y prohibición de circular solo con ella",
    section_title_ru: "2. Габаритные огни: Назначение и запрет движения только с ними",
    source_text_es: "Las luces de posición tienen por finalidad indicar la presencia y la anchura del vehículo cuando se le ve desde delante y desde detrás. Queda terminantemente prohibido circular utilizando exclusivamente las luces de posición; siempre que el vehículo esté en movimiento deberán encenderse de forma conjunta con el alumbrado de corto alcance, de largo alcance o con las luces antiniebla.",
    translation_ru: "Габаритные огни предназначены для обозначения присутствия и габаритной ширины транспортного средства при наблюдении спереди и сзади. Категорически запрещается двигаться, используя исключительно габаритные огни; при движении автомобиля они всегда должны включаться совместно с ближним, дальним светом или противотуманными фарами.",
    linguistic_breakdown: {
      syntax_pattern: "Definición funcional técnica coordinada con interdicción estricta de aislamiento lumínico dinámico ('tienen por finalidad indicar la presencia y anchura... Queda terminantemente prohibido circular utilizando exclusivamente... deberán encenderse de forma conjunta').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE CIRCULACIÓN AISLADA Y MANDATO DE COACTIVACIÓN",
      modality_marker: "tienen por finalidad, queda terminantemente prohibido circular, deberán encenderse de forma conjunta",
      subject_target: "Todos los conductores de vehículos en movimiento",
      scope_categories: ["Luz de posición", "Presencia y anchura", "Coactivación lumínica"],
      action_predicate: "Encendido simultáneo obligatorio de posición con un sistema de iluminación de la vía",
      conditions_exceptions: "Solo se permite el uso aislado de luces de posición cuando el vehículo se encuentra inmovilizado, parado o estacionado reglamentariamente",
      legal_consequences: "Circular únicamente con luces de posición de noche o en túneles constituye infracción grave (200€)"
    },
    key_vocabulary: [
      { term: "luz de posición", pos: "sustantivo + locución", translation_ru: "габаритные огни (стояночный свет)", note: "Обозначают ширину и присутствие ТС, но не освещают дорогу" },
      { term: "presencia y anchura", pos: "sustantivo coordinado", translation_ru: "присутствие и ширина транспортного средства", note: "Юридическая функция габаритных огней" },
      { term: "de forma conjunta", pos: "locución adverbial", translation_ru: "совместно / одновременно", note: "Позиция не включается одна на ходу" }
    ]
  },
  {
    id: "T08_S03",
    section_num: 2,
    section_title_es: "2. Obligatoriedad temporal y ambiental del alumbrado: Ocaso, condiciones adversas y túneles",
    section_title_ru: "2. Временные и погодные условия включения света: Сумерки, непогода и тоннели",
    source_text_es: "Todo vehículo que circule entre el ocaso y la salida del sol, a cualquier hora del día por túneles, pasos inferiores y tramos afectados por la señal túnel (S-5), o cuando existan condiciones meteorológicas o ambientales que disminuyan sensiblemente la visibilidad (niebla, lluvia, nieve, humo o polvo), deberá llevar encendido el alumbrado reglamentario.",
    translation_ru: "Любое транспортное средство, движущееся между заходом и восходом солнца (в темное время суток), в любое время суток в тоннелях, подземных переходах и на участках под знаком «Тоннель» (S-5), а также при погодных или атмосферных условиях, существенно снижающих видимость (туман, дождь, снегопад, дым или пыль), обязано двигаться с включенными установленными световыми приборами.",
    linguistic_breakdown: {
      syntax_pattern: "Precepto temporal, locativo y circunstancial acumulativo obligatorio ('Todo vehículo que circule entre el ocaso y la salida... por túneles... o cuando existan condiciones... deberá llevar encendido').",
      deontic_modality: "OBLIGACIÓN TAXATIVA MULTICONDICIONAL DE ALUMBRADO",
      modality_marker: "deberá llevar encendido el alumbrado reglamentario",
      subject_target: "Todos los conductores que circulan en vías públicas",
      scope_categories: ["Ocaso y salida del sol", "Túneles", "Visibilidad reducida"],
      action_predicate: "Activación inmediata del sistema lumínico correspondiente ante pérdida de luz solar o entrada en paso cerrado",
      conditions_exceptions: "En túneles suficientemente iluminados también es estrictamente obligatorio encender el alumbrado (cruce + posición)",
      legal_consequences: "Circular sin encender el alumbrado en un túnel es infracción grave con sanción económica de 200€"
    },
    key_vocabulary: [
      { term: "entre el ocaso y la salida del sol", pos: "locución temporal", translation_ru: "между заходом и восходом солнца (ночь/сумерки)", note: "Период обязательного ночного освещения" },
      { term: "señal de túnel (S-5)", pos: "sustantivo + código", translation_ru: "знак «Тоннель» (S-5)", note: "Обязывает включить свет даже днем и при ярком искусственном освещении" },
      { term: "disminución sensible de la visibilidad", pos: "sustantivo + locución", translation_ru: "существенное снижение видимости", note: "Дождь, туман, снегопад или дым" }
    ]
  },
  {
    id: "T08_S04",
    section_num: 2,
    section_title_es: "2. Inmovilización nocturna en calzada o arcén: Luz de posición preceptiva",
    section_title_ru: "2. Ночная неподвижность на проезжей части или обочине: Обязательные габариты",
    source_text_es: "Todo vehículo que, por cualquier circunstancia, se encuentre inmovilizado entre la puesta y la salida del sol o bajo condiciones atmosféricas que disminuyan la visibilidad en la calzada o en el arcén de una vía, deberá tener encendidas las luces de posición y, en su caso, las de gálibo.",
    translation_ru: "Любое транспортное средство, оказавшееся по любой причине неподвижным между заходом и восходом солнца либо при погодных условиях, снижающих видимость, на проезжей части или на обочине дороги, обязано иметь включенными габаритные огни и, если применимо, габаритные фонари автопоезда (gálibo).",
    linguistic_breakdown: {
      syntax_pattern: "Mandato de balizamiento pasivo estático universal ('Todo vehículo que se encuentre inmovilizado... en calzada o arcén... deberá tener encendidas las luces de posición').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE SEÑALIZACIÓN ESTÁTICA NOCTURNA",
      modality_marker: "deberá tener encendidas las luces de posición",
      subject_target: "Conductor de vehículo inmovilizado en calzada o arcén",
      scope_categories: ["Inmovilización nocturna", "Arcén", "Luces de posición"],
      action_predicate: "Mantenimiento ininterrumpido del sistema de posición para prevenir alcances por alcance",
      conditions_exceptions: "Si el vehículo está estacionado fuera de la calzada y del arcén transitable, no rige esta obligación",
      legal_consequences: "Dejar el vehículo averiado en el arcén de noche sin luces de posición constituye infracción grave (200€)"
    },
    key_vocabulary: [
      { term: "vehículo inmovilizado", pos: "sustantivo + participio", translation_ru: "остановившееся / неподвижное ТС", note: "Авария, поломка или вынужденная остановка" },
      { term: "arcén de una vía", pos: "sustantivo + locución", translation_ru: "обочина дороги", note: "Зона повышенной опасности наезда сзади" },
      { term: "luces de gálibo", pos: "sustantivo + locución", translation_ru: "верхние габаритные огни (автобусы, фуры)", note: "Обязательны при ширине ТС > 2,10 м" }
    ]
  },
  {
    id: "T08_S05",
    section_num: 2,
    section_title_es: "2. Parada y estacionamiento en travesías insuficientemente iluminadas: Tres opciones",
    section_title_ru: "2. Остановка и стоянка на недостаточно освещенных транзитных улицах: Три варианта",
    source_text_es: "Todo vehículo parado o estacionado entre la puesta y la salida del sol en la calzada o el arcén de una travesía insuficientemente iluminada deberá tener encendidas las luces de posición, pudiendo sustituirlas por las luces de estacionamiento, o por las dos luces de posición del lado correspondiente a la calzada cuando se halle estacionado en línea.",
    translation_ru: "Любое транспортное средство, стоящее или остановившееся между заходом и восходом солнца на проезжей части или обочине недостаточно освещенной сквозной городской дороги (травесии), обязано иметь включенными габаритные огни, с правом заменить их стояночными огнями либо двумя габаритными огнями с той стороны автомобиля, которая обращена к проезжей части, при продольной парковке у края тротуара.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato locativo prescriptivo con dos opciones de sustitución técnica facultativa ('deberá tener encendidas... pudiendo sustituirlas por las de estacionamiento o por las dos del lado de la calzada cuando se halle en línea').",
      deontic_modality: "OBLIGACIÓN PRINCIPAL CON MODALIDADES SUSTITUTIVAS FACULTATIVAS",
      modality_marker: "deberá tener encendidas, pudiendo sustituirlas",
      subject_target: "Conductor que estaciona de noche en travesía oscura",
      scope_categories: ["Travesía", "Insuficientemente iluminada", "Luz de estacionamiento"],
      action_predicate: "Señalización perimetral completa o unilateral del lado exterior expuesto al tráfico",
      conditions_exceptions: "En vías urbanas que no sean travesías no es obligatorio si el alumbrado público permite distinguirlo a distancia",
      legal_consequences: "Estacionar a oscuras en una travesía sin encender posición genera peligro y sanción"
    },
    key_vocabulary: [
      { term: "travesía", pos: "sustantivo femenino", translation_ru: "травесия (участок загородной трассы внутри поселка)", note: "Дорога с особым правовым режимом стоянки" },
      { term: "luz de estacionamiento", pos: "sustantivo + locución", translation_ru: "стояночные огни", note: "Огни одного борта для экономии аккумулятора" },
      { term: "estacionado en línea", pos: "sustantivo + locución", translation_ru: "припаркованный параллельно бордюру (в линию)", note: "Позволяет включать габариты только с внешнего борта" }
    ]
  },
  {
    id: "T08_S06",
    section_num: 2,
    section_title_es: "2. Exención de luces en estacionamiento urbano suficientemente iluminado",
    section_title_ru: "2. Освобождение от огней при стоянке на хорошо освещенных улицах",
    source_text_es: "En vías urbanas que no sean travesías, no será obligatorio que los vehículos estacionados tengan encendidas las luces de posición ni de estacionamiento cuando la iluminación permita a los demás usuarios distinguirlos a una distancia suficiente.",
    translation_ru: "На городских улицах, не являющихся сквозными транзитными дорогами (травесиями), оставлять включенными габаритные или стояночные огни на припаркованных автомобилях не требуется, если уличное освещение позволяет другим участникам движения отчетливо видеть их с достаточного расстояния.",
    linguistic_breakdown: {
      syntax_pattern: "Exención normativa condicional por suficiencia de visibilidad ambiental ('no será obligatorio que los vehículos estacionados tengan encendidas... cuando la iluminación permita distinguirlos').",
      deontic_modality: "EXENCIÓN CONDICIONAL DE OBLIGACIÓN FORMAL",
      modality_marker: "no será obligatorio",
      subject_target: "Vehículos estacionados en casco urbano ordinario",
      scope_categories: ["Vías urbanas", "Alumbrado público", "Exención de luces"],
      action_predicate: "Apagado total de los circuitos lumínicos para conservación de batería",
      conditions_exceptions: "Si la calle urbana estuviera totalmente a oscuras por avería del alumbrado público, sí sería preceptiva la señalización lumínica",
      legal_consequences: "La batería no se desgasta inútilmente en calles urbanas bien iluminadas"
    },
    key_vocabulary: [
      { term: "no será obligatorio", pos: "locución verbal negativa", translation_ru: "не будет обязательным", note: "Официальное юридическое освобождение от обязанности" },
      { term: "distinguir a distancia suficiente", pos: "locución verbal", translation_ru: "различать на достаточном расстоянии", note: "Критерий достаточного городского освещения" },
      { term: "vías urbanas ordinarias", pos: "sustantivo + adjetivo", translation_ru: "обычные городские улицы (не травесии)", note: "Улицы внутри города" }
    ]
  },
  {
    id: "T08_S07",
    section_num: 3,
    section_title_es: "3. Luz de corto alcance o de cruce: Finalidad y uso nocturno en poblado",
    section_title_ru: "3. Ближний свет фар: Назначение и ночное использование в городе",
    source_text_es: "La luz de corto alcance o de cruce tiene la finalidad de alumbrar la vía de noche por delante del vehículo sin deslumbrar ni molestar a los demás conductores o usuarios. Todo vehículo de motor que circule entre el ocaso y la salida del sol por vías urbanas (poblado), tanto si están suficiente como insuficientemente iluminadas, deberá llevar encendido el alumbrado de corto alcance junto con el de posición.",
    translation_ru: "Ближний свет фар предназначен для освещения дороги впереди автомобиля в темное время суток без ослепления или создания помех другим водителям и участникам движения. Любое механическое транспортное средство, движущееся между заходом и восходом солнца по городским улицам (в населенном пункте) — как достаточно, так и недостаточно освещенным — обязано двигаться с включенным ближним светом фар совместно с габаритными огнями.",
    linguistic_breakdown: {
      syntax_pattern: "Definición telemática seguida de mandato categórico urbano independiente de la farola ('Todo vehículo que circule... por vías urbanas, tanto suficientemente como insuficientemente iluminadas, deberá llevar encendido el corto alcance').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE CORTO ALCANCE EN POBLADO",
      modality_marker: "deberá llevar encendido el corto alcance",
      subject_target: "Todos los vehículos a motor que circulan de noche en poblado",
      scope_categories: ["Luz de cruce", "Corto alcance", "Vías urbanas"],
      action_predicate: "Uso continuo del haz asimétrico antideslumbrante en entorno urbano",
      conditions_exceptions: "En poblado está TERMINANTEMENTE PROHIBIDO encender las luces de largo alcance (carretera), aunque la calle esté a oscuras",
      legal_consequences: "Poner las largas en ciudad es infracción grave por riesgo de deslumbramiento (200€)"
    },
    key_vocabulary: [
      { term: "luz de corto alcance (cruce)", pos: "sustantivo + locución", translation_ru: "ближний свет фар", note: "Освещает дорогу на 40-50 м без ослепления встречных" },
      { term: "sin deslumbrar", pos: "locución prepositiva", translation_ru: "не ослепляя", note: "Основное конструктивное свойство ближнего света" },
      { term: "vías urbanas", pos: "sustantivo + adjetivo", translation_ru: "городские улицы (в населенном пункте)", note: "Здесь разрешен ТОЛЬКО ближний свет, длинный запрещен" }
    ]
  },
  {
    id: "T08_S08",
    section_num: 3,
    section_title_es: "3. Luz de cruce en vías interurbanas suficientemente iluminadas",
    section_title_ru: "3. Ближний свет фар на достаточно освещенных загородных трассах",
    source_text_es: "Al circular entre el ocaso y la salida del sol por vías interurbanas (carreteras, autovías y autopistas) que estén suficientemente iluminadas, los conductores deberán utilizar obligatoriamente el alumbrado de corto alcance o de cruce, quedando prohibida la utilización del alumbrado de largo alcance.",
    translation_ru: "При движении между заходом и восходом солнца по загородным дорогам (шоссе, автострадам и автомагистралям), которые достаточно освещены уличными фонарями, водители обязаны использовать ближний свет фар; использование дальнего света фар в этих условиях запрещено.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato de uso de cruce con exclusión correlativa del largo alcance por suficiencia lumínica ('vías interurbanas suficientemente iluminadas... deberán utilizar obligatoriamente el corto alcance, quedando prohibida la utilización del largo alcance').",
      deontic_modality: "OBLIGACIÓN DE CRUCE Y PROHIBICIÓN DE CARRETERA",
      modality_marker: "deberán utilizar obligatoriamente, quedando prohibida la utilización del largo alcance",
      subject_target: "Conductores en carreteras interurbanas iluminadas",
      scope_categories: ["Carreteras interurbanas", "Suficientemente iluminada", "Corto alcance"],
      action_predicate: "Uso del haz de cruce y desactivación del haz de carretera",
      conditions_exceptions: "Si las farolas se apagan y la vía pasa a estar insuficientemente iluminada, se pasará a las largas (si se va a más de 40 km/h sin deslumbrar)",
      legal_consequences: "Llevar la luz de carretera en una autovía iluminada deslumbra y es sancionable"
    },
    key_vocabulary: [
      { term: "vía interurbana suficientemente iluminada", pos: "sustantivo + locución", translation_ru: "достаточно освещенная загородная дорога", note: "Трасса с работающим искусственным освещением" },
      { term: "prohibida la luz de carretera", pos: "locución pasiva", translation_ru: "дальний свет запрещен", note: "Запрет действует при наличии достаточного света" },
      { term: "alumbrado de cruce", pos: "sustantivo + locución", translation_ru: "ближний свет фар", note: "Единственный разрешенный режим на освещенных дорогах" }
    ]
  },
  {
    id: "T08_S09",
    section_num: 3,
    section_title_es: "3. Luz de cruce en túneles a cualquier hora del día",
    section_title_ru: "3. Ближний свет в тоннелях в любое время суток",
    source_text_es: "A cualquier hora del día o de la noche, todo conductor que circule por un túnel, paso inferior o tramo de vía afectado por la señal túnel (S-5) que esté suficientemente iluminado, deberá llevar encendido obligatoriamente el alumbrado de corto alcance o de cruce, además de las luces de posición.",
    translation_ru: "В любое время дня и ночи любой водитель, въезжающий в тоннель, подземный переход или на участок дороги под знаком «Тоннель» (S-5), имеющий достаточное искусственное освещение, обязан включить ближний свет фар совместно с габаритными огнями.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato locativo diurno/nocturno universal ('A cualquier hora del día o de la noche... por un túnel... suficientemente iluminado, deberá llevar encendido el corto alcance').",
      deontic_modality: "OBLIGACIÓN TAXATIVA INDEPENDIENTE DE LA HORA Y DE LA ILUMINACIÓN INTERIOR",
      modality_marker: "a cualquier hora del día o de la noche, deberá llevar encendido obligatoriamente",
      subject_target: "Todos los conductores que acceden a un túnel",
      scope_categories: ["Túneles", "Señal S-5", "Alumbrado diurno obligatorio"],
      action_predicate: "Encendido preventivo de las luces de cruce antes de cruzar la boca del túnel",
      conditions_exceptions: "No excusa al conductor que el túnel esté brillantemente iluminado por focos; la ley exige cruce en todo caso",
      legal_consequences: "Olvidar encender las luces al entrar a un túnel de día conlleva sanción de 200€"
    },
    key_vocabulary: [
      { term: "a cualquier hora del día", pos: "locución temporal", translation_ru: "в любое время суток (даже в полдень)", note: "В тоннеле свет обязателен всегда" },
      { term: "túnel suficientemente iluminado", pos: "sustantivo + locución", translation_ru: "достаточно освещенный тоннель", note: "Требует ближнего света, дальний запрещен" },
      { term: "paso inferior", pos: "sustantivo masculino", translation_ru: "подземный путепровод / тоннельный проезд", note: "Приравнивается к тоннелям" }
    ]
  },
  {
    id: "T08_S10",
    section_num: 3,
    section_title_es: "3. Obligatoriedad de luz de cruce durante el día: Motocicletas en toda vía",
    section_title_ru: "3. Обязательный ближний свет днем: Мотоциклы на всех дорогах",
    source_text_es: "Las motocicletas deberán llevar encendida obligatoriamente durante el día la luz de corto alcance o de cruce cuando circulen por cualquier vía pública, tanto urbana como interurbana. En los ciclomotores su uso diurno es recomendable pero opcional.",
    translation_ru: "Мотоциклы обязаны двигаться в светлое время суток с постоянно включенным ближним светом фар на любых дорогах общего пользования — как в городе, так и за городом. Для мопедов дневной ближний свет рекомендуется, но является добровольным.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato categórico para motocicletas diferenciado de la recomendación potestativa para ciclomotores ('Las motocicletas deberán llevar encendida... por cualquier vía... En ciclomotores su uso es opcional').",
      deontic_modality: "OBLIGACIÓN TAXATIVA PARA MOTOS Y RECOMENDACIÓN PARA CICLOMOTORES",
      modality_marker: "deberán llevar encendida obligatoriamente, es recomendable pero opcional",
      subject_target: "Conductores de motocicletas y ciclomotores",
      scope_categories: ["Motocicletas", "Alumbrado diurno", "Ciclomotores"],
      action_predicate: "Activación permanente del foco delantero de cruce para maximizar la percepción visual",
      conditions_exceptions: "Aplica de día con sol radiante en cualquier calle o autopista",
      legal_consequences: "Circular en motocicleta de día sin luz de cruce supone infracción grave (200€)"
    },
    key_vocabulary: [
      { term: "motocicletas", pos: "sustantivo femenino plural", translation_ru: "мотоциклы", note: "Обязаны всегда ехать с ближним светом днем" },
      { term: "durante el día", pos: "locución temporal", translation_ru: "в светлое время суток (днем)", note: "Дневной режим видимости" },
      { term: "ciclomotores", pos: "sustantivo masculino plural", translation_ru: "мопеды", note: "Днем свет фар для них доброволен" }
    ]
  },
  {
    id: "T08_S11",
    section_num: 3,
    section_title_es: "3. Luz de cruce diurna en carriles especiales: Carril reversible",
    section_title_ru: "3. Дневной ближний свет на спецполосах: Реверсивная полоса",
    source_text_es: "Todos los vehículos que circulen por un carril reversible deberán llevar encendida durante el día y de noche, como mínimo, la luz de corto alcance o de cruce y las de posición.",
    translation_ru: "Все транспортные средства, движущиеся по реверсивной полосе, обязаны как днем, так и ночью иметь включенным как минимум ближний свет фар и габаритные огни.",
    linguistic_breakdown: {
      syntax_pattern: "Obligación instrumental de seguridad en carril con sentido variable ('Todos los vehículos que circulen por un carril reversible deberán llevar encendida... como mínimo la luz de corto alcance').",
      deontic_modality: "OBLIGACIÓN TAXATIVA EN CARRIL REVERSIBLE",
      modality_marker: "deberán llevar encendida... como mínimo",
      subject_target: "Cualquier vehículo que transite por carril reversible",
      scope_categories: ["Carril reversible", "Alumbrado diurno", "Corto alcance"],
      action_predicate: "Balizamiento activo obligatorio del frontal del vehículo ante posibles invasiones de carril",
      conditions_exceptions: "No se exige encender luces en los carriles normales contiguos al reversible, solo en el reversible",
      legal_consequences: "Circular por carril reversible sin encender las luces de cruce acarrea sanción de 200€"
    },
    key_vocabulary: [
      { term: "carril reversible", pos: "sustantivo + adjetivo", translation_ru: "реверсивная полоса", note: "Полоса с двойной прерывистой разметкой и светофорами" },
      { term: "como mínimo la luz de cruce", pos: "locución adverbial", translation_ru: "как минимум ближний свет", note: "Базовый уровень безопасности" },
      { term: "de día y de noche", pos: "locución temporal", translation_ru: "и днем, и ночью", note: "Освещенность на улице не имеет значения" }
    ]
  },
  {
    id: "T08_S12",
    section_num: 3,
    section_title_es: "3. Luz de cruce en carril en sentido contrario al habitual y su carril contiguo",
    section_title_ru: "3. Ближний свет на встречной полосе и соседней с ней полосе",
    source_text_es: "Todos los vehículos que circulen por un carril habilitado para ser utilizado en sentido contrario al habitual, así como los que circulen por el carril o carriles contiguos al mismo, deberán llevar encendida, al menos, la luz de corto alcance o de cruce, tanto de día como de noche.",
    translation_ru: "Все транспортные средства, движущиеся по полосе, выделенной для движения во встречном направлении, а также автомобили, движущиеся по смежной (соседней) с ней полосе, обязаны как днем, так и ночью иметь включенным как минимум ближний свет фар.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato extensivo bifronte para el carril segregado y para los usuarios del carril adyacente ('así como los que circulen por el carril contiguo... deberán llevar encendida al menos la luz de corto alcance').",
      deontic_modality: "OBLIGACIÓN TAXATIVA BIDIRECCIONAL SIMULTÁNEA",
      modality_marker: "deberán llevar encendida, tanto de día como de noche",
      subject_target: "Conductores en el carril contraflujo y en el carril lateral contiguo",
      scope_categories: ["Sentido contrario al habitual", "Carril contiguo", "Cruce obligatorio"],
      action_predicate: "Iluminación recíproca obligatoria para advertir visualmente la proximidad de flujos opuestos separados por conos",
      conditions_exceptions: "Aplica tanto si el carril se habilitó por obras como si se habilitó por motivos de fluidez",
      legal_consequences: "Circular por el carril contiguo a los conos sin luces de cruce de día es infracción grave"
    },
    key_vocabulary: [
      { term: "sentido contrario al habitual", pos: "sustantivo + locución", translation_ru: "полоса встречного направления (contraflujo)", note: "Огорожена конусами" },
      { term: "carril contiguo", pos: "sustantivo + adjetivo", translation_ru: "соседняя (смежная) полоса", note: "Ее водители ТАКЖЕ обязаны включить ближний свет!" },
      { term: "separado por conos", pos: "participio + locución", translation_ru: "разделенный конусами", note: "Отсутствие жесткого барьера требует фар" }
    ]
  },
  {
    id: "T08_S13",
    section_num: 3,
    section_title_es: "3. Luz de cruce en carril adicional circunstancial y carriles contiguos",
    section_title_ru: "3. Ближний свет на временной дополнительной полосе и соседних рядах",
    source_text_es: "En los tramos en que se haya habilitado un carril adicional circunstancial de circulación, los vehículos que circulen por dicho carril y los que lo hagan por los dos carriles contiguos deberán llevar encendida, al menos, la luz de corto alcance o de cruce, tanto de día como de noche.",
    translation_ru: "На участках дорог, где организована временная дополнительная полоса движения за счет обочин, автомобили, движущиеся по этой дополнительной полосе, а также автомобили, движущиеся по обеим соседним полосам, обязаны иметь включенным как минимум ближний свет фар как днем, так и ночью.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato extensivo tripartito que abarca la totalidad de los tres carriles habilitados ('los vehículos que circulen por dicho carril y los que lo hagan por los dos carriles contiguos deberán llevar encendida').",
      deontic_modality: "OBLIGACIÓN TOTAL DE FLOTA EN ZONA DE CARRIL ADICIONAL",
      modality_marker: "deberán llevar encendida al menos la luz de corto alcance",
      subject_target: "Todos los conductores que transitan por la plataforma ensanchada",
      scope_categories: ["Carril adicional circunstancial", "Tres carriles con luces", "Alumbrado diurno"],
      action_predicate: "Obligación de que el 100% de los vehículos del tramo lleven los faros de cruce encendidos",
      conditions_exceptions: "Los tres carriles resultantes quedan sujetos a la misma regla de velocidad (60-80 km/h) y alumbrado",
      legal_consequences: "No encender el alumbrado en un carril adicional supone multa de 200€"
    },
    key_vocabulary: [
      { term: "carril adicional circunstancial", pos: "sustantivo + locución", translation_ru: "временная дополнительная полоса", note: "Создается с использованием обочин" },
      { term: "los dos carriles contiguos", pos: "sustantivo + adjetivo", translation_ru: "две соседние полосы", note: "Все 3 полосы дороги обязаны ехать с фарами" },
      { term: "tanto de día como de noche", pos: "locución temporal", translation_ru: "как днем, так и ночью", note: "Независимо от яркого солнца" }
    ]
  },
  {
    id: "T08_S14",
    section_num: 4,
    section_title_es: "4. Luz de largo alcance o carretera: Cuatro condiciones obligatorias de uso",
    section_title_ru: "4. Дальний свет фар: Четыре обязательных условия использования",
    source_text_es: "Todo vehículo equipado con luz de largo alcance o de carretera que circule a más de 40 kilómetros por hora, entre el ocaso y la salida del sol, fuera de poblado (vía interurbana) y por una vía insuficientemente iluminada, llevará encendida obligatoriamente la luz de largo alcance, excepto cuando deba utilizar la de corto alcance para evitar deslumbramientos.",
    translation_ru: "Любое транспортное средство, оборудованное фарами дальнего света, движущееся со скоростью более 40 км/ч между заходом и восходом солнца вне населенного пункта (на загородной дороге) по недостаточно освещенной трассе, обязано двигаться с включенным дальним светом фар, кроме случаев, когда необходимо переключиться на ближний свет для предотвращения ослепления.",
    linguistic_breakdown: {
      syntax_pattern: "Precepto cuádruple acumulativo condicionante ('más de 40 km/h + entre el ocaso y la salida + fuera de poblado + vía insuficientemente iluminada -> llevará encendida obligatoriamente').",
      deontic_modality: "OBLIGACIÓN CONDICIONAL ACUMULATIVA DE CUATRO FACTORES",
      modality_marker: "llevará encendida obligatoriamente la luz de largo alcance",
      subject_target: "Vehículos con faros de carretera a más de 40 km/h",
      scope_categories: ["Luz de carretera", "Largo alcance", "Cuatro condiciones obligatorias"],
      action_predicate: "Activación del haz de máxima profundidad para visualización lejana de obstáculos",
      conditions_exceptions: "Si se circula a 40 km/h o menos, el uso de la luz de carretera es OPCIONAL (se puede ir con cruce)",
      legal_consequences: "Circular con solo luz de cruce a más de 40 km/h en noche oscura sin motivo de deslumbramiento es antirreglamentario"
    },
    key_vocabulary: [
      { term: "luz de largo alcance (carretera)", pos: "sustantivo + locución", translation_ru: "дальний свет фар", note: "Мощный прямой луч для ночной загородной езды" },
      { term: "a más de 40 km/h", pos: "locución cuantitativa", translation_ru: "со скоростью более 40 км/ч", note: "Граница обязательности дальнего света" },
      { term: "fuera de poblado", pos: "locución locativa", translation_ru: "вне населенного пункта (за городом)", note: "Дальний свет разрешен ТОЛЬКО за городом" }
    ]
  },
  {
    id: "T08_S15",
    section_num: 4,
    section_title_es: "4. Definición legal de vía insuficientemente iluminada",
    section_title_ru: "4. Юридическое определение недостаточно освещенной дороги",
    source_text_es: "Se entiende por vía insuficientemente iluminada aquella en la que, con vista normal, en algún punto de su calzada, no pueda leerse la placa de matrícula a 10 metros de distancia o no se distinga un vehículo pintado de oscuro a una distancia de 50 metros.",
    translation_ru: "Недостаточно освещенной дорогой признается такая дорога, на которой при нормальном зрении в любой точке проезжей части невозможно прочесть номерной знак с расстояния 10 метров либо невозможно различить темный автомобиль с расстояния 50 метров.",
    linguistic_breakdown: {
      syntax_pattern: "Definición cuantitativa biométrica disyuntiva ('aquella en la que... no pueda leerse la matrícula a 10 metros o no se distinga un vehículo oscuro a 50 metros').",
      deontic_modality: "DEFINICIÓN TÉCNICA METROLÓGICA OFICIAL",
      modality_marker: "se entiende por vía insuficientemente iluminada",
      subject_target: "Todos los usuarios y autoridades de tráfico",
      scope_categories: ["Vía insuficientemente iluminada", "Regla 10m y 50m", "Criterios DGT"],
      action_predicate: "Evaluación objetiva de la luminosidad ambiental para activar las obligaciones de alumbrado",
      conditions_exceptions: "Basta que falle una de las dos comprobaciones métricas para calificar la vía como insuficientemente iluminada",
      legal_consequences: "Determina si el conductor está obligado a poner las luces largas o si debe mantener las cortas"
    },
    key_vocabulary: [
      { term: "matrícula a 10 metros", pos: "locución métrica", translation_ru: "номерной знак с 10 метров", note: "Первый нормативный критерий темной дороги" },
      { term: "vehículo oscuro a 50 metros", pos: "locución métrica", translation_ru: "темный автомобиль с 50 метров", note: "Второй нормативный критерий темной дороги" },
      { term: "vista normal", pos: "sustantivo + adjetivo", translation_ru: "нормальное зрение (1,0)", note: "Эталон восприятия без нарушений" }
    ]
  },
  {
    id: "T08_S16",
    section_num: 4,
    section_title_es: "4. Prohibición absoluta de luz de carretera: En poblado y vehículo parado",
    section_title_ru: "4. Абсолютный запрет дальнего света: В городе и на неподвижном ТС",
    source_text_es: "Está terminantemente prohibida la utilización de la luz de largo alcance o de carretera cuando el vehículo se encuentre parado o estacionado, así como cuando circule por vías urbanas (dentro de poblado), independientemente del nivel de iluminación de la calle.",
    translation_ru: "Категорически запрещается использовать дальний свет фар, когда автомобиль стоит или припаркован, а также при движении по городским улицам (в населенном пункте), независимо от уровня освещенности улицы.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción absoluta territorial y funcional ('Está terminantemente prohibida la utilización... parado o estacionado... así como por vías urbanas... independientemente del nivel de iluminación').",
      deontic_modality: "PROHIBICIÓN TAXATIVA TERRITORIAL Y OPERATIVA",
      modality_marker: "está terminantemente prohibida la utilización",
      subject_target: "Todos los conductores",
      scope_categories: ["Prohibición de largo alcance", "Poblado", "Vehículo parado"],
      action_predicate: "Inhibición total del haz de carretera en áreas urbanas y en detenciones voluntarias",
      conditions_exceptions: "Ni siquiera si una calle del pueblo está totalmente a oscuras por apagón se permite poner las largas",
      legal_consequences: "Encender las largas en poblado se sanciona con multa de 200€ por deslumbrar a otros usuarios"
    },
    key_vocabulary: [
      { term: "prohibida en poblado", pos: "locución prohibitiva", translation_ru: "запрещено в населенном пункте", note: "В городе дальний свет запрещен ВСЕГДА" },
      { term: "vehículo parado o estacionado", pos: "sustantivo coordinado", translation_ru: "стоящее или припаркованное ТС", note: "Нельзя слепить на обочине фарами дальнего света" },
      { term: "independientemente de la iluminación", pos: "locución concesiva", translation_ru: "независимо от освещения", note: "Даже если фонари в городе не горят" }
    ]
  },
  {
    id: "T08_S17",
    section_num: 4,
    section_title_es: "4. Sustitución obligatoria de carretera por cruce: Tráfico en sentido contrario",
    section_title_ru: "4. Обязательное переключение дальнего света на ближний: Встречный разъезд",
    source_text_es: "El alumbrado de largo alcance deberá ser sustituido obligatoriamente por el de corto alcance tan pronto como se aprecie la posibilidad de producir deslumbramiento a otros usuarios, y muy especialmente a los conductores de vehículos que circulen en sentido contrario, no restableciéndose hasta cruzarse con ellos.",
    translation_ru: "Дальний свет фар должен быть обязательно переключен на ближний, как только возникнет малейшая возможность ослепления других участников движения, и в первую очередь водителей встречных транспортных средств; дальний свет не включается обратно до момента разъезда с ними.",
    linguistic_breakdown: {
      syntax_pattern: "Obligación reactiva anticipada con límite temporal de restablecimiento ('deberá ser sustituido obligatoriamente... tan pronto como se aprecie la posibilidad... no restableciéndose hasta cruzarse').",
      deontic_modality: "OBLIGACIÓN PREVENTIVA DE ANTIDESLUMBRAMIENTO INMEDIATO",
      modality_marker: "deberá ser sustituido obligatoriamente tan pronto como",
      subject_target: "Conductor que circula con luz de carretera",
      scope_categories: ["Deslumbramiento", "Sentido contrario", "Cambio a cruce"],
      action_predicate: "Conmutación anticipada de faros hacia haz de cruce sin esperar a que el contrario haga ráfagas",
      conditions_exceptions: "El cambio debe hacerse con suficiente antelación; deslumbrar unos segundos ya es infracción",
      legal_consequences: "Provocar deslumbramiento en carretera se considera conducción negligente sancionable"
    },
    key_vocabulary: [
      { term: "posibilidad de producir deslumbramiento", pos: "sustantivo + locución", translation_ru: "вероятность ослепления", note: "Порог для немедленного переключения на ближний" },
      { term: "sustituido obligatoriamente", pos: "adverbio + participio", translation_ru: "обязательно заменяется", note: "Никакого промедления" },
      { term: "no restablecerse hasta cruzarse", pos: "locución temporal", translation_ru: "не включать обратно до момента разъезда", note: "Включать дальний только поравнявшись бортами" }
    ]
  },
  {
    id: "T08_S18",
    section_num: 4,
    section_title_es: "4. Deslumbramiento por retrovisor a vehículos en el mismo sentido",
    section_title_ru: "4. Ослепление через зеркала попутных транспортных средств",
    source_text_es: "La obligación de sustituir el alumbrado de largo alcance por el de corto alcance se guardará también respecto a los vehículos que circulen delante en el mismo sentido, cuyos conductores puedan ser deslumbrados a través del espejo retrovisor exterior o interior.",
    translation_ru: "Обязанность переключения дальнего света фар на ближний распространяется также на впереди идущие в попутном направлении транспортные средства, водители которых могут быть ослеплены через наружные или внутреннее зеркала заднего вида.",
    linguistic_breakdown: {
      syntax_pattern: "Extensión analógica protectora hacia el tráfico que precede ('La misma obligación se guardará respecto a los vehículos que circulen delante... cuyos conductores puedan ser deslumbrados por el retrovisor').",
      deontic_modality: "OBLIGACIÓN DE PROTECCIÓN RETRÓGRADA AL PRECEDENTE",
      modality_marker: "se guardará también respecto a los vehículos que circulen delante",
      subject_target: "Conductor que se aproxima por detrás a otro vehículo de noche",
      scope_categories: ["Mismo sentido", "Espejo retrovisor", "Deslumbramiento por alcance"],
      action_predicate: "Cambio a luz de cruce en cuanto el haz alcance la parte posterior del vehículo de delante",
      conditions_exceptions: "No se puede ir con largas pegado al maletero de otro coche bajo ningún pretexto",
      legal_consequences: "Deslumbrar por detrás mediante las largas en autopista se tipifica como infracción grave (200€)"
    },
    key_vocabulary: [
      { term: "deslumbrado por el retrovisor", pos: "participio + locución", translation_ru: "ослепленный через зеркало заднего вида", note: "Опасный эффект ослепления сзади" },
      { term: "vehículos que circulen delante", pos: "sustantivo + locución", translation_ru: "впереди идущие автомобили", note: "Требуют выключения дальнего света сзади" },
      { term: "mismo sentido de circulación", pos: "sustantivo + locución", translation_ru: "попутное направление движения", note: "Защищается от ослепления так же, как и встречное" }
    ]
  },
  {
    id: "T08_S19",
    section_num: 4,
    section_title_es: "4. Conducta ante deslumbramiento sufrido: Reducir velocidad sin volantazo",
    section_title_ru: "4. Действия при ослеплении: Снижение скорости без съезда на обочину",
    source_text_es: "En caso de sufrir deslumbramiento, el conductor reducirá la velocidad lo necesario, llegando a la detención total dentro de su carril si fuera preciso, para evitar colisiones. No deberá variar bruscamente su posición ni desviarse hacia el arcén, dado el grave riesgo de salida de vía o de atropello de usuarios que transiten por él.",
    translation_ru: "В случае ослепления водитель обязан снизить скорость настолько, насколько это необходимо, вплоть до полной остановки в пределах своей полосы движения, чтобы избежать столкновений. Запрещается резко менять траекторию или съезжать на обочину из-за высокого риска опрокидывания или наезда на пешеходов на обочине.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato de contención cinemática con interdicción de maniobra evasiva ciega ('reducirá la velocidad... llegando a la detención total dentro de su carril... No deberá variar bruscamente su posición ni desviarse hacia el arcén').",
      deontic_modality: "OBLIGACIÓN DE CONTENCIÓN EN EL CARRIL Y PROHIBICIÓN DE SALIDA A CIEGAS",
      modality_marker: "reducirá la velocidad, no deberá variar su posición ni desviarse al arcén",
      subject_target: "Conductor cegado por faros de otro vehículo",
      scope_categories: ["Deslumbramiento sufrido", "Detención en el carril", "No invadir arcén"],
      action_predicate: "Frenada controlada en línea recta dentro del propio carril hasta recuperar la visión",
      conditions_exceptions: "Jamás dar volantazo hacia la derecha al arcén estando cegado por la luz",
      legal_consequences: "La maniobra segura estandarizada por DGT es detenerse en el carril sin alterar trayectoria"
    },
    key_vocabulary: [
      { term: "sufrir deslumbramiento", pos: "locución verbal", translation_ru: "быть ослепленным светом фар", note: "Временная потеря зрения водителя" },
      { term: "detención total dentro de su carril", pos: "sustantivo + locución", translation_ru: "полная остановка в пределах своей полосы", note: "Единственное правильное действие при слепоте" },
      { term: "no desviarse al arcén", pos: "locución prohibitiva", translation_ru: "не съезжать вслепую на обочину", note: "Ловушка: на обочине могут быть люди или кювет" }
    ]
  },
  {
    id: "T08_S20",
    section_num: 4,
    section_title_es: "4. Empleo de destellos y ráfagas luminosas: Dos finalidades reglamentarias",
    section_title_ru: "4. Мигание фарами (ráfagas): Два законных случая применения",
    source_text_es: "Se permite el empleo alternativo, en forma de destellos o ráfagas, de la luz de largo alcance y de la luz de corto alcance únicamente para advertir el propósito de adelantar fuera de poblado o para evitar un posible accidente en cualquier vía. Queda prohibido su uso con finalidades distintas a las previstas.",
    translation_ru: "Разрешается кратковременное переключение (мигание) ближнего и дальнего света фар (ráfagas) исключительно для предупреждения о намерении совершить обгон за городом либо для предотвращения возможного ДТП на любой дороге. Использование мигания фарами в иных целях категорически запрещено.",
    linguistic_breakdown: {
      syntax_pattern: "Permisión restringida binaria con veto de uso consuetudinario ('Se permite el empleo alternativo... únicamente para advertir el adelantamiento fuera de poblado o evitar un accidente... Queda prohibido su uso con finalidades distintas').",
      deontic_modality: "PERMISIÓN RESTRINGIDA A DOS SUPUESTOS EXCLUSIVOS",
      modality_marker: "se permite únicamente para, queda prohibido con finalidades distintas",
      subject_target: "Todos los conductores",
      scope_categories: ["Ráfagas de luz", "Aviso de adelantamiento", "Advertencia de peligro"],
      action_predicate: "Destello breve diurno o nocturno que no cause deslumbramiento continuo",
      conditions_exceptions: "Está prohibido avisar con ráfagas de la presencia de controles policiales o radares",
      legal_consequences: "Avisar de controles policiales con ráfagas constituye infracción grave con sanción económica"
    },
    key_vocabulary: [
      { term: "ráfagas de luz / destellos", pos: "sustantivo coordinado", translation_ru: "мигание дальним светом (моргание фарами)", note: "Только для обгона на трассе или предупреждения об аварии" },
      { term: "advertir el propósito de adelantar", pos: "locución verbal", translation_ru: "предупредить о намерении обогнать", note: "Законная альтернатива клаксону на трассе" },
      { term: "evitar un posible accidente", pos: "locución verbal", translation_ru: "предотвратить возможную аварию", note: "Сигнал крайней опасности" }
    ]
  },
  {
    id: "T08_S21",
    section_num: 5,
    section_title_es: "5. Luz antiniebla delantera: Carácter opcional y meteorología adversa",
    section_title_ru: "5. Передние противотуманные фары: Добровольность и непогода",
    source_text_es: "La instalación de la luz antiniebla delantera en los vehículos y su uso son de carácter puramente opcional. Podrá utilizarse cuando existan condiciones meteorológicas o ambientales que disminuyan sensiblemente la visibilidad, como niebla, lluvia intensa, nevada o nubes de humo o polvo.",
    translation_ru: "Установка передних противотуманных фар на транспортные средства и их использование носят сугубо добровольный (факультативный) характер. Они могут использоваться при погодных или атмосферных условиях, существенно снижающих видимость: туман, сильный дождь, снегопад или облака пыли/дыма.",
    linguistic_breakdown: {
      syntax_pattern: "Declaración de carácter facultativo condicionada a umbral de disminución de visibilidad ('La instalación y uso son de carácter opcional. Podrá utilizarse cuando existan condiciones que disminuyan sensiblemente la visibilidad').",
      deontic_modality: "HABILITACIÓN FACULTATIVA CONDICIONADA",
      modality_marker: "es de carácter opcional, podrá utilizarse cuando",
      subject_target: "Conductores de vehículos dotados de faros antiniebla delanteros",
      scope_categories: ["Antiniebla delantera", "Carácter opcional", "Lluvia intensa"],
      action_predicate: "Encendido a criterio del conductor ante condiciones ambientales desfavorables",
      conditions_exceptions: "No es obligatorio instalarlas en el coche ni encenderlas aunque haya niebla (a diferencia de la trasera)",
      legal_consequences: "No llevar antiniebla delantera en un coche nunca es motivo de multa ni falta en la ITV"
    },
    key_vocabulary: [
      { term: "luz antiniebla delantera", pos: "sustantivo + locución", translation_ru: "передние противотуманные фары (ПТФ)", note: "Широкий низкий пучок белого или желтого цвета" },
      { term: "carácter opcional", pos: "sustantivo + adjetivo", translation_ru: "добровольный / факультативный характер", note: "Не обязательны по закону" },
      { term: "lluvia intensa", pos: "sustantivo + adjetivo", translation_ru: "сильный дождь", note: "Разрешает включение передних ПТФ" }
    ]
  },
  {
    id: "T08_S22",
    section_num: 5,
    section_title_es: "5. Antiniebla delantera en tramos de curvas peligrosas con calzada estrecha",
    section_title_ru: "5. Передние ПТФ на узких извилистых дорогах (шириной до 6,5 м)",
    source_text_es: "También se permite la utilización de la luz antiniebla delantera, aun sin haber niebla ni lluvia, en tramos de vías estrechas con muchas curvas, entendiéndose por tales aquellas calzadas de 6,50 metros de anchura o inferior que estén señalizadas con señales de sucesión de curvas peligrosas próximas entre sí (señal P-13a o P-13b).",
    translation_ru: "Также разрешается использовать передние противотуманные фары даже при ясной погоде (без тумана и дождя) на узких дорогах с множеством поворотов — то есть на дорогах с шириной проезжей части 6,50 метра или менее, обозначенных знаками опасных поворотов (P-13a или P-13b).",
    linguistic_breakdown: {
      syntax_pattern: "Habilitación excepcional geométrica sin requerimiento meteorológico ('También se permite su uso... en tramos de vías estrechas con muchas curvas, de 6,50 metros o inferior señalizadas con curvas próximas').",
      deontic_modality: "PERMISIÓN EXCEPCIONAL POR INFRAESTRUCTURA ESTRECHA Y TORTUOSA",
      modality_marker: "también se permite la utilización, entendiéndose por tales",
      subject_target: "Conductores de noche en carreteras de montaña estrechas",
      scope_categories: ["Vías estrechas 6,50 m", "Sucesión de curvas", "Antiniebla delantera sin niebla"],
      action_predicate: "Uso del haz ancho de las antiniebla para iluminar cunetas y bordes en curvas cerradas",
      conditions_exceptions: "Si la calzada mide más de 6,5 metros de anchura, no está permitido usarlas sin niebla ni lluvia",
      legal_consequences: "Usar las antiniebla delanteras en recta o autopista con tiempo despejado constituye infracción leve"
    },
    key_vocabulary: [
      { term: "calzada de 6,50 metros o inferior", pos: "sustantivo + locución", translation_ru: "проезжая часть шириной 6,50 м или менее", note: "Точный нормативный порог узкой дороги DGT" },
      { term: "sucesión de curvas peligrosas", pos: "sustantivo + locución", translation_ru: "серия опасных поворотов", note: "Знаки P-13a / P-13b" },
      { term: "vías estrechas con curvas", pos: "sustantivo + locución", translation_ru: "узкие извилистые дороги", note: "Позволяет включать ПТФ для бокового освещения" }
    ]
  },
  {
    id: "T08_S23",
    section_num: 5,
    section_title_es: "5. Combinación reglamentaria de la luz antiniebla delantera",
    section_title_ru: "5. Правильное сочетание передних противотуманных фар",
    source_text_es: "La luz antiniebla delantera podrá utilizarse aislada o simultáneamente con la luz de corto alcance o incluso con la de largo alcance, pero en todo caso deberá utilizarse siempre de forma conjunta con el alumbrado de posición.",
    translation_ru: "Передние противотуманные фары могут использоваться отдельно либо одновременно с ближним светом фар или даже с дальним светом, но в любом случае они обязаны всегда включаться совместно с габаритными огнями.",
    linguistic_breakdown: {
      syntax_pattern: "Permisión combinatoria abierta subordinada a la regla fija de posición ('podrá utilizarse aislada o simultáneamente con corto o largo alcance, pero en todo caso siempre con posición').",
      deontic_modality: "FLEXIBILIDAD COMBINATORIA CON VÍNCULO OBLIGATORIO DE POSICIÓN",
      modality_marker: "podrá utilizarse aislada o simultáneamente, en todo caso deberá utilizarse siempre con posición",
      subject_target: "Conductor que activa los faros antiniebla delanteros",
      scope_categories: ["Combinación lumínica", "Antiniebla delantera", "Posición obligatoria"],
      action_predicate: "Acoplamiento del circuito antiniebla con posición + cruce o carretera a conveniencia",
      conditions_exceptions: "En niebla muy densa a menudo es mejor usar solo antiniebla delantera + posición sin cruce para evitar la pared blanca de luz",
      legal_consequences: "Es legal circular de noche con niebla llevando únicamente antiniebla delanteras + posición"
    },
    key_vocabulary: [
      { term: "aislada o simultáneamente", pos: "locución adverbial", translation_ru: "отдельно или одновременно", note: "Передние ПТФ можно использовать без ближнего света" },
      { term: "siempre con luces de posición", pos: "locución obligatoria", translation_ru: "всегда вместе с габаритными огнями", note: "Позиция активна при любом свете" },
      { term: "efecto pared blanca", pos: "sustantivo + locución", translation_ru: "эффект белой стены (ослепление своим светом)", note: "Возникает при включении дальнего света в тумане" }
    ]
  },
  {
    id: "T08_S24",
    section_num: 6,
    section_title_es: "6. Luz antiniebla trasera: Obligatoriedad de instalación y uso restrictivo",
    section_title_ru: "6. Задний противотуманный фонарь: Обязательность установки и строгие ограничения",
    source_text_es: "La instalación de la luz antiniebla trasera en los vehículos automóviles es obligatoria, y su uso está rigurosamente restringido. Solamente deberá llevarse encendida cuando las condiciones meteorológicas o ambientales sean especialmente desfavorables.",
    translation_ru: "Установка заднего противотуманного фонаря на автомобилях является обязательной, а его использование строго ограничено регламентом. Он должен быть включен исключительно тогда, когда погодные или атмосферные условия становятся особенно неблагоприятными.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato de dotación técnica universal coordinado con cláusula restrictiva de uso excepcional ('La instalación es obligatoria... Solamente deberá llevarse encendida cuando las condiciones sean especialmente desfavorables').",
      deontic_modality: "OBLIGACIÓN DE INSTALACIÓN Y RESTRICCIÓN TAXATIVA DE USO",
      modality_marker: "es obligatoria, solamente deberá llevarse encendida cuando sean especialmente desfavorables",
      subject_target: "Todos los turismos, camiones y autobuses",
      scope_categories: ["Antiniebla trasera", "Obligatoriedad", "Uso restrictivo"],
      action_predicate: "Reserva de la potente luz roja trasera únicamente para situaciones extremas de nula visibilidad",
      conditions_exceptions: "Llevar encendida la luz antiniebla trasera en condiciones normales o de lluvia débil deslumbra de forma cegadora a los conductores que van detrás",
      legal_consequences: "El uso indebido de la luz antiniebla trasera se sanciona con multa de 200€ por deslumbramiento"
    },
    key_vocabulary: [
      { term: "luz antiniebla trasera", pos: "sustantivo + locución", translation_ru: "задний противотуманный фонарь", note: "Яркий красный огонь высокой интенсивности" },
      { term: "instalación obligatoria", pos: "sustantivo + adjetivo", translation_ru: "обязательная установка", note: "В отличие от передних фар, задний фонарь обязателен" },
      { term: "especialmente desfavorables", pos: "adverbio + adjetivo", translation_ru: "особенно неблагоприятные условия", note: "Юридический критерий активации заднего фонаря" }
    ]
  },
  {
    id: "T08_S25",
    section_num: 6,
    section_title_es: "6. Supuestos meteorológicos exclusivos de la luz antiniebla trasera",
    section_title_ru: "6. Четыре исключительных погодных случая для задней противотуманки",
    source_text_es: "La luz antiniebla trasera solamente deberá llevarse encendida en los siguientes supuestos taxativos: niebla espesa, lluvia muy intensa, fuerte nevada, o nubes densas de humo o polvo.",
    translation_ru: "Задний противотуманный фонарь должен включаться исключительно в следующих строго оговоренных случаях: густой туман, ОЧЕНЬ СИЛЬНЫЙ (проливной) дождь, сильный снегопад или плотные облака дыма/пыли.",
    linguistic_breakdown: {
      syntax_pattern: "Catálogo taxativo excluyente de cuatro factores meteorológicos extremos ('solamente deberá llevarse encendida en los siguientes supuestos: niebla espesa, lluvia muy intensa, fuerte nevada o nubes densas').",
      deontic_modality: "TAXATIVIDAD CERRADA DE ACTIVACIÓN LUMÍNICA TRASERA",
      modality_marker: "solamente deberá llevarse encendida",
      subject_target: "Conductores que afrontan condiciones climáticas severas",
      scope_categories: ["Niebla espesa", "Lluvia muy intensa", "Fuerte nevada", "Nubes densas"],
      action_predicate: "Activación del piloto rojo de alta intensidad para evitar colisiones por alcance",
      conditions_exceptions: "Si la lluvia es simplemente 'intensa', la niebla no es 'espesa' o la nevada no es 'fuerte', su uso está prohibido",
      legal_consequences: "La DGT penaliza severamente el uso de este faro en situaciones de lluvia no extrema"
    },
    key_vocabulary: [
      { term: "niebla espesa", pos: "sustantivo + adjetivo", translation_ru: "густой туман", note: "Не просто дымка, а плотная пелена" },
      { term: "lluvia muy intensa", pos: "sustantivo + locución", translation_ru: "очень сильный (ливневый) дождь", note: "Слово 'MUY' является решающим на экзамене!" },
      { term: "fuerte nevada", pos: "adjetivo + sustantivo", translation_ru: "сильный снегопад / метель", note: "Снежная буря с нулевой видимостью" }
    ]
  },
  {
    id: "T08_S26",
    section_num: 6,
    section_title_es: "6. La gran trampa DGT: Prohibición de antiniebla trasera con lluvia intensa ordinaria",
    section_title_ru: "6. Главная ловушка DGT: Запрет задней противотуманки при обычном сильном дожде",
    source_text_es: "En caso de lluvia normal o incluso lluvia intensa, está prohibido utilizar la luz antiniebla trasera. Únicamente cuando la lluvia alcance el grado reglamentario de 'muy intensa' se permite y obliga su accionamiento, debiendo apagarse tan pronto como amaine.",
    translation_ru: "При обычном или даже сильном дожде включать задний противотуманный фонарь ЗАПРЕЩЕНО. Только когда дождь достигает регламентной степени «очень сильный» (lluvia muy intensa), его включение разрешается и становится обязательным, при этом его необходимо выключить, как только ливень стихнет.",
    linguistic_breakdown: {
      syntax_pattern: "Antítesis de intensidad con prohibición en grado medio y mandato en grado superlativo ('lluvia intensa: prohibido... Únicamente cuando alcance lluvia muy intensa: se permite y obliga... debiendo apagarse').",
      deontic_modality: "PROHIBICIÓN EN GRADO INTENSO Y OBLIGACIÓN EN GRADO SUPERLATIVO",
      modality_marker: "está prohibido, únicamente cuando alcance muy intensa se permite",
      subject_target: "Todos los conductores bajo precipitaciones",
      scope_categories: ["Lluvia intensa vs muy intensa", "Trampa DGT", "Deslumbramiento por agua"],
      action_predicate: "Apagado del piloto antiniebla trasero ante lluvia intensa para no reflejar luz roja en el parabrisas mojado del vehículo trasero",
      conditions_exceptions: "Con lluvia intensa SÍ se pueden poner las antiniebla delanteras, pero NO la trasera",
      legal_consequences: "Pregunta trampa número 1 de DGT: lluvia intensa = trasera NO; lluvia muy intensa = trasera SÍ"
    },
    key_vocabulary: [
      { term: "lluvia intensa (trasera prohibida)", pos: "sustantivo + adjetivo", translation_ru: "сильный дождь (задний фонарь ЗАПРЕЩЕН)", note: "Классическая ловушка экзаменационных билетов" },
      { term: "lluvia muy intensa (trasera obligatoria)", pos: "sustantivo + adjetivo superlativo", translation_ru: "очень сильный дождь (задний фонарь ОБЯЗАТЕЛЕН)", note: "Только с приставкой MUY" },
      { term: "amainar la lluvia", pos: "verbo intransitivo", translation_ru: "ослабевать (о дожде)", note: "Сигнал к немедленному выключению заднего фонаря" }
    ]
  },
  {
    id: "T08_S27",
    section_num: 6,
    section_title_es: "6. Testigo del cuadro de instrumentos de la luz antiniebla trasera",
    section_title_ru: "6. Индикатор включения задней противотуманки на приборной панели",
    source_text_es: "La activación de la luz antiniebla trasera deberá acusarse obligatoriamente en el salpicadero mediante un testigo luminoso de color amarillo auto, no intermitente.",
    translation_ru: "Включение заднего противотуманного фонаря обязательно должно подтверждаться на приборной панели контрольным световым индикатором желто-оранжевого (автожелтого) цвета постоянного горения (не мигающим).",
    linguistic_breakdown: {
      syntax_pattern: "Prescripción de señalización óptica interior normalizada ('deberá acusarse obligatoriamente en el salpicadero mediante un testigo... de color amarillo auto, no intermitente').",
      deontic_modality: "OBLIGACIÓN TÉCNICA DE INFORMACIÓN AL CONDUCTOR",
      modality_marker: "deberá acusarse obligatoriamente mediante un testigo",
      subject_target: "Cuadro de instrumentos de todo vehículo automóvil",
      scope_categories: ["Testigo de salpicadero", "Amarillo auto", "Antiniebla trasera"],
      action_predicate: "Encendido del pictograma lumínico para recordar al conductor que lleva activado el potente foco trasero",
      conditions_exceptions: "El testigo de las antiniebla delanteras suele ser verde; el de la trasera es siempre amarillo auto",
      legal_consequences: "El testigo advierte para no dejarla encendida por descuido cuando pasa la niebla"
    },
    key_vocabulary: [
      { term: "testigo amarillo auto", pos: "sustantivo + locución", translation_ru: "желтый индикатор приборной панели", note: "Сигнализирует о включенном заднем противотуманном фонаре" },
      { term: "no intermitente", pos: "locución adjetiva", translation_ru: "немигающий (постоянного свечения)", note: "Горит непрерывно, пока включен фонарь" },
      { term: "cuadro de instrumentos / salpicadero", pos: "sustantivo coordinado", translation_ru: "приборная панель / торпедо", note: "Место расположения контрольных ламп" }
    ]
  },
  {
    id: "T08_S28",
    section_num: 7,
    section_title_es: "7. Luz de gálibo: Finalidad, colores y umbrales métricos (2,10 m vs 1,80 m)",
    section_title_ru: "7. Габаритные огни контура (gálibo): Назначение, цвета и размеры (2,10 м против 1,80 м)",
    source_text_es: "La luz de gálibo está destinada a señalizar la anchura total de determinados vehículos voluminosos. Será de color blanco en la parte delantera y roja en la parte posterior. Es de instalación obligatoria en vehículos de más de 2,10 metros de anchura, y de instalación opcional en vehículos cuya anchura esté comprendida entre 1,80 y 2,10 metros.",
    translation_ru: "Контурные габаритные огни (luz de gálibo) предназначены для обозначения полной габаритной ширины крупногабаритных транспортных средств. Они имеют белый цвет спереди и красный цвет сзади. Их установка обязательна на транспортных средствах шириной более 2,10 метра и добровольна (опциональна) на транспортных средствах шириной от 1,80 до 2,10 метра.",
    linguistic_breakdown: {
      syntax_pattern: "Definición funcional y cromática con doble escalonamiento métrico preceptivo/potestativo ('Será blanca delante y roja detrás. Es de instalación obligatoria a más de 2,10 m y opcional entre 1,80 y 2,10 m').",
      deontic_modality: "OBLIGACIÓN MÉTRICA > 2,10 M Y POTESTATIVIDAD ENTRE 1,80 Y 2,10 M",
      modality_marker: "es de instalación obligatoria a más de 2,10 metros, opcional entre 1,80 y 2,10",
      subject_target: "Vehículos pesados, camiones, furgones y autobuses",
      scope_categories: ["Luz de gálibo", "Anchura > 2,10 m", "Colores blanco y rojo"],
      action_predicate: "Colocación en los puntos exteriores más elevados del vehículo para marcar la silueta vertical y horizontal",
      conditions_exceptions: "Se activan automáticamente de forma simultánea al encender las luces de posición",
      legal_consequences: "Carecer de gálibo en un camión de más de 2,10 m de ancho impide circular y no pasa ITV"
    },
    key_vocabulary: [
      { term: "luz de gálibo", pos: "sustantivo + locución", translation_ru: "контурные габаритные огни", note: "Верхние фонари: белый спереди, красный сзади" },
      { term: "más de 2,10 metros de anchura", pos: "locución métrica", translation_ru: "ширина более 2,10 метра", note: "Порог обязательной установки" },
      { term: "entre 1,80 y 2,10 metros", pos: "locución métrica", translation_ru: "от 1,80 до 2,10 метра", note: "Порог факультативной (добровольной) установки" }
    ]
  },
  {
    id: "T08_S29",
    section_num: 8,
    section_title_es: "8. Dispositivos catadióptricos reflectantes: Colores reglamentarios",
    section_title_ru: "8. Светоотражатели (катафоты): Установленные цвета",
    source_text_es: "Los catadióptricos son dispositivos que indican la presencia del vehículo reflejando la luz procedente de una fuente luminosa ajena. En cuanto a sus colores obligatorios: serán siempre de color blanco los delanteros, amarillo auto los laterales y de color rojo los posteriores.",
    translation_ru: "Катафоты (светоотражатели) — это устройства, обозначающие присутствие транспортного средства путем отражения света, исходящего от внешнего источника. Что касается их обязательных цветов: передние катафоты всегда белые, боковые — автожелтые (оранжевые), а задние — красные.",
    linguistic_breakdown: {
      syntax_pattern: "Definición física óptica de reflexión pasiva seguida de regla tripartita cromática posicional ('serán siempre de color blanco los delanteros, amarillo auto los laterales y rojo los posteriores').",
      deontic_modality: "OBLIGACIÓN TAXATIVA CROMÁTICA PASIVA",
      modality_marker: "serán siempre de color blanco, amarillo auto y rojo",
      subject_target: "Todos los vehículos matriculados y remolques",
      scope_categories: ["Catadióptricos", "Colores reglamentarios", "Reflectantes"],
      action_predicate: "Reflexión luminosa en el mismo ángulo de incidencia para advertencia de vehículos aparcados",
      conditions_exceptions: "En los turismos los catadióptricos traseros no pueden ser triangulares (forma reservada a remolques)",
      legal_consequences: "Llevar catadióptricos de colores antirreglamentarios o rotos supone falta en ITV"
    },
    key_vocabulary: [
      { term: "catadióptricos", pos: "sustantivo masculino plural", translation_ru: "катафоты / светоотражатели", note: "Пассивные отражатели без ламп внутри" },
      { term: "blanco delantero, rojo trasero", pos: "locución cromática", translation_ru: "белый спереди, красный сзади", note: "Универсальное правило оптики" },
      { term: "amarillo auto lateral", pos: "locución cromática", translation_ru: "автожелтый (оранжевый) сбоку", note: "Обозначает профиль автомобиля" }
    ]
  },
  {
    id: "T08_S30",
    section_num: 8,
    section_title_es: "8. Catadióptricos en remolques y semirremolques: Forma triangular exclusiva",
    section_title_ru: "8. Катафоты на прицепах и полуприцепах: Исключительная треугольная форма",
    source_text_es: "Los remolques y semirremolques deberán llevar obligatoriamente en su parte trasera dos catadióptricos de color rojo con forma triangular, con el vértice apuntando hacia arriba. Los demás vehículos automóviles llevarán catadióptricos traseros rojos de forma expresamente NO triangular.",
    translation_ru: "Прицепы и полуприцепы обязаны иметь сзади два светоотражателя красного цвета строго треугольной формы, направленных вершиной вверх. Все остальные механические транспортные средства (легковые, грузовики) должны иметь сзади красные катафоты строго НЕтреугольной формы.",
    linguistic_breakdown: {
      syntax_pattern: "Prescripción morfológica diferencial identificativa ('remolques deberán llevar dos de color rojo con forma triangular... los demás vehículos llevarán de forma no triangular').",
      deontic_modality: "OBLIGACIÓN MORFOLÓGICA EXCLUSIVA DE DISTINCIÓN DE REMOLQUE",
      modality_marker: "deberán llevar con forma triangular, llevarán de forma no triangular",
      subject_target: "Remolques, semirremolques y vehículos automóviles",
      scope_categories: ["Remolques", "Catadióptrico triangular", "Identificación nocturna"],
      action_predicate: "Reconocimiento instantáneo de la presencia de un remolque arrastrado de noche",
      conditions_exceptions: "Está estrictamente prohibido instalar catadióptricos triangulares en un turismo o motocicleta",
      legal_consequences: "Colocar catadióptricos triangulares en un vehículo que no sea remolque constituye infracción técnica"
    },
    key_vocabulary: [
      { term: "forma triangular roja", pos: "sustantivo + adjetivo", translation_ru: "красная треугольная форма", note: "Принадлежит ИСКЛЮЧИТЕЛЬНО прицепам и полуприцепам" },
      { term: "forma no triangular", pos: "sustantivo + locución", translation_ru: "нетреугольная форма (круг, прямоугольник)", note: "Обязательна для всех остальных машин" },
      { term: "remolques y semirremolques", pos: "sustantivo coordinado", translation_ru: "прицепы и полуприцепы", note: "Опознаются ночью по красным треугольникам" }
    ]
  },
  {
    id: "T08_S31",
    section_num: 8,
    section_title_es: "8. Alumbrado de la placa posterior de matrícula: Lectura nítida a 20 metros",
    section_title_ru: "8. Подсветка заднего номерного знака: Четкое чтение с 20 метров",
    source_text_es: "Los vehículos llevarán un dispositivo de alumbrado de la placa posterior de matrícula que, sin ser deslumbrante, permita leer sus caracteres de noche con tiempo claro a una distancia de 20 metros con el vehículo detenido. Deberá activarse siempre conjuntamente con las luces de posición, cruce o carretera.",
    translation_ru: "Транспортные средства должны быть оборудованы прибором подсветки заднего номерного знака, который, не ослепляя других, позволяет прочесть регистрационный номер ночью при ясной погоде с расстояния 20 метров на неподвижном автомобиле. Подсветка должна включаться автоматически одновременно с габаритными огнями, ближним или дальним светом.",
    linguistic_breakdown: {
      syntax_pattern: "Prescripción de eficacia visual nanométrica no deslumbrante ('permita leer sus caracteres de noche con tiempo claro a una distancia de 20 metros... Deberá activarse siempre conjuntamente').",
      deontic_modality: "OBLIGACIÓN DE IDENTIFICABILIDAD NOCTURNA Y CONECTIVIDAD AUTOMÁTICA",
      modality_marker: "permita leer a 20 metros, deberá activarse siempre conjuntamente",
      subject_target: "Todos los vehículos a motor obligados a llevar matrícula",
      scope_categories: ["Placa de matrícula", "20 metros de noche", "Alumbrado de matrícula"],
      action_predicate: "Iluminación blanca difusa sobre el fondo retrorreflectante de la matrícula",
      conditions_exceptions: "La placa delantera no lleva iluminación propia",
      legal_consequences: "Circular de noche con la bombilla de la matrícula fundida se sanciona con multa de 200€"
    },
    key_vocabulary: [
      { term: "lectura a 20 metros", pos: "locución métrica", translation_ru: "чтение с расстояния 20 метров", note: "Стандарт яркости подсветки номера DGT" },
      { term: "placa posterior de matrícula", pos: "sustantivo + locución", translation_ru: "задний номерной знак", note: "Только задняя табличка имеет лампы подсветки" },
      { term: "sin ser deslumbrante", pos: "locución modal", translation_ru: "не являясь ослепляющей", note: "Свет направлен строго на плоскость номера" }
    ]
  },
  {
    id: "T08_S32",
    section_num: 9,
    section_title_es: "9. Luz de frenado: Color rojo, intensidad y advertencia reiterada de frenada brusca",
    section_title_ru: "9. Стоп-сигналы: Красный цвет, повышенная яркость и предупреждение о резком торможении",
    source_text_es: "La luz de frenado es de color rojo y de intensidad considerablemente superior a la de posición trasera. La intención de inmovilizar el vehículo o de frenar su marcha de forma considerable deberá advertirse a los que nos siguen, siempre que sea posible, mediante el accionamiento reiterado del pedal de freno (toques breves y repetidos).",
    translation_ru: "Стоп-сигналы имеют красный цвет и интенсивность свечения, значительно превосходящую яркость задних габаритных огней. Намерение остановить автомобиль или значительно замедлить ход должно заблаговременно предупреждаться для следующих сзади водителей, по возможности, путем прерывистого нажатия на педаль тормоза (коротких повторных касаний).",
    linguistic_breakdown: {
      syntax_pattern: "Definición cromática y diferencial luminosa coordinada con técnica de preaviso de deceleración brusca ('de intensidad considerablemente superior... deberá advertirse mediante el accionamiento reiterado del freno').",
      deontic_modality: "OBLIGACIÓN TÉCNICA DE INTENSIDAD Y REGLA DE ADVERTENCIA ACTIVA",
      modality_marker: "es de intensidad considerablemente superior, deberá advertirse mediante accionamiento reiterado",
      subject_target: "Todos los conductores ante detenciones imprevistas",
      scope_categories: ["Luz de frenado", "Frenada brusca", "Accionamiento reiterado"],
      action_predicate: "Pulsación intermitente del pedal para encender intermitentemente los pilotos de freno sin clavar el coche",
      conditions_exceptions: "También puede complementarse con la luz de emergencia si la retención es súbita en autopista",
      legal_consequences: "Llevar las dos luces de freno fundidas es infracción grave que inhabilita el vehículo para circular"
    },
    key_vocabulary: [
      { term: "luz de frenado", pos: "sustantivo + locución", translation_ru: "стоп-сигналы", note: "Красные огни повышенной яркости при нажатии на тормоз" },
      { term: "intensidad considerablemente superior", pos: "sustantivo + locución", translation_ru: "значительно более высокая интенсивность", note: "Отличает стоп-сигнал от габарита" },
      { term: "accionamiento reiterado del freno", pos: "sustantivo + locución", translation_ru: "прерывистое частое нажатие на тормоз", note: "Прием предупреждения о резком замедлении впереди" }
    ]
  },
  {
    id: "T08_S33",
    section_num: 9,
    section_title_es: "9. Luz de marcha atrás: Color blanco y activación exclusiva con la marcha engranada",
    section_title_ru: "9. Фонарь заднего хода: Белый цвет и включение только при включенной передаче",
    source_text_es: "La luz de marcha atrás es de color blanco y está destinada a iluminar la vía por detrás del vehículo y advertir a los demás usuarios de que va o está a punto de ir hacia atrás. Solo debe poder encenderse de forma automática cuando se halle conectada la marcha atrás.",
    translation_ru: "Фонарь заднего хода имеет белый цвет и предназначен для освещения дороги позади автомобиля и предупреждения других участников движения о том, что автомобиль движется или собирается двигаться назад. Он должен включаться автоматически только при включении передачи заднего хода.",
    linguistic_breakdown: {
      syntax_pattern: "Definición cromática y teleológica con enclavamiento mecánico obligatorio ('es de color blanco... Solo debe poder encenderse cuando se halle conectada la marcha atrás').",
      deontic_modality: "OBLIGACIÓN DE ENCLAVAMIENTO MECÁNICO EXCLUSIVO",
      modality_marker: "es de color blanco, solo debe poder encenderse cuando",
      subject_target: "Sistema eléctrico de iluminación de marcha atrás",
      scope_categories: ["Luz de marcha atrás", "Color blanco trasero", "Enclavamiento"],
      action_predicate: "Encendido automático vinculado a la palanca de cambios y apagado inmediato al desengranar",
      conditions_exceptions: "Es el único foco de color blanco que puede proyectar luz hacia atrás en un turismo ordinario",
      legal_consequences: "Instalar un interruptor manual independiente para encender la luz de marcha atrás es ilegal"
    },
    key_vocabulary: [
      { term: "luz de marcha atrás", pos: "sustantivo + locución", translation_ru: "фонарь заднего хода", note: "Белый свет сзади автомобиля" },
      { term: "color blanco", pos: "sustantivo + adjetivo", translation_ru: "белый цвет", note: "Единственный белый свет сзади машины (кроме подсветки номера)" },
      { term: "conectada la marcha atrás", pos: "participio + locución", translation_ru: "включена задняя передача", note: "Механическое условие зажигания лампы" }
    ]
  },
  {
    id: "T08_S34",
    section_num: 10,
    section_title_es: "10. Señal de emergencia: Funcionamiento simultáneo y testigo rojo en el salpicadero",
    section_title_ru: "10. Аварийная световая сигнализация: Одновременная работа и красный индикатор",
    source_text_es: "La señal de emergencia consiste en el funcionamiento simultáneo de todos los indicadores de dirección del vehículo. Su activación deberá acusarse en el interior del habitáculo mediante un testigo luminoso de color rojo intermitente en el salpicadero.",
    translation_ru: "Аварийная световая сигнализация заключается в одновременной работе всех указателей поворота автомобиля. Ее включение обязательно должно подтверждаться в салоне мигающим световым индикатором красного цвета на приборной панели (кнопка с красным треугольником).",
    linguistic_breakdown: {
      syntax_pattern: "Definición técnica de funcionamiento sincrónico con mandato de monitorización visual interna ('consiste en el funcionamiento simultáneo de todos los indicadores... Su activación deberá acusarse mediante un testigo rojo intermitente').",
      deontic_modality: "DEFINICIÓN TÉCNICA Y OBLIGACIÓN DE RETROALIMENTACIÓN ÓPTICA",
      modality_marker: "consiste en el funcionamiento simultáneo, deberá acusarse mediante testigo rojo intermitente",
      subject_target: "Todos los vehículos a motor provistos de luz de emergencia",
      scope_categories: ["Señal de emergencia", "Intermitentes simultáneos", "Testigo rojo"],
      action_predicate: "Destello sincrónico de las 4 o 6 luces intermitentes para advertir peligro extraordinario",
      conditions_exceptions: "La luz de emergencia no autoriza a estacionar indebidamente en doble fila ni en vados",
      legal_consequences: "Poner los cuatro intermitentes no legaliza una infracción de aparcamiento prohibido"
    },
    key_vocabulary: [
      { term: "señal de emergencia", pos: "sustantivo + locución", translation_ru: "аварийная световая сигнализация (аварийка)", note: "Одновременное мигание всех поворотников" },
      { term: "funcionamiento simultáneo", pos: "sustantivo + adjetivo", translation_ru: "одновременное срабатывание", note: "Мигают синхронно все указатели поворота" },
      { term: "testigo rojo intermitente", pos: "sustantivo + locución", translation_ru: "красный мигающий индикатор (треугольник)", note: "Контрольная лампа на торпедо" }
    ]
  },
  {
    id: "T08_S35",
    section_num: 10,
    section_title_es: "10. Supuestos reglamentarios de uso de la luz de emergencia: Avería y retenciones",
    section_title_ru: "10. Законные случаи применения аварийной сигнализации: Поломка и резкие заторы",
    source_text_es: "La luz de emergencia se utilizará para señalizar y advertir el peligro que constituye temporalmente el vehículo por avería, accidente, caída de la carga, así como para avisar de una retención imprevista o inmovilización en autopistas y autovías, tanto de día como de noche, en movimiento o detenido.",
    translation_ru: "Аварийная световая сигнализация должна использоваться для обозначения опасности, которую временно представляет автомобиль из-за поломки, ДТП, выпадения груза, а также для предупреждения о внезапном заторе или вынужденной остановке на скоростных автомагистралях, как днем, так и ночью, в движении или на месте.",
    linguistic_breakdown: {
      syntax_pattern: "Prescripción circunstancial de señalización de contingencias críticas ('La luz de emergencia se utilizará para señalizar el peligro por avería, accidente... así como para avisar de una retención imprevista...').",
      deontic_modality: "OBLIGACIÓN CIRCUNSTANCIAL DE ADVERTENCIA DE RIESGO COLECTIVO",
      modality_marker: "se utilizará para señalizar y advertir el peligro",
      subject_target: "Conductores ante contingencias viales graves",
      scope_categories: ["Uso de luz de emergencia", "Avería en autopista", "Retención imprevista"],
      action_predicate: "Activación inmediata del pulsador de emergencia para evitar colisiones múltiples en cadena",
      conditions_exceptions: "En autopista, al llegar a una cola parada a alta velocidad, es obligatorio encender la emergencia",
      legal_consequences: "No señalizar con la emergencia una detención brusca en autovía puede imputar culpa en un alcance múltiple"
    },
    key_vocabulary: [
      { term: "retención imprevista", pos: "sustantivo + adjetivo", translation_ru: "внезапный затор (хвост пробки)", note: "Резкая остановка потока на скоростной трассе" },
      { term: "caída de la carga", pos: "sustantivo + locución", translation_ru: "падение груза на проезжую часть", note: "Создание смертельного препятствия на дороге" },
      { term: "tanto de día como de noche", pos: "locución adverbial", translation_ru: "как днем, так и ночью", note: "Опасность требует включения аварийки в любое время" }
    ]
  },
  {
    id: "T08_S36",
    section_num: 10,
    section_title_es: "10. Uso de luz de emergencia en servicios de urgencia no prioritarios y transporte escolar",
    section_title_ru: "10. Аварийка при экстренной доставке в больницу и школьных перевозках",
    source_text_es: "El conductor de un vehículo no prioritario (turismo particular) que se vea forzado a realizar un servicio de urgencia por traslado grave de un enfermo deberá utilizar la luz de emergencia junto con el claxon y pañuelo. Asimismo, los vehículos de transporte escolar deberán utilizarla obligatoriamente durante las paradas para la subida y bajada de menores.",
    translation_ru: "Водитель обычного частного автомобиля, вынужденный выполнять экстренную поездку для спасения жизни или срочной доставки тяжелобольного в больницу, обязан включить аварийную световую сигнализацию совместно со звуковым сигналом и белым платком. Также школьные автобусы обязаны включать аварийную сигнализацию во время посадки и высадки детей.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato dual para emergencias asistenciales privadas y operativas de transporte de menores ('deberá utilizar la luz de emergencia... Asimismo los vehículos de transporte escolar deberán utilizarla obligatoriamente durante las paradas').",
      deontic_modality: "OBLIGACIÓN DE IDENTIFICACIÓN DE SERVICIO DE URGENCIA Y PROTECCIÓN INFANTIL",
      modality_marker: "deberá utilizar la luz de emergencia, deberán utilizarla obligatoriamente",
      subject_target: "Particulares en urgencia médica y conductores de transporte escolar",
      scope_categories: ["Vehículo particular en urgencia", "Transporte escolar", "Luz de emergencia"],
      action_predicate: "Uso de los cuatro intermitentes como advertencia de transporte de pacientes o presencia de niños cruzando",
      conditions_exceptions: "El uso de la emergencia en un turismo particular NO otorga prioridad para saltarse semáforos en rojo",
      legal_consequences: "Los demás conductores deben facilitar el paso al vehículo que use la emergencia por urgencia justificada"
    },
    key_vocabulary: [
      { term: "servicio de urgencia no prioritario", pos: "sustantivo + locución", translation_ru: "экстренная поездка частного автомобиля", note: "Срочная доставка больного в госпиталь" },
      { term: "transporte escolar o de menores", pos: "sustantivo + locución", translation_ru: "перевозка школьников / детей", note: "Включают аварийку на остановках посадки-высадки" },
      { term: "subida y bajada de niños", pos: "sustantivo coordinado", translation_ru: "посадка и высадка детей", note: "Момент наивысшей опасности наезда" }
    ]
  },
  {
    id: "T08_S37",
    section_num: 11,
    section_title_es: "11. Avería irreparable del alumbrado en ruta: Adaptar velocidad al campo iluminado",
    section_title_ru: "11. Неисправимая поломка фар в пути: Снижение скорости до зоны освещения",
    source_text_es: "Si por inutilización o avería irreparable en ruta del alumbrado correspondiente se tuviera que circular de noche con un alumbrado de intensidad inferior, el conductor deberá reducir obligatoriamente la velocidad hasta aquella que le permita detener el vehículo dentro de la zona iluminada.",
    translation_ru: "Если из-за выхода из строя или неисправимой в пути поломки основных фар приходится двигаться ночью с освещением меньшей яркости (например, только с одной фарой или слабым светом), водитель обязан снизить скорость до такой величины, которая позволит полностью остановить автомобиль в пределах освещенного пространства дороги.",
    linguistic_breakdown: {
      syntax_pattern: "Condicional regulatoria de contingencia con fórmula métrica de correspondencia física entre frenada y haz de luz ('Si se tuviera que circular con intensidad inferior... deberá reducir obligatoriamente la velocidad hasta aquella que le permita detener el vehículo dentro de la zona iluminada').",
      deontic_modality: "OBLIGACIÓN FÍSICA DE CORRELACIÓN ENTRE VELOCIDAD Y CAMPO VISUAL",
      modality_marker: "deberá reducir obligatoriamente la velocidad hasta aquella que permita detener el vehículo",
      subject_target: "Conductor con fallo parcial del sistema de alumbrado nocturno",
      scope_categories: ["Avería en ruta", "Zona iluminada", "Fórmula de detención"],
      action_predicate: "Adaptación drástica de la velocidad para evitar 'conducir a ciegas' más allá de los faros",
      conditions_exceptions: "Si se funden ambos faros delanteros por completo, está prohibido continuar la marcha: se debe inmovilizar el coche fuera de la calzada",
      legal_consequences: "Chocar por alcance por circular a 90 km/h con luces defectuosas constituye negligencia grave"
    },
    key_vocabulary: [
      { term: "inutilización o avería irreparable", pos: "sustantivo + locución", translation_ru: "выход из строя или неисправимая поломка в пути", note: "Форс-мажор с оптикой ночью" },
      { term: "alumbrado de intensidad inferior", pos: "sustantivo + locución", translation_ru: "освещение меньшей интенсивности", note: "Слабый свет оставшихся ламп" },
      { term: "detener el vehículo dentro de la zona iluminada", pos: "locución verbal", translation_ru: "остановить автомобиль в пределах зоны освещения", note: "Золотое правило безопасности ночной езды" }
    ]
  },
  {
    id: "T08_S38",
    section_num: 12,
    section_title_es: "12. Infracción grave de circular sin alumbrado en situaciones de nula visibilidad",
    section_title_ru: "12. Тяжкое нарушение: Движение без света при отсутствии видимости",
    source_text_es: "El hecho de circular sin alumbrado en situaciones de falta o disminución grave de la visibilidad (de noche, en niebla espesa o en túneles) tiene la consideración legal de infracción grave, sancionada con multa de 200 euros y retirada de puntos del permiso en supuestos de temeridad manifiesta.",
    translation_ru: "Движение без включенных световых приборов в условиях отсутствия или существенного снижения видимости (ночью, в густом тумане или в тоннелях) юридически квалифицируется как грубое нарушение (infracción grave), наказываемое штрафом в 200 евро и лишением баллов водительского удостоверения при явной угрозе безопасности.",
    linguistic_breakdown: {
      syntax_pattern: "Tipificación sancionadora expresa con atribución de gravedad y consecuencias punitivas ('El hecho de circular sin alumbrado... tiene la consideración legal de infracción grave, sancionada con multa de 200 euros').",
      deontic_modality: "TIPIFICACIÓN SANCIONADORA DE INFRACCIÓN GRAVE",
      modality_marker: "tiene la consideración legal de infracción grave",
      subject_target: "Conductores que omiten el encendido del alumbrado en condiciones oscuras",
      scope_categories: ["Infracción grave", "Circular sin luces", "Sanción 200€"],
      action_predicate: "Imposición de sanción pecuniaria y responsabilidad administrativa directa",
      conditions_exceptions: "Aplica también al circular con luces fundidas o insuficientes en túneles",
      legal_consequences: "Multa directa de 200€ y responsabilidad culpable en caso de siniestro vial"
    },
    key_vocabulary: [
      { term: "infracción grave", pos: "sustantivo + adjetivo", translation_ru: "грубое правонарушение", note: "Штраф 200 евро" },
      { term: "falta de visibilidad", pos: "sustantivo + locución", translation_ru: "отсутствие видимости", note: "Условие обязательности освещения" },
      { term: "sanción de 200 euros", pos: "sustantivo + locución", translation_ru: "штраф 200 евро", note: "Стандартная мера наказания за невключенный свет" }
    ]
  }
];

const quiz = [
  {
    id: "quiz_t8_s01",
    statement_id: "T08_S01",
    section_num: 1,
    question_es: "¿Está permitido instalar en un turismo dispositivos luminosos o ledes que no estén expresamente homologados y autorizados en el reglamento?",
    question_ru: "Разрешается ли устанавливать на легковой автомобиль световые приборы или светодиоды, не имеющие официальной сертификации и прямого разрешения в регламенте?",
    options_es: [
      "No, está terminantemente prohibido instalar más luces que las autorizadas o dispositivos luminosos no homologados.",
      "Sí, siempre que no emitan luz de color rojo en la parte delantera del vehículo.",
      "Sí, si se utilizan únicamente en concentraciones deportivas o vías urbanas secundarias."
    ],
    options_ru: [
      "Нет, категорически запрещено устанавливать больше световых приборов, чем разрешено, или несертифицированные устройства.",
      "Да, при условии что они не излучают красный свет в передней части автомобиля.",
      "Да, если они используются только на автошоу или второстепенных городских улицах."
    ],
    correct_index: 0,
    explanation_es: "Está prohibido instalar en los vehículos más luces que las autorizadas, prohibiéndose expresamente el uso de dispositivos luminosos, pinturas o reflectantes no autorizados.",
    explanation_ru: "Закон запрещает установку любых несертифицированных световых приборов, диодных лент и цветных подсветок, не предусмотренных конструкцией автомобиля.",
    trap_warning: "Любой самодельный световой тюнинг, не прошедший омологацию, строго запрещен!",
    linguistic_focus: "Prohibición taxativa de instalar más luces que las autorizadas reglamentariamente.",
    vocabulary_hints: [
      { word: "dispositivos no autorizados", ru: "неразрешенные устройства" },
      { word: "terminantemente prohibido", ru: "категорически запрещено" }
    ]
  },
  {
    id: "quiz_t8_s02",
    statement_id: "T08_S02",
    section_num: 2,
    question_es: "De noche, ¿está permitido circular por una vía pública llevando encendidas exclusivamente las luces de posición?",
    question_ru: "Разрешается ли ночью двигаться по дороге общего пользования, включив исключительно габаритные огни?",
    options_es: [
      "Sí, cuando la vía urbana esté excelentemente iluminada por farolas públicas.",
      "No, queda terminantemente prohibido circular solo con luces de posición; siempre deben ir acompañadas del alumbrado de cruce, carretera o antiniebla.",
      "Sí, siempre que no se superen los 30 km/h dentro de poblado."
    ],
    options_ru: [
      "Да, когда городская улица отлично освещена фонарями.",
      "Нет, категорически запрещено двигаться только с габаритными огнями; они всегда должны сопровождаться ближним, дальним или противотуманным светом.",
      "Да, если скорость в городе не превышает 30 км/ч."
    ],
    correct_index: 1,
    explanation_es: "Las luces de posición solo indican la presencia y anchura del vehículo, pero no alumbran la vía. Está prohibido circular de forma aislada con ellas: siempre deben acompañar a otro alumbrado.",
    explanation_ru: "Габариты не освещают дорогу. Ехать только с габаритными огнями категорически запрещено: в движении они обязаны работать совместно с ближним, дальним или ПТФ.",
    trap_warning: "Никогда нельзя ехать только на габаритах — это одна из частых ошибок новичков!",
    linguistic_focus: "Prohibido circular aisladamente con luces de posición: siempre acompañadas de cruce o carretera.",
    vocabulary_hints: [
      { word: "luces de posición", ru: "габаритные огни" },
      { word: "circular aisladamente", ru: "ехать только с ними (изолированно)" }
    ]
  },
  {
    id: "quiz_t8_s03",
    statement_id: "T08_S03",
    section_num: 2,
    question_es: "Al entrar en un túnel durante las horas diurnas que se encuentra suficientemente iluminado con luz artificial, ¿qué alumbrado se debe encender?",
    question_ru: "При въезде в тоннель днем, который имеет достаточное искусственное освещение, какие световые приборы необходимо включить?",
    options_es: [
      "Ninguno, porque el túnel ya está suficientemente iluminado y es de día.",
      "Únicamente las luces de posición, para que se distinga la silueta del vehículo.",
      "El alumbrado de corto alcance o de cruce, junto con las luces de posición."
    ],
    options_ru: [
      "Никаких, так как тоннель достаточно освещен и на улице день.",
      "Только габаритные огни, чтобы обозначить силуэт автомобиля.",
      "Ближний свет фар совместно с габаритными огнями."
    ],
    correct_index: 2,
    explanation_es: "En los túneles y tramos afectados por la señal túnel (S-5) es obligatorio encender el alumbrado de corto alcance a cualquier hora del día o de la noche, aunque el túnel esté muy iluminado.",
    explanation_ru: "Знак тоннеля (S-5) обязывает включить ближний свет в любое время дня и ночи, независимо от яркости ламп внутри тоннеля.",
    trap_warning: "Даже если в тоннеле светло как днем — ближний свет включать ОБЯЗАТЕЛЬНО!",
    linguistic_focus: "En túneles a cualquier hora del día: obligatorio corto alcance + posición.",
    vocabulary_hints: [
      { word: "paso por túneles", ru: "проезд через тоннели" },
      { word: "corto alcance o de cruce", ru: "ближний свет фар" }
    ]
  },
  {
    id: "quiz_t8_s04",
    statement_id: "T08_S04",
    section_num: 2,
    question_es: "Si un vehículo sufre una avería de noche y queda inmovilizado en el arcén de una carretera, ¿qué luces debe mantener encendidas?",
    question_ru: "Если автомобиль сломался ночью и остался стоять на обочине дороги, какие огни он обязан оставить включенными?",
    options_es: [
      "Las luces de posición y, en su caso, las de gálibo.",
      "Las luces de largo alcance para que los demás conductores lo vean desde muy lejos.",
      "Ninguna luz, para no agotar la batería del vehículo antes de que llegue la grúa."
    ],
    options_ru: [
      "Габаритные огни и, если имеются, контурные огни (gálibo).",
      "Дальний свет фар, чтобы другие водители заметили его издалека.",
      "Никаких огней, чтобы не разрядить аккумулятор до приезда эвакуатора."
    ],
    correct_index: 0,
    explanation_es: "Todo vehículo inmovilizado de noche en la calzada o en el arcén debe mantener encendidas obligatoriamente las luces de posición para indicar su presencia a los vehículos que se aproximen.",
    explanation_ru: "Оставив сломанную машину на обочине ночью, водитель обязан оставить включенными габаритные огни, чтобы в нее не врезались попутные машины.",
    trap_warning: "Выключать габариты при вынужденной ночной стоянке на обочине запрещено!",
    linguistic_focus: "Inmovilización nocturna en arcén: obligatorias las luces de posición.",
    vocabulary_hints: [
      { word: "inmovilizado en el arcén", ru: "остановившийся на обочине" },
      { word: "luces de posición", ru: "габаритные огни" }
    ]
  },
  {
    id: "quiz_t8_s05",
    statement_id: "T08_S05",
    section_num: 2,
    question_es: "Al estacionar en línea de noche en una travesía insuficientemente iluminada, ¿por qué alumbrado se pueden sustituir las luces de posición?",
    question_ru: "При продольной парковке ночью на недостаточно освещенной травесии (сквозной дороге поселка), чем можно заменить габаритные огни?",
    options_es: [
      "Por las luces antiniebla delanteras.",
      "Por las luces de estacionamiento, o por las dos de posición del lado correspondiente a la calzada.",
      "Por las luces de emergencia con el motor apagado."
    ],
    options_ru: [
      "Передними противотуманными фарами.",
      "Стояночными огнями либо двумя габаритными огнями с той стороны машины, которая обращена к проезжей части.",
      "Аварийной световой сигнализацией при выключенном двигателе."
    ],
    correct_index: 1,
    explanation_es: "En travesías insuficientemente iluminadas se pueden sustituir las luces de posición por las de estacionamiento o por las dos de posición del lado exterior (lado de la calzada) cuando se aparque en línea.",
    explanation_ru: "Для экономии заряда на темной травесии закон разрешает оставить габариты только с внешнего борта (со стороны дороги) либо включить стояночные огни.",
    trap_warning: "При парковке в линию можно включить огни только со стороны дороги!",
    linguistic_focus: "En travesía insuficientemente iluminada: sustitución por luz de estacionamiento o posición del lado de la calzada.",
    vocabulary_hints: [
      { word: "travesía", ru: "травесия (дорога сквозь поселок)" },
      { word: "lado correspondiente a la calzada", ru: "сторона, обращенная к проезжей части" }
    ]
  },
  {
    id: "quiz_t8_s06",
    statement_id: "T08_S06",
    section_num: 2,
    question_es: "En una calle urbana bien iluminada por farolas públicas, ¿es obligatorio dejar las luces de posición encendidas al estacionar de noche?",
    question_ru: "На хорошо освещенной городскими фонарями улице, обязательно ли оставлять включенными габариты при ночной парковке?",
    options_es: [
      "Sí, en cualquier calle pública las luces de posición son obligatorias toda la noche.",
      "Solo si el coche está estacionado en batería o en oblicuo.",
      "No, no es obligatorio cuando la iluminación permite distinguir el vehículo a distancia suficiente."
    ],
    options_ru: [
      "Да, на любой общественной улице габариты обязательны всю ночь.",
      "Только если автомобиль припаркован перпендикулярно или под углом.",
      "Нет, не обязательно, если уличное освещение позволяет различить автомобиль с достаточного расстояния."
    ],
    correct_index: 2,
    explanation_es: "En vías urbanas ordinarias bien iluminadas donde el vehículo sea perfectamente visible a distancia suficiente, no es obligatorio dejar encendidas las luces al estacionar.",
    explanation_ru: "В городе при горящих фонарях оставлять свет на припаркованной машине не требуется — это бережет аккумулятор.",
    trap_warning: "В городе при хорошем освещении оставлять габариты на парковке НЕ нужно!",
    linguistic_focus: "En vías urbanas iluminadas: no obligatorio mantener luces de posición encendidas.",
    vocabulary_hints: [
      { word: "no será obligatorio", ru: "не является обязательным" },
      { word: "distinguir a distancia suficiente", ru: "различить с достаточного расстояния" }
    ]
  },
  {
    id: "quiz_t8_s07",
    statement_id: "T08_S07",
    section_num: 3,
    question_es: "Al circular de noche por una vía urbana dentro de poblado que está completamente a oscuras (insuficientemente iluminada), ¿qué luces se deben utilizar?",
    question_ru: "При движении ночью по городской улице внутри населенного пункта, которая полностью темная (недостаточно освещена), какой свет фар необходимо использовать?",
    options_es: [
      "El alumbrado de corto alcance o de cruce, junto con las luces de posición.",
      "El alumbrado de largo alcance o de carretera, para ver mejor a los peatones.",
      "Únicamente las luces antiniebla delanteras a velocidad reducida."
    ],
    options_ru: [
      "Ближний свет фар совместно с габаритными огнями.",
      "Дальний свет фар, чтобы лучше видеть пешеходов.",
      "Исключительно передние противотуманные фары на малой скорости."
    ],
    correct_index: 0,
    explanation_es: "En vías urbanas (poblado) está estrictamente prohibido utilizar la luz de largo alcance, incluso si la calle está totalmente a oscuras. Siempre se debe utilizar la luz de corto alcance.",
    explanation_ru: "В населенном пункте дальний свет фар ЗАПРЕЩЕН ВСЕГДА, даже если на улице абсолютная тьма. В городе разрешен только ближний свет.",
    trap_warning: "В городе дальний свет запрещен категорически, даже на неосвещенных улицах!",
    linguistic_focus: "En poblado: siempre corto alcance (cruce), prohibido el largo alcance.",
    vocabulary_hints: [
      { word: "vía urbana / poblado", ru: "городская улица / населенный пункт" },
      { word: "prohibido largo alcance", ru: "дальний свет запрещен" }
    ]
  },
  {
    id: "quiz_t8_s08",
    statement_id: "T08_S08",
    section_num: 3,
    question_es: "Al circular de noche por una autopista o carretera interurbana que está suficientemente iluminada, ¿qué luces se deben llevar?",
    question_ru: "При движении ночью по автомагистрали или загородной трассе, которая достаточно освещена фонарями, какой свет необходимо включить?",
    options_es: [
      "Las luces de largo alcance, porque en autopista siempre se permite circular con largas.",
      "Las luces de corto alcance o de cruce, estando prohibido el largo alcance.",
      "Solo las luces de posición si no hay vehículos a menos de 100 metros."
    ],
    options_ru: [
      "Дальний свет фар, так как на автострадах дальний свет разрешен всегда.",
      "Ближний свет фар, при этом дальний свет использовать запрещено.",
      "Только габаритные огни, если впереди нет машин ближе 100 метров."
    ],
    correct_index: 1,
    explanation_es: "En vías interurbanas suficientemente iluminadas es obligatorio circular con el alumbrado de corto alcance (cruce), quedando prohibido utilizar el largo alcance.",
    explanation_ru: "Если загородная трасса освещена фонарями, водители обязаны ехать с ближним светом. Дальний свет на освещенных трассах запрещен.",
    trap_warning: "На освещенной трассе включать дальний свет фар запрещено!",
    linguistic_focus: "En vías interurbanas suficientemente iluminadas: obligatorio corto alcance, prohibido largo alcance.",
    vocabulary_hints: [
      { word: "suficientemente iluminada", ru: "достаточно освещенная" },
      { word: "alumbrado de cruce", ru: "ближний свет" }
    ]
  },
  {
    id: "quiz_t8_s09",
    statement_id: "T08_S09",
    section_num: 3,
    question_es: "Al circular por un túnel interurbano insuficientemente iluminado a una velocidad de 35 km/h, ¿qué alumbrado se puede utilizar?",
    question_ru: "При движении по недостаточно освещенному загородному тоннелю со скоростью 35 км/ч, какой свет разрешается использовать?",
    options_es: [
      "Obligatoriamente la luz de largo alcance en todo caso.",
      "Solo las luces de posición y la luz antiniebla trasera.",
      "La luz de corto alcance o la de largo alcance, al no superar los 40 km/h y no deslumbrar."
    ],
    options_ru: [
      "В любом случае обязательно дальний свет фар.",
      "Только габаритные огни и задний противотуманный фонарь.",
      "Ближний свет фар либо дальний свет, поскольку скорость не превышает 40 км/ч и нет ослепления."
    ],
    correct_index: 2,
    explanation_es: "A velocidad no superior a 40 km/h en vía insuficientemente iluminada, la luz de carretera es opcional: el conductor puede elegir entre utilizar corto o largo alcance (siempre que no deslumbre).",
    explanation_ru: "При скорости 40 км/ч и менее на темной дороге дальний свет не обязателен: можно ехать как с ближним, так и с дальним светом.",
    trap_warning: "До 40 км/ч дальний свет факультативен (можно ехать с ближним), выше 40 км/ч — обязателен!",
    linguistic_focus: "A velocidad no superior a 40 km/h: se puede utilizar corto o largo alcance.",
    vocabulary_hints: [
      { word: "no superior a 40 km/h", ru: "не более 40 км/ч" },
      { word: "optativo / facultativo", ru: "по выбору водителя" }
    ]
  },
  {
    id: "quiz_t8_s10",
    statement_id: "T08_S10",
    section_num: 3,
    question_es: "Durante el día, ¿están obligadas las motocicletas a llevar encendida la luz de corto alcance o de cruce?",
    question_ru: "Обязаны ли мотоциклы двигаться днем с включенным ближним светом фар?",
    options_es: [
      "Sí, las motocicletas deben llevar encendida la luz de cruce durante el día por cualquier vía pública.",
      "Solo cuando circulen fuera de poblado por carreteras convencionales o autopistas.",
      "No, durante el día es opcional tanto para motocicletas como para ciclomotores."
    ],
    options_ru: [
      "Да, мотоциклы обязаны ехать с ближним светом фар днем по любым дорогам общего пользования.",
      "Только при движении за городом по шоссе или автомагистралям.",
      "Нет, днем это добровольно как для мотоциклов, так и для мопедов."
    ],
    correct_index: 0,
    explanation_es: "Las motocicletas tienen la obligación legal de circular con la luz de corto alcance (cruce) encendida las 24 horas del día por cualquier tipo de vía.",
    explanation_ru: "Мотоциклы обязаны всегда и везде (в городе и за городом) ехать с включенным ближним светом фар даже в ясный солнечный полдень.",
    trap_warning: "Мотоцикл днем — свет фар обязателен всегда! Для мопеда — добровольно.",
    linguistic_focus: "Motocicletas: obligatorio llevar corto alcance durante el día por cualquier vía.",
    vocabulary_hints: [
      { word: "motocicletas", ru: "мотоциклы" },
      { word: "por cualquier vía", ru: "по любой дороге" }
    ]
  },
  {
    id: "quiz_t8_s11",
    statement_id: "T08_S11",
    section_num: 3,
    question_es: "Al circular por un carril reversible a pleno día con sol radiante, ¿es obligatorio encender algún alumbrado?",
    question_ru: "При движении по реверсивной полосе ярким солнечным днем, обязательно ли включать свет фар?",
    options_es: [
      "No, con luz solar directa no se requiere ningún alumbrado.",
      "Sí, como mínimo se debe llevar encendida la luz de corto alcance o de cruce y las de posición.",
      "Solo es obligatorio si el vehículo no dispone de luces diurnas automáticas."
    ],
    options_ru: [
      "Нет, при ярком солнечном свете включение фар не требуется.",
      "Да, как минимум необходимо включить ближний свет фар и габаритные огни.",
      "Обязательно только если автомобиль не оснащен дневными ходовыми огнями."
    ],
    correct_index: 1,
    explanation_es: "En los carriles reversibles es obligatorio llevar encendido, al menos, el alumbrado de corto alcance tanto de día como de noche.",
    explanation_ru: "На реверсивной полосе включение ближнего света фар строго обязательно в любое время суток, даже при палящем солнце.",
    trap_warning: "Реверсивная полоса требует ближнего света фар днем в 100% случаев!",
    linguistic_focus: "En carril reversible: obligatorio al menos corto alcance tanto de día como de noche.",
    vocabulary_hints: [
      { word: "carril reversible", ru: "реверсивная полоса" },
      { word: "como mínimo corto alcance", ru: "как минимум ближний свет" }
    ]
  },
  {
    id: "quiz_t8_s12",
    statement_id: "T08_S12",
    section_num: 3,
    question_es: "En una autopista se ha habilitado un carril en sentido contrario al habitual por obras. ¿Quiénes deben llevar encendido el alumbrado de cruce de día?",
    question_ru: "На автомагистрали из-за дорожных работ выделена полоса встречного направления. Кто обязан включить ближний свет фар днем?",
    options_es: [
      "Únicamente los vehículos que circulan por el carril habilitado en sentido contrario.",
      "Solo los vehículos que circulen a más de 80 km/h.",
      "Tanto los vehículos que circulan por el carril en sentido contrario como los que circulan por el carril contiguo."
    ],
    options_ru: [
      "Исключительно автомобили, едущие по выделенной встречной полосе.",
      "Только автомобили, едущие со скоростью более 80 км/ч.",
      "Как автомобили на полосе встречного направления, так и автомобили на смежной (соседней) с ней полосе."
    ],
    correct_index: 2,
    explanation_es: "La obligación de llevar encendido el alumbrado de corto alcance atañe tanto a los vehículos que van por el carril en sentido contrario como a los que circulan por el carril contiguo a los conos.",
    explanation_ru: "Фары обязаны включить не только те, кто едет по встречке в конусах, но и те, кто едет по обычному ряду вплотную к этим конусам!",
    trap_warning: "Соседняя полоса (carril contiguo) ТОЖЕ обязана включить ближний свет!",
    linguistic_focus: "Carril en sentido contrario y carril contiguo: ambos obligados a llevar luz de cruce.",
    vocabulary_hints: [
      { word: "sentido contrario al habitual", ru: "полоса встречного направления" },
      { word: "carril contiguo", ru: "соседняя полоса" }
    ]
  },
  {
    id: "quiz_t8_s13",
    statement_id: "T08_S13",
    section_num: 3,
    question_es: "Cuando se habilita un carril adicional circunstancial mediante conos, ¿qué vehículos deben llevar encendida la luz de cruce?",
    question_ru: "Когда на дороге организуется временная дополнительная полоса (carril adicional) с помощью конусов, какие автомобили обязаны включить ближний свет?",
    options_es: [
      "Todos los vehículos que circulen por el carril adicional y por los dos carriles contiguos.",
      "Únicamente los vehículos que circulan por el carril central adicional.",
      "Solo los camiones y vehículos pesados de más de 3.500 kg."
    ],
    options_ru: [
      "Все автомобили, движущиеся как по дополнительной полосе, так и по обеим соседним полосам.",
      "Только автомобили, движущиеся по центральной дополнительной полосе.",
      "Только грузовики и тяжелые машины массой более 3500 кг."
    ],
    correct_index: 0,
    explanation_es: "En los tramos con carril adicional circunstancial, los vehículos del carril adicional y los de los dos carriles contiguos (es decir, todos los del tramo) deben llevar encendida la luz de cruce.",
    explanation_ru: "При организации дополнительной полосы все три полосы дороги (дополнительная и обе соседние) обязаны ехать с включенным ближним светом.",
    trap_warning: "Все три полосы дороги с carril adicional обязаны включить фары!",
    linguistic_focus: "Carril adicional y los dos contiguos: todos con luz de cruce obligatoria.",
    vocabulary_hints: [
      { word: "carril adicional circunstancial", ru: "временная дополнительная полоса" },
      { word: "los dos carriles contiguos", ru: "обе соседние полосы" }
    ]
  },
  {
    id: "quiz_t8_s14",
    statement_id: "T08_S14",
    section_num: 4,
    question_es: "¿Cuáles son los cuatro requisitos para que sea obligatorio circular con la luz de largo alcance o de carretera?",
    question_ru: "Каковы четыре условия, при одновременном наличии которых обязательно включать дальний свет фар?",
    options_es: [
      "En cualquier vía pública, a cualquier hora, con lluvia intensa y sin coches cerca.",
      "De noche (entre ocaso y salida del sol), fuera de poblado, por vía insuficientemente iluminada y a más de 40 km/h.",
      "En autopistas y autovías exclusivamente, tanto de día como de noche, a más de 100 km/h."
    ],
    options_ru: [
      "На любой дороге, в любое время, при сильном дожде и отсутствии машин поблизости.",
      "Ночью (между заходом и восходом), за городом, по недостаточно освещенной дороге и со скоростью более 40 км/ч.",
      "Исключительно на автострадах и автомагистралях, днем и ночью, на скорости более 100 км/ч."
    ],
    correct_index: 1,
    explanation_es: "Es obligatorio el largo alcance cuando concurran: 1) entre el ocaso y la salida del sol, 2) fuera de poblado, 3) vía insuficientemente iluminada, y 4) a más de 40 km/h (y sin deslumbrar).",
    explanation_ru: "Дальний свет обязателен только при совпадении 4 факторов: 1) ночь, 2) за городом, 3) темная дорога и 4) скорость более 40 км/ч.",
    trap_warning: "Запомните формулу 4 факторов: ночь + за городом + темно + более 40 км/ч!",
    linguistic_focus: "Cuatro condiciones de obligatoriedad del largo alcance.",
    vocabulary_hints: [
      { word: "fuera de poblado", ru: "за городом" },
      { word: "más de 40 km/h", ru: "более 40 км/ч" }
    ]
  },
  {
    id: "quiz_t8_s15",
    statement_id: "T08_S15",
    section_num: 4,
    question_es: "¿Cuándo se considera técnicamente que una vía pública está 'insuficientemente iluminada' según la DGT?",
    question_ru: "Когда дорога технически считается «недостаточно освещенной» по регламенту DGT Испании?",
    options_es: [
      "Cuando las farolas están apagadas y la luna no está en fase de luna llena.",
      "Cuando no se ve a más de 200 metros de distancia debido a la niebla.",
      "Cuando no pueda leerse una matrícula a 10 metros o no se distinga un vehículo oscuro a 50 metros."
    ],
    options_ru: [
      "Когда фонари выключены, а луна не находится в полной фазе.",
      "Когда из-за тумана видимость составляет менее 200 метров.",
      "Когда невозможно прочесть номерной знак с 10 метров или различить темную машину с 50 метров."
    ],
    correct_index: 2,
    explanation_es: "La definición legal de vía insuficientemente iluminada exige la concurrencia métrica de: no poder leerse la placa de matrícula a 10 metros o no distinguirse un vehículo pintado de oscuro a 50 metros.",
    explanation_ru: "Точный критерий DGT: если с нормальным зрением нельзя прочесть номер за 10 м или увидеть темный автомобиль за 50 м — дорога темная.",
    trap_warning: "Цифры DGT: 10 метров для номерного знака и 50 метров для темного автомобиля!",
    linguistic_focus: "Definición legal métrica: 10 metros placa de matrícula y 50 metros vehículo oscuro.",
    vocabulary_hints: [
      { word: "placa a 10 metros", ru: "номер за 10 м" },
      { word: "vehículo oscuro a 50 metros", ru: "темная машина за 50 м" }
    ]
  },
  {
    id: "quiz_t8_s16",
    statement_id: "T08_S16",
    section_num: 4,
    question_es: "¿En cuál de los siguientes supuestos está terminantemente prohibido utilizar el alumbrado de largo alcance o carretera?",
    question_ru: "В каком из следующих случаев категорически запрещено использовать дальний свет фар?",
    options_es: [
      "Cuando el vehículo circule por vías urbanas (en poblado) o se encuentre parado o estacionado.",
      "En autopistas cuando no se aprecien vehículos de frente en varios kilómetros.",
      "En carreteras convencionales al circular a 90 km/h por tramos rectos."
    ],
    options_ru: [
      "Когда автомобиль движется по городским улицам (в городе) либо стоит или припаркован.",
      "На автомагистралях, когда на несколько километров вперед нет встречных машин.",
      "На загородных шоссе при движении со скоростью 90 км/ч по прямой трассе."
    ],
    correct_index: 0,
    explanation_es: "Está terminantemente prohibido encender el largo alcance: en poblado (vías urbanas) y siempre que el vehículo esté parado o estacionado.",
    explanation_ru: "Дальний свет категорически запрещен в населенных пунктах, а также при остановке и стоянке на обочине.",
    trap_warning: "В городе и на стоящей машине дальний свет запрещен абсолютно!",
    linguistic_focus: "Prohibición categórica de largo alcance en poblado y vehículo inmovilizado.",
    vocabulary_hints: [
      { word: "parado o estacionado", ru: "на остановке или стоянке" },
      { word: "vías urbanas", ru: "городские улицы" }
    ]
  },
  {
    id: "quiz_t8_s17",
    statement_id: "T08_S17",
    section_num: 4,
    question_es: "Al circular con luz de carretera y aproximarse un vehículo en sentido contrario, ¿cuándo se debe cambiar a la luz de cruce?",
    question_ru: "При движении с дальним светом фар и приближении встречного автомобиля, когда необходимо переключиться на ближний свет?",
    options_es: [
      "Tan pronto como el conductor del vehículo contrario nos haga ráfagas luminosas de advertencia.",
      "Tan pronto como se aprecie la posibilidad de producir deslumbramiento, sin esperar a que el contrario avise.",
      "A una distancia fija y exacta de 50 metros antes de cruzarse."
    ],
    options_ru: [
      "Как только водитель встречной машины начнет моргать фарами с предупреждением.",
      "Как только возникнет возможность ослепления, не дожидаясь напоминаний от встречного водителя.",
      "На фиксированной дистанции ровно за 50 метров до разъезда."
    ],
    correct_index: 1,
    explanation_es: "El cambio de carretera a cruce debe realizarse de forma anticipada tan pronto como haya riesgo de deslumbramiento, sin esperar a recibir quejas ni ráfagas del conductor que viene de frente.",
    explanation_ru: "Переключаться на ближний свет нужно заранее, как только возникает риск ослепить встречного, не дожидаясь его возмущенных вспышек.",
    trap_warning: "Не ждите, пока вам поморгают: переключайтесь на ближний заблаговременно!",
    linguistic_focus: "Tan pronto como se aprecie la posibilidad de deslumbramiento.",
    vocabulary_hints: [
      { word: "tan pronto como", ru: "как только / немедленно при" },
      { word: "posibilidad de deslumbramiento", ru: "вероятность ослепления" }
    ]
  },
  {
    id: "quiz_t8_s18",
    statement_id: "T08_S18",
    section_num: 4,
    question_es: "Si circulamos de noche por carretera detrás de otro turismo en el mismo sentido, ¿podemos mantener la luz de largo alcance encendida?",
    question_ru: "Если мы едем ночью по трассе позади другого легкового автомобиля в попутном направлении, можно ли оставлять включенным дальний свет?",
    options_es: [
      "Sí, porque la prohibición de deslumbrar solo se aplica a los vehículos que circulan de frente.",
      "Sí, siempre que mantengamos una distancia de separación de más de 20 metros.",
      "No, debemos cambiar a la luz de cruce para no deslumbrar al conductor que nos precede a través de sus espejos retrovisores."
    ],
    options_ru: [
      "Да, потому что запрет ослепления касается только встречных автомобилей.",
      "Да, при условии что мы держим дистанцию более 20 метров.",
      "Нет, мы обязаны переключиться на ближний свет, чтобы не слепить едущего впереди через его зеркала заднего вида."
    ],
    correct_index: 2,
    explanation_es: "La obligación de evitar el deslumbramiento también protege a los conductores que circulan delante en el mismo sentido, quienes pueden ser deslumbrados a través de los espejos retrovisores.",
    explanation_ru: "Ослепить можно и сзади через зеркала заднего вида. Поэтому, догнав попутную машину, необходимо сразу переключиться на ближний свет.",
    trap_warning: "Дальний свет слепит и впереди идущих через их зеркала: переключайтесь на ближний!",
    linguistic_focus: "Obligación de cambiar a cruce para no deslumbrar por los retrovisores al precedente.",
    vocabulary_hints: [
      { word: "vehículo precedente", ru: "впереди идущее ТС" },
      { word: "deslumbrar por el retrovisor", ru: "ослепить через зеркало" }
    ]
  },
  {
    id: "quiz_t8_s19",
    statement_id: "T08_S19",
    section_num: 4,
    question_es: "Si un conductor es deslumbrado por los faros de otro vehículo y pierde temporalmente la visión clara, ¿cómo debe reaccionar?",
    question_ru: "Если водитель ослеплен фарами другого автомобиля и временно потерял четкость зрения, как он обязан поступить?",
    options_es: [
      "Reducir la velocidad lo necesario dentro de su carril, llegando a la detención total si fuera preciso, sin desviarse al arcén.",
      "Dar un volantazo hacia el arcén derecho y frenar bruscamente con el freno de mano.",
      "Poner las luces de largo alcance para responder con la misma intensidad lumínica."
    ],
    options_ru: [
      "Снизить скорость в своей полосе вплоть до полной остановки при необходимости, не съезжая на обочину.",
      "Резко вывернуть руль на правую обочину и затормозить ручником.",
      "Включить дальний свет в ответ, чтобы ослепить встречного с той же силой."
    ],
    correct_index: 0,
    explanation_es: "Ante el deslumbramiento, se debe frenar paulatinamente manteniéndose dentro del propio carril, incluso hasta parar. Desviarse al arcén a ciegas es peligrosísimo por riesgo de atropello o vuelco.",
    explanation_ru: "При ослеплении нужно плавно тормозить строго в своем ряду до полной остановки. Съезжать вслепую на обочину категорически запрещено — там могут быть люди или обрыв.",
    trap_warning: "Никаких резких съездов на обочину при ослеплении: тормозите строго в своей полосе!",
    linguistic_focus: "Reducir la velocidad hasta la detención en el carril, sin desviarse al arcén.",
    vocabulary_hints: [
      { word: "deslumbramiento", ru: "ослепление светом" },
      { word: "sin desviarse al arcén", ru: "не съезжая на обочину" }
    ]
  },
  {
    id: "quiz_t8_s20",
    statement_id: "T08_S20",
    section_num: 4,
    question_es: "¿Para qué está expresamente autorizado el empleo de ráfagas luminosas o destellos de corto y largo alcance?",
    question_ru: "Для каких целей прямо разрешено использовать мигание фарами (ráfagas) переключением ближнего и дальнего света?",
    options_es: [
      "Para avisar a otros usuarios de la presencia de controles de la Guardia Civil o radares.",
      "Para advertir el propósito de adelantar fuera de poblado o para evitar un posible accidente.",
      "Para exigir que los peatones despejen rápidamente los pasos de cebra en ciudad."
    ],
    options_ru: [
      "Чтобы предупредить других водителей о полицейских засадах или радарах скорости.",
      "Чтобы предупредить о намерении совершить обгон за городом либо для предотвращения ДТП.",
      "Чтобы потребовать от пешеходов быстрее освободить пешеходный переход в городе."
    ],
    correct_index: 1,
    explanation_es: "Las ráfagas o destellos luminosos solo se permiten para dos finalidades legales: avisar de un adelantamiento en carretera abierta o advertir para evitar un accidente inminente.",
    explanation_ru: "По закону моргать фарами можно только в двух случаях: перед обгоном на загородной трассе или для предотвращения аварии. Предупреждать о полиции строго запрещено.",
    trap_warning: "Моргать фарами о засадах полиции запрещено законом Испании!",
    linguistic_focus: "Destellos luminosos: solo para adelantar fuera de poblado o evitar accidentes.",
    vocabulary_hints: [
      { word: "ráfagas luminosas", ru: "моргание фарами (вспышки света)" },
      { word: "evitar un accidente", ru: "предотвратить ДТП" }
    ]
  },
  {
    id: "quiz_t8_s21",
    statement_id: "T08_S21",
    section_num: 5,
    question_es: "¿Es obligatoria la instalación de la luz antiniebla delantera en los turismos según el reglamento?",
    question_ru: "Является ли установка передних противотуманных фар на легковые автомобили обязательной по регламенту?",
    options_es: [
      "Sí, todos los turismos matriculados deben llevarla obligatoriamente de serie.",
      "Solo en aquellos vehículos que circulen habitualmente por el norte de España.",
      "No, tanto la instalación de la luz antiniebla delantera como su uso son de carácter opcional."
    ],
    options_ru: [
      "Да, все легковые автомобили обязаны иметь их в заводской комплектации.",
      "Только на автомобилях, постоянно эксплуатируемых на севере Испании.",
      "Нет, как установка передних противотуманных фар, так и их использование добровольны (опциональны)."
    ],
    correct_index: 2,
    explanation_es: "La luz antiniebla delantera es totalmente voluntaria y opcional: ni es obligatorio que el coche la tenga de fábrica ni es obligatorio encenderla si no se desea.",
    explanation_ru: "Передние противотуманные фары — чисто добровольная опция. Машина может законно продаваться и ездить без них вовсе.",
    trap_warning: "Передние ПТФ — опциональны! Задний противотуманный фонарь — обязателен!",
    linguistic_focus: "Antiniebla delantera: instalación y uso de carácter puramente opcional.",
    vocabulary_hints: [
      { word: "carácter opcional", ru: "добровольный характер" },
      { word: "antiniebla delantera", ru: "передние противотуманные фары" }
    ]
  },
  {
    id: "quiz_t8_s22",
    statement_id: "T08_S22",
    section_num: 5,
    question_es: "¿En qué circunstancia especial de la vía se permite encender la luz antiniebla delantera sin que haya niebla ni lluvia?",
    question_ru: "При каких особых дорожных условиях разрешается включать передние ПТФ даже в ясную погоду без тумана и дождя?",
    options_es: [
      "En tramos de vías estrechas (calzada de 6,50 m o menos) señalizadas con sucesión de curvas peligrosas.",
      "En autopistas y autovías cuando se circule por el carril izquierdo a la velocidad máxima.",
      "En vías urbanas anchas durante las horas punta para ser vistos por los peatones."
    ],
    options_ru: [
      "На узких дорогах (ширина проезжей части 6,50 м или менее), обозначенных знаками опасных поворотов.",
      "На автомагистралях при движении по левому ряду с максимальной скоростью.",
      "На широких городских улицах в часы пик для привлечения внимания пешеходов."
    ],
    correct_index: 0,
    explanation_es: "Se autoriza encender la antiniebla delantera en tramos de calzada estrecha de 6,50 metros o menor anchura con curvas sucesivas señalizadas, para iluminar mejor las cunetas de noche.",
    explanation_ru: "Закон разрешает включать передние ПТФ без тумана только на узких (до 6,5 метров) серпантинах со знаками опасных поворотов.",
    trap_warning: "Узкая извилистая дорога до 6,50 м — единственное место, где передние ПТФ разрешены без тумана!",
    linguistic_focus: "Vías estrechas <= 6,50 m con curvas peligrosas: antiniebla delantera autorizada sin niebla.",
    vocabulary_hints: [
      { word: "calzada de 6,50 m o menos", ru: "дорога до 6,50 м шириной" },
      { word: "sucesión de curvas", ru: "серия поворотов" }
    ]
  },
  {
    id: "quiz_t8_s23",
    statement_id: "T08_S23",
    section_num: 5,
    question_es: "Al utilizar la luz antiniebla delantera, ¿con qué otro alumbrado debe conectarse obligatoriamente?",
    question_ru: "При использовании передних противотуманных фар, с какими другими огнями они обязательно должны работать совместно?",
    options_es: [
      "Únicamente con la luz antiniebla trasera y la luz de emergencia.",
      "Siempre de forma conjunta con las luces de posición.",
      "Exclusivamente con la luz de largo alcance."
    ],
    options_ru: [
      "Исключительно с задним противотуманным фонарем и аварийкой.",
      "Всегда совместно с габаритными огнями.",
      "Исключительно с дальним светом фар."
    ],
    correct_index: 1,
    explanation_es: "La luz antiniebla delantera puede ir sola, con cruce o con carretera, pero en todo caso debe estar activada conjuntamente con las luces de posición.",
    explanation_ru: "Передние ПТФ всегда обязаны включаться вместе с габаритными огнями (позицией).",
    trap_warning: "Любые фары на ходу обязаны сопровождаться габаритными огнями (posición)!",
    linguistic_focus: "Antiniebla delantera: siempre conjuntamente con las luces de posición.",
    vocabulary_hints: [
      { word: "conjuntamente con posición", ru: "совместно с габаритами" },
      { word: "luces antiniebla", ru: "противотуманные фары" }
    ]
  },
  {
    id: "quiz_t8_s24",
    statement_id: "T08_S24",
    section_num: 6,
    question_es: "¿Qué carácter tiene la instalación de la luz antiniebla trasera en los vehículos automóviles?",
    question_ru: "Каков юридический статус установки заднего противотуманного фонаря на автомобилях?",
    options_es: [
      "Es de instalación opcional, al igual que la antiniebla delantera.",
      "Es obligatoria solo para vehículos que arrastren un remolque pesado.",
      "Su instalación es obligatoria para todos los vehículos automóviles."
    ],
    options_ru: [
      "Она добровольна (опциональна), точно так же, как и для передних ПТФ.",
      "Она обязательна только для автомобилей с тяжелым прицепом.",
      "Ее установка строго обязательна для всех автомобилей."
    ],
    correct_index: 2,
    explanation_es: "A diferencia de la antiniebla delantera (que es opcional), la instalación de la luz antiniebla trasera es obligatoria para todos los turismos y automóviles.",
    explanation_ru: "Задний противотуманный фонарь ОБЯЗАТЕЛЕН на всех автомобилях без исключения, тогда как передние ПТФ опциональны.",
    trap_warning: "Передние ПТФ — опциональны, задний противотуманный фонарь — строго обязателен!",
    linguistic_focus: "Luz antiniebla trasera: obligatoria por reglamento.",
    vocabulary_hints: [
      { word: "instalación obligatoria", ru: "обязательная установка" },
      { word: "automóviles", ru: "автомобили" }
    ]
  },
  {
    id: "quiz_t8_s25",
    statement_id: "T08_S25",
    section_num: 6,
    question_es: "¿Bajo cuáles de las siguientes condiciones meteorológicas SÍ se debe encender la luz antiniebla trasera?",
    question_ru: "При каких из следующих погодных условий действительно необходимо включать задний противотуманный фонарь?",
    options_es: [
      "En caso de niebla espesa, lluvia muy intensa, fuerte nevada o nubes densas de humo o polvo.",
      "En caso de lluvia moderada o niebla ligera matutina.",
      "Siempre que se circule de noche por vías sin alumbrado público."
    ],
    options_ru: [
      "При густом тумане, очень сильном дожде, сильном снегопаде или плотных облаках дыма/пыли.",
      "При умеренном дожде или легком утреннем тумане.",
      "Всегда при ночном движении по неосвещенным загородным дорогам."
    ],
    correct_index: 0,
    explanation_es: "La luz antiniebla trasera solo debe encenderse en situaciones meteorológicas especialmente desfavorables: niebla espesa, lluvia MUY intensa, fuerte nevada o nubes densas de humo o polvo.",
    explanation_ru: "Задний фонарь включают только в экстремальную непогоду: густой туман, ОЧЕНЬ сильный ливень, сильная метель или густой дым.",
    trap_warning: "Заднюю противотуманку включают только при словах 'espesa', 'muy intensa', 'fuerte' или 'densas'!",
    linguistic_focus: "Supuestos tasados de antiniebla trasera: niebla espesa, lluvia muy intensa, fuerte nevada, nubes densas.",
    vocabulary_hints: [
      { word: "niebla espesa", ru: "густой туман" },
      { word: "lluvia muy intensa", ru: "очень сильный дождь" }
    ]
  },
  {
    id: "quiz_t8_s26",
    statement_id: "T08_S26",
    section_num: 6,
    question_es: "Si comienza a llover con intensidad (lluvia intensa), ¿está permitido encender la luz antiniebla trasera?",
    question_ru: "Если пошел сильный дождь (lluvia intensa), разрешено ли включить задний противотуманный фонарь?",
    options_es: [
      "Sí, con lluvia intensa es obligatorio encender tanto la delantera como la trasera.",
      "No, con lluvia intensa está prohibido encender la antiniebla trasera; solo se permite si la lluvia es 'muy intensa'.",
      "Sí, siempre que no circulen vehículos detrás a menos de 50 metros."
    ],
    options_ru: [
      "Да, при сильном дожде обязательно включить как передние ПТФ, так и задний фонарь.",
      "Нет, при сильном дожде включать задний противотуманный фонарь запрещено; он разрешен только при «очень сильном» дожде (muy intensa).",
      "Да, при условии что сзади ближе 50 метров нет других машин."
    ],
    correct_index: 1,
    explanation_es: "Con lluvia intensa está prohibida la luz antiniebla trasera porque la potente luz roja se refleja en el agua del parabrisas trasero y ciega a los que vienen detrás. Solo se permite con lluvia MUY intensa.",
    explanation_ru: "При сильном дожде задняя противотуманка слепит водителей сзади сквозь залитое водой стекло. Она разрешена ТОЛЬКО при ОЧЕНЬ сильном ливне (lluvia muy intensa).",
    trap_warning: "Lluvia intensa = ТРАСЕРА ЗАПРЕЩЕНА! Lluvia muy intensa = ТРАСЕРА РАЗРЕШЕНА!",
    linguistic_focus: "Lluvia intensa: prohibida la trasera. Lluvia muy intensa: autorizada la trasera.",
    vocabulary_hints: [
      { word: "lluvia intensa", ru: "сильный дождь (фонарь запрещен)" },
      { word: "lluvia muy intensa", ru: "очень сильный дождь (фонарь разрешен)" }
    ]
  },
  {
    id: "quiz_t8_s27",
    statement_id: "T08_S27",
    section_num: 6,
    question_es: "¿De qué color es el testigo luminoso del salpicadero que indica el funcionamiento de la luz antiniebla trasera?",
    question_ru: "Какого цвета контрольная лампа на приборной панели сигнализирует о работе заднего противотуманного фонаря?",
    options_es: [
      "De color verde, igual que las luces de posición.",
      "De color azul intenso, igual que la luz de largo alcance.",
      "De color amarillo auto, no intermitente."
    ],
    options_ru: [
      "Зеленого цвета, как и габаритные огни.",
      "Ярко-синего цвета, как дальний свет фар.",
      "Автожелтого (янтарного/оранжевого) цвета постоянного горения."
    ],
    correct_index: 2,
    explanation_es: "El testigo de la luz antiniebla trasera en el cuadro de mandos es siempre de color amarillo auto (no intermitente). El testigo verde corresponde a la antiniebla delantera y el azul al largo alcance.",
    explanation_ru: "Задняя противотуманка отображается на приборной панели желто-оранжевым индикатором постоянного горения. Синий — дальний свет, зеленый — ближний/передние ПТФ.",
    trap_warning: "Индикатор задней противотуманки на торпедо — желтый (amarillo auto)!",
    linguistic_focus: "Testigo en salpicadero: color amarillo auto no intermitente.",
    vocabulary_hints: [
      { word: "amarillo auto", ru: "автожелтый / янтарно-оранжевый" },
      { word: "no intermitente", ru: "немигающий (постоянный)" }
    ]
  },
  {
    id: "quiz_t8_s28",
    statement_id: "T08_S28",
    section_num: 7,
    question_es: "¿A partir de qué anchura total es obligatoria la instalación de las luces de gálibo en un vehículo?",
    question_ru: "Начиная с какой габаритной ширины транспортного средства обязательна установка контурных огней (gálibo)?",
    options_es: [
      "A partir de más de 2,10 metros de anchura.",
      "A partir de 1,80 metros de anchura exactamente.",
      "Únicamente en vehículos que superen los 2,55 metros de anchura máxima."
    ],
    options_ru: [
      "При ширине более 2,10 метра.",
      "Ровно начиная с 1,80 метра ширины.",
      "Исключительно на ТС, превышающих максимальную ширину 2,55 метра."
    ],
    correct_index: 0,
    explanation_es: "La luz de gálibo es obligatoria en vehículos de más de 2,10 metros de anchura (y opcional entre 1,80 m y 2,10 m). Son blancas delante y rojas detrás.",
    explanation_ru: "Контурные огни gálibo обязательны при ширине кузова более 2,10 м (а в диапазоне от 1,80 до 2,10 м — факультативны).",
    trap_warning: "Порог обязательного галиба — более 2,10 метра!",
    linguistic_focus: "Luz de gálibo: obligatoria en más de 2,10 metros de anchura.",
    vocabulary_hints: [
      { word: "más de 2,10 metros", ru: "более 2,10 метра" },
      { word: "luz de gálibo", ru: "контурные огни галиба" }
    ]
  },
  {
    id: "quiz_t8_s29",
    statement_id: "T08_S29",
    section_num: 8,
    question_es: "¿De qué color deben ser reglamentariamente los catadióptricos de los laterales de un vehículo?",
    question_ru: "Какого цвета по правилам должны быть боковые светоотражатели (катафоты) автомобиля?",
    options_es: [
      "De color blanco, para coincidir con la luz de posición delantera.",
      "De color amarillo auto.",
      "De color rojo, igual que los catadióptricos posteriores."
    ],
    options_ru: [
      "Белого цвета, чтобы совпадать с передними габаритами.",
      "Автожелтого (оранжевого) цвета.",
      "Красного цвета, как и задние светоотражатели."
    ],
    correct_index: 1,
    explanation_es: "Los catadióptricos laterales deben ser de color amarillo auto (los delanteros son blancos y los traseros son rojos).",
    explanation_ru: "Сбоку на автомобиле отражатели всегда автожелтые (оранжевые), спереди — белые, сзади — красные.",
    trap_warning: "Боковые катафоты — всегда желтые (amarillo auto)!",
    linguistic_focus: "Catadióptricos: blancos delante, amarillos laterales, rojos detrás.",
    vocabulary_hints: [
      { word: "catadióptricos laterales", ru: "боковые катафоты" },
      { word: "amarillo auto", ru: "автожелтый (янтарный)" }
    ]
  },
  {
    id: "quiz_t8_s30",
    statement_id: "T08_S30",
    section_num: 8,
    question_es: "¿Qué forma y color deben tener obligatoriamente los catadióptricos traseros de un remolque?",
    question_ru: "Какую форму и цвет обязательно должны иметь задние светоотражатели прицепа?",
    options_es: [
      "Forma circular y color amarillo auto.",
      "Forma cuadrada o rectangular y color blanco reflectante.",
      "Forma triangular y color rojo, con el vértice hacia arriba."
    ],
    options_ru: [
      "Круглую форму и автожелтый цвет.",
      "Квадратную или прямоугольную форму и белый светоотражающий цвет.",
      "Треугольную форму и красный цвет с вершиной, направленной вверх."
    ],
    correct_index: 2,
    explanation_es: "Los remolques y semirremolques se identifican de noche porque llevan obligatoriamente dos catadióptricos traseros rojos en forma de triángulo.",
    explanation_ru: "Красные треугольные катафоты сзади — отличительный знак прицепов и полуприцепов. На обычных легковушках треугольники запрещены.",
    trap_warning: "Красные треугольники сзади есть ТОЛЬКО у прицепов!",
    linguistic_focus: "Remolques: catadióptricos traseros rojos de forma triangular.",
    vocabulary_hints: [
      { word: "forma triangular", ru: "треугольная форма" },
      { word: "remolque", ru: "прицеп" }
    ]
  },
  {
    id: "quiz_t8_s31",
    statement_id: "T08_S31",
    section_num: 8,
    question_es: "¿A qué distancia debe poder leerse de noche la placa posterior de matrícula con tiempo claro?",
    question_ru: "С какого расстояния ночью при ясной погоде должен читаться задний номерной знак благодаря подсветке?",
    options_es: [
      "A una distancia de al menos 20 metros, estando el vehículo detenido.",
      "A una distancia de al menos 50 metros en carretera convencional.",
      "A una distancia de 10 metros como máximo para evitar deslumbramientos."
    ],
    options_ru: [
      "С расстояния не менее 20 метров на неподвижном автомобиле.",
      "С расстояния не менее 50 метров на загородной дороге.",
      "С расстояния максимум 10 метров во избежание ослепления."
    ],
    correct_index: 0,
    explanation_es: "El dispositivo de iluminación de la placa posterior de matrícula debe permitir leer sus caracteres de noche con tiempo claro a una distancia de 20 metros.",
    explanation_ru: "Подсветка заднего номера должна обеспечивать его четкую читаемость с расстояния не менее 20 метров при ясном небе ночью.",
    trap_warning: "Подсветка номера: четкая читаемость ровно с 20 метров!",
    linguistic_focus: "Alumbrado de matrícula: lectura nítida a 20 metros de noche con tiempo claro.",
    vocabulary_hints: [
      { word: "distancia de 20 metros", ru: "расстояние 20 метров" },
      { word: "placa de matrícula", ru: "номерной знак" }
    ]
  },
  {
    id: "quiz_t8_s32",
    statement_id: "T08_S32",
    section_num: 9,
    question_es: "¿Cómo se debe advertir a los conductores que circulan detrás la intención de frenar de forma brusca o detenerse?",
    question_ru: "Как следует заблаговременно предупредить едущих сзади водителей о намерении резко затормозить или остановиться?",
    options_es: [
      "Sacando el brazo por la ventanilla y agitándolo con el puño cerrado.",
      "Mediante el accionamiento reiterado del freno (toques breves y repetidos al pedal).",
      "Encendiendo las luces de largo alcance para que reboten en los retrovisores."
    ],
    options_ru: [
      "Высунув руку в окно и помахав сжатым кулаком.",
      "Путем многократного прерывистого нажатия на педаль тормоза (короткими касаниями).",
      "Включив дальний свет фар, чтобы он отразился в зеркалах."
    ],
    correct_index: 1,
    explanation_es: "Para advertir de una deceleración brusca se debe pulsar de forma reiterada y breve el pedal del freno para hacer parpadear las luces de freno rojas sin clavar el vehículo.",
    explanation_ru: "Прерывистые короткие нажатия на тормоз заставляют стоп-сигналы мигать, предупреждая едущих сзади о внезапной опасности и резком торможении.",
    trap_warning: "Частые легкие нажатия на тормоз — официальный способ предупреждения о резкой остановке!",
    linguistic_focus: "Frenada brusca: advertir mediante accionamiento reiterado del pedal de freno.",
    vocabulary_hints: [
      { word: "accionamiento reiterado", ru: "многократное нажатие" },
      { word: "luz de frenado", ru: "стоп-сигнал" }
    ]
  },
  {
    id: "quiz_t8_s33",
    statement_id: "T08_S33",
    section_num: 9,
    question_es: "¿De qué color es la luz de marcha atrás y cuándo debe encenderse?",
    question_ru: "Какого цвета фонарь заднего хода и когда он должен загораться?",
    options_es: [
      "De color amarillo auto, encendiéndose al soltar el freno de mano.",
      "De color rojo de gran intensidad, encendiéndose al activar las luces de emergencia.",
      "De color blanco, encendiéndose exclusivamente de forma automática al engranar la marcha atrás."
    ],
    options_ru: [
      "Автожелтого цвета, загорается при отпускании ручника.",
      "Красного цвета высокой интенсивности, загорается при включении аварийки.",
      "Белого цвета, загорается автоматически только при включении передачи заднего хода."
    ],
    correct_index: 2,
    explanation_es: "La luz de marcha atrás es blanca y solo debe poder encenderse cuando esté engranada la marcha hacia atrás en la caja de cambios.",
    explanation_ru: "Фонарь заднего хода светит белым цветом и зажигается автоматически исключительно при включении задней передачи.",
    trap_warning: "Сзади белый свет излучает только фонарь заднего хода (и подсветка номера)!",
    linguistic_focus: "Luz de marcha atrás: blanca y conectada con la marcha atrás.",
    vocabulary_hints: [
      { word: "luz blanca", ru: "белый свет" },
      { word: "engranar la marcha atrás", ru: "включить заднюю передачу" }
    ]
  },
  {
    id: "quiz_t8_s34",
    statement_id: "T08_S34",
    section_num: 10,
    question_es: "¿En qué consiste técnicamente la señal luminosa de emergencia de un vehículo?",
    question_ru: "В чем технически заключается работа аварийной световой сигнализации автомобиля?",
    options_es: [
      "En el funcionamiento simultáneo de todos los indicadores luminosos de dirección (intermitentes).",
      "En el parpadeo alternativo de las luces de carretera y las luces antiniebla delanteras.",
      "En el encendido continuo de la luz antiniebla trasera junto con las luces de posición."
    ],
    options_ru: [
      "В одновременной работе всех указателей поворота автомобиля (всех поворотников).",
      "В попеременном мигании дальнего света фар и передних противотуманных фар.",
      "В непрерывном горении заднего противотуманного фонаря совместно с габаритами."
    ],
    correct_index: 0,
    explanation_es: "La señal de emergencia consiste en el funcionamiento simultáneo e intermitente de todos los indicadores de dirección del vehículo, acompañado de un testigo rojo en el salpicadero.",
    explanation_ru: "Аварийная сигнализация — это одновременная пульсация всех указателей поворота автомобиля.",
    trap_warning: "Аварийка — это синхронная работа всех указателей поворота!",
    linguistic_focus: "Señal de emergencia: funcionamiento simultáneo de todos los intermitentes.",
    vocabulary_hints: [
      { word: "funcionamiento simultáneo", ru: "одновременная работа" },
      { word: "indicadores de dirección", ru: "указатели поворота" }
    ]
  },
  {
    id: "quiz_t8_s35",
    statement_id: "T08_S35",
    section_num: 10,
    question_es: "¿Cuándo es obligatorio utilizar la luz de emergencia en autopistas o autovías?",
    question_ru: "Когда обязательно включать аварийную сигнализацию на автомагистралях или автострадах?",
    options_es: [
      "Siempre que se circule por el carril derecho a menos de 100 km/h.",
      "Para advertir una retención imprevista o en caso de inmovilización peligrosa por avería o accidente.",
      "Al adelantar a un convoy militar o transporte especial en horario nocturno."
    ],
    options_ru: [
      "Всегда при движении по правому ряду со скоростью менее 100 км/ч.",
      "Для предупреждения о внезапном заторе (хвосте пробки) или при вынужденной опасной остановке из-за поломки/ДТП.",
      "При обгоне военной колонны или негабаритного груза ночью."
    ],
    correct_index: 1,
    explanation_es: "La luz de emergencia debe utilizarse para advertir la inmovilización del vehículo por avería o accidente y para avisar a los que vienen detrás de una retención súbita en autopistas.",
    explanation_ru: "Аварийку на автостраде обязательно включают при внезапной резкой пробке или поломке, чтобы летящие сзади машины успели затормозить.",
    trap_warning: "Подъезжая к пробке на автостраде, включите аварийку для защиты своего багажника!",
    linguistic_focus: "Luz de emergencia obligatoria ante retenciones súbitas e inmovilizaciones.",
    vocabulary_hints: [
      { word: "retención imprevista", ru: "внезапный затор" },
      { word: "inmovilización peligrosa", ru: "опасная остановка" }
    ]
  },
  {
    id: "quiz_t8_s36",
    statement_id: "T08_S36",
    section_num: 10,
    question_es: "Un turismo particular traslada con urgencia extrema a una persona gravemente herida al hospital. ¿Qué señalización debe utilizar?",
    question_ru: "Частный легковой автомобиль срочно везет тяжелораненого в больницу. Какую сигнализацию обязан использовать водитель?",
    options_es: [
      "Las luces de largo alcance fijas y circular por el arcén a máxima velocidad.",
      "Únicamente los intermitentes izquierdos para pedir paso libre.",
      "La luz de emergencia junto con el claxon a intervalos y agitar un pañuelo por la ventanilla."
    ],
    options_ru: [
      "Постоянный дальний свет и ехать по обочине на максимальной скорости.",
      "Только левый поворотник с требованием освободить ряд.",
      "Аварийную световую сигнализацию совместно с прерывистыми звуковыми сигналами и маханием белым платком."
    ],
    correct_index: 2,
    explanation_es: "El vehículo no prioritario en servicio de urgencia debe advertirlo con la luz de emergencia, el claxon de forma intermitente y agitando un pañuelo, respetando siempre las normas de tráfico.",
    explanation_ru: "Частный автомобиль в экстренной роли скорой помощи включает аварийку, подает звуковые сигналы и машет белым платком, не нарушая запрещающих знаков светофора.",
    trap_warning: "Частная машина со включенной аварийкой и платком НЕ имеет права проезжать на красный свет!",
    linguistic_focus: "Vehículo no prioritario en urgencia: luz de emergencia, claxon y pañuelo.",
    vocabulary_hints: [
      { word: "servicio de urgencia", ru: "экстренная поездка" },
      { word: "pañuelo por la ventanilla", ru: "платок в окно" }
    ]
  },
  {
    id: "quiz_t8_s37",
    statement_id: "T08_S37",
    section_num: 11,
    question_es: "Si durante un viaje nocturno se avería de forma irreparable el alumbrado principal y tenemos que circular con intensidad inferior, ¿qué debemos hacer?",
    question_ru: "Если во время ночной поездки фары частично сломались и приходится ехать с ослабленным светом, что обязан сделать водитель?",
    options_es: [
      "Reducir obligatoriamente la velocidad hasta aquella que permita detener el vehículo dentro de la zona iluminada.",
      "Aumentar la velocidad para llegar cuanto antes a la estación de servicio más próxima.",
      "Circular pisando la línea continua central para guiarse por los reflectantes de la carretera."
    ],
    options_ru: [
      "Обязательно снизить скорость до такой, которая позволяет полностью остановить автомобиль в пределах освещенной зоны.",
      "Увеличить скорость, чтобы как можно скорее доехать до ближайшей заправки.",
      "Ехать колесами по центральной сплошной линии, ориентируясь по светоотражателям."
    ],
    correct_index: 0,
    explanation_es: "Al circular con alumbrado de intensidad inferior por avería en ruta, es obligatorio reducir la marcha hasta que la distancia de frenado quede contenida dentro del campo que iluminan los faros.",
    explanation_ru: "При слабом свете скорость должна быть снижена так, чтобы тормозной путь машины укладывался в видимое пятно света фар.",
    trap_warning: "Скорость должна позволять затормозить внутри видимого пятна света!",
    linguistic_focus: "Reducir la velocidad hasta permitir la detención dentro de la zona iluminada.",
    vocabulary_hints: [
      { word: "zona iluminada", ru: "освещенная зона" },
      { word: "intensidad inferior", ru: "меньшая яркость / интенсивность" }
    ]
  },
  {
    id: "quiz_t8_s38",
    statement_id: "T08_S38",
    section_num: 12,
    question_es: "¿Cómo califica la Ley de Tráfico el hecho de circular de noche o en un túnel sin llevar encendido ningún alumbrado reglamentario?",
    question_ru: "Как закон о дорожном движении квалифицирует езду ночью или в тоннеле без включенных фар?",
    options_es: [
      "Como una infracción leve, sin sanción económica si es la primera vez.",
      "Como una infracción grave, castigada con una sanción de 200 euros.",
      "Como un simple defecto administrativo subsanable en el acto."
    ],
    options_ru: [
      "Как мелкое нарушение (infracción leve) без денежного штрафа на первый раз.",
      "Как грубое правонарушение (infracción grave), наказуемое штрафом в 200 евро.",
      "Как простое административное замечание, устраняемое на месте."
    ],
    correct_index: 1,
    explanation_es: "Circular sin alumbrado en situaciones de falta o disminución de visibilidad (de noche, en niebla o en túneles) tiene la consideración legal de infracción grave sancionada con 200 euros.",
    explanation_ru: "Езда без света в темноте или в тоннеле — это грубое правонарушение (infracción grave) со стандартным штрафом 200 евро.",
    trap_warning: "Езда без света ночью или в тоннеле — infracción grave и 200 евро штрафа!",
    linguistic_focus: "Circular sin alumbrado con visibilidad reducida: infracción grave de 200 euros.",
    vocabulary_hints: [
      { word: "infracción grave", ru: "грубое правонарушение" },
      { word: "multa de 200 euros", ru: "штраф 200 евро" }
    ]
  }
];

console.log("Writing data files for Tema 8...");

const rulesPath = path.join(__dirname, '..', 'data', 'tema_8_linguistic_rules.json');
const quizPath = path.join(__dirname, '..', 'data', 'tema_8_quiz.json');

fs.writeFileSync(rulesPath, JSON.stringify(rules, null, 2), 'utf-8');
console.log(`✓ Saved ${rules.length} rules to ${rulesPath}`);

fs.writeFileSync(quizPath, JSON.stringify(quiz, null, 2), 'utf-8');
console.log(`✓ Saved ${quiz.length} quiz questions to ${quizPath}`);

// Verification of balanced options
const counts = { 0: 0, 1: 0, 2: 0 };
quiz.forEach(q => counts[q.correct_index] = (counts[q.correct_index] || 0) + 1);
console.log("Answer distribution:", counts);
