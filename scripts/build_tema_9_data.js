// Complete Generator for Tema 9: Señales de circulación
// Rules (38 statements) + Quiz Bank (38 questions) + Verification & JSON output

const fs = require('fs');
const path = require('path');

const rules = [
  // SECCIÓN 1: JERARQUÍA Y CONTRADICCIÓN DE SEÑALES (ORDEN DE PREFERENCIA)
  {
    id: "T09_S01",
    section_num: 1,
    section_title_es: "1. Jerarquía normativa y orden de preferencia entre señales",
    section_title_ru: "1. Нормативная иерархия и порядок старшинства дорожных сигналов",
    source_text_es: "El orden de prioridad entre los distintos tipos de señales de circulación es el siguiente: en primer lugar, las señales y órdenes de los agentes de la autoridad; en segundo lugar, las señales circunstanciales y de balizamiento fijo o móvil; en tercer lugar, los semáforos; en cuarto lugar, las señales verticales de circulación; y en quinto lugar, las marcas viales sobre el pavimento.",
    translation_ru: "Порядок приоритета между различными видами дорожных сигналов следующий: на первом месте — сигналы и распоряжения регулировщиков (агентов дорожной полиции); на втором — временные знаки и элементы ограждения/разметки; на третьем — светофоры; на четвертом — вертикальные дорожные знаки; и на пятом — дорожная разметка на дорожном покрытии.",
    linguistic_breakdown: {
      syntax_pattern: "Enumeración jerárquica taxativa en escala descendente de prevalencia jurídica ('El orden de prioridad... es el siguiente: en primer lugar... en segundo lugar...').",
      deontic_modality: "ORDEN DE PREVALENCIA Y PREFERENCIA TAXATIVA",
      modality_marker: "el orden de prioridad es el siguiente, en primer lugar, prevalecen",
      subject_target: "Todos los usuarios de las vías públicas",
      scope_categories: ["Jerarquía de señales", "Agentes", "Semáforos", "Marcas viales"],
      action_predicate: "Subordinación estricta de las señales de rango inferior ante la presencia de una superior",
      conditions_exceptions: "Si concurren señales de distinto tipo que entran en conflicto, rige de forma absoluta la de mayor jerarquía",
      legal_consequences: "Desobedecer la señal de mayor rango constituye infracción grave (200€) o muy grave con retirada de puntos"
    },
    key_vocabulary: [
      { term: "orden de prioridad", pos: "sustantivo + locución", translation_ru: "порядок приоритета (старшинство)", note: "Иерархия дорожных сигналов в Испании" },
      { term: "señales circunstanciales", pos: "sustantivo + adjetivo", translation_ru: "временные / ситуативные сигналы", note: "Табло переменной информации, конусы, ограждения" },
      { term: "marcas viales", pos: "sustantivo + adjetivo", translation_ru: "дорожная разметка", note: "Самый нижний уровень нормативной иерархии" }
    ]
  },
  {
    id: "T09_S02",
    section_num: 1,
    section_title_es: "1. Regla de contradicción entre señales del mismo rango jerárquico",
    section_title_ru: "1. Правило противоречия между сигналами одинакового иерархического ранга",
    source_text_es: "En el caso de que existan señales del mismo tipo o rango jerárquico que parezcan entrar en contradicción o prescriban normas contradictorias, prevalecerá siempre la señal que resulte más restrictiva para los usuarios de la vía.",
    translation_ru: "В случае, если сигналы одного и того же типа или иерархического ранга противоречат друг другу либо предписывают взаимоисключающие правила, всегда имеет преимущественную силу сигнал, являющийся наиболее строгим (ограничивающим) для участников дорожного движения.",
    linguistic_breakdown: {
      syntax_pattern: "Regla hermenéutica de resolución de conflictos normativos homólogos ('En el caso de que existan señales del mismo tipo... prevalecerá siempre la que resulte más restrictiva').",
      deontic_modality: "CRITERIO DE MÁXIMA RESTRICCIÓN OBLIGATORIA",
      modality_marker: "prevalecerá siempre la más restrictiva",
      subject_target: "Conductores y usuarios ante señales del mismo escalón",
      scope_categories: ["Contradicción de señales", "Mismo rango", "Prevalencia restrictiva"],
      action_predicate: "Adopción incondicional de la orden que imponga mayor limitación o cautela",
      conditions_exceptions: "Esta regla solo opera entre señales del mismo nivel (por ejemplo, dos señales verticales o dos marcas viales); si son de distinto nivel, rige la jerarquía general",
      legal_consequences: "Optar por la señal permisiva cuando concurre otra más restrictiva del mismo nivel se sanciona como infracción por desobediencia"
    },
    key_vocabulary: [
      { term: "señal más restrictiva", pos: "sustantivo + locución superlativa", translation_ru: "наиболее строгое (ограничивающее) требование", note: "Например, ограничение 40 км/ч строже, чем 60 км/ч" },
      { term: "entrar en contradicción", pos: "locución verbal", translation_ru: "вступать в противоречие", note: "Когда два знака одного типа дают противоположные указания" },
      { term: "mismo rango jerárquico", pos: "sustantivo + locución", translation_ru: "одинаковый иерархический ранг", note: "Например, знак вертикальный со знаком вертикальным" }
    ]
  },
  {
    id: "T09_S03",
    section_num: 1,
    section_title_es: "1. Ámbito de aplicación espacial: Señales a la derecha, izquierda y por carril",
    section_title_ru: "1. Пространственная зона действия: Знаки справа, слева и над полосами",
    source_text_es: "Las señales situadas en el lado derecho de la vía se aplican a toda la anchura de la calzada. Sin embargo, cuando las señales situadas a la derecha y a la izquierda de la calzada indiquen mandatos distintos, los conductores que pretendan girar a la izquierda o seguir de frente deberán obedecer la señal situada a su izquierda, mientras que quienes pretendan girar a la derecha deberán obedecer la señal situada a su derecha.",
    translation_ru: "Знаки, расположенные с правой стороны дороги, распространяют свое действие на всю ширину проезжей части. Однако, если знаки, установленные справа и слева от проезжей части, содержат разные предписания, водители, намеревающиеся повернуть налево или продолжить движение прямо, обязаны подчиняться знаку, установленному слева, в то время как поворачивающие направо должны следовать знаку справа.",
    linguistic_breakdown: {
      syntax_pattern: "Delimitación locativa disyuntiva por trayectorias de maniobra ('Las señales situadas en el lado derecho... se aplican a toda la anchura... Sin embargo, cuando indiquen mandatos distintos... girar a la izquierda o de frente obedecerán la izquierda... girar a la derecha obedecerán la derecha').",
      deontic_modality: "OBLIGACIÓN SELECTIVA DE OBEDIENCIA DIRECCIONAL",
      modality_marker: "se aplican a toda la anchura, deberán obedecer la señal a su izquierda / derecha",
      subject_target: "Conductores que se aproximan a bifurcaciones o intersecciones con señalización bilateral asimétrica",
      scope_categories: ["Señalización bilateral", "Giro a la izquierda", "Giro a la derecha", "Frente"],
      action_predicate: "Discriminación del panel regulatorio según la trayectoria elegida en la intersección",
      conditions_exceptions: "Si solo hay señal en el lado izquierdo, obliga exclusivamente a quienes van de frente o a la izquierda, no afectando a quienes giran a la derecha si no invade el carril",
      legal_consequences: "Obedecer la señal de la derecha para seguir de frente cuando hay una señal prohibitiva a la izquierda constituye infracción grave (200€)"
    },
    key_vocabulary: [
      { term: "toda la anchura de la calzada", pos: "locución adverbial", translation_ru: "вся ширина проезжей части", note: "Стандартная зона действия правого знака" },
      { term: "señal situada a la izquierda", pos: "locución nominal", translation_ru: "знак, расположенный слева", note: "Регулирует движение прямо и налево" },
      { term: "mandatos distintos", pos: "sustantivo + adjetivo", translation_ru: "различные предписания", note: "Например, справа Ceda el paso, а слева STOP" }
    ]
  },
  {
    id: "T09_S04",
    section_num: 1,
    section_title_es: "1. Señalización circunstancial de obras: Fondo amarillo e idéntica validez jurídica",
    section_title_ru: "1. Временные дорожные знаки при дорожных работах: Желтый фон и равная юридическая сила",
    source_text_es: "Las señales de obras tienen fondo amarillo para alertar de la presencia de tareas de conservación, mantenimiento o construcción en la vía. Su significado y obligatoriedad legal son exactamente los mismos que los de sus señales equivalentes sobre fondo blanco, debiendo ser respetadas con idéntico rigor.",
    translation_ru: "Дорожные знаки в зоне ремонтных работ имеют желтый фон для предупреждения о проведении дорожно-строительных или эксплуатационных работ. Их нормативное значение и обязательность абсолютно идентичны стандартным знакам на белом фоне и должны соблюдаться с точно такой же строгостью.",
    linguistic_breakdown: {
      syntax_pattern: "Asimilación analógica y equiparación de fuerza vinculante ('tienen fondo amarillo para alertar... Su significado y obligatoriedad legal son exactamente los mismos que los de sus señales equivalentes...').",
      deontic_modality: "EQUIPARACIÓN TAXATIVA DE VINCULACIÓN NORMATIVA",
      modality_marker: "su significado y obligatoriedad son exactamente los mismos, debiendo ser respetadas con idéntico rigor",
      subject_target: "Todos los conductores que transitan por tramos en obras",
      scope_categories: ["Señales de obras", "Fondo amarillo", "Conservación de la vía"],
      action_predicate: "Cumplimiento estricto de las limitaciones especiales de obra",
      conditions_exceptions: "El fondo amarillo no atenúa la severidad de las sanciones; las multas por exceso de velocidad en tramos de obras se aplican con pleno rigor",
      legal_consequences: "Desobedecer una señal de obra acarrea idéntica sanción económica y detracción de puntos que la señal común"
    },
    key_vocabulary: [
      { term: "señales de obras", pos: "sustantivo + locución", translation_ru: "дорожные знаки в местах дорожных работ", note: "Отличаются характерным желтым фоном" },
      { term: "fondo amarillo", pos: "sustantivo + adjetivo", translation_ru: "желтый фон", note: "Указывает на временный характер из-за ремонта" },
      { term: "idéntico rigor", pos: "adjetivo + sustantivo", translation_ru: "такая же строгость", note: "Юридическая сила знака не уменьшается" }
    ]
  },

  // SECCIÓN 2: SEÑALES Y ÓRDENES DE LOS AGENTES DE LA AUTORIDAD
  {
    id: "T09_S05",
    section_num: 2,
    section_title_es: "2. Agente con brazo levantado verticalmente: Detención general y absoluta",
    section_title_ru: "2. Регулировщик с вертикально поднятой рукой: Всеобщая обязательная остановка",
    source_text_es: "El agente de la autoridad con el brazo levantado verticalmente obliga a detenerse a todos los usuarios de la vía que se acerquen al agente, salvo a aquellos conductores que no puedan hacerlo en condiciones de seguridad suficiente. La detención debe efectuarse ante la línea de detención más cercana o, en su defecto, antes del agente.",
    translation_ru: "Сигнал регулировщика с вертикально поднятой вверх рукой обязывает остановиться всех участников дорожного движения, приближающихся к нему с любого направления, за исключением тех водителей, которые не могут остановиться с соблюдением достаточных условий безопасности. Остановка должна производиться перед ближайшей стоп-линией или непосредственно перед регулировщиком.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato omnidireccional de inmovilización con cláusula de salvaguarda física ('obliga a detenerse a todos los usuarios... que se acerquen... salvo a aquellos... que no puedan hacerlo en condiciones de seguridad').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE DETENCIÓN UNIVERSAL",
      modality_marker: "obliga a detenerse a todos los usuarios, salvo que no puedan hacerlo en condiciones de seguridad",
      subject_target: "Todos los conductores y usuarios que se aproximen al agente desde cualquier sentido",
      scope_categories: ["Agentes", "Brazo levantado verticalmente", "Detención general"],
      action_predicate: "Frenado controlado y detención inmediata ante la línea reglamentaria",
      conditions_exceptions: "Si el vehículo ya ha penetrado en la intersección o no puede frenar con seguridad sin riesgo de alcance, debe despejar el cruce",
      legal_consequences: "Desobedecer la orden de alto de un agente supone infracción grave con 200€ de multa y 4 puntos del carné"
    },
    key_vocabulary: [
      { term: "brazo levantado verticalmente", pos: "sustantivo + locución participial", translation_ru: "рука, поднятая вертикально вверх", note: "Останавливает движение со всех сторон (360°)" },
      { term: "condiciones de seguridad suficiente", pos: "locución nominal", translation_ru: "достаточные условия безопасности", note: "Исключение при риске экстренного удара сзади" },
      { term: "línea de detención", pos: "sustantivo + locución", translation_ru: "стоп-линия", note: "Место остановки перед перекрестком" }
    ]
  },
  {
    id: "T09_S06",
    section_num: 2,
    section_title_es: "2. Agente con brazo o brazos extendidos horizontalmente: Detención para flujos cortados",
    section_title_ru: "2. Регулировщик с руками, вытянутыми горизонтально: Остановка для пересекаемых потоков",
    source_text_es: "El agente con el brazo o los brazos extendidos horizontalmente obliga a detenerse a todos los usuarios de la vía que se aproximen desde las direcciones que corten la indicada por el brazo o los brazos, cualquiera que sea el sentido de su marcha (tanto de frente como por la espalda del agente). Esta orden permanece en vigor aunque el agente baje los brazos, hasta que cambie de posición o emita otra señal.",
    translation_ru: "Сигнал регулировщика с вытянутой или вытянутыми горизонтально руками обязывает остановиться всех участников движения, приближающихся с направлений, пересекающих линию вытянутых рук, независимо от направления движения (как со стороны груди, так и со стороны спины регулировщика). Данное распоряжение остается в силе даже после того, как регулировщик опустит руки, до тех пор, пока он не изменит позу или не подаст другой сигнал.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato bidireccional restrictivo con persistencia temporal tácita ('obliga a detenerse a todos los usuarios que se aproximen desde las direcciones que corten... Esta orden permanece en vigor aunque el agente baje los brazos').",
      deontic_modality: "OBLIGACIÓN BIDIRECCIONAL DE ALTO CON VIGENCIA EXTENDIDA",
      modality_marker: "obliga a detenerse, permanece en vigor aunque baje los brazos",
      subject_target: "Usuarios que se aproximan de frente o por detrás del agente",
      scope_categories: ["Agentes", "Brazos en cruz", "Persistencia de la orden"],
      action_predicate: "Inmovilización del vehículo ante el plano corporal frontal y dorsal del agente",
      conditions_exceptions: "Los vehículos que se aproximen paralelamente a los brazos (por los flancos) tienen el paso permitido",
      legal_consequences: "Avanzar cortando la línea de los brazos del agente conlleva sanción de 200€ y retirada de 4 puntos"
    },
    key_vocabulary: [
      { term: "brazos extendidos horizontalmente", pos: "sustantivo + locución participial", translation_ru: "руки, вытянутые в стороны горизонтально", note: "Запрещают проезд со стороны груди и спины" },
      { term: "direcciones que corten la indicada", pos: "locución relativa", translation_ru: "направления, пересекающие указанную линию", note: "Потоки, идущие перпендикулярно рукам" },
      { term: "permanece en vigor", pos: "locución verbal", translation_ru: "остается в силе", note: "Опускание рук не отменяет запрет!" }
    ]
  },
  {
    id: "T09_S07",
    section_num: 2,
    section_title_es: "2. Balanceo de una luz roja o amarilla por un agente: Alto dirigido",
    section_title_ru: "2. Покачивание красным или желтым фонарем: Адресная остановка",
    source_text_es: "El balanceo de una luz roja o amarilla por un agente de la autoridad obliga a detenerse a todos los usuarios de la vía hacia los cuales el agente dirija o enfoque directamente la luz.",
    translation_ru: "Покачивание красным или желтым световым сигналом (фонарем), производимое сотрудником полиции, обязывает остановиться тех участников дорожного движения, в сторону которых непосредственно направлен этот свет.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato directivo lumínico focalizado ('El balanceo de una luz... obliga a detenerse a los usuarios hacia los cuales dirija la luz').",
      deontic_modality: "OBLIGACIÓN SELECTIVA DE DETENCIÓN FOCALIZADA",
      modality_marker: "obliga a detenerse a los usuarios hacia los cuales dirija la luz",
      subject_target: "Usuarios de la vía enfocados por el haz oscilante del agente",
      scope_categories: ["Agentes de tráfico", "Luz roja o amarilla", "Detención selectiva"],
      action_predicate: "Detención segura e inmediata del vehículo iluminado",
      conditions_exceptions: "No obliga a los vehículos a los que el agente no esté enfocando o que circulen en sentidos no afectados",
      legal_consequences: "Darse a la fuga ignorando el haz de luz del agente constituye infracción muy grave con posible delito de desobediencia"
    },
    key_vocabulary: [
      { term: "balanceo de una luz", pos: "sustantivo + locución", translation_ru: "покачивание фонарем / светом", note: "Движение руки со светящимся жезлом или фонарем" },
      { term: "dirigir la luz", pos: "verbo + sustantivo", translation_ru: "направлять свет", note: "Определяет конкретного адресата команды" },
      { term: "luz roja o amarilla", pos: "sustantivo coordinado", translation_ru: "красный или желтый свет", note: "Цвета сигнальных фонарей агентов DGT" }
    ]
  },
  {
    id: "T09_S08",
    section_num: 2,
    section_title_es: "2. Banderas en vehículos policiales y señalización desde el coche patrulla",
    section_title_ru: "2. Флажки на патрульных мотоциклах и команды из полицейского автомобиля",
    source_text_es: "En vehículos policiales y patrullas, una bandera roja indica que la calzada queda temporalmente cerrada al tráfico para todos los usuarios a partir del paso del vehículo, salvo para los vehículos de auxilio o de la propia caravana; una bandera amarilla indica la necesidad de extremar la atención y precaución ante un peligro próximo; y una bandera verde indica que la calzada queda de nuevo abierta al tráfico a partir del paso del vehículo. Asimismo, el brazo extendido hacia abajo inclinado y fijo desde un vehículo policial indica la obligación de detenerse en el lado derecho.",
    translation_ru: "На полицейских автомобилях и мотоциклах сопровождения: красный флажок означает, что проезжая часть временно закрыта для движения всех транспортных средств позади патрульного ТС, кроме машин экстренных служб; желтый флажок предписывает соблюдать предельную осторожность и снизить скорость ввиду скорой опасности; зеленый флажок указывает, что проезжая часть вновь открыта для движения. Вытянутая вниз под углом неподвижная рука из окна патрульного автомобиля обязывает водителя остановиться на правой стороне дороги.",
    linguistic_breakdown: {
      syntax_pattern: "Reglamentación cromática tricategórica coordinada con señalización gestual dinámica ('bandera roja indica calzada cerrada... amarilla necesidad de extremar precaución... verde calzada abierta... brazo hacia abajo inclinado obligación de detenerse en el lado derecho').",
      deontic_modality: "RÉGIMEN VINCULANTE DE CONTROL DE TRÁFICO MÓVIL",
      modality_marker: "queda temporalmente cerrada, necesidad de extremar precaución, queda abierta, obligación de detenerse",
      subject_target: "Todos los conductores que se encuentren con caravanas o vehículos policiales",
      scope_categories: ["Banderas policiales", "Vehículo patrulla", "Cierre de calzada"],
      action_predicate: "Adecuación instantánea de la marcha (parada, precaución o reanudación) ante el color de la bandera",
      conditions_exceptions: "Superar a un agente con bandera roja está terminantemente prohibido bajo cualquier supuesto",
      legal_consequences: "Rebasar a un vehículo policial con bandera roja se sanciona con multa de hasta 500€ y 6 puntos"
    },
    key_vocabulary: [
      { term: "bandera roja", pos: "sustantivo + adjetivo", translation_ru: "красный флажок", note: "Полное перекрытие дороги позади патруля" },
      { term: "bandera amarilla", pos: "sustantivo + adjetivo", translation_ru: "желтый флажок", note: "Особая осторожность и приближение опасности" },
      { term: "bandera verde", pos: "sustantivo + adjetivo", translation_ru: "зеленый флажок", note: "Возобновление движения, дорога открыта" }
    ]
  },
  {
    id: "T09_S09",
    section_num: 2,
    section_title_es: "2. Toques de silbato del agente: Señales acústicas de alto y reanudación",
    section_title_ru: "2. Свистки регулировщика: Звуковые сигналы остановки и возобновления движения",
    source_text_es: "Los toques de silbato emitidos por los agentes de la autoridad tienen un significado acústico preciso: una serie de toques cortos y frecuentes ordena la detención inmediata de los vehículos hacia los que se dirige; por el contrario, un toque largo de silbato ordena la reanudación de la marcha.",
    translation_ru: "Свистки, подаваемые регулировщиками дорожной полиции, имеют строго определенное звуковое значение: серия коротких и частых свистков предписывает немедленную остановку транспортным средствам; напротив, один длинный свисток означает команду возобновить движение.",
    linguistic_breakdown: {
      syntax_pattern: "Oposición acústica binaria preceptiva ('una serie de toques cortos y frecuentes ordena la detención... por el contrario, un toque largo ordena la reanudación').",
      deontic_modality: "MANDATOS ACÚSTICOS VINCULANTES",
      modality_marker: "ordena la detención inmediata, ordena la reanudación de la marcha",
      subject_target: "Usuarios a quienes el agente dirige la modulación del silbato",
      scope_categories: ["Silbato", "Toques cortos", "Toque largo", "Agentes"],
      action_predicate: "Frenado ante toques cortos o aceleración controlada ante toque largo",
      conditions_exceptions: "El silbato complementa o refuerza la orden gestual visible del agente",
      legal_consequences: "Desobedecer la orden acústica de detención acarrea multa de 200€ y pérdida de 4 puntos"
    },
    key_vocabulary: [
      { term: "toques cortos y frecuentes", pos: "locución nominal", translation_ru: "короткие и частые свистки", note: "Требование немедленной остановки (Alto)" },
      { term: "toque largo de silbato", pos: "locución nominal", translation_ru: "один длинный свисток", note: "Команда продолжить/возобновить движение" },
      { term: "reanudación de la marcha", pos: "sustantivo + locución", translation_ru: "возобновление движения", note: "Подача команды на начало движения" }
    ]
  },

  // SECCIÓN 3: SEÑALES CIRCUNSTANCIALES, BALIZAMIENTO Y PANELES DE MENSAJE VARIABLE
  {
    id: "T09_S10",
    section_num: 3,
    section_title_es: "3. Dispositivos de barrera y canalización: Conos y barreras móviles",
    section_title_ru: "3. Барьерные ограждения и направляющие устройства: Конусы и шлагбаумы",
    source_text_es: "Las barreras fijas o móviles prohíben el paso a la parte de la vía que delimitan. Los conos, balizas o conos luminosos delimitan la zona de obras o un carril especial, prohibiéndose de forma terminante rebasar o cruzar la línea imaginaria que los une.",
    translation_ru: "Стационарные или передвижные барьеры запрещают проезд на огороженную ими часть дороги. Конусы, столбики или светящиеся конусы обозначают зону проведения работ или специальную полосу движения; категорически запрещается пересекать воображаемую линию, соединяющую их основания.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción de franqueamiento perimetral ('Las barreras prohíben el paso... prohibiéndose de forma terminante rebasar o cruzar la línea imaginaria que une los conos').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE INVASIÓN DE ZONA BALIZADA",
      modality_marker: "prohíben el paso, prohibiéndose de forma terminante cruzar la línea imaginaria",
      subject_target: "Todos los conductores que transitan junto a elementos de balizamiento",
      scope_categories: ["Balizamiento", "Conos", "Línea imaginaria", "Barreras"],
      action_predicate: "Respeto escrupuloso de los márgenes delimitados por balizas",
      conditions_exceptions: "Solo los vehículos de emergencias o conservación autorizados pueden penetrar en zonas delimitadas por conos",
      legal_consequences: "Tirar, derribar o cruzar conos delimitadores constituye infracción grave (200€)"
    },
    key_vocabulary: [
      { term: "línea imaginaria que los une", pos: "locución sustantiva", translation_ru: "воображаемая линия, соединяющая их", note: "Юридическая граница конусов — ее нельзя пересекать" },
      { term: "barreras fijas o móviles", pos: "sustantivo + adjetivos", translation_ru: "стационарные или подвижные барьеры", note: "Полностью закрывают проезд" },
      { term: "dispositivos de balizamiento", pos: "sustantivo + locución", translation_ru: "сигнально-оградительные средства", note: "Второй уровень иерархии знаков" }
    ]
  },
  {
    id: "T09_S11",
    section_num: 3,
    section_title_es: "3. Hitos de arista, captafaros y paneles direccionales",
    section_title_ru: "3. Направляющие столбики (hitos de arista), катафоты и щиты кривизны",
    source_text_es: "Los hitos de arista delimitan los bordes de la carretera: en carreteras de doble sentido, presentan elemento reflectante blanco a la derecha y blanco a la izquierda; en calzadas de sentido único presentan reflectante amarillo en el borde izquierdo. Los paneles direccionales permanentes advierten del peligro y la severidad de una curva pronunciada, prohibiendo circular a velocidad superior a la aconsejada.",
    translation_ru: "Направляющие столбики (hitos de arista) очерчивают границы дорожного полотна: на дорогах с двусторонним движением светоотражающий элемент белого цвета расположен справа и белого цвета слева; на дорогах с односторонним движением левый край обозначается желтым отражателем. Постоянные указательные щиты кривизны (paneles direccionales) предупреждают об опасности и крутизне поворота, снижая риск схода с трассы.",
    linguistic_breakdown: {
      syntax_pattern: "Definición técnica de elementos de guía óptica pasiva perimetral ('Los hitos de arista delimitan los bordes... presentan reflectante blanco a la derecha... amarillo a la izquierda en sentido único...').",
      deontic_modality: "SISTEMA NORMATIVO DE GUÍA Y ALERTA VISUAL",
      modality_marker: "delimitan los bordes, presentan reflectante, advierten del peligro",
      subject_target: "Conductores en conducción nocturna o con visibilidad reducida",
      scope_categories: ["Hitos de arista", "Captafaros", "Paneles direccionales", "Curvas"],
      action_predicate: "Interpretación espacial del trazado mediante la codificación de reflectores",
      conditions_exceptions: "Los paneles direccionales provisionales en zonas de obras sustituyen el fondo azul/blanco habitual por fondo amarillo",
      legal_consequences: "La pérdida de orientación por no atender a los hitos incrementa el riesgo de colisión o salida de vía"
    },
    key_vocabulary: [
      { term: "hitos de arista", pos: "sustantivo + locución", translation_ru: "направляющие сигнальные столбики", note: "Обозначают края проезжей части" },
      { term: "paneles direccionales", pos: "sustantivo + adjetivo", translation_ru: "направляющие щиты на поворотах", note: "Показывают крутизну изгиба дороги" },
      { term: "captafaros", pos: "sustantivo masculino", translation_ru: "катафоты / дорожные световозвращатели", note: "Встроены в асфальт или ограждения" }
    ]
  },
  {
    id: "T09_S12",
    section_num: 3,
    section_title_es: "3. Paneles de mensaje variable: Prevalencia sobre señalización fija",
    section_title_ru: "3. Табло переменной информации (PMV): Преимущество над постоянными знаками",
    source_text_es: "Los paneles de mensaje variable (PMV) tienen por objeto regular la circulación adaptándola a las circunstancias cambiantes del tráfico, meteorología o seguridad vial. Sus indicaciones y limitaciones son de obligado cumplimiento y prevalecen sobre la señalización vertical fija y las normas generales de circulación.",
    translation_ru: "Табло переменной информации (PMV) предназначены для оперативного регулирования дорожного движения с адаптацией к меняющимся условиям потока, погоды или безопасности. Их указания и ограничения являются строго обязательными для исполнения и имеют преимущественную силу над постоянными вертикальными знаками и общими правилами движения.",
    linguistic_breakdown: {
      syntax_pattern: "Precepto de prevalencia circunstancial dinámica ('Los paneles de mensaje variable tienen por objeto... Sus indicaciones son de obligado cumplimiento y prevalecen sobre la señalización vertical fija').",
      deontic_modality: "OBLIGACIÓN VINCULANTE DINÁMICA CON PREVALENCIA",
      modality_marker: "son de obligado cumplimiento y prevalecen sobre la señalización vertical fija",
      subject_target: "Todos los conductores que circulen bajo o frente a paneles PMV",
      scope_categories: ["PMV", "Señalización variable", "Prevalencia circunstancial"],
      action_predicate: "Ajuste estricto e instantáneo del régimen de marcha a las órdenes en pantalla",
      conditions_exceptions: "Cuando el panel muestra únicamente mensajes informativos o de concienciación, no altera el límite de velocidad normativo",
      legal_consequences: "Rebasar la velocidad máxima impuesta en un panel variable se sanciona con idéntica tabla de multas que un radar fijo"
    },
    key_vocabulary: [
      { term: "paneles de mensaje variable (PMV)", pos: "sustantivo + locución", translation_ru: "табло переменной информации (PMV)", note: "Электронные табло над автострадами" },
      { term: "circunstancias cambiantes", pos: "sustantivo + adjetivo", translation_ru: "меняющиеся условия (трафик, погода)", note: "Основание для оперативного изменения правил" },
      { term: "prevalecen sobre la señalización fija", pos: "locución verbal", translation_ru: "преобладают над постоянными знаками", note: "Статус временного знака в иерархии" }
    ]
  },

  // SECCIÓN 4: SEMÁFOROS
  {
    id: "T09_S13",
    section_num: 4,
    section_title_es: "4. Semáforos peatonales: Luz verde, verde intermitente y roja",
    section_title_ru: "4. Пешеходные светофоры: Зеленый, зеленый мигающий и красный свет",
    source_text_es: "En los semáforos reservados para peatones: una luz verde no intermitente en forma de figura humana indica que los peatones pueden cruzar la calzada; una luz verde intermitente indica que el tiempo para terminar de cruzar está a punto de finalizar y que los peatones que ya estén en la calzada deben apresurarse a alcanzar la acera o refugio, mientras que quienes aún no hayan iniciado el cruce se abstendrán de hacerlo; una luz roja en forma de peatón prohíbe terminantemente iniciar el cruce.",
    translation_ru: "В пешеходных светофорах: неподвижный зеленый силуэт пешехода разрешает переход проезжей части; мигающий зеленый сигнал предупреждает, что время для перехода заканчивается, требуя от пешеходов на дороге ускорить шаг до тротуара или островка безопасности, а тем, кто еще не сошел с тротуара, запрещает начинать переход; красный сигнал в виде силуэта пешехода категорически запрещает начинать переход.",
    linguistic_breakdown: {
      syntax_pattern: "Reglamentación tricromática de flujo peatonal con restricción preventiva en fase parpadeante ('luz verde indica que pueden cruzar... verde intermitente indica que deben apresurarse y se abstendrán de iniciar... luz roja prohíbe terminantemente').",
      deontic_modality: "RÉGIMEN DISYUNTIVO DE CRUCE PEATONAL",
      modality_marker: "pueden cruzar, deben apresurarse, se abstendrán de iniciar, prohíbe terminantemente",
      subject_target: "Peatones y usuarios de la acera",
      scope_categories: ["Semáforo peatonal", "Verde intermitente", "Rojo peatonal"],
      action_predicate: "Desalojo rápido de la calzada o abstención absoluta de iniciar el cruce",
      conditions_exceptions: "Los vehículos que giran en verde deben ceder siempre el paso a los peatones que cruzan en verde",
      legal_consequences: "Cruzar un semáforo peatonal en fase roja constituye infracción leve sancionada con multa de hasta 100€"
    },
    key_vocabulary: [
      { term: "luz verde intermitente", pos: "sustantivo + adjetivos", translation_ru: "зеленый мигающий сигнал пешеходного светофора", note: "Не начинать переход, а начавшим — спешить" },
      { term: "abstenerse de iniciar el cruce", pos: "locución verbal", translation_ru: "воздержаться от начала перехода", note: "Запрет ступать на проезжую часть" },
      { term: "refugio", pos: "sustantivo masculino", translation_ru: "островок безопасности", note: "Место остановки посередине широкой улицы" }
    ]
  },
  {
    id: "T09_S14",
    section_num: 4,
    section_title_es: "4. Semáforo circular rojo: Detención absoluta e inderogable",
    section_title_ru: "4. Круглый красный сигнал светофора: Абсолютная и обязательная остановка",
    source_text_es: "Una luz roja no intermitente prohíbe el paso y exige la detención obligatoria de todos los vehículos. La parada debe efectuarse inmediatamente antes de la línea de detención transversal más próxima o, si no existe tal línea, inmediatamente antes del semáforo, sin rebasarlo.",
    translation_ru: "Круглый красный немигающий сигнал светофора запрещает проезд и требует обязательной остановки всех транспортных средств. Остановка должна производиться непосредственно перед ближайшей поперечной стоп-линией или, при ее отсутствии, непосредственно перед светофором, не выезжая за его створ.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción absoluta de avance espacial con precisión locativa del punto de frenado ('Una luz roja prohíbe el paso y exige la detención obligatoria... La parada debe efectuarse inmediatamente antes de la línea...').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE CRUCE Y OBLIGACIÓN DE INMOVILIZACIÓN",
      modality_marker: "prohíbe el paso, exige la detención obligatoria, debe efectuarse inmediatamente antes",
      subject_target: "Todos los conductores que se enfrentan a la fase roja",
      scope_categories: ["Semáforo rojo", "Línea de detención", "Infracción grave"],
      action_predicate: "Inmovilización absoluta del vehículo antes de franquear la marca vial transversal",
      conditions_exceptions: "Únicamente las órdenes de un agente de policía o el paso de vehículos prioritarios en servicio urgente permiten sobrepasar un semáforo en rojo",
      legal_consequences: "Rebasar un semáforo en rojo es infracción grave castigada con 200€ de multa y detracción de 4 puntos"
    },
    key_vocabulary: [
      { term: "luz roja no intermitente", pos: "sustantivo + locución adjetiva", translation_ru: "красный немигающий сигнал", note: "Абсолютный запрет движения" },
      { term: "inmediatamente antes del semáforo", pos: "locución adverbial", translation_ru: "непосредственно перед светофором", note: "Положение остановки при отсутствии стоп-линии" },
      { term: "detracción de 4 puntos", pos: "sustantivo + locución", translation_ru: "снятие 4 баллов водительского удостоверения", note: "Законная мера DGT за проезд на красный" }
    ]
  },
  {
    id: "T09_S15",
    section_num: 4,
    section_title_es: "4. Luz amarilla fija versus amarilla intermitente en semáforos circulares",
    section_title_ru: "4. Постоянный желтый сигнал против мигающего желтого в светофорах",
    source_text_es: "Una luz amarilla no intermitente obliga a detenerse en las mismas condiciones que una luz roja, a menos que, en el momento de encenderse, el vehículo se encuentre tan cerca del semáforo que no pueda detenerse en condiciones de seguridad suficientes. Por el contrario, una o dos luces amarillas intermitentes obligan a los conductores a extremar la precaución y no eximen de cumplir otras señales o, en defecto de ellas, de ceder el paso a los vehículos que se aproximen por la derecha.",
    translation_ru: "Круглый постоянный (немигающий) желтый сигнал светофора обязывает остановиться на тех же условиях, что и красный свет, за исключением случаев, когда в момент его включения автомобиль находится настолько близко к светофору, что не может остановиться с соблюдением достаточных условий безопасности. Напротив, один или два желтых мигающих сигнала обязывают водителей соблюдать предельную осторожность и не освобождают от подчинения другим дорожным знакам, а при их отсутствии — обязывают уступить дорогу помехе справа.",
    linguistic_breakdown: {
      syntax_pattern: "Contraste antitético de regímenes cautelares según la modalidad de emisión luminosa ('Una luz amarilla no intermitente obliga a detenerse... a menos que... Por el contrario, una o dos luces amarillas intermitentes obligan a extremar la precaución y no eximen de ceder el paso').",
      deontic_modality: "OBLIGACIÓN CONDICIONAL DE ALTO FRENTE A DEBER DE PRECAUCIÓN ACTIVA",
      modality_marker: "obliga a detenerse a menos que, obligan a extremar la precaución, no eximen de ceder el paso",
      subject_target: "Todos los conductores ante fases amarillas de semáforo",
      scope_categories: ["Amarillo fijo", "Amarillo intermitente", "Ceda el paso", "Seguridad"],
      action_predicate: "Detención ante amarillo fijo o franqueo con máxima cautela y respeto de prioridad ante amarillo intermitente",
      conditions_exceptions: "En amarillo fijo solo se permite pasar si el frenado provocara peligro inminente de alcance por el vehículo trasero",
      legal_consequences: "Acelerar indebidamente para pasar en amarillo fijo cuando se podía frenar con holgura equivale legalmente a saltarse el semáforo (200€)"
    },
    key_vocabulary: [
      { term: "amarilla no intermitente (fija)", pos: "sustantivo + adjetivos", translation_ru: "желтый постоянный (немигающий) сигнал", note: "Приравнивается к красному, если можно безопасно встать" },
      { term: "amarilla intermitente", pos: "sustantivo + adjetivo", translation_ru: "желтый мигающий сигнал", note: "Осторожность + уступить дорогу знакам или помехе справа" },
      { term: "condiciones de seguridad suficientes", pos: "locución nominal", translation_ru: "достаточные условия безопасности", note: "Критерий оценки возможности остановки" }
    ]
  },
  {
    id: "T09_S16",
    section_num: 4,
    section_title_es: "4. Flecha verde sobre fondo negro y giro con vehículos detrás",
    section_title_ru: "4. Зеленая стрелка на черном фоне и обязанность поворота при наличии машин сзади",
    source_text_es: "Una flecha verde que se ilumina sobre un fondo negro autoriza a girar en la dirección indicada por la flecha, cualquiera que sea la fase del semáforo principal, pero obliga a ceder el paso a los vehículos que circulan por el carril al que se accede y a los peatones que cruzan. Además, si un conductor se encuentra situado en un carril reservado exclusivamente para ese giro (o delimitado por flechas en el suelo) y un vehículo detrás pretende girar, el conductor estará obligado a avanzar en el sentido de la flecha verde para no obstaculizar, aun cuando su intención fuera continuar de frente.",
    translation_ru: "Зеленая стрелка, загорающаяся на черном фоне дополнительной секции, разрешает поворот в указанном направлении независимо от фазы основного светофора, но обязывает уступить дорогу автомобилям на пересекаемой дороге и переходящим пешеходам. Кроме того, если водитель находится на полосе, предназначенной для этого поворота (или размеченной стрелками), и сзади приближается машина с намерением повернуть, он обязан продолжить движение в направлении стрелки, даже если сам планировал ехать прямо.",
    linguistic_breakdown: {
      syntax_pattern: "Permisión sujeta a prioridad subordinada más mandato de desalojo por interferencia ('autoriza a girar... pero obliga a ceder el paso... Además, si se encuentra situado en carril reservado y un vehículo detrás pretende girar, estará obligado a avanzar').",
      deontic_modality: "AUTORIZACIÓN CONDICIONADA Y MANDATO DE FLUIDEZ VIAL OBLIGATORIA",
      modality_marker: "autoriza a girar, obliga a ceder el paso, estará obligado a avanzar para no obstaculizar",
      subject_target: "Conductores que se sitúan en carriles controlados por flecha adicional",
      scope_categories: ["Flecha verde semafórica", "Giro secundario", "Obligación de giro por bloqueo"],
      action_predicate: "Realización del viraje cediendo el paso o giro imperativo ante presión del flujo posterior",
      conditions_exceptions: "Si en el carril también se permite seguir de frente por marcas viales y ningún vehículo se coloca detrás para girar, se puede esperar al verde general",
      legal_consequences: "Bloquear indebidamente un carril de giro con flecha verde impidiendo el paso a los demás acarrea sanción por obstaculización"
    },
    key_vocabulary: [
      { term: "flecha verde sobre fondo negro", pos: "locución nominal", translation_ru: "зеленая дополнительная стрелка на черном фоне", note: "Разрешает поворот с обязательным уступанием дороги" },
      { term: "ceder el paso al acceder", pos: "locución verbal", translation_ru: "уступить дорогу при въезде на новую полосу", note: "Пешеходам и поперечному потоку" },
      { term: "obligación de avanzar", pos: "sustantivo + locución", translation_ru: "обязанность проехать по стрелке", note: "Если сзади подъехала машина, желающая повернуть" }
    ]
  },
  {
    id: "T09_S17",
    section_num: 4,
    section_title_es: "4. Semáforos cuadrados de carril: Aspa roja, flecha verde y flecha oblicua",
    section_title_ru: "4. Реверсивные (полосные) светофоры: Красный крест, зеленая стрелка и диагональная стрелка",
    source_text_es: "Los semáforos cuadrados de carril rigen exclusivamente sobre el carril sobre el que están situados: un aspa roja prohíbe taxativamente ocupar o circular por ese carril; una flecha verde orientada hacia abajo indica que está permitido circular por ese carril, pero no exime de obedecer las señales de prioridad, velocidad o detención que rijan en la vía; una flecha blanca o luminosa oblicua hacia abajo indica la obligación de cambiarse de carril con seguridad hacia el lado que apunta a la mayor brevedad posible.",
    translation_ru: "Реверсивные (квадратные) полосные светофоры действуют исключительно на ту полосу, над которой они расположены: красный крест (aspa roja) категорически запрещает въезд и движение по полосе; зеленая стрелка, направленная вертикально вниз, разрешает движение по полосе, но не освобождает от соблюдения дорожных знаков ограничения скорости, приоритета или светофоров; белая или светящаяся наклонная стрелка указывает на необходимость как можно скорее и безопаснее перестроиться на соседнюю полосу в указанном направлении.",
    linguistic_breakdown: {
      syntax_pattern: "Regulación sectorial por carril con gradación de interdicción, habilitación relativa y conminación de abandono ('rigen exclusivamente sobre el carril... aspa roja prohíbe taxativamente... flecha verde permite circular pero no exime de otras señales... flecha oblicua indica obligación de cambiar').",
      deontic_modality: "REGULACIÓN TÁCTICA DE OCUPACIÓN DE CARRILES",
      modality_marker: "prohíbe taxativamente, está permitido pero no exime, obligación de cambiarse de carril",
      subject_target: "Conductores que circulan por calzadas con carriles reversibles o gestionados",
      scope_categories: ["Semáforos de carril", "Aspa roja", "Flecha oblicua", "No exención de señales"],
      action_predicate: "Abandono de carril con aspa roja y cumplimiento de normas viales bajo flecha verde",
      conditions_exceptions: "Circular bajo una flecha verde en carril reversible NO concede prioridad de paso en las intersecciones",
      legal_consequences: "Circular por un carril regulado por aspa roja constituye infracción muy grave (500€ y 6 puntos) al considerarse circulación en sentido contrario"
    },
    key_vocabulary: [
      { term: "aspa roja", pos: "sustantivo femenino + adjetivo", translation_ru: "красный косой крест (aspa roja)", note: "Полоса закрыта / движение во встречном направлении" },
      { term: "flecha oblicua", pos: "sustantivo + adjetivo", translation_ru: "диагональная (наклонная) стрелка", note: "Предписывает немедленное безопасное перестроение" },
      { term: "no exime de cumplir señales", pos: "locución verbal", translation_ru: "не освобождает от соблюдения знаков", note: "Ловушка DGT: зеленая стрелка полосы не дает приоритета!" }
    ]
  },
  {
    id: "T09_S18",
    section_num: 4,
    section_title_es: "4. Semáforos para tranvías y autobuses de líneas regulares: Franjas blancas",
    section_title_ru: "4. Светофоры для трамваев и маршрутных автобусов: Белые полосы",
    source_text_es: "Los semáforos con franja blanca iluminada sobre fondo circular negro afectan exclusivamente a tranvías y autobuses de líneas regulares (y a taxis o ciclos si hay indicación expresa): una franja blanca vertical permite el paso de frente; una franja blanca inclinada hacia la derecha o izquierda permite el giro en ese sentido; una franja blanca horizontal prohíbe taxativamente el paso; y una franja blanca parpadeante obliga a la detención en las mismas condiciones que la luz amarilla fija.",
    translation_ru: "Светофоры с белой светящейся полосой на круглом черном фоне действуют исключительно на трамваи и рейсовые маршрутные автобусы (а также такси и велосипеды при наличии специальных указаний): вертикальная белая полоса разрешает движение прямо; наклонная полоса вправо или влево разрешает поворот в соответствующую сторону; горизонтальная белая полоса категорически запрещает проезд; мигающая белая полоса обязывает остановиться так же, как постоянный желтый сигнал светофора.",
    linguistic_breakdown: {
      syntax_pattern: "Reglamentación geométrica lumínica para transporte público con código morfológico ('franja blanca vertical permite de frente... inclinada permite el giro... horizontal prohíbe el paso... parpadeante obliga a detención como amarilla fija').",
      deontic_modality: "REGULACIÓN EXCLUSIVA DE TRANSPORTE COLECTIVO URBANO",
      modality_marker: "afectan exclusivamente a tranvías y autobuses, permite el paso, prohíbe taxativamente, obliga a la detención",
      subject_target: "Conductores de tranvías y autobuses de línea regular",
      scope_categories: ["Semáforo de franjas blancas", "Autobuses de línea", "Tranvías", "Franja horizontal"],
      action_predicate: "Decodificación de la orientación de la franja para autorizar o vetar el avance",
      conditions_exceptions: "Los turismos convencionales y motocicletas NO deben obedecer estos semáforos, sino los semáforos generales de la vía",
      legal_consequences: "Un conductor particular que detenga o altere su marcha basándose erróneamente en una franja de autobús genera riesgo grave de alcance"
    },
    key_vocabulary: [
      { term: "franja blanca horizontal", pos: "sustantivo + locución adjetiva", translation_ru: "белая горизонтальная полоса", note: "Запрет проезда для автобусов/трамваев (аналог красного)" },
      { term: "franja blanca vertical", pos: "sustantivo + locución adjetiva", translation_ru: "белая вертикальная полоса", note: "Разрешено движение прямо" },
      { term: "autobuses de líneas regulares", pos: "sustantivo + locución", translation_ru: "рейсовые маршрутные автобусы", note: "Субъекты действия данного светофора" }
    ]
  },

  // SECCIÓN 5: SEÑALES DE ADVERTENCIA DE PELIGRO (SERIE P)
  {
    id: "T09_S19",
    section_num: 5,
    section_title_es: "5. Señales de peligro: Morfología, distancia típica y deber de moderación de velocidad",
    section_title_ru: "5. Предупреждающие знаки (серия P): Форма, дистанция установки и снижение скорости",
    source_text_es: "Las señales de advertencia de peligro tienen forma triangular con fondo blanco (o amarillo en obras), borde rojo y vértice orientado hacia arriba. Su objeto es avisar de la proximidad y naturaleza de un peligro. Salvo indicación complementaria, en vías interurbanas se colocan entre 150 y 250 metros antes del lugar peligroso, imponiendo al conductor la obligación legal de moderar la velocidad y extremar la atención.",
    translation_ru: "Предупреждающие знаки об опасности имеют треугольную форму с белым фоном (или желтым в местах дорожных работ), красной каймой и вершиной, направленной вверх. Их цель — заблаговременно предупредить о приближении и характере опасности. Если нет дополнительной таблички, на загородных трассах они устанавливаются на расстоянии от 150 до 250 метров до опасного участка, налагая на водителя обязанность снизить скорость и повысить бдительность.",
    linguistic_breakdown: {
      syntax_pattern: "Definición morfológica formal combinada con alcance métrico de preaviso ('tienen forma triangular... con vértice hacia arriba... se colocan entre 150 y 250 metros... imponiendo la obligación de moderar la velocidad').",
      deontic_modality: "OBLIGACIÓN LEGAL DE CAUTELA Y AJUSTE DE VELOCIDAD",
      modality_marker: "su objeto es avisar, imponiendo la obligación legal de moderar la velocidad",
      subject_target: "Todos los conductores que se aproximan a tramos conflictivos",
      scope_categories: ["Señales de peligro", "Serie P", "Distancia 150-250m", "Moderación de velocidad"],
      action_predicate: "Reducción preventiva de la aceleración y preparación para maniobras evasivas o de frenado",
      conditions_exceptions: "Si van acompañadas de una placa complementaria de distancia (S-800), el peligro comenzará exactamente a la distancia expresada en metros",
      legal_consequences: "Mantener una velocidad excesiva ante una señal de advertencia de peligro se considera conducción negligente sancionable con 200€"
    },
    key_vocabulary: [
      { term: "vértice orientado hacia arriba", pos: "locución sustantiva", translation_ru: "вершина, направленная вверх", note: "Характерная форма знаков предупреждения (треугольник)" },
      { term: "distancia de 150 a 250 metros", pos: "locución métrica", translation_ru: "расстояние от 150 до 250 метров", note: "Стандартная дистанция установки за городом" },
      { term: "moderar la velocidad", pos: "verbo + sustantivo", translation_ru: "снизить / умерить скорость", note: "Прямое юридическое предписание при виде знака серии P" }
    ]
  },
  {
    id: "T09_S20",
    section_num: 5,
    section_title_es: "5. Señales de peligro en intersecciones: P-1 (Prioridad) frente a P-2 (Prioridad de la derecha)",
    section_title_ru: "5. Предупреждение о перекрестках: P-1 (Приоритет) против P-2 (Помеха справа)",
    source_text_es: "La señal P-1 advierte de la proximidad de una intersección en la que el conductor que ve la señal tiene la prioridad de paso sobre los vehículos que se incorporen por la derecha o por la izquierda. Por el contrario, la señal P-2 (cruz de San Andrés en triángulo o aspa) advierte de una intersección con prioridad de la derecha, obligando a ceder el paso a cualquier vehículo que se aproxime por el lado derecho con arreglo a la norma general de tráfico.",
    translation_ru: "Знак P-1 предупреждает о приближении к перекрестку, на котором водитель, видящий этот знак, пользуется преимущественным правом проезда (приоритетом) над автомобилями, въезжающими справа или слева. Напротив, знак P-2 (косой крест в треугольнике) предупреждает о перекрестке равнозначных дорог, на котором действует общее правило «помехи справа», обязывая уступить дорогу любому транспортному средству, приближающемуся справа.",
    linguistic_breakdown: {
      syntax_pattern: "Contraste de atribución de preferencia en encrucijadas ('P-1 advierte proximidad... tiene prioridad de paso... Por el contrario, P-2 advierte intersección con prioridad de la derecha, obligando a ceder el paso').",
      deontic_modality: "ATRIBUCIÓN DE PRIORIDAD FRENTE A DEBER DE CEDER A LA DERECHA",
      modality_marker: "tiene la prioridad de paso, obligando a ceder el paso con arreglo a la norma general",
      subject_target: "Conductores que abordan cruces de calzadas",
      scope_categories: ["Señal P-1", "Señal P-2", "Prioridad en intersección", "Regla de la derecha"],
      action_predicate: "Mantenimiento vigilante de la marcha bajo P-1 o detención y cesión bajo P-2",
      conditions_exceptions: "Bajo P-1 no rige la regla de la derecha; bajo P-2 rige estrictamente la prioridad de la derecha sin excepciones de jerarquía de vías",
      legal_consequences: "No ceder el paso en una intersección señalizada con P-2 ante un coche que entra por la derecha conlleva multa de 200€ y 4 puntos"
    },
    key_vocabulary: [
      { term: "señal P-1 (prioridad en intersección)", pos: "código + locución", translation_ru: "знак P-1 (перекресток с второстепенной дорогой)", note: "Дает водителю право преимущественного проезда" },
      { term: "señal P-2 (cruz de San Andrés)", pos: "código + locución", translation_ru: "знак P-2 (перекресток равнозначных дорог)", note: "Уступи дорогу приближающимся справа!" },
      { term: "regla de prioridad a la derecha", pos: "locución nominal", translation_ru: "правило помехи справа", note: "Базовое правило при отсутствии знаков или под P-2" }
    ]
  },
  {
    id: "T09_S21",
    section_num: 5,
    section_title_es: "5. Pasos a nivel y balizas de aproximación: Señales P-7, P-8 y P-9/P-10/P-11",
    section_title_ru: "5. Железнодорожные переезды и вешки приближения: Знаки P-7, P-8 и P-9/10/11",
    source_text_es: "La señal P-7 advierte del peligro por paso a nivel con barreras; la P-8 advierte de paso a nivel sin barreras. Para anunciar la distancia a un paso a nivel o puente móvil se emplean tres balizas rectangulares blancas con franjas oblicuas rojas descendentes hacia la calzada: la baliza P-9 con 3 franjas indica proximidad (la más alejada); la P-10 con 2 franjas indica aproximación; y la P-11 con 1 franja roja indica cercanía inmediata al cruce ferroviario.",
    translation_ru: "Знак P-7 предупреждает о приближении к железнодорожному переезду со шлагбаумом; знак P-8 предупреждает о переезде без шлагбаума. Для обозначения дистанции до переезда или разводного моста используются три прямоугольные белые вешки с красными наклонными полосами: знак P-9 с 3 полосами обозначает наибольшую удаленность (proximidad); знак P-10 с 2 полосами — среднее приближение (aproximación); а знак P-11 с 1 полосой указывает на непосредственную близость к железнодорожным путям (cercanía).",
    linguistic_breakdown: {
      syntax_pattern: "Clasificación semiótica degradativa de aproximación métrica a infraestructuras críticas ('P-7 advierte con barreras... P-8 sin barreras... 3 franjas indica proximidad... 2 franjas aproximación... 1 franja cercanía').",
      deontic_modality: "REGULACIÓN PREVENTIVA DE ESPACIOS FERROVIARIOS",
      modality_marker: "advierte del peligro, se emplean balizas para anunciar la distancia",
      subject_target: "Todos los conductores que se aproximan a cruces con ferrocarril",
      scope_categories: ["Paso a nivel", "Barreras", "Balizas P-9, P-10, P-11", "Tres, dos y una franja"],
      action_predicate: "Reducción drástica de velocidad e inhibición de adelantamientos",
      conditions_exceptions: "Las franjas se orientan inclinadas hacia el lado por el que discurre la calzada (hacia el interior)",
      legal_consequences: "Detenerse sobre las vías o cruzar con barreras bajándose constituye infracción muy grave (500€ y 6 puntos)"
    },
    key_vocabulary: [
      { term: "paso a nivel con/sin barreras", pos: "sustantivo + locución", translation_ru: "ж/д переезд со шлагбаумом / без шлагбаума", note: "P-7 (заборчик) = со шлагбаумом; P-8 (паровоз) = без" },
      { term: "proximidad, aproximación y cercanía", pos: "trilogía nominal", translation_ru: "дальнее, среднее и непосредственное приближение", note: "3 полосы = далеко, 2 = ближе, 1 = вплотную" },
      { term: "franjas oblicuas rojas", pos: "sustantivo + adjetivos", translation_ru: "красные наклонные полосы", note: "Наклонены в сторону проезжей части" }
    ]
  },

  // SECCIÓN 6: SEÑALES DE REGLAMENTACIÓN - PRIORIDAD (SERIE R-1 A R-6)
  {
    id: "T09_S22",
    section_num: 6,
    section_title_es: "6. Señal R-1 (Ceda el paso) frente a Señal R-2 (STOP): La detención obligatoria",
    section_title_ru: "6. Знак R-1 (Уступите дорогу) против R-2 (STOP): Обязательность полной остановки",
    source_text_es: "La señal R-1 (Ceda el paso) obliga a ceder el paso a los vehículos que circulen por la vía a la que se aproxima, obligando a detenerse únicamente en caso de que sea necesario para no cortar la trayectoria de dichos vehículos. Por el contrario, la señal R-2 (STOP) impone la obligación absoluta de detener siempre el vehículo por completo, se aproximen o no otros usuarios, debiendo efectuarse la detención inmediatamente antes de la línea transversal continua o, en su ausencia, ante la intersección en el punto donde se disponga de visibilidad.",
    translation_ru: "Знак R-1 (Уступите дорогу — треугольник вершиной вниз) обязывает уступить дорогу транспортным средствам на пересекаемой дороге, требуя остановки исключительно в том случае, если приближаются другие ТС. Напротив, знак R-2 (STOP — восьмиугольник) налагает безусловную обязанность всегда полностью остановить автомобиль, независимо от наличия или отсутствия других участников движения, причем остановка должна производиться строго перед стоп-линией, а при ее отсутствии — перед перекрестком в точке достаточной видимости.",
    linguistic_breakdown: {
      syntax_pattern: "Contraste normativo categórico entre detención potestativa condicionada y detención absoluta imperativa ('R-1 obliga a ceder... deteniéndose únicamente si es necesario... Por el contrario, R-2 impone la obligación absoluta de detener siempre el vehículo por completo, se aproximen o no').",
      deontic_modality: "OBLIGACIÓN INCONDICIONADA DE INMOVILIZACIÓN FRENTE A CESIÓN CONDICIONAL",
      modality_marker: "obliga a detenerse únicamente si es necesario, impone la obligación absoluta de detener siempre por completo",
      subject_target: "Conductores que acceden a una vía con prioridad desde una vía secundaria",
      scope_categories: ["Señal R-1 Ceda", "Señal R-2 STOP", "Detención obligatoria", "Línea de STOP"],
      action_predicate: "Inmovilización de las cuatro ruedas bajo STOP o paso fluido vigilado bajo Ceda",
      conditions_exceptions: "Si en un STOP no hay visibilidad desde la línea de detención, el conductor debe efectuar una segunda detención obligatoria donde tenga visibilidad",
      legal_consequences: "No detenerse por completo ante una señal de STOP (hacer 'ceda' en vez de STOP) es infracción grave con 200€ y retirada de 4 puntos"
    },
    key_vocabulary: [
      { term: "detener siempre por completo", pos: "verbo + locución adverbial", translation_ru: "всегда полностью остановиться", note: "Колеса должны сделать стоп-фазу 0 км/ч" },
      { term: "se aproximen o no otros usuarios", pos: "locución concesiva", translation_ru: "независимо от приближения других машин", note: "Остановка под STOP обязательна на 100% пустой дороге" },
      { term: "segunda detención", pos: "sustantivo + adjetivo", translation_ru: "вторая остановка", note: "Обязательна, если у стоп-линии нет видимости" }
    ]
  },
  {
    id: "T09_S23",
    section_num: 6,
    section_title_es: "6. Prioridad en estrechamientos: Señal R-5 frente a Señal R-6",
    section_title_ru: "6. Приоритет в узких местах: Знак R-5 (круглая запрещающая) против R-6 (синяя квадратная)",
    source_text_es: "En pasos estrechos donde no puedan cruzarse dos vehículos: la señal R-5 (circular con orla roja y flechas en ambos sentidos, siendo roja la que va en sentido propio) prohíbe la entrada en el tramo estrecho si obliga a los vehículos del sentido contrario a detenerse; por su parte, la señal R-6 (cuadrada con fondo azul y flecha blanca propia grande) otorga la prioridad de paso sobre los vehículos que se aproximen en sentido opuesto.",
    translation_ru: "На узких участках дорог, где встречный разъезд двух ТС затруднен или невозможен: круглый знак R-5 с красной каймой и красной стрелкой в попутном направлении запрещает въезд на узкий участок, если это вынудит встречные машины остановиться; напротив, квадратный знак R-6 на синем фоне с крупной белой попутной стрелкой предоставляет водителю приоритет проезда перед встречным потоком.",
    linguistic_breakdown: {
      syntax_pattern: "Regulación asimétrica de tramos estrechos mediante par de signos complementarios opuestos ('R-5 prohíbe la entrada si obliga a detenerse al contrario... R-6 otorga la prioridad de paso sobre el sentido opuesto').",
      deontic_modality: "PROHIBICIÓN CONDICIONAL DE ACCESO FRENTE A DERECHO DE PRIORIDAD",
      modality_marker: "prohíbe la entrada si obliga a detenerse, otorga la prioridad de paso",
      subject_target: "Conductores que encaran estrechamientos de calzada de un solo carril",
      scope_categories: ["Señal R-5", "Señal R-6", "Prioridad en sentido contrario", "Estrechamientos"],
      action_predicate: "Cesión obligatoria ante R-5 o avance con derecho preferente bajo R-6",
      conditions_exceptions: "Bajo la señal R-5 se puede penetrar en el estrechamiento si este es tan ancho que permite cruzarse con seguridad sin frenar al contrario (por ejemplo, con una moto)",
      legal_consequences: "Forzar el paso bajo señal R-5 obligando a retroceder al vehículo prioritario acarrea sanción grave de 200€"
    },
    key_vocabulary: [
      { term: "señal R-5 (prioridad en sentido contrario)", pos: "código + locución", translation_ru: "знак R-5 (преимущество встречного движения)", note: "Круглый, стрелка попутная красная — уступи встречному!" },
      { term: "señal R-6 (prioridad respecto al contrario)", pos: "código + locución", translation_ru: "знак R-6 (преимущество перед встречным движением)", note: "Квадратный синий — у тебя приоритет!" },
      { term: "tramo estrecho", pos: "sustantivo + adjetivo", translation_ru: "узкий участок дороги", note: "Зона разъезда только одного автомобиля" }
    ]
  },

  // SECCIÓN 7: PROHIBICIÓN DE ENTRADA Y RESTRICCIÓN DE PASO (R-100 A R-200)
  {
    id: "T09_S24",
    section_num: 7,
    section_title_es: "7. Señales R-100 (Circulación prohibida) y R-101 (Entrada prohibida)",
    section_title_ru: "7. Знаки R-100 (Движение запрещено) и R-101 (Въезд запрещен / «Кирпич»)",
    source_text_es: "La señal R-100 (círculo blanco con borde rojo sin pictograma) prohíbe la circulación de toda clase de vehículos en ambos sentidos de la vía. Por su parte, la señal R-101 (círculo rojo con franja blanca horizontal, vulgarmente denominada 'dirección prohibida') prohíbe el acceso a toda clase de vehículos a partir del lugar en que está situada, si bien no prohíbe la circulación en sentido contrario (la salida).",
    translation_ru: "Знак R-100 (белый круг с красной каймой без символов внутри) запрещает движение любых транспортных средств в обоих направлениях дороги. В свою очередь, знак R-101 (красный круг с белой горизонтальной полосой — «кирпич») запрещает въезд любых транспортных средств с данной стороны, однако не запрещает движение по этой улице в противоположном направлении (выезд навстречу).",
    linguistic_breakdown: {
      syntax_pattern: "Distinción jurídica entre interdicción de tránsito bilateral absoluto y veto unidireccional de acceso ('R-100 prohíbe la circulación de toda clase de vehículos en ambos sentidos... R-101 prohíbe el acceso... si bien no prohíbe en sentido contrario').",
      deontic_modality: "INTERDICCIÓN ABSOLUTA BILATERAL FRENTE A UNILATERAL",
      modality_marker: "prohíbe la circulación en ambos sentidos, prohíbe el acceso",
      subject_target: "Toda clase de vehículos (a motor, ciclomotores, bicicletas)",
      scope_categories: ["Señal R-100", "Señal R-101", "Entrada prohibida", "Ambos sentidos"],
      action_predicate: "Prohibición total de penetración en la vía señalizada",
      conditions_exceptions: "Bajo R-101 los vehículos que ya están dentro pueden salir válidamente; bajo R-100 no puede circular nadie",
      legal_consequences: "Penetrar en sentido prohibido bajo señal R-101 constituye infracción muy grave (500€ y 6 puntos) al tipificarse como conducción en sentido contrario"
    },
    key_vocabulary: [
      { term: "circulación prohibida en ambos sentidos (R-100)", pos: "locución nominal", translation_ru: "движение запрещено в обоих направлениях", note: "Белый круг с красной каймой" },
      { term: "entrada prohibida (R-101)", pos: "locución nominal", translation_ru: "въезд запрещен («кирпич»)", note: "Красный круг с белой полосой — запрещает только въезд" },
      { term: "sentido contrario", pos: "sustantivo + adjetivo", translation_ru: "встречное направление", note: "Опаснейшее нарушение при въезде под R-101" }
    ]
  },
  {
    id: "T09_S25",
    section_num: 7,
    section_title_es: "7. Prohibiciones de entrada específicas: Turismos, motocicletas y ciclomotores",
    section_title_ru: "7. Запрет въезда конкретным категориям: Легковые, мотоциклы и мопеды",
    source_text_es: "Las señales de prohibición de entrada con pictograma afectan únicamente al tipo de vehículo representado: la señal R-102 prohíbe el acceso a vehículos de motor; la R-103 prohíbe la entrada a vehículos de motor con excepción de las motocicletas de dos ruedas sin sidecar; la R-104 prohíbe la entrada exclusivamente a motocicletas; y la señal R-105 prohíbe el acceso a ciclomotores de dos y tres ruedas, cuadriciclos ligeros y vehículos para personas de movilidad reducida.",
    translation_ru: "Знаки запрета въезда с пиктограммой действуют исключительно на изображенный тип транспортного средства: знак R-102 (автомобиль) запрещает въезд всем механическим ТС; знак R-103 (автомобиль с фарами) запрещает въезд механическим ТС, кроме двухколесных мотоциклов без коляски; знак R-104 (мотоцикл) запрещает въезд исключительно мотоциклам; знак R-105 (мопед) запрещает въезд 2- и 3-колесным мопедам, легким квадрициклам и инвалидным коляскам с мотором.",
    linguistic_breakdown: {
      syntax_pattern: "Taxonomía de exclusión tipológica vehicular con cláusula de excepción expresa ('afectan únicamente al tipo de vehículo... R-102 vehículos de motor... R-103 con excepción de motocicletas sin sidecar... R-105 ciclomotores y cuadriciclos ligeros').",
      deontic_modality: "PROHIBICIÓN SEGMENTADA POR TIPO DE HOMOLOGACIÓN VEHICULAR",
      modality_marker: "afectan únicamente al vehículo representado, prohíbe el acceso con excepción de",
      subject_target: "Conductores según la clase técnica de su vehículo",
      scope_categories: ["Señales R-102 a R-105", "Prohibición de entrada", "Motocicletas sin sidecar", "Ciclomotores"],
      action_predicate: "Verificación de la categoría vehicular antes de penetrar en el tramo",
      conditions_exceptions: "La señal R-103 permite pasar a las motos de 2 ruedas sin sidecar, pero prohíbe a turismos, camiones y motos con sidecar",
      legal_consequences: "Acceder con un vehículo prohibido se sanciona con multa de 200€"
    },
    key_vocabulary: [
      { term: "con excepción de motocicletas sin sidecar", pos: "locución exceptiva", translation_ru: "за исключением двухколесных мотоциклов без коляски", note: "Ключевое исключение в знаке R-103" },
      { term: "ciclomotores y cuadriciclos ligeros", pos: "sustantivo coordinado", translation_ru: "мопеды и легкие квадрициклы", note: "Категории, подпадающие под знак R-105" },
      { term: "vehículos de motor", pos: "sustantivo + locución", translation_ru: "механические транспортные средства", note: "Любые ТС с двигателем (кроме мопедов и СИМ)" }
    ]
  },
  {
    id: "T09_S26",
    section_num: 7,
    section_title_es: "7. Restricciones de paso por masa y dimensiones: MMA frente a peso real",
    section_title_ru: "7. Ограничения проезда по массе и габаритам: MMA против фактической массы",
    source_text_es: "Las señales de limitación por peso se aplican de modo diferenciado: la señal R-201 (limitación de peso con cifra en toneladas) prohíbe el paso de vehículos cuya masa en carga (peso real en ese instante) supere la cifra indicada. En cambio, si la señal añade un pictograma de camión, restringe por Masa Máxima Autorizada (MMA) de la ficha técnica. Las señales R-203, R-204 y R-205 prohíben el paso si la longitud, anchura o altura del vehículo (incluida la carga transportada) supera la cifra señalizada.",
    translation_ru: "Знаки ограничения по весу применяются дифференцированно: знак R-201 (цифра в тоннах внутри круга) запрещает проезд транспортных средств, чья фактическая масса с грузом в данный момент превышает указанную цифру. Если же знак содержит пиктограмму грузовика, ограничение действует по разрешенной максимальной массе (MMA) из техпаспорта. Знаки R-203, R-204 и R-205 запрещают проезд, если длина, ширина или габаритная высота автомобиля (с учетом перевозимого груза) превышают указанные значения.",
    linguistic_breakdown: {
      syntax_pattern: "Distinción técnica entre masa dinámica real y masa registral homologada, con extensión acumulativa a la carga saliente ('R-201 prohíbe si la masa en carga supera la cifra... R-203 a R-205 prohíben si longitud, anchura o altura incluida la carga supera').",
      deontic_modality: "INTERDICCIÓN FÍSICA Y ESTRUCTURAL POR DIMENSIONES Y CARGA",
      modality_marker: "prohíbe el paso de vehículos cuya masa en carga supere, incluida la carga transportada",
      subject_target: "Conductores de camiones, furgones y vehículos voluminosos",
      scope_categories: ["Señales R-201 a R-205", "Masa en carga", "MMA", "Altura máxima", "Carga incluida"],
      action_predicate: "Comprobación de báscula y gálibo total antes de puentes o túneles",
      conditions_exceptions: "En las restricciones de altura y anchura la carga NUNCA se descuenta: el límite se mide hasta el punto más exterior del bulto",
      legal_consequences: "Quedar encajado en un túnel por exceder la altura señalizada acarrea multa de 500€ y responsabilidad por daños civiles"
    },
    key_vocabulary: [
      { term: "masa en carga (peso real)", pos: "sustantivo + locución", translation_ru: "фактическая масса с грузом", note: "Вес на весах в текущую секунду" },
      { term: "Masa Máxima Autorizada (MMA)", pos: "locución registral", translation_ru: "разрешенная максимальная масса (MMA)", note: "Паспортный предел по документам" },
      { term: "incluida la carga", pos: "locución preposicional", translation_ru: "включая перевозимый груз", note: "Габариты измеряются вместе с грузом" }
    ]
  },

  // SECCIÓN 8: OTRAS SEÑALES DE PROHIBICIÓN O RESTRICCIÓN (R-300)
  {
    id: "T09_S27",
    section_num: 8,
    section_title_es: "8. Señal R-301 (Velocidad máxima): Ámbito de validez espacial e intersecciones",
    section_title_ru: "8. Знак R-301 (Ограничение скорости): Зона действия и перекрестки",
    source_text_es: "La señal R-301 prohíbe circular a una velocidad superior a la indicada en la señal (en km/h) a partir de su vertical. La limitación finaliza: 1) al encontrar una señal de fin de limitación de velocidad o de fin de prohibiciones; 2) al encontrar otra señal de velocidad máxima; 3) al superar la próxima intersección, salvo que la señal esté situada bajo una señal de peligro o en una calzada con prioridad debidamente señalizada. Si la señal R-301 está colocada en el mismo poste bajo una señal de advertencia de peligro, la limitación de velocidad finaliza exactamente cuando termina el tramo peligroso anunciado.",
    translation_ru: "Знак R-301 запрещает движение со скоростью выше указанной (в км/ч), начиная от створа установки знака. Действие ограничения прекращается: 1) при встрече знака отмены ограничения скорости или отмены всех ограничений; 2) при встрече другого знака скорости; 3) после проезда ближайшего перекрестка, кроме случаев, когда знак установлен на главной дороге или под знаком опасности. Если знак R-301 установлен на одной стойке под предупреждающим знаком опасности, ограничение скорости действует строго до конца опасного участка дороги.",
    linguistic_breakdown: {
      syntax_pattern: "Precepto cuantitativo de límite cinético con catálogo tasado de causas de extinción y ligazón contextual de peligro ('prohíbe circular a velocidad superior... La limitación finaliza... Si está colocada bajo una señal de peligro, finaliza cuando termina el tramo peligroso').",
      deontic_modality: "LIMITACIÓN CINÉTICA ESTRICTA CON CAUSALES TASADAS DE CADUCIDAD",
      modality_marker: "prohíbe circular a velocidad superior, finaliza al encontrar fin o la próxima intersección",
      subject_target: "Todos los conductores de vehículos",
      scope_categories: ["Señal R-301", "Velocidad máxima", "Fin por intersección", "Placa bajo señal de peligro"],
      action_predicate: "Mantenimiento de la velocidad por debajo del guarismo numeral",
      conditions_exceptions: "En vías secundarias sin prioridad señalizada, rebasar una intersección anula el límite anterior de la señal R-301; bajo señal de peligro termina con el peligro sin necesidad de señal de fin",
      legal_consequences: "Exceder la velocidad señalizada en más de 60 km/h en ciudad o 80 km/h en carretera es delito penal del art. 379 CP"
    },
    key_vocabulary: [
      { term: "a partir de su vertical", pos: "locución locativa", translation_ru: "начиная от створа установки знака", note: "Знак начинает действовать ровно в месте установки" },
      { term: "próxima intersección", pos: "adjetivo + sustantivo", translation_ru: "ближайший перекресток", note: "Стандартная точка отмены знака ограничения" },
      { term: "bajo una señal de advertencia de peligro", pos: "locución preposicional", translation_ru: "под предупреждающим знаком опасности", note: "Ловушка DGT: ограничение скорости снимается окончанием опасности!" }
    ]
  },
  {
    id: "T09_S28",
    section_num: 8,
    section_title_es: "8. Giros y cambios de sentido: R-302, R-303 y R-304 (La asimetría del giro a la izquierda)",
    section_title_ru: "8. Повороты и развороты: Знаки R-302, R-303 и R-304 (Асимметрия левого поворота)",
    source_text_es: "La señal R-302 prohíbe el giro a la derecha. La señal R-303 prohíbe el giro a la izquierda e incluye de forma automática la prohibición de efectuar el cambio de sentido de la marcha. Por el contrario, la señal R-304 prohíbe exclusivamente el cambio de sentido (media vuelta), pero NO prohíbe girar a la izquierda si el trazado lo permite.",
    translation_ru: "Знак R-302 запрещает поворот направо. Знак R-303 запрещает поворот налево и автоматически включает в себя запрет разворота (cambio de sentido). Напротив, знак R-304 запрещает исключительно разворот (движение в обратном направлении), но НЕ запрещает поворот налево, если конфигурация перекрестка это позволяет.",
    linguistic_breakdown: {
      syntax_pattern: "Regla de inclusión asimétrica de maniobras direccionales ('R-303 prohíbe girar a la izquierda e incluye la prohibición de cambio de sentido... R-304 prohíbe el cambio de sentido, pero NO prohíbe girar a la izquierda').",
      deontic_modality: "INTERDICCIÓN ASIMÉTRICA SUBORDINADA DE MANIOBRAS",
      modality_marker: "prohíbe el giro e incluye prohibición de cambio de sentido, no prohíbe girar a la izquierda",
      subject_target: "Conductores que proyectan maniobras de viraje o retorno",
      scope_categories: ["Señales R-302, R-303, R-304", "Giro a la izquierda", "Cambio de sentido", "Trampa clásica DGT"],
      action_predicate: "Distinción rigurosa entre prohibición del giro (que absorbe el cambio de sentido) y prohibición de cambio de sentido (que tolera el giro)",
      conditions_exceptions: "Prohibir el cambio de sentido (R-304) nunca veta el giro a la izquierda a una calle transversal",
      legal_consequences: "Efectuar un cambio de sentido bajo la señal R-303 acarrea sanción grave de 200€ y 3 puntos"
    },
    key_vocabulary: [
      { term: "incluye el cambio de sentido", pos: "locución verbal", translation_ru: "включает в себя запрет разворота", note: "Знак «Поворот налево запрещен» запрещает и разворот!" },
      { term: "no prohíbe el giro a la izquierda", pos: "locución verbal negativa", translation_ru: "не запрещает поворот налево", note: "Ловушка DGT: знак «Разворот запрещен» разрешает поворот налево!" },
      { term: "media vuelta (cambio de sentido)", pos: "sustantivo + locución", translation_ru: "разворот на 180 градусов", note: "Смена направления движения на противоположное" }
    ]
  },
  {
    id: "T09_S29",
    section_num: 8,
    section_title_es: "8. Señales R-305 y R-306: Prohibición de adelantamiento y excepción para motos",
    section_title_ru: "8. Знаки R-305 и R-306: Запрет обгона и исключение для двухколесных мотоциклов",
    source_text_es: "La señal R-305 prohíbe adelantar a los vehículos de motor que circulen por la calzada, salvo que se trate de motocicletas de dos ruedas y siempre que no se invada la zona reservada al sentido contrario. La prohibición rige a partir de la señal y finaliza con la señal de fin de prohibición de adelantamiento (R-502), fin de prohibiciones (R-500) o al rebasar una señal R-301 de velocidad. La señal R-306 prohíbe adelantar exclusivamente a los camiones cuya MMA sea superior a 3.500 kilogramos.",
    translation_ru: "Знак R-305 запрещает обгон механических транспортных средств, за исключением обгона двухколесных мотоциклов без коляски при условии, что маневр совершается без выезда на полосу встречного движения. Действие знака начинается от места его установки и прекращается знаками R-502 (конец запрета обгона) или R-500 (конец всех ограничений). Знак R-306 запрещает обгон исключительно грузовым автомобилям с разрешенной максимальной массой (MMA) более 3500 кг.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción de maniobra con excepción restrictiva de gálibo e indemnidad de sentido ('prohíbe adelantar a vehículos de motor salvo motocicletas de dos ruedas y siempre que no se invada el sentido contrario... R-306 prohíbe exclusivamente a camiones > 3.500 kg').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE ADELANTAMIENTO CON SALVEDAD ESTRICTA",
      modality_marker: "prohíbe adelantar salvo que se trate de motocicletas, sin invadir el sentido contrario",
      subject_target: "Todos los conductores (R-305) y conductores de camiones pesados (R-306)",
      scope_categories: ["Señal R-305", "Señal R-306", "Adelantamiento prohibido", "Excepción moto 2 ruedas"],
      action_predicate: "Inhibición de invasión de carril adyacente para rebasar",
      conditions_exceptions: "Bajo la señal R-305 sí está permitido adelantar a ciclomotores, ciclos, peatones y vehículos de tracción animal pudiendo incluso rebasar la línea continua si hay seguridad",
      legal_consequences: "Adelantar infringiendo la señal R-305 conlleva 200€ de multa y detracción de 4 puntos del carné"
    },
    key_vocabulary: [
      { term: "salvo motocicletas de dos ruedas", pos: "locución exceptiva", translation_ru: "кроме двухколесных мотоциклов", note: "Их можно обгонять, если не выезжать на встречную" },
      { term: "sin invadir el sentido contrario", pos: "locución condicional", translation_ru: "без выезда на полосу встречного движения", note: "Обязательное условие для обгона мотоцикла под знаком" },
      { term: "camiones de más de 3.500 kg", pos: "sustantivo + locución", translation_ru: "грузовики свыше 3,5 тонн", note: "Единственные адресаты знака R-306" }
    ]
  },
  {
    id: "T09_S30",
    section_num: 8,
    section_title_es: "8. Estacionamiento y parada: R-307, R-308, días alternos y zona azul (R-309)",
    section_title_ru: "8. Остановка и стоянка: Знаки R-307, R-308, четные/нечетные дни и синяя зона (R-309)",
    source_text_es: "La señal R-307 (aspa roja sobre fondo azul) prohíbe tanto la parada como el estacionamiento. La señal R-308 (una sola barra diagonal roja sobre fondo azul) prohíbe el estacionamiento, pero PERMITE la parada (menos de 2 minutos sin abandonar el vehículo). Las señales R-308a y R-308b prohíben estacionar los días impares o pares, respectivamente. Las señales R-308c y R-308d prohíben estacionar en la primera quincena (desde las 9:00 horas del día 1 hasta las 9:00 horas del día 16) o segunda quincena (desde las 9:00 horas del día 16 hasta las 9:00 horas del día 1 del mes siguiente). La señal R-309 indica zona de estacionamiento de duración limitada (zona azul).",
    translation_ru: "Знак R-307 (крест на синем фоне) запрещает как остановку (parada), так и стоянку (estacionamiento). Знак R-308 (одна диагональная полоса) запрещает только стоянку, но РАЗРЕШАЕТ остановку (до 2 минут без оставления водителем машины). Знаки R-308a и R-308b запрещают стоянку по нечетным или четным числам. Знаки R-308c и R-308d запрещают стоянку в первую половину месяца (с 9:00 1-го числа до 9:00 16-го числа) или во вторую половину месяца (с 9:00 16-го числа до 9:00 1-го числа следующего месяца). Знак R-309 обозначает зону платной парковки с ограничением по времени (zona azul).",
    linguistic_breakdown: {
      syntax_pattern: "Gradación de prohibición de inmovilización y régimen temporal quincenal con hora fija de corte legal ('R-307 prohíbe parada y estacionamiento... R-308 prohíbe estacionamiento pero permite parada... primera quincena finaliza a las 9:00 del día 16').",
      deontic_modality: "REGULACIÓN TEMPORAL Y CATEGÓRICA DE INMOVILIZACIÓN VOLUNTARIA",
      modality_marker: "prohíbe parada y estacionamiento, prohíbe estacionamiento pero permite parada, finaliza a las 9:00",
      subject_target: "Todos los conductores que estacionan o paran en vía urbana e interurbana",
      scope_categories: ["Señales R-307 a R-309", "Parada vs Estacionamiento", "Quincenas (9:00 h)", "Zona azul"],
      action_predicate: "Verificación del calendario y reloj antes de apagar el motor",
      conditions_exceptions: "En señales quincenales, el cambio de turno se produce exactamente a las 9:00 horas del día 16, nunca a medianoche (las 00:00)",
      legal_consequences: "Estacionar en zona prohibida acarrea multa de 200€ y retirada del vehículo por la grúa municipal"
    },
    key_vocabulary: [
      { term: "parada y estacionamiento prohibido (R-307)", pos: "locución nominal", translation_ru: "остановка и стоянка запрещены", note: "Красный крест на синем фоне — вставать нельзя вообще" },
      { term: "permite la parada", pos: "locución verbal", translation_ru: "разрешает остановку (parada)", note: "Менее 2 минут без высадки водителя" },
      { term: "a las 9:00 horas del día 16", pos: "locución temporal", translation_ru: "в 9:00 утра 16-го числа", note: "Классическая ловушка DGT: смена quincena в 9 утра, не в 00:00!" }
    ]
  },

  // SECCIÓN 9: SEÑALES DE OBLIGACIÓN Y FIN DE PROHIBICIÓN (R-400 Y R-500)
  {
    id: "T09_S31",
    section_num: 9,
    section_title_es: "9. Señales de obligación direccional (R-400) frente a señales de carril o sentido",
    section_title_ru: "9. Предписывающие знаки направления (R-400) против знаков движения по полосам",
    source_text_es: "Las señales de obligación tienen forma circular con fondo azul y pictogramas o flechas en color blanco. Las señales de la serie R-400 imponen un sentido o dirección obligatorio para todos los vehículos que se las encuentren de frente en la intersección, prohibiendo cualquier otra maniobra diferente a la flechada. Una señal con flecha apuntando hacia arriba (R-400a) obliga a continuar de frente, prohibiendo girar a la derecha o a la izquierda.",
    translation_ru: "Предписывающие знаки имеют круглую форму с синим фоном и белыми символами или стрелками. Знаки серии R-400 предписывают обязательное направление движения для всех транспортных средств на данном перекрестке, категорически запрещая любые другие маневры, кроме указанных стрелкой. Знак со стрелкой вверх (R-400a) обязывает двигаться только прямо, запрещая повороты направо и налево.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato geométrico preceptivo imperativo ('tienen forma circular con fondo azul... imponen un sentido obligatorio... prohibiendo cualquier otra maniobra diferente a la flechada').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE TRAYECTORIA EXCLUSIVA",
      modality_marker: "imponen un sentido obligatorio, prohibiendo cualquier otra maniobra",
      subject_target: "Todos los conductores que se aproximan a la encrucijada señalizada",
      scope_categories: ["Señales R-400", "Fondo azul circular", "Sentido obligatorio", "Prohibición de desvío"],
      action_predicate: "Alineación inexcusable del vehículo con el vector de la flecha blanca",
      conditions_exceptions: "No deben confundirse con las señales de indicación cuadradas (S-11) que informan de calzada de sentido único pero sí permiten girar",
      legal_consequences: "Efectuar un giro contrario a la flecha circular azul acarrea sanción grave de 200€"
    },
    key_vocabulary: [
      { term: "señales de obligación (círculo azul)", pos: "sustantivo + locución", translation_ru: "предписывающие знаки (синий круг)", note: "Обязывают двигаться только по стрелке" },
      { term: "sentido obligatorio", pos: "sustantivo + adjetivo", translation_ru: "обязательное направление движения", note: "Исключает любые другие маневры" },
      { term: "prohibiendo cualquier otra maniobra", pos: "locución participial", translation_ru: "запрещая любые иные маневры", note: "Повороты или развороты вне стрелки невозможны" }
    ]
  },
  {
    id: "T09_S32",
    section_num: 9,
    section_title_es: "9. Obligaciones por tipo de vehículo: R-401, R-402, R-403 y R-407 (Vías reservadas y excluyentes)",
    section_title_ru: "9. Обязанности по типу транспорта: R-401, R-402, R-403 и R-407 (Выделенные и исключительные полосы)",
    source_text_es: "Las señales circulares azules con siluetas vehiculares establecen obligaciones y usos exclusivos: la señal R-401 (automóvil) obliga a los conductores de automóviles (excepto motocicletas sin sidecar) a circular por esa calzada, pero NO prohíbe el acceso a otros usuarios; en cambio, la señal R-407a (vía reservada para ciclos) obliga a los conductores de bicicletas a circular por ella y PROHÍBE taxativamente su uso a los demás usuarios de la vía. Lo mismo sucede con la señal R-408 para vehículos de tracción animal y R-409 para peatones.",
    translation_ru: "Круглые синие знаки с силуэтами транспорта устанавливают обязанности и эксклюзивное использование: знак R-401 (автомобиль) обязывает водителей автомобилей (кроме мотоциклов без коляски) двигаться по этой дороге, но НЕ запрещает въезд другим пользователям; напротив, знак R-407a (велодорожка) обязывает велосипедистов ехать по ней и КАТЕГОРИЧЕСКИ ЗАПРЕЩАЕТ ее использование всем остальным участникам движения. То же самое относится к знаку R-408 для гужевого транспорта и R-409 для пешеходов.",
    linguistic_breakdown: {
      syntax_pattern: "Distinción jurídica entre mandatos de canalización abierta frente a reserva con interdicción excluyente de terceros ('R-401 obliga a automóviles pero no prohíbe a otros... R-407a obliga a ciclos y prohíbe taxativamente su uso a los demás usuarios').",
      deontic_modality: "OBLIGACIÓN VINCULANTE FRENTE A EXCLUSIVIDAD EXCLUYENTE",
      modality_marker: "obliga a circular, no prohíbe a otros usuarios, prohíbe taxativamente su uso a los demás",
      subject_target: "Ciclistas, peatones y conductores de automóviles",
      scope_categories: ["Señales R-401, R-407a", "Vía reservada para ciclos", "Carácter excluyente", "Trampa clásica"],
      action_predicate: "Uso obligatorio de la vía segregada y abstención de invasión por terceros",
      conditions_exceptions: "La señal de vía reservada para ciclos veta absolutamente el paso de ciclomotores, turismos y peatones",
      legal_consequences: "Circular con un coche o moto por una vía señalizada con R-407a acarrea multa de 200€"
    },
    key_vocabulary: [
      { term: "vía reservada para ciclos (R-407a)", pos: "locución nominal", translation_ru: "выделенная дорожка для велосипедов", note: "Обязательна для велосипедов и запрещена для всех остальных!" },
      { term: "no prohíbe a otros usuarios", pos: "locución verbal negativa", translation_ru: "не запрещает движение другим пользователям", note: "Специфика знака R-401 для автомобилей" },
      { term: "carácter excluyente", pos: "sustantivo + adjetivo", translation_ru: "исключительный (закрытый для других) характер", note: "Велосипедные и пешеходные дорожки закрыты для авто" }
    ]
  },
  {
    id: "T09_S33",
    section_num: 9,
    section_title_es: "9. Señales de fin de prohibición o restricción (Serie R-500)",
    section_title_ru: "9. Знаки конца запретов и ограничений (Серия R-500)",
    source_text_es: "Las señales de fin de prohibición tienen fondo blanco con franja o líneas diagonales negras: la señal R-500 (fin de prohibiciones) señala el lugar desde el que todas las prohibiciones específicas de carácter local indicadas por señales de prohibición para vehículos en movimiento dejan de tener aplicación, volviendo a regir las normas generales de la vía; la señal R-501 finaliza la velocidad máxima; y la R-502 finaliza la prohibición de adelantamiento.",
    translation_ru: "Знаки отмены ограничений имеют белый фон с серыми или черными диагональными полосами: знак R-500 (конец всех ограничений) указывает место, с которого все локальные запреты, установленные знаками для движущихся транспортных средств, теряют силу, и начинают действовать общие правила дорожного движения для данного типа дороги; знак R-501 отменяет ограничение скорости; а знак R-502 отменяет запрет обгона.",
    linguistic_breakdown: {
      syntax_pattern: "Cláusula extintiva genérica y específica de restricciones locales con restauración del régimen normativo base ('señala el lugar desde el que todas las prohibiciones... dejan de tener aplicación, volviendo a regir las normas generales').",
      deontic_modality: "EXTINCIÓN NORMATIVA Y RESTITUCIÓN DEL RÉGIMEN GENERAL",
      modality_marker: "dejan de tener aplicación, volviendo a regir las normas generales de la vía",
      subject_target: "Todos los conductores bajo tramos previamente restringidos",
      scope_categories: ["Señal R-500", "Señal R-501", "Fin de prohibiciones", "Régimen general"],
      action_predicate: "Reanudación de los límites genéricos fijados por ley para la carretera",
      conditions_exceptions: "El cartel R-500 NO anula las prohibiciones de parada o estacionamiento (R-307/R-308), pues solo extingue prohibiciones de vehículos en movimiento",
      legal_consequences: "Tras el R-500, exceder la velocidad genérica de la vía (ej. 90 km/h) vuelve a ser infracción con arreglo al régimen base"
    },
    key_vocabulary: [
      { term: "fin de prohibiciones (R-500)", pos: "locución nominal", translation_ru: "конец всех ограничений (R-500)", note: "Снимает запреты скорости, обгона и т.д. для движущихся ТС" },
      { term: "dejan de tener aplicación", pos: "locución verbal", translation_ru: "теряют свою силу", note: "Юридическое прекращение действия знака" },
      { term: "normas generales de la vía", pos: "sustantivo + locución", translation_ru: "общие правила для данного типа дороги", note: "Возврат к базовым лимитам ПДД" }
    ]
  },

  // SECCIÓN 10: SEÑALES DE INDICACIÓN Y PANELES COMPLEMENTARIOS (SERIE S)
  {
    id: "T09_S34",
    section_num: 10,
    section_title_es: "10. Señales de indicación: S-1 (Autopista), S-1a (Autovía), S-28 (Calle residencial) y S-30",
    section_title_ru: "10. Информационные знаки: S-1 (Автомагистраль), S-1a (Автовия), S-28 (Жилая зона) и S-30",
    source_text_es: "Las señales de indicación facilitan información de utilidad vial: la señal S-1 indica el principio de una autopista y la S-1a de una autovía, aplicando sus normas especiales de circulación (velocidad máxima 120 km/h, mínima 60 km/h, prohibición de peatones, bicis y ciclomotores). La señal S-28 (calle residencial) impone una velocidad máxima de 20 km/h, otorga prioridad absoluta a los peatones en toda la calzada y permite jugar en la vía, prohibiendo estacionar fuera de los lugares señalizados. La señal S-30 (zona 30) limita la velocidad a 30 km/h en un área determinada con prioridad peatonal en pasos.",
    translation_ru: "Информационные знаки предоставляют полезные сведения об условиях движения: знак S-1 обозначает начало автомагистрали (autopista), а S-1a — автовии (autovía), вводя их специальный правовой режим (макс. 120 км/ч, мин. 60 км/ч, запрет пешеходов, мопедов и велосипедов). Знак S-28 (жилая зона) устанавливает максимальную скорость 20 км/ч, дает абсолютный приоритет пешеходам на всей проезжей части, разрешает детские игры на дороге и запрещает стоянку вне специально размеченных мест. Знак S-30 (зона 30) ограничивает скорость до 30 км/ч на указанной территории.",
    linguistic_breakdown: {
      syntax_pattern: "Régimen estatutario zonal con modulación de velocidad máxima, privilegios peatonales y veto de aparcamiento ('indica el principio... aplicando normas especiales... S-28 impone velocidad máxima de 20 km/h, prioridad absoluta a peatones y prohíbe estacionar fuera de lugares señalizados').",
      deontic_modality: "RÉGIMEN ESTATUTARIO ESPECIAL DE VÍA",
      modality_marker: "impone velocidad máxima de 20 km/h, otorga prioridad absoluta, prohíbe estacionar fuera",
      subject_target: "Todos los conductores que acceden a autopistas o áreas urbanas residenciales",
      scope_categories: ["Señales S-1, S-1a", "Señal S-28 Calle residencial", "Límite 20 km/h", "Prioridad peatonal"],
      action_predicate: "Adaptación del comportamiento de conducción al ecosistema vial pacificado o rápido",
      conditions_exceptions: "En calles residenciales (S-28) los conductores no deben molestar a los peatones y deben cederles el paso en todo momento",
      legal_consequences: "Circular a más de 40 km/h en una calle residencial S-28 acarrea sanción grave por exceso de velocidad al superar el doble del límite permitido"
    },
    key_vocabulary: [
      { term: "calle residencial (S-28)", pos: "sustantivo + adjetivo", translation_ru: "жилая зона (знак S-28)", note: "Скорость 20 км/ч, пешеходы имеют приоритет везде" },
      { term: "prioridad absoluta a los peatones", pos: "sustantivo + locución", translation_ru: "абсолютный приоритет пешеходов", note: "Пешеходы могут ходить и играть по всей улице" },
      { term: "lugares señalizados", pos: "sustantivo + participio", translation_ru: "специально размеченные места", note: "Парковаться в зоне S-28 можно только на разметке" }
    ]
  },
  {
    id: "T09_S35",
    section_num: 10,
    section_title_es: "10. Paneles complementarios: Distancia al peligro (S-800) frente a longitud del tramo (S-810)",
    section_title_ru: "10. Дополнительные таблички: Дистанция до опасности (S-800) против протяженности зоны (S-810)",
    source_text_es: "Los paneles complementarios situados bajo una señal precisan su alcance: la placa S-800 con una cifra en metros o kilómetros (sin flechas) indica la distancia exacta a la que se encuentra el peligro o comienza la prescripción de la señal; por el contrario, la placa S-810 con una cifra flanqueada por dos flechas verticales hacia arriba indica la longitud o extensión durante la cual se prolonga el peligro o la limitación de la señal.",
    translation_ru: "Дополнительные таблички, расположенные под основным знаком, уточняют зону его действия: табличка S-800 с цифрой в метрах или километрах (без стрелок) указывает точную дистанцию, через которую начнется опасность или предписание знака; напротив, табличка S-810 с цифрой, по бокам которой изображены две вертикальные стрелки вверх, указывает протяженность (длину) опасного участка или зоны ограничения.",
    linguistic_breakdown: {
      syntax_pattern: "Contraste funcional espacial entre inicio diferido de orden y extensión longitudinal continua ('placa sin flechas indica la distancia a la que se encuentra... por el contrario, placa con dos flechas indica la longitud durante la cual se prolonga').",
      deontic_modality: "PRECISIÓN MÉTRICA DE APLICACIÓN NORMATIVA",
      modality_marker: "indica la distancia exacta a la que se encuentra, indica la longitud durante la cual se prolonga",
      subject_target: "Conductores que calculan la validez espacial del panel",
      scope_categories: ["Panel S-800", "Panel S-810", "Distancia vs Longitud", "Flechas laterales"],
      action_predicate: "Cálculo del odómetro para anticipar el peligro o mantener la cautela durante los kilómetros señalados",
      conditions_exceptions: "Si una señal de velocidad tiene debajo una placa con flechas (S-810), el límite de velocidad rige exactamente durante los metros indicados",
      legal_consequences: "Acelerar antes de que terminen los metros de la placa S-810 acarrea sanción por exceso de velocidad"
    },
    key_vocabulary: [
      { term: "distancia al comienzo del peligro (S-800)", pos: "locución nominal", translation_ru: "расстояние до начала опасности (без стрелок)", note: "Опасность начнется через указанные 500 м" },
      { term: "longitud del tramo peligroso (S-810)", pos: "locución nominal", translation_ru: "протяженность опасного участка (со стрелками)", note: "Опасность длится на протяжении 500 м" },
      { term: "flechas laterales verticales", pos: "sustantivo + locución", translation_ru: "вертикальные боковые стрелки", note: "Маркер протяженности зоны действия" }
    ]
  },

  // SECCIÓN 11: MARCAS VIALES (LONGITUDINALES, TRANSVERSALES Y DE COLORES)
  {
    id: "T09_S36",
    section_num: 11,
    section_title_es: "11. Marcas viales longitudinales: Línea continua, doble discontinua y adosada",
    section_title_ru: "11. Продольная дорожная разметка: Сплошная линия, двойная прерывистая и комбинированная",
    source_text_es: "Una línea longitudinal continua sobre la calzada prohíbe taxativamente a todos los conductores pisarla, atravesarla o circular sobre ella, y separa sentidos o carriles de circulación. Una línea discontinua doble delimita un carril reversible, en el que el sentido de la circulación está regulado por semáforos de carril. Cuando coexistan una línea continua adosada a una discontinua, los conductores deberán tener en cuenta únicamente la línea situada en el lado del carril por el que circulan.",
    translation_ru: "Продольная сплошная линия разметки на проезжей части категорически запрещает наезжать на нее, пересекать ее или двигаться по ней, разделяя встречные потоки или полосы движения. Двойная прерывистая линия обозначает реверсивную полосу, направление движения по которой регулируется реверсивными светофорами. При наличии комбинированной линии (сплошная рядом с прерывистой) водитель обязан руководствоваться исключительно той линией, которая находится ближе к его полосе движения.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción de franqueamiento físico combinada con regla de proximidad lateral para líneas dobles compuestas ('línea continua prohíbe taxativamente pisarla o atravesarla... doble discontinua delimita carril reversible... adosada deberán tener en cuenta únicamente la línea del lado de su carril').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE INVASIÓN Y REGLA DE ADOSAMIENTO",
      modality_marker: "prohíbe taxativamente pisarla o atravesarla, deberán tener en cuenta únicamente la línea de su lado",
      subject_target: "Todos los conductores que circulan por vías señalizadas horizontalmente",
      scope_categories: ["Línea continua", "Carril reversible", "Línea adosada", "Marcas longitudinales"],
      action_predicate: "Mantenimiento del vehículo dentro de los límites del carril asignado",
      conditions_exceptions: "Se permite rebasar la línea continua para adelantar a ciclos, ciclomotores, peatones, animales y vehículos de tracción animal, o esquivar un obstáculo inmovilizado, siempre que no haya peligro",
      legal_consequences: "Pisar o rebasar una línea continua sin motivo justificado acarrea multa de 200€"
    },
    key_vocabulary: [
      { term: "línea continua", pos: "sustantivo + adjetivo", translation_ru: "сплошная линия разметки", note: "Запрещено пересекать и наезжать" },
      { term: "carril reversible (doble discontinua)", pos: "sustantivo + locución", translation_ru: "реверсивная полоса (двойная прерывистая)", note: "Обозначается двойным пунктиром с обеих сторон" },
      { term: "línea adosada", pos: "sustantivo + participio", translation_ru: "комбинированная разметка (сплошная + прерывистая)", note: "Смотрим только на ту линию, что со своей стороны" }
    ]
  },
  {
    id: "T09_S37",
    section_num: 11,
    section_title_es: "11. Marcas transversales: Línea continua de detención frente a discontinua y paso para ciclistas",
    section_title_ru: "11. Поперечная разметка: Сплошная стоп-линия против прерывистой и велопереезд",
    source_text_es: "Una línea transversal continua sobre la calzada es una línea de detención obligatoria ante una señal de STOP, un semáforo en rojo o una orden de un agente; ningún vehículo debe rebasarla con el parachoques. Una línea transversal discontinua indica que se debe ceder el paso si es necesario ante una señal de Ceda el paso o una intersección. La marca de paso para ciclistas (dos líneas transversales discontinuas y paralelas) otorga a los ciclistas la prioridad de paso absoluta sobre los vehículos a motor que crucen su trayectoria.",
    translation_ru: "Поперечная сплошная линия разметки является стоп-линией обязательной остановки перед знаком STOP, красным сигналом светофора или сигналом регулировщика; ни один автомобиль не должен пересекать ее передним бампером. Поперечная прерывистая линия указывает место уступания дороги при знаке «Ceda el paso» или на перекрестке (остановка требуется только при помехе). Разметка велосипедного переезда (две параллельные поперечные прерывистые линии) предоставляет велосипедистам абсолютный приоритет перед пересекающими их автомобилями.",
    linguistic_breakdown: {
      syntax_pattern: "Demarcación perimetral de inmovilización y cesión con atribución de preferencia ciclista ('línea transversal continua es una línea de detención obligatoria... discontinua indica que se debe ceder el paso si es necesario... paso para ciclistas otorga prioridad absoluta a los ciclistas').",
      deontic_modality: "OBLIGACIÓN FÍSICA DE DETENCIÓN Y PREVALENCIA CICLISTA",
      modality_marker: "es una línea de detención obligatoria, ningún vehículo debe rebasarla, otorga la prioridad absoluta",
      subject_target: "Conductores que cruzan intersecciones o pasos ciclistas",
      scope_categories: ["Línea de detención continua", "Línea de ceda el paso", "Paso para ciclistas"],
      action_predicate: "Frenado estricto sin invasión de la línea transversal",
      conditions_exceptions: "En la línea transversal discontinua no es necesario detenerse si no se aproxima ningún vehículo con preferencia",
      legal_consequences: "Rebasar una línea de detención continua sin detenerse ante un STOP se sanciona con 200€ y 4 puntos"
    },
    key_vocabulary: [
      { term: "línea transversal continua (STOP)", pos: "locución nominal", translation_ru: "поперечная сплошная стоп-линия", note: "Линия обязательной остановки" },
      { term: "línea transversal discontinua", pos: "locución nominal", translation_ru: "поперечная прерывистая линия", note: "Место уступания дороги при знаке Ceda" },
      { term: "paso para ciclistas", pos: "sustantivo + locución", translation_ru: "велосипедный переезд (две параллельные линии)", note: "Велосипедисты имеют полный приоритет над авто!" }
    ]
  },
  {
    id: "T09_S38",
    section_num: 11,
    section_title_es: "11. Marcas de otros colores: Líneas amarillas en bordillo y cuadrícula amarilla",
    section_title_ru: "11. Разметка других цветов: Желтые линии у бордюра и желтая вафельная сетка",
    source_text_es: "Las marcas viales amarillas establecen restricciones específicas: una línea continua amarilla en el bordillo prohíbe tanto la parada como el estacionamiento a lo largo de su trazado; una línea discontinua amarilla en el bordillo permite la parada pero prohíbe el estacionamiento; una marca amarilla en zigzag indica zona reservada para carga y descarga o parada de autobús, prohibiendo el estacionamiento; y una cuadrícula de líneas amarillas entrecruzadas recuerda la prohibición absoluta de penetrar en la intersección si la densidad del tráfico hace previsible quedar detenido e inmovilizado dentro de ella, obstaculizando la circulación transversal.",
    translation_ru: "Желтая дорожная разметка устанавливает особые ограничения: сплошная желтая линия вдоль бордюра запрещает как остановку, так и стоянку на всем ее протяжении; прерывистая желтая линия вдоль бордюра разрешает остановку (до 2 минут), но запрещает стоянку; желтая зигзагообразная линия обозначает зону погрузки/разгрузки или остановку маршрутного автобуса, запрещая стоянку других ТС; желтая вафельная сетка из перекрещивающихся линий напоминает о строгом запрете выезжать на перекресток, если образовался затор и водитель рискует остановиться на сетке, создав помеху поперечному потоку.",
    linguistic_breakdown: {
      syntax_pattern: "Codificación cromática restrictiva de inmovilización urbana e interdicción de bloqueo de malla ('línea continua amarilla prohíbe parada y estacionamiento... discontinua prohíbe estacionamiento... zigzag prohíbe estacionamiento... cuadrícula recuerda la prohibición absoluta de penetrar si puede quedar inmovilizado').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE ESTACIONAMIENTO Y VETO DE BLOQUEO DE ENCRUCIJADAS",
      modality_marker: "prohíbe parada y estacionamiento, permite parada pero prohíbe estacionamiento, prohibición absoluta de penetrar",
      subject_target: "Todos los conductores en áreas reguladas por pintura vial amarilla",
      scope_categories: ["Línea amarilla continua", "Línea amarilla discontinua", "Zigzag amarillo", "Cuadrícula amarilla"],
      action_predicate: "Inhibición de aparcamiento o detención antes de la cuadrícula si la salida no está despejada",
      conditions_exceptions: "En la cuadrícula amarilla sí se puede pasar si el semáforo está verde y el carril de salida tiene espacio libre suficiente",
      legal_consequences: "Quedar inmovilizado en una cuadrícula amarilla obstaculizando el cruce se sanciona con multa de 200€"
    },
    key_vocabulary: [
      { term: "línea continua amarilla en bordillo", pos: "sustantivo + locución", translation_ru: "сплошная желтая линия у бордюра", note: "Запрещены и остановка, и стоянка" },
      { term: "línea discontinua amarilla", pos: "sustantivo + adjetivos", translation_ru: "прерывистая желтая линия у бордюра", note: "Остановка разрешена, стоянка запрещена" },
      { term: "cuadrícula de líneas amarillas", pos: "sustantivo + locución", translation_ru: "желтая вафельная разметка (сетка)", note: "Не выезжать, если за перекрестком затор!" }
    ]
  }
];

