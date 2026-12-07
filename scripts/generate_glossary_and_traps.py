import json
import os

glossary = [
    # --- Definiciones de Vía y Elementos ---
    {
        "id": "via",
        "category": "Vía y Entorno",
        "term_es": "Vía",
        "phonetic": "Ви́а",
        "translation_ru": "Дорога",
        "definition_es": "Zona terrestre acondicionada para el tránsito de peatones, animales y vehículos.",
        "explanation_ru": "Любая дорога в целом (включая проезжую часть, тротуары, обочины и разделительные полосы).",
        "trap_warning": "DGT любит путать 'vía' (вся дорога) и 'calzada' (только проезжая часть).",
        "example": "¿Dónde se circula? En la calzada, no en toda la vía."
    },
    {
        "id": "calzada",
        "category": "Vía y Entorno",
        "term_es": "Calzada",
        "phonetic": "Кальса́да",
        "translation_ru": "Проезжая часть",
        "definition_es": "Parte de la vía dedicada a la circulación de vehículos. Se compone de un cierto número de carriles.",
        "explanation_ru": "Часть дороги, предназначенная для движения транспортных средств. Пешеходы по ней обычно не ходят.",
        "trap_warning": "Обочина (arcén) НЕ является частью calzada! Обочина — это часть vía, но вне calzada.",
        "example": "Los turismos circulan por la calzada, los ciclomotores por el arcén."
    },
    {
        "id": "arcen",
        "category": "Vía y Entorno",
        "term_es": "Arcén",
        "phonetic": "Арсэ́н",
        "translation_ru": "Обочина",
        "definition_es": "Franja longitudinal contigua a la calzada no destinada al uso de vehículos automóviles, más que en circunstancias excepcionales.",
        "explanation_ru": "Полоса вдоль проезжей части. По ней двигаются пешеходы, мопеды, велосипеды, животные и тихоходные ТС.",
        "trap_warning": "Turismo может выехать на обочину ТОЛЬКО в случае аварийной ситуации/поломки и двигаться с аварийкой на пониженной скорости до ближайшего съезда.",
        "example": "Inmovilización por emergencia se realiza en el arcén derecho si es transitable."
    },
    {
        "id": "carril",
        "category": "Vía y Entorno",
        "term_es": "Carril",
        "phonetic": "Карри́ль",
        "translation_ru": "Полоса движения",
        "definition_es": "Banda longitudinal en que puede estar subdividida la calzada, delimitada o no por marcas viales, con anchura suficiente para una fila de automóviles que no sean motocicletas.",
        "explanation_ru": "Полоса движения. Важно: полоса существует, даже если разметка не нанесена (delimitada o no)!",
        "trap_warning": "Если нет разметки, число полос определяется по ширине дороги (помещается ли ряд машин).",
        "example": "En vía sin líneas pintadas, el número de carriles depende de la anchura."
    },
    {
        "id": "mediana",
        "category": "Vía y Entorno",
        "term_es": "Mediana",
        "phonetic": "Мэдиа́на",
        "translation_ru": "Разделительная полоса",
        "definition_es": "Franja longitudinal situada entre dos plataformas separadas no destinada a la circulación.",
        "explanation_ru": "Разделительная полоса между встречными направлениями (газон, барьер, бетон). Запрещено выезжать и разворачиваться через неё.",
        "trap_warning": "На автостраде (autopista) через разрывы в mediana разворачиваться запрещено, они только для спецслужб.",
        "example": "Está prohibido cruzar la mediana."
    },
    {
        "id": "poblado",
        "category": "Vía y Entorno",
        "term_es": "Poblado / Vía urbana",
        "phonetic": "Побла́до / Ви́а урба́на",
        "translation_ru": "Населенный пункт / городская дорога",
        "definition_es": "Espacio que comprende edificios y en cuyas vías rigen las normas de circulación en poblado, señalizado a la entrada y a la salida.",
        "explanation_ru": "Территория населенного пункта. Обозначается знаком с названием города на белом прямоугольнике.",
        "trap_warning": "В poblado действуют другие скорости (20, 30, 50 км/ч) и другие правила выбора полосы!",
        "example": "Límite general: 30 km/h en calles de un único carril por sentido."
    },
    {
        "id": "interurbana",
        "category": "Vía y Entorno",
        "term_es": "Vía interurbana / Fuera de poblado",
        "phonetic": "Ви́а интерурба́на",
        "translation_ru": "Загородная дорога",
        "definition_es": "Toda vía pública situada fuera de poblado.",
        "explanation_ru": "Любая загородная трасса (autopista, autovía, carretera convencional).",
        "trap_warning": "Вне города ВСЕГДА двигаемся по крайней правой полосе, остальные полосы — только для обгона!",
        "example": "Fuera de poblado se circulará por el carril situado más a la derecha."
    },
    {
        "id": "travesia",
        "category": "Vía y Entorno",
        "term_es": "Travesía",
        "phonetic": "Травэси́а",
        "translation_ru": "Транзитная дорога через населенный пункт",
        "definition_es": "Tramo de carretera que discurre por poblado.",
        "explanation_ru": "Участок загородного шоссе, проходящий сквозь поселок/город.",
        "trap_warning": "В travesía действуют правила населенного пункта (скорость 50 км/ч, если нет знака), НО свет дальний включать ЗАПРЕЩЕНО!",
        "example": "En travesía el límite genérico de velocidad es 50 km/h."
    },
    {
        "id": "autopista_autovia",
        "category": "Vía y Entorno",
        "term_es": "Autopista vs Autovía",
        "phonetic": "Аутопи́ста / Аутови́а",
        "translation_ru": "Автомагистраль / Скоростная дорога",
        "definition_es": "Vías de alta capacidad especialmente proyectadas para la circulación de automóviles.",
        "explanation_ru": "Автомагистраль (autopista) не имеет прямого доступа к прилегающим объектам, autovía может иметь ограниченный доступ. Скорость 120 км/ч (минимум 60 км/ч).",
        "trap_warning": "Пешеходам, мопедам (ciclomotores) запрещено! Велосипедам на autovía можно по обочине с 14 лет (если нет запрещающего знака), но на autopista категорически запрещено!",
        "example": "Velocidad máxima 120 km/h, mínima 60 km/h."
    },

    # --- Definiciones de Vehículos ---
    {
        "id": "turismo",
        "category": "Vehículos",
        "term_es": "Turismo",
        "phonetic": "Тури́змо",
        "translation_ru": "Легковой автомобиль",
        "definition_es": "Automóvil destinado al transporte de personas que tenga, por lo menos, cuatro ruedas y que tenga, además del asiento del conductor, ocho plazas como máximo (total 9).",
        "explanation_ru": "Обычная легковая машина. Максимум 9 мест вместе с водителем!",
        "trap_warning": "DGT спрашивает: сколько мест у turismo? Ответ: 8 пассажиров + 1 водитель = 9 plazas máximo.",
        "example": "Conducción con permiso B: turismos de hasta 3.500 kg MMA y hasta 9 plazas."
    },
    {
        "id": "vehiculo_motor",
        "category": "Vehículos",
        "term_es": "Vehículo de motor",
        "phonetic": "Вэи́куло дэ мото́р",
        "translation_ru": "Механическое транспортное средство",
        "definition_es": "Vehículo provisto de motor para su propulsión. Se excluyen los ciclomotores, los tranvías y los VMP.",
        "explanation_ru": "ТС с двигателем (легковые, грузовики, автобусы, мотоциклы).",
        "trap_warning": "СУПЕР-ПОДВОХ DGT: Ciclomotores (мопеды) и Tranvías (трамваи) и VMP (самокаты) НЕ ЯВЛЯЮТСЯ 'vehículos de motor' по классификации DGT!",
        "example": "¿Es el ciclomotor un vehículo de motor? ¡NO! Es un vehículo NO de motor."
    },
    {
        "id": "ciclomotor",
        "category": "Vehículos",
        "term_es": "Ciclomotor",
        "phonetic": "Сикломото́р",
        "translation_ru": "Мопед (до 50 куб.см или 4 кВт, скорость до 45 км/ч)",
        "definition_es": "Vehículo de dos, tres ruedas o cuadriciclo ligero con motor de cilindrada no superior a 50 cc y velocidad máxima no superior a 45 km/h.",
        "explanation_ru": "Мопед. Имеет желтый номерной знак сзади. Ездит по обочине (arcén), скорость макс. 45 км/ч.",
        "trap_warning": "Не считается 'vehículo de motor', не может выезжать на автописту/аутовию, скорость всегда 45 км/ч!",
        "example": "Velocidad máxima del ciclomotor: 45 km/h."
    },
    {
        "id": "mma",
        "category": "Pesos y Dimensiones",
        "term_es": "Masa Máxima Autorizada (MMA)",
        "phonetic": "Ма́са Ма́ксима Ауториса́да",
        "translation_ru": "Разрешенная максимальная масса (РММ)",
        "definition_es": "La masa máxima para la utilización de un vehículo con carga en circulación por las vías públicas.",
        "explanation_ru": "Предельный вес полностью загруженного ТС с пассажирами и водителем, указанный в техпаспорте.",
        "trap_warning": "Для permiso B предел составляет 3.500 kg MMA (или до 4.250 kg с легким прицепом до 750 kg).",
        "example": "Permiso B autoriza turismos de MMA hasta 3.500 kg."
    },
    {
        "id": "tara",
        "category": "Pesos y Dimensiones",
        "term_es": "Tara / Masa en vacío",
        "phonetic": "Та́ра / Ма́са эн васи́о",
        "translation_ru": "Масса без нагрузки (тара)",
        "definition_es": "Masa del vehículo en orden de marcha, con su equipo fijo autorizado, sin personal de servicio, pasajeros ni carga, y con su dotación de agua, combustible, lubricante, repuestos.",
        "explanation_ru": "Вес пустого автомобиля с полным баком технических жидкостей, но без людей и багажа.",
        "trap_warning": "Masa en carga = Tara + Conductor + Ocupantes + Carga.",
        "example": "La carga útil es la diferencia entre la MMA y la tara."
    },
    {
        "id": "vmp",
        "category": "Vehículos",
        "term_es": "VMP (Vehículo de Movilidad Personal)",
        "phonetic": "Вэ-эмэ-пэ",
        "translation_ru": "Средство индивидуальной мобильности (электросамокат)",
        "definition_es": "Vehículo de una o más ruedas dotado de una única plaza y propulsado exclusivamente por motores eléctricos con velocidad entre 6 y 25 km/h.",
        "explanation_ru": "Электросамокаты и гироскутеры. Скорость строго от 6 до 25 км/ч, только 1 человек.",
        "trap_warning": "Запрещено ездить по тротуарам, пешеходным зонам, междугородным трассам, туннелям и скоростным дорогам! Обязателен шлем.",
        "example": "Prohibido circular por aceras y vías interurbanas."
    },

    # --- Maniobras y Tráfico ---
    {
        "id": "parada",
        "category": "Maniobras",
        "term_es": "Parada",
        "phonetic": "Пара́да",
        "translation_ru": "Остановка (до 2 минут, водитель не уходит)",
        "definition_es": "Inmovilización de un vehículo durante un tiempo inferior a dos minutos, sin que el conductor pueda abandonarlo.",
        "explanation_ru": "Добровольное прекращение движения менее 2 минут, водитель не покидает автомобиль.",
        "trap_warning": "КЛЮЧЕВОЙ ПОДВОХ: если прошло более 2 минут ИЛИ водитель отошел от машины — это уже estacionamiento!",
        "example": "Menos de 2 minutos sin abandonar el vehículo = Parada."
    },
    {
        "id": "estacionamiento",
        "category": "Maniobras",
        "term_es": "Estacionamiento",
        "phonetic": "Эстасьонамиэ́нто",
        "translation_ru": "Стоянка (парковка)",
        "definition_es": "Inmovilización de un vehículo que no se encuentra en situación de detención o de parada.",
        "explanation_ru": "Добровольная стоянка более 2 минут либо если водитель покинул автомобиль.",
        "trap_warning": "Знак с одной красной диагональной чертой запрещает Estacionamiento, но РАЗРЕШАЕТ Parada! Знак с крестом (две черты) запрещает и то, и другое.",
        "example": "La señal R-308 prohíbe el estacionamiento, pero permite parar."
    },
    {
        "id": "detencion",
        "category": "Maniobras",
        "term_es": "Detención",
        "phonetic": "Дэтэнсьо́н",
        "translation_ru": "Вынужденная остановка / остановка по требованию правил",
        "definition_es": "Inmovilización involuntaria del vehículo por imperativo del tráfico, cumplimiento de señales, o emergencia.",
        "explanation_ru": "Остановка на красный свет, перед стоп-линией, в пробке или из-за внезапной поломки. Это НЕ маневр!",
        "trap_warning": "Detención НЕ считается маневром (no es una maniobra básica), так как она вынужденная.",
        "example": "Detenerse en un semáforo en rojo es una detención, no una parada."
    },
    {
        "id": "adelantamiento",
        "category": "Maniobras",
        "term_es": "Adelantamiento",
        "phonetic": "Адэлантамиэ́нто",
        "translation_ru": "Обгон (движущегося ТС)",
        "definition_es": "Maniobra que consiste en sobrepasar a otro vehículo en movimiento que circula más lentamente por la misma calzada.",
        "explanation_ru": "Опережение движущегося транспортного средства со сменой полосы.",
        "trap_warning": "Не путать с Rebasamiento! Обгон стоящего/сломанного авто — это НЕ обгон, а объезд (rebasamiento)!",
        "example": "Se realiza generalmente por la izquierda."
    },
    {
        "id": "rebasamiento",
        "category": "Maniobras",
        "term_es": "Rebasamiento",
        "phonetic": "Рэбасамиэ́нто",
        "translation_ru": "Объезд (неподвижного объекта/препятствия)",
        "definition_es": "Acción de rebasar a un vehículo que se encuentra inmovilizado por avería, parada o estacionamiento.",
        "explanation_ru": "Объезд стоящей машины или препятствия. Можно пересекать сплошную линию, если это безопасно!",
        "trap_warning": "Подвох: сплошную линию обгонять запрещено, но ОБЪЕХАТЬ сломавшийся автомобиль со сплошной линией МОЖНО, убедившись в безопасности.",
        "example": "Para rebasar a un vehículo inmovilizado se puede rebasar la línea continua si no hay peligro."
    },
    {
        "id": "prioridad_paso",
        "category": "Prioridad e Intersecciones",
        "term_es": "Prioridad de paso",
        "phonetic": "Приорида́д дэ па́со",
        "translation_ru": "Приоритет проезда (право преимущественного движения)",
        "definition_es": "Derecho de un usuario a pasar antes que otro en una intersección o estrechamiento.",
        "explanation_ru": "Право проехать первым. Если нет знаков — помеха справа (regla general de la derecha).",
        "trap_warning": "Исключения из помехи справа: круговое движение (приоритет у тех, кто на кругу), рельсовые ТС, ТС на асфальте против грунтовки.",
        "example": "En glorietas la prioridad es de quien ya circula por su interior."
    },
    {
        "id": "glorieta",
        "category": "Prioridad e Intersecciones",
        "term_es": "Glorieta / Rotonda",
        "phonetic": "Глориэ́та / Рото́нда",
        "translation_ru": "Круговой перекресток",
        "definition_es": "Intersección donde los tramos convergen en un anillo en el que la circulación se realiza en sentido giratorio alrededor de una isleta central.",
        "explanation_ru": "Круг. Въезжать можно с любой полосы, но съезжать ТОЛЬКО с крайней правой полосы!",
        "trap_warning": "МЕГА-ТРАМПА: Запрещено съезжать с круга с внутренней полосы! Если не успел перестроиться вправо — делай еще один круг.",
        "example": "La salida de la glorieta se efectuará SIEMPRE desde el carril exterior (derecho)."
    },

    # --- Luces y Alumbrado ---
    {
        "id": "luz_cruce",
        "category": "Alumbrado",
        "term_es": "Luz de cruce / Corto alcance",
        "phonetic": "Лус дэ кру́сэ",
        "translation_ru": "Ближний свет фар",
        "definition_es": "Luz utilizada para alumbrar la vía por delante del vehículo sin deslumbrar a los demás usuarios.",
        "explanation_ru": "Ближний свет. Обязателен в темное время суток, в туннелях, при плохой погоде, а также в реверсивных полосах и полосах VAO.",
        "trap_warning": "Мотоциклы обязаны включать ближний свет ДАЖЕ ДНЕМ в ясную погоду!",
        "example": "Obligatoria entre la puesta y salida del sol, y en túneles."
    },
    {
        "id": "luz_carretera",
        "category": "Alumbrado",
        "term_es": "Luz de carretera / Largo alcance",
        "phonetic": "Лус дэ каррэтэ́ра",
        "translation_ru": "Дальний свет фар",
        "definition_es": "Luz utilizada para alumbrar una distancia larga de la vía por delante del vehículo.",
        "explanation_ru": "Дальний свет. Включается вне города на недостаточно освещенных дорогах при скорости > 40 км/ч.",
        "trap_warning": "КАТЕГОРИЧЕСКИ ЗАПРЕЩЕН в населенном пункте (poblado/travesía), а также при остановке/стоянке.",
        "example": "Prohibida en vías urbanas y travesías."
    },
    {
        "id": "antiniebla_trasera",
        "category": "Alumbrado",
        "term_es": "Luz antiniebla trasera",
        "phonetic": "Лус антиниэ́бла трасэ́ра",
        "translation_ru": "Задний противотуманный фонарь",
        "definition_es": "Luz roja para hacer más visible el vehículo por detrás en condiciones meteorológicas o ambientales especialmente desfavorables.",
        "explanation_ru": "Яркий красный задний фонарь. Обязателен ТОЛЬКО при ОЧЕНЬ густом тумане, ЛИВНЕ (lluvia muy intensa), сильном снегопаде.",
        "trap_warning": "ГЛАВНЫЙ ПОДВОХ: при простом дожде (lluvia) включать заднюю противотуманку ЗАПРЕЩЕНО — она слепит! Только при ОЧЕНЬ сильном дожде (muy intensa).",
        "example": "Obligatoria solo con niebla espesa o lluvia MUY intensa."
    },

    # --- Seguridad y Factores ---
    {
        "id": "tasa_alcohol",
        "category": "Seguridad Vial",
        "term_es": "Tasa de alcoholemia",
        "phonetic": "Та́са дэ алкооле́миа",
        "translation_ru": "Допустимый уровень алкоголя",
        "definition_es": "Cantidad máxima de alcohol permitida en aire espirado o en sangre.",
        "explanation_ru": "Нормы: 1) Обычные водители: 0.25 mg/l в выдыхаемом воздухе (0.5 g/l в крови). 2) Новички (первые 2 года) и профи: 0.15 mg/l воздух (0.3 g/l кровь). 3) Несовершеннолетние: строго 0.0!",
        "trap_warning": "Вопрос DGT часто путает: спрашивают 'en aire' (мг/л) или 'en sangre' (г/л). Числа разные!",
        "example": "Noveles: 0,15 mg/l en aire espirado / 0,30 g/l en sangre."
    },
    {
        "id": "distancia_seguridad",
        "category": "Seguridad Vial",
        "term_es": "Distancia de seguridad",
        "phonetic": "Диста́нсиа дэ сэгурида́д",
        "translation_ru": "Безопасная дистанция",
        "definition_es": "Espacio que debe guardar un vehículo respecto al que le precede para detenerse en caso de frenado brusco sin colisionar.",
        "explanation_ru": "Дистанция, позволяющая экстренно затормозить без столкновения. Правило 2 секунд (3 секунды на мокрой дороге).",
        "trap_warning": "Если вы не собираетесь обгонять на узкой загородной дороге, дистанция должна быть достаточной, чтобы обогнавший вас автомобиль мог безопасно встать перед вами!",
        "example": "Debe permitir detenerse sin colisionar en caso de frenada brusca."
    },
    {
        "id": "aquaplaning",
        "category": "Seguridad Vial",
        "term_es": "Aquaplaning",
        "phonetic": "Аквапла́нинг",
        "translation_ru": "Аквапланирование",
        "definition_es": "Pérdida de adherencia entre el neumático y el pavimento debido a una capa de agua que la rueda no puede evacuar.",
        "explanation_ru": "Всплытие колеса на водяной пленке. Руль становится легким, сцепление с дорогой пропадает.",
        "trap_warning": "Что делать при аквапланировании? НЕ ТОРМОЗИТЬ резко и не крутить руль! Плавно отпустить газ и держать руль прямо.",
        "example": "Causado por exceso de velocidad, agua y neumáticos desgastados (dibujo < 1.6 mm)."
    },
    {
        "id": "efecto_tunel",
        "category": "Seguridad Vial",
        "term_es": "Efecto túnel",
        "phonetic": "Эфэ́кто ту́нэль",
        "translation_ru": "Туннельное зрение",
        "definition_es": "Reducción del campo visual lateral a medida que aumenta la velocidad del vehículo.",
        "explanation_ru": "Сужение угла бокового зрения при высокой скорости: водитель видит только узкий коридор впереди.",
        "trap_warning": "На скорости 130 км/ч угол зрения сужается примерно до 30 градусов.",
        "example": "A mayor velocidad, menor ángulo de visión periférica."
    },
    {
        "id": "pas",
        "category": "Accidentes y Auxilio",
        "term_es": "Protocolo P.A.S.",
        "phonetic": "Протоко́ло П-А-С",
        "translation_ru": "Правило первой помощи PAS: Proteger, Avisar, Socorrer",
        "definition_es": "Pauta de actuación ante un siniestro vial: 1º Proteger la zona, 2º Avisar a emergencias (112), 3º Socorrer a los heridos.",
        "explanation_ru": "Железный порядок действий при ДТП: 1) Защитить место аварии (жилет, V-16, аварийка), 2) Вызвать 112, 3) Оказать помощь.",
        "trap_warning": "НЕЛЬЗЯ сразу бежать спасать пострадавших, не надев светоотражающий жилет и не обезопасив место! Сначала Proteger, потом Avisar, только потом Socorrer.",
        "example": "1º Proteger, 2º Avisar (112), 3º Socorrer."
    },
    {
        "id": "coincidir",
        "category": "Vocabulario Normativo",
        "term_es": "Coincidir",
        "phonetic": "Коинсиди́р",
        "translation_ru": "Совпадать, согласовываться",
        "definition_es": "Concurrir en un mismo valor, límite o condición dos o más elementos normativos o técnicos; concordar exactamente.",
        "explanation_ru": "Важнейший глагол в экзаменационных вопросах DGT: совпадение предписания знака с общим лимитом скорости (coincidir con el límite), совпадение параметров шин на одной оси (coincidir en medidas e índices) или совпадение номеров ТС с документами.",
        "trap_warning": "Частая орфографическая ловушка: пишется 'coincidir' (не путать с ошибочным 'coindicir'). Обратите внимание на управление: 'coincidir con' (совпадать с чем-то: con la señal, con el cambio de aceite) и 'coincidir en' (совпадать по признакам: en medidas, en índices).",
        "aliases": [
            "coincidir",
            "coincide",
            "coinciden",
            "coincidiendo",
            "coincida"
        ],
        "example": "Si el límite indicado por la señal coincide con la velocidad máxima de la vía, recuerda la prohibición de superarla."
    }
]

