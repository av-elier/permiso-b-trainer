// Complete Generator for Tema 10: Documentos, mandos y permiso por puntos
// Rules (38 statements) + Quiz Bank (38 questions) + Verification & JSON output

const fs = require('fs');
const path = require('path');

const rules = [
  // SECCIÓN 1: PERMISOS DE CONDUCCIÓN Y SUS CLASES
  {
    id: "T10_S01",
    section_num: 1,
    section_title_es: "1. Permiso de conducción de la clase B: Vehículos autorizados y remolques",
    section_title_ru: "1. Водительское удостоверение категории B: Разрешенные ТС и прицепы",
    source_text_es: "El permiso de conducción de la clase B autoriza a conducir automóviles cuya masa máxima autorizada (MMA) no exceda de 3.500 kg y cuyo número de asientos, incluido el del conductor, no exceda de nueve. Con dicho permiso se puede llevar enganchado un remolque ligero (MMA no superior a 750 kg) en todo caso, o un remolque no ligero (MMA superior a 750 kg) siempre que la MMA del conjunto no sobrepase los 3.500 kg. Para conjuntos de hasta 4.250 kg con remolque no ligero se requiere la autorización B-96.",
    translation_ru: "Водительское удостоверение категории B дает право управлять автомобилями, чья разрешенная максимальная масса (MMA) не превышает 3500 кг, а число сидячих мест, включая место водителя, не превышает девяти. С категорией B разрешается буксировать легкий прицеп (MMA до 750 кг) в любом случае (общая масса автопоезда до 4250 кг), либо прицеп тяжелее 750 кг при условии, что общая разрешенная масса автопоезда не превышает 3500 кг. Для автопоездов массой до 4250 кг с тяжелым прицепом требуется специальная отметка B-96.",
    linguistic_breakdown: {
      syntax_pattern: "Delimitación técnico-jurídica acumulativa de masa y plazas con escala asociativa de arrastre ('autoriza a conducir automóviles cuya MMA no exceda de 3.500 kg y plazas no exceda de nueve... remolque ligero en todo caso... remolque no ligero si el conjunto no sobrepasa 3.500 kg...').",
      deontic_modality: "HABILITACIÓN REGLAMENTARIA TAXATIVA Y LÍMITES DE MASA",
      modality_marker: "autoriza a conducir, no exceda de 3.500 kg, no sobrepase los 3.500 kg, se requiere autorización",
      subject_target: "Titulares del permiso de conducción de la clase B",
      scope_categories: ["Permiso B", "MMA 3.500 kg", "9 plazas", "Remolque ligero", "Autorización B-96"],
      action_predicate: "Conducción legal de turismos, furgonetas y combinaciones vehiculares homologadas",
      conditions_exceptions: "Conducir un conjunto de más de 3.500 kg con remolque pesado sin la autorización B-96 o permiso B+E constituye infracción muy grave",
      legal_consequences: "Conducir un vehículo que supere las características del permiso se sanciona con multa de 500€ y pérdida de 4 puntos"
    },
    key_vocabulary: [
      { term: "masa máxima autorizada (MMA)", pos: "locución registral", translation_ru: "разрешенная максимальная масса (MMA)", note: "Паспортный предел массы ТС с грузом" },
      { term: "remolque ligero (hasta 750 kg)", pos: "sustantivo + adjetivo", translation_ru: "легкий прицеп (до 750 кг)", note: "Не требует отдельной категории" },
      { term: "autorización B-96", pos: "sustantivo + código", translation_ru: "разрешение B-96 (код 96)", note: "Автопоезд с тяжелым прицепом от 3500 до 4250 кг" }
    ]
  },
  {
    id: "T10_S02",
    section_num: 1,
    section_title_es: "1. Conducción de motocicletas con el permiso B: Requisito de antigüedad de 3 años",
    section_title_ru: "1. Управление мотоциклами с правами категории B: Стаж 3 года только в Испании",
    source_text_es: "El permiso de la clase B con una antigüedad superior a tres años autoriza a conducir, exclusivamente dentro del territorio nacional español, las motocicletas cuya conducción autoriza el permiso de la clase A1 (cilindrada máxima de 125 cm³, potencia máxima de 11 kW y una relación potencia/peso máxima de 0,1 kW/kg).",
    translation_ru: "Водительское удостоверение категории B со стажем более трех лет разрешает управлять исключительно на территории Испании мотоциклами, на которые дает право категория A1 (с максимальным рабочим объемом двигателя до 125 куб. см, максимальной мощностью до 11 кВт и соотношением мощность/вес не более 0,1 кВт/кг).",
    linguistic_breakdown: {
      syntax_pattern: "Habilitación legal diferida por cómputo temporal y delimitación territorial exclusiva ('con una antigüedad superior a tres años autoriza a conducir, exclusivamente dentro del territorio nacional... motocicletas de la clase A1').",
      deontic_modality: "HABILITACIÓN CONDICIONAL DIFERIDA Y RESTRICCIÓN TERRITORIAL",
      modality_marker: "con antigüedad superior a tres años autoriza, exclusivamente dentro del territorio nacional",
      subject_target: "Conductores con permiso B de más de 3 años de experiencia",
      scope_categories: ["Permiso B", "Motos 125 cc (A1)", "3 años de antigüedad", "Solo en España"],
      action_predicate: "Conducción de motocicletas ligeras sin necesidad de examen de moto",
      conditions_exceptions: "Esta equivalencia NO es válida fuera de España (por ejemplo en Francia o Portugal) salvo que la legislación de dicho país lo reconozca expresamente",
      legal_consequences: "Conducir una motocicleta de 125 cc con menos de 3 años de permiso B equivale a conducir sin permiso de moto (500€ y 4 puntos)"
    },
    key_vocabulary: [
      { term: "antigüedad superior a tres años", pos: "locución temporal", translation_ru: "стаж вождения свыше трех лет", note: "Обязательное условие для езды на 125 cc с правами B" },
      { term: "territorio nacional español", pos: "sustantivo + adjetivos", translation_ru: "национальная территория Испании", note: "Правило действует ТОЛЬКО внутри Испании!" },
      { term: "motocicletas clase A1 (125 cc / 11 kW)", pos: "locución técnica", translation_ru: "легкие мотоциклы класса A1", note: "До 125 куб. см и 11 кВт мощности" }
    ]
  },
  {
    id: "T10_S03",
    section_num: 1,
    section_title_es: "1. Permisos para vehículos de dos ruedas: AM, A1, A2 y A",
    section_title_ru: "1. Категории прав для двухколесного транспорта: AM, A1, A2 и A",
    source_text_es: "Para conducir vehículos de dos ruedas se establecen las siguientes edades y permisos: el permiso AM (a partir de los 15 años) autoriza a conducir ciclomotores; el permiso A1 (a los 16 años) autoriza motocicletas de hasta 125 cm³ y 11 kW; el permiso A2 (a los 18 años) autoriza motocicletas con una potencia máxima de 35 kW; y el permiso de la clase A (a los 20 años cumplidos) autoriza a conducir motocicletas de cualquier potencia, exigiendo ser titular previo del permiso A2 con al menos dos años de antigüedad y superar un curso de formación.",
    translation_ru: "Для управления двухколесным транспортом установлены следующие возрастные пороги и категории: категория AM (с 15 лет) дает право на управление мопедами; категория A1 (с 16 лет) — мотоциклами объемом до 125 куб. см и мощностью до 11 кВт; категория A2 (с 18 лет) — мотоциклами мощностью до 35 кВт; категория A (с 20 лет) разрешает управлять мотоциклами любой мощности, требуя наличия категории A2 со стажем не менее двух лет и прохождения специального обучающего курса.",
    linguistic_breakdown: {
      syntax_pattern: "Escala escalonada de habilitación progresiva etaria y experiencial ('el permiso AM a los 15 años... A1 a los 16... A2 a los 18... el permiso A a los 20 exigiendo ser titular previo de A2 al menos dos años').",
      deontic_modality: "RÉGIMEN ESCALONADO DE ACCESO VEHICULAR",
      modality_marker: "autoriza a conducir, exigiendo ser titular previo con al menos dos años de antigüedad",
      subject_target: "Aspirantes y conductores de vehículos de dos ruedas",
      scope_categories: ["Permisos AM, A1, A2, A", "Edades mínimas", "Potencia", "Progresión escalonada"],
      action_predicate: "Obtención de la licencia acorde a la cilindrada y potencia",
      conditions_exceptions: "Para conducir triciclos de motor cuya potencia máxima exceda de 15 kW con el permiso A o B se exige haber cumplido los 21 años",
      legal_consequences: "Conducir una motocicleta de potencia superior a la autorizada por el permiso que se posee acarrea 500€ de multa y 4 puntos"
    },
    key_vocabulary: [
      { term: "permiso AM (ciclomotores)", pos: "código + sustantivo", translation_ru: "категория AM (мопеды с 15 лет)", note: "Скорость до 45 км/ч, объем до 50 см³" },
      { term: "permiso A2 (hasta 35 kW)", pos: "código + locución", translation_ru: "категория A2 (мотоциклы до 35 кВт с 18 лет)", note: "Средние мотоциклы" },
      { term: "dos años de antigüedad en el A2", pos: "locución temporal", translation_ru: "два года стажа с категорией A2", note: "Обязательное условие для перехода на полную категорию A" }
    ]
  },
  {
    id: "T10_S04",
    section_num: 1,
    section_title_es: "1. Vigencia temporal y prórroga del permiso de la clase B",
    section_title_ru: "1. Срок действия и продление водительского удостоверения категории B",
    source_text_es: "Los permisos de conducción de las clases B y A tienen un período de vigencia ordinario de diez años hasta que su titular cumpla los 65 años de edad. A partir de los 65 años, la vigencia se reduce a cinco años. La vigencia del permiso está condicionada a que su titular mantenga las aptitudes psicofísicas requeridas, pudiendo renovarse sin necesidad de repetir los exámenes teóricos o prácticos.",
    translation_ru: "Водительские удостоверения категорий B и A имеют стандартный срок действия десять лет до достижения водителем 65-летнего возраста. После 65 лет срок действия сокращается до пяти лет. Действие прав обусловлено сохранением водителем требуемых психофизических способностей, и удостоверение продлевается без повторной сдачи теоретических или практических экзаменов.",
    linguistic_breakdown: {
      syntax_pattern: "Régimen de caducidad temporal con bifurcación cronológica por edad y cláusula de aptitud médica ('tienen un período de vigencia ordinario de diez años hasta los 65 años... a partir de los 65 años se reduce a cinco años... condicionada a que mantenga las aptitudes psicofísicas').",
      deontic_modality: "CADUCIDAD TEMPORAL PERIÓDICA CON RENOVACIÓN CONDICIONADA",
      modality_marker: "tienen período de vigencia de diez años, a partir de los 65 se reduce a cinco años, pudiendo renovarse",
      subject_target: "Todos los titulares de permisos de conducción del grupo 1 (B, A)",
      scope_categories: ["Vigencia del permiso", "10 años", "5 años tras los 65", "Reconocimiento psicotécnico"],
      action_predicate: "Tramitación de la renovación médica periódica antes de la fecha de caducidad",
      conditions_exceptions: "El plazo de vigencia puede reducirse individualmente si en el reconocimiento psicofísico se detecta una enfermedad progresiva",
      legal_consequences: "Conducir con el permiso caducado constituye infracción grave sancionada con 200€ de multa (sin pérdida de puntos)"
    },
    key_vocabulary: [
      { term: "período de vigencia ordinario (10 años)", pos: "locución nominal", translation_ru: "стандартный срок действия (10 лет)", note: "До достижения 65-летнего возраста" },
      { term: "a partir de los 65 años (5 años)", pos: "locución temporal", translation_ru: "после 65 лет (каждые 5 лет)", note: "Учащенный медицинский контроль" },
      { term: "aptitudes psicofísicas", pos: "sustantivo + adjetivo", translation_ru: "психофизические способности (психотест)", note: "Медицинская комиссия для продления прав" }
    ]
  },
  {
    id: "T10_S05",
    section_num: 1,
    section_title_es: "1. Infracciones por conducir con permiso caducado frente a carecer de permiso",
    section_title_ru: "1. Правовые последствия: Езда с просроченными правами против езды без прав",
    source_text_es: "Conducir un vehículo con el permiso de conducción caducado es una infracción grave castigada con una sanción económica de 200 euros, pero no conlleva pérdida de puntos ni exige volver a examinarse. Por el contrario, conducir sin haber obtenido nunca un permiso de conducción constituye un delito tipificado en el Código Penal (art. 384), sancionado con penas de prisión, multa judicial o trabajos en beneficio de la comunidad.",
    translation_ru: "Управление транспортным средством с просроченным водительским удостоверением является серьезным административным правонарушением (infracción grave), наказываемым штрафом 200 евро, но не влечет за собой снятия баллов и не требует пересдачи экзаменов. Напротив, управление ТС лицом, никогда не получавшим водительских прав, является уголовным преступлением по ст. 384 Уголовного кодекса Испании, наказываемым лишением свободы, судебным штрафом или общественными работами.",
    linguistic_breakdown: {
      syntax_pattern: "Contraste normativo categórico entre ilícito administrativo por caducidad formal e ilícito penal por ausencia de título habilitante ('Conducir con permiso caducado es una infracción grave de 200 euros... Por el contrario, conducir sin haber obtenido nunca permiso constituye un delito en el Código Penal').",
      deontic_modality: "SANCIONABILIDAD ADMINISTRATIVA FRENTE A TIPIFICACIÓN PENAL",
      modality_marker: "es una infracción grave sancionada con 200 euros, constituye un delito en el Código Penal",
      subject_target: "Conductores con título vencido frente a personas sin título administrativo",
      scope_categories: ["Permiso caducado", "Delito penal art. 384 CP", "Multa 200€", "Diferencia legal crucial"],
      action_predicate: "Distinción entre falta de vigencia temporal y carencia absoluta de habilitación",
      conditions_exceptions: "El permiso caducado no se pierde nunca: puede renovarse en cualquier momento pasando el reconocimiento psicotécnico",
      legal_consequences: "Conducir sin haber obtenido nunca carné conlleva antecedentes penales y penas de 3 a 6 meses de prisión"
    },
    key_vocabulary: [
      { term: "permiso caducado (infracción grave)", pos: "sustantivo + adjetivo", translation_ru: "просроченное удостоверение (штраф 200€)", note: "Административный штраф без потери баллов" },
      { term: "delito penal (artículo 384 CP)", pos: "locución jurídica", translation_ru: "уголовное преступление (ст. 384 УК)", note: "Езда вообще без получения водительских прав" },
      { term: "penas de prisión o trabajos comunitarios", pos: "sustantivo coordinado", translation_ru: "тюремное заключение или общественные работы", note: "Уголовное наказание за езду без прав" }
    ]
  },

  // SECCIÓN 2: CONDUCTORES NOVELES Y PLACA L
  {
    id: "T10_S06",
    section_num: 2,
    section_title_es: "2. Concepto legal de conductor novel y cómputo de la condición",
    section_title_ru: "2. Юридическое понятие водителя-новичка (novel) и срок статуса",
    source_text_es: "Se considera conductor novel a la persona que obtiene por primera vez un permiso de conducción. La condición de conductor novel tiene una duración legal de exactamente un año, a contar desde el día siguiente a la fecha de expedición del primer permiso de conducción obtenido. Si una persona obtiene el permiso B teniendo ya una antigüedad de un año o más en el permiso A1, no tendrá la consideración de conductor novel para el permiso B.",
    translation_ru: "Водителем-новичком (conductor novel) признается лицо, впервые получившее водительское удостоверение. Статус водителя-новичка имеет установленную законом продолжительность ровно один год, исчисляемый со следующего дня после выдачи первого полученного водительского удостоверения. Если водитель получает права категории B, уже имея стаж один год или более по категории A1, он не считается новичком при вождении легкового автомобиля.",
    linguistic_breakdown: {
      syntax_pattern: "Definición estatuaria temporal con regla de cómputo previo de títulos equivalentes ('Se considera conductor novel a la persona que obtiene por primera vez... tiene una duración legal de exactamente un año... Si obtiene el permiso B teniendo antigüedad de un año en A1, no tendrá consideración de novel').",
      deontic_modality: "ESTATUTO JURÍDICO TEMPORAL DE NOVEL",
      modality_marker: "se considera conductor novel, tiene una duración legal de exactamente un año, no tendrá la consideración",
      subject_target: "Personas que acceden por primera vez al censo de conductores",
      scope_categories: ["Conductor novel", "Duración de 1 año", "Cómputo de permisos previos", "Permiso A1 a B"],
      action_predicate: "Aplicación de las obligaciones formales y cautelares de novel",
      conditions_exceptions: "Haber sido titular de una licencia de conducción (ej. vehículos agrícolas) NO convalida la antigüedad: se sigue siendo novel al sacar el permiso B",
      legal_consequences: "No computar la antigüedad previa puede llevar a sanción improcedente que debe ser recurrida"
    },
    key_vocabulary: [
      { term: "conductor novel", pos: "sustantivo + adjetivo", translation_ru: "водитель-новичок (первый год стажа)", note: "Обладает специальными обязательствами" },
      { term: "duración de exactamente un año", pos: "locución temporal", translation_ru: "продолжительность ровно один год", note: "Срок ношения знака L на автомобиле" },
      { term: "antigüedad previa en otro permiso", pos: "sustantivo + locución", translation_ru: "предшествующий стаж по другой категории", note: "Засчитывается стаж категории A1, но не лицензии" }
    ]
  },
  {
    id: "T10_S07",
    section_num: 2,
    section_title_es: "2. Placa L (Señal V-13): Ubicación, dimensiones y obligatoriedad",
    section_title_ru: "2. Знак L (Сигнал V-13): Размещение, характеристики и обязательность",
    source_text_es: "Los conductores noveles están obligados a advertir su condición llevando colocada en el vehículo la señal V-13 (placa rectangular con la letra 'L' en color blanco sobre fondo verde reflectante). Dicha placa deberá estar colocada obligatoriamente en la parte posterior izquierda del vehículo, en un lugar visible. En las motocicletas, ciclomotores y vehículos para personas de movilidad reducida podrá colocarse en cualquier sitio visible de la parte posterior.",
    translation_ru: "Водители-новички обязаны обозначать свой статус размещением на автомобиле знака V-13 (прямоугольная табличка с белой буквой «L» на зеленом светоотражающем фоне). Эта табличка должна быть обязательно установлена в левой задней части автомобиля на видимом месте. На мотоциклах, мопедах и инвалидных колясках знак может крепиться в любом видимом месте сзади.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato de balizamiento identificativo vehicular con precisión morfológica y posicional ('están obligados a advertir su condición llevando la señal V-13... deberá estar colocada obligatoriamente en la parte posterior izquierda...').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE SEÑALIZACIÓN IDENTIFICATIVA",
      modality_marker: "están obligados a advertir, deberá estar colocada obligatoriamente en la parte posterior izquierda",
      subject_target: "Conductores durante su primer año de vigencia del carné",
      scope_categories: ["Señal V-13", "Placa L", "Parte posterior izquierda", "Fondo verde letra blanca"],
      action_predicate: "Fijación visible del distintivo reglamentario en la luneta o carrocería",
      conditions_exceptions: "Circular con la placa L cuando ya ha transcurrido más de un año desde la obtención del permiso constituye infracción leve sancionada con 80€",
      legal_consequences: "No llevar la placa L siendo novel se sanciona con multa de 100€ (sin pérdida de puntos)"
    },
    key_vocabulary: [
      { term: "señal V-13 (placa L)", pos: "código + sustantivo", translation_ru: "знак V-13 (зеленая табличка с буквой L)", note: "Обозначает водителя-новичка" },
      { term: "parte posterior izquierda", pos: "locución locativa", translation_ru: "левая задняя часть автомобиля", note: "Единственное правильное место крепления знака L на машине" },
      { term: "fondo verde reflectante", pos: "sustantivo + adjetivos", translation_ru: "зеленый светоотражающий фон", note: "Характерный цвет официального знака DGT" }
    ]
  },
  {
    id: "T10_S08",
    section_num: 2,
    section_title_es: "2. Tasa de alcoholemia para noveles y menores: 2 años al 0,15 mg/l y Tasa Cero",
    section_title_ru: "2. Допустимый уровень алкоголя для новичков и несовершеннолетних: 0,15 мг/л и Таса Серо",
    source_text_es: "Durante los dos primeros años desde la obtención del primer permiso de conducción, los conductores tienen fijada una tasa máxima de alcoholemia reducida de 0,15 miligramos de alcohol por litro de aire espirado (o 0,30 gramos por litro de sangre). Esta limitación de alcohol dura DOS años (a diferencia de la placa L que solo dura uno). Asimismo, para todos los conductores menores de edad rige la Tasa Cero (estrictamente 0,0 mg/l de alcohol en aire y sangre).",
    translation_ru: "В течение первых двух лет с момента получения первого водительского удостоверения для водителей установлен пониженный лимит алкоголя: максимум 0,15 мг алкоголя на литр выдыхаемого воздуха (или 0,30 г/л в крови). Данное алкогольное ограничение действует ДВА года (в отличие от знака L, который носится только один год!). Кроме того, для всех несовершеннолетних водителей действует норма «Tasa Cero» — строго 0,0 мг/л алкоголя в воздухе и крови.",
    linguistic_breakdown: {
      syntax_pattern: "Precepto toxicológico dual con asimetría temporal respecto a la señalización visual e interdicción absoluta etaria ('Durante los dos primeros años... tasa máxima de 0,15 mg/l en aire... dura dos años... para menores rige Tasa Cero estrictamente 0,0').",
      deontic_modality: "PROHIBICIÓN ESTRICTA DE ALCOHOLEMIA CON LIMITACIÓN TEMPORAL AMPLIADA",
      modality_marker: "tienen fijada una tasa máxima de 0,15 mg/l, dura dos años, rige la Tasa Cero estrictamente 0,0",
      subject_target: "Conductores en sus dos primeros años de permiso y menores de edad",
      scope_categories: ["Alcoholemia noveles", "0,15 mg/l aire", "Dos años de duración", "Tasa Cero menores (0,0)"],
      action_predicate: "Abstención total o respeto riguroso de los umbrales fisiológicos reducidos",
      conditions_exceptions: "La tasa de 0,15 mg/l dura 2 años completos, aunque la placa L se retire al cumplir el 1er año",
      legal_consequences: "Superar la tasa de 0,15 mg/l siendo novel acarrea multa de 500€ a 1.000€ y retirada de 4 a 6 puntos"
    },
    key_vocabulary: [
      { term: "0,15 mg/l en aire espirado", pos: "locución métrica", translation_ru: "0,15 мг/л в выдыхаемом воздухе", note: "Лимит алкоголя для новичков (0,30 г/л в крови)" },
      { term: "dos primeros años de permiso", pos: "locución temporal", translation_ru: "первые два года стажа", note: "Ловушка DGT: алкогольный лимит 2 года, а знак L — 1 год!" },
      { term: "Tasa Cero (0,0)", pos: "sustantivo + adjetivo", translation_ru: "нулевая норма (Tasa Cero)", note: "Строго 0,0 для всех водителей младше 18 лет" }
    ]
  },
  {
    id: "T10_S09",
    section_num: 2,
    section_title_es: "2. Límites de velocidad para conductores noveles: Identidad con el régimen general",
    section_title_ru: "2. Скоростные лимиты для новичков: Полное совпадение с общими правилами",
    source_text_es: "Los conductores noveles están sujetos exactamente a los mismos límites genéricos de velocidad máxima que el resto de los conductores experimentados (120 km/h en autopistas y autovías, 90 km/h en carreteras convencionales y 50/30/20 km/h en vías urbanas), no existiendo ya ninguna limitación especial de velocidad máxima reducida por el hecho de ser novel.",
    translation_ru: "Водители-новички подчиняются точно таким же общим ограничениям максимальной скорости, как и опытные водители (120 км/ч на автомагистралях и автовиях, 90 км/ч на обычных загородных трассах и 50/30/20 км/ч на городских улицах); какого-либо специального сниженного скоростного лимита для новичков в действующем законодательстве Испании больше не существует.",
    linguistic_breakdown: {
      syntax_pattern: "Equiparación cinética general con abrogación expresa de restricciones pretéritas ('están sujetos exactamente a los mismos límites genéricos... no existiendo ya ninguna limitación especial reducida').",
      deontic_modality: "EQUIPARACIÓN TAXATIVA DE VELOCIDAD MÁXIMA",
      modality_marker: "están sujetos exactamente a los mismos límites, no existiendo ya ninguna limitación especial",
      subject_target: "Todos los conductores noveles",
      scope_categories: ["Velocidad de noveles", "120 km/h autopista", "Eliminación del límite antiguo de 80 km/h"],
      action_predicate: "Conducción a la velocidad del flujo de la vía sin superar límites generales",
      conditions_exceptions: "El antiguo límite de 80 km/h para noveles fue derogado hace años; responder 80 km/h en el examen es un error grave",
      legal_consequences: "Los excesos de velocidad se sancionan según el cuadro general común a todos los conductores"
    },
    key_vocabulary: [
      { term: "mismos límites genéricos", pos: "adjetivo + sustantivo", translation_ru: "такие же общие скоростные ограничения", note: "У новичков нет отдельного ограничения скорости" },
      { term: "derogación del límite de 80 km/h", pos: "sustantivo + locución", translation_ru: "отмена старого лимита 80 км/ч", note: "Ловушка устаревших учебников" },
      { term: "flujo ordinario del tráfico", pos: "sustantivo + locución", translation_ru: "обычный скоростной режим потока", note: "Движение со скоростью трассы" }
    ]
  },

  // SECCIÓN 3: PERMISO POR PUNTOS (SALDO INICIAL Y BONIFICACIONES)
  {
    id: "T10_S10",
    section_num: 3,
    section_title_es: "3. Saldo inicial de puntos: 8 puntos para noveles y paso automático a 12",
    section_title_ru: "3. Начальный баланс баллов: 8 баллов для новичков и автоматический переход на 12",
    source_text_es: "Como norma general, los conductores noveles inician su permiso de conducción con un saldo de 8 puntos. Asimismo, quienes obtengan un nuevo permiso de conducción tras haber perdido la totalidad de los puntos también partirán con un saldo inicial de 8 puntos. Si durante un período de dos años continuados no se comete ninguna infracción que conlleve pérdida de puntos, el saldo pasa automáticamente de 8 a 12 puntos.",
    translation_ru: "По общему правилу, водители-новички начинают вождение со стартовым балансом 8 баллов. Точно так же лица, получающие новые права после полной утраты всех баллов, начинают со стартового баланса 8 баллов. Если в течение двух лет подряд водитель не совершает ни одного правонарушения, влекущего снятие баллов, его баланс автоматически увеличивается с 8 до 12 баллов.",
    linguistic_breakdown: {
      syntax_pattern: "Asignación cuantitativa inicial condicionada con progresión automática bienal ('inician con un saldo de 8 puntos... quienes obtengan nuevo permiso tras perder todos también partirán con 8... si en dos años no comete infracción pasa de 8 a 12 puntos').",
      deontic_modality: "ASIGNACIÓN LEGAL Y REGLA DE BONIFICACIÓN BIENAL",
      modality_marker: "inician con un saldo de 8 puntos, pasa automáticamente de 8 a 12 puntos",
      subject_target: "Conductores nóveles y conductores rehabilitados tras pérdida de vigencia",
      scope_categories: ["Saldo inicial de 8 puntos", "Paso a 12 puntos", "2 años sin infracciones"],
      action_predicate: "Mantenimiento del expediente limpio de sanciones para acceder al cupo estándar",
      conditions_exceptions: "Los conductores experimentados que ya tenían un permiso previo no empiezan con 8, sino con 12 puntos al obtener el B",
      legal_consequences: "Perder los 8 puntos iniciales antes de los 2 años impide acceder al tramo de 12 puntos y provoca la pérdida del permiso"
    },
    key_vocabulary: [
      { term: "saldo inicial de 8 puntos", pos: "sustantivo + locución", translation_ru: "начальный баланс 8 баллов", note: "Старт для новичков и после лишения" },
      { term: "dos años sin infracciones", pos: "locución temporal", translation_ru: "два года без правонарушений", note: "Срок перехода с 8 на 12 баллов" },
      { term: "saldo estándar de 12 puntos", pos: "sustantivo + locución", translation_ru: "стандартный баланс 12 баллов", note: "Основной уровень баллов опытного водителя" }
    ]
  },
  {
    id: "T10_S11",
    section_num: 3,
    section_title_es: "3. Progresión y bonificación máxima del saldo de puntos: Hasta 15 puntos",
    section_title_ru: "3. Прогрессия и максимальный баланс баллов: Накопление до 15 баллов",
    source_text_es: "Los conductores que mantengan los 12 puntos durante tres años consecutivos sin cometer ninguna infracción que reste puntos recibirán una bonificación de dos puntos adicionales, alcanzando 14 puntos. Si transcurren otros tres años más sin cometer infracciones con detracción de puntos, recibirán un punto más, alcanzando el máximo absoluto legal permitido por la ley, que es de 15 puntos.",
    translation_ru: "Водители, сохраняющие 12 баллов на протяжении трех лет подряд без нарушений с вычетом баллов, получают бонус в размере двух дополнительных баллов, достигая 14 баллов. Если проходит еще три года без нарушений с потерей баллов, начисляется еще один балл, в результате чего достигается установленный законом абсолютный максимум — 15 баллов.",
    linguistic_breakdown: {
      syntax_pattern: "Régimen premial trienal escalonado con techo absoluto tasado ('mantengan 12 puntos durante tres años recibirán dos puntos alcanzando 14... transcurren otros tres años recibirán un punto más, alcanzando el máximo de 15 puntos').",
      deontic_modality: "SISTEMA PREMIAL DE BONIFICACIÓN PROGRESIVA",
      modality_marker: "recibirán una bonificación de dos puntos, alcanzando el máximo absoluto de 15 puntos",
      subject_target: "Conductores con historial ejemplar sin infracciones",
      scope_categories: ["Bonificación de puntos", "14 puntos (+2 tras 3 años)", "15 puntos (+1 tras 3 años)", "Máximo absoluto"],
      action_predicate: "Premio a la fidelidad normativa continuada",
      conditions_exceptions: "El techo legal inquebrantable son 15 puntos: ningún conductor puede acumular 16 o más puntos",
      legal_consequences: "Cualquier infracción que reste puntos rompe la racha trienal y retrotrae el saldo según los puntos perdidos"
    },
    key_vocabulary: [
      { term: "máximo absoluto de 15 puntos", pos: "sustantivo + locución", translation_ru: "абсолютный максимум 15 баллов", note: "Предел накопления баллов в Испании" },
      { term: "bonificación de dos puntos (14 puntos)", pos: "sustantivo + locución", translation_ru: "бонус в 2 балла (до 14 баллов)", note: "Начисляется за 3 года без нарушений" },
      { term: "tres años consecutivos sin infracciones", pos: "locución temporal", translation_ru: "три года подряд без штрафов с баллами", note: "Период для получения каждого бонуса" }
    ]
  },
  {
    id: "T10_S12",
    section_num: 3,
    section_title_es: "3. Catálogo de detracción de puntos: Escala de 2, 3, 4 y 6 puntos",
    section_title_ru: "3. Шкала снятия баллов: Категории вычета 2, 3, 4 и 6 баллов",
    source_text_es: "Por la comisión de infracciones graves o muy graves, la Ley de Tráfico solo contempla la pérdida de 2, 3, 4 o 6 puntos por cada infracción, no existiendo en ningún caso detracciones de 1 o 5 puntos. La gravedad intrínseca del peligro vial determina el número exacto de puntos a detraer según la tabla legal.",
    translation_ru: "За совершение серьезных (graves) или очень серьезных (muy graves) правонарушений Закон о дорожном движении предусматривает снятие исключительно 2, 3, 4 или 6 баллов за каждое нарушение; снятия 1 или 5 баллов закон не предусматривает ни при каких обстоятельствах. Внутренняя опасность нарушения строго определяет количество снимаемых баллов по официальной шкале.",
    linguistic_breakdown: {
      syntax_pattern: "Enumeración taxativa excluyente de tramos punitivos discretos ('solo contempla la pérdida de 2, 3, 4 o 6 puntos... no existiendo en ningún caso detracciones de 1 o 5 puntos').",
      deontic_modality: "TIPIFICACIÓN TASADA DE SANCIONES DE PUNTOS",
      modality_marker: "solo contempla la pérdida de 2, 3, 4 o 6 puntos, no existiendo en ningún caso",
      subject_target: "Conductores infractores de normas graves o muy graves",
      scope_categories: ["Tabla de puntos", "Pérdida de 2, 3, 4 o 6 puntos", "Inexistencia de 1 o 5 puntos"],
      action_predicate: "Aplicación reglamentaria de la detracción fijada por ley",
      conditions_exceptions: "Las infracciones leves (como no llevar la L o superar en 10 km/h la velocidad donde no haya pérdida) no restan puntos",
      legal_consequences: "La pérdida de puntos es firme cuando la sanción adquiere firmeza en vía administrativa"
    },
    key_vocabulary: [
      { term: "detracción de puntos (2, 3, 4 o 6)", pos: "sustantivo + locución", translation_ru: "вычет баллов (2, 3, 4 или 6)", note: "Единственные законные номиналы снятия" },
      { term: "infracciones graves o muy graves", pos: "sustantivo + adjetivos", translation_ru: "грубые и особо грубые нарушения", note: "Только они влекут списание баллов" },
      { term: "sanción firme en vía administrativa", pos: "locución jurídica", translation_ru: "вступившее в силу постановление о штрафе", note: "Момент фактического списания баллов из реестра" }
    ]
  },
  {
    id: "T10_S13",
    section_num: 3,
    section_title_es: "3. Infracciones graves con detracción de 6 puntos: Alcohol, móvil en mano y radar",
    section_title_ru: "3. Нарушения с вычетом 6 баллов: Алкоголь, телефон в руке, бросание окурков и антирадары",
    source_text_es: "Se sancionan con la detracción de 6 puntos las siguientes infracciones: 1) Conducir con tasa de alcohol superior a 0,50 mg/l en aire (más de 0,30 mg/l para noveles/profesionales) o con presencia de drogas; 2) Negarse a realizar las pruebas de alcohol o drogas; 3) Conducir de forma temeraria o en sentido contrario; 4) Utilizar el teléfono móvil sujetándolo con la mano durante la conducción; 5) Arrojar a la vía objetos que puedan producir incendios o accidentes; 6) Llevar en el vehículo mecanismos de detección de radares o cinemómetros.",
    translation_ru: "Снятием 6 баллов наказываются следующие опаснейшие нарушения: 1) Управление с уровнем алкоголя свыше 0,50 мг/л в воздухе (свыше 0,30 мг/л для новичков и профессионалов) или при наличии наркотиков; 2) Отказ от прохождения тестов на алкоголь или наркотики; 3) Опасное вождение (conducción temeraria) или движение по встречной полосе; 4) Использование мобильного телефона, удерживая его в руке во время движения; 5) Выбрасывание на дорогу предметов, способных вызвать пожар (окурки) или аварию; 6) Наличие в автомобиле радар-детекторов.",
    linguistic_breakdown: {
      syntax_pattern: "Catálogo taxativo de infracciones de máxima gravedad lesiva ('Se sancionan con la detracción de 6 puntos... alcohol superior a 0,50 mg/l... móvil sujetándolo con la mano... arrojar objetos que causen incendios... detectores de radar').",
      deontic_modality: "RÉGIMEN SANCIONADOR DE MÁXIMA SEVERIDAD",
      modality_marker: "se sancionan con la detracción de 6 puntos",
      subject_target: "Conductores que cometen infracciones de riesgo crítico",
      scope_categories: ["Pérdida de 6 puntos", "Móvil en mano", "Arrojar colillas/objetos", "Detectores de radar", "Alcohol > 0,50"],
      action_predicate: "Sanción económica de 500€ o más y detracción de 6 puntos de carné",
      conditions_exceptions: "Sujetar el móvil con la mano mientras se conduce resta 6 puntos incluso si el vehículo está detenido en un semáforo en rojo",
      legal_consequences: "Negarse a la prueba de alcoholemia es además delito penal (art. 383 CP) con pena de prisión de 6 meses a 1 año"
    },
    key_vocabulary: [
      { term: "teléfono móvil sujetándolo con la mano", pos: "locución nominal", translation_ru: "телефон, удерживаемый в руке во время езды", note: "Реформа закона: жесткий вычет 6 баллов и 200€!" },
      { term: "arrojar objetos que puedan producir incendios", pos: "locución verbal", translation_ru: "выбрасывание предметов, вызывающих пожар (окурки)", note: "Штраф 500€ и снятие 6 баллов" },
      { term: "mecanismos de detección de radares", pos: "sustantivo + locución", translation_ru: "радар-детекторы в машине", note: "Запрещены даже в выключенном виде: 6 баллов и 500€" }
    ]
  },
  {
    id: "T10_S14",
    section_num: 3,
    section_title_es: "3. Infracciones con detracción de 4 puntos: Semáforo en rojo, STOP y cinturón",
    section_title_ru: "3. Нарушения с вычетом 4 баллов: Красный свет, STOP, ремень безопасности и обгон велосипедистов",
    source_text_es: "Se sancionan con la detracción de 4 puntos: no respetar la luz roja de un semáforo; no respetar la señal de STOP o la de Ceda el paso; no utilizar el cinturón de seguridad, el casco o los sistemas de retención infantil (SRI); conducir con el permiso suspendido o teniendo prohibido el uso del vehículo; y adelantar poniendo en peligro o entorpeciendo a ciclistas sin dejar la separación mínima de 1,5 metros.",
    translation_ru: "Снятием 4 баллов наказываются: проезд на красный сигнал светофора; несоблюдение знака STOP или знака «Ceda el paso»; неиспользование ремня безопасности, защитного шлема или детских удерживающих систем (автокресел); управление ТС при приостановленном действии прав; а также обгон велосипедистов с созданием для них опасности или помех без соблюдения минимального бокового интервала 1,5 метра.",
    linguistic_breakdown: {
      syntax_pattern: "Catálogo taxativo de infracciones de peligro grave ('Se sancionan con la detracción de 4 puntos: no respetar luz roja... STOP o Ceda... no utilizar cinturón o SRI... adelantar poniendo en peligro a ciclistas').",
      deontic_modality: "DETRACCIÓN MEDIA POR DESOBEDIENCIA O RIESGO VULNERABLE",
      modality_marker: "se sancionan con la detracción de 4 puntos",
      subject_target: "Conductores que incumplen normas de prioridad o seguridad pasiva",
      scope_categories: ["Pérdida de 4 puntos", "Semáforo en rojo", "Señal STOP", "Cinturón / SRI", "Ciclistas"],
      action_predicate: "Sanción de 200€ y pérdida directa de 4 puntos",
      conditions_exceptions: "No llevar el cinturón de seguridad abrochado resta 4 puntos al conductor (reforma de la Ley de Tráfico)",
      legal_consequences: "Saltarse un STOP o semáforo en rojo acarrea 200€ de multa y 4 puntos del carné"
    },
    key_vocabulary: [
      { term: "no respetar luz roja o STOP (4 puntos)", pos: "locución verbal", translation_ru: "проезд на красный свет или под знак STOP", note: "Штраф 200€ и 4 балла" },
      { term: "no utilizar el cinturón de seguridad (4 puntos)", pos: "locución verbal", translation_ru: "непристегнутый ремень безопасности", note: "Реформа повысила с 3 до 4 баллов" },
      { term: "sistemas de retención infantil (SRI)", pos: "sustantivo + locución", translation_ru: "детские автокресла (SRI)", note: "Неиспользование или неправильная установка = 4 балла" }
    ]
  },
  {
    id: "T10_S15",
    section_num: 3,
    section_title_es: "3. Límite diario de pérdida de puntos: Máximo de 8 puntos al día salvo muy graves",
    section_title_ru: "3. Дневной лимит списания баллов: Максимум 8 баллов в сутки, кроме особо тяжких",
    source_text_es: "Los conductores no podrán perder más de 8 puntos en un solo día por acumulación de infracciones, salvo que concurra alguna de las infracciones muy graves expresamente previstas en la ley (como conducir bajo los efectos del alcohol o drogas, negarse a las pruebas, conducción temeraria, excesos de velocidad muy graves o utilización de inhibidores), en cuyo caso se perderán todos los puntos que correspondan a cada infracción sin tope diario alguno.",
    translation_ru: "Водитель не может потерять более 8 баллов за один день в результате накопления совершенных правонарушений, за исключением случаев совершения особо тяжких нарушений (muy graves), прямо указанных в законе (управление в состоянии опьянения, отказ от освидетельствования, опасное вождение, экстремальное превышение скорости или использование антирадаров-глушилок), при которых списываются все положенные баллы без какого-либо суточного лимита.",
    linguistic_breakdown: {
      syntax_pattern: "Regla de limitación acumulativa diaria con cláusula de excepción por tipología muy grave ('no podrán perder más de 8 puntos en un solo día... salvo que concurra alguna infracción muy grave... en cuyo caso se perderán todos sin tope').",
      deontic_modality: "TOPE MÁXIMO DIARIO CON SALVEDAD DE GRAVEDAD CRÍTICA",
      modality_marker: "no podrán perder más de 8 puntos en un solo día, salvo que concurra infracción muy grave",
      subject_target: "Conductores infractores con múltiples sanciones en la misma jornada",
      scope_categories: ["Límite diario 8 puntos", "Infracciones muy graves", "Excepción al tope"],
      action_predicate: "Aplicación del tope de 8 puntos o detracción íntegra sin techo",
      conditions_exceptions: "Si se cometen dos infracciones de 4 puntos y una de 2 puntos ordinarias, solo se restan 8 puntos en ese día; pero si una es alcohol (6) y otra temeraria (6), se pierden los 12 puntos en el mismo día",
      legal_consequences: "La pérdida total en un solo día provoca la declaración inmediata de pérdida de vigencia del carné"
    },
    key_vocabulary: [
      { term: "máximo de 8 puntos en un solo día", pos: "locución nominal", translation_ru: "максимум 8 баллов за один день", note: "Стандартный дневной защитный лимит" },
      { term: "salvo infracciones muy graves", pos: "locución exceptiva", translation_ru: "кроме особо тяжких правонарушений", note: "При них суточный лимит отменяется!" },
      { term: "acumulación de infracciones", pos: "sustantivo + locución", translation_ru: "накопление (совокупность) нарушений", note: "Совершение нескольких нарушений в одни сутки" }
    ]
  },

  // SECCIÓN 4: RECUPERACIÓN DE PUNTOS Y PÉRDIDA DE VIGENCIA
  {
    id: "T10_S16",
    section_num: 4,
    section_title_es: "4. Recuperación parcial de puntos mediante cursos de sensibilización",
    section_title_ru: "4. Частичное восстановление баллов через курсы повышения сознательности (12 часов)",
    source_text_es: "El titular de un permiso de conducción puede recuperar hasta un máximo de cuatro puntos (o hasta seis puntos tras la reforma) superando con aprovechamiento un curso de sensibilización y reeducación vial de 12 horas de duración en un centro concertado. Dicho curso de recuperación parcial solo puede realizarse una vez cada dos años por los conductores no profesionales, o una vez cada año en el caso de conductores profesionales.",
    translation_ru: "Владелец водительского удостоверения может восстановить до четырех баллов (до шести баллов по новой редакции), успешно пройдя 12-часовой курс повышения водительской сознательности и дорожного переобучения в аккредитованном центре. Такой курс частичного восстановления можно проходить не чаще одного раза в два года для обычных водителей, либо один раз в год для профессиональных водителей.",
    linguistic_breakdown: {
      syntax_pattern: "Habilitación de recuperación formativa con periodicidad restringida por estatus profesional ('puede recuperar hasta un máximo de... superando curso de 12 horas... solo puede realizarse una vez cada dos años para no profesionales, o una vez cada año para profesionales').",
      deontic_modality: "DERECHO CONDICIONADO DE RECUPERACIÓN FORMATIVA BIENAL",
      modality_marker: "puede recuperar hasta un máximo de, solo puede realizarse una vez cada dos años",
      subject_target: "Conductores que han perdido parte de su saldo de puntos",
      scope_categories: ["Curso de recuperación parcial", "12 horas de duración", "Una vez cada 2 años (1 año profesionales)"],
      action_predicate: "Asistencia y superación del módulo presencial sin examen oficial",
      conditions_exceptions: "Para la recuperación parcial NO se exige examen en la Jefatura de Tráfico, solo la asistencia certificada",
      legal_consequences: "Realizar el curso antes del plazo de 2 años no otorga puntos adicionales"
    },
    key_vocabulary: [
      { term: "curso de sensibilización (12 horas)", pos: "sustantivo + locución", translation_ru: "курс переобучения (12 часов)", note: "Для частичного восстановления без экзамена" },
      { term: "una vez cada dos años", pos: "locución temporal", translation_ru: "один раз в два года", note: "Периодичность для обычных водителей" },
      { term: "conductores profesionales (cada año)", pos: "sustantivo + locución", translation_ru: "профессиональные водители (каждый год)", note: "Льготная периодичность прохождения курса" }
    ]
  },
  {
    id: "T10_S17",
    section_num: 4,
    section_title_es: "4. Bonificación de puntos por cursos de conducción segura y eficiente",
    section_title_ru: "4. Дополнительные баллы за прохождение курсов безопасного и эффективного вождения (+2 балла)",
    source_text_es: "La superación de cursos de conducción segura y eficiente acreditados por la Dirección General de Tráfico bonifica al conductor con la recuperación o suma de dos puntos en su saldo, siempre que se cumplan los requisitos legalmente establecidos y sin que en ningún caso se pueda sobrepasar el techo máximo legal de 15 puntos.",
    translation_ru: "Успешное прохождение курсов безопасного и эффективного вождения, сертифицированных DGT, поощряет водителя начислением двух дополнительных баллов к его текущему балансу, при условии соблюдения установленных законом требований и без возможности превысить установленный максимум в 15 баллов.",
    linguistic_breakdown: {
      syntax_pattern: "Mecanismo premial pedagógico con cláusula de tope absoluto ('La superación de cursos... bonifica con la suma de dos puntos... sin que se pueda sobrepasar el techo de 15 puntos').",
      deontic_modality: "BONIFICACIÓN FORMATIVA EXTRAORDINARIA",
      modality_marker: "bonifica con la suma de dos puntos, sin que se pueda sobrepasar el techo",
      subject_target: "Conductores que realizan cursos avanzados de conducción segura",
      scope_categories: ["Cursos de conducción segura", "Bonificación de 2 puntos", "Tope de 15 puntos"],
      action_predicate: "Incremento voluntario del saldo mediante formación preventiva",
      conditions_exceptions: "Solo son válidos los cursos homologados oficialmente por la DGT",
      legal_consequences: "Un conductor que ya dispone de 14 o 15 puntos solo podrá sumar hasta el tope de 15"
    },
    key_vocabulary: [
      { term: "cursos de conducción segura y eficiente", pos: "sustantivo + locución", translation_ru: "курсы безопасного и эффективного вождения", note: "Дают право на бонус +2 балла" },
      { term: "bonificación de dos puntos", pos: "sustantivo + locución", translation_ru: "бонус в два балла", note: "Поощрение за повышение мастерства" },
      { term: "homologación DGT", pos: "sustantivo + sigla", translation_ru: "аккредитация дорожной полиции DGT", note: "Обязательное условие признания курса" }
    ]
  },
  {
    id: "T10_S18",
    section_num: 4,
    section_title_es: "4. Recuperación del saldo de 12 puntos por transcurso del tiempo: Regla unificada de 2 años",
    section_title_ru: "4. Восстановление 12 баллов по истечении времени: Единое правило 2 лет",
    source_text_es: "Transcurridos dos años continuados sin haber sido sancionado en firme en vía administrativa por la comisión de infracciones que lleven aparejada la pérdida de puntos, los conductores que hayan perdido parte de sus puntos recuperarán de forma automática la totalidad del saldo inicial ordinario de 12 puntos, con independencia de la gravedad de las infracciones cometidas anteriormente.",
    translation_ru: "По истечении двух лет подряд без вступивших в законную силу административных штрафов со списанием баллов водитель, потерявший часть своих баллов, автоматически восстанавливает полный стандартный баланс в 12 баллов, независимо от тяжести ранее совершенных нарушений.",
    linguistic_breakdown: {
      syntax_pattern: "Caducidad extintiva del demérito con restitución universal al umbral base ('Transcurridos dos años continuados sin haber sido sancionado en firme... recuperarán de forma automática la totalidad de 12 puntos, con independencia de la gravedad').",
      deontic_modality: "RESTITUCIÓN AUTOMÁTICA UNIVERSAL POR TIEMPO",
      modality_marker: "transcurridos dos años sin ser sancionado, recuperarán de forma automática 12 puntos",
      subject_target: "Todos los conductores que han perdido puntos pero no la vigencia total",
      scope_categories: ["Recuperación temporal", "2 años sin infracciones", "Restitución a 12 puntos", "Regla unificada"],
      action_predicate: "Regeneración automática del historial de puntos sin trámites ni cursos",
      conditions_exceptions: "La reforma legal suprimió el antiguo plazo de 3 años para infracciones muy graves: ahora el plazo es siempre de 2 años para cualquier infracción",
      legal_consequences: "Cometer una sola infracción con puntos durante los 23 meses interrumpe el plazo y reinicia el cómputo de los 2 años desde cero"
    },
    key_vocabulary: [
      { term: "transcurridos dos años continuados", pos: "locución temporal", translation_ru: "по истечении двух непрерывных лет", note: "Единый срок восстановления 12 баллов" },
      { term: "restitución automática a 12 puntos", pos: "sustantivo + locución", translation_ru: "автоматическое восстановление до 12 баллов", note: "Происходит в системе DGT без подачи заявлений" },
      { term: "interrupción del plazo", pos: "sustantivo + locución", translation_ru: "прерывание срока", note: "Новый штраф обнуляет двухлетний отсчет" }
    ]
  },
  {
    id: "T10_S19",
    section_num: 4,
    section_title_es: "4. Agotamiento del saldo a cero: Declaración de pérdida de vigencia del permiso",
    section_title_ru: "4. Обнуление баланса баллов: Декларация об утрате силы водительского удостоверения",
    source_text_es: "Cuando un conductor agota la totalidad de su saldo de puntos, la Jefatura Provincial de Tráfico inicia el procedimiento para declarar formalmente la pérdida de vigencia del permiso de conducción. Una vez notificada la resolución firme de pérdida de vigencia, el conductor queda legalmente inhabilitado para conducir cualquier vehículo de motor o ciclomotor, debiendo entregar físicamente su permiso en la Jefatura de Tráfico.",
    translation_ru: "Когда баланс баллов водителя полностью исчерпывается до нуля, Провинциальное управление дорожной полиции инициирует процедуру официального признания утраты силы водительского удостоверения. После вручения вступившего в силу решения об утрате действия прав водитель лишается законного права управлять любыми механическими ТС или мопедами и обязан физически сдать свое водительское удостоверение в полицию.",
    linguistic_breakdown: {
      syntax_pattern: "Secuencia procedimental declarativa con inhabilitación sobrevenida y deber de entrega ('Cuando agota la totalidad de puntos... se inicia procedimiento para declarar pérdida de vigencia... queda legalmente inhabilitado debiendo entregar físicamente su permiso').",
      deontic_modality: "INHABILITACIÓN REGLAMENTARIA Y DEBER DE DEVOLUCIÓN DE TÍTULO",
      modality_marker: "declara pérdida de vigencia, queda inhabilitado para conducir, debiendo entregar físicamente",
      subject_target: "Conductores con saldo cero de puntos",
      scope_categories: ["Pérdida de vigencia", "Saldo cero", "Inhabilitación de conducir", "Entrega física del carné"],
      action_predicate: "Abstención absoluta de conducción y depósito del documento en Tráfico",
      conditions_exceptions: "Conducir tras haber recibido la notificación formal de pérdida de vigencia es delito penal tipificado en el art. 384 del Código Penal",
      legal_consequences: "Conducir con pérdida de vigencia notificada acarrea penas de 3 a 6 meses de prisión o trabajos comunitarios de 31 a 90 días"
    },
    key_vocabulary: [
      { term: "declaración de pérdida de vigencia", pos: "sustantivo + locución", translation_ru: "признание утраты действия водительских прав", note: "Официальный юридический акт лишения прав за баллы" },
      { term: "inhabilitado para conducir", pos: "participio + locución", translation_ru: "лишенный права управления", note: "Полный запрет садиться за руль" },
      { term: "delito penal (art. 384 CP)", pos: "locución jurídica", translation_ru: "уголовное преступление (ст. 384 УК Испании)", note: "Езда после официального лишения прав" }
    ]
  },
  {
    id: "T10_S20",
    section_num: 4,
    section_title_es: "4. Plazos de inhabilitación: 6 meses particulares y 3 meses profesionales",
    section_title_ru: "4. Сроки лишения прав: 6 месяцев для частных и 3 месяца для профессионалов",
    source_text_es: "Tras la declaración de pérdida de vigencia por agotamiento de puntos, el conductor no podrá obtener un nuevo permiso hasta que transcurra un período de inhabilitación de seis meses (reducido a tres meses para los conductores profesionales). En caso de reincidencia (perder todos los puntos por segunda vez dentro de los tres años siguientes), el plazo de inhabilitación se eleva a doce meses para conductores ordinarios y a seis meses para conductores profesionales.",
    translation_ru: "После признания утраты действия прав за исчерпание баллов водитель не может получить новое удостоверение до истечения срока лишения: шесть месяцев для обычных водителей (сокращенного до трех месяцев для профессиональных водителей). В случае рецидива (повторной утраты всех баллов в течение трех лет) срок лишения увеличивается до двенадцати месяцев для обычных водителей и до шести месяцев для профессионалов.",
    linguistic_breakdown: {
      syntax_pattern: "Régimen temporal de inhabilitación tasada con reducción por profesionalidad y agravamiento por reincidencia ('no podrá obtener nuevo permiso hasta que transcurra seis meses, reducido a tres para profesionales... en caso de reincidencia se eleva a doce meses y seis para profesionales').",
      deontic_modality: "INTERDICCIÓN TEMPORAL TASADA DE REHABILITACIÓN",
      modality_marker: "no podrá obtener nuevo permiso hasta que transcurra, se reduce a tres meses, se eleva a doce meses",
      subject_target: "Conductores inhabilitados por saldo cero",
      scope_categories: ["Plazo de 6 meses", "3 meses profesionales", "Reincidencia (12 meses / 6 meses)"],
      action_predicate: "Cumplimiento del período de espera antes de iniciar el curso de recuperación",
      conditions_exceptions: "Durante el período de inhabilitación no se puede solicitar ni realizar la prueba teórica de recuperación",
      legal_consequences: "Intentar examinarse antes de expirar el plazo de 6 meses anula cualquier prueba realizada"
    },
    key_vocabulary: [
      { term: "inhabilitación de seis meses", pos: "sustantivo + locución", translation_ru: "срок лишения прав шесть месяцев", note: "Стандартный срок ожидания для обычного водителя" },
      { term: "tres meses para profesionales", pos: "locución temporal", translation_ru: "три месяца для водителей-профессионалов", note: "Льготный срок для водителей по найму" },
      { term: "reincidencia (doce meses)", pos: "sustantivo + locución", translation_ru: "рецидив (двенадцать месяцев ожидания)", note: "При повторной потере всех баллов за 3 года" }
    ]
  },
  {
    id: "T10_S21",
    section_num: 4,
    section_title_es: "4. Procedimiento de recuperación del permiso: Curso de 24 horas y examen teórico",
    section_title_ru: "4. Процедура восстановления прав: Курс 24 часа и теоретический экзамен в DGT",
    source_text_es: "Para volver a conducir tras haber perdido la totalidad de los puntos es obligatorio: 1) Cumplir el período de inhabilitación (6 o 3 meses); 2) Superar con aprovechamiento un curso de sensibilización y reeducación vial de 24 horas de duración; y 3) Superar con éxito una prueba de control de conocimientos teórica en la Jefatura Provincial de Tráfico. El nuevo permiso obtenido tendrá una vigencia ordinaria y partirá con un saldo inicial de 8 puntos.",
    translation_ru: "Для того чтобы снова получить право управления после полной утраты всех баллов, обязательно требуется: 1) Полностью отбыть установленный срок лишения (6 или 3 месяца); 2) Успешно пройти курс переобучения и дорожной сознательности продолжительностью 24 часа; 3) Сдать теоретический экзамен на знание ПДД в Провинциальном управлении DGT. Новое выданное удостоверение имеет стандартный срок действия и начинает действовать со стартовым балансом 8 баллов.",
    linguistic_breakdown: {
      syntax_pattern: "Condicionamiento cumulativo tripartito de rehabilitación jurídica ('Para volver a conducir es obligatorio: cumplir inhabilitación, superar curso de 24 horas y superar prueba teórica en Tráfico... partirá con saldo de 8 puntos').",
      deontic_modality: "OBLIGACIÓN ACUMULATIVA DE REHABILITACIÓN LEGAL",
      modality_marker: "para volver a conducir es obligatorio, superar curso de 24 horas, superar prueba teórica",
      subject_target: "Personas que desean recuperar el carné tras pérdida de vigencia",
      scope_categories: ["Curso de 24 horas", "Examen teórico DGT", "Nuevo permiso con 8 puntos"],
      action_predicate: "Matriculación en autoescuela autorizada y examen oficial",
      conditions_exceptions: "No se exige repetir la prueba práctica de circulación en vías abiertas: solo el curso de 24 horas y el examen teórico",
      legal_consequences: "Suspender la prueba teórica exige realizar un ciclo formativo adicional de 4 horas antes de volver a presentarse"
    },
    key_vocabulary: [
      { term: "curso de 24 horas de duración", pos: "sustantivo + locución", translation_ru: "курс переобучения продолжительностью 24 часа", note: "Обязательный расширенный курс после потери прав" },
      { term: "prueba de control de conocimientos (examen)", pos: "locución sustantiva", translation_ru: "теоретический экзамен в DGT", note: "Сдается в полиции для восстановления прав" },
      { term: "nuevo saldo de 8 puntos", pos: "sustantivo + locución", translation_ru: "новый стартовый баланс 8 баллов", note: "После восстановления прав водитель снова как novel" }
    ]
  },

  // SECCIÓN 5: DOCUMENTACIÓN DEL VEHÍCULO: PERMISO DE CIRCULACIÓN
  {
    id: "T10_S22",
    section_num: 5,
    section_title_es: "5. Permiso de circulación del vehículo: Finalidad y obligatoriedad",
    section_title_ru: "5. Свидетельство о регистрации автомобиля (Permiso de circulación): Назначение и обязательность",
    source_text_es: "El permiso de circulación es el documento público que acredita que el vehículo se encuentra debidamente matriculado en el registro de la Dirección General de Tráfico y autoriza la circulación del vehículo por las vías públicas. En él figuran los datos identificativos del vehículo (matrícula, número de bastidor, marca, modelo, masa máxima autorizada) y los datos personales y domicilio de su titular legal.",
    translation_ru: "Свидетельство о регистрации (Permiso de circulación) — это официальный публичный документ, подтверждающий, что транспортное средство надлежащим образом поставлено на учет в реестре DGT, и разрешающий его эксплуатацию на дорогах общего пользования. В нем содержатся идентификационные данные автомобиля (номерной знак, VIN-номер кузова, марка, модель, разрешенная максимальная масса), а также личные данные и адрес его законного владельца.",
    linguistic_breakdown: {
      syntax_pattern: "Definición funcional y registral vinculante de habilitación estática ('El permiso de circulación es el documento que acredita que el vehículo se encuentra matriculado y autoriza la circulación... figuran datos del vehículo y titular').",
      deontic_modality: "TÍTULO REGISTRAL PÚBLICO OBLIGATORIO",
      modality_marker: "acredita la matriculación, autoriza la circulación, figuran obligatoriamente",
      subject_target: "Titulares y conductores de vehículos de motor, remolques y semirremolques",
      scope_categories: ["Permiso de circulación", "Matriculación", "Datos del vehículo", "Titular"],
      action_predicate: "Porte del documento original o compulsa digital (app miDGT) al circular",
      conditions_exceptions: "Los ciclomotores y vehículos especiales también disponen de su correspondiente permiso de circulación o certificado de características",
      legal_consequences: "Circular sin llevar el permiso de circulación en el vehículo se sanciona con multa leve de hasta 100€; circular sin haber sido matriculado es infracción muy grave (500€)"
    },
    key_vocabulary: [
      { term: "permiso de circulación", pos: "sustantivo + locución", translation_ru: "свидетельство о регистрации ТС (техпаспорт)", note: "Разрешает машине выезжать на дорогу" },
      { term: "acredita la matriculación", pos: "verbo + sustantivo", translation_ru: "подтверждает постановку на государственный учет", note: "Юридическая функция документа" },
      { term: "número de bastidor (VIN)", pos: "sustantivo + locución", translation_ru: "номер шасси / кузова (VIN)", note: "Уникальный номер ТС в техпаспорте" }
    ]
  },
  {
    id: "T10_S23",
    section_num: 5,
    section_title_es: "5. Modificaciones registrales: Plazo de 15 días para comunicar cambio de domicilio",
    section_title_ru: "5. Изменение регистрационных данных: Срок 15 дней для уведомления о смене адреса",
    source_text_es: "Cualquier modificación o variación en el nombre, apellidos, razón social o domicilio del titular que figura en el permiso de circulación debe ser comunicada obligatoriamente por el titular a la Jefatura Provincial de Tráfico en el plazo máximo e improrrogable de 15 días desde que se produzca el cambio.",
    translation_ru: "Любое изменение или исправление фамилии, имени, наименования организации или адреса места жительства владельца, указанного в свидетельстве о регистрации автомобиля, должно быть обязательно сообщено владельцем в Провинциальное управление DGT в течение строгого и непродлеваемого срока — максимум 15 дней с момента изменения.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato imperativo de actualización censal con plazo perentorio ('debe ser comunicada obligatoriamente por el titular a la Jefatura en el plazo máximo de 15 días').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE NOTIFICACIÓN DE DATOS",
      modality_marker: "debe ser comunicada obligatoriamente, plazo máximo de 15 días",
      subject_target: "Titulares de vehículos matriculados",
      scope_categories: ["Cambio de domicilio", "Plazo de 15 días", "Jefatura de Tráfico", "Permiso de circulación"],
      action_predicate: "Notificación telemática o presencial del nuevo empadronamiento",
      conditions_exceptions: "Comunicar el cambio de domicilio en el Ayuntamiento o en la app miDGT surte los mismos efectos liberatorios",
      legal_consequences: "No comunicar el cambio de domicilio en el plazo de 15 días es infracción administrativa sancionada con 80€"
    },
    key_vocabulary: [
      { term: "cambio de domicilio (15 días)", pos: "sustantivo + locución", translation_ru: "смена адреса прописки (срок 15 дней)", note: "Обязательный срок уведомления полиции Tráfico" },
      { term: "plazo máximo e improrrogable", pos: "sustantivo + adjetivos", translation_ru: "максимальный и непродлеваемый срок", note: "Строго 15 календарных дней" },
      { term: "Jefatura Provincial de Tráfico", pos: "nombre propio institucional", translation_ru: "Провинциальное управление DGT", note: "Орган учета транспортных средств" }
    ]
  },
  {
    id: "T10_S24",
    section_num: 5,
    section_title_es: "5. Transmisión o venta del vehículo: Plazo de 10 días vendedor y 30 días comprador",
    section_title_ru: "5. Продажа или передача автомобиля: 10 дней продавцу и 30 дней покупателю",
    source_text_es: "En caso de venta o transmisión de un vehículo: el transmitente (vendedor) está legalmente obligado a comunicar la venta a la Jefatura de Tráfico en el plazo máximo de 10 días; por su parte, el adquirente (comprador) está obligado a solicitar a su nombre la renovación y expedición del permiso de circulación en el plazo máximo de 30 días naturales desde la fecha de adquisición.",
    translation_ru: "В случае продажи или передачи транспортного средства: продавец (бывший владелец) обязан по закону уведомить об этом дорожную полицию в срок не более 10 дней; в свою очередь, покупатель (новый владелец) обязан подать заявление о переоформлении и выдаче свидетельства о регистрации на свое имя в срок не более 30 календарных дней с момента покупки.",
    linguistic_breakdown: {
      syntax_pattern: "Obligación bilateral cruzada con plazos asimétricos escalonados ('vendedor obligado a comunicar en el plazo de 10 días... adquirente obligado a solicitar permiso en el plazo de 30 días').",
      deontic_modality: "OBLIGACIÓN DUAL DE REGULARIZACIÓN DE TITULARIDAD",
      modality_marker: "vendedor está legalmente obligado a comunicar en 10 días, adquirente obligado a solicitar en 30 días",
      subject_target: "Vendedor y comprador de vehículos de segunda mano",
      scope_categories: ["Venta de vehículo", "10 días vendedor", "30 días comprador", "Cambio de titularidad"],
      action_predicate: "Formalización de la baja provisional por venta y alta del nuevo titular",
      conditions_exceptions: "Si el comprador no transfiere el vehículo en 30 días, el vehículo queda inhabilitado para circular y se retira el permiso de circulación",
      legal_consequences: "No notificar la venta en 10 días expone al vendedor a seguir recibiendo multas e impuestos del vehículo vendido"
    },
    key_vocabulary: [
      { term: "vendedor obligado en 10 días", pos: "locución nominal", translation_ru: "продавец обязан уведомить за 10 дней", note: "Защищает от чужих штрафов" },
      { term: "comprador obligado en 30 días", pos: "locución nominal", translation_ru: "покупатель обязан переоформить за 30 дней", note: "Срок подачи документов на свое имя" },
      { term: "transmisión del vehículo", pos: "sustantivo + locución", translation_ru: "передача / продажа транспортного средства", note: "Сделка купли-продажи" }
    ]
  },

  // SECCIÓN 6: TARJETA DE INSPECCIÓN TÉCNICA (ITV) Y DISTINTIVO V-19
  {
    id: "T10_S25",
    section_num: 6,
    section_title_es: "6. Tarjeta de Inspección Técnica (ITV): Finalidad técnica y reformas",
    section_title_ru: "6. Диагностическая карта техосмотра (Tarjeta ITV): Техническое соответствие и тюнинг",
    source_text_es: "La tarjeta de inspección técnica (tarjeta ITV) o certificado de características acredita que el vehículo reúne las condiciones técnicas de seguridad y medioambientales exigidas para circular. En ella se anotan las inspecciones periódicas y cualquier reforma de importancia (como enganches de remolque, modificaciones de suspensión o motor), las cuales deben ser expresamente homologadas e inscritas en la ITV.",
    translation_ru: "Диагностическая карта техосмотра (tarjeta ITV) подтверждает, что транспортное средство отвечает обязательным техническим нормам безопасности и экологическим стандартам для движения по дорогам. В ней фиксируются результаты периодических проверок и любые существенные конструктивные изменения (установка фаркопа, тюнинг подвески, замена двигателя), которые должны быть обязательно омологированы и внесены в карточку ITV.",
    linguistic_breakdown: {
      syntax_pattern: "Definición acreditativa de idoneidad mecánica e imperativo de convalidación de modificaciones ('acredita que el vehículo reúne las condiciones técnicas... se anotan las inspecciones y reformas de importancia las cuales deben ser expresamente homologadas').",
      deontic_modality: "ACREDITACIÓN DE APTITUD TÉCNICA Y OBLIGACIÓN DE HOMOLOGACIÓN",
      modality_marker: "acredita que reúne condiciones técnicas, deben ser expresamente homologadas",
      subject_target: "Todos los propietarios de vehículos a motor y remolques",
      scope_categories: ["Tarjeta ITV", "Condiciones técnicas", "Reformas de importancia", "Homologación"],
      action_predicate: "Mantenimiento del vehículo en parámetros homologados y legalización de accesorios",
      conditions_exceptions: "Cualquier reforma no legalizada en la tarjeta ITV invalida la validez de la inspección técnica",
      legal_consequences: "Efectuar reformas de importancia sin homologar acarrea sanción de 200€ y rechazo inmediato en la ITV"
    },
    key_vocabulary: [
      { term: "tarjeta de inspección técnica (ITV)", pos: "sustantivo + locución", translation_ru: "диагностическая карта техосмотра (ITV)", note: "Техпаспорт технического состояния машины" },
      { term: "reformas de importancia", pos: "sustantivo + locución", translation_ru: "существенные изменения конструкции", note: "Фаркопы, спойлеры, занижение подвески" },
      { term: "homologación e inscripción", pos: "sustantivo coordinado", translation_ru: "сертификация и внесение записи в карту ITV", note: "Легализация любых изменений автомобиля" }
    ]
  },
  {
    id: "T10_S26",
    section_num: 6,
    section_title_es: "6. Periodicidad de la ITV para turismos particulares: Exento, bienal y anual",
    section_title_ru: "6. Периодичность техосмотра (ITV) для легковых авто: До 4 лет, 4-10 лет и старше 10 лет",
    source_text_es: "La periodicidad de la inspección técnica periódica (ITV) para turismos de uso privado de hasta nueve plazas se rige por la antigüedad del vehículo desde su primera matriculación: 1) Hasta cuatro años: exento; 2) De más de cuatro a diez años: bienal (cada dos años); 3) De más de diez años de antigüedad: anual (cada año).",
    translation_ru: "Периодичность прохождения государственного техосмотра (ITV) для частных легковых автомобилей вместимостью до 9 мест зависит от возраста автомобиля с момента первой регистрации: 1) До 4 лет: освобожден от техосмотра; 2) От 4 до 10 лет: каждые 2 года (bienal); 3) Старше 10 лет: каждый год (anual).",
    linguistic_breakdown: {
      syntax_pattern: "Escala tripartita de control técnico periódico ligada a la edad registral del vehículo ('se rige por la antigüedad: Hasta 4 años exento; de 4 a 10 años bienal; más de 10 años anual').",
      deontic_modality: "CALENDARIO PRECEPTIVO TAXATIVO DE INSPECCIÓN",
      modality_marker: "se rige por la antigüedad: hasta 4 años exento, de 4 a 10 bienal, más de 10 anual",
      subject_target: "Titulares de turismos de uso privado",
      scope_categories: ["Periodicidad ITV turismos", "Hasta 4 años exento", "De 4 a 10 años bienal", "Más de 10 años anual"],
      action_predicate: "Presentación del automóvil a revisión técnica antes de la fecha límite",
      conditions_exceptions: "La antigüedad del coche se calcula a partir de la fecha de la primera matriculación que figura en el permiso de circulación (no de la fecha de compra)",
      legal_consequences: "Circular con la ITV caducada acarrea sanción grave de 200€"
    },
    key_vocabulary: [
      { term: "hasta cuatro años: exento", pos: "locución temporal", translation_ru: "до 4 лет: освобожден от техосмотра", note: "Новый автомобиль не проходит ITV 4 года" },
      { term: "de 4 a 10 años: bienal (cada 2 años)", pos: "locución temporal", translation_ru: "от 4 до 10 лет: каждые 2 года", note: "Проверка каждые два года" },
      { term: "más de 10 años: anual (cada año)", pos: "locución temporal", translation_ru: "старше 10 лет: ежегодно", note: "Ежегодный техосмотр для старых машин" }
    ]
  },
  {
    id: "T10_S27",
    section_num: 6,
    section_title_es: "6. Periodicidad de la ITV para ciclomotores y motocicletas",
    section_title_ru: "6. Периодичность техосмотра для мопедов и мотоциклов",
    source_text_es: "Para los vehículos de dos ruedas la periodicidad de la ITV es diferenciada: los ciclomotores de dos ruedas están exentos hasta los tres años de antigüedad, y a partir de los tres años deben pasar la ITV cada dos años (bienal de por vida). Por su parte, las motocicletas están exentas durante los primeros cuatro años, pasando la ITV cada dos años (bienal de por vida) una vez superados los cuatro años.",
    translation_ru: "Для двухколесного транспорта периодичность прохождения техосмотра различается: двухколесные мопеды освобождены от техосмотра до 3 лет с момента регистрации, а после 3 лет обязаны проходить ITV каждые два года (пожизненно раз в 2 года). В свою очередь, мотоциклы освобождены от техосмотра первые 4 года, а после 4 лет проходят ITV каждые два года (также пожизненно раз в 2 года).",
    linguistic_breakdown: {
      syntax_pattern: "Contraste comparativo entre regímenes de inspección ciclomotor versus motocicleta con perennidad bienal ('ciclomotores exentos hasta tres años y luego cada dos años... motocicletas exentas hasta cuatro años y luego cada dos años').",
      deontic_modality: "REGULACIÓN DIFERENCIADA POR CATEGORÍA DE DOS RUEDAS",
      modality_marker: "ciclomotores exentos hasta los tres años, motocicletas exentas durante los cuatro primeros",
      subject_target: "Titulares de ciclomotores y motocicletas",
      scope_categories: ["ITV ciclomotores (3 años)", "ITV motocicletas (4 años)", "Bienal de por vida"],
      action_predicate: "Revisión técnica periódica adaptada a vehículos ligeros",
      conditions_exceptions: "Ni los ciclomotores ni las motos pasan nunca inspección anual: su régimen es siempre bienal tras el período exento",
      legal_consequences: "Circular con ciclomotor o moto sin ITV en vigor se sanciona con multa de 200€"
    },
    key_vocabulary: [
      { term: "ciclomotores: exentos hasta 3 años", pos: "locución temporal", translation_ru: "мопеды: освобождены до 3 лет", note: "Первый техосмотр на 3-й год жизни" },
      { term: "motocicletas: exentas hasta 4 años", pos: "locución temporal", translation_ru: "мотоциклы: освобождены до 4 лет", note: "Первый техосмотр на 4-й год жизни" },
      { term: "bienal de por vida", pos: "locución temporal", translation_ru: "каждые два года пожизненно", note: "У двухколесных нет ежегодного техосмотра!" }
    ]
  },
  {
    id: "T10_S28",
    section_num: 6,
    section_title_es: "6. Distintivo de inspección técnica (Señal V-19): Ubicación obligatoria en parabrisas",
    section_title_ru: "6. Наклейка техосмотра (Сигнал V-19): Обязательное место на лобовом стекле",
    source_text_es: "El distintivo de la inspección técnica periódica (señal V-19 o pegatina de la ITV) acredita que el vehículo ha superado favorablemente la inspección técnica y muestra el mes y año de caducidad. En los vehículos que dispongan de parabrisas, el distintivo deberá colocarse obligatoriamente en el ángulo superior derecho del parabrisas por su cara interior. En el resto de vehículos (como motocicletas o ciclomotores) deberá colocarse en un sitio bien visible.",
    translation_ru: "Стикер о прохождении техосмотра (знак V-19, или наклейка ITV) подтверждает успешное прохождение техосмотра и указывает месяц и год окончания его действия. На автомобилях с лобовым стеклом стикер должен быть обязательно наклеен в правом верхнем углу лобового стекла с внутренней стороны. На остальных ТС (мотоциклах, мопедах) он наклеивается на хорошо видимом месте.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato de exhibición documental visual con localización geométrica unívoca ('deberá colocarse obligatoriamente en el ángulo superior derecho del parabrisas por su cara interior').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE EXHIBICIÓN VISUAL EXTERNA",
      modality_marker: "deberá colocarse obligatoriamente en el ángulo superior derecho por su cara interior",
      subject_target: "Todos los conductores de vehículos que han pasado favorablemente la ITV",
      scope_categories: ["Señal V-19", "Pegatina ITV", "Ángulo superior derecho", "Cara interior"],
      action_predicate: "Adhesión inmediata del distintivo tras superar la inspección",
      conditions_exceptions: "Solo debe exhibirse la pegatina de la última ITV vigente; mantener pegatinas caducadas anteriores dificulta la visibilidad y está desaconsejado",
      legal_consequences: "Tener la ITV en regla pero no llevar colocada la pegatina en el parabrisas es infracción leve sancionada con 80€"
    },
    key_vocabulary: [
      { term: "señal V-19 (pegatina ITV)", pos: "código + sustantivo", translation_ru: "наклейка ITV (знак V-19)", note: "Свидетельство пройденного техосмотра" },
      { term: "ángulo superior derecho del parabrisas", pos: "locución locativa", translation_ru: "правый верхний угол лобового стекла", note: "Строго с внутренней стороны (со стороны пассажира)" },
      { term: "cara interior", pos: "sustantivo + adjetivo", translation_ru: "внутренняя сторона стекла", note: "Чтобы наклейку не повредили снаружи" }
    ]
  },
  {
    id: "T10_S29",
    section_num: 6,
    section_title_es: "6. Calificación de la ITV: Resultado Desfavorable frente a Favorable",
    section_title_ru: "6. Результаты техосмотра: «Неблагоприятный» (Desfavorable) против «Благоприятного»",
    source_text_es: "El resultado de la ITV puede ser: 1) Favorable (sin defectos o solo con defectos leves, que no obligan a nueva inspección pero deben subsanarse); 2) Desfavorable (cuando se detectan defectos graves que comprometen la seguridad). Con un resultado desfavorable el vehículo queda inhabilitado para circular por las vías públicas, quedando autorizado exclusivamente a circular para trasladarse al taller para su reparación y para regresar a la estación ITV en un plazo máximo de dos meses.",
    translation_ru: "Результат техосмотра может быть: 1) Благоприятным (Favorable — дефектов нет или выявлены мелкие дефекты leves, не требующие повторного осмотра, но подлежащие устранению); 2) Неблагоприятным (Desfavorable — обнаружены серьезные дефекты graves, угрожающие безопасности). При неблагоприятном результате автомобилю запрещено движение по дорогам, кроме строго поездки в автосервис для ремонта и возвращения на станцию ITV в срок не более двух месяцев.",
    linguistic_breakdown: {
      syntax_pattern: "Bifurcación resolutiva con restricción funcional de circulación vinculada a itinerario cerrado ('Favorable sin defectos... Desfavorable defectos graves, inhabilitado para circular quedando autorizado exclusivamente para trasladarse al taller y regresar a la ITV en plazo máximo de dos meses').",
      deontic_modality: "PROHIBICIÓN GENERAL DE CIRCULACIÓN CON SALVEDAD DE ITINERARIO DE TALLER",
      modality_marker: "queda inhabilitado para circular, quedando autorizado exclusivamente para trasladarse al taller",
      subject_target: "Vehículos con inspección desfavorable",
      scope_categories: ["ITV Desfavorable", "Defectos graves", "Solo taller e ITV", "Plazo de 2 meses"],
      action_predicate: "Traslado directo a reparación sin realizar trayectos particulares o de ocio",
      conditions_exceptions: "Circular con un vehículo con ITV desfavorable para fines distintos a ir al taller es ilegal y se sanciona con idéntico rigor",
      legal_consequences: "Circular con un vehículo con resultado desfavorable acarrea sanción grave de 200€"
    },
    key_vocabulary: [
      { term: "ITV desfavorable", pos: "sustantivo + adjetivo", translation_ru: "неблагоприятный результат техосмотра", note: "Обнаружены серьезные неисправности (defectos graves)" },
      { term: "exclusivamente para ir al taller", pos: "locución adverbial", translation_ru: "исключительно для поездки в автосервис", note: "Единственная разрешенная поездка своим ходом" },
      { term: "plazo máximo de dos meses", pos: "locución temporal", translation_ru: "срок не более двух месяцев", note: "Время на устранение поломки и повторный осмотр" }
    ]
  },
  {
    id: "T10_S30",
    section_num: 6,
    section_title_es: "6. Calificación de la ITV: Resultado Negativo e inmovilización inmediata con grúa",
    section_title_ru: "6. Результат техосмотра «Отрицательный» (Negativa): Запрет движения и только эвакуатор",
    source_text_es: "Si en la inspección técnica se constatan defectos muy graves que constituyen un peligro inminente y directo para la seguridad vial o el medio ambiente, la calificación será Negativa. En este caso, el vehículo queda inmovilizado de forma inmediata en la estación ITV y está terminantemente prohibido que circule por sus propios medios: el traslado al taller debe realizarse obligatoriamente mediante una grúa o remolque plataforma, disponiendo del mismo plazo de dos meses para subsanar los defectos.",
    translation_ru: "Если при техосмотре выявлены очень серьезные дефекты (defectos muy graves), представляющие непосредственную и прямую угрозу безопасности движения или экологии, выносится оценка «Отрицательная» (Negativa). В этом случае автомобиль немедленно отстраняется от движения прямо на станции ITV, и ему категорически запрещено ехать своим ходом: транспортировка в автосервис должна осуществляться исключительно на эвакуаторе, с тем же сроком два месяца на устранение неисправностей.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción absoluta de tracción propia por peligro inminente con mandato de transporte pasivo asistido ('calificación Negativa... queda inmovilizado inmediatamente... terminantemente prohibido circular por sus propios medios: traslado al taller obligatoriamente mediante grúa').",
      deontic_modality: "PROHIBICIÓN RADICAL DE MOVIMIENTO Y OBLIGACIÓN DE GRÚA",
      modality_marker: "queda inmovilizado de forma inmediata, terminantemente prohibido circular por sus propios medios, obligatoriamente mediante grúa",
      subject_target: "Vehículos con calificación de ITV negativa",
      scope_categories: ["ITV Negativa", "Defectos muy graves", "Prohibido circular", "Traslado solo en grúa"],
      action_predicate: "Contratación obligatoria de servicio de auxilio en carretera para el retiro del vehículo",
      conditions_exceptions: "A diferencia de la ITV desfavorable, con ITV negativa NO se puede conducir el coche ni un solo metro hasta el taller",
      legal_consequences: "Circular conduciendo un vehículo con ITV negativa constituye infracción muy grave castigada con 500€ de multa"
    },
    key_vocabulary: [
      { term: "ITV negativa", pos: "sustantivo + adjetivo", translation_ru: "отрицательный результат техосмотра (ITV Negativa)", note: "Критическая опасность (defectos muy graves)" },
      { term: "traslado obligatorio en grúa", pos: "sustantivo + locución", translation_ru: "транспортировка исключительно на эвакуаторе", note: "Своим ходом ехать строжайше запрещено!" },
      { term: "multa de 500 euros", pos: "sustantivo + locución", translation_ru: "штраф 500 евро", note: "За попытку уехать своим ходом с ITV Negativa" }
    ]
  },

  // SECCIÓN 7: SEGURO OBLIGATORIO DE RESPONSABILIDAD CIVIL (SOA)
  {
    id: "T10_S31",
    section_num: 7,
    section_title_es: "7. Seguro Obligatorio de Automóviles: Universalidad para todo vehículo matriculado",
    section_title_ru: "7. Обязательное страхование автогражданской ответственности (SOA): Обязательно для всех",
    source_text_es: "Todo vehículo a motor, ciclomotor y remolque que tenga su estacionamiento habitual en España debe estar amparado por un contrato de seguro obligatorio de responsabilidad civil en la circulación de vehículos a motor (SOA). Esta obligación rige de forma incondicional aunque el vehículo se encuentre temporalmente averiado, no se utilice o permanezca estacionado en un garaje privado cerrado, salvo que se tramite su baja temporal en el registro de la DGT.",
    translation_ru: "Любое механическое транспортное средство, мопед или прицеп, постоянно находящиеся в Испании, должны быть застрахованы по обязательному договору страхования автогражданской ответственности (SOA). Данная обязанность действует безусловно, даже если автомобиль временно неисправен, не эксплуатируется или стоит в закрытом частном гараже, если только владелец официально не оформил временное снятие с учета (baja temporal) в DGT.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato universal absoluto de cobertura aseguradora independiente del estado dinámico del bien ('debe estar amparado por un seguro obligatorio... Esta obligación rige aunque se encuentre averiado o permanezca en un garaje, salvo que se tramite baja temporal').",
      deontic_modality: "OBLIGACIÓN JURÍDICA UNIVERSAL ESTATUTARIA",
      modality_marker: "debe estar amparado por un contrato de seguro, rige de forma incondicional, salvo que se tramite baja",
      subject_target: "Todos los propietarios de vehículos a motor matriculados",
      scope_categories: ["Seguro obligatorio (SOA)", "Coche en garaje", "Baja temporal", "Responsabilidad civil"],
      action_predicate: "Mantenimiento ininterrumpido de la póliza de seguro en vigor",
      conditions_exceptions: "La única forma legal de dar de baja el seguro de un vehículo es tramitar previamente su baja temporal o definitiva en Tráfico",
      legal_consequences: "Tener un coche sin seguro (incluso aparcado en la calle o garaje) acarrea multas de 601€ a 3.005€ y la inmovilización del vehículo"
    },
    key_vocabulary: [
      { term: "seguro obligatorio de responsabilidad civil (SOA)", pos: "sustantivo + locución", translation_ru: "обязательное страхование автогражданской ответственности (ОСАГО)", note: "Базовая страховка третьих лиц" },
      { term: "aunque permanezca en un garaje", pos: "locución concesiva", translation_ru: "даже если машина стоит в гараже", note: "Ловушка DGT: страховка нужна даже на стоящее авто!" },
      { term: "baja temporal en Tráfico", pos: "sustantivo + locución", translation_ru: "временное снятие с учета в полиции", note: "Единственный способ законно не платить страховку" }
    ]
  },
  {
    id: "T10_S32",
    section_num: 7,
    section_title_es: "7. Cobertura del Seguro Obligatorio: Indemnización a terceros y exclusiones",
    section_title_ru: "7. Покрытие обязательной страховки: Выплаты третьим лицам и исключения",
    source_text_es: "El Seguro Obligatorio cubre los daños corporales y materiales ocasionados a terceras personas con motivo de la circulación. No obstante, quedan expresamente excluidos de la cobertura del Seguro Obligatorio: 1) Los daños corporales sufridos por el propio conductor culpable causante del siniestro; 2) Los daños materiales sufridos por el propio vehículo asegurado o por las cosas transportadas en él; y 3) Los daños materiales en bienes de los que sean titulares el conductor, el tomador o el cónyuge o parientes hasta el tercer grado de consanguinidad.",
    translation_ru: "Обязательное страхование (SOA) покрывает вред жизни, здоровью и имуществу, причиненный третьим лицам в результате дорожного движения. Однако из покрытия обязательной страховки прямо исключаются: 1) Телесные повреждения самого виновного водителя, совершившего ДТП; 2) Имущественный ущерб, причиненный самому застрахованному автомобилю или перевозимому в нем грузу; 3) Имущественный ущерб вещам, принадлежащим водителю, страхователю, их супругам или близким родственникам до третьей степени родства.",
    linguistic_breakdown: {
      syntax_pattern: "Definición de ámbito material garantizado con exclusiones expresas taxativas del agente activo y bienes propios ('cubre daños a terceras personas... No obstante, quedan expresamente excluidos los daños corporales del conductor culpable y daños materiales del propio vehículo asegurado').",
      deontic_modality: "DELIMITACIÓN INDEMNIZATORIA LEGAL CON EXCLUSIÓN DE DAÑOS PROPIOS",
      modality_marker: "cubre los daños ocasionados a terceras personas, quedan expresamente excluidos los daños corporales del propio conductor",
      subject_target: "Aseguradoras, tomadores y víctimas de accidentes",
      scope_categories: ["Cobertura SOA", "Terceros protegidos", "Exclusión conductor culpable", "Exclusión vehículo propio"],
      action_predicate: "Resarcimiento a las víctimas ajenas al vehículo generador del riesgo",
      conditions_exceptions: "Los ocupantes y pasajeros que viajan en el vehículo del conductor culpable SÍ están protegidos y cobran indemnización como terceros",
      legal_consequences: "Para cubrir los daños propios del coche o las lesiones del conductor culpable es necesario contratar coberturas voluntarias (todo riesgo/seguro de conductor)"
    },
    key_vocabulary: [
      { term: "daños a terceras personas", pos: "sustantivo + locución", translation_ru: "ущерб третьим лицам (пострадавшим)", note: "Главная цель обязательной страховки" },
      { term: "exclusión del conductor culpable", pos: "sustantivo + locución", translation_ru: "исключение виновного водителя", note: "Ловушка DGT: ОСАГО НЕ платит за травмы виновного водителя!" },
      { term: "daños en el propio vehículo", pos: "sustantivo + locución", translation_ru: "ущерб собственному автомобилю", note: "Обязательная страховка не чинит машину виновника" }
    ]
  },
  {
    id: "T10_S33",
    section_num: 7,
    section_title_es: "7. Acreditación del seguro ante los agentes: Consulta telemática en el FIVA",
    section_title_ru: "7. Проверка страховки сотрудниками полиции: Электронный запрос в базу FIVA",
    source_text_es: "Ya no es obligatorio llevar a bordo del vehículo el recibo de pago de la póliza de seguro, puesto que los agentes de la autoridad comprueban la vigencia del contrato de forma telemática e instantánea a través del Fichero Informativo de Vehículos Asegurados (FIVA). No obstante, el titular sigue estando legalmente obligado a tener la póliza formalizada y en vigor.",
    translation_ru: "Водитель больше не обязан иметь при себе в автомобиле бумажную квитанцию об оплате страхового полиса, поскольку сотрудники дорожной полиции проверяют действие страховки мгновенно и электронным путем через базу данных FIVA (Fichero Informativo de Vehículos Asegurados). Тем не менее, владелец по-прежнему обязан иметь действующий оформленный договор страхования.",
    linguistic_breakdown: {
      syntax_pattern: "Exención de carga física documental documental mediante verificación remota telemática ('Ya no es obligatorio llevar a bordo el recibo de pago... puesto que los agentes comprueban de forma telemática a través del FIVA').",
      deontic_modality: "EXENCIÓN DE PORTE FÍSICO DE RECIBO Y VINCULACIÓN DE VIGENCIA DE FONDO",
      modality_marker: "ya no es obligatorio llevar a bordo el recibo, comprueban de forma telemática",
      subject_target: "Conductores durante controles de tráfico",
      scope_categories: ["Recibo del seguro", "FIVA", "Comprobación telemática", "Exención de papel"],
      action_predicate: "Circulación sin necesidad del justificante bancario físico",
      conditions_exceptions: "Si se acaba de contratar la póliza hace pocas horas y no consta aún en el FIVA, conviene llevar el justificante digital o papel para evitar demoras",
      legal_consequences: "No llevar el recibo físico en papel no es sancionable, pero si la consulta en FIVA da resultado negativo se inmoviliza el coche"
    },
    key_vocabulary: [
      { term: "recibo de pago del seguro", pos: "sustantivo + locución", translation_ru: "квитанция об оплате страховки", note: "Больше не требуется возить в бардачке" },
      { term: "fichero FIVA", pos: "sigla institucional", translation_ru: "реестр застрахованных ТС (FIVA)", note: "Электронная база данных DGT и страховщиков" },
      { term: "comprobación telemática", pos: "sustantivo + adjetivo", translation_ru: "электронная проверка на месте", note: "Полиция видит статус страховки по номеру машины" }
    ]
  },
  {
    id: "T10_S34",
    section_num: 7,
    section_title_es: "7. Sanciones por carecer de seguro obligatorio: Multas e inmovilización cautelar",
    section_title_ru: "7. Наказание за отсутствие страховки: Штрафы от 601 до 3005 евро и арест авто",
    source_text_es: "Circular o mantener un vehículo sin el seguro obligatorio de responsabilidad civil en vigor acarrea graves consecuencias legales: 1) La inmovilización cautelar inmediata del vehículo por los agentes de la autoridad y su traslado al depósito municipal (con gastos a cargo del propietario); y 2) Una sanción económica que oscila entre los 601 y los 3.005 euros de multa, graduada según el tipo de vehículo, si circulaba o no y la reiteración.",
    translation_ru: "Управление или хранение транспортного средства без действующего полиса обязательного страхования влечет суровые правовые последствия: 1) Немедленный арест и задержание (inmovilización) транспортного средства полицией с эвакуацией на штрафстоянку за счет владельца; 2) Административный штраф в размере от 601 до 3005 евро, градируемый в зависимости от типа ТС, факта движения и повторности нарушения.",
    linguistic_breakdown: {
      syntax_pattern: "Régimen sancionador material acumulativo de privación de disposición patrimonial y sanción pecuniaria graduada ('acarrea graves consecuencias: inmovilización cautelar inmediata... y sanción económica que oscila entre 601 y 3.005 euros').",
      deontic_modality: "SANCIÓN ECONÓMICA AGRAVADA Y MEDIDA CAUTELAR DE SECUESTRO",
      modality_marker: "acarrea inmovilización cautelar inmediata, sanción que oscila entre 601 y 3.005 euros",
      subject_target: "Propietarios de vehículos no asegurados",
      scope_categories: ["Inmovilización del vehículo", "Multa 601 a 3.005 euros", "Depósito municipal", "Carecer de seguro"],
      action_predicate: "Precinto del vehículo y privación del derecho de circulación hasta la regularización",
      conditions_exceptions: "Para levantar la inmovilización del depósito es obligatorio contratar previamente un seguro en vigor y abonar los gastos de grúa y estancia",
      legal_consequences: "En caso de causar un accidente sin seguro, el Consorcio de Compensación de Seguros indemniza a las víctimas y repite contra el patrimonio del propietario"
    },
    key_vocabulary: [
      { term: "inmovilización cautelar", pos: "sustantivo + adjetivo", translation_ru: "задержание (арест) автомобиля", note: "Машину забирает эвакуатор на штрафстоянку" },
      { term: "multa de 601 a 3.005 euros", pos: "locución económica", translation_ru: "штраф от 601 до 3005 евро", note: "Размер штрафа за езду/хранение без страховки" },
      { term: "Consorcio de Compensación de Seguros", pos: "entidad pública", translation_ru: "Государственный страховой консорциум", note: "Взыскивает все убытки с виновника без страховки" }
    ]
  },

  // SECCIÓN 8: MANDOS, ACOMODACIÓN Y ESPEJOS RETROVISORES
  {
    id: "T10_S35",
    section_num: 8,
    section_title_es: "8. Secuencia reglamentaria de acomodación en el puesto de conducción",
    section_title_ru: "8. Регламентная последовательность регулировок на месте водителя",
    source_text_es: "Antes de iniciar la marcha, el conductor debe efectuar los reglajes del puesto de conducción en un orden riguroso: 1º Regular la banqueta del asiento en distancia y altura (de forma que las piernas queden ligeramente flexionadas al pisar los pedales a fondo); 2º Regular la inclinación del respaldo (espalda bien apoyada y muñecas apoyadas sobre la parte superior del volante sin despegar los hombros); 3º Regular el apoyacabezas; 4º Regular los espejos retrovisores (siempre con el vehículo detenido en terreno llano); y 5º Abrocharse el cinturón de seguridad.",
    translation_ru: "Перед началом движения водитель обязан выполнить регулировки водительского места в строгой последовательности: 1º Отрегулировать подушку сиденья по вылету и высоте (так, чтобы ноги оставались слегка согнутыми в коленях при полном нажатии на педали); 2º Настроить наклон спинки (спина плотно прилегает, а запястья ложатся на верхнюю точку руля без отрыва плеч); 3º Настроить подголовник; 4º Отрегулировать зеркала заднего вида (обязательно на неподвижном автомобиле на ровной площадке); 5º Пристегнуть ремень безопасности.",
    linguistic_breakdown: {
      syntax_pattern: "Protocolo cronológico ordinal preceptivo de acomodación ergonómica y seguridad ('debe efectuar los reglajes en un orden riguroso: 1º banqueta... 2º respaldo... 3º apoyacabezas... 4º espejos... 5º cinturón').",
      deontic_modality: "ORDEN TÉCNICO PREVIO OBLIGATORIO DE CONFIGURACIÓN",
      modality_marker: "debe efectuar los reglajes en un orden riguroso, siempre con el vehículo detenido",
      subject_target: "Todos los conductores antes de iniciar la marcha",
      scope_categories: ["Acomodación del conductor", "Secuencia de reglajes", "Asiento antes que espejos", "Cinturón al final"],
      action_predicate: "Ajuste biomecánico para garantizar control de mandos y visibilidad óptima",
      conditions_exceptions: "Los retrovisores NUNCA se regulan en movimiento: deben ajustarse siempre antes de arrancar y con el asiento ya reglado",
      legal_consequences: "Una mala postura fatiga al conductor, retrasa el tiempo de reacción e incrementa la gravedad de las lesiones en colisión"
    },
    key_vocabulary: [
      { term: "secuencia de reglajes", pos: "sustantivo + locución", translation_ru: "последовательность регулировок", note: "1) Сиденье -> 2) Спинка -> 3) Подголовник -> 4) Зеркала -> 5) Ремень" },
      { term: "piernas ligeramente flexionadas", pos: "sustantivo + locución", translation_ru: "ноги слегка согнуты в коленях", note: "При выжатой до пола педали сцепления/тормоза" },
      { term: "con el vehículo detenido", pos: "locución adverbial", translation_ru: "на неподвижном автомобиле", note: "Зеркала нельзя настраивать на ходу!" }
    ]
  },
  {
    id: "T10_S36",
    section_num: 8,
    section_title_es: "8. Reglaje del apoyacabezas: Altura y distancia respecto a la cabeza",
    section_title_ru: "8. Регулировка подголовника: Высота и расстояние до затылка (не более 4 см)",
    source_text_es: "El reposacabezas es un elemento de seguridad pasiva fundamental para prevenir el latigazo cervical. Para que sea eficaz debe regularse correctamente: el borde superior del apoyacabezas debe quedar situado a la misma altura que la parte superior de la cabeza (o como mínimo entre el límite superior de la cabeza y la altura de los ojos), y la distancia entre el reposacabezas y la parte posterior de la cabeza debe ser la menor posible, nunca superior a 4 centímetros.",
    translation_ru: "Подголовник — это важнейший элемент пассивной безопасности, предотвращающий хлыстовую травму шеи (latigazo cervical). Для эффективной защиты он должен быть правильно отрегулирован: верхний край подголовника должен находиться на одном уровне с макушкой головы (или как минимум между макушкой и уровнем глаз), а расстояние между подголовником и затылком должно быть минимальным — ни в коем случае не более 4 сантиметров.",
    linguistic_breakdown: {
      syntax_pattern: "Definición biomecánica preventiva con cotas métricas milimétricas de tolerancia ('el borde superior debe quedar situado a la misma altura que la parte superior de la cabeza... y la distancia debe ser la menor posible, nunca superior a 4 centímetros').",
      deontic_modality: "OBLIGACIÓN TÉCNICA BIOMECÁNICA PREVENTIVA",
      modality_marker: "debe regularse correctamente, debe quedar situado a la misma altura, nunca superior a 4 centímetros",
      subject_target: "Conductores y ocupantes de asientos con reposacabezas",
      scope_categories: ["Reposacabezas", "Latigazo cervical", "Borde superior a nivel de cabeza", "Distancia máxima 4 cm"],
      action_predicate: "Colocación de la guía del reposacabezas en la muesca adecuada",
      conditions_exceptions: "Un reposacabezas mal reglado (demasiado bajo, a la altura del cuello) puede actuar como fulcro y partir el cuello en un impacto trasero",
      legal_consequences: "La incorrecta colocación del apoyacabezas anula su función protectora pasiva homologada"
    },
    key_vocabulary: [
      { term: "latigazo cervical", pos: "sustantivo + adjetivo", translation_ru: "хлыстовая травма шеи", note: "Травма от резкого рывка головы назад при ударе сзади" },
      { term: "borde superior a la altura de la cabeza", pos: "locución descriptiva", translation_ru: "верхний край на уровне макушки", note: "Правильное высотное положение" },
      { term: "distancia no superior a 4 cm", pos: "locución métrica", translation_ru: "расстояние не более 4 см", note: "Максимальный зазор до затылка" }
    ]
  },
  {
    id: "T10_S37",
    section_num: 8,
    section_title_es: "8. Espejos retrovisores en turismos: Obligatoriedad del izquierdo e interior",
    section_title_ru: "8. Зеркала заднего вида в легковых авто: Обязательные левое и салонное (правое опционально)",
    source_text_es: "En los turismos es estrictamente obligatorio llevar dos espejos retrovisores: el exterior izquierdo y el interior central (este último debe permitir ver una zona de calzada llana de al menos 60 metros de longitud por 20 metros de anchura). El espejo retrovisor exterior derecho es opcional con carácter general; no obstante, pasará a ser OBLIGATORIO si el espejo retrovisor interior central queda inutilizado u obstaculizado (por cortinillas, equipaje, reposacabezas macizos o arrastre de remolque).",
    translation_ru: "На легковых автомобилях строго обязательны два зеркала заднего вида: левое наружное и центральное салонное (салонное зеркало должно обеспечивать обзор ровного участка дороги назад не менее 60 метров в длину и 20 метров в ширину). Правое наружное зеркало по общему правилу является опциональным (необязательным); однако оно становится СТРОГО ОБЯЗАТЕЛЬНЫМ, если центральное салонное зеркало заблокировано или не обеспечивает обзор (из-за шторок, багажа, конструкции кузова или буксировки прицепа).",
    linguistic_breakdown: {
      syntax_pattern: "Precepto de dotación visual mínima con conmutación obligatoria por ineficacia sobrevenida ('estrictamente obligatorio el exterior izquierdo y el interior central... El espejo exterior derecho es opcional pero pasará a ser OBLIGATORIO si el interior queda inutilizado u obstaculizado').",
      deontic_modality: "DOTACIÓN ÓPTICA PRECEPTIVA Y SUBSANACIÓN DE OCLUSIÓN",
      modality_marker: "es estrictamente obligatorio llevar dos, el exterior derecho es opcional pero pasará a ser obligatorio si el interior queda inutilizado",
      subject_target: "Conductores y titulares de turismos",
      scope_categories: ["Espejos retrovisores", "Exterior izquierdo (obligatorio)", "Interior central (obligatorio)", "Exterior derecho (cuando interior tapado)"],
      action_predicate: "Comprobación de la visual trasera y activación del espejo derecho supletorio",
      conditions_exceptions: "En furgonetas o vehículos comerciales sin luneta trasera transparente, los dos espejos exteriores (izquierdo y derecho) son siempre obligatorios",
      legal_consequences: "Circular sin el espejo retrovisor izquierdo o con el interior tapado sin llevar el derecho acarrea sanción de 200€"
    },
    key_vocabulary: [
      { term: "exterior izquierdo e interior (obligatorios)", pos: "locución nominal", translation_ru: "левое наружное и салонное (обязательные)", note: "Стандартная обязательная пара зеркал на легковушке" },
      { term: "exterior derecho obligatorio si interior tapado", pos: "locución condicional", translation_ru: "правое обязательно, если салонное закрыто", note: "Классическая ловушка DGT!" },
      { term: "zona de 60 metros por 20 metros", pos: "locución métrica", translation_ru: "зона обзора 60 м назад и 20 м в ширину", note: "Юридический норматив видимости салонного зеркала" }
    ]
  },
  {
    id: "T10_S38",
    section_num: 8,
    section_title_es: "8. Mandos de pie y mano: Utilización de pedales en cambio manual y automático",
    section_title_ru: "8. Педали и органы управления: Работа ног в механике и автомате",
    source_text_es: "En vehículos con cambio manual existen tres pedales: el pedal de la izquierda es el embrague (accionado exclusivamente con el pie izquierdo); el pedal central es el freno de servicio y el de la derecha el acelerador (accionados ambos exclusivamente con el pie derecho, nunca con los dos pies a la vez). En vehículos con cambio automático no existe pedal de embrague, por lo que el pie izquierdo debe permanecer siempre inmóvil en el reposapiés, utilizándose únicamente el pie derecho para alternar entre el freno y el acelerador.",
    translation_ru: "В автомобилях с механической коробкой передач имеются три педали: левая педаль — сцепление (нажимается исключительно левой ногой); средняя педаль — рабочий тормоз, а правая — газ/акселератор (обе нажимаются исключительно правой ногой, нажимать на них двумя ногами одновременно запрещено). В автомобилях с автоматической коробкой передач педаль сцепления отсутствует, поэтому левая нога должна всегда оставаться неподвижной на специальной подставке (reposapiés), а правая нога управляет и тормозом, и газом.",
    linguistic_breakdown: {
      syntax_pattern: "Asignación funcional motriz exclusiva de extremidades inferiores según configuración mecánica ('el pedal de la izquierda embrague con el pie izquierdo... freno y acelerador con el pie derecho... En automático el pie izquierdo debe permanecer inmóvil en el reposapiés utilizando únicamente el pie derecho').",
      deontic_modality: "REGLA TÉCNICA BIOMECÁNICA DE MANEJO DE MANDOS",
      modality_marker: "accionado exclusivamente con el pie izquierdo/derecho, el pie izquierdo debe permanecer siempre inmóvil",
      subject_target: "Conductores de turismos con cambio manual y automático",
      scope_categories: ["Pedales", "Embrague pie izquierdo", "Freno y acelerador pie derecho", "Cambio automático"],
      action_predicate: "Disociación motriz correcta para evitar frenadas bruscas involuntarias",
      conditions_exceptions: "Frenar con el pie izquierdo en un coche automático genera peligro grave de deceleración violenta por falta de tacto habitual",
      legal_consequences: "Un mal manejo de los pedales en examen práctico es causa de falta eliminatoria directa"
    },
    key_vocabulary: [
      { term: "pedal de embrague (pie izquierdo)", pos: "sustantivo + locución", translation_ru: "педаль сцепления (левая нога)", note: "Только на механической коробке" },
      { term: "freno y acelerador (pie derecho)", pos: "sustantivo coordinado", translation_ru: "тормоз и газ (правая нога)", note: "Правая нога поочередно управляет обеими педалями" },
      { term: "reposapiés (en automático)", pos: "sustantivo masculino", translation_ru: "подставка для левой ноги (в автомате)", note: "Левая нога в автомате отдыхает и не двигается" }
    ]
  }
];