// QUIZ BANK (38 questions, 1:1 mapped to statements, 13 A [0], 13 B [1], 12 C [2])
const quiz = [
  // quiz_t9_s01 -> T09_S01 (Correct: 0)
  {
    id: "quiz_t9_s01",
    statement_id: "T09_S01",
    section_num: 1,
    question_es: "Si en una intersección un semáforo se encuentra en fase roja, pero un agente de la Guardia Civil nos indica con gestos que continuemos la marcha, ¿qué debemos hacer?",
    question_ru: "Если на перекрестке горит красный сигнал светофора, но регулировщик Гражданской гвардии жестом указывает продолжать движение, что обязан сделать водитель?",
    options_es: [
      "Obedecer las órdenes del agente y continuar la marcha, ya que los agentes tienen la máxima prioridad sobre cualquier otra señal.",
      "Detenerse obligatoriamente ante el semáforo en rojo, puesto que la señal luminosa prevalece sobre las órdenes humanas.",
      "Esperar a que el semáforo cambie a fase verde antes de obedecer las señales del agente."
    ],
    options_ru: [
      "Подчиниться распоряжениям регулировщика и продолжить движение, поскольку сигналы агентов имеют высший приоритет над любыми знаками и светофорами.",
      "Обязательно остановиться на красный сигнал светофора, так как световой сигнал имеет преимущество перед жестами человека.",
      "Дождаться переключения светофора на зеленый свет и только затем выполнять указания регулировщика."
    ],
    correct_index: 0,
    explanation_es: "En el orden de prioridad entre señales, las órdenes y señales de los agentes de la autoridad ocupan el primer lugar y prevalecen sobre semáforos, señales verticales y marcas viales.",
    explanation_ru: "В иерархии дорожных сигналов распоряжения регулировщиков полиции занимают высшую ступень и отменяют действие любых светофоров, знаков и разметки.",
    trap_warning: "Распоряжения регулировщика ВСЕГДА главнее светофоров и дорожных знаков!",
    linguistic_focus: "Orden de prioridad: agentes > circunstanciales > semáforos > verticales > marcas viales.",
    vocabulary_hints: [
      { word: "orden de prioridad", ru: "порядок старшинства сигналов" },
      { word: "agente de la autoridad", ru: "регулировщик / представитель власти" }
    ]
  },

  // quiz_t9_s02 -> T09_S02 (Correct: 1)
  {
    id: "quiz_t9_s02",
    statement_id: "T09_S02",
    section_num: 1,
    question_es: "Cuando en un mismo tramo de carretera encontramos dos señales verticales que se contradicen, ¿cuál de ellas prevalece?",
    question_ru: "Когда на одном и том же участке дороги встречаются два вертикальных знака, противоречащих друг другу, какой из них имеет преимущественную силу?",
    options_es: [
      "Prevalece siempre la señal más permisiva, para favorecer la fluidez del tráfico.",
      "Prevalece siempre la señal más restrictiva para los usuarios de la vía.",
      "Quedan ambas señales anuladas automáticamente, debiendo aplicarse las normas generales."
    ],
    options_ru: [
      "Всегда преобладает менее строгое (разрешающее) требование для обеспечения плавности потока.",
      "Всегда преобладает знак, являющийся наиболее строгим (ограничивающим) для участников движения.",
      "Оба знака автоматически аннулируются, и действуют общие правила дорожного движения."
    ],
    correct_index: 1,
    explanation_es: "Entre señales del mismo rango jerárquico que parezcan entrar en contradicción, prevalecerá siempre la que resulte más restrictiva.",
    explanation_ru: "При противоречии между знаками одного уровня (например, два вертикальных знака) закон обязывает водителя следовать наиболее строгому ограничению.",
    trap_warning: "Между знаками ОДНОГО ранга выбирается не самый удобный, а САМЫЙ СТРОГИЙ знак!",
    linguistic_focus: "Mismo tipo de señales en contradicción: prevalece la más restrictiva.",
    vocabulary_hints: [
      { word: "más restrictiva", ru: "наиболее строгое ограничение" },
      { word: "mismo rango jerárquico", ru: "одинаковый уровень иерархии" }
    ]
  },

  // quiz_t9_s03 -> T09_S03 (Correct: 2)
  {
    id: "quiz_t9_s03",
    statement_id: "T09_S03",
    section_num: 1,
    question_es: "Al aproximarnos a una intersección, observamos un semáforo en verde a la derecha y una señal vertical de STOP a nuestra izquierda. Si queremos seguir de frente, ¿a qué señal debemos obedecer?",
    question_ru: "Приближаясь к перекрестку, мы видим зеленый светофор справа и вертикальный знак STOP слева. Если мы планируем продолжить движение прямо, какому знаку мы обязаны подчиниться?",
    options_es: [
      "Al semáforo en verde de la derecha, porque el semáforo tiene más jerarquía que la señal vertical.",
      "A ninguna de las dos, aplicando la norma de prioridad de paso de la derecha.",
      "A la señal de STOP situada a la izquierda, porque para ir de frente o girar a la izquierda rige la señal de la izquierda."
    ],
    options_ru: [
      "Зеленому светофору справа, так как светофор выше по иерархии, чем вертикальный знак.",
      "Ни одному из них, проезжая перекресток по правилу помехи справа.",
      "Знаку STOP, расположенному слева, поскольку для движения прямо или налево действует сигнал слева."
    ],
    correct_index: 2,
    explanation_es: "Cuando las señales a izquierda y derecha son distintas, los conductores que sigan de frente o giren a la izquierda deben obedecer la señal situada a su izquierda.",
    explanation_ru: "Классическая ловушка DGT: при разных знаках по бокам дороги поворачивающие направо смотрят на правый знак, а идущие прямо и налево ОБЯЗАНЫ подчиняться знаку слева!",
    trap_warning: "Правило сторон: идущие ПРЯМО и НАЛЕВО подчиняются знаку СЛЕВА, даже если справа горит зеленый!",
    linguistic_focus: "Señales asimétricas bilaterales: izquierda para frente y giro a la izquierda.",
    vocabulary_hints: [
      { word: "seguir de frente", ru: "следовать прямо" },
      { word: "señal a la izquierda", ru: "знак, установленный слева" }
    ]
  },

  // quiz_t9_s04 -> T09_S04 (Correct: 0)
  {
    id: "quiz_t9_s04",
    statement_id: "T09_S04",
    section_num: 1,
    question_es: "¿Qué significado y validez jurídica tienen las señales verticales con fondo amarillo en un tramo de carretera?",
    question_ru: "Какое нормативное значение и юридическую силу имеют дорожные знаки с желтым фоном на участке дороги?",
    options_es: [
      "Indican obras en la vía, y su significado y obligatoriedad legal son exactamente los mismos que los de sus equivalentes sobre fondo blanco.",
      "Son meramente recomendatorias y no obligan a reducir la velocidad si no hay operarios trabajando.",
      "Tienen menos prioridad legal que las marcas viales blancas pintadas en el suelo."
    ],
    options_ru: [
      "Они обозначают дорожные работы, а их значение и обязательность абсолютно такие же, как и у обычных знаков на белом фоне.",
      "Они носят исключительно рекомендательный характер и не обязывают сбавлять скорость, если рабочих нет на месте.",
      "Они имеют более низкий приоритет, чем белая разметка на дорожном полотне."
    ],
    correct_index: 0,
    explanation_es: "Las señales de obras tienen fondo amarillo para advertir de labores en la calzada, pero su significado y fuerza vinculante son idénticos a los de las señales ordinarias.",
    explanation_ru: "Желтый фон указывает на ремонтные работы, но юридическая сила и штрафы за нарушения точно такие же, как у постоянных знаков.",
    trap_warning: "Желтые знаки дорожных работ ОБЯЗАТЕЛЬНЫ к исполнению точно так же, как белые!",
    linguistic_focus: "Señales de obras sobre fondo amarillo: idéntica fuerza y obligatoriedad.",
    vocabulary_hints: [
      { word: "fondo amarillo", ru: "желтый фон" },
      { word: "exactamente los mismos", ru: "абсолютно такие же" }
    ]
  },

  // quiz_t9_s05 -> T09_S05 (Correct: 1)
  {
    id: "quiz_t9_s05",
    statement_id: "T09_S05",
    section_num: 2,
    question_es: "Un agente de tráfico levanta el brazo verticalmente hacia arriba en medio de una intersección. ¿A quiénes obliga a detenerse esta señal?",
    question_ru: "Регулировщик поднимает руку вертикально вверх посередине перекрестка. Кого обязывает остановиться этот жест?",
    options_es: [
      "Únicamente a los vehículos que se aproximan de frente al agente.",
      "A todos los usuarios de la vía que se acerquen al agente, salvo que no puedan frenar con seguridad.",
      "Exclusivamente a los vehículos que pretendan realizar un giro en la intersección."
    ],
    options_ru: [
      "Исключительно водителей, приближающихся к регулировщику со стороны груди (спереди).",
      "Всех участников дорожного движения, приближающихся к регулировщику с любого направления, кроме тех, кто не может остановиться безопасно.",
      "Только те автомобили, которые планируют совершить поворот на перекрестке."
    ],
    correct_index: 1,
    explanation_es: "El brazo levantado verticalmente por un agente es una orden de detención universal para todos los usuarios que se aproximen desde cualquier dirección.",
    explanation_ru: "Рука регулировщика, поднятая вертикально вверх, останавливает движение на 360 градусов со всех подъездов к перекрестку.",
    trap_warning: "Вертикально поднятая рука регулировщика — это остановка для ВСЕХ направлений (как желтый/красный свет)!",
    linguistic_focus: "Brazo levantado verticalmente: detención para todos los usuarios que se acerquen.",
    vocabulary_hints: [
      { word: "brazo levantado verticalmente", ru: "вертикально поднятая рука" },
      { word: "todos los usuarios de la vía", ru: "все участники дорожного движения" }
    ]
  },

  // quiz_t9_s06 -> T09_S06 (Correct: 2)
  {
    id: "quiz_t9_s06",
    statement_id: "T09_S06",
    section_num: 2,
    question_es: "Un agente extiende ambos brazos horizontalmente y, tras unos segundos, los baja relajando la postura. ¿Sigue obligando a detenerse a los conductores a los que cortaba el paso?",
    question_ru: "Регулировщик вытянул руки в стороны и через несколько секунд опустил их по швам. Продолжает ли действовать запрет движения для водителей с перекрытых направлений?",
    options_es: [
      "No, al bajar los brazos la orden de detención queda automáticamente sin efecto para todos.",
      "Solo si el agente emite toques cortos con el silbato de forma simultánea.",
      "Sí, la orden de detención permanece plenamente en vigor hasta que el agente cambie de posición o haga otra señal."
    ],
    options_ru: [
      "Нет, опускание рук автоматически аннулирует требование остановки для всех.",
      "Только если регулировщик одновременно подает короткие свистки.",
      "Да, распоряжение об остановке остается в силе до тех пор, пока регулировщик не изменит положение тела или не подаст другой сигнал."
    ],
    correct_index: 2,
    explanation_es: "Los brazos extendidos horizontalmente prohíben el paso a quienes se acerquen de frente o por detrás, y la orden sigue vigente aunque baje los brazos.",
    explanation_ru: "Ловушка DGT: опускание рук регулировщиком НЕ открывает движение! Запрет для груди и спины действует, пока он не повернется к вам боком.",
    trap_warning: "Опускание рук регулировщиком НЕ означает разрешение движения!",
    linguistic_focus: "Brazos extendidos: la orden permanece en vigor aunque el agente baje los brazos.",
    vocabulary_hints: [
      { word: "permanece plenamente en vigor", ru: "остается полностью в силе" },
      { word: "bajar los brazos", ru: "опустить руки" }
    ]
  },

  // quiz_t9_s07 -> T09_S07 (Correct: 0)
  {
    id: "quiz_t9_s07",
    statement_id: "T09_S07",
    section_num: 2,
    question_es: "Si durante un control nocturno un agente de policía balancea una luz roja o amarilla, ¿qué prescribe dicha señal?",
    question_ru: "Если в темное время суток сотрудник полиции покачивает красным или желтым фонарем, что предписывает данный сигнал?",
    options_es: [
      "Obliga a detenerse a los usuarios de la vía hacia los cuales el agente dirija o enfoque la luz.",
      "Obliga a todos los vehículos de la vía a detenerse en el arcén izquierdo inmediatamente.",
      "Advierte de la presencia de un radar sin obligar a la inmovilización del vehículo."
    ],
    options_ru: [
      "Обязывает остановиться тех участников движения, в сторону которых регулировщик направляет свет.",
      "Обязывает абсолютно все автомобили на дороге немедленно съехать на левую обочину.",
      "Предупреждает о наличии радара контроля скорости, не требуя остановки автомобиля."
    ],
    correct_index: 0,
    explanation_es: "El balanceo de una luz roja o amarilla por un agente de tráfico obliga a detenerse exclusivamente a los usuarios hacia quienes se dirija la luz.",
    explanation_ru: "Покачивание красным или желтым светом — это адресная команда на остановку тому водителю, на которого направлен луч.",
    trap_warning: "Покачивание фонарем обязывает остановиться только того, на кого направлен свет!",
    linguistic_focus: "Balanceo de luz roja o amarilla: detención para los usuarios a quienes va dirigida.",
    vocabulary_hints: [
      { word: "balanceo de una luz", ru: "покачивание фонарем" },
      { word: "hacia los cuales dirija la luz", ru: "на которых направлен свет" }
    ]
  },

  // quiz_t9_s08 -> T09_S08 (Correct: 1)
  {
    id: "quiz_t9_s08",
    statement_id: "T09_S08",
    section_num: 2,
    question_es: "¿Qué significa que una patrulla de motoristas de la Guardia Civil circule portando una bandera roja?",
    question_ru: "Что означает патрульный мотоцикл Гражданской гвардии, движущийся с красным флажком?",
    options_es: [
      "Que los conductores deben adelantar al vehículo policial con gran precaución por el arcén.",
      "Que la calzada queda temporalmente cerrada al tráfico para todos los usuarios a partir del paso del vehículo policial.",
      "Que existe una manifestación autorizada y se permite la circulación a velocidad moderada."
    ],
    options_ru: [
      "Что водители обязаны обогнать полицейский мотоцикл по обочине с повышенной осторожностью.",
      "Что проезжая часть временно закрыта для движения всех транспортных средств позади патрульного ТС.",
      "Что на дороге проходит согласованная демонстрация и движение разрешено с пониженной скоростью."
    ],
    correct_index: 1,
    explanation_es: "La bandera roja en un vehículo policial indica que la calzada queda temporalmente cerrada al tráfico para todos los usuarios a partir del paso del vehículo.",
    explanation_ru: "Красный флаг на мотоцикле полиции полностью закрывает проезд по трассе позади него. Обгон патруля категорически запрещен.",
    trap_warning: "Красный флаг полиции = дорога полностью закрыта для движения!",
    linguistic_focus: "Bandera roja en vehículo policial: calzada temporalmente cerrada al tráfico.",
    vocabulary_hints: [
      { word: "bandera roja", ru: "красный флажок" },
      { word: "calzada temporalmente cerrada", ru: "проезжая часть временно закрыта" }
    ]
  },

  // quiz_t9_s09 -> T09_S09 (Correct: 2)
  {
    id: "quiz_t9_s09",
    statement_id: "T09_S09",
    section_num: 2,
    question_es: "¿Qué significado tienen los toques de silbato emitidos por un agente de tráfico?",
    question_ru: "Какое значение имеют сигналы свистком, подаваемые сотрудником дорожной полиции?",
    options_es: [
      "Los toques largos ordenan la detención y los toques cortos ordenan reanudar la marcha.",
      "Cualquier toque de silbato indica siempre la proximidad de un radar de tramo.",
      "Los toques cortos y frecuentes ordenan la detención, y un toque largo ordena la reanudación de la marcha."
    ],
    options_ru: [
      "Длинные свистки приказывают остановиться, а короткие — возобновить движение.",
      "Любой свисток регулировщика всегда указывает на скорый контроль скорости радаром.",
      "Короткие и частые свистки предписывают остановиться, а один длинный свисток — возобновить движение."
    ],
    correct_index: 2,
    explanation_es: "Toques cortos y frecuentes = orden de detención (frenar). Un toque largo = reanudación de la marcha (acelerar/pasar).",
    explanation_ru: "Классическая мнемоника DGT: Cortos = Detención (стой); Largo = Reanudación (едь). Не путайте их между собой!",
    trap_warning: "Короткие и частые = СТОЙ! Один длинный = ПОЕХАЛИ!",
    linguistic_focus: "Silbato del agente: cortos y frecuentes (alto) vs largo (reanudación).",
    vocabulary_hints: [
      { word: "toques cortos y frecuentes", ru: "короткие частые свистки" },
      { word: "toque largo", ru: "один длинный свисток" }
    ]
  },

  // quiz_t9_s10 -> T09_S10 (Correct: 0)
  {
    id: "quiz_t9_s10",
    statement_id: "T09_S10",
    section_num: 3,
    question_es: "En una calzada con obras encontramos una fila de conos delimitando un carril. ¿Está permitido atravesar la línea imaginaria que los une?",
    question_ru: "На дороге в зоне дорожных работ конусы ограждают полосу движения. Разрешено ли пересекать воображаемую линию, соединяющую эти конусы?",
    options_es: [
      "No, está terminantemente prohibido rebasar o cruzar la línea imaginaria que une los conos.",
      "Sí, siempre que se utilice el indicador de dirección y no vengan otros vehículos.",
      "Sí, pero únicamente para realizar una parada rápida de menos de dos minutos."
    ],
    options_ru: [
      "Нет, категорически запрещено пересекать или наезжать на воображаемую линию, соединяющую конусы.",
      "Да, при условии включения указателя поворота и отсутствия других автомобилей.",
      "Да, но только для быстрой посадки-высадки пассажиров продолжительностью менее двух минут."
    ],
    correct_index: 0,
    explanation_es: "Los conos y balizas prohíben el paso a través de la línea imaginaria que los une, actuando con el mismo rigor que una línea continua infranqueable.",
    explanation_ru: "Воображаемая линия между конусами имеет статус сплошной линии — ее пересечение строго запрещено.",
    trap_warning: "Пересекать воображаемую линию между конусами категорически запрещено!",
    linguistic_focus: "Conos de balizamiento: prohibición terminante de cruzar la línea imaginaria.",
    vocabulary_hints: [
      { word: "línea imaginaria", ru: "воображаемая линия между конусами" },
      { word: "terminantemente prohibido", ru: "категорически запрещено" }
    ]
  },

  // quiz_t9_s11 -> T09_S11 (Correct: 1)
  {
    id: "quiz_t9_s11",
    statement_id: "T09_S11",
    section_num: 3,
    question_es: "¿De qué color son los reflectantes de los hitos de arista en el borde izquierdo de una calzada de sentido único?",
    question_ru: "Какого цвета светоотражающие элементы на направляющих столбиках (hitos de arista) у левого края дороги с односторонним движением?",
    options_es: [
      "Blancos en ambos lados de la calzada.",
      "Amarillos en el lado izquierdo y blancos en el lado derecho.",
      "Rojos en el lado izquierdo y azules en el lado derecho."
    ],
    options_ru: [
      "Белого цвета с обеих сторон проезжей части.",
      "Желтого цвета с левой стороны и белого цвета с правой стороны.",
      "Красного цвета с левой стороны и синего цвета с правой стороны."
    ],
    correct_index: 1,
    explanation_es: "En calzadas de sentido único o autopistas, los hitos de arista tienen reflectante amarillo a la izquierda y blanco a la derecha para delimitar la calzada.",
    explanation_ru: "На дорогах с односторонним движением правый край обозначается белым катафотом, а левый разделительный край — желтым.",
    trap_warning: "На односторонней дороге слева катафот ЖЕЛТЫЙ, справа — БЕЛЫЙ!",
    linguistic_focus: "Hitos de arista: reflectante amarillo a la izquierda en calzadas de sentido único.",
    vocabulary_hints: [
      { word: "hitos de arista", ru: "направляющие столбики" },
      { word: "calzada de sentido único", ru: "дорога с односторонним движением" }
    ]
  },

  // quiz_t9_s12 -> T09_S12 (Correct: 2)
  {
    id: "quiz_t9_s12",
    statement_id: "T09_S12",
    section_num: 3,
    question_es: "¿Qué prevalencia tienen las indicaciones mostradas en los paneles de mensaje variable (PMV)?",
    question_ru: "Какой приоритет имеют предписания, отображаемые на табло переменной информации (PMV)?",
    options_es: [
      "Son meramente informativas y nunca modifican las señales fijas de la carretera.",
      "Tienen menor jerarquía que las marcas viales pintadas en el asfalto.",
      "Son de obligado cumplimiento y prevalecen sobre la señalización vertical fija."
    ],
    options_ru: [
      "Они носят чисто информационный характер и никогда не отменяют постоянные дорожные знаки.",
      "Они стоят ниже по иерархии, чем горизонтальная разметка на асфальте.",
      "Они строго обязательны к исполнению и преобладают над постоянными вертикальными дорожными знаками."
    ],
    correct_index: 2,
    explanation_es: "Los paneles de mensaje variable adaptan el tráfico a circunstancias cambiantes; sus mandatos son obligatorios y prevalecen sobre las señales verticales fijas.",
    explanation_ru: "Табло PMV относятся к категории обстоятельственных знаков и отменяют действие постоянных вертикальных щитов.",
    trap_warning: "Ограничение скорости на табло PMV главнее постоянного круглого знака на столбе!",
    linguistic_focus: "Paneles de mensaje variable (PMV): obligatorios y prevalecen sobre señalización fija.",
    vocabulary_hints: [
      { word: "paneles de mensaje variable", ru: "табло переменной информации" },
      { word: "prevalecen sobre la señalización fija", ru: "преобладают над постоянными знаками" }
    ]
  },

  // quiz_t9_s13 -> T09_S13 (Correct: 0)
  {
    id: "quiz_t9_s13",
    statement_id: "T09_S13",
    section_num: 4,
    question_es: "En un semáforo para peatones, la luz verde comienza a parpadear de forma intermitente. ¿Qué indica?",
    question_ru: "На пешеходном светофоре зеленый сигнал начинает мигать. Что это означает?",
    options_es: [
      "Que el tiempo para cruzar está finalizando; los que ya cruzan deben apresurarse y los que no hayan bajado a la calzada deben abstenerse de iniciar el cruce.",
      "Que los peatones tienen preferencia absoluta para iniciar el cruce con paso ligero.",
      "Que el semáforo se ha averiado y los peatones deben correr hacia la otra acera."
    ],
    options_ru: [
      "Время перехода заканчивается: те, кто уже идет, должны ускорить шаг, а тем, кто на тротуаре, запрещено начинать переход.",
      "Что у пешеходов есть полный приоритет, чтобы начать переход быстрым шагом.",
      "Что светофор сломался и пешеходы обязаны перебегать дорогу бегом."
    ],
    correct_index: 0,
    explanation_es: "La luz verde intermitente de peatones avisa de la inminente fase roja: quienes ya están cruzando deben llegar a la acera y los demás no deben entrar en la calzada.",
    explanation_ru: "Мигающий зеленый пешеходный сигнал запрещает сходить с тротуара тем, кто еще не начал движение.",
    trap_warning: "На мигающий зеленый пешеходный сигнал ВСТУПАТЬ на проезжую часть ЗАПРЕЩЕНО!",
    linguistic_focus: "Verde intermitente de peatones: abstenerse de iniciar el cruce.",
    vocabulary_hints: [
      { word: "abstenerse de iniciar el cruce", ru: "воздержаться от начала перехода" },
      { word: "verde intermitente", ru: "зеленый мигающий сигнал" }
    ]
  },

  // quiz_t9_s14 -> T09_S14 (Correct: 1)
  {
    id: "quiz_t9_s14",
    statement_id: "T09_S14",
    section_num: 4,
    question_es: "Ante una luz roja no intermitente de un semáforo circular para vehículos, ¿dónde debe detenerse exactamente el vehículo?",
    question_ru: "Перед круглым красным немигающим сигналом светофора где именно обязан остановиться автомобиль?",
    options_es: [
      "Dentro de la intersección siempre que no obstaculice el paso de otros vehículos.",
      "Inmediatamente antes de la línea de detención transversal más próxima o, si no existe, antes del semáforo.",
      "A una distancia de al menos 10 metros del semáforo en cualquier circunstancia."
    ],
    options_ru: [
      "Внутри перекрестка при условии, что он не создает помех поперечному потоку.",
      "Непосредственно перед ближайшей поперечной стоп-линией, а при ее отсутствии — перед светофором.",
      "На расстоянии не менее 10 метров от светофора при любых обстоятельствах."
    ],
    correct_index: 1,
    explanation_es: "La detención obligatoria ante luz roja debe efectuarse antes de la línea transversal de detención o, en su defecto, inmediatamente antes del semáforo sin rebasarlo.",
    explanation_ru: "При красном сигнале водитель должен встать до стоп-линии. Если разметки нет — до самого светофора, не переезжая его створ.",
    trap_warning: "Не переезжайте стоп-линию! Если линии нет — останавливайтесь строго перед светофором.",
    linguistic_focus: "Semáforo en rojo: detención antes de la línea o antes del semáforo.",
    vocabulary_hints: [
      { word: "línea de detención transversal", ru: "поперечная стоп-линия" },
      { word: "inmediatamente antes", ru: "непосредственно перед" }
    ]
  },

  // quiz_t9_s15 -> T09_S15 (Correct: 2)
  {
    id: "quiz_t9_s15",
    statement_id: "T09_S15",
    section_num: 4,
    question_es: "¿Qué diferencia normativa existe entre una luz amarilla no intermitente (fija) y una luz amarilla intermitente en un semáforo circular?",
    question_ru: "В чем нормативное отличие между постоянным (немигающим) желтым сигналом и мигающим желтым сигналом светофора?",
    options_es: [
      "Ambas señales obligan a detenerse siempre de forma incondicional.",
      "La luz amarilla fija permite el paso sin restricciones y la intermitente obliga a frenar a fondo.",
      "La fija obliga a detenerse como un semáforo rojo (salvo peligro de alcance), mientras que la intermitente exige extremar la precaución y ceder el paso a señales o a la derecha."
    ],
    options_ru: [
      "Оба сигнала требуют обязательной безусловной остановки автомобиля.",
      "Постоянный желтый свет разрешает проезд без ограничений, а мигающий требует резкого торможения.",
      "Постоянный желтый обязывает остановиться как на красный (если безопасно), а мигающий требует осторожности и уступания дороги по знакам или помехе справа."
    ],
    correct_index: 2,
    explanation_es: "Amarilla fija = detención obligatoria en las mismas condiciones que roja (salvo falta de seguridad). Amarilla intermitente = precaución y respeto de la prioridad (no exime de STOP/Ceda ni regla de la derecha).",
    explanation_ru: "Постоянный желтый приравнивается к красному (стой, если можешь безопасно). Мигающий желтый — осторожно, уступи по знакам или помехе справа.",
    trap_warning: "Постоянный желтый свет — это требование СТОЯТЬ, а не 'газ в пол'!",
    linguistic_focus: "Amarilla fija (detención obligatoria) vs amarilla intermitente (precaución y ceder el paso).",
    vocabulary_hints: [
      { word: "amarilla no intermitente", ru: "постоянный желтый свет" },
      { word: "amarilla intermitente", ru: "мигающий желтый свет" }
    ]
  },

  // quiz_t9_s16 -> T09_S16 (Correct: 0)
  {
    id: "quiz_t9_s16",
    statement_id: "T09_S16",
    section_num: 4,
    question_es: "Nos encontramos en un carril señalizado para girar a la derecha o seguir de frente. El semáforo principal está en rojo, pero una flecha verde adicional a la derecha se ilumina sobre fondo negro y detrás se detiene un vehículo que quiere girar. ¿Qué debemos hacer?",
    question_ru: "Мы находимся на полосе со стрелками «прямо или направо». Основной светофор красный, но загорелась зеленая стрелка направо на черном фоне, и сзади подъехала машина с правым поворотником. Что мы обязаны сделать?",
    options_es: [
      "Avanzar obligatoriamente girando a la derecha en la dirección de la flecha verde para no obstaculizar la circulación.",
      "Permanecer detenidos esperando a que el semáforo principal cambie a verde para seguir de frente.",
      "Dar marcha atrás para situarnos en el carril contiguo."
    ],
    options_ru: [
      "Обязательно продолжить движение и повернуть направо по стрелке, чтобы не создавать препятствий автомобилю сзади.",
      "Оставаться на месте в ожидании включения зеленого света основного светофора для движения прямо.",
      "Включить задний ход и перестроиться на соседнюю полосу."
    ],
    correct_index: 0,
    explanation_es: "Si en un carril compartido se ilumina la flecha verde de giro y un vehículo detrás pretende girar, el primer conductor está obligado a avanzar girando para no entorpecer.",
    explanation_ru: "Если сзади подъехала машина, желающая повернуть по включившейся стрелке, вы обязаны повернуть по стрелке, даже если хотели ехать прямо!",
    trap_warning: "Если сзади ждут поворота по зеленой стрелке — вы ОБЯЗАНЫ повернуть и освободить полосу!",
    linguistic_focus: "Flecha verde adicional: obligación de avanzar si obstaculiza a vehículos traseros.",
    vocabulary_hints: [
      { word: "flecha verde sobre fondo negro", ru: "зеленая стрелка на черном фоне" },
      { word: "para no obstaculizar", ru: "чтобы не создавать затор / препятствие" }
    ]
  },

  // quiz_t9_s17 -> T09_S17 (Correct: 1)
  {
    id: "quiz_t9_s17",
    statement_id: "T09_S17",
    section_num: 4,
    question_es: "Al circular por una vía de varios carriles, sobre nuestro carril hay un semáforo cuadrado que muestra una flecha verde orientada hacia abajo. ¿Nos concede prioridad de paso en la siguiente intersección?",
    question_ru: "При движении по многополосной дороге над нашей полосой горит квадратный светофор с зеленой стрелкой вниз. Дает ли он нам преимущество проезда на следующем перекрестке?",
    options_es: [
      "Sí, la flecha verde en semáforo de carril otorga prioridad absoluta sobre cualquier otra señal de la calzada.",
      "No, la flecha verde solo indica que el carril está abierto, pero no exime de cumplir las señales de prioridad, velocidad o detención que rijan en la vía.",
      "Sí, pero únicamente si no se aproximan tranvías o vehículos de policía."
    ],
    options_es_ru: [
      "Да, зеленая стрелка реверсивного светофора дает приоритет перед любыми другими знаками дороги.",
      "Нет, зеленая стрелка указывает лишь на то, что полоса открыта, но не освобождает от соблюдения знаков скорости, приоритета или светофоров.",
      "Да, но только если к перекрестку не приближаются трамваи или полиция."
    ],
    options_ru: [
      "Да, зеленая стрелка полосного светофора дает абсолютный приоритет над любыми дорожными знаками.",
      "Нет, зеленая стрелка лишь разрешает движение по полосе, но не освобождает от знаков ограничения скорости, приоритета или светофоров.",
      "Да, но только если поблизости нет трамваев или автомобилей экстренных служб."
    ],
    correct_index: 1,
    explanation_es: "Los semáforos cuadrados de carril solo autorizan a utilizar el carril; NO conceden prioridad en las intersecciones ni anulan señales verticales o de velocidad.",
    explanation_ru: "Зеленая стрелка реверсивного светофора над полосой означает лишь «полоса открыта». Она НЕ дает приоритета на перекрестках!",
    trap_warning: "Стрелка полосного светофора НЕ отменяет знаки STOP, Ceda или ограничения скорости!",
    linguistic_focus: "Semáforo cuadrado de carril: flecha verde no exime de cumplir señales de prioridad.",
    vocabulary_hints: [
      { word: "no exime de cumplir señales", ru: "не освобождает от соблюдения знаков" },
      { word: "semáforo cuadrado de carril", ru: "реверсивный / полосный светофор" }
    ]
  },

  // quiz_t9_s18 -> T09_S18 (Correct: 2)
  {
    id: "quiz_t9_s18",
    statement_id: "T09_S18",
    section_num: 4,
    question_es: "En una calzada urbana con carril bus y tranvía, un semáforo muestra una franja blanca iluminada en posición horizontal sobre fondo negro. ¿Qué indica esta señal?",
    question_ru: "На городской улице с полосой для автобусов и трамваев на светофоре горит белая горизонтальная полоса на черном фоне. Что означает этот сигнал?",
    options_es: [
      "Permite el paso exclusivamente a los turismos convencionales.",
      "Ordena reducir la velocidad a todos los usuarios por peligro de tranvía.",
      "Prohíbe el paso a los autobuses de líneas regulares y a los tranvías a los que afecta."
    ],
    options_ru: [
      "Разрешает движение исключительно обычным легковым автомобилям.",
      "Предписывает всем водителям снизить скорость из-за опасности трамвая.",
      "Запрещает проезд маршрутным автобусам и трамваям, для которых предназначен данный светофор."
    ],
    correct_index: 2,
    explanation_es: "La franja blanca horizontal en semáforos para autobuses y tranvías equivale a la luz roja: prohíbe el paso exclusivamente a dichos vehículos de transporte colectivo.",
    explanation_ru: "Белая горизонтальная полоса — это эквивалент красного света для маршрутных автобусов и трамваев.",
    trap_warning: "Горизонтальная белая полоса = СТОП для маршрутных автобусов и трамваев!",
    linguistic_focus: "Franja blanca horizontal: prohíbe el paso a tranvías y autobuses de líneas regulares.",
    vocabulary_hints: [
      { word: "franja blanca horizontal", ru: "белая горизонтальная полоса" },
      { word: "autobuses de líneas regulares", ru: "рейсовые маршрутные автобусы" }
    ]
  },

  // quiz_t9_s19 -> T09_S19 (Correct: 0)
  {
    id: "quiz_t9_s19",
    statement_id: "T09_S19",
    section_num: 5,
    question_es: "Como norma general en vías interurbanas, ¿a qué distancia del peligro anunciado se colocan las señales triangulares de peligro?",
    question_ru: "По общему правилу на загородных дорогах, на каком расстоянии до опасного участка устанавливаются треугольные предупреждающие знаки?",
    options_es: [
      "Entre 150 y 250 metros antes del lugar donde se encuentra el peligro.",
      "A exactamente 50 metros del obstáculo.",
      "A no más de 20 metros para que no se olvide la indicación."
    ],
    options_ru: [
      "На расстоянии от 150 до 250 метров до начала опасного участка.",
      "Ровно за 50 метров до опасного места.",
      "Не более чем за 20 метров, чтобы водитель не забыл о предупреждении."
    ],
    correct_index: 0,
    explanation_es: "Salvo que un panel complementario indique otra distancia, las señales de peligro en carretera se colocan entre 150 y 250 metros antes del tramo peligroso.",
    explanation_ru: "Стандартная дистанция заблаговременной установки знаков опасности вне населенного пункта — от 150 до 250 метров.",
    trap_warning: "Дистанция установки предупреждающих знаков на трассе — от 150 до 250 метров!",
    linguistic_focus: "Señales de advertencia de peligro: colocación reglamentaria entre 150 y 250 metros.",
    vocabulary_hints: [
      { word: "entre 150 y 250 metros", ru: "от 150 до 250 метров" },
      { word: "vías interurbanas", ru: "загородные трассы" }
    ]
  },

  // quiz_t9_s20 -> T09_S20 (Correct: 1)
  {
    id: "quiz_t9_s20",
    statement_id: "T09_S20",
    section_num: 5,
    question_es: "Al aproximarnos a una intersección observamos la señal triangular P-2 (aspa o cruz negra en el centro). ¿Qué norma de prioridad rige?",
    question_ru: "Приближаясь к перекрестку, мы видим треугольный знак P-2 (черный косой крест в центре). Какое правило приоритета здесь действует?",
    options_es: [
      "Tenemos prioridad absoluta sobre todos los vehículos que se incorporen.",
      "Rige la norma general de tráfico: debemos ceder el paso a los vehículos que se aproximen por nuestra derecha.",
      "Debemos ceder el paso a todos los vehículos, vengan por la derecha o por la izquierda."
    ],
    options_ru: [
      "Мы имеем безоговорочный приоритет перед всеми приближающимися автомобилями.",
      "Действует общее правило движения: мы обязаны уступить дорогу автомобилям, приближающимся справа.",
      "Мы обязаны уступить дорогу абсолютно всем машинам, как справа, так и слева."
    ],
    correct_index: 1,
    explanation_es: "La señal P-2 advierte de una intersección con prioridad de la derecha: no da preferencia, sino que recuerda la obligación de ceder el paso a la derecha.",
    explanation_ru: "Знак P-2 (крест) обозначает равнозначный перекресток, где действует классическое правило помехи справа.",
    trap_warning: "Знак P-2 НЕ дает приоритета! Он обязывает уступить дорогу тем, кто справа!",
    linguistic_focus: "Señal P-2: peligro por intersección con prioridad de la derecha.",
    vocabulary_hints: [
      { word: "prioridad de la derecha", ru: "приоритет помехи справа" },
      { word: "señal P-2", ru: "знак равнозначного перекрестка" }
    ]
  },

  // quiz_t9_s21 -> T09_S21 (Correct: 2)
  {
    id: "quiz_t9_s21",
    statement_id: "T09_S21",
    section_num: 5,
    question_es: "¿Cuál de las tres balizas de aproximación a un paso a nivel o puente móvil es la que se encuentra más cerca del peligro?",
    question_ru: "Какая из трех вешек приближения к железнодорожному переезду или разводному мосту установлена ближе всего к опасности?",
    options_es: [
      "La baliza con tres franjas rojas oblicuas (proximidad).",
      "La baliza con dos franjas rojas oblicuas (aproximación).",
      "La baliza con una sola franja roja oblicua (cercanía)."
    ],
    options_ru: [
      "Вешка с тремя наклонными красными полосами (proximidad).",
      "Вешка с двумя наклонными красными полосами (aproximación).",
      "Вешка с одной наклонной красной полосой (cercanía)."
    ],
    correct_index: 2,
    explanation_es: "La baliza con 1 franja (cercanía, P-11) es la más próxima a las vías; la de 2 franjas es intermedia y la de 3 franjas es la primera y más lejana.",
    explanation_ru: "Три полоски = далеко (проксимидад); две = ближе (апроксимасьон); одна полоска = вплотную к рельсам (серкания).",
    trap_warning: "1 полоска = самая близкая к переезду! 3 полоски = самая дальняя!",
    linguistic_focus: "Balizas de paso a nivel: 3 franjas (proximidad), 2 (aproximación), 1 (cercanía inmediata).",
    vocabulary_hints: [
      { word: "una sola franja roja", ru: "одна красная полоса" },
      { word: "cercanía", ru: "непосредственная близость к путям" }
    ]
  },

  // quiz_t9_s22 -> T09_S22 (Correct: 0)
  {
    id: "quiz_t9_s22",
    statement_id: "T09_S22",
    section_num: 6,
    question_es: "Llegamos a una intersección con señal de STOP (R-2). No se aproxima ningún vehículo ni usuario por la vía transversal. ¿Es obligatorio detenerse por completo?",
    question_ru: "Мы подъезжаем к перекрестку со знаком STOP (R-2). По поперечной дороге не приближается ни один автомобиль или пешеход. Обязательна ли полная остановка?",
    options_es: [
      "Sí, la señal de STOP impone siempre la detención completa del vehículo, se aproximen o no otros usuarios.",
      "No, si hay total visibilidad basta con moderar la velocidad y pasar lentamente como en un Ceda el paso.",
      "Solo si la intersección se encuentra dentro de poblado."
    ],
    options_ru: [
      "Да, знак STOP требует обязательной полной остановки автомобиля всегда, независимо от наличия других участников движения.",
      "Нет, если видимость идеальна, достаточно снизить скорость и проехать накатом, как под знак «Уступи дорогу».",
      "Только если перекресток расположен внутри населенного пункта."
    ],
    correct_index: 0,
    explanation_es: "Bajo la señal de STOP la detención es incondicional y absoluta: las ruedas deben detenerse por completo siempre, incluso con la carretera 100% despejada.",
    explanation_ru: "Под знак STOP остановка обязательна ВСЕГДА, даже на абсолютно пустой ночной дороге.",
    trap_warning: "STOP — это 100% остановка колес (0 км/ч), даже если вокруг ни души!",
    linguistic_focus: "Señal R-2 (STOP): detención obligatoria absoluta, se aproximen o no vehículos.",
    vocabulary_hints: [
      { word: "detención completa", ru: "полная остановка" },
      { word: "se aproximen o no", ru: "приближаются или нет другие участники" }
    ]
  },

  // quiz_t9_s23 -> T09_S23 (Correct: 1)
  {
    id: "quiz_t9_s23",
    statement_id: "T09_S23",
    section_num: 6,
    question_es: "En un paso estrecho encontramos la señal redonda R-5 (círculo con orla roja y nuestra flecha en color rojo). ¿Qué conducta prescribe?",
    question_ru: "Перед узким участком дороги установлен круглый знак R-5 с красной каймой (наша стрелка красного цвета). Какое поведение он предписывает?",
    options_es: [
      "Otorga prioridad de paso sobre los vehículos que se aproximen en sentido contrario.",
      "Prohíbe entrar en el estrechamiento si con ello obligamos a los vehículos del sentido contrario a detenerse.",
      "Prohíbe el paso a toda clase de vehículos de más de 3.500 kg de MMA."
    ],
    options_ru: [
      "Предоставляет приоритет проезда перед встречными транспортными средствами.",
      "Запрещает въезд на узкий участок, если это вынудит встречные автомобили остановиться.",
      "Запрещает въезд любым грузовым автомобилям массой свыше 3,5 тонн."
    ],
    correct_index: 1,
    explanation_es: "La señal R-5 prohíbe el acceso al paso estrecho si se obliga al contrario a detenerse; la prioridad corresponde a los vehículos del sentido opuesto.",
    explanation_ru: "Знак R-5 (круглый с красной попутной стрелкой) обязывает уступить дорогу встречному движению в узком месте.",
    trap_warning: "Круглый знак с красной стрелкой (R-5) = уступи встречному! Квадратный синий (R-6) = у тебя приоритет!",
    linguistic_focus: "Señal R-5: prohibición de entrada en estrechamiento si se obliga al contrario a detenerse.",
    vocabulary_hints: [
      { word: "paso estrecho", ru: "узкий проезд" },
      { word: "sentido contrario", ru: "встречное направление" }
    ]
  },

  // quiz_t9_s24 -> T09_S24 (Correct: 2)
  {
    id: "quiz_t9_s24",
    statement_id: "T09_S24",
    section_num: 7,
    question_es: "¿Cuál es la diferencia fundamental entre la señal R-100 (círculo blanco con borde rojo) y la señal R-101 (círculo rojo con franja horizontal blanca)?",
    question_ru: "В чем принципиальная разница между знаком R-100 (белый круг с красной каймой) и знаком R-101 (красный круг с белой полосой — «кирпич»)?",
    options_es: [
      "La señal R-101 solo prohíbe el paso a camiones y la R-100 a turismos.",
      "Son señales idénticas que pueden intercambiarse sin ninguna diferencia reglamentaria.",
      "La R-100 prohíbe la circulación en ambos sentidos de la vía, mientras que la R-101 prohíbe la entrada desde ese punto, pero la calle puede ser de sentido único hacia la salida."
    ],
    options_ru: [
      "Знак R-101 запрещает въезд только грузовикам, а знак R-100 — легковым машинам.",
      "Это одинаковые знаки, не имеющие никаких нормативных различий.",
      "Знак R-100 запрещает движение в обоих направлениях дороги, а R-101 запрещает въезд с данной стороны, но разрешает встречное движение на выезд."
    ],
    correct_index: 2,
    explanation_es: "R-100 prohíbe la circulación de vehículos en ambos sentidos (calle peatonal/cerrada). R-101 prohíbe el acceso en ese sentido (calle de sentido contrario).",
    explanation_ru: "R-100 = движение закрыто в обе стороны. R-101 («кирпич») = запрещен только въезд, со встречной стороны машины едут.",
    trap_warning: "R-100 = движение запрещено в оба конца! R-101 = въезд запрещен (односторонняя улица навстречу)!",
    linguistic_focus: "R-100 (circulación prohibida en ambos sentidos) vs R-101 (entrada prohibida).",
    vocabulary_hints: [
      { word: "circulación en ambos sentidos", ru: "движение в обоих направлениях" },
      { word: "entrada prohibida", ru: "въезд запрещен" }
    ]
  },

  // quiz_t9_s25 -> T09_S25 (Correct: 0)
  {
    id: "quiz_t9_s25",
    statement_id: "T09_S25",
    section_num: 7,
    question_es: "La señal circular con borde rojo y pictograma de turismo negro en el centro (R-102) prohíbe la entrada a:",
    question_ru: "Круглый знак с красной каймой и черным силуэтом легкового автомобиля в центре (R-102) запрещает въезд:",
    options_es: [
      "A todos los vehículos de motor en general (turismos, camiones, autobuses y motocicletas).",
      "Únicamente a los turismos, permitiendo la entrada libre a furgones y camiones.",
      "Exclusivamente a los taxis y vehículos de alquiler con conductor."
    ],
    options_ru: [
      "Всем механическим транспортным средствам в целом (легковым, грузовикам, автобусам и мотоциклам).",
      "Исключительно легковым автомобилям, разрешая въезд фургонам и грузовикам.",
      "Только автомобилям такси и арендованным машинам с водителем."
    ],
    correct_index: 0,
    explanation_es: "La señal R-102 prohíbe la entrada a todos los vehículos de motor. No solo a turismos, sino a cualquier vehículo provisto de motor para su propulsión.",
    explanation_ru: "Знак R-102 с легковушкой запрещает въезд ВСЕМ механическим ТС (автобусам, грузовикам, мотоциклам и легковым)!",
    trap_warning: "Силуэт легкового автомобиля на знаке R-102 запрещает въезд ВСЕМ механическим ТС!",
    linguistic_focus: "Señal R-102: prohíbe la entrada a todos los vehículos de motor.",
    vocabulary_hints: [
      { word: "vehículos de motor", ru: "механические транспортные средства" },
      { word: "entrada prohibida", ru: "въезд запрещен" }
    ]
  },

  // quiz_t9_s26 -> T09_S26 (Correct: 1)
  {
    id: "quiz_t9_s26",
    statement_id: "T09_S26",
    section_num: 7,
    question_es: "Una señal redonda R-201 muestra la inscripción '5,5 t'. ¿A qué vehículos prohíbe el paso?",
    question_ru: "Круглый знак R-201 содержит надпись «5,5 t». Каким транспортным средствам он запрещает проезд?",
    options_es: [
      "A todos los camiones cuya MMA en la ficha técnica sea superior a 5,5 toneladas, aunque vayan vacíos.",
      "A cualquier vehículo cuya masa en carga real en ese momento supere las 5,5 toneladas.",
      "Únicamente a los vehículos articulados con remolque de más de dos ejes."
    ],
    options_ru: [
      "Всем грузовикам, чья разрешенная масса (MMA) в документах выше 5,5 тонн, даже если они едут пустыми.",
      "Любому транспортному средству, чья фактическая масса с грузом в данный момент превышает 5,5 тонн.",
      "Только автопоездам с прицепом, имеющим более двух осей."
    ],
    correct_index: 1,
    explanation_es: "La señal R-201 limita por peso real (masa en carga). Prohíbe circular si en ese preciso instante el vehículo pesa más de 5,5 t, independientemente de su MMA.",
    explanation_ru: "Знак R-201 с тоннами без силуэта грузовика действует по ФАКТИЧЕСКОМУ весу на весах, а не по документам MMA.",
    trap_warning: "R-201 = фактический вес в данный момент (masa en carga), а не паспортная MMA!",
    linguistic_focus: "Señal R-201: prohibición por masa en carga real superior a la indicada.",
    vocabulary_hints: [
      { word: "masa en carga", ru: "фактическая масса с грузом" },
      { word: "en ese momento", ru: "в данный конкретный момент" }
    ]
  },

  // quiz_t9_s27 -> T09_S27 (Correct: 2)
  {
    id: "quiz_t9_s27",
    statement_id: "T09_S27",
    section_num: 8,
    question_es: "En una carretera encontramos una señal de advertencia de curva peligrosa (P-13) y, en el mismo poste justo debajo, una señal de limitación de velocidad a 50 km/h (R-301). ¿Cuándo finaliza el límite de 50 km/h?",
    question_ru: "На трассе установлен предупреждающий знак опасного поворота (P-13), а прямо под ним на том же столбе — знак ограничения скорости 50 км/ч (R-301). Когда перестает действовать лимит 50 км/ч?",
    options_es: [
      "Únicamente al encontrar una señal expresa de fin de limitación de velocidad (R-501).",
      "A una distancia exacta de 500 metros desde la señal.",
      "Exactamente en el lugar donde finalice el peligro de la curva señalizada."
    ],
    options_ru: [
      "Только при встрече знака отмены ограничения скорости (R-501).",
      "На расстоянии ровно 500 метров от места установки знака.",
      "Ровно в том месте, где заканчивается опасность поворота."
    ],
    correct_index: 2,
    explanation_es: "Cuando una señal de velocidad máxima está situada bajo una señal de peligro en el mismo soporte, la limitación de velocidad finaliza al terminar el tramo peligroso.",
    explanation_ru: "Классическая ловушка DGT: знак скорости ПОД знаком опасности действует ТОЛЬКО на время этой опасности и снимается сам по окончании поворота/участка!",
    trap_warning: "Знак скорости под знаком опасности отменяется окончанием опасного участка!",
    linguistic_focus: "Señal de velocidad bajo señal de peligro: finaliza cuando cesa el peligro.",
    vocabulary_hints: [
      { word: "bajo una señal de peligro", ru: "под знаком опасности" },
      { word: "donde finalice el peligro", ru: "где заканчивается опасный участок" }
    ]
  },

  // quiz_t9_s28 -> T09_S28 (Correct: 0)
  {
    id: "quiz_t9_s28",
    statement_id: "T09_S28",
    section_num: 8,
    question_es: "Nos encontramos ante una señal de prohibición de cambio de sentido (R-304, media vuelta tachada en rojo). ¿Nos prohíbe esta señal girar a la izquierda?",
    question_ru: "Перед нами знак запрета разворота (R-304 — стрелка разворота, перечеркнутая красной полосой). Запрещает ли этот знак поворот налево?",
    options_es: [
      "No, la señal R-304 prohíbe el cambio de sentido pero no prohíbe realizar un giro a la izquierda.",
      "Sí, porque cualquier prohibición de cambio de sentido veta automáticamente los giros a la izquierda.",
      "Solo si no hay marcas viales que lo autoricen expresamente."
    ],
    options_ru: [
      "Нет, знак R-304 запрещает только разворот, но НЕ запрещает поворот налево.",
      "Да, поскольку любой запрет разворота автоматически запрещает и поворот налево.",
      "Только при отсутствии разметки, прямо разрешающей поворот."
    ],
    correct_index: 0,
    explanation_es: "La señal R-304 prohíbe el cambio de sentido pero NO prohíbe girar a la izquierda. (Al revés sí: la R-303 de giro a la izquierda sí prohíbe cambiar el sentido).",
    explanation_ru: "Золотое правило DGT: Разворот запрещен (R-304) -> поворот налево РАЗРЕШЕН! Но если запрещен поворот налево (R-303) -> разворот тоже ЗАПРЕЩЕН.",
    trap_warning: "Знак «Разворот запрещен» (R-304) НЕ запрещает поворот налево!",
    linguistic_focus: "R-304: prohíbe el cambio de sentido pero NO prohíbe el giro a la izquierda.",
    vocabulary_hints: [
      { word: "cambio de sentido", ru: "разворот (движение в обратную сторону)" },
      { word: "giro a la izquierda", ru: "поворот налево" }
    ]
  },

  // quiz_t9_s29 -> T09_S29 (Correct: 1)
  {
    id: "quiz_t9_s29",
    statement_id: "T09_S29",
    section_num: 8,
    question_es: "En un tramo señalizado con la señal R-305 (adelantamiento prohibido), ¿está permitido adelantar a una motocicleta de dos ruedas?",
    question_ru: "На участке со знаком R-305 (обгон запрещен) разрешено ли обогнать двухколесный мотоцикл?",
    options_es: [
      "No, la señal prohíbe adelantar a cualquier vehículo dotado de motor sin excepción.",
      "Sí, siempre que no se invada la zona reservada al sentido contrario y se mantenga la distancia reglamentaria.",
      "Sí, pero únicamente si la motocicleta circula por el arcén."
    ],
    options_ru: [
      "Нет, знак запрещает обгон любых механических ТС без каких-либо исключений.",
      "Да, при условии, что обгон выполняется без выезда на полосу встречного движения и с соблюдением бокового интервала.",
      "Да, но только если мотоцикл движется по обочине."
    ],
    correct_index: 1,
    explanation_es: "Bajo la señal R-305 se puede adelantar a motocicletas de dos ruedas siempre que la maniobra se realice dentro del propio carril sin invadir el sentido contrario.",
    explanation_ru: "Знак R-305 разрешает обгонять двухколесные мотоциклы, если маневр выполняется без выезда на встречную полосу.",
    trap_warning: "Мотоцикл без коляски под знаком R-305 обгонять МОЖНО, если не выезжать на встречку!",
    linguistic_focus: "R-305: permitido adelantar a motocicletas de 2 ruedas sin invadir el sentido contrario.",
    vocabulary_hints: [
      { word: "sin invadir el sentido contrario", ru: "без выезда на встречную полосу" },
      { word: "motocicleta de dos ruedas", ru: "двухколесный мотоцикл" }
    ]
  },

  // quiz_t9_s30 -> T09_S30 (Correct: 2)
  {
    id: "quiz_t9_s30",
    statement_id: "T09_S30",
    section_num: 8,
    question_es: "¿A qué hora y en qué día exacto finaliza la prohibición de estacionar indicada por la señal R-308c (prohibición de estacionamiento en la primera quincena)?",
    question_ru: "В какое точное время и какого числа прекращается запрет стоянки по знаку R-308c (запрет стоянки в первую половину месяца)?",
    options_es: [
      "A las 00:00 horas del día 15 de cada mes.",
      "A las 23:59 horas del día 15 de cada mes.",
      "A las 9:00 horas del día 16 de cada mes."
    ],
    options_ru: [
      "В 00:00 часов 15-го числа каждого месяца.",
      "В 23:59 часов 15-го числа каждого месяца.",
      "В 9:00 утра 16-го числа каждого месяца."
    ],
    correct_index: 2,
    explanation_es: "La prohibición de estacionar en la primera quincena rige desde las 9:00 horas del día 1 hasta las 9:00 horas del día 16 (no a medianoche).",
    explanation_ru: "Убойная ловушка DGT: первая quincena заканчивается ровно в 9:00 утра 16-го числа, а не в полночь!",
    trap_warning: "Смена запрета парковки по quincenas происходит строго в 9:00 утра 16-го и 1-го числа!",
    linguistic_focus: "Señal R-308c: primera quincena finaliza a las 9:00 horas del día 16.",
    vocabulary_hints: [
      { word: "a las 9:00 horas del día 16", ru: "в 9:00 утра 16-го числа" },
      { word: "primera quincena", ru: "первая половина месяца" }
    ]
  },

  // quiz_t9_s31 -> T09_S31 (Correct: 0)
  {
    id: "quiz_t9_s31",
    statement_id: "T09_S31",
    section_num: 9,
    question_es: "Al entrar en una vía encontramos una señal circular de fondo azul con una flecha blanca orientada hacia la derecha (R-400b). ¿Qué prescribe?",
    question_ru: "При въезде на дорогу мы видим круглый синий знак с белой стрелкой, указывающей направо (R-400b). Что он предписывает?",
    options_es: [
      "Obliga a girar a la derecha en la próxima intersección, prohibiendo continuar de frente o girar a la izquierda.",
      "Indica que el carril derecho se reserva exclusivamente para autobuses urbanos.",
      "Aconseja realizar el giro a la derecha, aunque permite continuar de frente si no hay tráfico."
    ],
    options_ru: [
      "Обязывает повернуть направо на ближайшем перекрестке, запрещая движение прямо и поворот налево.",
      "Указывает, что правая полоса выделена исключительно для городских автобусов.",
      "Рекомендует повернуть направо, но разрешает ехать прямо при отсутствии помех."
    ],
    correct_index: 0,
    explanation_es: "Las señales de la serie R-400 son de obligación estricta: imponen la dirección señalada por la flecha y prohíben cualquier otro movimiento.",
    explanation_ru: "Круглый синий знак со стрелкой направо — это приказ повернуть направо. Движение прямо или налево категорически запрещено.",
    trap_warning: "Круглый синий знак — это ЖЕСТКИЙ ПРИКАЗ, а не рекомендация!",
    linguistic_focus: "Señal de obligación R-400: impone la trayectoria e interdice cualquier otra maniobra.",
    vocabulary_hints: [
      { word: "dirección obligatoria", ru: "обязательное направление движения" },
      { word: "prohibiendo continuar de frente", ru: "запрещая движение прямо" }
    ]
  },

  // quiz_t9_s32 -> T09_S32 (Correct: 1)
  {
    id: "quiz_t9_s32",
    statement_id: "T09_S32",
    section_num: 9,
    question_es: "La señal circular azul con la silueta blanca de una bicicleta (R-407a) indica:",
    question_ru: "Круглый синий знак с белым силуэтом велосипеда (R-407a) означает:",
    options_es: [
      "Una senda ciclable recomendada donde los ciclomotores y peatones tienen preferencia.",
      "Una vía reservada para ciclos: obliga a los ciclistas a circular por ella y prohíbe su uso a los demás usuarios de la vía.",
      "Que los turismos deben moderar la velocidad al entrar en una zona ciclista compartida."
    ],
    options_ru: [
      "Рекомендуемую велодорожку, на которой мопеды и пешеходы имеют преимущество.",
      "Выделенную полосу для велосипедов: обязывает велосипедистов ехать по ней и ЗАПРЕЩАЕТ ее использование всем остальным пользователям.",
      "Что легковые автомобили обязаны снизить скорость в зоне совместного движения с велосипедами."
    ],
    correct_index: 1,
    explanation_es: "La señal R-407a obliga a los conductores de ciclos a utilizar la vía segregada y prohíbe terminantemente su utilización a cualquier otro usuario (turismos, motos, ciclomotores, peatones).",
    explanation_ru: "Знак R-407a носит ИСКЛЮЧИТЕЛЬНЫЙ характер: обязывает велосипедистов ехать по ней и запрещает вход/въезд всем остальным!",
    trap_warning: "Знак R-407a обязывает велосипедистов и ЗАПРЕЩАЕТ проезд всем остальным ТС и пешеходам!",
    linguistic_focus: "Señal R-407a: vía reservada para ciclos, obligatoria y excluyente de otros usuarios.",
    vocabulary_hints: [
      { word: "vía reservada para ciclos", ru: "выделенная велосипедная дорожка" },
      { word: "prohíbe su uso a los demás", ru: "запрещает ее использование остальным" }
    ]
  },

  // quiz_t9_s33 -> T09_S33 (Correct: 2)
  {
    id: "quiz_t9_s33",
    statement_id: "T09_S33",
    section_num: 9,
    question_es: "Al rebasar una señal R-500 (círculo blanco con franjas diagonales negras, 'fin de prohibiciones'), ¿quedan anuladas las prohibiciones de parada y estacionamiento?",
    question_ru: "После проезда знака R-500 (белый круг с черными диагональными полосами — «конец всех ограничений») отменяются ли запреты на остановку и стоянку?",
    options_es: [
      "Sí, anula de forma absoluta todas las señales vistas con anterioridad en la calzada.",
      "Solo si la señal se encuentra situada en una autopista o autovía.",
      "No, la señal R-500 solo anula las prohibiciones aplicadas a vehículos en movimiento (velocidad, adelantamiento), no las de parada o estacionamiento."
    ],
    options_ru: [
      "Да, он полностью отменяет абсолютно все ранее встреченные запрещающие знаки.",
      "Только если знак расположен на автомагистрали или автовии.",
      "Нет, знак R-500 отменяет только запреты для движущихся ТС (скорость, обгон), но НЕ отменяет запреты остановки и стоянки."
    ],
    correct_index: 2,
    explanation_es: "La señal R-500 extingue las prohibiciones específicas para vehículos en movimiento (como velocidad o adelantamiento), pero no afecta a la parada ni al estacionamiento.",
    explanation_ru: "Знак R-500 снимает запреты движения (скорость, обгон, звуковой сигнал), но НЕ отменяет запреты парковки (R-307/R-308)!",
    trap_warning: "Знак 'Конец всех ограничений' (R-500) НЕ отменяет запрет парковки!",
    linguistic_focus: "Señal R-500: anula prohibiciones para vehículos en movimiento, no de parada o estacionamiento.",
    vocabulary_hints: [
      { word: "fin de prohibiciones (R-500)", ru: "конец всех ограничений" },
      { word: "vehículos en movimiento", ru: "транспортные средства в движении" }
    ]
  },

  // quiz_t9_s34 -> T09_S34 (Correct: 0)
  {
    id: "quiz_t9_s34",
    statement_id: "T09_S34",
    section_num: 10,
    question_es: "Circulando por una zona urbana encontramos la señal cuadrada azul S-28 (calle residencial). ¿Cuál es la velocidad máxima permitida y qué normas especiales rigen?",
    question_ru: "В городе мы въезжаем под квадратный синий знак S-28 («Жилая зона»). Какова максимальная скорость и какие особые правила здесь действуют?",
    options_es: [
      "Velocidad máxima de 20 km/h, prioridad absoluta para los peatones en toda la calzada y prohibición de estacionar salvo en lugares señalizados.",
      "Velocidad máxima de 30 km/h con prioridad para los vehículos de motor sobre los peatones.",
      "Velocidad máxima de 50 km/h pudiendo estacionar libremente sobre las aceras si hay espacio."
    ],
    options_ru: [
      "Максимальная скорость 20 км/ч, абсолютный приоритет пешеходов на всей проезжей части и запрет стоянки вне специально размеченных мест.",
      "Максимальная скорость 30 км/ч с приоритетом автомобилей над пешеходами.",
      "Максимальная скорость 50 км/ч с возможностью парковаться на тротуарах."
    ],
    correct_index: 0,
    explanation_es: "La señal S-28 (calle residencial) fija la velocidad en 20 km/h, otorga preferencia total a peatones (que pueden jugar en la calle) y prohíbe estacionar fuera de marcas.",
    explanation_ru: "Знак S-28 (calle residencial): скорость строго 20 км/ч, пешеходы могут ходить и играть по всей дороге, парковка только по разметке.",
    trap_warning: "В жилой зоне (S-28) скорость 20 км/ч, пешеходы имеют абсолютный приоритет везде!",
    linguistic_focus: "Señal S-28 (calle residencial): 20 km/h, prioridad peatonal y aparcamiento solo en plazas.",
    vocabulary_hints: [
      { word: "calle residencial (S-28)", ru: "жилая зона" },
      { word: "prioridad absoluta para los peatones", ru: "абсолютный приоритет пешеходов" }
    ]
  },

  // quiz_t9_s35 -> T09_S35 (Correct: 1)
  {
    id: "quiz_t9_s35",
    statement_id: "T09_S35",
    section_num: 10,
    question_es: "Bajo una señal de peligro encontramos un panel complementario con la cifra '4 km' flanqueada por dos flechas verticales hacia arriba (S-810). ¿Qué nos indica?",
    question_ru: "Под знаком опасности установлена табличка с надписью «4 km» с двумя вертикальными стрелками по бокам (S-810). О чем она сообщает?",
    options_es: [
      "Que el peligro comenzará exactamente dentro de 4 kilómetros a partir de la señal.",
      "Que el peligro o limitación se prolonga a lo largo de una distancia de 4 kilómetros.",
      "Que la velocidad mínima obligatoria durante el tramo es de 40 km/h."
    ],
    options_ru: [
      "Что опасный участок начнется ровно через 4 километра после знака.",
      "Что опасный участок или ограничение длится на протяжении 4 километров.",
      "Что минимальная скорость на этом участке составляет 40 км/ч."
    ],
    correct_index: 1,
    explanation_es: "La placa con flechas laterales verticales (S-810) indica la longitud o extensión del tramo afectado. Si no tuviera flechas (S-800), indicaría la distancia hasta el inicio del peligro.",
    explanation_ru: "Табличка со стрелками по бокам = протяженность опасного участка (опасность длится 4 км). Без стрелок = опасность начнется через 4 км.",
    trap_warning: "Стрелки по бокам = ПРОТЯЖЕННОСТЬ (longitud)! Без стрелок = ДИСТАНЦИЯ ДО НАЧАЛА (distancia)!",
    linguistic_focus: "Panel complementario S-810 con flechas: longitud del tramo peligroso.",
    vocabulary_hints: [
      { word: "longitud del tramo", ru: "протяженность участка" },
      { word: "flechas laterales verticales", ru: "боковые стрелки" }
    ]
  },

  // quiz_t9_s36 -> T09_S36 (Correct: 0)
  {
    id: "quiz_t9_s36",
    statement_id: "T09_S36",
    section_num: 11,
    question_es: "Al circular por una carretera encontramos una línea continua adosada a una línea discontinua. ¿Cuál de las dos líneas debemos respetar?",
    question_ru: "При движении по дороге мы видим сплошную линию, примыкающую к прерывистой (комбинированная разметка). Какой из линий мы обязаны руководствоваться?",
    options_es: [
      "Únicamente a la línea situada en el lado del carril por el que estemos circulando.",
      "Siempre a la línea continua, por ser la más restrictiva.",
      "A la línea discontinua en todo momento para facilitar las maniobras de adelantamiento."
    ],
    options_ru: [
      "Исключительно той линией, которая находится со стороны нашей полосы движения.",
      "Всегда сплошной линией, поскольку она является наиболее строгой.",
      "Всегда прерывистой линией, чтобы облегчить выполнение обгона."
    ],
    correct_index: 0,
    explanation_es: "En líneas longitudinales adosadas, el conductor debe tener en cuenta exclusivamente la línea situada del lado de su propio carril.",
    explanation_ru: "При комбинированной разметке водитель смотрит ТОЛЬКО на ту линию, которая ближе к его автомобилю.",
    trap_warning: "При сплошной рядом с прерывистой водитель подчиняется ТОЛЬКО СВОЕЙ ближней линии!",
    linguistic_focus: "Líneas adosadas: obedecer únicamente a la línea situada del lado del carril propio.",
    vocabulary_hints: [
      { word: "línea adosada", ru: "комбинированная (сдвоенная) линия" },
      { word: "del lado del carril propio", ru: "со стороны своей полосы" }
    ]
  },

  // quiz_t9_s37 -> T09_S37 (Correct: 1)
  {
    id: "quiz_t9_s37",
    statement_id: "T09_S37",
    section_num: 11,
    question_es: "Al aproximarnos a una intersección, encontramos en la calzada una marca transversal discontinua. ¿Qué obligación impone?",
    question_ru: "Приближаясь к перекрестку, мы видим на проезжей части поперечную прерывистую линию. Какую обязанность она налагает?",
    options_es: [
      "Detener siempre el vehículo por completo, se aproximen o no otros usuarios.",
      "Ceder el paso a los vehículos que circulen por la vía preferente, debiendo detenerse únicamente si es necesario.",
      "Prohíbe terminantemente realizar cambios de sentido en la encrucijada."
    ],
    options_ru: [
      "Всегда полностью остановить автомобиль, независимо от наличия других машин.",
      "Уступить дорогу автомобилям на главной дороге, останавливаясь лишь при необходимости.",
      "Категорически запрещает выполнять разворот на данном перекрестке."
    ],
    correct_index: 1,
    explanation_es: "Una línea transversal discontinua es una línea de Ceda el paso: no obliga a detenerse si la vía está libre, solo si es necesario para ceder la preferencia.",
    explanation_ru: "Поперечная прерывистая линия — это стоп-линия знака «Ceda el paso»: остановка нужна ТОЛЬКО если есть помеха.",
    trap_warning: "Поперечная прерывистая = остановка ТОЛЬКО если едут другие машины! Поперечная сплошная = стоп ВСЕГДА.",
    linguistic_focus: "Línea transversal discontinua: obligación de ceder el paso si es necesario.",
    vocabulary_hints: [
      { word: "línea transversal discontinua", ru: "поперечная прерывистая линия" },
      { word: "únicamente si es necesario", ru: "только если это необходимо" }
    ]
  },

  // quiz_t9_s38 -> T09_S38 (Correct: 2)
  {
    id: "quiz_t9_s38",
    statement_id: "T09_S38",
    section_num: 11,
    question_es: "En una vía urbana encontramos una cuadrícula de líneas amarillas entrecruzadas pintada en el centro de una intersección. ¿Qué prohíbe esta marca?",
    question_ru: "В городе на перекрестке нанесена вафельная сетка из перекрещивающихся желтых линий. Что запрещает эта разметка?",
    options_es: [
      "Reserva el cruce exclusivamente para ambulancias y bomberos en todo momento.",
      "Prohíbe a los vehículos girar a la izquierda bajo cualquier circunstancia.",
      "Prohíbe penetrar en la intersección si la densidad del tráfico hace previsible quedar detenido dentro de ella obstaculizando la circulación transversal."
    ],
    options_ru: [
      "Резервирует перекресток исключительно для скорой помощи и пожарных в любое время.",
      "Запрещает автомобилям поворачивать налево при любых обстоятельствах.",
      "Запрещает выезжать на перекресток, если затор за ним вынудит остановиться на разметке, заблокировав поперечное движение."
    ],
    correct_index: 2,
    explanation_es: "La cuadrícula amarilla prohíbe penetrar en el cruce cuando sea previsible quedar bloqueado en su interior impidiendo el paso de los vehículos transversales, aunque el semáforo esté verde.",
    explanation_ru: "Желтая вафельная разметка запрещает выезд на перекресток, если впереди затор и машина может встать на сетке, перекрыв путь поперечному потоку.",
    trap_warning: "Даже на зеленый свет ЗАПРЕЩЕНО выезжать на желтую сетку, если за перекрестком пробка!",
    linguistic_focus: "Cuadrícula amarilla entrecruzada: prohíbe penetrar si es previsible quedar inmovilizado.",
    vocabulary_hints: [
      { word: "cuadrícula amarilla", ru: "желтая вафельная разметка (сетка)" },
      { word: "quedar detenido e inmovilizado", ru: "оказаться застрявшим и заблокированным" }
    ]
  }
];

console.log("Writing data files for Tema 9...");

const rulesPath = path.join(__dirname, '..', 'data', 'tema_9_linguistic_rules.json');
const quizPath = path.join(__dirname, '..', 'data', 'tema_9_quiz.json');

fs.writeFileSync(rulesPath, JSON.stringify(rules, null, 2), 'utf-8');
console.log(`✓ Saved ${rules.length} rules to ${rulesPath}`);

fs.writeFileSync(quizPath, JSON.stringify(quiz, null, 2), 'utf-8');
console.log(`✓ Saved ${quiz.length} quiz questions to ${quizPath}`);

// Verification of balanced options
const counts = { 0: 0, 1: 0, 2: 0 };
quiz.forEach(q => counts[q.correct_index] = (counts[q.correct_index] || 0) + 1);
console.log("Answer distribution:", counts);