traps = [
    {
        "id": "trap_catchphrases",
        "topic": "Общие правила / Формулировки DGT",
        "title_es": "Trampa de las palabras absolutas: Siempre, Nunca, Únicamente",
        "title_ru": "Ловушка абсолютных слов: Всегда, Никогда, Только",
        "description": "В испанских тестах DGT варианты ответов, содержащие слова 'Siempre' (всегда), 'Nunca' (никогда), 'Únicamente' (исключительно), в 90% случаев являются НЕВЕРНЫМИ, потому что в ПДД Испании почти на каждое правило есть исключение ('salvo...').",
        "how_dgt_tricks": "Задают вопрос: '¿Está permitido adelantar por la derecha?' Вариант A: 'Nunca' (ловушка!). Правильный ответ: 'Como norma general no, pero sí en glorietas o vehículos que van a girar a la izquierda'.",
        "golden_rule": "Ищите варианты с оговорками: 'Por norma general...', 'Salvo que la señalización indique lo contrario', 'Sí, siempre que no cause peligro'."
    },
    {
        "id": "trap_ciclomotor_motor",
        "topic": "Tema 0: Definiciones",
        "title_es": "¿Es el ciclomotor un vehículo de motor?",
        "title_ru": "Является ли мопед 'vehículo de motor'?",
        "description": "Классическая ловушка для новичков. У мопеда есть мотор, но по закону DGT он НЕ считается vehículo de motor.",
        "how_dgt_tricks": "Знак 'Запрещено движение ТС с двигателем' (круг с легковой машиной или силуэтом авто). Ученик думает: 'Мопед с мотором, значит ему нельзя'. На самом деле мопеду МОЖНО!",
        "golden_rule": "Vehículos de motor = Автомобили (turismo, camión, moto) + Специальные самоходные машины. Мопеды, трамваи и самокаты — НЕ vehículos de motor."
    },
    {
        "id": "trap_child_seating",
        "topic": "Tema 2: Personas y carga",
        "title_es": "Niños en asiento delantero (1,35 metros)",
        "title_ru": "Дети на переднем сиденье (порог 135 см)",
        "description": "Дети ростом <= 135 см ОБЯЗАНЫ ехать на заднем сиденье в детском кресле.",
        "how_dgt_tricks": "DGT спрашивает: 'Может ли ребенок 10 лет ростом 140 см ехать спереди?' Ответ: ДА! Критерий — не возраст, а РОСТ (> 1,35 м)!",
        "golden_rule": "Критерий DGT: 1,35 метра. Выше 1,35 м — можно спереди со штатным ремнем. Ниже 1,35 м — только сзади, кроме 3 исключений (нет задних сидений, они заняты другими детьми в креслах, невозможно установить кресло)."
    },
    {
        "id": "trap_urban_lanes",
        "topic": "Tema 4: Uso de carriles",
        "title_es": "Carriles en poblado vs fuera de poblado",
        "title_ru": "Выбор полосы в городе vs на трассе",
        "description": "Правила выбора полосы кардинально противоположны в городе и за городом.",
        "how_dgt_tricks": "За городом (fuera de poblado): ВСЕГДА по крайней правой полосе, левые — только для обгона. В городе (en poblado) с разметкой: по той полосе, которая лучше подходит для маршрута (el que mejor convenga a su destino).",
        "golden_rule": "Вне города = Держись справа! В городе с полосами = Выбирай любую удобную для своего поворота."
    },
    {
        "id": "trap_speed_urban",
        "topic": "Tema 5: Velocidad",
        "title_es": "Límites en vías urbanas (20, 30, 50 km/h)",
        "title_ru": "Скоростные лимиты в городе (20, 30, 50 км/ч)",
        "description": "С мая 2021 года в городах Испании базовый лимит НЕ 50, а 30 км/ч для большинства улиц!",
        "how_dgt_tricks": "1 полоса в каждом направлении (или улица в одну полосу) = 30 км/ч. Улица с единой платформой (тротуар и проезжая часть на одном уровне, без бордюра) = 20 км/ч. 2 и более полос в одном направлении = 50 км/ч.",
        "golden_rule": "Формула 20-30-50: Без бордюра = 20. Один ряд = 30. Два и более рядов в сторону = 50."
    },
    {
        "id": "trap_roundabout_exit",
        "topic": "Tema 6: Intersecciones",
        "title_es": "Salida de la glorieta",
        "title_ru": "Выезд с кругового перекрестка (гбрьета)",
        "description": "Самая популярная ошибка и в тестах, и на практике вождения в Испании.",
        "how_dgt_tricks": "Вопрос: 'Можно ли съехать с круга со второй (внутренней) полосы, если никому не мешаешь?' Ответ: КАТЕГОРИЧЕСКИ НЕТ! Съезд ТОЛЬКО с внешнего (правого) кольца.",
        "golden_rule": "Въезжать на круг можно с любой полосы. Съезжать с круга — ИСКЛЮЧИТЕЛЬНО с крайней правой полосы! Если не успел перестроиться — иди на второй круг."
    },
    {
        "id": "trap_narrow_slope",
        "topic": "Tema 6: Tramos de gran pendiente",
        "title_es": "Estrechamiento en pendiente (mínimo 7%)",
        "title_ru": "Разъезд на узком уклоне (от 7%)",
        "description": "Кто кому уступает, когда на узкой горной дороге помещается только одна машина?",
        "how_dgt_tricks": "Уступает ТОТ, КТО СПУСКАЕТСЯ (el que baja), приоритет у того, кто поднимается (el que sube), ЕСЛИ только у поднимающегося нет специального кармана (apartadero).",
        "golden_rule": "Мнемоника: 'Подниматься тяжелее — ему зеленый свет! Спускающийся тормозит и сдает назад'."
    },
    {
        "id": "trap_reversing",
        "topic": "Tema 7: Maniobras",
        "title_es": "Marcha hacia atrás: Límites y prohibiciones",
        "title_ru": "Движение задним ходом: 15 метров и тупики",
        "description": "Задний ход в Испании строго ограничен законодательством.",
        "how_dgt_tricks": "Вопрос: 'Сколько метров можно проехать задним ходом при парковке?' Ответ: МАКСИМУМ 15 метров, и ЗАПРЕЩЕНО выезжать задом на перекресток! Исключение: когда заехал в тупик и невозможно развернуться.",
        "golden_rule": "Задний ход = макс. 15 метров, не выезжая на перекресток. На автострадах/автовиях задний ход ЗАПРЕЩЕН ВСЕГДА."
    },
    {
        "id": "trap_rear_fog_light",
        "topic": "Tema 8: Alumbrado",
        "title_es": "Luz antiniebla trasera: Cuándo está prohibida",
        "title_ru": "Задний противотуманный фонарь: запрет при обычном дожде",
        "description": "Задняя противотуманка слепит водителей сзади, поэтому DGT жестоко штрафует за ее неверное использование.",
        "how_dgt_tricks": "Вопрос: 'Идет дождь (llueve). Обязан ли водитель включить заднюю противотуманку?' Ответ: НЕТ, ЗАПРЕЩЕНО! Задний фонарь включают ТОЛЬКО при ОЧЕНЬ сильном ливне ('lluvia muy intensa') или густом тумане ('niebla espesa').",
        "golden_rule": "Передние противотуманки — по желанию при любом тумане/дожде. Задняя противотуманка — ТОЛЬКО при экстремальных условиях ('MUY intensa', 'espesa')."
    },
    {
        "id": "trap_signal_priority",
        "topic": "Tema 9: Señales",
        "title_es": "Jerarquía de las señales",
        "title_ru": "Иерархия дорожных сигналов в Испании",
        "description": "При противоречии сигналов действует жесткая 5-ступенчатая лестница приоритета.",
        "how_dgt_tricks": "Светофор зеленый, но регулировщик показывает 'стоп' (рука поднята вверх). Что делать? СТОЯТЬ! Регулировщик выше всех.",
        "golden_rule": "Иерархия: 1) Agentes (полиция) > 2) Balizamiento (конусы/ремонт) > 3) Semáforos (светофоры) > 4) Verticales (знаки) > 5) Marcas viales (разметка). Если два знака одного уровня противоречат — побеждает САМЫЙ СТРОГИЙ (más restrictiva)!"
    },
    {
        "id": "trap_novice_alcohol_points",
        "topic": "Tema 10: Documentación y Puntos",
        "title_es": "Conductor novel: Placa L, Alcohol y Puntos",
        "title_ru": "Водитель-новичок (Novel): табличка L, алкоголь и баллы",
        "description": "Три разных срока, которые постоянно путают в тестах!",
        "how_dgt_tricks": "Табличка 'L': ровно 1 ГОД на заднем стекле слева. Пониженный алкоголь (0.15 мг/л): 2 ГОДА! Начальные баллы: 8 баллов (через 2 года без нарушений станет 12, затем до 15).",
        "golden_rule": "Мнемоника: 'L' = 1 год. Алкоголь 0.15 = 2 года. Стартовые баллы = 8 (не 12!)."
    },
    {
        "id": "trap_pas_order",
        "topic": "Tema 11: Accidentes",
        "title_es": "Orden de actuación en accidente: P.A.S.",
        "title_ru": "Порядок действий при аварии: PAS",
        "description": "Запомните последовательность спасения жизни и правила безопасности.",
        "how_dgt_tricks": "Вопрос: 'Вы первый прибыли на место ДТП. Что вы сделаете первым делом?' Вариант A: 'Вытащить раненого' (Грубейшая ошибка!). Правильный ответ: 'Proteger' — надеть светоотражающий жилет, выставить знак V-16, заглушить мотор.",
        "golden_rule": "P = Proteger (защитить себя и других), A = Avisar (позвонить 112), S = Socorrer (помочь, НЕ снимая шлем с мотоциклиста и НЕ давая воду раненому)."
    }
]

os.makedirs('data', exist_ok=True)

with open('data/glossary.json', 'w', encoding='utf-8') as f:
    json.dump(glossary, f, ensure_ascii=False, indent=2)

with open('data/dgt_traps.json', 'w', encoding='utf-8') as f:
    json.dump(traps, f, ensure_ascii=False, indent=2)

print(f"Saved {len(glossary)} glossary terms to data/glossary.json")
print(f"Saved {len(traps)} DGT traps to data/dgt_traps.json")