// QUIZ BANK (38 questions, 1:1 mapped to statements, 13 A [0], 13 B [1], 12 C [2])
const quiz = [
  // quiz_t10_s01 -> T10_S01 (Correct: 0)
  {
    id: "quiz_t10_s01",
    statement_id: "T10_S01",
    section_num: 1,
    question_es: "Con el permiso de conducción de la clase B, ¿está permitido enganchar a un turismo un remolque cuya masa máxima autorizada (MMA) sea de 750 kg?",
    question_ru: "С водительским удостоверением категории B разрешено ли буксировать легковым автомобилем прицеп с разрешенной максимальной массой (MMA) 750 кг?",
    options_es: [
      "Sí, con el permiso B se puede llevar enganchado en todo caso un remolque ligero (MMA no superior a 750 kg).",
      "No, para llevar cualquier tipo de remolque se exige obligatoriamente el permiso B+E.",
      "Solo si el turismo circula sin pasajeros en los asientos traseros."
    ],
    options_ru: [
      "Да, с правами категории B в любом случае разрешено буксировать легкий прицеп (MMA не более 750 кг).",
      "Нет, для буксировки любого типа прицепа обязательно требуется категория B+E.",
      "Только если легковой автомобиль едет без пассажиров на задних сиденьях."
    ],
    correct_index: 0,
    explanation_es: "El permiso B autoriza a conducir turismos de hasta 3.500 kg de MMA con un remolque ligero (hasta 750 kg) en todo caso, pudiendo el conjunto alcanzar hasta 4.250 kg.",
    explanation_ru: "Категория B позволяет всегда буксировать легкий прицеп (до 750 кг) без каких-либо дополнительных категорий.",
    trap_warning: "Легкий прицеп (до 750 кг) с правами B можно цеплять ВСЕГДА!",
    linguistic_focus: "Permiso B: remolque ligero (hasta 750 kg de MMA) permitido en todo caso.",
    vocabulary_hints: [
      { word: "remolque ligero", ru: "легкий прицеп (до 750 кг)" },
      { word: "en todo caso", ru: "в любом случае" }
    ]
  },

  // quiz_t10_s02 -> T10_S02 (Correct: 1)
  {
    id: "quiz_t10_s02",
    statement_id: "T10_S02",
    section_num: 1,
    question_es: "Un conductor titular del permiso B con cuatro años de antigüedad, ¿puede conducir una motocicleta de 125 cm³ en Francia?",
    question_ru: "Водитель с правами категории B со стажем вождения четыре года, может ли он управлять мотоциклом объемом 125 см³ во Франции?",
    options_es: [
      "Sí, porque el permiso B de la Unión Europea convalida automáticamente las motos de 125 cc en todo el territorio comunitario.",
      "No, porque la autorización para conducir motocicletas de la clase A1 con tres años de permiso B es válida exclusivamente en territorio español.",
      "Sí, siempre que no supere los 90 km/h en autopistas francesas."
    ],
    options_ru: [
      "Да, поскольку европейские права B автоматически дают право на вождение 125 cc на всей территории ЕС.",
      "Нет, поскольку право вождения мотоциклов класса A1 со стажем категории B от 3 лет действует исключительно на территории Испании.",
      "Да, при условии, что он не превышает скорость 90 км/ч на французских автомагистралях."
    ],
    correct_index: 1,
    explanation_es: "La equivalencia que permite conducir motos de hasta 125 cc con 3 años de permiso B es una norma nacional que solo tiene validez legal dentro de España.",
    explanation_ru: "Ловушка DGT: вождение 125 cc с 3 годами прав B разрешено ТОЛЬКО внутри Испании! Во Франции или Португалии это штраф за езду без категории.",
    trap_warning: "Вождение 125 cc с правами B разрешено ИСКЛЮЧИТЕЛЬНО в Испании!",
    linguistic_focus: "Permiso B de 3 años para motos A1: exclusivamente dentro del territorio nacional.",
    vocabulary_hints: [
      { word: "exclusivamente en territorio nacional", ru: "исключительно на территории Испании" },
      { word: "antigüedad superior a tres años", ru: "стаж свыше трех лет" }
    ]
  },

  // quiz_t10_s03 -> T10_S03 (Correct: 2)
  {
    id: "quiz_t10_s03",
    statement_id: "T10_S03",
    section_num: 1,
    question_es: "¿Cuál es la edad mínima exigida con carácter general para poder obtener el permiso de conducción de la clase A (motocicletas de cualquier potencia)?",
    question_ru: "Каков минимальный возраст по общему правилу для получения водительского удостоверения категории A (мотоциклы любой мощности)?",
    options_es: [
      "18 años cumplidos y haber superado la prueba teórica específica de moto.",
      "16 años cumplidos si se dispone previamente del permiso AM de ciclomotores.",
      "20 años cumplidos y tener al menos dos años de antigüedad en el permiso A2."
    ],
    options_ru: [
      "18 полных лет и успешная сдача специального теоретического экзамена на мотоцикл.",
      "16 полных лет при наличии категории AM на мопеды.",
      "20 полных лет и не менее двух лет стажа с категорией A2."
    ],
    correct_index: 2,
    explanation_es: "Para obtener el permiso A se exigen 20 años cumplidos y ser titular previo del permiso A2 con un mínimo de dos años de experiencia, además de un curso de formación.",
    explanation_ru: "Категорию A нельзя получить сразу в 18 лет: нужно сначала получить A2, отъездить 2 года и достичь возраста 20 лет.",
    trap_warning: "Категория A требует минимум 20 лет и 2 года стажа на A2!",
    linguistic_focus: "Permiso A: 20 años cumplidos y 2 años de experiencia previa en A2.",
    vocabulary_hints: [
      { word: "antigüedad en el permiso A2", ru: "стаж с категорией A2" },
      { word: "motocicletas de cualquier potencia", ru: "мотоциклы любой мощности" }
    ]
  },

  // quiz_t10_s04 -> T10_S04 (Correct: 0)
  {
    id: "quiz_t10_s04",
    statement_id: "T10_S04",
    section_num: 1,
    question_es: "¿Cuál es el período ordinario de vigencia del permiso de conducción de la clase B para un conductor menor de 65 años?",
    question_ru: "Каков стандартный срок действия водительского удостоверения категории B для водителя моложе 65 лет?",
    options_es: [
      "Diez años, reduciéndose a cinco años a partir de que el titular cumpla los 65 años de edad.",
      "Cinco años en todo caso, independientemente de la edad del conductor.",
      "Quince años, siempre que no haya cometido infracciones con retirada de puntos."
    ],
    options_ru: [
      "Десять лет, с сокращением до пяти лет после достижения водителем 65-летнего возраста.",
      "Пять лет в любом случае, независимо от возраста водителя.",
      "Пятнадцать лет, при условии отсутствия нарушений с вычетом баллов."
    ],
    correct_index: 0,
    explanation_es: "El permiso B tiene una vigencia ordinaria de 10 años hasta los 65 años; a partir de dicha edad, la renovación debe realizarse cada 5 años.",
    explanation_ru: "Права категории B действуют 10 лет до достижения 65 лет, после чего обновляются каждые 5 лет.",
    trap_warning: "Срок действия прав B — 10 лет (после 65 лет — каждые 5 лет)!",
    linguistic_focus: "Vigencia del permiso B: 10 años ordinarios y 5 años a partir de los 65.",
    vocabulary_hints: [
      { word: "período ordinario de vigencia", ru: "стандартный срок действия" },
      { word: "a partir de los 65 años", ru: "после 65 лет" }
    ]
  },

  // quiz_t10_s05 -> T10_S05 (Correct: 1)
  {
    id: "quiz_t10_s05",
    statement_id: "T10_S05",
    section_num: 1,
    question_es: "Conducir un vehículo teniendo el permiso de conducción caducado por no haber realizado la renovación médica periódica:",
    question_ru: "Управление транспортным средством с просроченным водительским удостоверением (не пройден вовремя медицинский осмотр):",
    options_es: [
      "Es un delito penal castigado con penas de prisión de tres a seis meses.",
      "Es una infracción administrativa grave sancionada con una multa de 200 euros, sin retirada de puntos.",
      "No constituye ninguna infracción si no han transcurrido más de tres meses desde la fecha de caducidad."
    ],
    options_ru: [
      "Является уголовным преступлением, наказываемым тюремным сроком от 3 до 6 месяцев.",
      "Является грубым административным правонарушением со штрафом 200 евро, без снятия баллов.",
      "Не является нарушением, если с даты просрочки прошло менее трех месяцев."
    ],
    correct_index: 1,
    explanation_es: "Conducir con el permiso caducado es una infracción grave (200€) pero no penal ni detrae puntos; el delito del art. 384 CP se reserva a quien nunca ha obtenido permiso o ha sido privado judicialmente de él.",
    explanation_ru: "Просроченные права — это административный штраф 200 евро без потери баллов. Уголовная ответственность наступает, только если прав не было вообще.",
    trap_warning: "Езда с просроченными правами — штраф 200€, но НЕ тюрьма и НЕ потеря баллов!",
    linguistic_focus: "Permiso caducado: infracción administrativa grave (200 euros) sin pérdida de puntos.",
    vocabulary_hints: [
      { word: "permiso caducado", ru: "просроченное удостоверение" },
      { word: "infracción administrativa grave", ru: "грубое административное правонарушение" }
    ]
  },

  // quiz_t10_s06 -> T10_S06 (Correct: 2)
  {
    id: "quiz_t10_s06",
    statement_id: "T10_S06",
    section_num: 2,
    question_es: "¿Cuánto tiempo dura legalmente la condición de conductor novel para una persona que obtiene su primer permiso de conducción?",
    question_ru: "Сколько времени по закону длится статус водителя-новичка (conductor novel) для человека, впервые получившего водительские права?",
    options_es: [
      "Dos años completos a contar desde la fecha de expedición del permiso.",
      "Seis meses si supera un curso de conducción segura.",
      "Exactamente un año a contar desde la obtención del primer permiso."
    ],
    options_ru: [
      "Два полных года, считая с даты выдачи водительского удостоверения.",
      "Шесть месяцев, если он проходит курс безопасного вождения.",
      "Ровно один год, считая с момента получения первого водительского удостоверения."
    ],
    correct_index: 2,
    explanation_es: "La condición legal de conductor novel dura exactamente un año desde la obtención del primer permiso de conducción.",
    explanation_ru: "Статус водителя-новичка (и обязанность носить знак L) длится ровно 1 год.",
    trap_warning: "Статус novél и знак L длятся ровно 1 год (не путать с алкоголем — он 2 года)!",
    linguistic_focus: "Conductor novel: condición legal de exactamente un año.",
    vocabulary_hints: [
      { word: "conductor novel", ru: "водитель-новичок" },
      { word: "exactamente un año", ru: "ровно один год" }
    ]
  },

  // quiz_t10_s07 -> T10_S07 (Correct: 0)
  {
    id: "quiz_t10_s07",
    statement_id: "T10_S07",
    section_num: 2,
    question_es: "¿En qué lugar de un turismo debe colocarse obligatoriamente la placa 'L' (señal V-13) de conductor novel?",
    question_ru: "В каком месте легкового автомобиля обязательно должен устанавливаться знак новичка «L» (сигнал V-13)?",
    options_es: [
      "En la parte posterior izquierda del vehículo, en sitio bien visible.",
      "En la parte delantera derecha del parabrisas, junto al distintivo de la ITV.",
      "En el centro de la luneta posterior o en cualquiera de las ventanillas laterales."
    ],
    options_ru: [
      "В левой задней части автомобиля на хорошо видимом месте.",
      "В правой передней части лобового стекла, рядом с наклейкой техосмотра ITV.",
      "Посередине заднего стекла либо на любом из боковых стекол."
    ],
    correct_index: 0,
    explanation_es: "La placa L (señal V-13) debe colocarse obligatoriamente en la parte posterior izquierda del vehículo, en sitio visible.",
    explanation_ru: "Знак L обязан находиться сзади СЛЕВА, чтобы его видели водители при обгоне и перестроении.",
    trap_warning: "Знак L крепится строго СЗАДИ СЛЕВА (parte posterior izquierda)!",
    linguistic_focus: "Señal V-13 (placa L): colocación obligatoria en la parte posterior izquierda.",
    vocabulary_hints: [
      { word: "parte posterior izquierda", ru: "левая задняя часть" },
      { word: "sitio bien visible", ru: "хорошо видимое место" }
    ]
  },

  // quiz_t10_s08 -> T10_S08 (Correct: 1)
  {
    id: "quiz_t10_s08",
    statement_id: "T10_S08",
    section_num: 2,
    question_es: "¿Cuál es la tasa máxima de alcoholemia permitida en aire espirado para un conductor durante sus dos primeros años de carné?",
    question_ru: "Каков максимальный допустимый уровень алкоголя в выдыхаемом воздухе для водителя в течение первых двух лет после получения прав?",
    options_es: [
      "0,25 miligramos por litro de aire espirado.",
      "0,15 miligramos por litro de aire espirado (o 0,30 gramos por litro de sangre).",
      "0,50 miligramos por litro de aire espirado."
    ],
    options_ru: [
      "0,25 миллиграмма на литр выдыхаемого воздуха.",
      "0,15 миллиграмма на литр выдыхаемого воздуха (или 0,30 грамма на литр крови).",
      "0,50 миллиграмма на литр выдыхаемого воздуха."
    ],
    correct_index: 1,
    explanation_es: "Durante los dos primeros años de permiso, la tasa máxima para noveles es de 0,15 mg/l en aire (0,30 g/l en sangre). Esta tasa reducida dura dos años.",
    explanation_ru: "Для новичков норма алкоголя составляет 0,15 мг/л в воздухе (0,30 г/л в крови), и это ограничение действует первые ДВА года!",
    trap_warning: "Пониженная норма алкоголя 0,15 мг/л действует ДВА года, а не один!",
    linguistic_focus: "Alcoholemia noveles: 0,15 mg/l en aire espirado durante los dos primeros años.",
    vocabulary_hints: [
      { word: "0,15 mg/l en aire espirado", ru: "0,15 мг/л в воздухе" },
      { word: "dos primeros años de carné", ru: "первые два года стажа" }
    ]
  },

  // quiz_t10_s09 -> T10_S09 (Correct: 2)
  {
    id: "quiz_t10_s09",
    statement_id: "T10_S09",
    section_num: 2,
    question_es: "¿A qué velocidad máxima puede circular un conductor novel con un turismo por una autopista?",
    question_ru: "С какой максимальной скоростью разрешено ехать водителю-новичку на легковом автомобиле по автомагистрали?",
    options_es: [
      "A 80 km/h durante los primeros doce meses.",
      "A 100 km/h, debiendo circular obligatoriamente por el carril derecho.",
      "A 120 km/h, que es el límite genérico aplicable a cualquier turismo en autopista."
    ],
    options_ru: [
      "80 км/ч в течение первых двенадцати месяцев.",
      "100 км/ч, двигаясь исключительно по правой полосе.",
      "120 км/ч — это общий лимит, действующий для любых легковых машин на автомагистрали."
    ],
    correct_index: 2,
    explanation_es: "Los conductores noveles ya no tienen un límite específico de velocidad: se aplican exactamente los mismos límites genéricos de la vía (120 km/h en autopista).",
    explanation_ru: "Старое правило «не более 80 км/ч для новичков» давно отменено! Новички едут с той же скоростью 120 км/ч, что и все.",
    trap_warning: "У новичков НЕТ отдельного ограничения скорости: на автостраде разрешено 120 км/ч!",
    linguistic_focus: "Velocidad para noveles: límites genéricos idénticos a los del resto de conductores.",
    vocabulary_hints: [
      { word: "límites genéricos", ru: "общие скоростные лимиты" },
      { word: "120 km/h en autopista", ru: "120 км/ч на автомагистрали" }
    ]
  },

  // quiz_t10_s10 -> T10_S10 (Correct: 0)
  {
    id: "quiz_t10_s10",
    statement_id: "T10_S10",
    section_num: 3,
    question_es: "¿Con cuántos puntos en su permiso de conducción comienza un conductor novel tras aprobar el examen práctico?",
    question_ru: "С каким количеством баллов начинает водитель-новичок после успешной сдачи практического экзамена?",
    options_es: [
      "Con un saldo inicial de 8 puntos.",
      "Con un saldo de 12 puntos desde el primer día.",
      "Con 10 puntos, que aumentan a 12 si no comete infracciones en seis meses."
    ],
    options_ru: [
      "Со стартовым балансом 8 баллов.",
      "С балансом 12 баллов с самого первого дня.",
      "С 10 баллами, которые возрастают до 12 при отсутствии штрафов за полгода."
    ],
    correct_index: 0,
    explanation_es: "Todo conductor novel parte de un saldo inicial de 8 puntos. Si pasa 2 años sin cometer infracciones con pérdida de puntos, asciende a 12.",
    explanation_ru: "Новичок начинает с 8 баллов. Переход на 12 баллов происходит автоматически через 2 года безаварийной езды.",
    trap_warning: "Начальный баланс новичка — строго 8 баллов (не 12)!",
    linguistic_focus: "Saldo inicial de puntos: 8 puntos para conductores noveles.",
    vocabulary_hints: [
      { word: "saldo inicial", ru: "стартовый баланс" },
      { word: "8 puntos", ru: "8 баллов" }
    ]
  },

  // quiz_t10_s11 -> T10_S11 (Correct: 1)
  {
    id: "quiz_t10_s11",
    statement_id: "T10_S11",
    section_num: 3,
    question_es: "¿Cuál es el número máximo absoluto de puntos que puede llegar a acumular un conductor en el sistema del permiso por puntos?",
    question_ru: "Каково абсолютное максимальное количество баллов, которое может накопить водитель в балльной системе Испании?",
    options_es: [
      "12 puntos, que es el tope fijo e inmutable del permiso.",
      "15 puntos, tras encadenar sucesivas bonificaciones por no cometer infracciones.",
      "18 puntos si se realizan cursos periódicos de conducción segura."
    ],
    options_ru: [
      "12 баллов — это неизменный базовый лимит прав.",
      "15 баллов — после накопления последовательных бонусов за вождение без нарушений.",
      "18 баллов при регулярном прохождении курсов безопасного вождения."
    ],
    correct_index: 1,
    explanation_es: "El techo legal máximo del permiso por puntos en España es de 15 puntos (12 iniciales + 2 tras tres años sin multas + 1 tras otros tres años).",
    explanation_ru: "Абсолютный максимум баллов в Испании — 15 баллов. Больше 15 накопить невозможно ни при каких условиях.",
    trap_warning: "Абсолютный максимум баллов — 15 (не 12 и не 18)!",
    linguistic_focus: "Máximo legal de puntos: 15 puntos acumulables por buen comportamiento.",
    vocabulary_hints: [
      { word: "máximo absoluto", ru: "абсолютный максимум" },
      { word: "15 puntos", ru: "15 баллов" }
    ]
  },

  // quiz_t10_s12 -> T10_S12 (Correct: 2)
  {
    id: "quiz_t10_s12",
    statement_id: "T10_S12",
    section_num: 3,
    question_es: "¿Cuáles son las únicas cantidades de puntos que la ley permite restar por la comisión de una infracción?",
    question_ru: "Какое количество баллов закон позволяет списывать за совершение одного правонарушения?",
    options_es: [
      "Cualquier número entre 1 y 10 puntos según el criterio del agente.",
      "Exclusivamente 1, 3 o 5 puntos.",
      "Únicamente 2, 3, 4 o 6 puntos por infracción cometida."
    ],
    options_ru: [
      "Любое число от 1 до 10 баллов по усмотрению сотрудника полиции.",
      "Исключительно 1, 3 или 5 баллов.",
      "Исключительно 2, 3, 4 или 6 баллов за совершенное правонарушение."
    ],
    correct_index: 2,
    explanation_es: "La Ley de Tráfico solo tipifica detracciones de 2, 3, 4 o 6 puntos. No existen en la legislación española multas que resten 1 o 5 puntos.",
    explanation_ru: "В Испании баллы снимаются только номиналами: 2, 3, 4 или 6 баллов. Снятия 1 или 5 баллов в законе не существует!",
    trap_warning: "Снимаются ТОЛЬКО 2, 3, 4 или 6 баллов! 1 и 5 баллов не существует.",
    linguistic_focus: "Escala de detracción: únicamente 2, 3, 4 o 6 puntos por infracción.",
    vocabulary_hints: [
      { word: "detracción de puntos", ru: "снятие баллов" },
      { word: "únicamente 2, 3, 4 o 6", ru: "только 2, 3, 4 или 6" }
    ]
  },

  // quiz_t10_s13 -> T10_S13 (Correct: 0)
  {
    id: "quiz_t10_s13",
    statement_id: "T10_S13",
    section_num: 3,
    question_es: "¿Cuántos puntos del carné se pierden por utilizar el teléfono móvil sujetándolo con la mano mientras se conduce?",
    question_ru: "Сколько баллов водительского удостоверения снимается за использование мобильного телефона, удерживаемого в руке во время движения?",
    options_es: [
      "6 puntos, además de una sanción económica de 200 euros.",
      "3 puntos si la llamada dura menos de un minuto.",
      "Ningún punto si el vehículo se encuentra parado ante un semáforo en rojo."
    ],
    options_ru: [
      "6 баллов, а также денежный штраф в размере 200 евро.",
      "3 балла, если звонок длится менее одной минуты.",
      "Ни одного балла, если машина стоит перед красным сигналом светофора."
    ],
    correct_index: 0,
    explanation_es: "La reforma de la Ley de Tráfico elevó a 6 puntos la detracción por conducir sujetando con la mano dispositivos de telefonía móvil.",
    explanation_ru: "По новой редакции закона держать телефон в руке за рулем наказывается списанием 6 баллов и штрафом 200€ (даже на светофоре!).",
    trap_warning: "Держать телефон в руке за рулем = минус 6 БАЛЛОВ!",
    linguistic_focus: "Móvil sujetándolo con la mano: pérdida de 6 puntos y 200 euros.",
    vocabulary_hints: [
      { word: "sujetándolo con la mano", ru: "удерживая телефон в руке" },
      { word: "pérdida de 6 puntos", ru: "снятие 6 баллов" }
    ]
  },

  // quiz_t10_s14 -> T10_S14 (Correct: 1)
  {
    id: "quiz_t10_s14",
    statement_id: "T10_S14",
    section_num: 3,
    question_es: "¿Cuántos puntos se detraen a un conductor que no lleva abrochado el cinturón de seguridad mientras circula?",
    question_ru: "Сколько баллов снимается с водителя, который не пристегнут ремнем безопасности во время движения?",
    options_es: [
      "2 puntos, si es la primera vez que comete la infracción.",
      "4 puntos, además de una sanción económica de 200 euros.",
      "6 puntos en cualquier vía interurbana."
    ],
    options_ru: [
      "2 балла, если нарушение совершено впервые.",
      "4 балла, а также денежный штраф в размере 200 евро.",
      "6 баллов на любой загородной трассе."
    ],
    correct_index: 1,
    explanation_es: "No hacer uso del cinturón de seguridad, del casco de protección o de los sistemas de retención infantil (SRI) está castigado con la detracción de 4 puntos.",
    explanation_ru: "Непристегнутый ремень безопасности карается снятием 4 баллов и штрафом 200€ (ранее было 3 балла).",
    trap_warning: "Непристегнутый ремень = минус 4 балла (а не 3)!",
    linguistic_focus: "No usar cinturón de seguridad: detracción de 4 puntos y 200 euros.",
    vocabulary_hints: [
      { word: "cinturón de seguridad", ru: "ремень безопасности" },
      { word: "detracción de 4 puntos", ru: "снятие 4 баллов" }
    ]
  },

  // quiz_t10_s15 -> T10_S15 (Correct: 2)
  {
    id: "quiz_t10_s15",
    statement_id: "T10_S15",
    section_num: 3,
    question_es: "Como norma general, ¿cuál es el número máximo de puntos que puede perder un conductor en un solo día?",
    question_ru: "По общему правилу, каково максимальное количество баллов, которое может потерять водитель за один день?",
    options_es: [
      "No existe ningún límite: se pierden todos los puntos que correspondan a las multas de ese día.",
      "4 puntos en vías urbanas y 6 puntos en autopistas.",
      "8 puntos en un solo día, salvo que concurra alguna infracción muy grave (en cuyo caso se pueden perder todos)."
    ],
    options_ru: [
      "Лимита нет: списываются абсолютно все баллы по всем штрафам за этот день.",
      "4 балла в городе и 6 баллов на автомагистралях.",
      "8 баллов за одни сутки, кроме случаев совершения особо тяжких нарушений (когда можно потерять все баллы)."
    ],
    correct_index: 2,
    explanation_es: "El tope ordinario diario de pérdida de puntos es de 8 puntos; no obstante, si se cometen infracciones muy graves (alcohol, drogas, temeraria), se pierden todos sin límite diario.",
    explanation_ru: "Максимальный суточный лимит списания — 8 баллов, НО при очень серьезных нарушениях (алкоголь, наркотики, антирадар) снимаются все баллы без ограничений.",
    trap_warning: "Суточный лимит — 8 баллов, НО при очень тяжких нарушениях сгорают ВСЕ баллы!",
    linguistic_focus: "Límite diario: máximo de 8 puntos al día, salvo infracciones muy graves.",
    vocabulary_hints: [
      { word: "límite diario", ru: "суточный лимит" },
      { word: "salvo infracciones muy graves", ru: "кроме особо тяжких нарушений" }
    ]
  },

  // quiz_t10_s16 -> T10_S16 (Correct: 0)
  {
    id: "quiz_t10_s16",
    statement_id: "T10_S16",
    section_num: 4,
    question_es: "¿Cada cuánto tiempo puede realizar un curso de sensibilización y reeducación vial para recuperación parcial de puntos un conductor no profesional?",
    question_ru: "Как часто может проходить курс переобучения для частичного восстановления баллов обычный водитель (не профессионал)?",
    options_es: [
      "Una vez cada dos años.",
      "Una vez al año en cualquier momento.",
      "Cada seis meses si ha perdido más de la mitad de sus puntos."
    ],
    options_ru: [
      "Один раз в два года.",
      "Один раз в год в любое время.",
      "Каждые шесть месяцев, если он потерял больше половины своих баллов."
    ],
    correct_index: 0,
    explanation_es: "Los conductores particulares solo pueden realizar el curso de recuperación parcial (12 horas) una vez cada 2 años; los profesionales pueden hacerlo una vez al año.",
    explanation_ru: "Частный водитель может проходить курс частичного восстановления баллов (12 часов) не чаще чем 1 раз в 2 года.",
    trap_warning: "Частный водитель может проходить курс восстановления баллов только 1 раз в 2 года!",
    linguistic_focus: "Curso de recuperación parcial: una vez cada dos años para particulares.",
    vocabulary_hints: [
      { word: "recuperación parcial", ru: "частичное восстановление" },
      { word: "una vez cada dos años", ru: "один раз в два года" }
    ]
  },

  // quiz_t10_s17 -> T10_S17 (Correct: 1)
  {
    id: "quiz_t10_s17",
    statement_id: "T10_S17",
    section_num: 4,
    question_es: "¿Cuántos puntos se bonifican a un conductor por superar con éxito un curso homologado de conducción segura y eficiente?",
    question_ru: "Сколько баллов начисляется водителю за успешное прохождение сертифицированного курса безопасного и эффективного вождения?",
    options_es: [
      "4 puntos directos sin límite máximo.",
      "2 puntos adicionales, siempre que no se sobrepase el techo legal de 15 puntos.",
      "1 punto por cada año de antigüedad del permiso."
    ],
    options_ru: [
      "4 балла напрямую без ограничения максимума.",
      "2 дополнительных балла, при условии непревышения установленного потолка в 15 баллов.",
      "1 балл за каждый год водительского стажа."
    ],
    correct_index: 1,
    explanation_es: "Superar un curso oficial de conducción segura otorga una bonificación de 2 puntos, hasta alcanzar como máximo el techo legal de 15 puntos.",
    explanation_ru: "Курсы безопасного вождения премируются начислением 2 баллов в реестр водителя (но не выше 15).",
    trap_warning: "Курс безопасного вождения дает бонус +2 балла!",
    linguistic_focus: "Cursos de conducción segura: bonificación de 2 puntos hasta el tope de 15.",
    vocabulary_hints: [
      { word: "conducción segura y eficiente", ru: "безопасное и эффективное вождение" },
      { word: "bonificación de dos puntos", ru: "бонус в 2 балла" }
    ]
  },

  // quiz_t10_s18 -> T10_S18 (Correct: 2)
  {
    id: "quiz_t10_s18",
    statement_id: "T10_S18",
    section_num: 4,
    question_es: "¿Cuánto tiempo debe transcurrir sin cometer infracciones con pérdida de puntos para que un conductor recupere automáticamente los 12 puntos iniciales?",
    question_ru: "Сколько времени должно пройти без нарушений с потерей баллов, чтобы водитель автоматически вернул свои 12 исходных баллов?",
    options_es: [
      "Un año para infracciones leves y dos años para infracciones graves.",
      "Tres años continuados para cualquier tipo de infracción cometida.",
      "Dos años continuados sin sanciones firmes con pérdida de puntos para cualquier infracción."
    ],
    options_ru: [
      "Один год при легких нарушениях и два года при грубых.",
      "Три года непрерывно для любого типа совершенных ранее нарушений.",
      "Два года непрерывно без штрафов с вычетом баллов для любых нарушений."
    ],
    correct_index: 2,
    explanation_es: "Tras la reforma legal, el plazo para recuperar los 12 puntos por transcurso del tiempo quedó unificado en 2 años sin sanciones para todas las infracciones.",
    explanation_ru: "Срок автоматического восстановления до 12 баллов теперь ЕДИНЫЙ: ровно 2 года без нарушений для всех типов штрафов!",
    trap_warning: "Срок восстановления до 12 баллов — строго 2 ГОДА без штрафов!",
    linguistic_focus: "Recuperación por tiempo: dos años continuados sin infracciones para volver a 12 puntos.",
    vocabulary_hints: [
      { word: "dos años continuados", ru: "два года подряд" },
      { word: "recuperar los 12 puntos", ru: "вернуть 12 баллов" }
    ]
  },

  // quiz_t10_s19 -> T10_S19 (Correct: 0)
  {
    id: "quiz_t10_s19",
    statement_id: "T10_S19",
    section_num: 4,
    question_es: "Cuando un conductor pierde la totalidad de los puntos de su carné, ¿puede seguir conduciendo legalmente hasta que compre un coche nuevo?",
    question_ru: "Когда водитель теряет все баллы своего удостоверения, имеет ли он право продолжать водить автомобиль?",
    options_es: [
      "No, queda legalmente inhabilitado para conducir desde que se le notifica la pérdida de vigencia, debiendo entregar su carné.",
      "Sí, dispone de un período de gracia de tres meses para conducir por vías urbanas.",
      "Sí, siempre que circule acompañado por un conductor experimentado en el asiento del copiloto."
    ],
    options_ru: [
      "Нет, он полностью лишается права управления с момента вручения решения об утрате силы прав и обязан сдать документ.",
      "Да, у него есть льготный период в три месяца для поездок по городу.",
      "Да, при условии, что рядом на переднем сиденье находится опытный водитель."
    ],
    correct_index: 0,
    explanation_es: "La pérdida total de puntos declara la pérdida de vigencia del permiso; conducir a partir de la notificación formal es delito penal (art. 384 CP).",
    explanation_ru: "При 0 баллов водитель теряет право садиться за руль. Езда после уведомления является уголовным преступлением!",
    trap_warning: "При 0 баллов садиться за руль ЗАПРЕЩЕНО — это уголовное преступление!",
    linguistic_focus: "Pérdida de vigencia: inhabilitación absoluta para conducir y entrega física del carné.",
    vocabulary_hints: [
      { word: "inhabilitado para conducir", ru: "лишен права вождения" },
      { word: "pérdida de vigencia", ru: "утрата действия прав" }
    ]
  },

  // quiz_t10_s20 -> T10_S20 (Correct: 1)
  {
    id: "quiz_t10_s20",
    statement_id: "T10_S20",
    section_num: 4,
    question_es: "¿Cuánto tiempo debe esperar un conductor particular no profesional para poder obtener un nuevo permiso tras haber perdido todos los puntos por primera vez?",
    question_ru: "Сколько времени должен выждать обычный частный водитель, чтобы получить новые права после первой потери всех баллов?",
    options_es: [
      "Tres meses a contar desde la notificación de la pérdida de vigencia.",
      "Seis meses a contar desde la notificación de la pérdida de vigencia.",
      "Un año completo en cualquier circunstancia."
    ],
    options_ru: [
      "Три месяца с момента вручения решения о лишении прав.",
      "Шесть месяцев с момента вручения решения о лишении прав.",
      "Один полный год при любых обстоятельствах."
    ],
    correct_index: 1,
    explanation_es: "El período de inhabilitación para conductores no profesionales es de 6 meses (3 meses para conductores profesionales) en la primera pérdida de vigencia.",
    explanation_ru: "Период ожидания (лишения прав) для обычного водителя составляет 6 месяцев (для профессионала — 3 месяца).",
    trap_warning: "Срок лишения за баллы: 6 месяцев для частников и 3 месяца для профи!",
    linguistic_focus: "Inhabilitación por puntos: seis meses para particulares (tres meses profesionales).",
    vocabulary_hints: [
      { word: "seis meses", ru: "шесть месяцев" },
      { word: "tres meses para profesionales", ru: "три месяца для профессионалов" }
    ]
  },

  // quiz_t10_s21 -> T10_S21 (Correct: 2)
  {
    id: "quiz_t10_s21",
    statement_id: "T10_S21",
    section_num: 4,
    question_es: "¿Qué requisitos formativos y de examen se exigen para recuperar el permiso tras agotar todos los puntos?",
    question_ru: "Какие требования по обучению и экзаменам предъявляются для восстановления прав после потери всех баллов?",
    options_es: [
      "Únicamente pagar las tasas pendientes sin necesidad de ningún curso.",
      "Repetir obligatoriamente el examen práctico de circulación por vías abiertas.",
      "Superar un curso de 24 horas de sensibilización y aprobar un examen teórico en la Jefatura de Tráfico."
    ],
    options_ru: [
      "Исключительно оплатить госпошлину без прохождения каких-либо курсов.",
      "Обязательно пересдать практический экзамен по вождению в городе.",
      "Пройти 24-часовой курс переобучения и сдать теоретический экзамен в дорожной полиции DGT."
    ],
    correct_index: 2,
    explanation_es: "La recuperación del permiso tras perder todos los puntos exige realizar un curso de 24 horas y superar un examen teórico en Tráfico (no se repite el examen práctico).",
    explanation_ru: "Для возврата прав нужно отсидеть 24 часа курса и сдать теорию в DGT. Практику в городе заново сдавать НЕ нужно!",
    trap_warning: "Восстановление прав: курс 24 часа + ТЕОРИЯ (практику в городе сдавать НЕ нужно)!",
    linguistic_focus: "Recuperación tras pérdida total: curso de 24 horas y examen teórico en Tráfico.",
    vocabulary_hints: [
      { word: "curso de 24 horas", ru: "курс 24 часа" },
      { word: "examen teórico en Tráfico", ru: "теоретический экзамен в DGT" }
    ]
  },

  // quiz_t10_s22 -> T10_S22 (Correct: 0)
  {
    id: "quiz_t10_s22",
    statement_id: "T10_S22",
    section_num: 5,
    question_es: "¿Qué acredita y para qué sirve el permiso de circulación de un vehículo?",
    question_ru: "Что подтверждает и для чего служит свидетельство о регистрации автомобиля (Permiso de circulación)?",
    options_es: [
      "Acredita que el vehículo está matriculado en Tráfico y autoriza su circulación por las vías públicas.",
      "Acredita que el conductor ha aprobado el examen práctico de conducir.",
      "Acredita exclusivamente que el vehículo dispone de un seguro a todo riesgo contratado."
    ],
    options_ru: [
      "Подтверждает постановку автомобиля на государственный учет в DGT и разрешает его движение по дорогам.",
      "Подтверждает, что водитель успешно сдал практический экзамен по вождению.",
      "Подтверждает исключительно факт наличия полиса полного каско (todo riesgo)."
    ],
    correct_index: 0,
    explanation_es: "El permiso de circulación es el documento que acredita la matrícula del vehículo y le autoriza legalmente a circular por las vías públicas.",
    explanation_ru: "Permiso de circulación — это техпаспорт автомобиля: он подтверждает регистрацию машины и дает право выезжать на дороги.",
    trap_warning: "Permiso de circulación относится к АВТОМОБИЛЮ (техпаспорт), а не к водителю!",
    linguistic_focus: "Permiso de circulación: acredita la matriculación y autoriza a circular.",
    vocabulary_hints: [
      { word: "permiso de circulación", ru: "свидетельство о регистрации автомобиля" },
      { word: "acredita la matriculación", ru: "подтверждает постановку на учет" }
    ]
  },

  // quiz_t10_s23 -> T10_S23 (Correct: 1)
  {
    id: "quiz_t10_s23",
    statement_id: "T10_S23",
    section_num: 5,
    question_es: "Si el titular de un vehículo cambia de domicilio, ¿en qué plazo máximo está obligado a comunicarlo a la Jefatura de Tráfico?",
    question_ru: "Если владелец автомобиля меняет адрес проживания, в какой максимальный срок он обязан уведомить об этом полицию Tráfico?",
    options_es: [
      "En el plazo de 30 días naturales.",
      "En el plazo de 15 días desde que se produzca el cambio de domicilio.",
      "No está obligado a comunicarlo si el vehículo no sale de la provincia."
    ],
    options_ru: [
      "В срок 30 календарных дней.",
      "В срок 15 дней с момента смены места жительства.",
      "Он не обязан уведомлять, если автомобиль не выезжает за пределы провинции."
    ],
    correct_index: 1,
    explanation_es: "Cualquier variación en el domicilio del titular del permiso de circulación debe comunicarse a Tráfico en el plazo perentorio de 15 días.",
    explanation_ru: "О смене прописки владельца машины нужно уведомить дорожную полицию в течение 15 дней.",
    trap_warning: "Смена адреса владельца автомобиля сообщается в DGT в течение 15 ДНЕЙ!",
    linguistic_focus: "Cambio de domicilio del titular: plazo legal improrrogable de 15 días.",
    vocabulary_hints: [
      { word: "cambio de domicilio", ru: "смена адреса / прописки" },
      { word: "plazo de 15 días", ru: "срок 15 дней" }
    ]
  },

  // quiz_t10_s24 -> T10_S24 (Correct: 2)
  {
    id: "quiz_t10_s24",
    statement_id: "T10_S24",
    section_num: 5,
    question_es: "Al vender un vehículo usado, ¿qué plazos tienen el vendedor y el comprador ante la Jefatura de Tráfico?",
    question_ru: "При продаже подержанного автомобиля какие сроки установлены для продавца и покупателя перед полицией Tráfico?",
    options_es: [
      "Ambos disponen de un plazo idéntico de 60 días naturales.",
      "El vendedor no tiene que hacer nada y el comprador dispone de un año.",
      "El vendedor debe notificar la venta en 10 días y el comprador debe solicitar la transferencia a su nombre en 30 días."
    ],
    options_ru: [
      "Оба имеют одинаковый срок 60 календарных дней.",
      "Продавец ничего делать не обязан, а у покупателя есть один год.",
      "Продавец обязан заявить о продаже за 10 дней, а покупатель обязан переоформить техпаспорт за 30 дней."
    ],
    correct_index: 2,
    explanation_es: "En una compraventa: el vendedor dispone de 10 días para notificar la transmisión; el comprador tiene 30 días para tramitar el nuevo permiso de circulación.",
    explanation_ru: "Золотое правило купли-продажи DGT: продавцу дается 10 дней на уведомление о сделке, а покупателю — 30 дней на переоформление.",
    trap_warning: "Продажа авто: 10 дней продавцу и 30 дней покупателю!",
    linguistic_focus: "Transmisión de vehículo: 10 días el vendedor y 30 días el comprador.",
    vocabulary_hints: [
      { word: "vendedor (10 días)", ru: "продавец (10 дней на уведомление)" },
      { word: "comprador (30 días)", ru: "покупатель (30 дней на переоформление)" }
    ]
  },

  // quiz_t10_s25 -> T10_S25 (Correct: 0)
  {
    id: "quiz_t10_s25",
    statement_id: "T10_S25",
    section_num: 6,
    question_es: "Si instalamos en nuestro turismo un enganche homologado para arrastrar un remolque, ¿debemos legalizarlo en la ITV?",
    question_ru: "Если мы установили на наш легковой автомобиль сертифицированный фаркоп для прицепа, обязаны ли мы оформить его в ITV?",
    options_es: [
      "Sí, porque la instalación de un enganche es una reforma de importancia que debe ser inspeccionada y anotada en la tarjeta ITV.",
      "No, si el enganche está homologado por el fabricante no requiere ningún trámite administrativo.",
      "Solo si el remolque que se va a enganchar supera los 1.500 kg de MMA."
    ],
    options_ru: [
      "Да, поскольку установка фаркопа — это существенное изменение конструкции, подлежащее проверке и внесению в карту ITV.",
      "Нет, если фаркоп сертифицирован заводом-изготовителем, никаких процедур не требуется.",
      "Только если буксируемый прицеп превышает 1500 кг массы MMA."
    ],
    correct_index: 0,
    explanation_es: "Instalar un enganche se considera reforma de importancia: es obligatorio pasar por la estación ITV para su inspección e inscripción en la tarjeta técnica.",
    explanation_ru: "Установка фаркопа — это reforma de importancia. Ее обязательно нужно зарегистрировать и вписать в карту ITV в течение установленного срока.",
    trap_warning: "Любой фаркоп требует обязательного техосмотра и записи в карте ITV!",
    linguistic_focus: "Reformas de importancia (enganche): homologación e inscripción obligatoria en tarjeta ITV.",
    vocabulary_hints: [
      { word: "enganche de remolque", ru: "фаркоп для прицепа" },
      { word: "reforma de importancia", ru: "существенное изменение конструкции" }
    ]
  },

  // quiz_t10_s26 -> T10_S26 (Correct: 1)
  {
    id: "quiz_t10_s26",
    statement_id: "T10_S26",
    section_num: 6,
    question_es: "Un turismo particular nuevo matriculado hace seis años, ¿con qué periodicidad debe pasar la inspección técnica periódica (ITV)?",
    question_ru: "Новый частный легковой автомобиль, зарегистрированный шесть лет назад, с какой периодичностью обязан проходить техосмотр (ITV)?",
    options_es: [
      "Cada año de forma obligatoria.",
      "Cada dos años (bienal), ya que tiene entre cuatro y diez años de antigüedad.",
      "Sigue exento hasta que cumpla los ocho años desde su compra."
    ],
    options_ru: [
      "Каждый год в обязательном порядке.",
      "Каждые два года (bienal), поскольку его возраст составляет от четырех до десяти лет.",
      "Продолжает быть освобожденным до достижения восьми лет с момента покупки."
    ],
    correct_index: 1,
    explanation_es: "Los turismos particulares pasan la ITV: hasta 4 años exentos; de 4 a 10 años cada 2 años (bienal); y con más de 10 años, anualmente.",
    explanation_ru: "Машине 6 лет — она попадает в интервал «от 4 до 10 лет», поэтому техосмотр проходится каждые 2 года.",
    trap_warning: "Возраст от 4 до 10 лет = техосмотр раз в 2 года (bienal)!",
    linguistic_focus: "Periodicidad ITV turismos: de 4 a 10 años de antigüedad se pasa cada 2 años.",
    vocabulary_hints: [
      { word: "de 4 a 10 años", ru: "от 4 до 10 лет возраста" },
      { word: "bienal (cada dos años)", ru: "раз в два года" }
    ]
  },

  // quiz_t10_s27 -> T10_S27 (Correct: 2)
  {
    id: "quiz_t10_s27",
    statement_id: "T10_S27",
    section_num: 6,
    question_es: "¿A los cuántos años de antigüedad debe pasar su primera inspección técnica periódica (ITV) un ciclomotor de dos ruedas?",
    question_ru: "Через сколько лет после первой регистрации обязан пройти свой первый техосмотр (ITV) двухколесный мопед?",
    options_es: [
      "A los cuatro años, igual que los turismos.",
      "A los dos años desde su matriculación.",
      "A los tres años de antigüedad, pasando después cada dos años de forma bienal."
    ],
    options_ru: [
      "Через четыре года, так же как легковые автомобили.",
      "Через два года с момента постановки на учет.",
      "Через три года после регистрации, проходя затем техосмотр каждые два года."
    ],
    correct_index: 2,
    explanation_es: "Los ciclomotores están exentos de ITV durante los primeros 3 años; superados los 3 años, pasan la ITV cada 2 años de por vida.",
    explanation_ru: "Мопеды проходят первую ITV в возрасте 3 лет (в отличие от мотоциклов и легковых машин, у которых первая проверка в 4 года!).",
    trap_warning: "Мопеды проходят первую ITV через 3 года, а мотоциклы — через 4 года!",
    linguistic_focus: "ITV ciclomotores: exentos hasta los 3 años y luego bienal.",
    vocabulary_hints: [
      { word: "ciclomotores (tres años)", ru: "мопеды (первая проверка через 3 года)" },
      { word: "bienal de por vida", ru: "каждые два года пожизненно" }
    ]
  },

  // quiz_t10_s28 -> T10_S28 (Correct: 0)
  {
    id: "quiz_t10_s28",
    statement_id: "T10_S28",
    section_num: 6,
    question_es: "¿Dónde debe colocarse obligatoriamente la pegatina de la ITV (señal V-19) en un turismo?",
    question_ru: "Где обязательно должна быть наклеена наклейка пройденного техосмотра ITV (сигнал V-19) в легковом автомобиле?",
    options_es: [
      "En el ángulo superior derecho del parabrisas por su cara interior.",
      "En el ángulo inferior izquierdo del parabrisas junto al retrovisor.",
      "En el centro de la luneta posterior para que la vean los coches que nos siguen."
    ],
    options_ru: [
      "В правом верхнем углу лобового стекла с внутренней стороны.",
      "В левом нижнем углу лобового стекла рядом с зеркалом.",
      "Посередине заднего стекла, чтобы ее видели едущие сзади автомобили."
    ],
    correct_index: 0,
    explanation_es: "La señal V-19 de la ITV debe colocarse en el ángulo superior derecho del parabrisas por su cara interior (visto desde dentro del coche).",
    explanation_ru: "Наклейка ITV клеится строго в правом верхнем углу лобового стекла изнутри салона.",
    trap_warning: "Наклейка ITV клеится СВЕРХУ СПРАВА изнутри лобового стекла!",
    linguistic_focus: "Señal V-19 (ITV): ángulo superior derecho del parabrisas por su cara interior.",
    vocabulary_hints: [
      { word: "ángulo superior derecho", ru: "правый верхний угол" },
      { word: "cara interior del parabrisas", ru: "внутренняя сторона лобового стекла" }
    ]
  },

  // quiz_t10_s29 -> T10_S29 (Correct: 1)
  {
    id: "quiz_t10_s29",
    statement_id: "T10_S29",
    section_num: 6,
    question_es: "Si un turismo obtiene un resultado DESFAVORABLE en la inspección técnica (ITV) por defectos graves, ¿para qué desplazamientos está autorizado?",
    question_ru: "Если легковой автомобиль получил НЕБЛАГОПРИЯТНЫЙ (Desfavorable) результат техосмотра из-за серьезных неисправностей, для каких поездок он допущен?",
    options_es: [
      "Puede circular libremente durante dos meses hasta que consiga cita en el taller.",
      "Únicamente para trasladarse desde la estación ITV al taller de reparación y de este a la estación ITV en un plazo de dos meses.",
      "Está prohibido mover el coche del centro ITV y debe retirarse obligatoriamente en grúa."
    ],
    options_ru: [
      "Он может свободно ездить в течение двух месяцев, пока не найдет свободное время в автосервисе.",
      "Исключительно для поездки со станции ITV в автосервис и обратно на станцию ITV в срок до двух месяцев.",
      "Автомобиль запрещено двигать со станции ITV, и его обязательно увозят на эвакуаторе."
    ],
    correct_index: 1,
    explanation_es: "Con ITV desfavorable el vehículo solo puede circular para ir al taller y volver a la ITV en el plazo máximo de 2 meses. (La grúa obligatoria es para ITV negativa).",
    explanation_ru: "При ITV Desfavorable можно ехать своим ходом, но ТОЛЬКО в автосервис и обратно на техосмотр в течение 2 месяцев.",
    trap_warning: "ITV Desfavorable = ехать можно ТОЛЬКО в автосервис и на ITV!",
    linguistic_focus: "ITV Desfavorable: autorizado exclusivamente para desplazarse al taller y volver a la ITV.",
    vocabulary_hints: [
      { word: "ITV desfavorable", ru: "неблагоприятный техосмотр (дефекты graves)" },
      { word: "exclusivamente al taller y a la ITV", ru: "только в сервис и на техосмотр" }
    ]
  },

  // quiz_t10_s30 -> T10_S30 (Correct: 2)
  {
    id: "quiz_t10_s30",
    statement_id: "T10_S30",
    section_num: 6,
    question_es: "¿Cuál es la consecuencia directa de obtener un resultado NEGATIVO en la inspección técnica periódica (ITV)?",
    question_ru: "Каковы прямые последствия получения результата «ОТРИЦАТЕЛЬНЫЙ» (Negativa) при прохождении техосмотра ITV?",
    options_es: [
      "Se concede un plazo de quince días para circular solo de día con las luces encendidas.",
      "El vehículo puede circular hasta el taller siempre que lo conduzca un mecánico profesional.",
      "El vehículo queda inmovilizado de inmediato y su traslado al taller debe realizarse obligatoriamente mediante grúa."
    ],
    options_ru: [
      "Предоставляется льготный срок 15 дней для поездок только днем с включенными фарами.",
      "Автомобиль может доехать до сервиса при условии, что им управляет профессиональный автомеханик.",
      "Автомобиль немедленно арестовывается на станции, а его транспортировка в сервис разрешена только на эвакуаторе."
    ],
    correct_index: 2,
    explanation_es: "Con resultado Negativo (defectos muy graves que suponen peligro inminente), está totalmente prohibido circular por medios propios: el traslado debe hacerse obligatoriamente en grúa.",
    explanation_ru: "При ITV Negativa машина признана смертельно опасной: ехать своим ходом нельзя ни метра, только на эвакуаторе!",
    trap_warning: "ITV Negativa = эвакуатор ОБЯЗАТЕЛЕН, своим ходом ехать запрещено!",
    linguistic_focus: "ITV Negativa: inmovilización inmediata y traslado obligatorio en grúa.",
    vocabulary_hints: [
      { word: "ITV negativa", ru: "отрицательный техосмотр (опасность muy grave)" },
      { word: "traslado obligatorio mediante grúa", ru: "перевозка строго на эвакуаторе" }
    ]
  },

  // quiz_t10_s31 -> T10_S31 (Correct: 0)
  {
    id: "quiz_t10_s31",
    statement_id: "T10_S31",
    section_num: 7,
    question_es: "Un turismo que no se utiliza nunca y que permanece siempre estacionado en el garaje privado cerrado de una vivienda, ¿está obligado a tener seguro en vigor?",
    question_ru: "Легковой автомобиль, который никогда не эксплуатируется и постоянно стоит в закрытом частном гараже дома, обязан ли иметь действующую страховку?",
    options_es: [
      "Sí, todo vehículo matriculado debe tener seguro obligatorio, salvo que se tramite formalmente su baja temporal en Tráfico.",
      "No, los vehículos guardados en propiedades privadas están legalmente exentos de todo seguro.",
      "Solo si el garaje tiene acceso directo a una vía pública abierta a la circulación."
    ],
    options_ru: [
      "Да, любое зарегистрированное ТС обязано иметь страховку, если только оно официально не снято с учета в DGT (baja temporal).",
      "Нет, автомобили, находящиеся в частной собственности, освобождены от обязательного страхования.",
      "Только если гараж имеет прямой выезд на улицу общего пользования."
    ],
    correct_index: 0,
    explanation_es: "Todo vehículo matriculado debe mantener el seguro obligatorio de responsabilidad civil en vigor, aunque no circule y esté en garaje, salvo que se dé de baja en Tráfico.",
    explanation_ru: "Классическая ловушка DGT: машина в гараже ОБЯЗАНА быть застрахована, пока с нее не сняли номера (baja temporal)!",
    trap_warning: "Даже стоящая в гараже неисправная машина ОБЯЗАНА иметь страховку, пока не оформлена baja temporal!",
    linguistic_focus: "Seguro obligatorio: preceptivo para todo vehículo matriculado, incluso en garaje privado.",
    vocabulary_hints: [
      { word: "estacionado en garaje privado", ru: "стоящий в частном гараже" },
      { word: "baja temporal en Tráfico", ru: "временное снятие с учета в полиции" }
    ]
  },

  // quiz_t10_s32 -> T10_S32 (Correct: 1)
  {
    id: "quiz_t10_s32",
    statement_id: "T10_S32",
    section_num: 7,
    question_es: "En un accidente de tráfico con culpa exclusiva de nuestro conductor, ¿cubre el Seguro Obligatorio de Responsabilidad Civil los daños corporales de dicho conductor?",
    question_ru: "В ДТП, произошедшем по исключительной вине нашего водителя, покрывает ли обязательная страховка (SOA) телесные повреждения самого виновного водителя?",
    options_es: [
      "Sí, el Seguro Obligatorio cubre siempre los gastos médicos de todos los implicados sin excepción.",
      "No, el Seguro Obligatorio excluye expresamente de su cobertura los daños corporales sufridos por el propio conductor culpable.",
      "Sí, pero únicamente si llevaba puesto el cinturón de seguridad y dio 0,0 en alcohol."
    ],
    options_ru: [
      "Да, обязательная страховка всегда оплачивает лечение всех без исключения участников аварии.",
      "Нет, обязательная страховка прямо исключает из покрытия травмы самого виновного водителя.",
      "Да, но только если он был пристегнут ремнем и имел 0,0 промилле алкоголя."
    ],
    correct_index: 1,
    explanation_es: "El Seguro Obligatorio cubre a terceros perjudicados (incluidos los pasajeros de nuestro coche), pero NUNCA cubre los daños corporales ni materiales del conductor culpable.",
    explanation_ru: "ОСАГО (Seguro Obligatorio) защищает только третьих лиц. Сам виновный водитель выплат за свои травмы по обязательной страховке НЕ получает!",
    trap_warning: "Обязательная страховка НЕ оплачивает лечение виновного водителя!",
    linguistic_focus: "Seguro obligatorio: excluye los daños corporales del conductor culpable.",
    vocabulary_hints: [
      { word: "conductor culpable", ru: "виновный водитель" },
      { word: "daños corporales excluidos", ru: "исключенные травмы (не подлежат выплате)" }
    ]
  },

  // quiz_t10_s33 -> T10_S33 (Correct: 2)
  {
    id: "quiz_t10_s33",
    statement_id: "T10_S33",
    section_num: 7,
    question_es: "¿Es obligatorio llevar a bordo del vehículo el recibo en papel que justifica el pago del seguro obligatorio?",
    question_ru: "Обязан ли водитель возить в автомобиле бумажную квитанцию об оплате обязательной страховки?",
    options_es: [
      "Sí, y no llevar el papel acarrea una multa de 200 euros en cualquier control de tráfico.",
      "Solo en vías interurbanas y autopistas de peaje.",
      "No, no es obligatorio llevar el recibo físico porque los agentes comprueban la vigencia telemáticamente en el fichero FIVA."
    ],
    options_ru: [
      "Да, и отсутствие бумажной квитанции влечет штраф 200 евро при любой проверке.",
      "Только на загородных трассах и платных автомагистралях.",
      "Нет, возить бумажную квитанцию не обязательно, поскольку полиция проверяет страховку электронно по базе FIVA."
    ],
    correct_index: 2,
    explanation_es: "Ya no es obligatorio llevar el justificante bancario de pago del seguro en el coche: la Guardia Civil y policías locales comprueban telemáticamente la póliza en el FIVA.",
    explanation_ru: "Бумажную квитанцию об оплате страховки возить больше не требуется: полиция проверяет наличие страховки по электронной базе FIVA.",
    trap_warning: "Бумажная квитанция страховки в машине больше НЕ обязательна (проверяется по FIVA)!",
    linguistic_focus: "Recibo del seguro: no es obligatorio llevarlo físicamente por consulta telemática en FIVA.",
    vocabulary_hints: [
      { word: "recibo en papel", ru: "бумажная квитанция" },
      { word: "fichero FIVA", ru: "электронная база данных застрахованных ТС (FIVA)" }
    ]
  },

  // quiz_t10_s34 -> T10_S34 (Correct: 0)
  {
    id: "quiz_t10_s34",
    statement_id: "T10_S34",
    section_num: 7,
    question_es: "¿A qué sanciones se expone el propietario de un turismo que circula sin haber contratado el seguro obligatorio de responsabilidad civil?",
    question_ru: "Какому наказанию подвергается владелец легкового автомобиля, который ездит без оформления обязательной страховки?",
    options_es: [
      "A una sanción económica de 601 a 3.005 euros y a la inmovilización cautelar inmediata del vehículo con depósito en grúa.",
      "Únicamente a una advertencia verbal si no ha causado ningún accidente en el último año.",
      "A la pérdida de 6 puntos del permiso de conducción sin sanción pecuniaria."
    ],
    options_ru: [
      "К штрафу от 601 до 3005 евро и немедленному задержанию автомобиля с эвакуацией на штрафстоянку.",
      "Исключительно к устному предупреждению, если за последний год он не совершал аварий.",
      "К снятию 6 баллов водительского удостоверения без денежного штрафа."
    ],
    correct_index: 0,
    explanation_es: "Circular sin seguro conlleva una multa de 601 a 3.005 euros y la inmovilización inmediata del vehículo en depósito municipal, aunque no resta puntos.",
    explanation_ru: "Езда без страховки карается штрафом от 601 до 3005 евро и немедленным арестом машины на штрафстоянку (баллы за это не снимаются).",
    trap_warning: "Езда без страховки — штраф от 601 до 3005€ и эвакуатор!",
    linguistic_focus: "Carecer de seguro: multa de 601 a 3.005 euros e inmovilización cautelar del vehículo.",
    vocabulary_hints: [
      { word: "inmovilización cautelar", ru: "задержание (арест) автомобиля" },
      { word: "de 601 a 3.005 euros", ru: "от 601 до 3005 евро" }
    ]
  },

  // quiz_t10_s35 -> T10_S35 (Correct: 1)
  {
    id: "quiz_t10_s35",
    statement_id: "T10_S35",
    section_num: 8,
    question_es: "¿Cuál es el orden cronológico correcto que debe seguir el conductor para regular los elementos del puesto de conducción antes de iniciar la marcha?",
    question_ru: "Каков правильный порядок действий водителя при регулировке элементов водительского места перед началом движения?",
    options_es: [
      "1º Espejos retrovisores -> 2º Cinturón de seguridad -> 3º Asiento y respaldo -> 4º Apoyacabezas.",
      "1º Asiento (distancia y altura) -> 2º Respaldo -> 3º Apoyacabezas -> 4º Espejos retrovisores -> 5º Cinturón de seguridad.",
      "1º Cinturón de seguridad -> 2º Puesta en marcha del motor -> 3º Retrovisores durante la marcha."
    ],
    options_ru: [
      "1º Зеркала заднего вида -> 2º Ремень безопасности -> 3º Сиденье и спинка -> 4º Подголовник.",
      "1º Сиденье (вылет и высота) -> 2º Спинка -> 3º Подголовник -> 4º Зеркала заднего вида -> 5º Ремень безопасности.",
      "1º Ремень безопасности -> 2º Запуск двигателя -> 3º Зеркала во время движения."
    ],
    options_ru: [
      "1º Зеркала заднего вида -> 2º Ремень безопасности -> 3º Сиденье и спинка -> 4º Подголовник.",
      "1º Положение сиденья -> 2º Наклон спинки -> 3º Подголовник -> 4º Зеркала заднего вида -> 5º Ремень безопасности.",
      "1º Ремень безопасности -> 2º Запуск двигателя -> 3º Настройка зеркал во время движения."
    ],
    correct_index: 1,
    explanation_es: "Primero se ajusta la posición del cuerpo (asiento, respaldo y apoyacabezas), luego los retrovisores en función de esa postura y, finalmente, se abrocha el cinturón.",
    explanation_ru: "Сначала настраивается сиденье и посадка, потом под эту позу зеркала, и в самом конце пристегивается ремень безопасности.",
    trap_warning: "Сначала сиденье, ПОТОМ зеркала, и в конце — РЕМЕНЬ!",
    linguistic_focus: "Secuencia de reglaje: 1º asiento -> 2º respaldo -> 3º apoyacabezas -> 4º espejos -> 5º cinturón.",
    vocabulary_hints: [
      { word: "secuencia de reglaje", ru: "последовательность настроек" },
      { word: "antes de iniciar la marcha", ru: "перед началом движения" }
    ]
  },

  // quiz_t10_s36 -> T10_S36 (Correct: 2)
  {
    id: "quiz_t10_s36",
    statement_id: "T10_S36",
    section_num: 8,
    question_es: "¿Cuál debe ser la distancia máxima recomendada entre el reposacabezas y la parte posterior de la cabeza del conductor?",
    question_ru: "Каким должно быть максимальное рекомендованное расстояние между подголовником и затылком водителя?",
    options_es: [
      "Al menos 15 centímetros para permitir la libre movilidad del cuello.",
      "Exactamente 10 centímetros en cualquier tipo de vehículo.",
      "La menor posible, y nunca superior a 4 centímetros."
    ],
    options_ru: [
      "Не менее 15 сантиметров, чтобы шея могла свободно двигаться.",
      "Ровно 10 сантиметров в автомобилях любого типа.",
      "Как можно меньшим, и ни в коем случае не более 4 сантиметров."
    ],
    correct_index: 2,
    explanation_es: "La distancia entre la cabeza y el reposacabezas debe ser mínima para evitar el latigazo cervical, sin superar nunca los 4 centímetros.",
    explanation_ru: "Зазор между затылком и подголовником должен быть минимальным — не более 4 см, чтобы голова не разогналась при ударе сзади.",
    trap_warning: "Расстояние до подголовника — НЕ БОЛЕЕ 4 САНТИМЕТРОВ!",
    linguistic_focus: "Apoyacabezas: distancia respecto a la cabeza nunca superior a 4 cm.",
    vocabulary_hints: [
      { word: "distancia nunca superior a 4 cm", ru: "расстояние не более 4 см" },
      { word: "prevenir latigazo cervical", ru: "предотвратить хлыстовую травму шеи" }
    ]
  },

  // quiz_t10_s37 -> T10_S37 (Correct: 0)
  {
    id: "quiz_t10_s37",
    statement_id: "T10_S37",
    section_num: 8,
    question_es: "En un turismo convencional que circula con equipaje voluminoso que tapa por completo la luneta trasera impidiendo la visibilidad por el retrovisor interior central, ¿qué retrovisores son obligatorios?",
    question_ru: "В легковом автомобиле крупногабаритный багаж полностью закрыл заднее стекло, сделав невозможным обзор через салонное зеркало. Какие зеркала становятся обязательными?",
    options_es: [
      "Pasan a ser obligatorios los dos retrovisores exteriores (el exterior izquierdo y el exterior derecho).",
      "Sigue siendo obligatorio únicamente el exterior izquierdo, siendo el derecho siempre opcional.",
      "Está terminantemente prohibido circular con el espejo interior tapado bajo cualquier circunstancia."
    ],
    options_ru: [
      "Обязательными становятся оба наружных зеркала (левое наружное и правое наружное).",
      "Обязательным остается только левое зеркало, а правое всегда остается необязательным.",
      "Категорически запрещено двигаться с закрытым салонным зеркалом при любых обстоятельствах."
    ],
    correct_index: 0,
    explanation_es: "Si el retrovisor interior queda tapado o inutilizado, el espejo retrovisor exterior derecho pasa a ser estrictamente obligatorio (junto con el izquierdo).",
    explanation_ru: "Если салонное зеркало перекрыто вещами или прицепом, правое наружное зеркало становится СТРОГО ОБЯЗАТЕЛЬНЫМ!",
    trap_warning: "Если салонное зеркало закрыто — правое зеркало становится ОБЯЗАТЕЛЬНЫМ!",
    linguistic_focus: "Espejos retrovisores: el exterior derecho es obligatorio si el interior queda tapado.",
    vocabulary_hints: [
      { word: "retrovisor interior tapado", ru: "закрытое салонное зеркало" },
      { word: "ambos retrovisores exteriores obligatorios", ru: "оба наружных зеркала обязательны" }
    ]
  },

  // quiz_t10_s38 -> T10_S38 (Correct: 1)
  {
    id: "quiz_t10_s38",
    statement_id: "T10_S38",
    section_num: 8,
    question_es: "Al conducir un turismo equipado con caja de cambios automática, ¿cómo debe utilizarse el pie izquierdo?",
    question_ru: "При управлении легковым автомобилем с автоматической коробкой передач как водитель должен задействовать левую ногу?",
    options_es: [
      "Debe utilizarse para accionar el pedal de freno, reservando el pie derecho exclusivamente para el acelerador.",
      "Debe permanecer siempre quieto en el reposapiés, utilizándose únicamente el pie derecho para accionar tanto el freno como el acelerador.",
      "Debe alternarse indistintamente entre el acelerador y el freno según el cansancio del conductor."
    ],
    options_ru: [
      "Ей следует нажимать на педаль тормоза, оставив правую ногу только для педали газа.",
      "Она должна постоянно оставаться неподвижной на подставке (reposapiés), а правая нога управляет и тормозом, и газом.",
      "Ей можно поочередно нажимать на газ и тормоз по мере утомления водителя."
    ],
    correct_index: 1,
    explanation_es: "En un vehículo automático, el pie izquierdo nunca acciona pedales: permanece inmóvil en el reposapiés. El pie derecho acciona tanto el acelerador como el freno.",
    explanation_ru: "На автомате левая нога ВСЕГДА стоит на подставке для отдыха (reposapiés). Тормоз и газ нажимаются ТОЛЬКО правой ногой!",
    trap_warning: "На машине-автомате левая нога ВСЕГДА отдыхает на reposapiés!",
    linguistic_focus: "Cambio automático: pie izquierdo inmóvil en el reposapiés y pie derecho para freno y acelerador.",
    vocabulary_hints: [
      { word: "cambio automático", ru: "автоматическая коробка передач" },
      { word: "reposapiés", ru: "подставка для левой ноги" }
    ]
  }
];

console.log("Writing data files for Tema 10...");

const rulesPath = path.join(__dirname, '..', 'data', 'tema_10_linguistic_rules.json');
const quizPath = path.join(__dirname, '..', 'data', 'tema_10_quiz.json');

fs.writeFileSync(rulesPath, JSON.stringify(rules, null, 2), 'utf-8');
console.log(`✓ Saved ${rules.length} rules to ${rulesPath}`);

fs.writeFileSync(quizPath, JSON.stringify(quiz, null, 2), 'utf-8');
console.log(`✓ Saved ${quiz.length} quiz questions to ${quizPath}`);

// Verification of balanced options
const counts = { 0: 0, 1: 0, 2: 0 };
quiz.forEach(q => counts[q.correct_index] = (counts[q.correct_index] || 0) + 1);
console.log("Answer distribution:", counts);
