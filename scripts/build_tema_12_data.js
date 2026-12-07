/**
 * Generator script for Tema 12: Mecánica básica y mantenimiento del vehículo
 * Produces:
 *  - data/tema_12_linguistic_rules.json (38 atomic deontic statements with linguistic breakdown & legal vocabulary)
 *  - data/tema_12_quiz.json (38 verified DGT questions with 13 A, 13 B, 12 C distribution, authentic distractors and explanations)
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

const rules = [
    // Section 1: Motor, lubricación y nivel de aceite (S01-S05)
    {
        id: "T12_S01",
        section_num: 1,
        source_text_es: "El aceite de motor tiene como misión primordial lubricar los elementos mecánicos móviles para reducir la fricción y el desgaste prematuro, disipar parte del calor generado por la combustión y limpiar las impurezas internas.",
        translation_ru: "Моторное масло имеет основной задачей смазку подвижных механических элементов для снижения трения и преждевременного износа, отвод части тепла, выделяемого при сгорании, и очистку от внутренних загрязнений.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('El aceite de motor') + Perífrasis con valor de finalidad ('tiene como misión primordial') + Infinitivos coordinados ('lubricar', 'reducir', 'disipar', 'limpiar')",
            deontic_modality: "Definición funcional y técnica imperativa",
            modality_markers: ["misión primordial", "para reducir"],
            target_subjects: ["conductores", "propietarios del vehículo"],
            conditions_and_exceptions: "Esencial en todo tipo de motores de combustión interna.",
            legal_consequences: "La falta de lubricante provoca el gripaje inmediato del motor por sobrecalentamiento y fusión de piezas metálicas."
        },
        key_vocabulary: [
            { term_es: "aceite de motor", term_ru: "моторное масло", context: "lubricante indispensable en el cárter" },
            { term_es: "lubricar", term_ru: "смазывать", context: "interponer película de aceite entre metales" },
            { term_es: "fricción / rozamiento", term_ru: "трение", context: "resistencia al deslizamiento entre piezas" },
            { term_es: "gripaje del motor", term_ru: "заклинивание двигателя", context: "fusión de componentes por calor extremo" }
        ]
    },
    {
        id: "T12_S02",
        section_num: 1,
        source_text_es: "La comprobación del nivel de aceite del motor debe realizarse con el vehículo situado en un terreno estrictamente horizontal, con el motor apagado y completamente frío, o tras haber reposado varios minutos después de detenerlo para que todo el lubricante descienda al cárter.",
        translation_ru: "Проверка уровня моторного масла должна производиться при нахождении автомобиля на строго горизонтальной площадке, с выключенным и полностью холодным двигателем (или после отстаивания в течение нескольких минут после глушения), чтобы всё масло стекло в поддон картера.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto pasivo ('La comprobación del nivel') + Perífrasis de obligación técnica ('debe realizarse') + Sintagma circunstancial de lugar ('en un terreno estrictamente horizontal') + Doble circunstancial de estado ('motor apagado y frío')",
            deontic_modality: "Obligación de procedimiento técnico",
            modality_markers: ["debe realizarse", "estrictamente horizontal", "completamente frío"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Si se mide en pendiente o con el motor recién apagado, la lectura de la varilla será errónea y falsa.",
            legal_consequences: "Una medición defectuosa puede inducir a circular sin aceite o a rellenar en exceso, dañando el propulsor."
        },
        key_vocabulary: [
            { term_es: "terreno horizontal", term_ru: "горизонтальная поверхность", context: "condición obligatoria para nivelar el líquido" },
            { term_es: "motor frío y parado", term_ru: "холодный и заглушенный двигатель", context: "estado requerido para la varilla" },
            { term_es: "varilla de nivel", term_ru: "масляный щуп", context: "instrumento metálico de medición manual" },
            { term_es: "cárter", term_ru: "картер двигателя", context: "depósito inferior donde se aloja el aceite" }
        ]
    },
    {
        id: "T12_S03",
        section_num: 1,
        source_text_es: "El nivel de aceite en la varilla debe encontrarse necesariamente entre las marcas de mínimo (MIN) y máximo (MAX); circular con nivel inferior al mínimo causa averías catastróficas, mientras que superar la marca de máximo produce sobrepresión interna, combustión de aceite y avería del catalizador.",
        translation_ru: "Уровень масла на щупе должен обязательно находиться между отметками минимума (MIN) и максимума (MAX); езда с уровнем ниже минимума вызывает катастрофические поломки, тогда как превышение отметки максимума создает избыточное внутреннее давление, сгорание масла и поломку катализатора.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('El nivel de aceite') + Deóntico de necesidad ('debe encontrarse necesariamente') + Locución ('entre las marcas MIN y MAX') + Oraciones causales contrapuestas de consecuencias",
            deontic_modality: "Prescripción de tolerancia métrica",
            modality_markers: ["debe encontrarse necesariamente", "entre las marcas"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Nunca debe sobrepasarse la cota MAX creyendo erróneamente que 'más aceite es mejor'.",
            legal_consequences: "Deterioro grave del catalizador, emisión masiva de humos contaminantes y fugas por retenes de cigüeñal."
        },
        key_vocabulary: [
            { term_es: "marcas de MIN y MAX", term_ru: "метки минимума и максимума", context: "rango seguro en la varilla" },
            { term_es: "sobrepresión", term_ru: "избыточное давление", context: "consecuencia nociva del exceso de aceite" },
            { term_es: "catalizador", term_ru: "каталитический нейтрализатор", context: "dispositivo de escape que se arruina por quemar aceite" },
            { term_es: "humo azulado", term_ru: "сизоватый дым", context: "indicio de aceite quemándose en el cilindro" }
        ]
    },
    {
        id: "T12_S04",
        section_num: 1,
        source_text_es: "Si durante la marcha se enciende en el cuadro de mandos el testigo de color rojo de presión de aceite (símbolo de una aceitera), el conductor debe inmovilizar inmediatamente el vehículo en lugar seguro y detener el motor sin continuar circulando bajo ningún concepto.",
        translation_ru: "Если во время движения на приборной панели загорается красный индикатор давления масла (символ маслёнки), водитель обязан немедленно остановить автомобиль в безопасном месте и заглушить двигатель, ни в коем случае не продолжая движение.",
        linguistic_breakdown: {
            syntax_pattern: "Condicional ('Si durante la marcha se enciende...') + Sujeto ('el conductor') + Deóntico imperativo ('debe inmovilizar inmediatamente... y detener el motor') + Prohibición absoluta ('sin continuar circulando bajo ningún concepto')",
            deontic_modality: "Mandato de detención urgente e inapelable",
            modality_markers: ["debe inmovilizar inmediatamente", "detener el motor", "bajo ningún concepto"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Aplica en cuanto se detecte el testigo encendido en marcha; no se permite llegar hasta la próxima gasolinera.",
            legal_consequences: "Continuar la marcha con el testigo encendido provoca la destrucción irreversible del bloque motor en escasos segundos o minutos."
        },
        key_vocabulary: [
            { term_es: "testigo de presión de aceite", term_ru: "индикатор давления масла", context: "luz roja con forma de aceitera" },
            { term_es: "inmovilizar inmediatamente", term_ru: "немедленно обездвижить/остановить", context: "orden de parar sin demora" },
            { term_es: "cuadro de mandos / instrumentos", term_ru: "приборная панель", context: "panel de indicadores luminosos" },
            { term_es: "bomba de aceite", term_ru: "масляный насос", context: "órgano encargado de generar presión de lubricación" }
        ]
    },
    {
        id: "T12_S05",
        section_num: 1,
        source_text_es: "El filtro de aceite tiene la función de retener las partículas metálicas e impurezas arrastradas por el lubricante, debiendo sustituirse periódicamente en los intervalos kilométricos o temporales recomendados por el fabricante, habitualmente coincidiendo con cada cambio de aceite.",
        translation_ru: "Масляный фильтр имеет функцию удержания металлических частиц и примесей, увлекаемых смазкой, и должен периодически заменяться с интервалами по пробегу или времени, рекомендованными производителем, как правило, совпадая с каждой заменой масла.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('El filtro de aceite') + Definición técnica + Perífrasis obligativa ('debiendo sustituirse') + Sintagma adverbial temporal ('periódicamente en los intervalos recomendados')",
            deontic_modality: "Obligación de mantenimiento preventivo",
            modality_markers: ["debiendo sustituirse", "habitualmente coincidiendo"],
            target_subjects: ["propietarios y conductores"],
            conditions_and_exceptions: "No cambiar el filtro hace que el aceite nuevo se contamine al instante con las impurezas del filtro saturado.",
            legal_consequences: "Obstrucción del paso de aceite, apertura de válvula de derivación y circulación de aceite sucio y abrasivo."
        },
        key_vocabulary: [
            { term_es: "filtro de aceite", term_ru: "масляный фильтр", context: "cartucho de depuración de impurezas" },
            { term_es: "impurezas metálicas", term_ru: "металлические частицы/примеси", context: "residuos microscópicos de desgaste" },
            { term_es: "intervalo de mantenimiento", term_ru: "межсервисный интервал", context: "kilometraje o tiempo pautado por la marca" },
            { term_es: "obstrucción", term_ru: "засорение/закупорка", context: "colapso del elemento filtrante" }
        ]
    },

    // Section 2: Sistema de refrigeración y líquido anticongelante (S06-S09)
    {
        id: "T12_S06",
        section_num: 2,
        source_text_es: "El sistema de refrigeración por líquido mantiene el motor en su temperatura óptima de servicio (aproximadamente entre 85 °C y 95 °C), utilizando líquido refrigerante compuesto por agua desmineralizada y aditivos que elevan el punto de ebullición y previenen la congelación y la corrosión.",
        translation_ru: "Жидкостная система охлаждения поддерживает двигатель при оптимальной рабочей температуре (примерно от 85 °C до 95 °C), используя охлаждающую жидкость, состоящую из деминерализованной воды и присадок, повышающих температуру кипения и предотвращающих замерзание и коррозию.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('El sistema de refrigeración') + Verbo activo ('mantiene') + Rango de valores ('entre 85 °C y 95 °C') + Construcción de gerundio instrumental ('utilizando líquido refrigerante...')",
            deontic_modality: "Definición técnica operativa",
            modality_markers: ["óptima de servicio", "compuesto por"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "No debe utilizarse agua corriente del grifo, ya que contiene cal y sales que obstruyen y corroen el radiador.",
            legal_consequences: "El uso de agua común oxida el circuito e inutiliza la bomba de agua."
        },
        key_vocabulary: [
            { term_es: "líquido refrigerante / anticongelante", term_ru: "охлаждающая жидкость / антифриз", context: "fluido térmico del motor" },
            { term_es: "punto de ebullición", term_ru: "температура кипения", context: "umbral térmico donde el líquido pasa a vapor" },
            { term_es: "corrosión", term_ru: "коррозия", context: "oxidación de conductos de refrigeración" },
            { term_es: "radiador", term_ru: "радиатор", context: "intercambiador de calor frontal" }
        ]
    },
    {
        id: "T12_S07",
        section_num: 2,
        source_text_es: "Está terminantemente prohibido y supone un grave peligro abrir el tapón del vaso de expansión del líquido refrigerante con el motor caliente, debido a que el circuito cerrado se halla presurizado y la apertura liberaría vapor y agua hirviendo a chorro provocando quemaduras severas.",
        translation_ru: "Категорически запрещено и представляет серьезную опасность открывать крышку расширительного бачка с охлаждающей жидкостью при горячем двигателе, поскольку замкнутый контур находится под давлением, и открытие приведет к выбросу струи кипящей воды и пара, вызвав тяжелые ожоги.",
        linguistic_breakdown: {
            syntax_pattern: "Fórmula de prohibición absoluta ('Está terminantemente prohibido y supone...') + Infinitivo ('abrir el tapón...') + Circunstancial restrictivo ('con el motor caliente') + Oración causal explicativa de riesgo ('debido a que...')",
            deontic_modality: "Prohibición categórica de seguridad física",
            modality_markers: ["terminantemente prohibido", "grave peligro", "con el motor caliente"],
            target_subjects: ["conductores y auxiliadores"],
            conditions_and_exceptions: "Solo se puede abrir cuando el motor se haya enfriado por completo.",
            legal_consequences: "Riesgo inminente de quemaduras de segundo y tercer grado en cara y manos."
        },
        key_vocabulary: [
            { term_es: "vaso de expansión", term_ru: "расширительный бачок", context: "depósito transparente del refrigerante" },
            { term_es: "presurizado", term_ru: "находящийся под давлением", context: "estado de sobrepresión en caliente" },
            { term_es: "quemaduras por vapor", term_ru: "ожоги паром", context: "lesión física por escape violento" },
            { term_es: "tapón de llenado", term_ru: "крышка заливной горловины", context: "cierre hermético con válvula de seguridad" }
        ]
    },
    {
        id: "T12_S08",
        section_num: 2,
        source_text_es: "Si en una situación de emergencia en carretera el nivel de refrigerante baja por debajo del mínimo y no se dispone del producto específico, se permite excepcionalmente añadir agua limpia o destilada para poder llegar a un taller, donde se deberá sustituir el fluido completo.",
        translation_ru: "Если в аварийной ситуации на дороге уровень охлаждающей жидкости упал ниже минимума и нет специального состава, в виде исключения разрешается долить чистую или дистиллированную воду, чтобы доехать до мастерской, где потребуется полностью заменить жидкость.",
        linguistic_breakdown: {
            syntax_pattern: "Condición hipotética ('Si en una situación de emergencia...') + Permisión excepcional ('se permite excepcionalmente añadir...') + Finalidad condicionada ('para poder llegar a un taller') + Obligación posterior ('donde se deberá sustituir')",
            deontic_modality: "Permisión excepcional con obligación de subsanación",
            modality_markers: ["se permite excepcionalmente", "se deberá sustituir"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Medida estrictamente provisional; en invierno el agua añadida puede congelarse y reventar el bloque motor.",
            legal_consequences: "Pérdida de propiedades anticongelantes si no se purga y rellena con anticongelante homologado."
        },
        key_vocabulary: [
            { term_es: "situación de emergencia", term_ru: "экстренная ситуация", context: "ausencia de recambio homologado en ruta" },
            { term_es: "agua destilada", term_ru: "дистиллированная вода", context: "recurso provisional sin minerales" },
            { term_es: "reponer el fluido", term_ru: "восполнить/заменить жидкость", context: "acción en taller post-emergencia" },
            { term_es: "bloque motor", term_ru: "блок цилиндров двигателя", context: "estructura de fundición susceptible de fisura por hielo" }
        ]
    },
    {
        id: "T12_S09",
        section_num: 2,
        source_text_es: "La rotura o pérdida de tensión de la correa auxiliar o de accesorios que acciona la bomba de agua detiene inmediatamente la circulación del refrigerante por el motor, provocando un calentamiento crítico en muy pocos minutos que exige parar el motor al instante.",
        translation_ru: "Обрыв или ослабление натяжения приводного ремня навесных агрегатов, приводящего в действие водяной насос (помпу), мгновенно останавливает циркуляцию охлаждающей жидкости по двигателю, вызывая критический перегрев за считанные минуты, что требует немедленной остановки двигателя.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto complejo ('La rotura o pérdida de tensión de la correa...') + Verbo transitivo ('detiene inmediatamente') + Complemento directo ('la circulación del refrigerante') + Gerundio consecutivo ('provocando un calentamiento') + Relativa obligativa ('que exige parar')",
            deontic_modality: "Mandato de respuesta técnica ante fallo crítico",
            modality_markers: ["detiene inmediatamente", "exige parar"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Suele alertarse por el encendido simultáneo del testigo de batería (si mueve el alternador) y el termómetro de temperatura.",
            legal_consequences: "Deformación de la culata, rotura de la junta de culata y destrucción del motor."
        },
        key_vocabulary: [
            { term_es: "correa de la bomba de agua", term_ru: "ремень водяного насоса (помпы)", context: "correa de accionamiento de refrigeración" },
            { term_es: "bomba de agua", term_ru: "водяной насос (помпа)", context: "turbina que hace circular el anticongelante" },
            { term_es: "calentamiento crítico", term_ru: "критический перегрев", context: "subida térmica extrema en la aguja de temperatura" },
            { term_es: "junta de culata", term_ru: "прокладка головки блока цилиндров (ГБЦ)", context: "sellado que se quema por sobrecalentamiento" }
        ]
    },

    // Section 3: Sistema de frenado: tipos y líquido de frenos (S10-S14)
    {
        id: "T12_S10",
        section_num: 3,
        source_text_es: "El freno de servicio (accionado mediante el pedal de pie) actúa obligatoriamente de forma simultánea sobre las cuatro ruedas del vehículo a través de un circuito hidráulico, siendo el mando principal destinado a decelerar y detener el vehículo en marcha.",
        translation_ru: "Рабочий тормоз (приводимый в действие ножной педалью) в обязательном порядке действует одновременно на все четыре колеса автомобиля через гидравлический контур, являясь основным органом управления для замедления и остановки движущегося автомобиля.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto explicativo ('El freno de servicio...') + Verbo con adverbio deóntico ('actúa obligatoriamente de forma simultánea') + Locución preposicional ('sobre las cuatro ruedas') + Construcción de gerundio descriptivo funcional",
            deontic_modality: "Prescripción reglamentaria y constructiva",
            modality_markers: ["obligatoriamente", "de forma simultánea", "las cuatro ruedas"],
            target_subjects: ["fabricantes", "conductores"],
            conditions_and_exceptions: "Debe repartir la fuerza de frenada entre eje delantero y trasero según la transferencia de masas.",
            legal_consequences: "La ITV rechaza con defecto muy grave cualquier desequilibrio de frenada superior a los límites reglamentarios."
        },
        key_vocabulary: [
            { term_es: "freno de servicio", term_ru: "рабочий тормоз (ножной)", context: "freno principal de pedal" },
            { term_es: "cuatro ruedas simultáneas", term_ru: "четыре колеса одновременно", context: "alcance del freno de servicio" },
            { term_es: "circuito hidráulico", term_ru: "гидравлический контур", context: "transmisión de fuerza por fluido presurizado" },
            { term_es: "repartidor de frenada", term_ru: "регулятор тормозных сил", context: "válvula que equilibra presión entre ejes" }
        ]
    },
    {
        id: "T12_S11",
        section_num: 3,
        source_text_es: "El freno de estacionamiento (freno de mano) actúa por regla general de forma mecánica sobre las ruedas del eje trasero, teniendo como finalidad exclusiva mantener inmovilizado el vehículo cuando está parado o estacionado, sin estar concebido para frenar en marcha.",
        translation_ru: "Стояночный тормоз (ручной тормоз) действует, как правило, механическим способом на колеса задней оси, имея исключительной целью удерживать автомобиль неподвижным во время стоянки или остановки, и не предназначен для торможения на ходу.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('El freno de estacionamiento') + Verbo con matiz general ('actúa por regla general de forma mecánica') + Locución limitativa ('teniendo como finalidad exclusiva mantener inmovilizado') + Exclusión funcional ('sin estar concebido')",
            deontic_modality: "Definición técnica y delimitación de uso",
            modality_markers: ["por regla general", "finalidad exclusiva", "sin estar concebido"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "En frenadas de extrema emergencia por fallo total de pedal puede accionarse muy suavemente para no trompear.",
            legal_consequences: "Tirar del freno de mano bruscamente a velocidad bloquea las ruedas traseras provocando un trompo inmediato."
        },
        key_vocabulary: [
            { term_es: "freno de estacionamiento", term_ru: "стояночный тормоз (ручник)", context: "mando de bloqueo en parada" },
            { term_es: "eje trasero", term_ru: "задняя ось", context: "ruedas sobre las que actúa habitualmente" },
            { term_es: "mando mecánico / por cable", term_ru: "механический привод (тросовый)", context: "mecanismo independiente del circuito hidráulico" },
            { term_es: "trompo", term_ru: "занос / разворот автомобиля на 180°", context: "pérdida de control por bloqueo trasero" }
        ]
    },
    {
        id: "T12_S12",
        section_num: 3,
        source_text_es: "Los turismos cuentan con un freno de socorro integrado en un doble circuito independiente cruzado o paralelo, de tal manera que si se produce una rotura o fuga en una canalización, el otro circuito garantiza el frenado de al menos dos ruedas.",
        translation_ru: "Легковые автомобили оснащаются аварийным (запасным) тормозом, встроенным в независимый двухконтурный привод (диагональный или параллельный), так что при обрыве или утечке в одной магистрали другой контур гарантирует торможение как минимум двух колес.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('Los turismos') + Verbo de dotación obligatoria ('cuentan con...') + Locución consecutiva ('de tal manera que si...') + Condicional de fallo ('si se produce una rotura...') + Garantía de seguridad mínima ('frenado de al menos dos ruedas')",
            deontic_modality: "Exigencia de diseño de seguridad redundante",
            modality_markers: ["doble circuito independiente", "al menos dos ruedas"],
            target_subjects: ["fabricantes", "conductores"],
            conditions_and_exceptions: "Al fallar un circuito, el pedal bajará más y la distancia de frenado aumentará sustancialmente.",
            legal_consequences: "Permite detener el vehículo con seguridad relativa sin sufrir una pérdida total instantánea de frenos."
        },
        key_vocabulary: [
            { term_es: "freno de socorro", term_ru: "аварийный / запасной тормоз", context: "redundancia por fallo del principal" },
            { term_es: "doble circuito independiente", term_ru: "двухконтурная независимая система", context: "tuberías hidráulicas separadas" },
            { term_es: "al menos dos ruedas", term_ru: "как минимум два колеса", context: "cobertura mínima residual de frenada" },
            { term_es: "fuga de líquido", term_ru: "утечка тормозной жидкости", context: "pérdida de presión en tubería" }
        ]
    },
    {
        id: "T12_S13",
        section_num: 3,
        source_text_es: "Un descenso acusado y repentino del nivel de líquido de frenos en el depósito no se debe a evaporación, sino que alerta invariablemente de una fuga de líquido en los conductos o bombines, o bien del desgaste pronunciado de las pastillas y zapatas de freno.",
        translation_ru: "Заметное и внезапное падение уровня тормозной жидкости в бачке не связано с испарением, а неизменно сигнализирует либо об утечке жидкости в трубках или тормозных цилиндрах, либо о значительном износе тормозных колодок.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('Un descenso acusado...') + Negación de falso mito ('no se debe a evaporación') + Afirmación adversativa con adverbio absoluto ('sino que alerta invariablemente de...') + Disyunción de dos causas técnicas reales",
            deontic_modality: "Principio diagnóstico obligatorio",
            modality_markers: ["no se debe a evaporación", "alerta invariablemente"],
            target_subjects: ["conductores", "mecánicos"],
            conditions_and_exceptions: "Si bajan los dos niveles al cambiar pastillas nuevas, el líquido volverá a subir a su cota normal.",
            legal_consequences: "Rellenar continuamente sin revisar las pastillas enmascara fugas y puede provocar fallo total de frenos."
        },
        key_vocabulary: [
            { term_es: "líquido de frenos", term_ru: "тормозная жидкость", context: "fluido incompresible del circuito" },
            { term_es: "desgaste de pastillas", term_ru: "износ тормозных колодок", context: "causa habitual de descenso suave de nivel" },
            { term_es: "fuga en conductos", term_ru: "течь в магистралях", context: "causa grave de caída brusca de nivel" },
            { term_es: "bombines de freno", term_ru: "колесные тормозные цилиндры", context: "actuadores hidráulicos en las ruedas" }
        ]
    },
    {
        id: "T12_S14",
        section_num: 3,
        source_text_es: "El líquido de frenos es un elemento higroscópico que absorbe progresivamente la humedad del aire ambiente con el tiempo, lo que disminuye sensiblemente su punto de ebullición y exige su sustitución periódica completa según la pauta del fabricante (habitualmente cada dos años).",
        translation_ru: "Тормозная жидкость является гигроскопичным веществом, которое со временем постепенно поглощает влагу из окружающего воздуха, что значительно снижает температуру её кипения и требует полной периодической замены по графику производителя (обычно каждые два года).",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('El líquido de frenos') + Definición con propiedad física ('es un elemento higroscópico que absorbe...') + Cláusula relativa causal ('lo que disminuye... y exige su sustitución') + Intervalo de periodicidad ('habitualmente cada dos años')",
            deontic_modality: "Prescripción de mantenimiento obligatorio preventivo",
            modality_markers: ["exige su sustitución", "habitualmente cada dos años"],
            target_subjects: ["conductores", "titulares del vehículo"],
            conditions_and_exceptions: "Si no se renueva, al frenar con intensidad el agua absorbida hierve creando burbujas de vapor compresible.",
            legal_consequences: "Pérdida de pedal a fondo (freno esponjoso y sin presión) al bajar pendientes prolongadas."
        },
        key_vocabulary: [
            { term_es: "higroscópico", term_ru: "гигроскопичный (впитывающий влагу)", context: "propiedad de absorber agua del aire" },
            { term_es: "humedad absorbida", term_ru: "поглощенная влага", context: "degrada el punto de ebullición del líquido" },
            { term_es: "cambio cada dos años", term_ru: "замена каждые 2 года", context: "periodicidad estándar recomendada por DGT" },
            { term_es: "burbujas de vapor (vapor lock)", term_ru: "паровые пробки", context: "gas compresible que anula el freno" }
        ]
    },

    // Section 4: Asistencias de frenada: ABS y fading (S15-S18)
    {
        id: "T12_S15",
        section_num: 4,
        source_text_es: "Si al pisar el pedal de freno el conductor percibe un tacto blando y esponjoso y nota que el pedal se hunde casi hasta la chapa del suelo requiriendo bombear para ganar resistencia, denota la existencia inequívoca de aire en el circuito hidráulico, debiendo purgarse de inmediato.",
        translation_ru: "Если при нажатии на педаль тормоза водитель ощущает мягкость и губчатость хода, и замечает, что педаль проваливается почти до самого пола, требуя многократного накачивания для появления сопротивления, это однозначно указывает на наличие воздуха в гидравлическом контуре, требуя немедленной прокачки.",
        linguistic_breakdown: {
            syntax_pattern: "Condición perceptual del síntoma ('Si al pisar el pedal...') + Verbo diagnóstico ('denota la existencia inequívoca de aire') + Obligación de subsanación inmediata ('debiendo purgarse de inmediato')",
            deontic_modality: "Diagnóstico técnico y mandato de reparación obligatoria",
            modality_markers: ["tacto blando y esponjoso", "existencia inequívoca", "debiendo purgarse"],
            target_subjects: ["conductores", "talleres"],
            conditions_and_exceptions: "El aire es compresible (a diferencia del líquido que es incompresible), absorbiendo la fuerza del pie.",
            legal_consequences: "Grave riesgo de colisión por alcance por alargamiento desmesurado de la frenada."
        },
        key_vocabulary: [
            { term_es: "tacto esponjoso del pedal", term_ru: "«ватная»/губчатая педаль тормоза", context: "síntoma directo de aire en el sistema" },
            { term_es: "purgar el circuito", term_ru: "прокачать тормозной контур", context: "extraer el aire acumulado en las pinzas" },
            { term_es: "bombear el pedal", term_ru: "накачивать педаль", context: "acción provisional desesperada para ganar presión" },
            { term_es: "incompresible", term_ru: "несжимаемый", context: "propiedad exigida a los fluidos de freno" }
        ]
    },
    {
        id: "T12_S16",
        section_num: 4,
        source_text_es: "El calentamiento excesivo de los elementos de fricción por un uso reiterado y abusivo de los frenos en bajadas prolongadas provoca el fenómeno del 'fading' o desvanecimiento, que consiste en la merma temporal drástica de la eficacia de frenada, debiendo prevenirse utilizando marchas cortas y el freno motor.",
        translation_ru: "Чрезмерный перегрев фрикционных элементов из-за повторного и злоупотребительного использования тормозов на затяжных спусках вызывает явление «фейдинга» (исчезновения тормозов), заключающееся в резком временном падении эффективности торможения, что необходимо предотвращать использованием пониженных передач и торможения двигателем.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto causal ('El calentamiento excesivo...') + Verbo principal ('provoca el fenómeno del fading') + Definición técnica ('consiste en la merma temporal drástica...') + Obligación de prevención ('debiendo prevenirse utilizando marchas cortas...')",
            deontic_modality: "Mandato de técnica preventiva de conducción",
            modality_markers: ["provoca el fenómeno del fading", "debiendo prevenirse utilizando marchas cortas"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Afecta a todo vehículo en puertos de montaña si se abusa del pedal sin retención de motor.",
            legal_consequences: "Pérdida casi total de deceleración y salida de vía o colisión violenta en pendientes."
        },
        key_vocabulary: [
            { term_es: "fading / desvanecimiento de frenos", term_ru: "фейдинг (усталость/отказ тормозов от перегрева)", context: "pérdida de fricción por calor extremo" },
            { term_es: "freno motor", term_ru: "торможение двигателем", context: "retención mediante marchas cortas sin tocar pedal" },
            { term_es: "marchas cortas", term_ru: "пониженные передачи", context: "relaciones 1ª, 2ª o 3ª para retener en bajada" },
            { term_es: "cristalización de pastillas", term_ru: "остекленение колодок", context: "endurecimiento de la superficie de fricción por calor" }
        ]
    },
    {
        id: "T12_S17",
        section_num: 4,
        source_text_es: "El sistema antibloqueo ABS (Antilock Braking System) detecta el instante en que una o varias ruedas van a bloquearse durante una frenada enérgica y modula electrónicamente la presión hidráulica, impidiendo el patinaje para permitir que el conductor mantenga en todo momento el control de la dirección.",
        translation_ru: "Антиблокировочная система ABS (Antilock Braking System) определяет момент, когда одно или несколько колес собираются заблокироваться при энергичном торможении, и электронно модулирует гидравлическое давление, предотвращая скольжение юзом, что позволяет водителю постоянно сохранять контроль над рулевым управлением.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto con sigla técnica ('El sistema antibloqueo ABS') + Verbos coordinados en presente ('detecta...', 'modula...', 'impide...') + Cláusula final primordial ('para permitir que el conductor mantenga... el control de la dirección')",
            deontic_modality: "Definición técnica funcional y ventaja de seguridad activa",
            modality_markers: ["impide el patinaje", "permite mantener en todo momento el control"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "El ABS no acorta milagrosamente la frenada en todas las superficies (en grava suelta puede alargarla), su fin clave es dirigir el vehículo.",
            legal_consequences: "Permite esquivar un obstáculo mientras se frena a fondo con la máxima potencia disponible."
        },
        key_vocabulary: [
            { term_es: "sistema ABS", term_ru: "система АБС (антиблокировочная)", context: "asistencia activa de frenado" },
            { term_es: "bloqueo de ruedas", term_ru: "блокировка колес (юз)", context: "pérdida de giro que anula la dirección" },
            { term_es: "control direccional", term_ru: "направленный контроль / управляемость", context: "capacidad de guiar el coche girando volante" },
            { term_es: "modulación de presión", term_ru: "пульсация / модуляция давления", context: "apertura y cierre de válvulas mil veces por segundo" }
        ]
    },
    {
        id: "T12_S18",
        section_num: 4,
        source_text_es: "Al realizar una frenada de emergencia con un vehículo dotado de ABS sobre calzada mojada o resbaladiza, el pedal de freno vibra y trepida fuertemente bajo el pie, debiendo el conductor mantener la máxima presión pisando a fondo y de forma continua sin soltar jamás el pedal ni bombear.",
        translation_ru: "При выполнении экстренного торможения на автомобиле с АБС на мокрой или скользкой дороге педаль тормоза сильно вибрирует и бьет под ногой; водитель обязан сохранять максимальное давление, нажимая до упора и непрерывно, ни в коем случае не отпуская педаль и не накачивая её.",
        linguistic_breakdown: {
            syntax_pattern: "Construcción temporal ('Al realizar una frenada...') + Oración principal con síntoma físico ('el pedal de freno vibra...') + Deóntico imperativo ('debiendo el conductor mantener la máxima presión pisando a fondo...') + Prohibición expresa ('sin soltar jamás el pedal ni bombear')",
            deontic_modality: "Mandato de técnica obligatoria ante frenada de emergencia",
            modality_markers: ["debiendo mantener la máxima presión", "pisando a fondo y de forma continua", "sin soltar jamás"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "La vibración es la prueba del correcto funcionamiento del sistema, no un fallo ni rotura.",
            legal_consequences: "Soltar el pedal por asustarse ante la vibración alarga la frenada provocando el impacto contra el obstáculo."
        },
        key_vocabulary: [
            { term_es: "vibración / trepidación en el pedal", term_ru: "вибрация / пульсация в педали", context: "reacción física normal del ABS" },
            { term_es: "frenar a fondo", term_ru: "тормозить «в пол»", context: "máxima fuerza sobre el pedal" },
            { term_es: "no bombear", term_ru: "не накачивать педаль прерывисто", context: "regla de oro con ABS: pisar firme y continuo" },
            { term_es: "frenada de emergencia", term_ru: "экстренное торможение", context: "maniobra evasiva de detención inmediata" }
        ]
    },

    // Section 5: Neumáticos: dimensiones, desgaste y límite legal 1,6 mm (S19-S22)
    {
        id: "T12_S19",
        section_num: 5,
        source_text_es: "Los neumáticos de los turismos y vehículos asimilados deben presentar obligatoriamente una profundidad mínima en el dibujo de las ranuras principales de la banda de rodadura de al menos 1,6 milímetros para garantizar la evacuación de agua y la adherencia legal.",
        translation_ru: "Шины легковых автомобилей и приравненных к ним транспортных средств в обязательном порядке должны иметь минимальную глубину рисунка в основных канавках протектора не менее 1,6 миллиметра для обеспечения отвода воды и законного сцепления.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('Los neumáticos de los turismos...') + Perífrasis de obligación legal ('deben presentar obligatoriamente') + Cifra cuantitativa exacta ('al menos 1,6 milímetros') + Complemento de finalidad técnica ('para garantizar...')",
            deontic_modality: "Obligación reglamentaria de cota métrica mínima",
            modality_markers: ["deben presentar obligatoriamente", "al menos 1,6 milímetros"],
            target_subjects: ["conductores", "titulares"],
            conditions_and_exceptions: "En vehículos pesados (camiones/autobuses > 3500 kg) el límite es que se mantenga el dibujo en toda la superficie, pero en turismos la cifra tajante es 1,6 mm.",
            legal_consequences: "Infracción grave sancionada con multa e inmovilización del vehículo por carecer de condiciones de seguridad."
        },
        key_vocabulary: [
            { term_es: "1,6 milímetros (1,6 mm)", term_ru: "1,6 миллиметра", context: "límite mínimo legal de dibujo en turismos" },
            { term_es: "banda de rodadura", term_ru: "протектор / беговая дорожка шины", context: "superficie de caucho en contacto con el suelo" },
            { term_es: "ranuras principales", term_ru: "основные канавки протектора", context: "canales longitudinales para evacuar agua" },
            { term_es: "aquaplaning", term_ru: "аквапланирование", context: "pérdida total de contacto por cuña de agua" }
        ]
    },
    {
        id: "T12_S20",
        section_num: 5,
        source_text_es: "Los neumáticos incorporan en el fondo de sus ranuras unos tacos testigos de desgaste denominados TWI (Tread Wear Indicators); cuando la superficie de la banda de rodadura se desgasta hasta quedar enrasada y al mismo nivel que dichos resaltes, el neumático ha alcanzado el límite de 1,6 mm y debe sustituirse de inmediato.",
        translation_ru: "Шины содержат на дне канавок выступы-индикаторы износа, называемые TWI (Tread Wear Indicators); когда поверхность протектора изнашивается настолько, что сравнивается и оказывается на одном уровне с этими выступами, шина достигла предела 1,6 мм и подлежит немедленной замене.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto técnico ('Los neumáticos') + Verbo de dotación ('incorporan en el fondo...') + Cláusula temporal de detección ('cuando la superficie... se desgasta hasta quedar enrasada...') + Conclusión deóntica ('ha alcanzado el límite... y debe sustituirse de inmediato')",
            deontic_modality: "Criterio visual obligatorio de reemplazo",
            modality_markers: ["quedar enrasada al mismo nivel", "debe sustituirse de inmediato"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Suelen indicarse en el hombro del neumático con las letras 'TWI' o el logotipo de la marca.",
            legal_consequences: "Circular con los testigos enrasados es sancionable de forma inmediata en controles de la Guardia Civil."
        },
        key_vocabulary: [
            { term_es: "testigos de desgaste (TWI)", term_ru: "индикаторы износа протектора (TWI)", context: "tacos de 1,6 mm en el fondo de la ranura" },
            { term_es: "enrasado", term_ru: "сравнявшийся заподлицо / на одном уровне", context: "contacto visual entre taco y superficie" },
            { term_es: "sustitución inmediata", term_ru: "немедленная замена", context: "mandato tras alcanzar el límite" },
            { term_es: "inspección visual", term_ru: "визуальный осмотр", context: "método del conductor para comprobar desgaste" }
        ]
    },
    {
        id: "T12_S21",
        section_num: 5,
        source_text_es: "Está terminantemente prohibido circular con neumáticos que presenten deformaciones anormales, abultamientos o ampollas en los flancos, roturas o grietas profundas que dejen al descubierto las capas internas o lonas de la carcasa, independientemente de que conserven suficiente profundidad de dibujo.",
        translation_ru: "Категорически запрещено двигаться на шинах с аномальными деформациями, вздутиями («грыжами») на боковинах, разрывами или глубокими трещинами, обнажающими внутренние слои корда каркаса, независимо от того, сохраняют ли они достаточную глубину рисунка протектора.",
        linguistic_breakdown: {
            syntax_pattern: "Fórmula prohibitiva rotunda ('Está terminantemente prohibido circular...') + Relativa de causística ('que presenten deformaciones, abultamientos o ampollas...') + Concesiva de desestimación ('independientemente de que conserven suficiente dibujo')",
            deontic_modality: "Prohibición categórica por riesgo estructural",
            modality_markers: ["terminantemente prohibido", "independientemente de que conserven"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Un 'huevo' o ampolla en el flanco tras un golpe contra un bordillo inutiliza la rueda al instante.",
            legal_consequences: "Peligro inminente de reventón violento a alta velocidad con pérdida de control y vuelco."
        },
        key_vocabulary: [
            { term_es: "abultamiento / ampolla ('huevo')", term_ru: "вздутие / «грыжа» на боковине", context: "rotura interna de las lonas de la carcasa" },
            { term_es: "flancos laterales", term_ru: "боковины шины", context: "zona vertical entre banda y llanta" },
            { term_es: "lonas de la carcasa", term_ru: "нити корда каркаса", context: "estructura textil o metálica interna" },
            { term_es: "reventón", term_ru: "разрыв шины на ходу", context: "despresurización explosiva" }
        ]
    },
    {
        id: "T12_S22",
        section_num: 5,
        source_text_es: "En un mismo eje del vehículo es preceptivo que los dos neumáticos montados compartan idéntico tipo de estructura (ambos radiales o ambos diagonales) y las mismas dimensiones y características técnicas, no estando permitido mezclar estructuras diferentes en las ruedas de un mismo eje.",
        translation_ru: "На одной оси транспортного средства обязательно, чтобы обе установленные шины имели одинаковый тип конструкции (обе радиальные или обе диагональные), а также одинаковые размеры и технические характеристики; запрещается смешивать шины разной конструкции на колесах одной оси.",
        linguistic_breakdown: {
            syntax_pattern: "Sintagma locativo ('En un mismo eje') + Verbo con adjetivo deóntico ('es preceptivo que los dos neumáticos montados compartan...') + Especificación técnica ('idéntico tipo de estructura, dimensiones...') + Prohibición final explícita ('no estando permitido mezclar estructuras diferentes')",
            deontic_modality: "Obligación de homologación simétrica por eje",
            modality_markers: ["es preceptivo", "no estando permitido mezclar"],
            target_subjects: ["conductores", "titulares"],
            conditions_and_exceptions: "Pueden ser de distinta marca o fecha de fabricación, pero deben coincidir estrictamente en medidas, índices de carga, velocidad y estructura radial.",
            legal_consequences: "Comportamiento dinámico asimétrico, rechazo directo en la ITV y riesgo de desestabilización en frenada."
        },
        key_vocabulary: [
            { term_es: "mismo eje", term_ru: "одна и та же ось (передняя или задняя)", context: "ámbito de simetría obligatoria" },
            { term_es: "neumáticos radiales", term_ru: "радиальные шины", context: "estructura estándar moderna (indicada con la letra R)" },
            { term_es: "estructura del neumático", term_ru: "конструкция каркаса шины", context: "orientación de las capas de cuerda" },
            { term_es: "índice de carga y velocidad", term_ru: "индексы нагрузки и скорости", context: "parámetros técnicos obligatorios mínimos" }
        ]
    },

    // Section 6: Presión de inflado: verificación en frío y anomalías (S23-S26)
    {
        id: "T12_S23",
        section_num: 6,
        source_text_es: "La presión de inflado de los neumáticos debe comprobarse periódicamente (al menos una vez al mes y antes de iniciar un viaje largo), realizándose siempre con el neumático frío o tras haber recorrido menos de 3 kilómetros a velocidad reducida.",
        translation_ru: "Давление в шинах необходимо проверять периодически (как минимум один раз в месяц и перед отправлением в дальнюю поездку), производя замер обязательно на холодных шинах или после пробега менее 3 километров с небольшой скоростью.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('La presión de inflado') + Perífrasis de obligación ('debe comprobarse periódicamente') + Periodicidad temporal ('al menos una vez al mes') + Circunstancial modal de condición inmutable ('realizándose siempre con el neumático frío')",
            deontic_modality: "Prescripción de mantenimiento periódico sistemático",
            modality_markers: ["debe comprobarse", "al menos una vez al mes", "realizándose siempre en frío"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Al rodar, la fricción calienta el aire interior expandiéndolo y arrojando una cifra falsamente elevada.",
            legal_consequences: "Medir en caliente e interpretar erróneamente la presión conduce a circular desinflado."
        },
        key_vocabulary: [
            { term_es: "presión en frío", term_ru: "давление на холодную", context: "condición técnica obligatoria de medición" },
            { term_es: "una vez al mes", term_ru: "раз в месяц", context: "frecuencia recomendada de comprobación" },
            { term_es: "dilatación del aire", term_ru: "тепловое расширение воздуха", context: "fenómeno físico al calentar la goma rodando" },
            { term_es: "manómetro", term_ru: "манометр", context: "aparato de verificación de presión en bares o psi" }
        ]
    },
    {
        id: "T12_S24",
        section_num: 6,
        source_text_es: "Si por fuerza mayor se comprueba la presión con los neumáticos calientes y el manómetro marca un valor superior al recomendado por el fabricante, nunca se debe retirar aire ni desinflar el neumático, ya que ese aumento es un efecto térmico previsto y al enfriarse quedaría peligrosamente bajo de presión.",
        translation_ru: "Если в силу обстоятельств давление проверяется на горячих шинах и манометр показывает значение выше рекомендованного производителем, ни в коем случае нельзя спускать воздух из шины, так как это повышение является расчетным тепловым эффектом, и при остывании давление окажется опасно низким.",
        linguistic_breakdown: {
            syntax_pattern: "Condición hipotética forzosa ('Si por fuerza mayor se comprueba en caliente...') + Prohibición rotunda con adverbio temporal absoluto ('nunca se debe retirar aire ni desinflar...') + Causal explicativa técnica ('ya que ese aumento es un efecto térmico previsto...')",
            deontic_modality: "Prohibición categórica de manipulación errónea",
            modality_markers: ["nunca se debe retirar aire", "efecto térmico previsto"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Si en caliente marca la presión recomendada en frío, en realidad el neumático está desinflado y le falta aire.",
            legal_consequences: "Desinflar en caliente provoca que al reposar la rueda quede desinflada, con riesgo de desllantado."
        },
        key_vocabulary: [
            { term_es: "neumático caliente", term_ru: "горячая шина", context: "goma tras rodar en carretera" },
            { term_es: "no retirar aire jamás", term_ru: "никогда не спускать воздух", context: "trampa clásica DGT" },
            { term_es: "presión insuficiente oculta", term_ru: "скрытое недостаточное давление", context: "consecuencia de desinflar en caliente" },
            { term_es: "bares / psi", term_ru: "бары / фунты на кв. дюйм", context: "unidades de presión de inflado" }
        ]
    },
    {
        id: "T12_S25",
        section_num: 6,
        source_text_es: "Circular con una presión de inflado inferior a la recomendada por el fabricante provoca un desgaste acelerado y prematuro en los bordes u hombros exteriores de la banda de rodadura, eleva sustancialmente el consumo de carburante, incrementa el riesgo de aquaplaning y sobrecalienta la carcasa facilitando el reventón.",
        translation_ru: "Движение с давлением в шинах ниже рекомендованного производителем вызывает ускоренный и преждевременный износ краев (плечевых зон) протектора, существенно повышает расход топлива, увеличивает риск аквапланирования и перегревает каркас, провоцируя разрыв шины.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto sustantivado de acción ('Circular con una presión inferior...') + Verbo activo múltiple ('provoca un desgaste...', 'eleva...', 'incrementa...', 'sobrecalienta...') + Enumeración coordinada de consecuencias mecánicas y dinámicas",
            deontic_modality: "Advertencia técnica imperativa",
            modality_markers: ["presión inferior a la recomendada", "desgaste en los bordes u hombros"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Es el error más común y más peligroso en el mantenimiento de neumáticos.",
            legal_consequences: "Destrucción de la goma, mayor gasto en combustible y pérdida de estabilidad en curva."
        },
        key_vocabulary: [
            { term_es: "presión baja / insuficiente", term_ru: "низкое / недостаточное давление", context: "rueda desinflada" },
            { term_es: "hombros del neumático", term_ru: "плечевые зоны / края протектора", context: "zona donde se apoya al faltar aire" },
            { term_es: "mayor consumo de combustible", term_ru: "повышенный расход топлива", context: "mayor resistencia a la rodadura" },
            { term_es: "sobrecalentamiento de la goma", term_ru: "перегрев резины", context: "flexión excesiva que provoca desprendimiento" }
        ]
    },
    {
        id: "T12_S26",
        section_num: 6,
        source_text_es: "Circular con una presión de inflado superior a la estipulada desgasta preferentemente la franja central de la banda de rodadura, merma la superficie de contacto disminuyendo la adherencia, torna la suspensión más rígida e incómoda y hace que los neumáticos absorban con mayor aspereza las irregularidades del pavimento.",
        translation_ru: "Движение с давлением в шинах выше установленного изнашивает преимущественно центральную полосу протектора, уменьшает площадь пятна контакта со снижением сцепления, делает подвеску более жесткой и некомфортной и заставляет шины грубее воспринимать неровности дороги.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('Circular con una presión superior...') + Verbos de efecto ('desgasta...', 'merma...', 'torna...', 'hace...') + Localización del desgaste ('la franja central de la banda de rodadura')",
            deontic_modality: "Advertencia técnica sobre exceso de presión",
            modality_markers: ["presión superior a la estipulada", "desgasta la franja central", "merma la adherencia"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Solo se debe subir la presión cuando el coche viaje a plena carga según la tabla del fabricante.",
            legal_consequences: "Pérdida de agarre en frenadas y en curvas, alargando la distancia de detención."
        },
        key_vocabulary: [
            { term_es: "presión excesiva / alta", term_ru: "избыточное / высокое давление", context: "neumático sobreinflado" },
            { term_es: "centro de la banda de rodadura", term_ru: "центр беговой дорожки протектора", context: "zona de desgaste por exceso de aire" },
            { term_es: "superficie de contacto", term_ru: "пятно контакта шины с дорогой", context: "área de caucho apoyada en el asfalto" },
            { term_es: "menor adherencia", term_ru: "ухудшение сцепления", context: "consecuencia directa del abombamiento central" }
        ]
    },

    // Section 7: Rueda de repuesto, galleta y kit de reparación (S27-S29)
    {
        id: "T12_S27",
        section_num: 7,
        source_text_es: "Los turismos están obligados a llevar como dotación reglamentaria: una rueda de repuesto completa con las herramientas para su cambio, o bien una rueda de uso temporal de emergencia ('rueda de galleta'), o bien un sistema alternativo homologado de reparación de pinchazos dotado de compresor.",
        translation_ru: "Легковые автомобили обязаны иметь в качестве обязательного штатного оснащения: либо полноразмерное запасное колесо с инструментом для его замены, либо колесо временного (аварийного) использования («докатку»), либо омологированную альтернативную систему ремонта проколов с компрессором.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('Los turismos') + Perífrasis obligatoria ('están obligados a llevar como dotación') + Disyunción de tres alternativas homologadas excluyentes ('o bien... o bien... o bien...')",
            deontic_modality: "Obligación de equipamiento con alternativas tasadas",
            modality_markers: ["están obligados a llevar", "o bien rueda completa", "o bien rueda temporal", "o bien sistema alternativo"],
            target_subjects: ["conductores", "titulares"],
            conditions_and_exceptions: "Disponer de una de las tres opciones exime de llevar las otras dos.",
            legal_consequences: "Circular sin ninguna de las tres alternativas reglamentarias es sancionable en carretera."
        },
        key_vocabulary: [
            { term_es: "dotación reglamentaria", term_ru: "обязательное нормативное оснащение", context: "elementos que exige la ley a bordo" },
            { term_es: "rueda de repuesto completa", term_ru: "полноразмерное запасное колесо", context: "rueda normal idéntica a las puestas" },
            { term_es: "rueda de uso temporal ('galleta')", term_ru: "колесо временного использования («докатка»)", context: "neumático estrecho de emergencia" },
            { term_es: "kit antipinchazos", term_ru: "ремкомплект от проколов", context: "espuma sellante con compresor de 12V" }
        ]
    },
    {
        id: "T12_S28",
        section_num: 7,
        source_text_es: "La rueda de repuesto de uso temporal o de emergencia ('rueda de galleta') impone limitaciones técnicas estrictas: no se debe superar la velocidad máxima estampada en su lateral (habitualmente 80 km/h) y debe emplearse únicamente durante el recorrido indispensable para llegar al taller más próximo.",
        translation_ru: "Запасное колесо временного или аварийного использования («докатка») накладывает строгие технические ограничения: запрещается превышать максимальную скорость, нанесенную на его боковине (обычно 80 км/ч), и оно должно использоваться исключительно на протяжении минимально необходимого пути до ближайшей мастерской.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('La rueda de repuesto temporal') + Verbo activo ('impone limitaciones estrictas') + Prohibición de velocidad ('no se debe superar...') + Obligación de itinerario restrictivo ('debe emplearse únicamente durante el recorrido indispensable')",
            deontic_modality: "Limitación técnico-legal de uso excepcional",
            modality_markers: ["no se debe superar", "habitualmente 80 km/h", "únicamente durante el recorrido indispensable"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "No está permitida para circular de forma indefinida ni para realizar viajes normales.",
            legal_consequences: "Superar los 80 km/h con rueda de galleta genera inestabilidad severa y peligro de desintegración."
        },
        key_vocabulary: [
            { term_es: "rueda de galleta", term_ru: "«докатка» / временная запаска", context: "neumático auxiliar reducido" },
            { term_es: "límite de 80 km/h", term_ru: "лимит скорости 80 км/ч", context: "velocidad máxima permitida con galleta" },
            { term_es: "recorrido indispensable", term_ru: "необходимый пробег до сервиса", context: "distancia mínima para reparar la rueda original" },
            { term_es: "llanta estrecha", term_ru: "узкий диск", context: "menor anchura que merma la estabilidad" }
        ]
    },
    {
        id: "T12_S29",
        section_num: 7,
        source_text_es: "Si el automóvil va provisto de una rueda de repuesto convencional idéntica a las montadas, se aconseja mantenerla inflada a la presión más alta de las recomendadas por el fabricante para el vehículo a plena carga, ajustándola a la baja al momento de instalarla si fuera necesario.",
        translation_ru: "Если автомобиль укомплектован обычной полноразмерной запаской, идентичной установленным колесам, рекомендуется поддерживать в ней давление на самом высоком уровне из рекомендованных производителем для движения с полной загрузкой, при необходимости стравливая его при установке.",
        linguistic_breakdown: {
            syntax_pattern: "Condición inicial ('Si el automóvil va provisto de...') + Recomendación técnica directiva ('se aconseja mantenerla inflada...') + Cota de presión óptima ('a la presión más alta recomendada para plena carga')",
            deontic_modality: "Recomendación técnica preventiva",
            modality_markers: ["se aconseja mantenerla inflada", "la presión más alta de las recomendadas"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Si se infla a presión baja y luego se monta con el coche cargado, faltará aire y no se podrá inflar en mitad de la vía.",
            legal_consequences: "Tener la rueda de repuesto desinflada inutiliza su función de auxilio ante un pinchazo."
        },
        key_vocabulary: [
            { term_es: "presión más alta", term_ru: "наивысшее давление из таблицы", context: "nivel de inflado ideal de la rueda de repuesto" },
            { term_es: "plena carga", term_ru: "полная загрузка (все пассажиры и багаж)", context: "situación de máxima exigencia de presión" },
            { term_es: "rueda convencional", term_ru: "обычное полноразмерное колесо", context: "mismo diámetro y anchura de banda" },
            { term_es: "deshinchada / desinflada", term_ru: "спущенная", context: "inutilidad por abandono de mantenimiento" }
        ]
    },

    // Section 8: Actuación ante reventón y cadenas de nieve (S30-S32)
    {
        id: "T12_S30",
        section_num: 8,
        source_text_es: "Ante el reventón súbito de un neumático a velocidad de crucero, el conductor debe sujetar firmemente el volante con ambas manos para contrarrestar la desviación y mantener la trayectoria, levantar suavemente el pie del acelerador y evitar frenar de forma brusca o violenta.",
        translation_ru: "При внезапном разрыве шины на крейсерской скорости водитель обязан крепко удерживать рулевое колесо обеими руками, чтобы парировать увод и сохранить прямолинейную траекторию, плавно убрать ногу с педали газа и избегать резкого или сильного торможения.",
        linguistic_breakdown: {
            syntax_pattern: "Situación crítica ('Ante el reventón súbito...') + Obligaciones de control psicomotor ('debe sujetar firmemente el volante con ambas manos...', 'levantar suavemente el pie...') + Prohibición de maniobra lesiva ('evitar frenar de forma brusca')",
            deontic_modality: "Mandato imperativo de maniobra de emergencia",
            modality_markers: ["debe sujetar firmemente", "ambas manos", "evitar frenar de forma brusca"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Frenar a fondo con una rueda destrozada desestabiliza el eje provocando el vuelco inmediato del vehículo.",
            legal_consequences: "Mantener la calma y decelerar por inercia permite detener el coche en el arcén sin perder la trayectoria."
        },
        key_vocabulary: [
            { term_es: "reventón en marcha", term_ru: "разрыв шины на ходу", context: "pérdida súbita del neumático" },
            { term_es: "sujetar con firmeza el volante", term_ru: "крепко держать руль", context: "acción inmediata con las dos manos" },
            { term_es: "no frenar bruscamente", term_ru: "не тормозить резко", context: "prohibición vital para no volcar" },
            { term_es: "decelerar por inercia / motor", term_ru: "замедление накатом / двигателем", context: "reducción segura de velocidad" }
        ]
    },
    {
        id: "T12_S31",
        section_num: 8,
        source_text_es: "Cuando por condiciones meteorológicas adversas o señalización específica (señal R-412) sea obligatorio el uso de cadenas para nieve u otros dispositivos antideslizantes autorizados, estos deben instalarse obligatoriamente al menos en las ruedas motrices del vehículo.",
        translation_ru: "Когда из-за неблагоприятных погодных условий или специального знака (знак R-412) обязательно использование цепей противоскольжения или других разрешенных противобуксовочных устройств, они должны в обязательном порядке устанавливаться как минимум на ведущие колеса транспортного средства.",
        linguistic_breakdown: {
            syntax_pattern: "Condición normativa ('Cuando sea obligatorio...') + Sujeto ('cadenas u otros dispositivos') + Perífrasis de obligación legal ('deben instalarse obligatoriamente') + Restricción técnica de eje ('al menos en las ruedas motrices')",
            deontic_modality: "Obligación reglamentaria de emplazamiento técnico",
            modality_markers: ["deben instalarse obligatoriamente", "al menos en las ruedas motrices"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Si se dispone de cuatro cadenas, pueden instalarse en todas las ruedas, pero la ley exige como mínimo las motrices.",
            legal_consequences: "Prohibición de continuar la marcha por los agentes de tráfico si no se colocan en el eje motriz."
        },
        key_vocabulary: [
            { term_es: "ruedas motrices", term_ru: "ведущие колеса", context: "ruedas que reciben la fuerza y tracción del motor" },
            { term_es: "cadenas para nieve", term_ru: "цепи противоскольжения", context: "dispositivos metálicos o textiles para hielo y nieve" },
            { term_es: "señal R-412", term_ru: "знак R-412 (обязательные цепи)", context: "disco azul con neumático encadenado" },
            { term_es: "al menos", term_ru: "как минимум / не менее чем", context: "requisito legal mínimo" }
        ]
    },
    {
        id: "T12_S32",
        section_num: 8,
        source_text_es: "En un automóvil con configuración de tracción delantera las cadenas deben instalarse en las ruedas del eje delantero, mientras que en un vehículo con propulsión trasera deben colocarse en las ruedas del eje trasero.",
        translation_ru: "На автомобиле с передним приводом цепи должны устанавливаться на колеса передней оси, в то время как на автомобиле с задним приводом они должны устанавливаться на колеса задней оси.",
        linguistic_breakdown: {
            syntax_pattern: "Oración coordinada adversativa que distingue tracción ('En un automóvil con tracción delantera... en las ruedas delanteras') frente a propulsión ('mientras que con propulsión trasera... en las traseras')",
            deontic_modality: "Prescripción de correspondencia mecánica",
            modality_markers: ["deben instalarse", "deben colocarse"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "En tracción total 4x4 permanente, consultar el manual del vehículo para saber el eje preferente si solo hay un par de cadenas.",
            legal_consequences: "Montar las cadenas en ruedas no motrices deja al vehículo sin tracción e incapaz de avanzar en nieve."
        },
        key_vocabulary: [
            { term_es: "tracción delantera", term_ru: "передний привод", context: "motor mueve ruedas anteriores" },
            { term_es: "propulsión trasera", term_ru: "задний привод", context: "motor mueve ruedas posteriores" },
            { term_es: "tracción total (4x4)", term_ru: "полный привод (4x4)", context: "fuerza repartida a las cuatro ruedas" },
            { term_es: "eje motriz", term_ru: "ведущая ось", context: "eje receptor del par motor" }
        ]
    },

    // Section 9: Sistema eléctrico, batería y bornes (S33-S35)
    {
        id: "T12_S33",
        section_num: 9,
        source_text_es: "La batería almacena energía química para suministrar electricidad al motor de arranque y a los sistemas auxiliares cuando el motor térmico está apagado, siendo el alternador el encargado de recargarla continuamente y abastecer la demanda eléctrica del vehículo mientras el motor permanece en marcha.",
        translation_ru: "Аккумуляторная батарея накапливает химическую энергию для подачи электричества на стартер и вспомогательные системы при выключенном двигателе внутреннего сгорания, тогда как генератор (альтернатор) отвечает за её непрерывную подзарядку и обеспечение всех электрических потребителей автомобиля во время работы двигателя.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('La batería') + Función ('almacena energía... para suministrar...') + Cláusula copulativa explicativa del alternador ('siendo el alternador el encargado de recargarla...')",
            deontic_modality: "Definición técnica y funcional",
            modality_markers: ["el alternador es el encargado", "mientras el motor permanece en marcha"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Si se enciende el testigo de batería en marcha, el alternador ha dejado de generar corriente.",
            legal_consequences: "El vehículo funcionará solo hasta agotar la carga residual de la batería y se detendrá."
        },
        key_vocabulary: [
            { term_es: "batería del vehículo", term_ru: "автомобильный аккумулятор", context: "acumulador eléctrico de 12V" },
            { term_es: "alternador", term_ru: "генератор переменного тока", context: "aparato que produce electricidad en marcha" },
            { term_es: "motor de arranque", term_ru: "стартер", context: "motor eléctrico potente para encender el motor térmico" },
            { term_es: "testigo de batería (rojo)", term_ru: "красный индикатор аккумулятора", context: "aviso de fallo del alternador" }
        ]
    },
    {
        id: "T12_S34",
        section_num: 9,
        source_text_es: "En las baterías con mantenimiento que requieran reponer el nivel de electrolito en los vasos, se debe añadir exclusivamente agua destilada hasta cubrir las placas de plomo, no debiendo agregarse jamás ácido sulfúrico porque este no se evapora.",
        translation_ru: "В обслуживаемых аккумуляторах, требующих долива электролита в банки, следует добавлять исключительно дистиллированную воду до покрытия свинцовых пластин, и ни в коем случае нельзя добавлять серную кислоту, поскольку кислота не испаряется.",
        linguistic_breakdown: {
            syntax_pattern: "Condición previa ('En las baterías con mantenimiento...') + Mandato de exclusividad ('se debe añadir exclusivamente agua destilada...') + Prohibición categórica absoluta ('no debiendo agregarse jamás ácido sulfúrico') + Justificación físico-química ('porque este no se evapora')",
            deontic_modality: "Obligación de procedimiento con prohibición rotunda",
            modality_markers: ["exclusivamente agua destilada", "no debiendo agregarse jamás"],
            target_subjects: ["conductores", "mantenimiento"],
            conditions_and_exceptions: "Las baterías modernas 'sin mantenimiento' van selladas y no admiten adición de líquidos.",
            legal_consequences: "Añadir ácido sulfúrico altera la concentración del electrolito, destruye las placas y arruina la batería."
        },
        key_vocabulary: [
            { term_es: "agua destilada", term_ru: "дистиллированная вода", context: "único líquido permitido para rellenar batería" },
            { term_es: "ácido sulfúrico", term_ru: "серная кислота", context: "componente que jamás se evapora ni debe añadirse" },
            { term_es: "placas de plomo", term_ru: "свинцовые пластины", context: "elementos activos sumergidos en electrolito" },
            { term_es: "batería sin mantenimiento", term_ru: "необслуживаемый аккумулятор", context: "batería sellada sin tapones" }
        ]
    },
    {
        id: "T12_S35",
        section_num: 9,
        source_text_es: "Los bornes metálicos de la batería deben mantenerse bien apretados, limpios de suciedad y protegidos con una ligera capa de vaselina o grasa neutra para evitar la sulfatación y asegurar un contacto eléctrico óptimo.",
        translation_ru: "Металлические клеммы аккумулятора должны содержаться надежно затянутыми, чистыми от грязи и защищенными тонким слоем вазелина или нейтральной смазки для предотвращения сульфатации и обеспечения надежного электрического контакта.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('Los bornes metálicos') + Deóntico ('deben mantenerse bien apretados, limpios... y protegidos...') + Finalidad preventiva ('para evitar la sulfatación y asegurar...')",
            deontic_modality: "Obligación de mantenimiento preventivo eléctrico",
            modality_markers: ["deben mantenerse bien apretados", "para evitar la sulfatación"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "El polvillo blanco azulado es síntoma de sulfatación y resistencia al paso de corriente.",
            legal_consequences: "Bornes flojos o sulfatados impiden el arranque del coche o provocan falsos fallos eléctricos."
        },
        key_vocabulary: [
            { term_es: "bornes de la batería", term_ru: "клеммы аккумулятора (плюс и минус)", context: "polos de conexión eléctrica" },
            { term_es: "sulfatación", term_ru: "сульфатация", context: "corrosión blanca que aísla los bornes" },
            { term_es: "vaselina / grasa neutra", term_ru: "технический вазелин / нейтральная смазка", context: "protector anticorrosión para los polos" },
            { term_es: "mal contacto", term_ru: "плохой контакт", context: "causa frecuente de fallo de arranque" }
        ]
    },

    // Section 10: Sistema de escape, humos y amortiguadores (S36-S38)
    {
        id: "T12_S36",
        section_num: 10,
        source_text_es: "La salida continua de humo espeso de color azulado o blanco-azulado por el tubo de escape con el motor a temperatura normal de régimen denota que el motor está quemando aceite lubricante en las cámaras de combustión debido al desgaste de segmentos o guías de válvula.",
        translation_ru: "Постоянный выход густого дыма голубоватого или сизого цвета из выхлопной трубы при прогретом до нормальной рабочей температуры двигателе указывает на то, что двигатель сжигает моторное масло в камерах сгорания из-за износа поршневых колец или направляющих клапанов.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto sintomático ('La salida continua de humo espeso azulado...') + Circunstancial de régimen térmico ('con el motor a temperatura normal') + Verbo de diagnóstico inequívoco ('denota que el motor está quemando aceite...') + Causa mecánica",
            deontic_modality: "Principio diagnóstico técnico",
            modality_markers: ["salida continua de humo azulado", "denota que está quemando aceite"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Un leve humo blanco en frío durante el invierno es simple condensación de vapor de agua y es completamente normal.",
            legal_consequences: "Emisión de partículas contaminantes graves, consumo masivo de aceite y rechazo en ITV."
        },
        key_vocabulary: [
            { term_es: "humo azulado / blanco-azulado", term_ru: "сизый / синеватый дым", context: "síntoma inconfundible de quemar aceite" },
            { term_es: "tubo de escape", term_ru: "выхлопная труба", context: "conducto de salida de gases quemados" },
            { term_es: "segmentos de pistón", term_ru: "поршневые кольца", context: "aros que sellan el cilindro contra el aceite" },
            { term_es: "condensación en frío", term_ru: "конденсат на холодную", context: "vapor blanco inocuo al arrancar en invierno" }
        ]
    },
    {
        id: "T12_S37",
        section_num: 10,
        source_text_es: "La emisión acusada de humo negro por el tubo de escape al acelerar indica una combustión incompleta del carburante originada habitualmente por una mezcla excesivamente rica o por un filtro de aire sucio u obstruido que impide la entrada de aire suficiente al motor.",
        translation_ru: "Заметный выброс черного дыма из выхлопной трубы при разгоне указывает на неполное сгорание топлива, вызванное обычно переобогащенной смесью или грязным/засоренным воздушным фильтром, препятствующим поступлению достаточного объема воздуха в двигатель.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('La emisión de humo negro...') + Verbo diagnóstico ('indica una combustión incompleta...') + Causa primordial ('originada habitualmente por una mezcla excesivamente rica o filtro sucio...')",
            deontic_modality: "Principio diagnóstico técnico de combustión",
            modality_markers: ["humo negro al acelerar", "combustión incompleta", "filtro de aire sucio"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "En motores diésel suele ocurrir además por inyectores defectuosos o válvula EGR carbonizada.",
            legal_consequences: "Elevada contaminación por hollín, pérdida de potencia y suspensión de la ITV por opacidad de humos."
        },
        key_vocabulary: [
            { term_es: "humo negro", term_ru: "черный дым", context: "exceso de combustible / falta de aire" },
            { term_es: "filtro de aire sucio", term_ru: "грязный воздушный фильтр", context: "causa común de humo negro y mayor consumo" },
            { term_es: "combustión incompleta", term_ru: "неполное сгорание", context: "falta de oxígeno para quemar el combustible" },
            { term_es: "mezcla rica", term_ru: "богатая смесь", context: "demasiada gasolina/diésel en proporción al aire" }
        ]
    },
    {
        id: "T12_S38",
        section_num: 10,
        source_text_es: "Unos amortiguadores en mal estado o desgastados aumentan la distancia de frenado hasta en un 50%, provocan un balanceo y cabeceo peligroso de la carrocería en curvas y frenadas, deslumbran de noche a otros conductores por oscilaciones en el haz de los faros y producen un desgaste irregular a parches en la banda de rodadura de los neumáticos.",
        translation_ru: "Неисправные или изношенные амортизаторы увеличивают тормозной путь на величину до 50%, вызывают опасный крен и клевки кузова в поворотах и при торможении, ослепляют ночью других водителей из-за колебаний светового пучка фар и приводят к неравномерному пятнистому износу протектора шин.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('Unos amortiguadores en mal estado') + Serie de verbos lesivos coordinados ('aumentan la distancia...', 'provocan balanceo...', 'deslumbran de noche...', 'producen desgaste irregular a parches...')",
            deontic_modality: "Advertencia técnico-legal sobre elemento de seguridad crítica",
            modality_markers: ["aumentan la distancia de frenado hasta un 50%", "desgaste irregular a parches"],
            target_subjects: ["conductores"],
            conditions_and_exceptions: "Los amortiguadores se degradan gradualmente de modo que el conductor se acostumbra a su mal estado sin percibir el grave peligro.",
            legal_consequences: "Pérdida de adherencia, mayor fatiga del conductor y rechazo en la ITV por defecto grave."
        },
        key_vocabulary: [
            { term_es: "amortiguadores desgastados", term_ru: "изношенные амортизаторы", context: "pérdida de eficacia de la suspensión" },
            { term_es: "distancia de frenado hasta un 50% mayor", term_ru: "тормозной путь длиннее на 50%", context: "cifra clave DGT sobre amortiguadores" },
            { term_es: "desgaste irregular a parches", term_ru: "пятнистый/ступенчатый износ шин", context: "consecuencia directa del rebote de la rueda" },
            { term_es: "cabeceo y balanceo", term_ru: "клевки носом и боковая раскачка", context: "movimientos inestables de la carrocería" }
        ]
    }
];

const quizBank = [
    // Section 1: Motor, lubricación y nivel de aceite (Q01-Q05)
    {
        id: "quiz_t12_s01",
        statement_id: "T12_S01",
        section_num: 1,
        question_es: "¿Cuál es la función principal que desempeña el aceite lubricante en el motor de un vehículo?",
        question_ru: "Какова основная функция моторного масла в двигателе автомобиля?",
        options_es: [
            "Lubricar las piezas metálicas móviles internas para reducir la fricción y el desgaste prematuro, además de disipar calor.",
            "Aumentar la compresión en los cilindros mediante la combustión controlada de sus aditivos sintéticos.",
            "Refrigerar exclusivamente el tubo de escape para evitar la emisión de gases a temperatura excesiva."
        ],
        options_ru: [
            "Смазывать внутренние подвижные металлические детали для снижения трения и преждевременного износа, а также отводить тепло.",
            "Повышать компрессию в цилиндрах за счет контролируемого сгорания его синтетических присадок.",
            "Охлаждать исключительно выхлопную трубу, чтобы избежать выхода газов при слишком высокой температуре."
        ],
        correct_index: 0,
        explanation_es: "El aceite tiene como fin principal interponer una película lubricante entre las piezas metálicas en movimiento para evitar el rozamiento directo, la fricción y el gripaje.",
        explanation_ru: "Масло создает защитную пленку между деталями двигателя, предотвращая трение, износ и заклинивание мотора.",
        trap_warning: "Ловушка: моторное масло НЕ должно гореть в цилиндрах и НЕ охлаждает выхлопную трубу!",
        linguistic_focus: "Aceite de motor: lubricar piezas móviles, disminuir fricción y disipar calor.",
        vocabulary_hints: [
            { word: "lubricar", ru: "смазывать" },
            { word: "fricción", ru: "трение" }
        ]
    },
    {
        id: "quiz_t12_s02",
        statement_id: "T12_S02",
        section_num: 1,
        question_es: "¿En qué condiciones reglamentarias y mecánicas se debe verificar el nivel de aceite del motor mediante la varilla?",
        question_ru: "При каких нормативных и технических условиях следует проверять уровень моторного масла с помощью щупа?",
        options_es: [
            "Con el motor en marcha al ralentí y el vehículo estacionado en una rampa inclinada para facilitar la fluidez.",
            "Con el vehículo en un terreno horizontal, con el motor apagado y en frío para que el aceite descienda al cárter.",
            "Inmediatamente después de apagar el motor tras un viaje largo a alta velocidad para comprobar su dilatación."
        ],
        options_ru: [
            "При работающем на холостом ходу двигателе и на уклоне для лучшей текучести.",
            "На строго горизонтальной площадке, с выключенным и холодным двигателем, чтобы всё масло стекло в поддон картера.",
            "Сразу же после выключения двигателя после долгой поездки на высокой скорости для проверки его расширения."
        ],
        correct_index: 1,
        explanation_es: "Para obtener una lectura fiable y exacta, el vehículo debe estar en plano horizontal y el motor debe estar parado y frío.",
        explanation_ru: "Правило DGT: проверка уровня масла проводится ТОЛЬКО на ровной горизонтальной поверхности при заглушенном и холодном моторе.",
        trap_warning: "Ловушка DGT: никогда не проверяйте масло при работающем двигателе или на наклонной дороге!",
        linguistic_focus: "Comprobación de nivel: terreno horizontal, motor apagado y en frío.",
        vocabulary_hints: [
            { word: "terreno horizontal", ru: "горизонтальная площадка" },
            { word: "motor apagado y frío", ru: "заглушенный и холодный двигатель" }
        ]
    },
    {
        id: "quiz_t12_s03",
        statement_id: "T12_S03",
        section_num: 1,
        question_es: "Si al sacar y limpiar la varilla de medición se comprueba que el nivel de aceite sobrepasa notablemente la marca de 'MÁXIMO', ¿es correcto continuar la marcha?",
        question_ru: "Если после извлечения и очистки щупа обнаружено, что уровень масла заметно превышает отметку «МАКСИМУМ», допустимо ли продолжать движение?",
        options_es: [
            "Sí, ya que cuanto más aceite contenga el motor, mejor refrigeradas y engrasadas trabajarán las válvulas.",
            "Sí, siempre que no se supere la velocidad de 90 km/h para evitar que el exceso de lubricante se queme.",
            "No, porque un nivel de aceite superior al máximo puede provocar sobrepresiones internas, combustión de aceite y avería del catalizador."
        ],
        options_ru: [
            "Да, поскольку чем больше масла в двигателе, тем лучше смазываются и охлаждаются клапаны.",
            "Да, при условии движения со скоростью не более 90 км/ч, чтобы излишек не сгорал.",
            "Нет, так как уровень выше максимума вызывает избыточное давление, сгорание масла и поломку катализатора."
        ],
        correct_index: 2,
        explanation_es: "El nivel debe mantenerse entre MIN y MAX. Superar el máximo provoca sobrepresión en retenes, paso de aceite a las cámaras de combustión y destrucción del catalizador.",
        explanation_ru: "Превышать отметку MAX категорически нельзя: избыток масла выдавливает сальники, горит в цилиндрах и разрушает катализатор!",
        trap_warning: "Ловушка 'чем больше, тем лучше': избыток масла столь же опасен для двигателя, как и его нехватка.",
        linguistic_focus: "Nivel de aceite: debe estar entre MIN y MAX; el exceso daña el catalizador.",
        vocabulary_hints: [
            { word: "sobrepasar el máximo", ru: "превысить максимум" },
            { word: "daño al catalizador", ru: "повреждение катализатора" }
        ]
    },
    {
        id: "quiz_t12_s04",
        statement_id: "T12_S04",
        section_num: 1,
        question_es: "Si durante la marcha se ilumina en rojo el testigo con el símbolo de una aceitera en el cuadro de mandos, ¿cómo debe actuar el conductor?",
        question_ru: "Если во время движения на приборной панели загорелся красный индикатор с изображением маслёнки, как должен поступить водитель?",
        options_es: [
            "Inmovilizar de inmediato el vehículo en lugar seguro y parar el motor, no continuando la marcha.",
            "Acelerar suavemente para que la bomba de aceite genere mayor presión y apague la advertencia luminosa.",
            "Continuar circulando con normalidad hasta la siguiente estación de servicio para revisar el nivel de gasolina."
        ],
        options_ru: [
            "Немедленно остановить автомобиль в безопасном месте и заглушить двигатель, прекратив движение.",
            "Плавно прибавить газ, чтобы масляный насос создал большее давление и погасил лампу.",
            "Продолжать обычное движение до следующей АЗС для проверки уровня бензина."
        ],
        correct_index: 0,
        explanation_es: "El testigo de aceitera roja señala falta de presión de engrase. Si no se apaga el motor al instante, el propulsor se gripará en cuestión de segundos.",
        explanation_ru: "Красная маслёнка означает отсутствие давления масла. Продолжать движение категорически запрещено: двигатель заклинит через секунды.",
        trap_warning: "Красный индикатор маслёнки требует немедленной остановки двигателя, а не спокойной поездки до сервиса!",
        linguistic_focus: "Testigo rojo de aceitera: inmovilizar inmediatamente y parar el motor.",
        vocabulary_hints: [
            { word: "testigo rojo", ru: "красный индикатор" },
            { word: "inmovilizar de inmediato", ru: "немедленно остановить" }
        ]
    },
    {
        id: "quiz_t12_s05",
        statement_id: "T12_S05",
        section_num: 1,
        question_es: "¿Con qué periodicidad se recomienda sustituir el filtro de aceite del motor?",
        question_ru: "С какой периодичностью рекомендуется заменять масляный фильтр двигателя?",
        options_es: [
            "Únicamente cuando el vehículo no supere la prueba de gases en la Inspección Técnica de Vehículos (ITV).",
            "En los intervalos fijados por el fabricante, habitualmente coincidiendo con cada cambio de aceite de motor.",
            "Cada diez años o al cambiar los cuatro neumáticos del vehículo."
        ],
        options_ru: [
            "Только если автомобиль не прошел тест на токсичность выхлопа на техосмотре (ITV).",
            "С интервалами, установленными производителем, как правило, при каждой замене моторного масла.",
            "Каждые десять лет или при замене всех четырех шин."
        ],
        correct_index: 1,
        explanation_es: "El filtro acumula residuos y partículas metálicas; debe sustituirse periódicamente según el fabricante, habitualmente con cada cambio de aceite.",
        explanation_ru: "Масляный фильтр меняют строго по регламенту изготовителя, обычно при каждой заливке свежего масла.",
        trap_warning: "Не ждите техосмотра: грязный фильтр пускает неочищенное масло напрямую в двигатель!",
        linguistic_focus: "Filtro de aceite: sustitución periódica según el fabricante, en cada cambio de aceite.",
        vocabulary_hints: [
            { word: "filtro de aceite", ru: "масляный фильтр" },
            { word: "intervalos del fabricante", ru: "интервалы производителя" }
        ]
    },

    // Section 2: Sistema de refrigeración y líquido anticongelante (Q06-Q09)
    {
        id: "quiz_t12_s06",
        statement_id: "T12_S06",
        section_num: 2,
        question_es: "¿Cuál es la composición y el cometido primordial del líquido refrigerante del circuito del motor?",
        question_ru: "Каков состав и основное назначение охлаждающей жидкости в контуре двигателя?",
        options_es: [
            "Aceite mineral puro destinado a evitar el desgaste de las bujías de encendido.",
            "Agua del grifo con sal común para acelerar la transmisión térmica en el radiador.",
            "Mezcla de agua tratada y aditivos anticongelantes que mantiene la temperatura de trabajo en torno a 90 °C y evita la corrosión y congelación."
        ],
        options_ru: [
            "Чистое минеральное масло для предотвращения износа свечей зажигания.",
            "Водопроводная вода с поваренной солью для ускорения теплоотдачи в радиаторе.",
            "Смесь очищенной воды и антифризных присадок, поддерживающая рабочую температуру около 90 °C и предотвращающая коррозию и замерзание."
        ],
        correct_index: 2,
        explanation_es: "El refrigerante contiene agua destilada y aditivos químicos para no congelarse en invierno, no hervir a 100 ºC y no oxidar el interior del motor.",
        explanation_ru: "Антифриз защищает двигатель от перегрева (кипения), замерзания зимой и внутренней коррозии каналов.",
        trap_warning: "Водопроводную воду заливать нельзя из-за накипи и коррозии!",
        linguistic_focus: "Líquido refrigerante: mezcla con anticongelante para mantener temp. óptima (aprox. 90 ºC).",
        vocabulary_hints: [
            { word: "líquido refrigerante", ru: "охлаждающая жидкость" },
            { word: "anticongelante", ru: "антифриз" }
        ]
    },
    {
        id: "quiz_t12_s07",
        statement_id: "T12_S07",
        section_num: 2,
        question_es: "Si el motor sufre un calentamiento anómalo en carretera, ¿por qué está terminantemente prohibido abrir el tapón del vaso de expansión con el motor aún caliente?",
        question_ru: "Если двигатель перегрелся в пути, почему категорически запрещено открывать крышку расширительного бачка на горячем моторе?",
        options_es: [
            "Porque el circuito está presurizado y el líquido hirviendo junto al vapor saldrían disparados provocando graves quemaduras.",
            "Porque entraría aire frío de golpe y rompería el cristal delantero del vehículo.",
            "Porque la batería se descargaría de forma instantánea al abrir el circuito de refrigeración."
        ],
        options_ru: [
            "Потому что система находится под давлением, и кипящая жидкость с паром вырвутся наружу, вызвав тяжелые ожоги.",
            "Потому что холодный воздух резко разобьет лобовое стекло автомобиля.",
            "Потому что аккумулятор моментально разрядится при разгерметизации системы охлаждения."
        ],
        correct_index: 0,
        explanation_es: "El circuito trabaja bajo presión para elevar el punto de ebullición. Al abrir en caliente, la presión cae bruscamente y el líquido hierve al instante saliendo despedido.",
        explanation_ru: "Открытие крышки на горячем двигателе приводит к взрывному выбросу кипятка и пара — тяжелейшие ожоги гарантированы!",
        trap_warning: "Смертельно опасная ошибка: НИКОГДА не открывайте бачок охлаждения на горячем двигателе!",
        linguistic_focus: "Vaso de expansión: prohibido abrir en caliente por riesgo de quemaduras por vapor.",
        vocabulary_hints: [
            { word: "vaso de expansión", ru: "расширительный бачок" },
            { word: "quemaduras por vapor", ru: "ожоги паром" }
        ]
    },
    {
        id: "quiz_t12_s08",
        statement_id: "T12_S08",
        section_num: 2,
        question_es: "Si en ruta advertimos que el depósito de refrigerante está bajo mínimos sin tener anticongelante a mano, ¿qué se puede hacer provisionalmente para llegar a un taller?",
        question_ru: "Если в пути уровень охлаждающей жидкости упал ниже минимума, а антифриза нет, что можно временно предпринять, чтобы доехать до сервиса?",
        options_es: [
            "Rellenar el vaso con líquido de frenos o aceite de caja de cambios.",
            "Añadir agua destilada o limpia como medida de emergencia excepcional, debiendo acudir luego a reponer el anticongelante.",
            "Dejar el tapón abierto para que el aire exterior refrigere los tubos directamente."
        ],
        options_ru: [
            "Залить в бачок тормозную жидкость или трансмиссионное масло.",
            "Долить дистиллированную или чистую воду в качестве экстренной меры, с последующей заменой жидкости на антифриз в сервисе.",
            "Оставить бачок открытым, чтобы наружный воздух обдувал трубки напрямую."
        ],
        correct_index: 1,
        explanation_es: "Excepcionalmente se puede rellenar con agua para evitar que el motor gripe por falta de líquido, pero debe acudirse luego al taller para purgar y añadir refrigerante con anticongelante.",
        explanation_ru: "В крайнем случае допустимо долить чистую воду, но затем обязательно нужно заменить смесь на полноценный антифриз.",
        trap_warning: "Ни в коем случае нельзя заливать другие технические жидкости (масло, тормозную жидкость) в радиатор!",
        linguistic_focus: "Emergencia de refrigerante: agua limpia provisionalmente y posterior reposición de anticongelante.",
        vocabulary_hints: [
            { word: "medida excepcional", ru: "исключительная мера" },
            { word: "agua limpia / destilada", ru: "чистая/дистиллированная вода" }
        ]
    },
    {
        id: "quiz_t12_s09",
        statement_id: "T12_S09",
        section_num: 2,
        question_es: "Si se rompe en plena marcha la correa que acciona la bomba de agua del motor, ¿qué consecuencia mecánica inmediata sufrirá el vehículo?",
        question_ru: "Если на ходу оборвется ремень привода водяного насоса (помпы), какое прямое последствие это вызовет?",
        options_es: [
            "Los frenos dejarán de funcionar de manera instantánea en las cuatro ruedas.",
            "El coche acelerará de forma incontrolada al entrar más aire al colector de admisión.",
            "El motor se sobrecalentará de forma casi inmediata al detenerse la circulación del líquido refrigerante."
        ],
        options_ru: [
            "Тормоза моментально откажут на всех четырех колесах.",
            "Автомобиль начнет бесконтрольно разгоняться из-за притока воздуха.",
            "Двигатель практически сразу перегреется из-за прекращения циркуляции охлаждающей жидкости."
        ],
        correct_index: 2,
        explanation_es: "La bomba impulsa el líquido entre el motor y el radiador. Si la correa se rompe, el líquido se detiene y el motor sufre un sobrecalentamiento crítico de inmediato.",
        explanation_ru: "Помпа гоняет охлаждающую жидкость. При обрыве ремня циркуляция замирает, и температура мотора моментально уходит в красную зону.",
        trap_warning: "Обрыв ремня помпы ведет к перегреву двигателя, тормоза при этом не отказывают.",
        linguistic_focus: "Bomba de agua: su detención paraliza la refrigeración y sobrecalienta el motor.",
        vocabulary_hints: [
            { word: "bomba de agua", ru: "водяной насос (помпа)" },
            { word: "sobrecalentamiento", ru: "перегрев" }
        ]
    },

    // Section 3: Sistema de frenado: tipos y líquido de frenos (Q10-Q14)
    {
        id: "quiz_t12_s10",
        statement_id: "T12_S10",
        section_num: 3,
        question_es: "¿Sobre qué ruedas del vehículo ejerce su acción deceleradora el freno de servicio (pedal de freno)?",
        question_ru: "На какие колеса автомобиля воздействует рабочий тормоз (педаль тормоза)?",
        options_es: [
            "Sobre las cuatro ruedas del vehículo de manera simultánea e hidráulica.",
            "Únicamente sobre las dos ruedas del eje motriz.",
            "Exclusivamente sobre las ruedas del eje trasero para evitar derrapes."
        ],
        options_ru: [
            "На все четыре колеса автомобиля одновременно через гидравлический привод.",
            "Исключительно на два ведущих колеса.",
            "Только на колеса задней оси во избежание заноса."
        ],
        correct_index: 0,
        explanation_es: "El freno de servicio (accionado con el pie) actúa obligatoriamente sobre todas las ruedas del automóvil para asegurar una deceleración estable.",
        explanation_ru: "Педаль рабочего тормоза тормозит ВСЕ 4 КОЛЕСА одновременно. Только ручник действует на заднюю ось.",
        trap_warning: "Не путайте рабочий тормоз (4 колеса) со стояночным (только задние колеса)!",
        linguistic_focus: "Freno de servicio: actúa obligatoriamente sobre las cuatro ruedas de forma simultánea.",
        vocabulary_hints: [
            { word: "freno de servicio", ru: "рабочий тормоз" },
            { word: "cuatro ruedas", ru: "четыре колеса" }
        ]
    },
    {
        id: "quiz_t12_s11",
        statement_id: "T12_S11",
        section_num: 3,
        question_es: "¿Cuál es el funcionamiento y cometido reglamentario del freno de estacionamiento (freno de mano)?",
        question_ru: "Каков принцип работы и нормативное назначение стояночного тормоза (ручника)?",
        options_es: [
            "Actúa sobre las ruedas delanteras y se utiliza para detener el coche en semáforos en llano.",
            "Actúa generalmente de forma mecánica sobre las ruedas del eje trasero para mantener inmovilizado el vehículo cuando está parado o estacionado.",
            "Actúa sobre el motor reduciendo el régimen de revoluciones por minuto."
        ],
        options_ru: [
            "Действует на передние колеса и используется для остановки на светофорах на ровной дороге.",
            "Действует, как правило, механически на колеса задней оси для удержания неподвижным стоящего автомобиля.",
            "Воздействует на двигатель, принудительно снижая обороты коленвала."
        ],
        correct_index: 1,
        explanation_es: "El freno de mano actúa por transmisión mecánica (cable) sobre las ruedas traseras para impedir que el vehículo se mueva una vez aparcado.",
        explanation_ru: "Стояночный тормоз удерживает машину на месте на стоянке и воздействует механическим тросом на задние колеса.",
        trap_warning: "Ручной тормоз НЕ предназначен для торможения на ходу (опасность заноса)!",
        linguistic_focus: "Freno de estacionamiento: acción mecánica sobre ruedas traseras para inmovilización.",
        vocabulary_hints: [
            { word: "freno de estacionamiento", ru: "стояночный тормоз" },
            { word: "eje trasero", ru: "задняя ось" }
        ]
    },
    {
        id: "quiz_t12_s12",
        statement_id: "T12_S12",
        section_num: 3,
        question_es: "En caso de que se produzca una avería fortuita con fuga de presión en una tubería del freno de servicio, ¿cómo responde el sistema de freno de socorro?",
        question_ru: "В случае внезапной поломки с утечкой давления в одной из трубок рабочего тормоза, как сработает система аварийного тормоза?",
        options_es: [
            "Se despliegan automáticamente los airbags para retener el avance del turismo.",
            "El vehículo se detiene en seco al bloquearse de inmediato las cuatro ruedas.",
            "Gracias al doble circuito independiente, se garantiza la capacidad de frenado en al menos dos ruedas del vehículo."
        ],
        options_ru: [
            "Автоматически сработают подушки безопасности для торможения кузова.",
            "Автомобиль встанет как вкопанный из-за мгновенной блокировки всех четырех колес.",
            "Благодаря независимому двухконтурному приводу сохраняется способность тормозить как минимум двумя колесами."
        ],
        correct_index: 2,
        explanation_es: "Los turismos disponen de circuito de frenos doble independiente. Si falla uno, el circuito restante conserva capacidad de frenado en dos ruedas.",
        explanation_ru: "Двухконтурная система гарантирует: при разрыве одной трубки машина сохранит тормоза как минимум на двух колесах.",
        trap_warning: "При утечке в одном контуре тормоза не пропадают полностью, но тормозной путь сильно возрастает!",
        linguistic_focus: "Doble circuito independiente: asegura frenada de al menos dos ruedas ante avería.",
        vocabulary_hints: [
            { word: "doble circuito", ru: "двухконтурная система" },
            { word: "al menos dos ruedas", ru: "минимум два колеса" }
        ]
    },
    {
        id: "quiz_t12_s13",
        statement_id: "T12_S13",
        section_num: 3,
        question_es: "Si el nivel del líquido de frenos desciende visiblemente en su depósito translúcido, ¿a qué causa técnica suele obedecer?",
        question_ru: "Если уровень тормозной жидкости заметно снизился в бачке, какова обычно техническая причина?",
        options_es: [
            "Al desgaste natural de las pastillas de freno o a una fuga de fluido hidráulico en el circuito.",
            "A la evaporación del líquido debida a las altas temperaturas del verano.",
            "A un consumo deliberado del motor para lubricar el árbol de levas."
        ],
        options_ru: [
            "Естественному износу тормозных колодок или утечке гидравлической жидкости в системе.",
            "Испарению жидкости из-за высоких температур летнего воздуха.",
            "Расход жидкости двигателем для смазки распределительного вала."
        ],
        correct_index: 0,
        explanation_es: "El líquido de frenos no se evapora. Su bajada indica que las pastillas están muy gastadas (los bombines quedan más salidos) o hay una fuga peligrosa.",
        explanation_ru: "Тормозная жидкость НЕ испаряется! Ее падение означает либо сильный износ колодок, либо опасную утечку.",
        trap_warning: "Ловушка DGT: тормозная жидкость не испаряется и не расходуется мотором!",
        linguistic_focus: "Líquido de frenos: descenso debido a desgaste de pastillas o fuga en el circuito.",
        vocabulary_hints: [
            { word: "desgaste de pastillas", ru: "износ колодок" },
            { word: "fuga de líquido", ru: "утечка жидкости" }
        ]
    },
    {
        id: "quiz_t12_s14",
        statement_id: "T12_S14",
        section_num: 3,
        question_es: "¿Por qué razón técnica es preceptivo sustituir periódicamente el líquido de frenos cada dos años según la recomendación general?",
        question_ru: "По какой технической причине обязательно периодически заменять тормозную жидкость каждые 2 года?",
        options_es: [
            "Porque pierde su color transparente volviéndose fosforescente y deslumbrando al conductor.",
            "Porque absorbe humedad del aire (es higroscópico), lo que rebaja peligrosamente su punto de ebullición.",
            "Porque se solidifica con el calor y bloquea el pedal de freno."
        ],
        options_ru: [
            "Потому что она теряет прозрачность, становится фосфоресцирующей и слепит водителя.",
            "Потому что она впитывает влагу из воздуха (гигроскопична), что опасно снижает точку её кипения.",
            "Потому что от жары она затвердевает и заклинивает педаль тормоза."
        ],
        correct_index: 1,
        explanation_es: "El líquido de frenos es higroscópico (absorbe agua del ambiente). Al envejecer, el agua hierve con facilidad al frenar, creando burbujas de gas que anulan los frenos.",
        explanation_ru: "Тормозная жидкость гигроскопична. Накопленная вода закипает при торможении, образуя паровые пробки и приводя к провалу педали.",
        trap_warning: "Понятие 'higroscópico' (впитывает влагу) — классический вопрос на экзамене DGT!",
        linguistic_focus: "Líquido de frenos: higroscópico, absorbe humedad y baja su punto de ebullición.",
        vocabulary_hints: [
            { word: "higroscópico", ru: "гигроскопичный" },
            { word: "punto de ebullición", ru: "точка кипения" }
        ]
    },

    // Section 4: Asistencias de frenada: ABS y fading (Q15-Q18)
    {
        id: "quiz_t12_s15",
        statement_id: "T12_S15",
        section_num: 4,
        question_es: "Si al pisar el pedal de freno se nota un tacto anormalmente esponjoso y blando que baja hasta el fondo, ¿qué anomalía denota?",
        question_ru: "Если при нажатии на тормоз педаль ощущается аномально мягкой, «ватной» и проваливается до пола, о чем это говорит?",
        options_es: [
            "Que las ruedas tienen una presión de inflado excesivamente alta.",
            "Que el freno de mano ha quedado enganchado en las ruedas delanteras.",
            "La presencia de burbujas de aire en el circuito hidráulico, debiendo purgarse el sistema."
        ],
        options_ru: [
            "Что в шинах слишком высокое давление воздуха.",
            "Что ручной тормоз заклинило на передних колесах.",
            "О наличии пузырьков воздуха в гидравлическом контуре; систему требуется прокачать."
        ],
        correct_index: 2,
        explanation_es: "El aire es compresible; si entra aire en las tuberías de freno, la presión se pierde en comprimir ese gas y el pedal se siente esponjoso y blando.",
        explanation_ru: "«Ватная» педаль — явный признак завоздушивания тормозной системы. Воздух сжимается, давление на колодки не передается, требуется прокачка.",
        trap_warning: "Tacto esponjoso = aire en el circuito. Requiere purgado inmediato.",
        linguistic_focus: "Pedal esponjoso: presencia de aire en el circuito hidráulico, requiere purga.",
        vocabulary_hints: [
            { word: "tacto esponjoso", ru: "«ватное»/мягкое ощущение педали" },
            { word: "purgar el circuito", ru: "прокачать систему от воздуха" }
        ]
    },
    {
        id: "quiz_t12_s16",
        statement_id: "T12_S16",
        section_num: 4,
        question_es: "¿En qué consiste el fenómeno del 'fading' y cómo se debe prevenir al descender puertos prolongados de montaña?",
        question_ru: "В чем заключается эффект «фейдинга» (fading) и как его предотвратить при спуске с затяжных горных перевалов?",
        options_es: [
            "En la pérdida drástica de eficacia de los frenos por sobrecalentamiento excesivo; se previene usando marchas cortas y freno motor.",
            "En el congelamiento del líquido de frenos por el frío de la cumbre; se previene pisando el acelerador.",
            "En la desconexión involuntaria del ABS por exceso de velocidad en recta."
        ],
        options_ru: [
            "В резкой потере эффективности тормозов из-за перегрева; предотвращается включением пониженных передач и торможением двигателем.",
            "В замерзании тормозной жидкости от холода на вершине перевала; предотвращается нажатием на газ.",
            "В самопроизвольном отключении АБС из-за слишком высокой скорости на прямой."
        ],
        correct_index: 0,
        explanation_es: "El 'fading' es la pérdida de fricción por calor excesivo en discos y pastillas tras frenar continuamente en bajadas. Se evita reteniendo con el motor.",
        explanation_ru: "Фейдинг — перегрев тормозов на спусках. Колодки теряют трение, педаль давится, а машина не тормозит. Спасает торможение двигателем (пониженная передача).",
        trap_warning: "На затяжных спусках всегда используйте freno motor (пониженные передачи) во избежание fading!",
        linguistic_focus: "Fading: pérdida de eficacia por sobrecalentamiento; prevención con marchas cortas y freno motor.",
        vocabulary_hints: [
            { word: "fading", ru: "перегрев и отказ тормозов" },
            { word: "freno motor", ru: "торможение двигателем" }
        ]
    },
    {
        id: "quiz_t12_s17",
        statement_id: "T12_S17",
        section_num: 4,
        question_es: "¿Cuál es la ventaja primordial que aporta el sistema antibloqueo ABS durante una frenada de emergencia sobre calzada mojada?",
        question_ru: "Каково главное преимущество системы ABS при экстренном торможении на мокрой дороге?",
        options_es: [
            "Permite que el vehículo frene exactamente en la mitad de metros que sobre asfalto seco.",
            "Evita el bloqueo de las ruedas, permitiendo conservar el control direccional para esquivar obstáculos.",
            "Desconecta la tracción en las ruedas traseras para evitar el vuelco lateral."
        ],
        options_ru: [
            "Позволяет автомобилю затормозить ровно в два раза быстрее, чем на сухом асфальте.",
            "Предотвращает блокировку колес, позволяя сохранить управляемость для объезда препятствий.",
            "Отключает привод задних колес во избежание опрокидывания."
        ],
        correct_index: 1,
        explanation_es: "La misión fundamental del ABS no es necesariamente acortar la frenada, sino impedir el bloqueo para que las ruedas sigan respondiendo a los giros del volante.",
        explanation_ru: "Главная цель ABS — сохранить управляемость автомобиля. Незаблокированные колеса слушаются руля, позволяя объехать препятствие во время торможения в пол.",
        trap_warning: "Ловушка: ABS не всегда сокращает тормозной путь, его главная цель — сохранить управляемость (control direccional)!",
        linguistic_focus: "Sistema ABS: evita el bloqueo de ruedas y mantiene el control de la dirección.",
        vocabulary_hints: [
            { word: "bloqueo de ruedas", ru: "блокировка колес" },
            { word: "control direccional", ru: "управляемость (контроль траектории)" }
        ]
    },
    {
        id: "quiz_t12_s18",
        statement_id: "T12_S18",
        section_num: 4,
        question_es: "Si durante una frenada de emergencia a fondo el pedal de freno vibra y tiembla fuertemente bajo el pie, ¿qué debe hacer el conductor?",
        question_ru: "Если при экстренном торможении педаль тормоза сильно вибрирует и дрожит под ногой, что обязан делать водитель?",
        options_es: [
            "Soltar el pedal de inmediato para evitar que el bombín de freno reviente.",
            "Poner el cambio en punto muerto y tirar del freno de mano bruscamente.",
            "Mantener el pedal pisado con la máxima fuerza de forma continua, ya que esa vibración es el funcionamiento normal del ABS."
        ],
        options_ru: [
            "Немедленно отпустить педаль, чтобы не разорвало тормозной цилиндр.",
            "Включить нейтральную передачу и резко затянуть ручник.",
            "Продолжать непрерывно давить на педаль с максимальной силой, так как эта вибрация — нормальная работа ABS."
        ],
        correct_index: 2,
        explanation_es: "La vibración del pedal es la respuesta normal del ABS al modular la presión. No debe soltarse el pedal bajo ningún concepto hasta detenerse.",
        explanation_ru: "Вибрация педали — нормальная работа АБС. Ни в коем случае нельзя пугаться и отпускать педаль: жмите изо всех сил до полной остановки!",
        trap_warning: "При срабатывании ABS педаль дрожит — продолжайте давить со всей силы, не отпуская!",
        linguistic_focus: "Frenada con ABS: la vibración es normal; mantener pisado a fondo sin soltar ni bombear.",
        vocabulary_hints: [
            { word: "vibración en el pedal", ru: "вибрация педали" },
            { word: "mantener pisado a fondo", ru: "удерживать выжатой до упора" }
        ]
    },

    // Section 5: Neumáticos: dimensiones, desgaste y límite legal 1,6 mm (Q19-Q22)
    {
        id: "quiz_t12_s19",
        statement_id: "T12_S19",
        section_num: 5,
        question_es: "¿Cuál es la profundidad mínima legal que debe conservar el dibujo de la banda de rodadura en los neumáticos de un turismo?",
        question_ru: "Какова минимальная законная глубина рисунка протектора шин легкового автомобиля?",
        options_es: [
            "Al menos 1,6 milímetros en las ranuras principales de la banda de rodadura.",
            "Al menos 3 milímetros en verano y 5 milímetros en invierno obligatoriamente.",
            "Basta con que el neumático no deje al descubierto la llanta metálica."
        ],
        options_ru: [
            "Не менее 1,6 миллиметра в основных канавках протектора.",
            "Не менее 3 миллиметров летом и строго 5 миллиметров зимой.",
            "Достаточно, чтобы шина не обнажала металлический диск колеса."
        ],
        correct_index: 0,
        explanation_es: "La normativa española y europea fija en 1,6 mm la profundidad mínima obligatoria en las ranuras principales de los neumáticos de turismos.",
        explanation_ru: "Золотое правило DGT: минимальная законная глубина протектора для легковых машин (turismos) составляет ровно 1,6 мм.",
        trap_warning: "Цифра 1,6 мм для легковых автомобилей — фундаментальный вопрос экзамена DGT!",
        linguistic_focus: "Profundidad mínima legal de turismos: 1,6 mm en ranuras principales.",
        vocabulary_hints: [
            { word: "1,6 mm", ru: "1,6 миллиметра" },
            { word: "ranuras principales", ru: "основные канавки протектора" }
        ]
    },
    {
        id: "quiz_t12_s20",
        statement_id: "T12_S20",
        section_num: 5,
        question_es: "¿Cómo puede comprobar el conductor visualmente que un neumático ha alcanzado el límite legal de desgaste de 1,6 mm?",
        question_ru: "Как водитель может визуально убедиться, что шина достигла законного предела износа в 1,6 мм?",
        options_es: [
            "Introduciendo una regla metálica de taller en el tapón de la válvula de aire.",
            "Cuando la superficie de la goma queda enrasada y al mismo nivel que los resaltes de los testigos TWI situados en las ranuras.",
            "Observando si el neumático ha cambiado de color negro a gris claro."
        ],
        options_ru: [
            "Вставив металлическую линейку в колпачок воздушного клапана.",
            "Когда поверхность резины сравнивается по высоте с выступами индикаторов TWI на дне канавок.",
            "По изменению цвета резины с черного на светло-серый."
        ],
        correct_index: 1,
        explanation_es: "Los tacos TWI miden 1,6 mm. Cuando la banda de rodadura se desgasta y queda a la misma altura que el taco testigo, la rueda debe cambiarse de inmediato.",
        explanation_ru: "Индикаторы TWI в канавках имеют высоту ровно 1,6 мм. Когда протектор сровнялся с перемычкой TWI — шина полностью изношена и незаконна.",
        trap_warning: "TWI (Tread Wear Indicator) на одном уровне с протектором = шина достигла 1,6 мм!",
        linguistic_focus: "Testigos TWI: enrasados con la banda indican que se ha alcanzado el límite de 1,6 mm.",
        vocabulary_hints: [
            { word: "testigos TWI", ru: "индикаторы износа TWI" },
            { word: "enrasado", ru: "на одном уровне / заподлицо" }
        ]
    },
    {
        id: "quiz_t12_s21",
        statement_id: "T12_S21",
        section_num: 5,
        question_es: "Si un neumático conserva suficiente profundidad de dibujo pero presenta una ampolla o abultamiento ('huevo') en un flanco lateral, ¿está permitido circular con él?",
        question_ru: "Если шина имеет достаточный протектор, но на боковине есть вздутие («грыжа»), разрешено ли на ней ездить?",
        options_es: [
            "Sí, siempre que se coloque en una rueda del eje trasero y no se superen los 100 km/h.",
            "Sí, bastando con bajar la presión de inflado para que la ampolla no explote.",
            "No, está terminantemente prohibido circular con deformaciones o grietas laterales que comprometan la carcasa por riesgo grave de reventón."
        ],
        options_ru: [
            "Да, при условии установки на заднюю ось и скорости не более 100 км/ч.",
            "Да, достаточно снизить давление в колесе, чтобы шишка не лопнула.",
            "Нет, категорически запрещено ездить с боковыми деформациями или трещинами из-за высокого риска разрыва шины."
        ],
        correct_index: 2,
        explanation_es: "Un abultamiento lateral indica rotura interna de las lonas de la carcasa. El riesgo de reventón violento es inminente y está prohibido circular así.",
        explanation_ru: "«Грыжа» на боковине означает разрыв внутреннего корда. Шина может лопнуть в любой момент — движение строго запрещено!",
        trap_warning: "Глубина протектора не имеет значения, если на боковине есть деформация или трещина до корда!",
        linguistic_focus: "Deformaciones y ampollas en flancos: prohibición estricta de circular por riesgo de reventón.",
        vocabulary_hints: [
            { word: "ampolla / abultamiento", ru: "вздутие / «грыжа»" },
            { word: "flanco lateral", ru: "боковина шины" }
        ]
    },
    {
        id: "quiz_t12_s22",
        statement_id: "T12_S22",
        section_num: 5,
        question_es: "¿Es legal montar neumáticos de diferente marca o dibujo en las ruedas de un mismo eje de un turismo?",
        question_ru: "Законно ли устанавливать шины разной марки или рисунка на колеса одной оси легкового автомобиля?",
        options_es: [
            "Sí, siempre que tengan las mismas dimensiones, características técnicas y el mismo tipo de estructura (radiales ambos), aunque se aconseja idéntico modelo.",
            "No, está prohibido bajo sanción penal llevar marcas distintas incluso en ejes diferentes.",
            "Sí, pero únicamente si una rueda es de estructura diagonal y la otra radial."
        ],
        options_ru: [
            "Да, при условии одинаковых размеров, характеристик и одного типа конструкции (обе радиальные), хотя рекомендуется одна модель.",
            "Нет, под страхом уголовного наказания запрещено иметь разные бренды даже на разных осях.",
            "Да, но только если одно колесо диагональное, а другое радиальное."
        ],
        correct_index: 0,
        explanation_es: "En un mismo eje los neumáticos deben ser idénticos en tipo de estructura (no mezclar radial con diagonal) y medidas. Pueden diferir en marca, pero no es recomendable.",
        explanation_ru: "На одной оси шины ОБЯЗАНЫ быть одинакового размера и одной конструкции (обе радиальные). Разные марки допустимы по закону, но не рекомендуются.",
        trap_warning: "Никогда нельзя смешивать на одной оси шины радиальной и диагональной конструкции!",
        linguistic_focus: "Mismo eje: idéntica estructura y medidas; no mezclar radial y diagonal.",
        vocabulary_hints: [
            { word: "mismo eje", ru: "одна и та же ось" },
            { word: "estructura radial", ru: "радиальная конструкция" }
        ]
    },

    // Section 6: Presión de inflado: verificación en frío y anomalías (Q23-Q26)
    {
        id: "quiz_t12_s23",
        statement_id: "T12_S23",
        section_num: 6,
        question_es: "¿Por qué razón técnica insiste la normativa en comprobar la presión de inflado de los neumáticos siempre 'en frío'?",
        question_ru: "По какой технической причине правила требуют проверять давление в шинах обязательно «на холодную»?",
        options_es: [
            "Porque con el frío el manómetro electrónico ahorra batería al encenderse.",
            "Porque al rodar el neumático se calienta, el aire se dilata y la lectura de presión sube de forma engañosa.",
            "Porque las válvulas de goma solo se abren cuando la temperatura exterior es inferior a 10 °C."
        ],
        options_ru: [
            "Потому что на холоде электронный манометр экономит батарейку при включении.",
            "Потому что при езде шина нагревается, воздух расширяется и показания давления обманчиво возрастают.",
            "Потому что резиновые клапаны открываются только при уличной температуре ниже 10 °C."
        ],
        correct_index: 1,
        explanation_es: "El calor del rodaje expande el aire aumentando la presión entre 0,2 y 0,4 bares. Medir en caliente falsea la lectura al alza.",
        explanation_ru: "При качении шина греется от трения, воздух внутри расширяется и манометр показывает завышенное давление. Точный замер возможен только на холодную.",
        trap_warning: "Давление ВСЕГДА проверяется НА ХОЛОДНУЮ (en frío)!",
        linguistic_focus: "Presión en frío: al rodar el aire se calienta y dilata falseando la medición.",
        vocabulary_hints: [
            { word: "en frío", ru: "на холодную" },
            { word: "dilatación del aire", ru: "расширение воздуха" }
        ]
    },
    {
        id: "quiz_t12_s24",
        statement_id: "T12_S24",
        section_num: 6,
        question_es: "Si tras un recorrido por autopista medimos la presión y observamos que supera en 0,3 bares la cifra del manual, ¿qué debemos hacer?",
        question_ru: "Если после езды по трассе мы измерили давление и увидели, что оно на 0,3 бара выше нормы по инструкции, что делать?",
        options_es: [
            "Desinflar inmediatamente la rueda hasta dejarla exactamente en la cifra recomendada para frío.",
            "Pinchar la banda de rodadura con una aguja para liberar el exceso de temperatura.",
            "No desinflar nunca la rueda en caliente, pues ese incremento térmico es normal y al enfriarse quedaría desinflada."
        ],
        options_ru: [
            "Немедленно спустить воздух из колеса до рекомендованной холодной нормы.",
            "Проколоть протектор иглой для сброса температуры.",
            "Никогда не спускать воздух на горячей шине, так как этот рост нормален, а при остывании колесо окажется спущенным."
        ],
        correct_index: 2,
        explanation_es: "Jamás se debe quitar aire a una rueda caliente. Ese aumento térmico está previsto por los ingenieros; si se baja la presión, al enfriarse quedará desinflada.",
        explanation_ru: "Классическая ловушка DGT: НИКОГДА не спускайте воздух из горячей шины! При остывании колесо окажется полуспущенным.",
        trap_warning: "НИКОГДА не стравливайте воздух из горячих шин!",
        linguistic_focus: "Neumático caliente: nunca retirar aire ni desinflar.",
        vocabulary_hints: [
            { word: "no desinflar nunca", ru: "никогда не спускать" },
            { word: "incremento térmico", ru: "температурный прирост давления" }
        ]
    },
    {
        id: "quiz_t12_s25",
        statement_id: "T12_S25",
        section_num: 6,
        question_es: "¿Qué consecuencias mecánicas y dinámicas inmediatas provoca circular con una presión de inflado inferior a la recomendada en los neumáticos?",
        question_ru: "К каким непосредственным последствиям приводит езда с давлением в шинах ниже рекомендованного?",
        options_es: [
            "Desgaste acusado en los bordes u hombros de la banda de rodadura, mayor consumo de combustible y grave riesgo de reventón por sobrecalentamiento.",
            "Desgaste exclusivo en el centro de la banda de rodadura y disminución drástica del consumo de gasolina.",
            "Inmovilización automática del motor por bloqueo de los inyectores."
        ],
        options_ru: [
            "Выраженный износ краев (плечевых зон) протектора, повышенный расход топлива и высокий риск разрыва шины от перегрева.",
            "Износ исключительно центральной части протектора и резкое снижение расхода топлива.",
            "Автоматическая остановка двигателя из-за блокировки форсунок."
        ],
        correct_index: 0,
        explanation_es: "Con presión baja, la rueda se deforma y apoya en los bordes (hombros). Además, la mayor resistencia eleva el consumo y la flexión extrema sobrecalienta la goma hasta reventar.",
        explanation_ru: "При низком давлении стираются КРАЯ (hombros), растет расход бензина, а резина перегревается и может взорваться на скорости.",
        trap_warning: "Низкое давление = износ по КРАЯМ (hombros) + перегрев + больше расход топлива!",
        linguistic_focus: "Presión baja: desgaste en hombros/bordes, mayor consumo y riesgo de reventón.",
        vocabulary_hints: [
            { word: "presión inferior / baja", ru: "низкое давление" },
            { word: "hombros / bordes", ru: "плечи / края протектора" }
        ]
    },
    {
        id: "quiz_t12_s26",
        statement_id: "T12_S26",
        section_num: 6,
        question_es: "Si inflamos los neumáticos con una presión notablemente superior a la estipulada por el fabricante, ¿qué desgaste característico experimentará la rueda?",
        question_ru: "Если накачать шины до давления заметно выше нормы производителя, какой характерный износ получит колесо?",
        options_es: [
            "Un desgaste acusado exclusivamente en los dos laterales exteriores de la rueda.",
            "Un desgaste acelerado y concentrado en la franja central de la banda de rodadura, con menor adherencia y suspensión más dura.",
            "Ningún desgaste, ya que a mayor presión la goma no entra en contacto con el asfalto."
        ],
        options_ru: [
            "Выраженный износ исключительно на двух внешних боковинах колеса.",
            "Ускоренный износ центральной полосы протектора с ухудшением сцепления и более жесткой подвеской.",
            "Никакого износа, так как при высоком давлении резина не касается асфальта."
        ],
        correct_index: 1,
        explanation_es: "Con exceso de presión, el neumático se abomba por el centro, apoyando menos goma en el suelo (menos agarre) y gastando la zona central.",
        explanation_ru: "При избыточном давлении колесо раздувается по центру: стирается ЦЕНТР протектора, пятно контакта уменьшается, сцепление падает.",
        trap_warning: "Высокое давление = износ по ЦЕНТРУ (centro) + меньше сцепление!",
        linguistic_focus: "Presión excesiva: desgaste en el centro de la banda de rodadura y menor adherencia.",
        vocabulary_hints: [
            { word: "presión superior / alta", ru: "высокое давление" },
            { word: "franja central", ru: "центральная полоса" }
        ]
    },

    // Section 7: Rueda de repuesto, galleta y kit de reparación (Q27-Q29)
    {
        id: "quiz_t12_s27",
        statement_id: "T12_S27",
        section_num: 7,
        question_es: "¿Qué equipamiento reglamentario debe llevar a bordo un turismo en relación con los posibles pinchazos en carretera?",
        question_ru: "Какое нормативное оснащение должен иметь легковой автомобиль на случай прокола колеса на дороге?",
        options_es: [
            "Obligatoriamente dos ruedas completas de repuesto en el maletero y una bomba de inflado manual.",
            "Únicamente un bote de spray de pintura reflectante para marcar el neumático pinchado.",
            "Una rueda de repuesto completa con herramientas, o una rueda de uso temporal ('galleta'), o un sistema alternativo homologado de reparación de pinchazos."
        ],
        options_ru: [
            "Обязательно два полноразмерных запасных колеса в багажнике и ручной насос.",
            "Только баллончик со светоотражающей краской для разметки проколотого колеса.",
            "Полноразмерную запаску с инструментом, либо колесо временного использования («докатку»), либо омологированный ремкомплект от проколов."
        ],
        correct_index: 2,
        explanation_es: "La ley exige llevar una de estas tres opciones homologadas: rueda completa, rueda de uso temporal (galleta) o kit antipinchazos con compresor.",
        explanation_ru: "Закон DGT разрешает любой из трех вариантов: полноразмерная запаска, докатка (galleta) или ремонтный герметик с компрессором.",
        trap_warning: "Достаточно иметь ОДИН из трех вариантов, возить все три не требуется!",
        linguistic_focus: "Dotación para pinchazos: rueda completa, rueda temporal ('galleta') o kit antipinchazos.",
        vocabulary_hints: [
            { word: "rueda de galleta", ru: "«докатка» (узкая запаска)" },
            { word: "kit de reparación", ru: "ремкомплект от проколов" }
        ]
    },
    {
        id: "quiz_t12_s28",
        statement_id: "T12_S28",
        section_num: 7,
        question_es: "Si pinchamos en autopista e instalamos la rueda de repuesto de uso temporal ('de galleta'), ¿a qué velocidad máxima podemos circular con ella?",
        question_ru: "Если на автостраде мы прокололи колесо и поставили временную запаску-«докатку», с какой максимальной скоростью разрешено ехать?",
        options_es: [
            "A un máximo estricto de 80 km/h (o el límite que indique el propio neumático) y solo durante el trayecto indispensable hasta un taller.",
            "A 120 km/h como cualquier otro turismo, puesto que está homologada para autopista.",
            "A un máximo de 20 km/h por el arcén con las luces de emergencia encendidas."
        ],
        options_ru: [
            "Не более 80 км/ч (или предела, указанного на самой шине) и только минимально необходимое расстояние до автосервиса.",
            "120 км/ч, как и любой легковой автомобиль, так как она допущена на автостраду.",
            "Не более 20 км/ч по обочине с включенной аварийкой."
        ],
        correct_index: 0,
        explanation_es: "La rueda de galleta es muy estrecha y reduce la estabilidad. Su velocidad máxima legal está limitada habitualmente a 80 km/h y debe sustituirse de inmediato.",
        explanation_ru: "Докатка (rueda de galleta) рассчитана максимум на 80 км/ч и только для того, чтобы доковылять до ближайшего шиномонтажа.",
        trap_warning: "Максимальная скорость с докаткой — 80 км/ч!",
        linguistic_focus: "Rueda de uso temporal (galleta): velocidad máxima 80 km/h y trayecto indispensable.",
        vocabulary_hints: [
            { word: "máximo 80 km/h", ru: "максимум 80 км/ч" },
            { word: "trayecto indispensable", ru: "необходимый путь до ремонта" }
        ]
    },
    {
        id: "quiz_t12_s29",
        statement_id: "T12_S29",
        section_num: 7,
        question_es: "¿A qué presión de inflado se aconseja mantener habitualmente en el maletero la rueda de repuesto convencional de dimensiones completas?",
        question_ru: "При каком давлении рекомендуется поддерживать в багажнике обычное полноразмерное запасное колесо?",
        options_es: [
            "A la mitad de presión para que no ocupe demasiado volumen en el maletero.",
            "A la presión más alta de las recomendadas por el fabricante para el vehículo a plena carga.",
            "A cero bares, debiendo inflarse únicamente con una bomba manual tras pinchar."
        ],
        options_ru: [
            "При половинном давлении, чтобы колесо занимало меньше места в багажнике.",
            "При самом высоком давлении из рекомендованных производителем для автомобиля с полной загрузкой.",
            "При нулевом давлении, накачивая его только ручным насосом после прокола."
        ],
        correct_index: 1,
        explanation_es: "La rueda de repuesto debe llevarse a la presión más alta estipulada para plena carga; si se monta en vacío, siempre es fácil desinflar un poco.",
        explanation_ru: "Запаску качают по верхней планке (для полной загрузки). Спустить излишек на дороге легко, а накачать спущенное без насоса не выйдет.",
        trap_warning: "Запаску накачивают до САМОГО ВЫСОКОГО давления из таблицы нагрузок!",
        linguistic_focus: "Rueda de repuesto completa: inflar a la presión más alta recomendada para plena carga.",
        vocabulary_hints: [
            { word: "presión más alta", ru: "наивысшее давление" },
            { word: "plena carga", ru: "полная загрузка" }
        ]
    },

    // Section 8: Actuación ante reventón y cadenas de nieve (Q30-Q32)
    {
        id: "quiz_t12_s30",
        statement_id: "T12_S30",
        section_num: 8,
        question_es: "Si mientras circulamos a 100 km/h por una autovía se produce el reventón súbito de una rueda, ¿cuál debe ser la pauta de actuación inmediata al volante?",
        question_ru: "Если при движении со скоростью 100 км/ч по автомагистрали внезапно лопнула шина, каков порядок действий за рулем?",
        options_es: [
            "Pisar a fondo el pedal de freno y tirar del freno de mano para parar en el menor espacio.",
            "Girar el volante con rapidez de un lado a otro para calentar las otras ruedas.",
            "Sujetar firmemente el volante con ambas manos para mantener la trayectoria, levantar suavemente el pie del acelerador y no frenar de forma brusca."
        ],
        options_ru: [
            "Нажать тормоз в пол и затянуть ручник для максимально быстрой остановки.",
            "Быстро крутить руль из стороны в сторону для разогрева остальных колес.",
            "Крепко держать руль двумя руками для сохранения траектории, плавно отпустить газ и не тормозить резко."
        ],
        correct_index: 2,
        explanation_es: "Ante un reventón, clavar el freno causa un trompo o vuelco. Se debe sujetar el volante firmemente, dejar de acelerar y decelerar con suavidad.",
        explanation_ru: "При разрыве шины резкое торможение переворачивает машину! Крепко держите руль двумя руками, плавно отпустите газ и плавно съезжайте на обочину.",
        trap_warning: "При разрыве шины категорически запрещено резко бить по тормозам!",
        linguistic_focus: "Reventón: sujetar firmemente el volante con ambas manos, no frenar bruscamente y decelerar suavemente.",
        vocabulary_hints: [
            { word: "reventón", ru: "разрыв шины" },
            { word: "no frenar de forma brusca", ru: "не тормозить резко" }
        ]
    },
    {
        id: "quiz_t12_s31",
        statement_id: "T12_S31",
        section_num: 8,
        question_es: "Al circular por un tramo de montaña donde la señal R-412 obliga al uso de cadenas de nieve, ¿en qué ruedas es imperativo instalarlas?",
        question_ru: "При движении по горному участку, где знак R-412 обязывает использовать цепи, на какие колеса обязательно их ставить?",
        options_es: [
            "Al menos en las dos ruedas motrices del vehículo (las que reciben la fuerza directa del motor).",
            "Exclusivamente en las ruedas del lado izquierdo para no dañar el arcén.",
            "Únicamente en la rueda de repuesto instalada provisionalmente."
        ],
        options_ru: [
            "Как минимум на два ведущих колеса автомобиля (получающих крутящий момент от двигателя).",
            "Исключительно на колеса левой стороны, чтобы не портить обочину.",
            "Только на временно установленную запаску."
        ],
        correct_index: 0,
        explanation_es: "La ley estipula que las cadenas o elementos antideslizantes deben colocarse al menos en las ruedas que transmiten la tracción del motor.",
        explanation_ru: "Цепи противоскольжения ставятся КАК МИНИМУМ на ВЕДУЩИЕ колеса (ruedas motrices).",
        trap_warning: "Цепи ставят на ведущие колеса (motrices), а не на любые!",
        linguistic_focus: "Cadenas de nieve: obligatorias al menos en las ruedas motrices.",
        vocabulary_hints: [
            { word: "ruedas motrices", ru: "ведущие колеса" },
            { word: "cadenas de nieve", ru: "цепи противоскольжения" }
        ]
    },
    {
        id: "quiz_t12_s32",
        statement_id: "T12_S32",
        section_num: 8,
        question_es: "Si nuestro turismo tiene configuración de propulsión trasera y debemos montar un único juego de cadenas para nieve, ¿en qué eje debemos colocarlas?",
        question_ru: "Если наш автомобиль заднеприводный и у нас есть один комплект цепей, на какую ось их следует установить?",
        options_es: [
            "En el eje delantero para tener mayor control sobre la dirección del volante.",
            "En el eje trasero, porque es el eje motriz que transmite la potencia del motor al suelo.",
            "En una rueda delantera y otra trasera alternadas en diagonal."
        ],
        options_ru: [
            "На переднюю ось для лучшего контроля за рулением.",
            "На заднюю ось, потому что это ведущая ось, передающая мощность двигателя на дорогу.",
            "На одно переднее и одно заднее колесо по диагонали."
        ],
        correct_index: 1,
        explanation_es: "En vehículos de propulsión trasera, las ruedas motrices son las traseras; por tanto, las cadenas deben instalarse obligatoriamente en el eje trasero.",
        explanation_ru: "Задний привод (propulsión) = ведущие колеса сзади. Цепи ставятся на заднюю ось.",
        trap_warning: "Propulsión trasera = cadenas en eje trasero. Tracción delantera = cadenas en eje delantero.",
        linguistic_focus: "Propulsión trasera: cadenas obligatorias en el eje trasero por ser el eje motriz.",
        vocabulary_hints: [
            { word: "propulsión trasera", ru: "задний привод" },
            { word: "eje motriz", ru: "ведущая ось" }
        ]
    },

    // Section 9: Sistema eléctrico, batería y bornes (Q33-Q35)
    {
        id: "quiz_t12_s33",
        statement_id: "T12_S33",
        section_num: 9,
        question_es: "¿Qué elemento mecánico es el encargado de recargar la batería y suministrar electricidad a los circuitos del coche mientras el motor está en marcha?",
        question_ru: "Какой механический узел отвечает за подзарядку аккумулятора и питание электропотребителей машины во время работы двигателя?",
        options_es: [
            "El motor de arranque mediante un sistema de condensadores de alta capacidad.",
            "La bomba de gasolina a través de la presión del combustible.",
            "El alternador, impulsado mecánicamente por el propio motor térmico."
        ],
        options_ru: [
            "Стартер с помощью конденсаторов высокой емкости.",
            "Бензонасос за счет давления топлива.",
            "Генератор (альтернатор), приводимый в движение самим двигателем."
        ],
        correct_index: 2,
        explanation_es: "El alternador genera corriente eléctrica con el motor en marcha, recargando la batería y alimentando las luces, la radio y la electrónica.",
        explanation_ru: "При работающем моторе электричество вырабатывает ГЕНЕРАТОР (alternador). Стартер нужен только для запуска двигателя.",
        trap_warning: "Аккумулятор питает стартер при запуске, но на ходу электричество дает генератор (alternador)!",
        linguistic_focus: "Alternador: recarga la batería y abastece la electricidad con motor en marcha.",
        vocabulary_hints: [
            { word: "alternador", ru: "генератор" },
            { word: "motor de arranque", ru: "стартер" }
        ]
    },
    {
        id: "quiz_t12_s34",
        statement_id: "T12_S34",
        section_num: 9,
        question_es: "Si al revisar una batería que requiere mantenimiento se observa que las placas de plomo están descubiertas por falta de electrolito, ¿qué fluido se debe añadir?",
        question_ru: "Если при осмотре обслуживаемого аккумулятора видно, что свинцовые пластины оголены из-за нехватки электролита, какую жидкость нужно долить?",
        options_es: [
            "Exclusivamente agua destilada, pues el ácido sulfúrico no se evapora.",
            "Ácido sulfúrico concentrado para devolverle la densidad original.",
            "Agua mineral con gas para acelerar la reacción química."
        ],
        options_ru: [
            "Исключительно дистиллированную воду, поскольку серная кислота не испаряется.",
            "Концентрированную серную кислоту для восстановления плотности.",
            "Газированную минеральную воду для ускорения химической реакции."
        ],
        correct_index: 0,
        explanation_es: "En una batería con tapones solo se evapora el agua por calor. Debe rellenarse ÚNICAMENTE con agua destilada hasta cubrir las placas. Jamás añadir ácido.",
        explanation_ru: "В аккумуляторе выкипает ТОЛЬКО вода! Кислота не испаряется. Доливать можно ИСКЛЮЧИТЕЛЬНО дистиллированную воду.",
        trap_warning: "Ловушка DGT: в аккумулятор доливают ТОЛЬКО дистиллированную воду, кислоту доливать ЗАПРЕЩЕНО!",
        linguistic_focus: "Mantenimiento de batería: rellenar exclusivamente con agua destilada; nunca con ácido.",
        vocabulary_hints: [
            { word: "agua destilada", ru: "дистиллированная вода" },
            { word: "ácido sulfúrico", ru: "серная кислота" }
        ]
    },
    {
        id: "quiz_t12_s35",
        statement_id: "T12_S35",
        section_num: 9,
        question_es: "¿Cómo se deben proteger y mantener los bornes metálicos de la batería del automóvil para evitar su sulfatación?",
        question_ru: "Как следует защищать и обслуживать металлические клеммы аккумулятора автомобиля для предотвращения сульфатации?",
        options_es: [
            "Dejándolos flojos para que puedan disipar el exceso de corriente estática a la carrocería.",
            "Manteniéndolos bien apretados, limpios de óxido y cubiertos con una ligera capa de vaselina o grasa neutra.",
            "Pintándolos con esmalte sintético de color rojo para mejorar la conductividad."
        ],
        options_ru: [
            "Оставляя их незатянутыми для отвода статического электричества на кузов.",
            "Поддерживая их надежно затянутыми, чистыми от окислов и покрытыми тонким слоем вазелина или нейтральной смазки.",
            "Покрасив их красной эмалью для улучшения проводимости."
        ],
        correct_index: 1,
        explanation_es: "Los bornes deben estar apretados y limpios. La vaselina o grasa neutra crea una película protectora que evita que se forme sulfato (polvillo blanco corrosivo).",
        explanation_ru: "Клеммы должны быть плотно затянуты, а тонкий слой технического вазелина защищает их от окисления и сульфатации.",
        trap_warning: "Вазелин или нейтральная смазка защищают клеммы от сульфатации и плохого контакта!",
        linguistic_focus: "Bornes de batería: limpios, apretados y protegidos con vaselina o grasa neutra.",
        vocabulary_hints: [
            { word: "bornes de batería", ru: "клеммы аккумулятора" },
            { word: "vaselina / grasa neutra", ru: "вазелин / нейтральная смазка" }
        ]
    },

    // Section 10: Sistema de escape, humos y amortiguadores (Q36-Q38)
    {
        id: "quiz_t12_s36",
        statement_id: "T12_S36",
        section_num: 10,
        question_es: "Si por el tubo de escape de nuestro automóvil sale de manera permanente un humo espeso de color azulado o blanco-azulado con el motor caliente, ¿qué avería nos señala?",
        question_ru: "Если из выхлопной трубы прогретого автомобиля постоянно идет густой сизый или синеватый дым, на какую неисправность это указывает?",
        options_es: [
            "Que el filtro de partículas diésel está funcionando a su máxima potencia de autolimpieza.",
            "Que el depósito de gasolina contiene agua procedente de las lluvias.",
            "Que el motor está quemando aceite lubricante en las cámaras de combustión por desgaste interno de segmentos o válvulas."
        ],
        options_ru: [
            "Что сажевый фильтр работает в режиме максимальной самоочистки.",
            "Что в бензобак попала дождевая вода.",
            "Что двигатель сжигает моторное масло в камерах сгорания из-за износа колец или клапанов."
        ],
        correct_index: 2,
        explanation_es: "El humo azulado persistente denota paso y quema de aceite en los cilindros, provocado por holgura en los segmentos del pistón o guías de válvula.",
        explanation_ru: "Сизый (синеватый) дым из выхлопной трубы — безошибочный признак того, что мотор «жрет» и сжигает масло в цилиндрах.",
        trap_warning: "Сизый (голубоватый) дым = горит моторное масло! Черный дым = избыток топлива.",
        linguistic_focus: "Humo azulado: el motor quema aceite lubricante en los cilindros.",
        vocabulary_hints: [
            { word: "humo azulado", ru: "сизый/синеватый дым" },
            { word: "quemar aceite", ru: "сжигать масло" }
        ]
    },
    {
        id: "quiz_t12_s37",
        statement_id: "T12_S37",
        section_num: 10,
        question_es: "¿Qué defecto mecánico suele revelar la emisión continuada de humo negro por el tubo de escape de un vehículo al acelerar?",
        question_ru: "Какую механическую проблему обычно выявляет постоянный выброс черного дыма из выхлопной трубы при разгоне?",
        options_es: [
            "Una mezcla excesivamente rica en combustible o falta de aire por encontrarse el filtro de aire sucio u obstruido.",
            "Que el líquido refrigerante se ha congelado dentro del radiador.",
            "Que el catalizador está fabricando oxígeno de forma excesiva."
        ],
        options_ru: [
            "Слишком богатую топливную смесь или нехватку воздуха из-за грязного/забитого воздушного фильтра.",
            "Что охлаждающая жидкость замерзла внутри радиатора.",
            "Что катализатор вырабатывает избыточное количество кислорода."
        ],
        correct_index: 0,
        explanation_es: "El humo negro se debe a combustible mal quemado (hollín). La causa más frecuente es un filtro de aire tupido que no deja entrar suficiente oxígeno a la mezcla.",
        explanation_ru: "Черный дым — неполное сгорание топлива (сажа). Чаще всего виноват забитый воздушный фильтр, перекрывший кислород мотору.",
        trap_warning: "Черный дым = переобогащенная смесь или грязный воздушный фильтр (filtro de aire sucio)!",
        linguistic_focus: "Humo negro: mala combustión, mezcla rica o filtro de aire sucio.",
        vocabulary_hints: [
            { word: "humo negro", ru: "черный дым" },
            { word: "filtro de aire sucio", ru: "забитый воздушный фильтр" }
        ]
    },
    {
        id: "quiz_t12_s38",
        statement_id: "T12_S38",
        section_num: 10,
        question_es: "¿Qué riesgos de seguridad vial y efectos directos ocasiona circular con los amortiguadores de la suspensión gastados o en mal estado?",
        question_ru: "К каким рискам безопасности и последствиям приводит езда с изношенными или неисправными амортизаторами?",
        options_es: [
            "El coche reduce el consumo de carburante y la distancia de frenado se acorta a la mitad.",
            "Aumenta la distancia de frenado hasta en un 50%, provoca balanceos y cabeceos de la carrocería y produce desgaste a parches en los neumáticos.",
            "Las luces de cruce se apagan automáticamente en curvas para evitar deslumbrar."
        ],
        options_ru: [
            "Автомобиль снижает расход топлива, а тормозной путь сокращается в два раза.",
            "Увеличивается тормозной путь на величину до 50%, раскачивается кузов и появляется пятнистый износ шин.",
            "Ближний свет фар автоматически выключается в поворотах во избежание ослепления."
        ],
        correct_index: 1,
        explanation_es: "Los amortiguadores mantienen la rueda pegada al suelo. Si fallan, el coche bota, la frenada se alarga hasta un 50% y los neumáticos se gastan a parches irregulares.",
        explanation_ru: "Изношенные амортизаторы удлиняют тормозной путь до 50%! Колеса подпрыгивают, стираясь неравномерными «пятнами» (a parches).",
        trap_warning: "Плохие амортизаторы удлиняют тормозной путь ДО 50% и вызывают пятнистый износ шин (desgaste a parches)!",
        linguistic_focus: "Amortiguadores en mal estado: aumentan la distancia de frenado hasta un 50% y causan desgaste a parches.",
        vocabulary_hints: [
            { word: "amortiguadores gastados", ru: "изношенные амортизаторы" },
            { word: "hasta un 50% más", ru: "до 50% длиннее" },
            { word: "desgaste a parches", ru: "пятнистый износ шин" }
        ]
    }
];

console.log('Writing data files for Tema 12...');

const rulesPath = path.join(ROOT_DIR, 'data', 'tema_12_linguistic_rules.json');
const quizPath = path.join(ROOT_DIR, 'data', 'tema_12_quiz.json');

fs.writeFileSync(rulesPath, JSON.stringify(rules, null, 2), 'utf-8');
console.log(`✓ Saved ${rules.length} rules to ${rulesPath}`);

fs.writeFileSync(quizPath, JSON.stringify(quizBank, null, 2), 'utf-8');
console.log(`✓ Saved ${quizBank.length} quiz questions to ${quizPath}`);

// Verify answer distribution
const distribution = { 0: 0, 1: 0, 2: 0 };
quizBank.forEach(q => distribution[q.correct_index] = (distribution[q.correct_index] || 0) + 1);
console.log('Answer distribution:', distribution);
