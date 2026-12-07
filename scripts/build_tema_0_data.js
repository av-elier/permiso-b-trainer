/**
 * Generator script for Tema 0: Definiciones generales (Conceptos básicos y clasificación)
 * Produces:
 *  - data/tema_0_linguistic_rules.json (38 atomic deontic statements with linguistic breakdown & legal vocabulary)
 *  - data/tema_0_quiz.json (38 verified DGT questions with 13 A, 13 B, 12 C distribution, authentic distractors and explanations)
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

const rules = [
    // Section 1: Concepto de vehículo y clasificación básica (S01-S04)
    {
        id: "T00_S01",
        section_num: 1,
        source_text_es: "A efectos de la legislación sobre tráfico, se entiende por vehículo todo aparato apto para circular por las vías o terrenos públicos o privados aptos para el tráfico rodado, independientemente de que disponga o no de motor.",
        translation_ru: "В целях законодательства о дорожном движении под транспортным средством понимается любое устройство, пригодное для движения по дорогам или общественным либо частным территориям, открытым для движения, независимо от наличия или отсутствия двигателя.",
        linguistic_breakdown: {
            syntax_pattern: "Locución prepositiva de delimitación legal ('A efectos de la legislación sobre tráfico') + Pasiva refleja definitoria ('se entiende por vehículo') + Sujeto definitorio universal ('todo aparato apto para circular...') + Concesiva de independencia técnica ('independientemente de que disponga o no de motor')",
            deontic_modality: "Definición jurídica marco",
            modality_markers: ["se entiende por", "todo aparato apto", "independientemente de que disponga o no"],
            target_subjects: ["aparatos rodantes", "usuarios de la vía"],
            conditions_and_exceptions: "Abarca ciclos, patinetes, vehículos de tracción animal y vehículos a motor.",
            legal_consequences: "Estar sometido a la Ley sobre Tráfico y al Reglamento General de Circulación."
        },
        key_vocabulary: [
            { term_es: "vehículo", term_ru: "транспортное средство", context: "definición genérica de aparato rodante apto para circular" },
            { term_es: "apto para circular", term_ru: "пригодный для движения", context: "requisito funcional operativo" },
            { term_es: "tráfico rodado", term_ru: "колесное движение / дорожное движение", context: "circulación ordinaria de vehículos" },
            { term_es: "vías o terrenos públicos o privados", term_ru: "общественные или частные дороги/территории", context: "ámbito de aplicación de la ley" }
        ]
    },
    {
        id: "T00_S02",
        section_num: 1,
        source_text_es: "Vehículo de motor es aquel vehículo provisto de un motor para su propulsión; la ley excluye expresamente de esta consideración a los ciclomotores, los tranvías, los vehículos para personas de movilidad reducida, los ciclos de pedaleo asistido y los vehículos de movilidad personal (VMP).",
        translation_ru: "Механическое транспортное средство (vehículo de motor) — это транспортное средство, оснащенное двигателем для приведения его в движение; закон прямо исключает из этой категории мопеды, трамваи, ТС для лиц с ограниченной подвижностью, велосипеды с ассистентом педалирования и средства индивидуальной мобильности (VMP).",
        linguistic_breakdown: {
            syntax_pattern: "Definición atributiva ('Vehículo de motor es aquel vehículo provisto de...') + Coordinada adversativa con exclusión taxativa ('la ley excluye expresamente de esta consideración a...') + Enumeración exhaustiva de exclusiones",
            deontic_modality: "Delimitación conceptual y exclusión taxativa deóntica",
            modality_markers: ["provisto de un motor", "excluye expresamente", "de esta consideración"],
            target_subjects: ["ciclomotores", "tranvías", "vehículos de movilidad reducida", "VMP", "bicicletas eléctricas"],
            conditions_and_exceptions: "Tener motor NO convierte automáticamente a un aparato en 'vehículo de motor' si la ley lo excluye.",
            legal_consequences: "Las señales de prohibición que rezan 'prohibido a vehículos de motor' no afectan a los ciclomotores salvo especificación."
        },
        key_vocabulary: [
            { term_es: "vehículo de motor", term_ru: "механическое транспортное средство", context: "concepto legal con exclusiones específicas" },
            { term_es: "propulsión", term_ru: "приведение в движение / тяга", context: "fuerza motriz para avanzar" },
            { term_es: "excluye expresamente", term_ru: "прямо исключает", context: "cláusula legal restrictiva" },
            { term_es: "ciclomotor", term_ru: "мопед", context: "vehículo con motor pero legalmente no considerado vehículo de motor" }
        ]
    },
    {
        id: "T00_S03",
        section_num: 1,
        source_text_es: "Automóvil es el vehículo de motor que sirve normalmente para el transporte de personas o cosas, o de ambas a la vez, o para la tracción de otros vehículos con aquel fin, quedando excluidos de esta definición los vehículos especiales.",
        translation_ru: "Автомобиль — это механическое транспортное средство, предназначенное обычно для перевозки людей или грузов, либо того и другого одновременно, или для буксировки других транспортных средств с этой целью; из этого определения исключаются специальные транспортные средства.",
        linguistic_breakdown: {
            syntax_pattern: "Definición nuclear ('Automóvil es el vehículo de motor que...') + Adverbio delimitador modal ('normalmente') + Finalidades disyuntivas ('para el transporte de... o la tracción...') + Cláusula absolutiva de exclusión ('quedando excluidos de esta definición los vehículos especiales')",
            deontic_modality: "Definición legal de categoría con exclusión reglamentaria",
            modality_markers: ["sirve normalmente para", "con aquel fin", "quedando excluidos"],
            target_subjects: ["automóviles", "vehículos especiales"],
            conditions_and_exceptions: "Los tractores agrícolas y máquinas de obras tienen motor pero son vehículos especiales, NO automóviles.",
            legal_consequences: "Afecta a la tipología de permisos requeridos (B vs LVA/licencias especiales) e inspecciones ITV."
        },
        key_vocabulary: [
            { term_es: "automóvil", term_ru: "автомобиль", context: "vehículo de motor para personas/carga con exclusión de vehículos especiales" },
            { term_es: "transporte de personas o cosas", term_ru: "перевозка людей или грузов", context: "función primaria del automóvil" },
            { term_es: "tracción de otros vehículos", term_ru: "буксировка / тяга других ТС", context: "función de arrastre autorizada" },
            { term_es: "vehículos especiales", term_ru: "специальные транспортные средства", context: "maquinaria agrícola y de obras exceptuada de automóvil" }
        ]
    },
    {
        id: "T00_S04",
        section_num: 1,
        source_text_es: "Ciclo es el vehículo de dos ruedas por lo menos, accionado por el esfuerzo muscular de las personas que lo ocupan, en particular mediante pedales o manivelas; la bicicleta es un ciclo de dos ruedas accionado exclusivamente por el esfuerzo humano.",
        translation_ru: "Цикл (велосипедное ТС) — это транспортное средство, имеющее как минимум два колеса, приводимое в движение мускульным усилием находящихся на нем лиц, в частности с помощью педалей или рукояток; велосипед — это двухколесный цикл, приводимый в движение исключительно мускульной силой человека.",
        linguistic_breakdown: {
            syntax_pattern: "Definición genérica ('Ciclo es el vehículo de dos ruedas por lo menos...') + Participio modal pasivo ('accionado por el esfuerzo muscular...') + Ejemplificación instrumental ('en particular mediante pedales o manivelas') + Yuxtaposición definitoria específica ('la bicicleta es un ciclo de dos ruedas...')",
            deontic_modality: "Definición estructural técnica",
            modality_markers: ["por lo menos", "accionado por el esfuerzo muscular", "en particular"],
            target_subjects: ["ciclos", "bicicletas"],
            conditions_and_exceptions: "Pueden tener más de 2 ruedas (triciclos, cuatriciclos a pedales).",
            legal_consequences: "Sujetos a las normas de circulación por arcén o calzada ciclista y casco obligatorio en interurbano."
        },
        key_vocabulary: [
            { term_es: "ciclo", term_ru: "цикл / велосипедное транспортное средство", context: "categoría genérica de propulsión muscular" },
            { term_es: "esfuerzo muscular", term_ru: "мускульное усилие", context: "fuente de energía humana" },
            { term_es: "pedales o manivelas", term_ru: "педали или рукоятки", context: "mecanismo de transmisión" },
            { term_es: "dos ruedas por lo menos", term_ru: "минимум два колеса", context: "parámetro geométrico legal" }
        ]
    },

    // Section 2: Ciclos asistidos, VMP y Ciclomotores (S05-S10)
    {
        id: "T00_S05",
        section_num: 2,
        source_text_es: "La bicicleta de pedales con pedaleo asistido (EPAC) es un ciclo equipado con un motor eléctrico auxiliar cuya potencia continua nominal máxima no supera los 250 W, y cuya propulsión se interrumpe preceptivamente cuando el ciclista deja de pedalear o cuando la velocidad alcanza los 25 km/h, conservando la calificación legal de ciclo.",
        translation_ru: "Велосипед с ассистентом педалирования (EPAC) — это велосипед, оснащенный вспомогательным электродвигателем, максимальная номинальная длительная мощность которого не превышает 250 Вт, а подача мощности обязательно прекращается, когда велосипедист перестает крутить педали или когда скорость достигает 25 км/ч, сохраняя юридический статус велосипеда.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto específico ('La bicicleta con pedaleo asistido') + Definición técnica ('es un ciclo equipado con...') + Relativas adjetivas limitativas ('cuya potencia... no supera los 250 W', 'cuya propulsión se interrumpe preceptivamente...') + Adverbio deóntico ('preceptivamente') + Condicionales temporales de corte ('cuando deja de...', 'cuando alcanza los 25 km/h')",
            deontic_modality: "Requisito técnico obligatorio de homologación",
            modality_markers: ["no supera los 250 W", "se interrumpe preceptivamente", "alcanza los 25 km/h", "conservando la calificación legal de ciclo"],
            target_subjects: ["bicicletas EPAC", "ciclistas"],
            conditions_and_exceptions: "Si el motor funciona sin pedalear (acelerador libre) o supera 250 W / 25 km/h, pasa a ser ciclomotor L1e-A / L1e-B.",
            legal_consequences: "No requiere seguro obligatorio, matriculación ni permiso de conducción mientras cumpla estos límites."
        },
        key_vocabulary: [
            { term_es: "pedaleo asistido (EPAC)", term_ru: "ассистирование педалированию", context: "ayuda al pedaleo sin sustituirlo" },
            { term_es: "potencia continua nominal 250 W", term_ru: "номинальная непрерывная мощность 250 Вт", context: "límite máximo legal de potencia" },
            { term_es: "corte a 25 km/h", term_ru: "отсечка мощности на 25 км/ч", context: "desconexión automática del motor" },
            { term_es: "se interrumpe preceptivamente", term_ru: "обязательно прекращается", context: "mandato legal de corte de asistencia" }
        ]
    },
    {
        id: "T00_S06",
        section_num: 2,
        source_text_es: "El Vehículo de Movilidad Personal (VMP) es aquel vehículo de una o más ruedas dotado de una única plaza y propulsado exclusivamente por motores eléctricos que proporcionan una velocidad máxima por diseño comprendida entre 6 y 25 km/h; solo puede tener asiento si dispone de sistema de autoequilibrado, y tiene terminantemente prohibido circular por aceras, autopistas, autovías, vías interurbanas y túneles urbanos.",
        translation_ru: "Средство индивидуальной мобильности (VMP / электросамокат) — это транспортное средство с одним или несколькими колесами, рассчитанное на одно место и приводимое в движение исключительно электродвигателями, развивающими максимальную конструктивную скорость от 6 до 25 км/ч; сиденье разрешено только при наличии системы самобалансировки, а движение по тротуарам, автомагистралям, автострадам, загородным дорогам и городским туннелям категорически запрещено.",
        linguistic_breakdown: {
            syntax_pattern: "Definición estricta de VMP ('es aquel vehículo de una o más ruedas dotado de...') + Restricciones de ocupación ('una única plaza') y propulsión ('exclusivamente por motores eléctricos') + Rango de velocidad ('entre 6 y 25 km/h') + Condición de asiento ('solo puede... si dispone de autoequilibrado') + Prohibición expresa reforzada ('tiene terminantemente prohibido circular por...')",
            deontic_modality: "Definición restrictiva y régimen prohibitivo absoluto",
            modality_markers: ["única plaza", "exclusivamente por motores eléctricos", "entre 6 y 25 km/h", "solo puede si", "terminantemente prohibido"],
            target_subjects: ["conductores de VMP", "patinetes eléctricos"],
            conditions_and_exceptions: "Patinetes con asiento sin autoequilibrado se catalogan como ciclomotores (requieren placa, seguro y permiso).",
            legal_consequences: "Infracción grave por circular por aceras o vías interurbanas sancionada con 200 euros."
        },
        key_vocabulary: [
            { term_es: "Vehículo de Movilidad Personal (VMP)", term_ru: "средство индивидуальной мобильности (электросамокат)", context: "vehículo monoplaza eléctrico 6-25 km/h" },
            { term_es: "única plaza", term_ru: "одно посадочное/стоячее место", context: "prohibición estricta de llevar acompañante" },
            { term_es: "autoequilibrado", term_ru: "самобалансировка", context: "condición imprescindible para llevar sillín" },
            { term_es: "prohibición en aceras y túneles", term_ru: "запрет на тротуарах и в туннелях", context: "restricción espacial obligatoria" }
        ]
    },
    {
        id: "T00_S07",
        section_num: 2,
        source_text_es: "El ciclomotor de dos ruedas es un vehículo provisto de un motor de combustión con cilindrada no superior a 50 cm³, o motor eléctrico con potencia no superior a 4 kW, y cuya velocidad máxima por construcción no supera los 45 km/h; legalmente no tiene la consideración de vehículo de motor.",
        translation_ru: "Двухколесный мопед — это транспортное средство, оснащенное двигателем внутреннего сгорания с рабочим объемом не более 50 см³ или электродвигателем мощностью не более 4 кВт, и максимальная конструктивная скорость которого не превышает 45 км/ч; по закону он не считается механическим транспортным средством.",
        linguistic_breakdown: {
            syntax_pattern: "Definición paramétrica ('El ciclomotor de dos ruedas es un vehículo provisto de...') + Límites técnicos disyuntivos ('cilindrada no superior a 50 cm³ o potencia no superior a 4 kW') + Límite de velocidad ('velocidad máxima... no supera los 45 km/h') + Declaración legal negativa contundente ('legalmente no tiene la consideración de vehículo de motor')",
            deontic_modality: "Definición técnica y estatus legal excluyente",
            modality_markers: ["no superior a 50 cm³", "no superior a 4 kW", "no supera los 45 km/h", "no tiene la consideración de vehículo de motor"],
            target_subjects: ["ciclomotores de dos ruedas"],
            conditions_and_exceptions: "Si supera 50 cm³ o 45 km/h, pasa a ser legalmente motocicleta (vehículo de motor).",
            legal_consequences: "Lleva placa amarilla posterior, circula por el arcén si es transitable y requiere permiso AM."
        },
        key_vocabulary: [
            { term_es: "ciclomotor de dos ruedas", term_ru: "двухколесный мопед", context: "vehículo ligero no considerado vehículo de motor" },
            { term_es: "cilindrada ≤ 50 cm³", term_ru: "объем двигателя до 50 см³", context: "techo legal de cubicaje para térmicos" },
            { term_es: "velocidad máxima ≤ 45 km/h", term_ru: "максимальная скорость до 45 км/ч", context: "límite constructivo infranqueable" },
            { term_es: "placa amarilla posterior", term_ru: "желтый задний номерной знак", context: "distintivo identificador de ciclomotor" }
        ]
    },
    {
        id: "T00_S08",
        section_num: 2,
        source_text_es: "El cuatriciclo ligero es un vehículo de cuatro ruedas con una masa en orden de marcha inferior o igual a 425 kg, velocidad máxima por construcción de hasta 45 km/h, y motor de cilindrada máxima de 50 cm³ para gasolina (o potencia máxima de 6 kW para otros motores); a efectos legales se asimila a los ciclomotores y no es vehículo de motor.",
        translation_ru: "Легкий квадрицикл — это четырехколесное транспортное средство с массой в снаряженном состоянии не более 425 кг, конструктивной скоростью до 45 км/ч и рабочим объемом двигателя не более 50 см³ для бензина (или мощностью до 6 кВт для других двигателей); с юридической точки зрения он приравнивается к мопедам и не является механическим транспортным средством.",
        linguistic_breakdown: {
            syntax_pattern: "Definición de categoría ('El cuatriciclo ligero es un vehículo de cuatro ruedas con...') + Triple limitación cuantitativa ('masa ≤ 425 kg', 'velocidad ≤ 45 km/h', 'cilindrada ≤ 50 cm³ o potencia ≤ 6 kW') + Consecuencia legal equiparativa ('a efectos legales se asimila a los ciclomotores y no es vehículo de motor')",
            deontic_modality: "Equiparación jurídica formal",
            modality_markers: ["inferior o igual a 425 kg", "hasta 45 km/h", "se asimila a los ciclomotores", "no es vehículo de motor"],
            target_subjects: ["cuatriciclos ligeros", "microcoches"],
            conditions_and_exceptions: "La masa de las baterías en cuatriciclos eléctricos no se computa en el límite de los 425 kg.",
            legal_consequences: "Se puede conducir con el permiso AM a partir de los 15 años de edad."
        },
        key_vocabulary: [
            { term_es: "cuatriciclo ligero", term_ru: "легкий квадрицикл / микроавтомобиль", context: "vehículo de 4 ruedas asimilado a ciclomotor" },
            { term_es: "masa en orden de marcha ≤ 425 kg", term_ru: "масса в снаряженном состоянии до 425 кг", context: "límite ponderal sin contar baterías" },
            { term_es: "potencia ≤ 6 kW", term_ru: "мощность не более 6 кВт", context: "límite de propulsión eléctrica/diésel" },
            { term_es: "se asimila a ciclomotor", term_ru: "приравнивается к мопеду", context: "estatus legal y normativo" }
        ]
    },
    {
        id: "T00_S09",
        section_num: 2,
        source_text_es: "El vehículo para personas de movilidad reducida es aquel proyectado y construido específicamente para personas con disfunción o incapacidad física, cuya tara no supera los 350 kg y cuya velocidad máxima por construcción no sobrepasa los 45 km/h, careciendo de la consideración legal de vehículo de motor.",
        translation_ru: "Транспортное средство для лиц с ограниченной подвижностью — это ТС, спроектированное и изготовленное специально для лиц с физическими нарушениями или инвалидностью, собственная масса (tara) которого не превышает 350 кг, а максимальная конструктивная скорость не превышает 45 км/ч; оно не имеет юридического статуса механического транспортного средства.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('El vehículo para personas de movilidad reducida') + Definición teleológica ('es aquel proyectado y construido específicamente para...') + Parámetros restrictivos ('tara no supera los 350 kg', 'velocidad no sobrepasa los 45 km/h') + Cláusula legal negativa ('careciendo de la consideración legal de vehículo de motor')",
            deontic_modality: "Definición legal con fines asistenciales y exclusión formal",
            modality_markers: ["específicamente para personas con disfunción", "tara no supera los 350 kg", "careciendo de la consideración de"],
            target_subjects: ["vehículos de movilidad reducida"],
            conditions_and_exceptions: "Circulan por el arcén en vías interurbanas igual que los ciclomotores.",
            legal_consequences: "Exige licencia o permiso de conducción AM."
        },
        key_vocabulary: [
            { term_es: "persona de movilidad reducida", term_ru: "лицо с ограниченной подвижностью / инвалид", context: "usuario específico destinatario" },
            { term_es: "tara ≤ 350 kg", term_ru: "масса без нагрузки до 350 кг", context: "límite estricto de peso en vacío" },
            { term_es: "carencia de consideración de vehículo de motor", term_ru: "отсутствие статуса механического ТС", context: "régimen jurídico análogo a ciclomotor" },
            { term_es: "velocidad máxima 45 km/h", term_ru: "максимальная скорость 45 км/ч", context: "límite máximo de marcha" }
        ]
    },
    {
        id: "T00_S10",
        section_num: 2,
        source_text_es: "El tranvía es el vehículo que marcha por raíles instalados en la vía pública; no se clasifica como vehículo de motor según la LTSV y ostenta prioridad de paso sobre el resto de usuarios en las intersecciones, salvo que la señalización vertical o luminosa disponga expresamente lo contrario.",
        translation_ru: "Трамвай — это транспортное средство, движущееся по рельсам, проложенным на дороге общего пользования; он не классифицируется как механическое ТС согласно закону LTSV и имеет преимущественное право проезда перед остальными участниками на перекрестках, если только знаки или светофоры прямо не предписывают иное.",
        linguistic_breakdown: {
            syntax_pattern: "Definición física operativa ('Tranvía es el vehículo que marcha por raíles...') + Exclusión jurídica explícita ('no se clasifica como vehículo de motor según la LTSV') + Concesión deóntica de privilegio de paso ('y ostenta prioridad de paso sobre el resto...') + Salvedad normativa ('salvo que la señalización... disponga expresamente lo contrario')",
            deontic_modality: "Definición funcional y prerrogativa de prioridad condicionada",
            modality_markers: ["marcha por raíles", "no se clasifica como vehículo de motor", "ostenta prioridad de paso", "salvo que disponga lo contrario"],
            target_subjects: ["tranvías", "demás conductores"],
            conditions_and_exceptions: "Si un semáforo o señal de stop le afecta directamente, el tranvía debe detenerse.",
            legal_consequences: "En intersecciones sin señalizar, el tranvía tiene siempre preferencia venga por la derecha o por la izquierda."
        },
        key_vocabulary: [
            { term_es: "tranvía", term_ru: "трамвай", context: "vehículo guiado por raíles en la vía" },
            { term_es: "marcha por raíles", term_ru: "движется по рельсам", context: "característica definitoria principal" },
            { term_es: "prioridad de paso", term_ru: "преимущество проезда", context: "preferencia general en cruces" },
            { term_es: "salvo señalización en contrario", term_ru: "если знаки не устанавливают иное", context: "cláusula de excepción prioritaria" }
        ]
    },

    // Section 3: Automóviles de dos y tres ruedas (S11-S14)
    {
        id: "T00_S11",
        section_num: 3,
        source_text_es: "La motocicleta de dos ruedas es un automóvil provisto de un motor de combustión con cilindrada superior a 50 cm³ o una velocidad máxima por construcción superior a 45 km/h, constituyendo un vehículo de motor y automóvil a todos los efectos legales.",
        translation_ru: "Двухколесный мотоцикл — это автомобиль, оснащенный двигателем внутреннего сгорания с рабочим объемом более 50 см³ или имеющий конструктивную скорость более 45 км/ч, являющийся механическим транспортным средством и автомобилем в полном объеме законодательства.",
        linguistic_breakdown: {
            syntax_pattern: "Definición taxativa ('La motocicleta de dos ruedas es un automóvil provisto de...') + Condiciones disyuntivas de superación ('cilindrada superior a 50 cm³ o velocidad superior a 45 km/h') + Gerundio de confirmación de estatus ('constituyendo un vehículo de motor y automóvil a todos los efectos legales')",
            deontic_modality: "Definición positiva de categoría reglamentaria",
            modality_markers: ["es un automóvil", "superior a 50 cm³", "superior a 45 km/h", "a todos los efectos legales"],
            target_subjects: ["motocicletas de dos ruedas"],
            conditions_and_exceptions: "Basta con superar uno de los dos límites (50 cm³ o 45 km/h) para que deje de ser ciclomotor y sea motocicleta.",
            legal_consequences: "Requiere permiso A1, A2 o A, matrícula ordinaria de fondo blanco y circulación por calzada general."
        },
        key_vocabulary: [
            { term_es: "motocicleta de dos ruedas", term_ru: "двухколесный мотоцикл", context: "automóvil de dos ruedas de más de 50 cc o 45 km/h" },
            { term_es: "cilindrada superior a 50 cm³", term_ru: "объем двигателя свыше 50 см³", context: "umbral divisor entre ciclomotor y moto" },
            { term_es: "velocidad superior a 45 km/h", term_ru: "скорость свыше 45 км/ч", context: "umbral dinámico de motocicleta" },
            { term_es: "a todos los efectos legales", term_ru: "во всех юридических аспектах", context: "plena consideración de automóvil" }
        ]
    },
    {
        id: "T00_S12",
        section_num: 3,
        source_text_es: "La motocicleta con sidecar es un vehículo de tres ruedas asimétricas respecto a su eje medio longitudinal, provisto de un motor de cilindrada superior a 50 cm³ si es de combustión interna, o cuya velocidad máxima por construcción supera los 45 km/h.",
        translation_ru: "Мотоцикл с коляской (sidecar) — это транспортное средство с тремя колесами, расположенными асимметрично относительно его продольной средней оси, оснащенное двигателем с рабочим объемом более 50 см³ (для ДВС) или конструктивная скорость которого превышает 45 км/ч.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto compuesto ('La motocicleta con sidecar') + Definición morfológica ('es un vehículo de tres ruedas asimétricas respecto a su eje medio longitudinal') + Atributos mecánicos mínimos obligatorios ('cilindrada superior a 50 cm³ o velocidad superior a 45 km/h')",
            deontic_modality: "Definición geométrica y mecánica de homologación",
            modality_markers: ["tres ruedas asimétricas", "eje medio longitudinal", "superior a 50 cm³"],
            target_subjects: ["motocicletas con sidecar"],
            conditions_and_exceptions: "La asimetría de ruedas es la clave que la distingue del vehículo de tres ruedas simétricas.",
            legal_consequences: "Se aplican límites de velocidad idénticos a los de la motocicleta de dos ruedas."
        },
        key_vocabulary: [
            { term_es: "motocicleta con sidecar", term_ru: "мотоцикл с боковым прицепом / коляской", context: "moto con tres ruedas asimétricas" },
            { term_es: "ruedas asimétricas", term_ru: "асимметричные колеса", context: "disposición geométrica lateral" },
            { term_es: "eje medio longitudinal", term_ru: "продольная средняя ось", context: "línea imaginaria central del vehículo" },
            { term_es: "sidecar", term_ru: "боковая коляска", context: "habitáculo auxiliar acoplado" }
        ]
    },
    {
        id: "T00_S13",
        section_num: 3,
        source_text_es: "El vehículo de tres ruedas es un automóvil de tres ruedas simétricas respecto a su eje longitudinal medio, equipado con un motor de cilindrada superior a 50 cm³ si es de combustión, o una velocidad máxima superior a 45 km/h, catalogado como automóvil independiente de las motocicletas.",
        translation_ru: "Трехколесное транспортное средство (трицикл) — это автомобиль с тремя колесами, расположенными симметрично относительно его средней продольной оси, оснащенный двигателем с рабочим объемом более 50 см³ (при ДВС) или скоростью более 45 км/ч, классифицируемый как автомобиль отдельно от мотоциклов.",
        linguistic_breakdown: {
            syntax_pattern: "Definición de clase ('El vehículo de tres ruedas es un automóvil...') + Restricción geométrica esencial ('de tres ruedas simétricas respecto a su eje longitudinal medio') + Parámetros mecánicos de corte + Participio clasificatorio ('catalogado como automóvil independiente...')",
            deontic_modality: "Clasificación formal en catálogo de vehículos",
            modality_markers: ["ruedas simétricas", "superior a 50 cm³", "catalogado como automóvil"],
            target_subjects: ["vehículos de tres ruedas", "triciclos a motor"],
            conditions_and_exceptions: "Deben ser simétricas; si son asimétricas es motocicleta con sidecar.",
            legal_consequences: "Requiere permiso de la clase B (a partir de los 21 años para potencias superiores a 15 kW) o permiso A."
        },
        key_vocabulary: [
            { term_es: "vehículo de tres ruedas", term_ru: "трехколесное ТС / трицикл", context: "automóvil de 3 ruedas simétricas" },
            { term_es: "ruedas simétricas", term_ru: "симметричные колеса", context: "disposición equidistante respecto al eje" },
            { term_es: "catalogado como automóvil", term_ru: "классифицирован как автомобиль", context: "estatus legal diferenciado de ciclomotores" },
            { term_es: "límite de 15 kW", term_ru: "порог мощности 15 кВт", context: "condiciona la edad mínima a 21 años con carnet B" }
        ]
    },
    {
        id: "T00_S14",
        section_num: 3,
        source_text_es: "El cuatriciclo pesado (o no ligero) es un automóvil de cuatro ruedas cuya masa en orden de marcha no excede de 450 kg (o 550 kg para vehículos destinados al transporte de mercancías), con una potencia máxima neta del motor inferior o igual a 15 kW, teniendo la consideración legal de vehículo de tres ruedas a efectos de permiso B.",
        translation_ru: "Тяжелый (не легкий) квадрицикл — это четырехколесный автомобиль, масса которого в снаряженном состоянии не превышает 450 кг (или 550 кг для ТС, предназначенных для перевозки грузов), с максимальной полезной мощностью двигателя не более 15 кВт, имеющий юридический статус трехколесного ТС для целей водительского удостоверения категории B.",
        linguistic_breakdown: {
            syntax_pattern: "Definición de subclase ('El cuatriciclo pesado es un automóvil de cuatro ruedas...') + Restricción de masa dual ('cuya masa... no excede de 450 kg o 550 kg...') + Restricción de potencia ('potencia máxima neta ≤ 15 kW') + Gerundio de asimilación jurídica ('teniendo la consideración legal de vehículo de tres ruedas')",
            deontic_modality: "Definición reglamentaria y asimilación competencial",
            modality_markers: ["no excede de 450 kg", "550 kg para mercancías", "inferior o igual a 15 kW", "consideración legal de vehículo de tres ruedas"],
            target_subjects: ["cuatriciclos pesados", "quads"],
            conditions_and_exceptions: "No se puede conducir con permiso AM; requiere obligatoriamente permiso B.",
            legal_consequences: "Velocidad máxima limitada a 70 km/h en carretera salvo especificación de fabricante."
        },
        key_vocabulary: [
            { term_es: "cuatriciclo pesado (no ligero)", term_ru: "тяжелый квадрицикл (не легкий)", context: "automóvil de 4 ruedas hasta 15 kW" },
            { term_es: "masa en orden de marcha 450/550 kg", term_ru: "снаряженная масса 450/550 кг", context: "límite personas / mercancías" },
            { term_es: "potencia neta ≤ 15 kW", term_ru: "полезная мощность до 15 кВт", context: "límite absoluto para no ser turismo" },
            { term_es: "exige permiso B", term_ru: "требует водительские права категории B", context: "habilitación para conducir obligatoria" }
        ]
    },

    // Section 4: Automóviles destinados al transporte de personas y mixto (S15-S19)
    {
        id: "T00_S15",
        section_num: 4,
        source_text_es: "El turismo es el automóvil destinado al transporte de personas que tiene, por lo menos, cuatro ruedas y que cuenta con un máximo de nueve plazas autorizadas incluida la del conductor.",
        translation_ru: "Легковой автомобиль (turismo) — это автомобиль, предназначенный для перевозки людей, имеющий не менее четырех колес и рассчитанный максимум на девять разрешенных мест, включая место водителя.",
        linguistic_breakdown: {
            syntax_pattern: "Definición canónica ('El turismo es el automóvil destinado al...') + Finalidad primordial ('transporte de personas') + Requisitos copulativos ('que tiene por lo menos cuatro ruedas y que cuenta con un máximo de nueve plazas...') + Cómputo inclusivo ('incluida la del conductor')",
            deontic_modality: "Definición esencial y umbral numérico estricto",
            modality_markers: ["por lo menos cuatro ruedas", "máximo de nueve plazas", "incluida la del conductor"],
            target_subjects: ["turismos"],
            conditions_and_exceptions: "Si tiene más de 9 plazas (por ejemplo, 10 plazas), pasa a ser autobús o autocar.",
            legal_consequences: "Es el vehículo principal autorizado para la conducción con el permiso ordinario de la clase B."
        },
        key_vocabulary: [
            { term_es: "turismo", term_ru: "легковой автомобиль", context: "automóvil de personas hasta 9 plazas" },
            { term_es: "nueve plazas autorizadas", term_ru: "девять разрешенных мест", context: "límite máximo legal para carnet B" },
            { term_es: "incluida la del conductor", term_ru: "включая место водителя", context: "fórmula de cómputo reglamentaria DGT" },
            { term_es: "transporte de personas", term_ru: "перевозка людей", context: "destinación de uso exclusiva/principal" }
        ]
    },
    {
        id: "T00_S16",
        section_num: 4,
        source_text_es: "El derivado de turismo es un automóvil destinado a servicios o a transporte exclusivo de mercancías, derivado directamente de un turismo del cual conserva enteramente la carrocería y que dispone únicamente de una sola fila de asientos delanteros.",
        translation_ru: "Автомобиль на базе легкового (derivado de turismo) — это автомобиль, предназначенный для сервисных служб или исключительно для перевозки грузов, созданный непосредственно на базе легкового автомобиля, от которого он полностью сохраняет кузов, и оснащенный только одним рядом передних сидений.",
        linguistic_breakdown: {
            syntax_pattern: "Definición técnica ('El derivado de turismo es un automóvil destinado a...') + Finalidades exclusivas ('servicios o transporte exclusivo de mercancías') + Participio de filiación constructiva ('derivado directamente de un turismo') + Relativas restrictivas ('del cual conserva enteramente la carrocería', 'dispone únicamente de una sola fila de asientos delanteros')",
            deontic_modality: "Definición morfológica y limitación funcional obligatoria",
            modality_markers: ["transporte exclusivo de mercancías", "conserva enteramente la carrocería", "únicamente de una sola fila de asientos"],
            target_subjects: ["derivados de turismo"],
            conditions_and_exceptions: "No se le pueden añadir asientos traseros; si los llevara, sería turismo o vehículo mixto.",
            legal_consequences: "Velocidad máxima de 100 km/h en autopistas y autovías (inferior a los 120 km/h de un turismo)."
        },
        key_vocabulary: [
            { term_es: "derivado de turismo", term_ru: "автомобиль на базе легкового (коммерческий фургон)", context: "turismo adaptado solo para mercancías" },
            { term_es: "conserva la carrocería", term_ru: "сохраняет кузов", context: "identidad exterior idéntica a turismo" },
            { term_es: "una sola fila de asientos", term_ru: "один-единственный ряд сидений", context: "conductor y acompañante sin plazas traseras" },
            { term_es: "transporte exclusivo de mercancías", term_ru: "исключительная перевозка грузов", context: "prohibición de pasajeros atrás" }
        ]
    },
    {
        id: "T00_S17",
        section_num: 4,
        source_text_es: "El vehículo mixto adaptable es el automóvil especialmente dispuesto para el transporte, simultáneo o no, de mercancías y personas hasta un máximo de nueve incluido el conductor, en el que se puede sustituir eventualmente la carga, parcial o totalmente, por personas mediante la adición o abatimiento de asientos.",
        translation_ru: "Грузопассажирский адаптивный автомобиль (vehículo mixto adaptable) — это автомобиль, специально приспособленный для одновременной или раздельной перевозки грузов и людей числом до девяти, включая водителя, в котором груз может временно заменяться (полностью или частично) людьми путем добавления или складывания сидений.",
        linguistic_breakdown: {
            syntax_pattern: "Definición compuesta ('El vehículo mixto adaptable es el automóvil especialmente dispuesto para...') + Modalidad de carga dual ('simultáneo o no, de mercancías y personas') + Límite numérico ('hasta un máximo de nueve incluido el conductor') + Oración adjetiva de flexibilidad modular ('en el que se puede sustituir eventualmente la carga...') + Instrumental ('mediante la adición o abatimiento de asientos')",
            deontic_modality: "Definición funcional polivalente",
            modality_markers: ["simultáneo o no", "hasta un máximo de nueve", "se puede sustituir eventualmente", "mediante la adición"],
            target_subjects: ["vehículos mixtos adaptables"],
            conditions_and_exceptions: "Si transporta personas y carga simultáneamente, la carga debe ir adecuadamente separada por rejilla o mampara homologada.",
            legal_consequences: "Velocidad genérica en autopista/autovía de 100 km/h e ITV con periodicidad más estricta a partir del 2º año."
        },
        key_vocabulary: [
            { term_es: "vehículo mixto adaptable", term_ru: "грузопассажирский адаптивный автомобиль", context: "automóvil polivalente personas/carga" },
            { term_es: "transporte simultáneo o no", term_ru: "одновременная или раздельная перевозка", context: "flexibilidad de configuración interior" },
            { term_es: "sustituir la carga por personas", term_ru: "замена груза пассажирами", context: "modularidad mediante asientos desmontables/abatibles" },
            { term_es: "máximo nueve plazas", term_ru: "максимум девять мест", context: "límite de capacidad máxima con conductor" }
        ]
    },
    {
        id: "T00_S18",
        section_num: 4,
        source_text_es: "El autobús o autocar es el automóvil concebido y construido para el transporte de personas que tiene más de nueve plazas autorizadas incluida la del conductor, quedando incluido en este concepto el trolebús conectado a línea aérea de tensión.",
        translation_ru: "Автобус или автокар — это автомобиль, спроектированный и изготовленный для перевозки людей, имеющий более девяти разрешенных мест, включая место водителя; в это понятие также включается троллейбус, подключенный к контактной воздушной электролинии.",
        linguistic_breakdown: {
            syntax_pattern: "Definición de transporte colectivo ('El autobús o autocar es el automóvil concebido y construido para...') + Umbral cuantitativo de plazas ('más de nueve plazas autorizadas incluida la del conductor') + Inclusión asimilada expresa ('quedando incluido en este concepto el trolebús conectado...')",
            deontic_modality: "Definición reglamentaria de transporte colectivo",
            modality_markers: ["más de nueve plazas autorizadas", "incluida la del conductor", "quedando incluido el trolebús"],
            target_subjects: ["autobuses", "autocares", "trolebuses"],
            conditions_and_exceptions: "Un vehículo con 9 plazas es turismo; a partir de 10 plazas es preceptivamente autobús.",
            legal_consequences: "Exige permiso de conducción de las clases D1 o D y tacógrafo digital en transporte público/pesado."
        },
        key_vocabulary: [
            { term_es: "autobús o autocar", term_ru: "автобус или междугородный автобус", context: "automóvil colectivo de más de 9 plazas" },
            { term_es: "más de nueve plazas", term_ru: "более девяти мест", context: "criterio numérico divisor frente a turismo" },
            { term_es: "trolebús", term_ru: "троллейбус", context: "vehículo eléctrico sin raíles asimilado a autobús" },
            { term_es: "transporte colectivo", term_ru: "общественный/коллективный транспорт", context: "servicio de viajeros" }
        ]
    },
    {
        id: "T00_S19",
        section_num: 4,
        source_text_es: "La autocaravana es un vehículo construido con propósito especial, que incluye un habitáculo vivienda dotado como mínimo de asientos y mesa, camas fijas o convertibles, cocina y armarios sujetos rígidamente, disponiendo de motor propio para su desplazamiento autónomo.",
        translation_ru: "Автодом (autocaravana) — это транспортное средство специального назначения, имеющее жилой салон, оборудованный как минимум сиденьями и столом, стационарными или трансформируемыми кроватями, кухней и жестко закрепленными шкафами, и оснащенный собственным двигателем для автономного передвижения.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('La autocaravana') + Definición clasificatoria ('es un vehículo construido con propósito especial') + Relativa de dotación mínima obligatoria ('que incluye un habitáculo vivienda dotado como mínimo de...') + Enumeración de equipamiento rígidamente fijado + Gerundio de autopropulsión ('disponiendo de motor propio...')",
            deontic_modality: "Definición técnica de equipamiento mínimo de habitabilidad",
            modality_markers: ["propósito especial", "como mínimo de", "sujetos rígidamente", "motor propio"],
            target_subjects: ["autocaravanas"],
            conditions_and_exceptions: "Se diferencia de la caravana en que la autocaravana tiene motor propio y es un automóvil autopropulsado.",
            legal_consequences: "Puede conducirse con carnet B si su MMA no excede de 3.500 kg."
        },
        key_vocabulary: [
            { term_es: "autocaravana", term_ru: "автодом / кемпер", context: "vehículo autopropulsado con vivienda integrada" },
            { term_es: "habitáculo vivienda", term_ru: "жилой модуль", context: "espacio acondicionado para pernoctar" },
            { term_es: "equipamiento fijado rígidamente", term_ru: "жестко закрепленное оборудование", context: "requisito de seguridad estructural" },
            { term_es: "motor propio", term_ru: "собственный двигатель", context: "diferencia clave frente al remolque-caravana" }
        ]
    },

    // Section 5: Automóviles de transporte de mercancías y conjuntos (S20-S26)
    {
        id: "T00_S20",
        section_num: 5,
        source_text_es: "El camión es el automóvil con cuatro ruedas o más, concebido y construido para el transporte exclusivo de mercancías, cuya cabina no está integrada en el resto de la carrocería.",
        translation_ru: "Грузовой автомобиль (camión) — это автомобиль с четырьмя и более колесами, спроектированный и изготовленный исключительно для перевозки грузов, кабина которого не интегрирована в остальную часть кузова.",
        linguistic_breakdown: {
            syntax_pattern: "Definición estructural ('El camión es el automóvil con cuatro ruedas o más...') + Finalidad funcional ('para el transporte exclusivo de mercancías') + Cláusula adjetiva delimitadora de arquitectura vehicular ('cuya cabina no está integrada en el resto de la carrocería')",
            deontic_modality: "Definición arquitectónica vehicular estricta",
            modality_markers: ["cuatro ruedas o más", "transporte exclusivo de mercancías", "cabina no está integrada"],
            target_subjects: ["camiones"],
            conditions_and_exceptions: "Si la cabina estuviera integrada en la carrocería formando un solo volumen, pasaría a ser legalmente un furgón.",
            legal_consequences: "Diferencia de catalogación en la tarjeta ITV y en los límites de velocidad según tramos."
        },
        key_vocabulary: [
            { term_es: "camión", term_ru: "грузовой автомобиль / грузовик", context: "automóvil de carga con cabina separada" },
            { term_es: "cabina no integrada", term_ru: "кабина, не интегрированная в кузов", context: "separación física entre habitáculo y caja" },
            { term_es: "transporte de mercancías", term_ru: "перевозка грузов", context: "destinación comercial exclusiva" },
            { term_es: "carrocería independiente", term_ru: "независимый кузов", context: "estructura modular sobre chasis" }
        ]
    },
    {
        id: "T00_S21",
        section_num: 5,
        source_text_es: "El furgón o furgoneta es el automóvil con cuatro ruedas o más, concebido y construido para el transporte de mercancías, cuya cabina está integrada en el resto de la carrocería formando un único volumen continuo.",
        translation_ru: "Фургон или автофургон (furgón / furgoneta) — это автомобиль с четырьмя и более колесами, спроектированный и изготовленный для перевозки грузов, кабина которого интегрирована в остальную часть кузова, образуя единый непрерывный объем.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto disyuntivo ('El furgón o furgoneta') + Definición técnica ('es el automóvil con cuatro ruedas o más...') + Finalidad comercial ('para el transporte de mercancías') + Característica morfológica diferenciadora ('cuya cabina está integrada en el resto de la carrocería formando un único volumen')",
            deontic_modality: "Definición morfológica distintiva",
            modality_markers: ["cabina está integrada", "formando un único volumen", "transporte de mercancías"],
            target_subjects: ["furgones", "furgonetas"],
            conditions_and_exceptions: "La integración de la cabina es la única diferencia estructural entre el furgón y el camión.",
            legal_consequences: "Velocidad máxima permitida en autopistas y autovías de 90 km/h si su MMA es de hasta 3.500 kg."
        },
        key_vocabulary: [
            { term_es: "furgón / furgoneta", term_ru: "фургон / малотоннажный фургон", context: "automóvil de carga con cabina integrada" },
            { term_es: "cabina integrada", term_ru: "интегрированная кабина", context: "habitáculo de conducción unido a la zona de carga" },
            { term_es: "único volumen continuo", term_ru: "единый монообъем кузова", context: "cuerpo cerrado de chapa continuo" },
            { term_es: "zona de carga", term_ru: "грузовой отсек", context: "espacio para mercancías" }
        ]
    },
    {
        id: "T00_S22",
        section_num: 5,
        source_text_es: "El tractocamión es el automóvil concebido y construido para realizar principalmente el arrastre de un semirremolque, apoyando este sobre su quinta rueda y careciendo por sí mismo de caja propia para transportar carga directa.",
        translation_ru: "Седельный тягач (tractocamión) — это автомобиль, спроектированный и изготовленный главным образом для буксировки полуприцепа, который опирается на его опорно-сцепное устройство («седло»), и не имеющий собственной грузовой платформы для непосредственной перевозки груза.",
        linguistic_breakdown: {
            syntax_pattern: "Definición funcional ('El tractocamión es el automóvil concebido y construido para...') + Adverbio de enfoque primario ('principalmente el arrastre de un semirremolque') + Gerundios de acoplamiento y carencia ('apoyando este sobre su quinta rueda y careciendo por sí mismo de caja propia...')",
            deontic_modality: "Definición de tracción y diseño vehicular",
            modality_markers: ["realizar principalmente el arrastre", "arrastre de un semirremolque", "careciendo de caja propia"],
            target_subjects: ["tractocamiones"],
            conditions_and_exceptions: "No debe confundirse con el tractor agrícola (vehículo especial) ni con el camión ordinario (que lleva caja).",
            legal_consequences: "Al unirse al semirremolque forma legalmente una unidad denominada 'vehículo articulado'."
        },
        key_vocabulary: [
            { term_es: "tractocamión", term_ru: "седельный тягач", context: "automóvil de tracción para semirremolques" },
            { term_es: "arrastre de semirremolque", term_ru: "буксировка полуприцепа", context: "finalidad técnica prioritaria" },
            { term_es: "quinta rueda", term_ru: "седельно-сцепное устройство («седло»)", context: "plato de enganche donde apoya el semirremolque" },
            { term_es: "carente de caja de carga", term_ru: "без грузовой платформы", context: "ausencia de espacio de carga autónomo" }
        ]
    },
    {
        id: "T00_S23",
        section_num: 5,
        source_text_es: "El remolque es un vehículo no autopropulsado diseñado para ser arrastrado; se clasifica en remolque ligero (Masa Máxima Autorizada no superior a 750 kg, que lleva la misma matrícula del vehículo tractor) y remolque no ligero (Masa Máxima Autorizada superior a 750 kg, que exige matrícula roja propia con la letra R, permiso de circulación y seguro independiente).",
        translation_ru: "Прицеп (remolque) — это несамоходное транспортное средство, предназначенное для буксировки; он подразделяется на легкий прицеп (максимально разрешенная масса MMA не более 750 кг, имеет тот же номерной знак, что и тягач) и нелегкий прицеп (MMA более 750 кг, требует собственный красный номерной знак с буквой R, техпаспорт и отдельную страховку).",
        linguistic_breakdown: {
            syntax_pattern: "Definición genérica ('El remolque es un vehículo no autopropulsado diseñado para...') + Clasificación dicotómica obligatoria ('ligero MMA ≤ 750 kg' vs 'no ligero MMA > 750 kg') + Especificaciones legales contrastadas de matriculación y seguro",
            deontic_modality: "Clasificación normativa imperativa y régimen registral",
            modality_markers: ["vehículo no autopropulsado", "ligero no superior a 750 kg", "superior a 750 kg exige matrícula roja", "seguro independiente"],
            target_subjects: ["remolques", "conductores con remolque"],
            conditions_and_exceptions: "Todo remolque no ligero debe contar además con sistema de frenado continuo o por inercia obligatorio.",
            legal_consequences: "Circular con remolque no ligero sin matrícula propia o sin seguro constituye infracción grave o muy grave."
        },
        key_vocabulary: [
            { term_es: "remolque ligero", term_ru: "легкий прицеп (до 750 кг MMA)", context: "no requiere matrícula roja ni seguro propio" },
            { term_es: "remolque no ligero", term_ru: "тяжелый прицеп (более 750 кг MMA)", context: "exige placa roja con R, seguro e ITV propia" },
            { term_es: "no autopropulsado", term_ru: "несамоходный", context: "carece de motor propulsor propio" },
            { term_es: "matrícula roja con letra R", term_ru: "красный номерной знак с буквой R", context: "distintivo legal de remolques pesados" }
        ]
    },
    {
        id: "T00_S24",
        section_num: 5,
        source_text_es: "El semirremolque es un vehículo no autopropulsado diseñado y concebido para ser acoplado a un automóvil tractocamión, sobre el cual reposa directamente una parte del mismo, transfiriéndole una parte sustancial de su propia masa.",
        translation_ru: "Полуприцеп (semirremolque) — это несамоходное транспортное средство, спроектированное и изготовленное для сцепки с седельным тягачом, на который непосредственно опирается его часть, передавая ему значительную долю собственной массы.",
        linguistic_breakdown: {
            syntax_pattern: "Sujeto ('El semirremolque') + Definición técnica funcional ('es un vehículo no autopropulsado diseñado y concebido para ser acoplado a...') + Oración adjetiva de apoyo dinámico ('sobre el cual reposa directamente una parte del mismo') + Gerundio de transferencia de carga ('transfiriéndole una parte sustancial de su propia masa')",
            deontic_modality: "Definición mecánica estricta de acoplamiento",
            modality_markers: ["diseñado para ser acoplado", "reposa directamente sobre", "transfiriéndole una parte sustancial"],
            target_subjects: ["semirremolques"],
            conditions_and_exceptions: "A diferencia del remolque ordinario (que apoya toda su masa en sus propios ejes), el semirremolque transfiere peso al tractor.",
            legal_consequences: "Solo puede ser arrastrado por tractocamiones equipados con plato de enganche homologado."
        },
        key_vocabulary: [
            { term_es: "semirremolque", term_ru: "полуприцеп", context: "vehículo acoplable que transfiere masa al tractor" },
            { term_es: "transferir masa sustancial", term_ru: "передавать значительную часть массы", context: "diferencia física básica frente al remolque" },
            { term_es: "reposar directamente", term_ru: "непосредственно опираться", context: "contacto gravitatorio sobre el pivote del тягача" },
            { term_es: "vehículo tractor", term_ru: "тягач", context: "unidad motriz que soporta y arrastra" }
        ]
    },
    {
        id: "T00_S25",
        section_num: 5,
        source_text_es: "Un vehículo articulado es el conjunto de vehículos constituido por un vehículo de motor acoplado a un semirremolque (tractocamión más semirremolque), a diferencia del tren de carretera, que es el conjunto formado por un vehículo de motor rígido acoplado a uno o más remolques independientes.",
        translation_ru: "Сочлененное транспортное средство (vehículo articulado / автопоезд-тягач) — это состав транспортных средств, состоящий из тягача, сцепленного с полуприцепом; в отличие от автопоезда (tren de carretera), который представляет собой состав из одиночного механического ТС, сцепленного с одним или несколькими независимыми прицепами.",
        linguistic_breakdown: {
            syntax_pattern: "Definición del primer término ('Un vehículo articulado es el conjunto de vehículos constituido por...') + Composición técnica ('tractocamión más semirremolque') + Nexo de contraposición definitoria ('a diferencia del tren de carretera, que es...') + Definición del segundo término con componentes estructurales",
            deontic_modality: "Distinción clasificatoria taxativa",
            modality_markers: ["conjunto de vehículos", "acoplado a un semirremolque", "a diferencia de", "vehículo rígido más remolque"],
            target_subjects: ["vehículos articulados", "trenes de carretera"],
            conditions_and_exceptions: "Popularmente a ambos se les llama 'tráiler' o 'camión con remolque', pero jurídicamente son categorías distintas.",
            legal_consequences: "Afecta a límites de longitud máxima (16,50 m para articulados vs 18,75 m para trenes de carretera ordinarios)."
        },
        key_vocabulary: [
            { term_es: "vehículo articulado", term_ru: "сочлененное ТС (седельный автопоезд)", context: "tractocamión + semirremolque (máx 16,50 m)" },
            { term_es: "tren de carretera", term_ru: "автопоезд с прицепом (грузовик + прицеп)", context: "vehículo de motor + remolque (máx 18,75 m)" },
            { term_es: "conjunto de vehículos", term_ru: "состав транспортных средств", context: "unión de vehículo tractor y arrastrado" },
            { term_es: "longitud máxima autorizada", term_ru: "максимально разрешенная длина", context: "límite dimensional en circulación" }
        ]
    },
    {
        id: "T00_S26",
        section_num: 5,
        source_text_es: "La caravana es un remolque o semirremolque concebido y acondicionado para ser utilizado como vivienda móvil, permitiéndose el uso de su habitáculo únicamente cuando el vehículo se encuentre totalmente estacionado, quedando terminantemente prohibido transportar pasajeros en su interior mientras esté en movimiento.",
        translation_ru: "Караван (прицеп-дача) — это прицеп или полуприцеп, спроектированный и оборудованный для использования в качестве мобильного жилья, причем использование его жилого пространства разрешено исключительно тогда, когда транспортное средство полностью припарковано; перевозка пассажиров внутри каравана во время движения категорически запрещена.",
        linguistic_breakdown: {
            syntax_pattern: "Definición de caravana ('La caravana es un remolque concebido y acondicionado...') + Finalidad residencial móvil + Permisión restrictiva con adverbio enfático ('permitiéndose el uso... únicamente cuando se encuentre totalmente estacionado') + Prohibición absoluta coordinada con gerundio ('quedando terminantemente prohibido transportar pasajeros...')",
            deontic_modality: "Autorización de uso restringida a estacionamiento y prohibición absoluta en marcha",
            modality_markers: ["únicamente cuando se encuentre totalmente estacionado", "quedando terminantemente prohibido", "mientras esté en movimiento"],
            target_subjects: ["conductores y usuarios de caravanas"],
            conditions_and_exceptions: "En las autocaravanas los pasajeros pueden viajar dentro en marcha, pero ÚNICAMENTE en las plazas homologadas con cinturón.",
            legal_consequences: "Transportar personas en el interior de una caravana en movimiento es una infracción grave con sanción económica de 200 euros."
        },
        key_vocabulary: [
            { term_es: "caravana", term_ru: "прицеп-дача / караван", context: "remolque vivienda sin motor" },
            { term_es: "únicamente estacionado", term_ru: "исключительно на стоянке", context: "condición temporal de habitabilidad legal" },
            { term_es: "prohibido pasajeros en movimiento", term_ru: "запрещена перевозка пассажиров в движении", context: "mandato taxativo de seguridad vial" },
            { term_es: "vivienda móvil", term_ru: "мобильное жилье", context: "acondicionamiento interior residencial" }
        ]
    },

    // Section 6: Vehículos especiales (Agrícolas y de Obras/Servicios) (S27-S29)
    {
        id: "T00_S27",
        section_num: 6,
        source_text_es: "El vehículo especial es aquel vehículo, autopropulsado o remolcado, concebido y construido para realizar obras o servicios determinados y que, por sus características constructivas, está exceptuado de cumplir alguna condición técnica reglamentaria o sobrepasa permanentemente los límites de masas o dimensiones, identificándose con matrícula blanca con caracteres rojos precedidos de la letra E.",
        translation_ru: "Специальное транспортное средство (vehículo especial) — это самоходное или буксируемое ТС, спроектированное и изготовленное для выполнения определенных работ или услуг, которое по своим конструктивным характеристикам освобождено от соблюдения некоторых технических условий либо постоянно превышает установленные лимиты массы или габаритов; оно идентифицируется белым номерным знаком с красными символами, начинающимся с буквы E.",
        linguistic_breakdown: {
            syntax_pattern: "Definición sustantiva ('El vehículo especial es aquel vehículo, autopropulsado o remolcado...') + Finalidad específica de diseño ('concebido y construido para realizar obras o servicios determinados') + Subordinadas adjetivas causales de excepcionalidad técnica ('está exceptuado de cumplir... o sobrepasa permanentemente...') + Gerundio modal de identificación reglamentaria ('identificándose con matrícula blanca con caracteres rojos...')",
            deontic_modality: "Definición técnica excepcional y régimen distintivo de matrícula",
            modality_markers: ["obras o servicios determinados", "está exceptuado de cumplir", "sobrepasa permanentemente", "matrícula blanca con caracteres rojos precedidos de la letra E"],
            target_subjects: ["vehículos especiales agrícolas y de obras"],
            conditions_and_exceptions: "No son automóviles aunque dispongan de motor.",
            legal_consequences: "Límite de velocidad genérico de 40 km/h (o 25 km/h si carecen de frenado o son motocultores)."
        },
        key_vocabulary: [
            { term_es: "vehículo especial", term_ru: "специальное транспортное средство", context: "maquinaria de obras, servicios o agrícola" },
            { term_es: "obras o servicios determinados", term_ru: "определенные работы или услуги", context: "objeto funcional del vehículo" },
            { term_es: "matrícula blanca con letras rojas 'E'", term_ru: "белый номер с красными буквами 'E'", context: "placa oficial distintiva de VE" },
            { term_es: "exceptuado de condiciones técnicas", term_ru: "освобожден от общих техтребований", context: "régimen de masas y dimensiones especiales" }
        ]
    },
    {
        id: "T00_S28",
        section_num: 6,
        source_text_es: "El tractor agrícola es un vehículo especial autopropulsado, de dos o más ejes, concebido y construido para arrastrar, empujar o accionar aperos y maquinaria agrícola; a diferencia del motocultor, que es un vehículo especial de un solo eje, dirigible por manceras por un conductor que marcha a pie.",
        translation_ru: "Сельскохозяйственный трактор — это самоходное специальное ТС с двумя или более осями, спроектированное для буксировки, толкания или приведения в действие сельскохозяйственных орудий и машин; в отличие от мотоблока (motocultor), который является специальным ТС с одной осью, управляемым с помощью рукояток идущим пешком водителем.",
        linguistic_breakdown: {
            syntax_pattern: "Definición de tractor agrícola ('El tractor agrícola es un vehículo especial autopropulsado de dos o más ejes...') + Funcionalidades mecánicas ('arrastrar, empujar o accionar aperos...') + Contraste definitorio ('a diferencia del motocultor, que es...') + Elementos característicos del motocultor ('un solo eje', 'dirigible por manceras a pie')",
            deontic_modality: "Diferenciación técnica morfológica de vehículos agrícolas",
            modality_markers: ["de dos o más ejes", "aperos y maquinaria agrícola", "a diferencia de", "un solo eje, dirigible por manceras"],
            target_subjects: ["tractores agrícolas", "motocultores"],
            conditions_and_exceptions: "El motocultor que pueda ser acoplado a un remolque con asiento pasa a considerarse motocultor con asiento y su velocidad máxima es 25 km/h.",
            legal_consequences: "Los tractores agrícolas pueden conducirse con permiso de la clase B (hasta ciertos límites) o con licencia de conducción LVA."
        },
        key_vocabulary: [
            { term_es: "tractor agrícola", term_ru: "сельскохозяйственный трактор", context: "vehículo especial autopropulsado de 2 o más ejes" },
            { term_es: "motocultor", term_ru: "мотоблок", context: "vehículo especial de 1 eje guiado a pie por manceras" },
            { term_es: "manceras", term_ru: "рукоятки управления мотоблоком", context: "barras de sujeción para conductor a pie" },
            { term_es: "aperos agrícolas", term_ru: "сельскохозяйственные орудия / навесное оборудование", context: "arados, sembradoras, cosechadoras" }
        ]
    },
    {
        id: "T00_S29",
        section_num: 6,
        source_text_es: "El tren turístico es un vehículo especial constituido por un vehículo tractor y uno o varios remolques, concebido y construido expresamente para el transporte de personas con fines turísticos, a velocidad reducida y por itinerarios previamente autorizados por la autoridad competente.",
        translation_ru: "Туристический автопоезд — это специальное транспортное средство, состоящее из тягача и одного или нескольких прицепов, спроектированное исключительно для перевозки людей в туристических целях с пониженной скоростью и по маршрутам, предварительно согласованным компетентным органом.",
        linguistic_breakdown: {
            syntax_pattern: "Definición de vehículo especial ('El tren turístico es un vehículo especial constituido por...') + Elementos constitutivos ('un vehículo tractor y uno o varios remolques') + Adverbio de finalidad ('expresamente para el transporte de personas con fines turísticos') + Condiciones restrictivas de circulación ('a velocidad reducida y por itinerarios autorizados')",
            deontic_modality: "Definición especial y sujeción a itinerario reglado",
            modality_markers: ["vehículo especial", "fines turísticos", "velocidad reducida", "itinerarios previamente autorizados"],
            target_subjects: ["trenes turísticos"],
            conditions_and_exceptions: "Velocidad máxima reglamentaria de 25 km/h.",
            legal_consequences: "No puede circular libremente fuera del itinerario y horario expresamente autorizado en su permiso municipal o autonómico."
        },
        key_vocabulary: [
            { term_es: "tren turístico", term_ru: "туристический автопоезд", context: "vehículo especial compuesto con remolques para turistas" },
            { term_es: "fines turísticos", term_ru: "туристические цели", context: "destino funcional recreativo" },
            { term_es: "itinerario previamente autorizado", term_ru: "предварительно согласованный маршрут", context: "restricción de recorrido legal" },
            { term_es: "velocidad máxima 25 km/h", term_ru: "максимальная скорость 25 км/ч", context: "tope dinámico por seguridad" }
        ]
    },

    // Section 7: Definiciones relativas a masas, dimensiones y personas (S30-S34)
    {
        id: "T00_S30",
        section_num: 7,
        source_text_es: "La Tara es la masa del vehículo con su equipo fijo autorizado, sin conductor, pasajeros ni carga, y con su dotación de agua, combustible (al 90%), lubricante y herramientas; mientras que la Masa en Orden de Marcha (MOM) resulta de añadir a la tara una masa estándar legal de 75 kg correspondiente al conductor.",
        translation_ru: "Собственная масса (Tara) — это масса транспортного средства с его штатным стационарным оборудованием, без водителя, пассажиров и груза, но с полной заправкой водой, топливом (на 90%), смазкой и инструментами; тогда как масса в снаряженном состоянии (MOM) получается путем добавления к таре нормативной стандартной массы водителя в 75 кг.",
        linguistic_breakdown: {
            syntax_pattern: "Definición técnica de Tara ('La Tara es la masa del vehículo con...') + Exclusiones taxativas ('sin conductor, pasajeros ni carga') + Inclusiones obligatorias de fluidos ('con su dotación de agua, combustible al 90%...') + Conector adversativo explicativo ('mientras que la Masa en Orden de Marcha resulta de añadir...') + Cuantificación fija de masa ('masa estándar de 75 kg del conductor')",
            deontic_modality: "Definición metrológica y estandarización reglamentaria",
            modality_markers: ["sin conductor, pasajeros ni carga", "con su dotación de combustible al 90%", "resulta de añadir a la tara 75 kg"],
            target_subjects: ["vehículos", "fichas técnicas ITV"],
            conditions_and_exceptions: "En autobuses, la MOM incluye además el peso reglamentario del acompañante si lo hubiera (75 kg adicionales).",
            legal_consequences: "Base matemática para homologar la capacidad de carga neta del vehículo."
        },
        key_vocabulary: [
            { term_es: "Tara", term_ru: "собственная масса / вес тары", context: "peso en vacío con fluidos pero SIN conductor" },
            { term_es: "Masa en Orden de Marcha (MOM)", term_ru: "масса в снаряженном состоянии", context: "tara + 75 kg reglamentarios del conductor" },
            { term_es: "75 kg del conductor", term_ru: "нормативные 75 кг веса водителя", context: "estándar legal de masa corporal en DGT/UE" },
            { term_es: "equipo fijo autorizado", term_ru: "разрешенное стационарное оборудование", context: "dotación fija del fabricante" }
        ]
    },
    {
        id: "T00_S31",
        section_num: 7,
        source_text_es: "La Masa en Carga es la masa efectiva real que el vehículo y su carga (incluidos ocupantes y equipaje) transmiten al suelo en un momento determinado, la cual no puede superar bajo ningún concepto la Masa Máxima Autorizada (MMA), que es la masa máxima legal permitida para circular por las vías públicas.",
        translation_ru: "Фактическая масса с нагрузкой (Masa en Carga) — это реальная масса, которую автомобиль и его груз (включая пассажиров и багаж) передают на дорогу в данный конкретный момент, и которая ни при каких обстоятельствах не может превышать максимально разрешенную массу (MMA) — установленный законом предел для движения по дорогам общего пользования.",
        linguistic_breakdown: {
            syntax_pattern: "Definición dinámica ('La Masa en Carga es la masa efectiva real que...') + Transmisión física al suelo ('transmiten al suelo en un momento determinado') + Mandato prohibitivo imperativo absoluto ('la cual no puede superar bajo ningún concepto...') + Definición estática del límite legal ('la Masa Máxima Autorizada, que es la masa máxima legal permitida...')",
            deontic_modality: "Mandato prohibitivo absoluto e inderogable",
            modality_markers: ["masa efectiva real", "no puede superar bajo ningún concepto", "Masa Máxima Autorizada (MMA)", "límite legal permitido"],
            target_subjects: ["conductores", "transportistas"],
            conditions_and_exceptions: "Superar la MMA está tipificado como exceso de peso con inmovilización inmediata del vehículo.",
            legal_consequences: "Infracción grave o muy grave con multas de hasta 4.000 euros en transporte profesional e inmovilización."
        },
        key_vocabulary: [
            { term_es: "Masa en Carga", term_ru: "фактическая масса с нагрузкой", context: "peso real en báscula en un instante dado" },
            { term_es: "Masa Máxima Autorizada (MMA)", term_ru: "максимально разрешенная масса (MMA)", context: "techo legal insuperable de peso" },
            { term_es: "no superar bajo ningún concepto", term_ru: "ни при каких обстоятельствах не превышать", context: "prohibición tajante de sobrepeso" },
            { term_es: "inmovilización del vehículo", term_ru: "задержание / блокировка ТС", context: "medida cautelar ante sobrepeso" }
        ]
    },
    {
        id: "T00_S32",
        section_num: 7,
        source_text_es: "Conductor es la persona que maneja el mecanismo de la dirección o va al mando de un vehículo; en los vehículos en función de aprendizaje de la conducción, se considera legalmente conductor a la persona que está a cargo de los mandos adicionales (el profesor de autoescuela), y a pie, a quien guía cabezas de ganado.",
        translation_ru: "Водитель — это лицо, управляющее рулевым механизмом или распоряжающееся управлением транспортного средства; в учебных автомобилях при обучении вождению водителем юридически считается лицо, управляющее дополнительными педалями (инструктор автошколы), а при движении пешком — лицо, ведущее скот.",
        linguistic_breakdown: {
            syntax_pattern: "Definición general ('Conductor es la persona que maneja el mecanismo de la dirección...') + Supuesto especial 1 de aprendizaje ('en los vehículos en función de aprendizaje... se considera conductor a la persona a cargo de los mandos adicionales') + Supuesto especial 2 agropecuario ('y a pie, a quien guía cabezas de ganado')",
            deontic_modality: "Definición jurídica y asignación de responsabilidad legal",
            modality_markers: ["maneja el mecanismo de la dirección", "va al mando de un vehículo", "se considera legalmente conductor", "mandos adicionales"],
            target_subjects: ["conductores", "profesores de autoescuela", "pastores/ganaderos"],
            conditions_and_exceptions: "El alumno que va al volante en clase práctica comete maniobras pero la responsabilidad legal de conductor recae en el profesor.",
            legal_consequences: "Las pruebas de alcoholemia, seguro y puntos por infracción en aprendizaje se imputan legalmente al profesor."
        },
        key_vocabulary: [
            { term_es: "conductor", term_ru: "водитель", context: "persona al mando del vehículo o mandos adicionales" },
            { term_es: "mecanismo de la dirección", term_ru: "рулевой механизм", context: "órgano de control de trayectoria" },
            { term_es: "mandos adicionales (doble mando)", term_ru: "дополнительные педали / органы управления", context: "sistema pedagógico del profesor" },
            { term_es: "quien guía cabezas de ganado", term_ru: "погонщик скота", context: "consideración legal de conductor a pie" }
        ]
    },
    {
        id: "T00_S33",
        section_num: 7,
        source_text_es: "Peatón es la persona que transita a pie por las vías públicas; asimismo, se consideran legalmente peatones quienes empujan un coche de niño o de impedido, quienes empujan o arrastran a pie un ciclo o ciclomotor de dos ruedas, y las personas con discapacidad que circulan en silla de ruedas con o sin motor al paso.",
        translation_ru: "Пешеход — это лицо, передвигающееся пешком по дорогам общего пользования; кроме того, юридически пешеходами считаются лица, толкающие детскую или инвалидную коляску, лица, везущие или катящие рядом с собой велосипед либо двухколесный мопед, а также лица с инвалидностью, передвигающиеся в инвалидной коляске (с двигателем или без него) со скоростью пешехода.",
        linguistic_breakdown: {
            syntax_pattern: "Definición primaria ('Peatón es la persona que transita a pie...') + Adverbio aditivo equiparativo ('asimismo, se consideran legalmente peatones...') + Tríada de equiparaciones taxativas: 1) coches de niños/impedidos, 2) quienes empujan a pie ciclos o ciclomotores, 3) usuarios de sillas de ruedas al paso",
            deontic_modality: "Asimilación jurídica de colectivos protegidos",
            modality_markers: ["transita a pie", "se consideran legalmente peatones", "empujan a pie un ciclo o ciclomotor", "silla de ruedas con o sin motor"],
            target_subjects: ["peatones", "ciclistas a pie", "usuarios de sillas de ruedas"],
            conditions_and_exceptions: "Si la persona va MONTADA en la bicicleta o ciclomotor, es conductor, no peatón.",
            legal_consequences: "Tienen prioridad absoluta en pasos de peatones y deben circular por las aceras o por la izquierda en calzada interurbana."
        },
        key_vocabulary: [
            { term_es: "peatón", term_ru: "пешеход", context: "usuario que transita a pie o asimilado" },
            { term_es: "empujar a pie ciclo o ciclomotor", term_ru: "катить рядом велосипед или мопед", context: "conversión legal de ciclista a peatón" },
            { term_es: "silla de ruedas con o sin motor", term_ru: "инвалидная коляска с мотором или без", context: "usuario considerado peatón si va al paso" },
            { term_es: "coche de niño o de impedido", term_ru: "детская или инвалидная коляска", context: "vehículo manual asimilado a peatón" }
        ]
    },
    {
        id: "T00_S34",
        section_num: 7,
        source_text_es: "El titular del vehículo es la persona a cuyo nombre figura inscrito el vehículo en el Registro de Vehículos de la DGT, sobre quien recae la obligación legal de identificar fehacientemente al conductor infractor cuando sea requerido; mientras que el tomador del seguro es quien suscribe el contrato de seguro obligatorio con la compañía aseguradora.",
        translation_ru: "Собственник (титуляр) транспортного средства — это лицо, на имя которого автомобиль зарегистрирован в Реестре транспортных средств DGT, и на которого возлагается установленная законом обязанность достоверно идентифицировать водителя-нарушителя по официальному требованию; тогда как страхователь — это лицо, заключившее договор обязательного страхования со страховой компанией.",
        linguistic_breakdown: {
            syntax_pattern: "Definición de Titular ('El titular es la persona a cuyo nombre figura inscrito...') + Obligación jurídica instrumental deóntica ('sobre quien recae la obligación legal de identificar fehacientemente al conductor infractor...') + Conector de contraste funcional ('mientras que el tomador del seguro es quien suscribe el contrato...')",
            deontic_modality: "Obligación de identificación e imputación registral",
            modality_markers: ["figura inscrito en el Registro", "obligación legal de identificar fehacientemente", "tomador suscribe el contrato"],
            target_subjects: ["titulares registrales", "tomadores de seguros"],
            conditions_and_exceptions: "El titular y el tomador pueden ser la misma persona o personas distintas.",
            legal_consequences: "No identificar al conductor tras un requerimiento de la DGT es infracción muy grave castigada con el doble o triple de la multa original."
        },
        key_vocabulary: [
            { term_es: "titular del vehículo", term_ru: "собственник / титульный владелец ТС", context: "titular oficial según permiso de circulación" },
            { term_es: "identificar fehacientemente al conductor", term_ru: "достоверно идентифицировать водителя", context: "deber legal ineludible del titular" },
            { term_es: "tomador del seguro", term_ru: "страхователь по полису", context: "persona que contrata la póliza obligatoria" },
            { term_es: "Registro de Vehículos de la DGT", term_ru: "Реестр транспортных средств DGT", context: "censo público oficial de titularidad" }
        ]
    },

    // Section 8: Definiciones relativas a las vías y sus elementos (S35-S38)
    {
        id: "T00_S35",
        section_num: 8,
        source_text_es: "La autopista es una carretera proyectada y construida para la exclusiva circulación de automóviles, con calzadas separadas para cada sentido mediante mediana, sin cruces a nivel y sin acceso directo a las propiedades colindantes; la autovía comparte estas características esenciales, salvo que no reúne todos los requisitos técnicos de la autopista y admite ciertas limitaciones de acceso a fincas colindantes sin prohibición absoluta.",
        translation_ru: "Автомагистраль (autopista) — это дорога, спроектированная и построенная исключительно для движения автомобилей, с проезжими частями для каждого направления, разделенными разделительной полосой, без одноуровневых перекрестков и без прямого доступа к прилегающим территориям; автострада (autovía) разделяет эти базовые характеристики, за исключением того, что она не отвечает всем техническим требованиям магистрали и допускает ограниченный доступ к прилегающим участкам без абсолютного запрета.",
        linguistic_breakdown: {
            syntax_pattern: "Definición de autopista ('La autopista es una carretera proyectada para la exclusiva circulación de automóviles...') + Cuádruple rasgo definitorio: 1) exclusiva de automóviles, 2) calzadas separadas por mediana, 3) sin cruces a nivel, 4) sin acceso directo colindante + Coordinada adversativa contrastando autovía con salvedad de accesos",
            deontic_modality: "Definición técnica de infraestructura de alta capacidad",
            modality_markers: ["exclusiva circulación de automóviles", "calzadas separadas por mediana", "sin cruces a nivel", "sin acceso directo a propiedades colindantes"],
            target_subjects: ["usuarios de vías de alta capacidad"],
            conditions_and_exceptions: "En autopistas está terminantemente prohibido el acceso a peatones, ciclomotores y bicicletas. En autovías los ciclistas mayores de 14 años pueden circular por el arcén salvo prohibición expresa mediante señal.",
            legal_consequences: "Velocidad máxima genérica de 120 km/h y mínima de 60 km/h para turismos."
        },
        key_vocabulary: [
            { term_es: "autopista", term_ru: "автомагистраль", context: "vía de alta capacidad con exclusión total de accesos directos" },
            { term_es: "autovía", term_ru: "автострада / скоростная дорога", context: "vía dividida con accesos limitados a propiedades" },
            { term_es: "calzadas separadas", term_ru: "раздельные проезжие части", context: "independencia física de sentidos opuestos" },
            { term_es: "sin cruces a nivel", term_ru: "без одноуровневых пересечений", context: "todos los enlaces son a distinto nivel" }
        ]
    },
    {
        id: "T00_S36",
        section_num: 8,
        source_text_es: "La vía para automóviles es aquella vía reservada exclusivamente a la circulación de automóviles, de una sola calzada y con limitación total de acceso a propiedades colindantes; mientras que carretera convencional es toda vía pública interurbana que no reúne los requisitos para ser autopista, autovía ni vía para automóviles.",
        translation_ru: "Дорога для автомобилей (vía para automóviles) — это дорога, предназначенная исключительно для движения автомобилей, имеющая одну проезжую часть и полное ограничение доступа к прилегающим владениям; тогда как обычная автомобильная дорога (carretera convencional) — это любая загородная дорога общего пользования, которая не отвечает признакам автомагистрали, автострады или дороги для автомобилей.",
        linguistic_breakdown: {
            syntax_pattern: "Definición de vía para automóviles ('La vía para automóviles es aquella vía reservada exclusivamente...') + Doble restricción morfológica ('de una sola calzada', 'con limitación total de accesos') + Conector comparativo ('mientras que carretera convencional es...') + Definición por exclusión residual ('toda vía interurbana que no reúne los requisitos para ser...')",
            deontic_modality: "Definición por reserva exclusiva y definición residual de vía",
            modality_markers: ["reservada exclusivamente a la circulación de automóviles", "una sola calzada", "limitación total de acceso", "que no reúne los requisitos"],
            target_subjects: ["automóviles", "demás usuarios excluidos"],
            conditions_and_exceptions: "En vías para automóviles está prohibida la entrada a ciclomotores, ciclos y peatones.",
            legal_consequences: "Velocidad máxima genérica de 90 km/h en carreteras convencionales para turismos y motocicletas."
        },
        key_vocabulary: [
            { term_es: "vía para automóviles", term_ru: "дорога для автомобилей", context: "vía de una calzada cerrada solo a automóviles (señal S-3)" },
            { term_es: "carretera convencional", term_ru: "обычная дорога (загородная трасса)", context: "definición residual de carretera ordinaria" },
            { term_es: "una sola calzada", term_ru: "одна проезжая часть", context: "sin mediana divisoria física" },
            { term_es: "limitación total de acceso", term_ru: "полное ограничение доступа к прилегающим зонам", context: "fincas colindantes sin salida directa a la vía" }
        ]
    },
    {
        id: "T00_S37",
        section_num: 8,
        source_text_es: "La travesía es el tramo de carretera convencional que discurre por poblado o delimitado por las señales de entrada y salida de poblado, rigiéndose por las normas de circulación aplicables a las vías urbanas (incluidas las velocidades genéricas de 20, 30 o 50 km/h); mientras que vía urbana es toda vía pública situada dentro de poblado excepto las travesías.",
        translation_ru: "Травесия (travesía) — это участок обычной загородной дороги, проходящий через населенный пункт или ограниченный знаками въезда и выезда из населенного пункта, подчиняющийся правилам движения, действующим на городских дорогах (включая общие лимиты скорости 20, 30 или 50 км/ч); тогда как городская улица (vía urbana) — это любая дорога общего пользования в черте населенного пункта, кроме травесий.",
        linguistic_breakdown: {
            syntax_pattern: "Definición híbrida de travesía ('La travesía es el tramo de carretera que discurre por poblado...') + Delimitación geográfica formal por señalética ('delimitado por las señales de entrada y salida de poblado') + Cláusula modal subordinada de sometimiento normativo ('rigiéndose por las normas aplicables a vías urbanas...') + Conector contrastivo con vía urbana ('mientras que vía urbana es toda vía situada dentro de poblado excepto las travesías')",
            deontic_modality: "Sometimiento normativo urbano sobre tramo carretero y excepción clasificatoria",
            modality_markers: ["discurre por poblado", "señales de entrada y salida", "rigiéndose por las normas aplicables a vías urbanas", "excepto las travesías"],
            target_subjects: ["conductores en poblado"],
            conditions_and_exceptions: "En travesías, aunque sea una carretera nacional o comarcal, la velocidad genérica máxima es de 50 km/h (o 30 km/h en un solo carril por sentido).",
            legal_consequences: "Los pasos de peatones, semáforos e iluminación se rigen por normativa municipal."
        },
        key_vocabulary: [
            { term_es: "travesía", term_ru: "травесия (участок трассы в черте поселка/города)", context: "carretera que atraviesa casco urbano" },
            { term_es: "vía urbana", term_ru: "городская дорога / улица", context: "vía dentro de poblado distinta de travesía" },
            { term_es: "discurre por poblado", term_ru: "проходит через населенный пункт", context: "criterio espacial de aplicación urbana" },
            { term_es: "normas de vías urbanas", term_ru: "правила движения по городским дорогам", context: "prioridad a peatones y velocidades reducidas" }
        ]
    },
    {
        id: "T00_S38",
        section_num: 8,
        source_text_es: "En la estructura física de la vía, la plataforma es la superficie total formada por la calzada y los arcenes; la calzada es la parte dedicada a la circulación de vehículos; el carril es cada una de las bandas longitudinales de anchura suficiente para una fila de automóviles que no sean motocicletas; el arcén es la franja lateral contigua a la calzada no destinada al uso ordinario; y la mediana es la franja longitudinal no transitable que separa calzadas opuestas.",
        translation_ru: "В физической структуре дороги дорожное полотно (plataforma) — это общая поверхность, образованная проезжей частью и обочинами; проезжая часть (calzada) — это часть, предназначенная для движения транспортных средств; полоса движения (carril) — это каждая из продольных полос достаточной ширины для одного ряда автомобилей (кроме мотоциклов); обочина (arcén) — это боковая полоса, примыкающая к проезжей части, не предназначенная для обычного движения; а разделительная полоса (mediana) — это непроезжая продольная полоса, разделяющая противоположные проезжие части.",
        linguistic_breakdown: {
            syntax_pattern: "Estructura arquitectónica integral de la vía + Quíntuple definición encadenada por puntos y comas: 1) Plataforma = Calzada + Arcenes, 2) Calzada = superficie de tráfico vehicular, 3) Carril = banda longitudinal para fila de automóviles, 4) Arcén = franja lateral contigua no ordinaria, 5) Mediana = franja no transitable separadora de calzadas",
            deontic_modality: "Definición anatómica estructural de la infraestructura vial",
            modality_markers: ["formada por la calzada y los arcenes", "anchura suficiente para una fila de automóviles", "franja no destinada al uso ordinario", "franja longitudinal no transitable"],
            target_subjects: ["todos los usuarios de la vía"],
            conditions_and_exceptions: "Las marcas viales no son imprescindibles para la existencia de carriles si la calzada tiene anchura suficiente.",
            legal_consequences: "Determina las posiciones reglamentarias en la calzada, el uso obligatorio del arcén y la prohibición de pisar medianas."
        },
        key_vocabulary: [
            { term_es: "plataforma", term_ru: "дорожное полотно (проезжая часть + обочины)", context: "conjunto de calzada más arcenes" },
            { term_es: "calzada", term_ru: "проезжая часть", context: "zona de rodadura ordinaria de vehículos" },
            { term_es: "carril", term_ru: "полоса движения", context: "espacio longitudinal para una fila de automóviles" },
            { term_es: "arcén", term_ru: "обочина", context: "zona lateral de seguridad y emergencias" },
            { term_es: "mediana", term_ru: "разделительная полоса", context: "elemento físico/pintado separador de sentidos" }
        ]
    }
];

// 38 Verified DGT Quiz Questions with EXACT 13 A, 13 B, 12 C distribution:
// [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1]
// Count: 0: 13, 1: 13, 2: 12. Total = 38.

const quiz = [
    // Q01 (S01) -> Index 0
    {
        id: "quiz_t00_s01",
        statement_id: "T00_S01",
        question_es: "¿Cuál es la definición legal de 'vehículo' según la normativa de tráfico española?",
        question_ru: "Каково юридическое определение «транспортного средства» согласно испанским правилам дорожного движения?",
        options_es: [
            "Todo aparato apto para circular por las vías o terrenos públicos o privados aptos para el tráfico, tenga o no motor.",
            "Únicamente los automóviles provistos de un motor térmico o eléctrico homologado.",
            "Cualquier medio de transporte que supere preceptivamente la velocidad de 25 km/h."
        ],
        options_ru: [
            "Любое устройство, пригодное для движения по дорогам или общественным либо частным территориям, открытым для движения, независимо от наличия двигателя.",
            "Исключительно автомобили, оснащенные сертифицированным тепловым или электрическим двигателем.",
            "Любое транспортное средство, в обязательном порядке превышающее скорость 25 км/ч."
        ],
        correct_index: 0,
        explanation_es: "El Anexo I de la Ley sobre Tráfico define vehículo como todo aparato apto para circular por las vías o terrenos objeto de la ley, abarcando tanto vehículos con motor como sin motor (bicicletas, carretas, patinetes).",
        explanation_ru: "Приложение I к Закону о дорожном движении определяет ТС как любое устройство, пригодное для движения по дорогам или территориям, подпадающим под действие закона, включая как ТС с двигателем, так и без него (велосипеды, повозки, самокаты).",
        trap_warning: "¡Cuidado con la trampa de considerar que solo es vehículo aquello que tiene motor! Una bicicleta es legalmente un vehículo.",
        linguistic_focus: "La expresión 'tenga o no motor' abarca la totalidad de artefactos rodantes aptos para circular."
    },

    // Q02 (S02) -> Index 1
    {
        id: "quiz_t00_s02",
        statement_id: "T00_S02",
        question_es: "A efectos de la Ley sobre Tráfico, ¿cuál de los siguientes vehículos NO se considera 'vehículo de motor'?",
        question_ru: "Для целей Закона о дорожном движении, какое из следующих ТС НЕ считается «механическим транспортным средством» (vehículo de motor)?",
        options_es: [
            "La motocicleta de dos ruedas con cilindrada superior a 50 cm³.",
            "El ciclomotor de dos o tres ruedas.",
            "El turismo destinado al transporte de hasta 9 personas."
        ],
        options_ru: [
            "Двухколесный мотоцикл с объемом двигателя более 50 см³.",
            "Двух- или трехколесный мопед.",
            "Легковой автомобиль, предназначенный для перевозки до 9 человек."
        ],
        correct_index: 1,
        explanation_es: "El Anexo I de la LTSV excluye taxativamente de la definición de 'vehículo de motor' a los ciclomotores, tranvías, vehículos para personas de movilidad reducida y VMP. Aunque el ciclomotor tiene motor, la ley NO lo considera vehículo de motor.",
        explanation_ru: "Приложение I к LTSV прямо исключает из определения «vehículo de motor» мопеды, трамваи, ТС для инвалидов и самокаты (VMP). Несмотря на наличие мотора, мопед по закону НЕ является механическим ТС.",
        trap_warning: "Trampa clásica de examen DGT: el ciclomotor tiene motor para moverse, pero jurídicamente NO es 'vehículo de motor'.",
        linguistic_focus: "El verbo 'excluye expresamente' anula la lógica intuitiva de que todo aparato con motor es vehículo de motor."
    },

    // Q03 (S03) -> Index 2
    {
        id: "quiz_t00_s03",
        statement_id: "T00_S03",
        question_es: "¿Cuál de estos vehículos queda expresamente excluido de la definición legal de 'automóvil'?",
        question_ru: "Какое из этих транспортных средств прямо исключено из юридического определения «автомобиля» (automóvil)?",
        options_es: [
            "El derivado de turismo destinado al transporte exclusivo de mercancías.",
            "El vehículo mixto adaptable de hasta 9 plazas.",
            "El tractor agrícola y demás vehículos especiales autopropulsados."
        ],
        options_ru: [
            "Автомобиль на базе легкового (derivado de turismo), предназначенный только для грузов.",
            "Грузопассажирский адаптивный автомобиль вместимостью до 9 мест.",
            "Сельскохозяйственный трактор и прочие самоходные специальные транспортные средства."
        ],
        correct_index: 2,
        explanation_es: "La definición legal de automóvil comprende a los vehículos de motor destinados al transporte de personas o cosas o su tracción, pero excluye expresamente a los vehículos especiales (agrícolas o de obras).",
        explanation_ru: "Юридическое определение автомобиля включает механические ТС для перевозки людей или грузов или их буксировки, но прямо исключает специальные ТС (сельскохозяйственные или дорожно-строительные).",
        trap_warning: "Los tractores tienen motor potente y 4 ruedas, pero son 'vehículos especiales', jamás 'automóviles'.",
        linguistic_focus: "La fórmula 'quedando excluidos de esta definición los vehículos especiales' establece una frontera legal estricta."
    },

    // Q04 (S04) -> Index 0
    {
        id: "quiz_t00_s04",
        statement_id: "T00_S04",
        question_es: "¿Cómo se define formalmente una bicicleta según la normativa de tráfico?",
        question_ru: "Как официально определяется велосипед согласно правилам дорожного движения?",
        options_es: [
            "Ciclo de dos ruedas accionado exclusivamente por el esfuerzo muscular de la persona que lo ocupa mediante pedales o manivelas.",
            "Vehículo de motor ligero provisto de dos ruedas y propulsión mecánica obligatoria.",
            "Vehículo de movilidad personal dotado de pedales y acelerador continuo en el manillar."
        ],
        options_ru: [
            "Двухколесный цикл, приводимый в движение исключительно мускульным усилием находящегося на нем лица с помощью педалей или рукояток.",
            "Легкое механическое ТС с двумя колесами и обязательным механическим приводом.",
            "Средство индивидуальной мобильности с педалями и ручкой газа на руле."
        ],
        correct_index: 0,
        explanation_es: "El ciclo es el vehículo accionado por esfuerzo muscular de al menos dos ruedas, y la bicicleta es específicamente el ciclo de dos ruedas accionado por esfuerzo humano.",
        explanation_ru: "Цикл — это ТС, приводимое в движение мускульным усилием, имеющее не менее двух колес, а велосипед — это двухколесный цикл на мускульной тяге.",
        trap_warning: "Una bicicleta tradicional no es un VMP ni tiene motor.",
        linguistic_focus: "'Esfuerzo muscular' delimita la ausencia intrínseca de motor autónomo."
    },

    // Q05 (S05) -> Index 1
    {
        id: "quiz_t00_s05",
        statement_id: "T00_S05",
        question_es: "En una bicicleta de pedaleo asistido (EPAC), ¿cuándo debe interrumpirse la asistencia del motor auxiliar eléctrico?",
        question_ru: "На велосипеде с ассистентом педалирования (EPAC), когда должна отключаться помощь вспомогательного электромотора?",
        options_es: [
            "Únicamente cuando el ciclista frena con el freno delantero.",
            "Cuando el ciclista deja de pedalear o cuando la velocidad alcanza los 25 km/h.",
            "Al alcanzar una velocidad de 45 km/h o cuando la potencia supere los 1.000 W."
        ],
        options_ru: [
            "Только тогда, когда велосипедист нажимает на передний тормоз.",
            "Когда велосипедист перестает крутить педали или когда скорость достигает 25 км/ч.",
            "При достижении скорости 45 км/ч или если мощность превышает 1000 Вт."
        ],
        correct_index: 1,
        explanation_es: "Las bicicletas EPAC tienen motor auxiliar de hasta 250 W cuya propulsión se interrumpe preceptivamente si se deja de pedalear o si se alcanzan los 25 km/h. Si funciona sin pedalear o a más de 25 km/h, deja de ser bicicleta y pasa a ser ciclomotor.",
        explanation_ru: "Велосипеды EPAC имеют мотор до 250 Вт, подача тяги которого обязательно прекращается при прекращении вращения педалей или при достижении 25 км/ч. Без педалей или свыше 25 км/ч это уже мопед.",
        trap_warning: "La cifra 45 km/h corresponde a ciclomotores, no a bicicletas asistidas (que cortan a 25 km/h).",
        linguistic_focus: "El verbo 'se interrumpe' describe la desconexión imperativa y automática de la asistencia eléctrica."
    },

    // Q06 (S06) -> Index 2
    {
        id: "quiz_t00_s06",
        statement_id: "T00_S06",
        question_es: "¿Cuál de las siguientes condiciones es OBLIGATORIA para que un patinete eléctrico sea clasificado como VMP?",
        question_ru: "Какое из следующих условий является ОБЯЗАТЕЛЬНЫМ для классификации электросамоката как VMP?",
        options_es: [
            "Disponer de al menos tres plazas para acompañantes adultos.",
            "Tener una velocidad máxima por diseño superior a 45 km/h y circular por autopistas.",
            "Tener una única plaza, velocidad máxima entre 6 y 25 km/h y solo sillín si cuenta con autoequilibrado."
        ],
        options_ru: [
            "Иметь не менее трех мест для взрослых сопровождающих.",
            "Иметь конструктивную скорость выше 45 км/ч и двигаться по автомагистралям.",
            "Быть строго одноместным, иметь скорость от 6 до 25 км/ч и сиденье только при наличии самобалансировки."
        ],
        correct_index: 2,
        explanation_es: "Un VMP tiene una sola plaza, propulsión exclusivamente eléctrica, velocidad entre 6 y 25 km/h, y solo puede incorporar sillín si tiene sistema de autoequilibrado (tipo segway). Tiene prohibido circular por aceras y vías interurbanas.",
        explanation_ru: "VMP рассчитан строго на одного человека, приводится только электромотором, скорость 6–25 км/ч, сиденье допустимо только при системе самобалансировки. Запрещен на тротуарах и загородных дорогах.",
        trap_warning: "Patinetes con asiento normal (sin autoequilibrado) son legalmente ciclomotores y requieren matrícula y carnet.",
        linguistic_focus: "'Dotado de una única plaza' prohíbe taxativamente llevar a dos personas en un patinete."
    },

    // Q07 (S07) -> Index 0
    {
        id: "quiz_t00_s07",
        statement_id: "T00_S07",
        question_es: "¿Qué límites técnicos definen reglamentariamente a un ciclomotor de dos ruedas?",
        question_ru: "Какие технические пределы нормативно определяют двухколесный мопед?",
        options_es: [
            "Velocidad máxima no superior a 45 km/h y cilindrada no superior a 50 cm³ (o potencia no superior a 4 kW en eléctricos).",
            "Velocidad de hasta 90 km/h y motor con cilindrada de hasta 125 cm³.",
            "Cualquier vehículo de dos ruedas que carezca de placa de matrícula posterior."
        ],
        options_ru: [
            "Максимальная скорость не более 45 км/ч и рабочий объем двигателя не более 50 см³ (или мощность до 4 кВт для электрических).",
            "Скорость до 90 км/ч и двигатель объемом до 125 см³.",
            "Любое двухколесное ТС, не имеющее заднего номерного знака."
        ],
        correct_index: 0,
        explanation_es: "El ciclomotor de dos ruedas tiene como topes infranqueables una cilindrada máxima de 50 cm³ y una velocidad máxima por construcción de 45 km/h (o 4 kW en eléctricos). Si supera cualquiera de estos dos valores, pasa a ser motocicleta.",
        explanation_ru: "Двухколесный мопед имеет жесткие пределы: объем ДВС не более 50 см³ и скорость не более 45 км/ч (или 4 кВт для электро). При превышении хотя бы одного из них он становится мотоциклом.",
        trap_warning: "Los 125 cm³ corresponden al permiso A1 de motocicletas ligeras, nunca a ciclomotores.",
        linguistic_focus: "'No superior a' marca el techo o límite superior legal admisible."
    },

    // Q08 (S08) -> Index 1
    {
        id: "quiz_t00_s08",
        statement_id: "T00_S08",
        question_es: "Un cuatriciclo ligero (microcoche), a efectos de la normativa de tráfico:",
        question_ru: "Легкий квадрицикл (микроавтомобиль), для целей правил дорожного движения:",
        options_es: [
            "Es considerado un automóvil y puede circular por autopistas a 120 km/h.",
            "Se asimila legalmente a los ciclomotores, tiene su velocidad limitada a 45 km/h y masa en orden de marcha ≤ 425 kg.",
            "Requiere obligatoriamente el permiso de conducción de la clase D y tacógrafo."
        ],
        options_ru: [
            "Считается автомобилем и может двигаться по автомагистралям со скоростью 120 км/ч.",
            "Юридически приравнивается к мопедам, имеет ограничение скорости 45 км/ч и снаряженную массу ≤ 425 кг.",
            "Обязательно требует водительских прав категории D и наличия тахографа."
        ],
        correct_index: 1,
        explanation_es: "El cuatriciclo ligero tiene masa en orden de marcha no superior a 425 kg, velocidad no superior a 45 km/h y se rige por el régimen legal de los ciclomotores (permiso AM, prohibición en autopistas/autovías).",
        explanation_ru: "Легкий квадрицикл имеет снаряженную массу до 425 кг, скорость до 45 км/ч и подчиняется правилам для мопедов (права AM, запрет на автомагистралях).",
        trap_warning: "Tener 4 ruedas y carrocería cerrada no lo convierte en turismo; sigue siendo un cuatriciclo ligero asimilado a ciclomotor.",
        linguistic_focus: "'Se asimila a' denota equivalencia de estatus legal y régimen de circulación."
    },

    // Q09 (S09) -> Index 2
    {
        id: "quiz_t00_s09",
        statement_id: "T00_S09",
        question_es: "¿Cuál es la velocidad máxima por construcción y la tara máxima de un vehículo para personas de movilidad reducida?",
        question_ru: "Какова максимальная конструктивная скорость и максимальная собственная масса (tara) ТС для лиц с ограниченной подвижностью?",
        options_es: [
            "Velocidad de 80 km/h y tara de 750 kg.",
            "Velocidad de 25 km/h y tara de 150 kg.",
            "Velocidad máxima de 45 km/h y tara no superior a 350 kg."
        ],
        options_ru: [
            "Скорость 80 км/ч и тара 750 кг.",
            "Скорость 25 км/ч и тара 150 кг.",
            "Максимальная скорость 45 км/ч и тара не более 350 кг."
        ],
        correct_index: 2,
        explanation_es: "El vehículo para personas de movilidad reducida tiene una velocidad máxima por diseño de 45 km/h y una tara que no sobrepasa los 350 kg, asimilándose al régimen de circulación de los ciclomotores.",
        explanation_ru: "ТС для лиц с ограниченной подвижностью имеет макс. скорость 45 км/ч и собственную массу не более 350 кг, приравниваясь к режиму движения мопедов.",
        trap_warning: "No confundir la tara máxima (350 kg) con la masa del cuatriciclo ligero (425 kg).",
        linguistic_focus: "'Tara no superior a 350 kg' se refiere al vehículo vacío con sus herramientas y fluidos."
    },

    // Q10 (S10) -> Index 0
    {
        id: "quiz_t00_s10",
        statement_id: "T00_S10",
        question_es: "En una intersección sin señalizar, ¿tiene prioridad de paso el tranvía que circula por raíles frente a los automóviles?",
        question_ru: "На нерегулируемом перекрестке без знаков приоритета, имеет ли трамвай преимущество перед автомобилями?",
        options_es: [
            "Sí, los vehículos que circulan sobre raíles tienen preferencia de paso sobre los demás usuarios, salvo señal en contrario.",
            "No, el tranvía solo tiene preferencia si se aproxima por la derecha del conductor.",
            "Únicamente si transporta más de 50 pasajeros en servicio de urgencia."
        ],
        options_ru: [
            "Да, ТС, движущиеся по рельсам, имеют преимущество перед остальными участниками, если знаки не предписывают иное.",
            "Нет, трамвай имеет преимущество только при приближении справа от водителя.",
            "Исключительно если он перевозит более 50 пассажиров в режиме экстренной службы."
        ],
        correct_index: 0,
        explanation_es: "El artículo 57 del RGC otorga prioridad general de paso a los vehículos que circulan sobre raíles en cualquier intersección que no esté expresamente regulada por señales en contrario, sin importar por qué lado se aproximen.",
        explanation_ru: "Статья 57 RGC дает общее преимущество рельсовым транспортным средствам на любых перекрестках, не отрегулированных знаками или светофорами, независимо от того, с какой стороны они приближаются.",
        trap_warning: "La regla general de 'ceder el paso a la derecha' NO se aplica frente a tranvías sobre raíles.",
        linguistic_focus: "'Ostenta prioridad' expresa un derecho de preferencia legal otorgado por el reglamento."
    },

    // Q11 (S11) -> Index 1
    {
        id: "quiz_t00_s11",
        statement_id: "T00_S11",
        question_es: "¿A partir de qué cilindrada o velocidad un vehículo de dos ruedas pasa a considerarse legalmente motocicleta?",
        question_ru: "Начиная с какого объема двигателя или скорости двухколесное ТС по закону считается мотоциклом?",
        options_es: [
            "A partir de 125 cm³ o cuando supere los 90 km/h de velocidad.",
            "Cilindrada superior a 50 cm³ si es de combustión, o velocidad máxima por construcción superior a 45 km/h.",
            "Cualquier vehículo que pese más de 250 kg en vacío sin importar su cilindrada."
        ],
        options_ru: [
            "Начиная со 125 см³ или при скорости свыше 90 км/ч.",
            "Рабочий объем свыше 50 см³ (для ДВС) или конструктивная скорость свыше 45 км/ч.",
            "Любое транспортное средство весом более 250 кг без нагрузки независимо от объема."
        ],
        correct_index: 1,
        explanation_es: "Una motocicleta de dos ruedas es un automóvil con motor de más de 50 cm³ o que supere los 45 km/h por construcción. Basta superar uno solo de estos parámetros para que no sea ciclomotor y sea motocicleta.",
        explanation_ru: "Двухколесный мотоцикл — это автомобиль с двигателем более 50 см³ или со скоростью более 45 км/ч. Достаточно превысить хотя бы один параметр, чтобы выйти из категории мопедов.",
        trap_warning: "Los 50 cm³ y 45 km/h son los límites máximos del ciclomotor; al superarlos, pasa a ser motocicleta.",
        linguistic_focus: "'Superior a' es la clave que marca el paso inmediato a la categoría superior."
    },

    // Q12 (S12) -> Index 2
    {
        id: "quiz_t00_s12",
        statement_id: "T00_S12",
        question_es: "¿Cómo se define geométricamente una motocicleta con sidecar en la reglamentación española?",
        question_ru: "Как геометрически определяется мотоцикл с коляской (sidecar) в испанских правилах?",
        options_es: [
            "Vehículo de tres ruedas simétricas acopladas a un chasis rígido de turismo.",
            "Vehículo de dos ruedas con un remolque trasero de carga desmontable.",
            "Vehículo de tres ruedas asimétricas respecto a su eje medio longitudinal, con motor superior a 50 cm³ o más de 45 km/h."
        ],
        options_ru: [
            "Транспортное средство с тремя симметричными колесами на жестком шасси легкового автомобиля.",
            "Двухколесное ТС со съемным задним грузовым прицепом.",
            "Транспортное средство с тремя асимметричными колесами относительно продольной оси, с мотором более 50 см³ или скоростью свыше 45 км/ч."
        ],
        correct_index: 2,
        explanation_es: "La motocicleta con sidecar tiene tres ruedas asimétricas respecto a su eje medio longitudinal (la rueda del sidecar está desplazada a un lado), a diferencia del vehículo de tres ruedas simétricas.",
        explanation_ru: "Мотоцикл с коляской имеет три асимметричных колеса относительно продольной оси (колесо коляски вынесено вбок), в отличие от симметричного трицикла.",
        trap_warning: "La palabra clave es 'asimétricas'; si fueran simétricas, sería un vehículo de tres ruedas (triciclo).",
        linguistic_focus: "'Asimétricas respecto a su eje medio longitudinal' distingue el sidecar del triciclo simétrico."
    },

    // Q13 (S13) -> Index 0
    {
        id: "quiz_t00_s13",
        statement_id: "T00_S13",
        question_es: "¿Qué caracteriza al vehículo de tres ruedas (triciclo de motor) frente a la motocicleta con sidecar?",
        question_ru: "Что характеризует трехколесное ТС (трицикл) по сравнению с мотоциклом с коляской?",
        options_es: [
            "Que sus tres ruedas son estrictamente simétricas respecto al eje medio longitudinal del vehículo.",
            "Que carece de motor y se acciona mediante esfuerzo muscular en tándem.",
            "Que su masa en orden de marcha supera obligatoriamente las 3,5 toneladas."
        ],
        options_ru: [
            "Его три колеса строго симметричны относительно средней продольной оси транспортного средства.",
            "У него нет мотора, и он приводится в движение мускульной силой тандема.",
            "Его масса в снаряженном состоянии обязательно превышает 3,5 тонны."
        ],
        correct_index: 0,
        explanation_es: "El vehículo de tres ruedas tiene tres ruedas simétricas y motor de más de 50 cm³ o velocidad superior a 45 km/h, catalogándose como automóvil independiente.",
        explanation_ru: "Трехколесное ТС имеет симметричное расположение трех колес и двигатель свыше 50 см³ или скорость более 45 км/ч, являясь самостоятельным автомобилем.",
        trap_warning: "Simétrico = vehículo de 3 ruedas; Asimétrico = motocicleta con sidecar.",
        linguistic_focus: "'Ruedas simétricas' implica equidistancia geométrica respecto a la línea central del chasis."
    },

    // Q14 (S14) -> Index 1
    {
        id: "quiz_t00_s14",
        statement_id: "T00_S14",
        question_es: "Un cuatriciclo no ligero (pesado), ¿qué permiso de conducción requiere y cuál es su límite de potencia máxima neta?",
        question_ru: "Тяжелый (не легкий) квадрицикл: какое водительское удостоверение требуется и каков предел его полезной мощности?",
        options_es: [
            "Permiso AM y potencia máxima sin límite de hasta 150 kW.",
            "Permiso de la clase B y potencia máxima neta del motor inferior o igual a 15 kW.",
            "Licencia municipal de ciclomotor y potencia ilimitada en autopistas."
        ],
        options_ru: [
            "Права категории AM и неограниченная мощность до 150 кВт.",
            "Водительские права категории B и полезная мощность двигателя не более 15 кВт.",
            "Муниципальная лицензия на мопед и неограниченная мощность на автострадах."
        ],
        correct_index: 1,
        explanation_es: "El cuatriciclo pesado es un automóvil con masa en orden de marcha ≤ 450 kg (o 550 kg para mercancías), potencia máxima neta ≤ 15 kW y exige obligatoriamente el permiso de la clase B para su conducción.",
        explanation_ru: "Тяжелый квадрицикл — это автомобиль с массой до 450 кг (или 550 кг для грузов), полезной мощностью до 15 кВт и требует для управления права категории B.",
        trap_warning: "No se puede conducir con el carnet de ciclomotor AM; requiere carnet de coche B.",
        linguistic_focus: "'Potencia máxima neta inferior o igual a 15 kW' es el límite estructural de esta categoría."
    },

    // Q15 (S15) -> Index 2
    {
        id: "quiz_t00_s15",
        statement_id: "T00_S15",
        question_es: "¿Cuál es el número MÁXIMO de plazas autorizadas que puede tener un automóvil para ser clasificado como 'turismo'?",
        question_ru: "Каково МАКСИМАЛЬНОЕ число разрешенных мест, которое может иметь автомобиль, чтобы классифицироваться как «легковой» (turismo)?",
        options_es: [
            "Cuatro plazas más el conductor (total 5 plazas).",
            "Siete plazas incluida preceptivamente la del conductor.",
            "Ocho plazas además de la del conductor (un total máximo de nueve plazas)."
        ],
        options_ru: [
            "Четыре места плюс водитель (всего 5 мест).",
            "Семь мест, включая место водителя.",
            "Восемь мест кроме места водителя (всего максимум девять мест)."
        ],
        correct_index: 2,
        explanation_es: "Por definición de la LTSV, el turismo está destinado al transporte de personas, tiene al menos 4 ruedas y dispone de hasta 8 plazas además de la del conductor (máximo 9 plazas en total). Si tuviera 10 plazas, sería autobús.",
        explanation_ru: "По закону LTSV легковой автомобиль предназначен для перевозки людей, имеет минимум 4 колеса и не более 8 мест помимо водителя (всего максимум 9 мест). С 10 местами это уже автобус.",
        trap_warning: "Atención a la fórmula: '8 plazas además del conductor' = '9 plazas incluida la del conductor'. Ambas dicen lo mismo.",
        linguistic_focus: "'Además de la del conductor' suma 1 plaza adicional a la cifra expresada."
    },

    // Q16 (S16) -> Index 0
    {
        id: "quiz_t00_s16",
        statement_id: "T00_S16",
        question_es: "¿Qué caracteriza esencialmente a un 'derivado de turismo' frente al turismo del que procede?",
        question_ru: "Что принципиально отличает «автомобиль на базе легкового» (derivado de turismo) от легкового авто, на базе которого он создан?",
        options_es: [
            "Conserva enteramente la carrocería, pero está destinado a servicios o transporte exclusivo de mercancías con una sola fila de asientos.",
            "Tiene una cabina separada del chasis y una masa máxima autorizada superior a 10 toneladas.",
            "Puede transportar hasta 15 personas sentadas pero sin derecho a llevar maletas."
        ],
        options_ru: [
            "Он полностью сохраняет кузов, но предназначен для служб или исключительно для перевозки грузов и имеет только один ряд сидений.",
            "У него кабина отделена от шасси, а максимально разрешенная масса превышает 10 тонн.",
            "Он может перевозить до 15 сидящих пассажиров, но без права перевозки багажа."
        ],
        correct_index: 0,
        explanation_es: "El derivado de turismo conserva la carrocería del turismo del que deriva, pero su interior está destinado exclusivamente a carga o servicios, disponiendo únicamente de la fila delantera de asientos (máximo 2 personas).",
        explanation_ru: "Derivado de turismo сохраняет кузов легкового автомобиля, но внутри предназначен исключительно для грузов или сервиса, имея только передний ряд сидений (максимум 2 человека).",
        trap_warning: "No se le pueden instalar asientos traseros para pasajeros; su destino es exclusivo para mercancías/servicios.",
        linguistic_focus: "'Transporte exclusivo de mercancías' prohíbe llevar pasajeros en la parte posterior."
    },

    // Q17 (S17) -> Index 1
    {
        id: "quiz_t00_s17",
        statement_id: "T00_S17",
        question_es: "¿Cuál es la principal ventaja operativa de un 'vehículo mixto adaptable'?",
        question_ru: "В чем главное эксплуатационное преимущество «грузопассажирского адаптивного автомобиля» (vehículo mixto adaptable)?",
        options_es: [
            "Que puede circular a 140 km/h por cualquier autopista española sin ser sancionado.",
            "Que permite transportar simultáneamente o no personas (hasta 9 plazas) y mercancías, sustituyendo carga por asientos según necesidad.",
            "Que está exento de pasar la Inspección Técnica de Vehículos (ITV) durante toda su vida útil."
        ],
        options_ru: [
            "Он может двигаться со скоростью 140 км/ч по любой испанской магистрали без штрафа.",
            "Он позволяет перевозить одновременно или раздельно людей (до 9 мест) и грузы, заменяя груз сиденьями по мере необходимости.",
            "Он освобожден от прохождения техосмотра (ITV) на протяжении всего срока службы."
        ],
        correct_index: 1,
        explanation_es: "El vehículo mixto adaptable es especialmente versátil: permite transportar mercancías y personas (hasta 9 incluido conductor), pudiendo aumentarse las plazas abatiendo o añadiendo asientos homologados.",
        explanation_ru: "Vehículo mixto adaptable универсален: позволяет возить груз и людей (до 9 с водителем), трансформируя салон путем складывания или добавления сидений.",
        trap_warning: "Su límite de velocidad en autopista es 100 km/h, no 120 km/h como un turismo.",
        linguistic_focus: "'Simultáneo o no' autoriza a llevar a la vez carga y personas si están separadas de forma segura."
    },

    // Q18 (S18) -> Index 2
    {
        id: "quiz_t00_s18",
        statement_id: "T00_S18",
        question_es: "¿A partir de cuántas plazas autorizadas un automóvil pasa a considerarse legalmente 'autobús o autocar'?",
        question_ru: "Начиная со скольких разрешенных мест автомобиль по закону считается «автобусом или автокаром»?",
        options_es: [
            "A partir de 5 plazas en trayectos urbanos.",
            "A partir de 8 plazas incluido el conductor.",
            "Más de nueve plazas autorizada incluida la del conductor (10 o más plazas en total)."
        ],
        options_ru: [
            "От 5 мест на городских маршрутах.",
            "От 8 мест, включая водителя.",
            "Более девяти разрешенных мест, включая место водителя (10 и более мест всего)."
        ],
        correct_index: 2,
        explanation_es: "El turismo tiene hasta 9 plazas en total. En el momento en que un vehículo de personas tiene MÁS de 9 plazas (es decir, 10 plazas o más incluida la del conductor), se cataloga obligatoriamente como autobús o autocar.",
        explanation_ru: "Легковой автомобиль вмещает до 9 мест всего. Как только мест становится БОЛЕЕ 9 (то есть 10 и более с водителем), он считается автобусом.",
        trap_warning: "9 plazas = turismo. 10 plazas = autobús.",
        linguistic_focus: "'Más de nueve plazas' excluye el 9 e incluye a partir del 10."
    },

    // Q19 (S19) -> Index 0
    {
        id: "quiz_t00_s19",
        statement_id: "T00_S19",
        question_es: "¿Qué diferencia principal distingue a una autocaravana de una caravana tradicional?",
        question_ru: "Какое главное отличие выделяет автодом (autocaravana) по сравнению с традиционным прицепом-дачей (caravana)?",
        options_es: [
            "La autocaravana es un vehículo automóvil autopropulsado con motor propio, mientras que la caravana es un remolque sin motor.",
            "La autocaravana solo puede ser utilizada por personal militar en servicio oficial.",
            "La caravana puede transportar pasajeros en marcha y la autocaravana lo tiene absolutamente prohibido."
        ],
        options_ru: [
            "Автодом — это самоходный автомобиль с собственным двигателем, тогда как караван — это буксируемый прицеп без двигателя.",
            "Автодом может использоваться только военными на службе.",
            "Караван может перевозить пассажиров на ходу, а автодому это категорически запрещено."
        ],
        correct_index: 0,
        explanation_es: "La autocaravana es un automóvil con motor propio y habitáculo integrado para vivienda. La caravana es un remolque carente de propulsión que debe ser arrastrado por otro vehículo.",
        explanation_ru: "Автодом — это автомобиль с собственным мотором и жилым модулем. Караван — это прицеп без двигателя, буксируемый другим ТС.",
        trap_warning: "¡Jamás se pueden llevar pasajeros dentro de una caravana en marcha! En la autocaravana sí, en plazas con cinturón.",
        linguistic_focus: "'Autopropulsado con motor propio' define la condición de automóvil frente al remolque."
    },

    // Q20 (S20) -> Index 1
    {
        id: "quiz_t00_s20",
        statement_id: "T00_S20",
        question_es: "En la definición de camión, ¿cómo se encuentra estructurada su cabina respecto al resto de la carrocería?",
        question_ru: "В определении грузового автомобиля (camión), как скомпонована его кабина относительно остальной части кузова?",
        options_es: [
            "La cabina está completamente integrada formando un único volumen habitable con la zona de carga.",
            "La cabina NO está integrada en el resto de la carrocería.",
            "La cabina debe estar situada obligatoriamente encima del remolque arrastrado."
        ],
        options_ru: [
            "Кабина полностью интегрирована, образуя единый жилой и грузовой объем.",
            "Кабина НЕ интегрирована в остальную часть кузова.",
            "Кабина обязательно должна располагаться над буксируемым полуприцепом."
        ],
        correct_index: 1,
        explanation_es: "El Anexo I de la LTSV define camión como el automóvil de mercancías cuya cabina NO está integrada en el resto de la carrocería. Si estuviera integrada, sería un furgón o furgoneta.",
        explanation_ru: "Приложение I к LTSV определяет грузовик (camión) как автомобиль для грузов, кабина которого НЕ интегрирована в кузов. При интеграции это фургон (furgón).",
        trap_warning: "La no integración de la cabina es la frontera exacta entre camión y furgón en la DGT.",
        linguistic_focus: "'Cuya cabina no está integrada' es el rasgo sintáctico distintivo de la definición."
    },

    // Q21 (S21) -> Index 2
    {
        id: "quiz_t00_s21",
        statement_id: "T00_S21",
        question_es: "¿Cuál de estos automóviles para el transporte de mercancías tiene su cabina INTEGRADA en la carrocería?",
        question_ru: "Какой из этих автомобилей для перевозки грузов имеет кабину, ИНТЕГРИРОВАННУЮ в кузов?",
        options_es: [
            "El camión volquete de cantera.",
            "El tractocamión acoplado a un semirremolque.",
            "El furgón o furgoneta."
        ],
        options_ru: [
            "Карьерный самосвал.",
            "Седельный тягач с полуприцепом.",
            "Фургон или автофургон (furgón / furgoneta)."
        ],
        correct_index: 2,
        explanation_es: "El furgón o furgoneta es el automóvil de carga con cuatro ruedas o más cuya cabina está integrada en el resto de la carrocería en un único cuerpo.",
        explanation_ru: "Фургон (furgón / furgoneta) — это грузовой автомобиль на 4 и более колесах, кабина которого интегрирована в остальную часть кузова в едином корпусе.",
        trap_warning: "Camión = cabina separada; Furgón = cabina integrada.",
        linguistic_focus: "'Cabina integrada' designa la continuidad estructural de la chapa entre puesto de conducción y zona de carga."
    },

    // Q22 (S22) -> Index 0
    {
        id: "quiz_t00_s22",
        statement_id: "T00_S22",
        question_es: "¿Para qué función principal está concebido y construido un 'tractocamión'?",
        question_ru: "Для какой основной функции спроектирован и построен седельный тягач (tractocamión)?",
        options_es: [
            "Para realizar principalmente el arrastre de un semirremolque sobre su quinta rueda.",
            "Para transportar pasajeros sentados en excursiones de largo recorrido.",
            "Para realizar exclusivamente labores agrícolas en terrenos forestales privados."
        ],
        options_ru: [
            "Главным образом для буксировки полуприцепа, опирающегося на его седельно-сцепное устройство.",
            "Для перевозки сидячих пассажиров на дальние экскурсионные расстояния.",
            "Исключительно для сельскохозяйственных работ на частных лесных участках."
        ],
        correct_index: 0,
        explanation_es: "El tractocamión es un automóvil concebido para arrastrar un semirremolque, careciendo de caja de carga propia y contando con la placa o quinta rueda donde acoplarlo.",
        explanation_ru: "Седельный тягач — это автомобиль для буксировки полуприцепа; у него нет собственного грузового кузова, а есть «седло» для сцепки.",
        trap_warning: "No confundir tractocamión (para semirremolques de carretera) con tractor agrícola (vehículo especial del campo).",
        linguistic_focus: "'Arrastre de un semirremolque' define su finalidad técnica exclusiva."
    },

    // Q23 (S23) -> Index 1
    {
        id: "quiz_t00_s23",
        statement_id: "T00_S23",
        question_es: "¿Qué requisito legal distingue a un remolque no ligero (más de 750 kg de MMA) de uno ligero?",
        question_ru: "Какое правовое требование отличает нелегкий прицеп (MMA более 750 кг) от легкого?",
        options_es: [
            "El remolque no ligero puede prescindir de sistema de alumbrado y catadióptricos.",
            "El remolque no ligero precisa matrícula roja propia con la letra R, permiso de circulación y seguro independiente.",
            "El remolque no ligero debe circular obligatoriamente por las aceras peatonales."
        ],
        options_ru: [
            "Нелегкий прицеп может не иметь световых приборов и катафотов.",
            "Нелегкий прицеп требует собственный красный номерной знак с буквой R, техпаспорт и отдельную страховку.",
            "Нелегкий прицеп должен обязательно двигаться по тротуарам."
        ],
        correct_index: 1,
        explanation_es: "Los remolques ligeros (MMA ≤ 750 kg) llevan la misma placa del coche tractor y quedan cubiertos por su seguro. Los no ligeros (MMA > 750 kg) requieren matrícula propia roja con la letra R, su propia tarjeta de ITV/permiso y póliza de seguro independiente.",
        explanation_ru: "Легкие прицепы (до 750 кг) несут номер тягача и покрываются его страховкой. Свыше 750 кг требуется собственный красный номер с буквой R, техпаспорт и отдельный полис ОСАГО.",
        trap_warning: "El umbral exacto son 750 kg de Masa Máxima Autorizada.",
        linguistic_focus: "'Matrícula roja con la letra R' identifica a los remolques pesados en España."
    },

    // Q24 (S24) -> Index 2
    {
        id: "quiz_t00_s24",
        statement_id: "T00_S24",
        question_es: "¿Qué rasgo técnico define al 'semirremolque' frente a un remolque ordinario?",
        question_ru: "Какая техническая особенность определяет «полуприцеп» в отличие от обычного прицепа?",
        options_es: [
            "Que no puede transportar más de 100 kg de equipaje bajo ninguna circunstancia.",
            "Que dispone de motor diésel delantero para circular sin tractor.",
            "Que reposa directamente sobre el tractocamión transfiriéndole una parte sustancial de su masa."
        ],
        options_ru: [
            "Он ни при каких обстоятельствах не может перевозить более 100 кг багажа.",
            "Он оснащен передним дизельным двигателем для езды без тягача.",
            "Он непосредственно опирается на тягач, передавая ему значительную часть своей массы."
        ],
        correct_index: 2,
        explanation_es: "El semirremolque está diseñado para acoplarse sobre un tractocamión, apoyando parte de su estructura en él y transfiriéndole una parte sustancial de su masa y carga.",
        explanation_ru: "Полуприцеп сконструирован так, что опирается передней частью на седельный тягач и передает на него значительную долю своего веса и веса груза.",
        trap_warning: "El remolque ordinario apoya su peso sobre sus propios ejes; el semirremolque lo transfiere al tractor.",
        linguistic_focus: "'Transfiriéndole una parte sustancial de su masa' es la clave física y legal de la definición."
    },

    // Q25 (S25) -> Index 0
    {
        id: "quiz_t00_s25",
        statement_id: "T00_S25",
        question_es: "¿Cuál es la diferencia entre un 'vehículo articulado' y un 'tren de carretera'?",
        question_ru: "В чем разница между «сочлененным ТС» (vehículo articulado) и «автопоездом с прицепом» (tren de carretera)?",
        options_es: [
            "El vehículo articulado está formado por un tractocamión y un semirremolque; el tren de carretera es un vehículo de motor y un remolque.",
            "El vehículo articulado solo puede transportar personas y el tren de carretera solo carbón mineral.",
            "El tren de carretera circula obligatoriamente sobre vías de ferrocarril con catenaria eléctrica."
        ],
        options_ru: [
            "Сочлененное ТС состоит из седельного тягача и полуприцепа; автопоезд — из механического ТС и прицепа.",
            "Сочлененное ТС может перевозить только людей, а автопоезд — только каменный уголь.",
            "Автопоезд обязательно движется по железнодорожным путям с контактным проводом."
        ],
        correct_index: 0,
        explanation_es: "Tractocamión + Semirremolque = Vehículo articulado (máx 16,50 m). Camión rígido de motor + Remolque independiente = Tren de carretera (máx 18,75 m).",
        explanation_ru: "Тягач + Полуприцеп = Vehículo articulado (макс. длина 16,5 м). Одиночный грузовик + Прицеп = Tren de carretera (макс. длина 18,75 м).",
        trap_warning: "La palabra 'tren' en 'tren de carretera' no significa ferrocarril; es un convoy de carretera.",
        linguistic_focus: "'Tractocamión más semirremolque' define al vehículo articulado en contraposición al remolque ordinario."
    },

    // Q26 (S26) -> Index 1
    {
        id: "quiz_t00_s26",
        statement_id: "T00_S26",
        question_es: "¿Está permitido que viajen pasajeros en el interior de una caravana (remolque vivienda) mientras el conjunto está en marcha?",
        question_ru: "Разрешено ли пассажирам находиться внутри прицепа-дачи (каравана) во время движения автопоезда?",
        options_es: [
            "Sí, siempre que lleven puesto el casco de protección homologado.",
            "No, está terminantemente prohibido transportar personas dentro de una caravana en movimiento.",
            "Sí, en trayectos diurnos que no superen los 50 km de distancia."
        ],
        options_ru: [
            "Да, при условии ношения сертифицированного защитного шлема.",
            "Нет, категорически запрещено перевозить людей внутри каравана во время движения.",
            "Да, в дневное время на расстояния не более 50 км."
        ],
        correct_index: 1,
        explanation_es: "El artículo 12 del RGC prohíbe taxativamente el transporte de personas en remolques y semirremolques habitables (caravanas) durante la marcha. El habitáculo solo puede usarse con el vehículo estacionado.",
        explanation_ru: "Статья 12 RGC строго запрещает нахождение людей в прицепах-дачах во время движения. Жилой модуль используется только на парковке.",
        trap_warning: "A diferencia de las autocaravanas homologadas con asientos en marcha, en las caravanas de remolque el veto a personas en marcha es absoluto.",
        linguistic_focus: "'Terminantemente prohibido' enfatiza una interdicción absoluta sin ninguna excepción legal."
    },

    // Q27 (S27) -> Index 2
    {
        id: "quiz_t00_s27",
        statement_id: "T00_S27",
        question_es: "¿Cómo se identifica visualmente la placa de matrícula de un vehículo especial (agrícola o de obras)?",
        question_ru: "Как визуально идентифицируется номерной знак специального транспортного средства (сельхозтехника или спецтехника)?",
        options_es: [
            "Placa amarilla con caracteres negros como los ciclomotores.",
            "Placa azul reflectante con caracteres blancos como los taxis.",
            "Placa de fondo blanco con caracteres en color rojo, comenzando por la letra E."
        ],
        options_ru: [
            "Желтая табличка с черными символами, как у мопедов.",
            "Синяя светоотражающая табличка с белыми буквами, как у такси.",
            "Белая табличка с символами красного цвета, начинающаяся с буквы E."
        ],
        correct_index: 2,
        explanation_es: "Los vehículos especiales llevan placa de matrícula con fondo blanco, letras y números en color rojo, comenzando por la letra 'E' (de Especial), por ejemplo: E 0000 BBB.",
        explanation_ru: "Специальные транспортные средства имеют номерные знаки с белым фоном и красными буквами/цифрами, начинающиеся с буквы 'E' (Especial), например: E 0000 BBB.",
        trap_warning: "Placa roja con letra R = remolque no ligero. Placa blanca con letras rojas y letra E = vehículo especial.",
        linguistic_focus: "'Caracteres en rojo precedidos de la letra E' es la seña de identidad gráfica del VE."
    },

    // Q28 (S28) -> Index 0
    {
        id: "quiz_t00_s28",
        statement_id: "T00_S28",
        question_es: "¿Cuál es la diferencia fundamental entre un tractor agrícola y un motocultor?",
        question_ru: "В чем принципиальная разница между сельскохозяйственным трактором и мотоблоком (motocultor)?",
        options_es: [
            "El tractor agrícola tiene dos o más ejes; el motocultor tiene un solo eje y es guiado a pie por manceras.",
            "El tractor agrícola no puede circular por vías públicas y el motocultor sí.",
            "El motocultor es un turismo de lujo de 9 plazas para zonas rurales."
        ],
        options_ru: [
            "У трактора две или более осей; у мотоблока одна ось, и он управляется идущим пешком водителем за рукоятки.",
            "Трактор не может ездить по дорогам общего пользования, а мотоблок может.",
            "Мотоблок — это легковой автомобиль люкс-класса на 9 мест для сельской местности."
        ],
        correct_index: 0,
        explanation_es: "El tractor agrícola es un vehículo especial autopropulsado de dos o más ejes. El motocultor tiene un solo eje y se maneja con manceras por una persona que marcha a pie.",
        explanation_ru: "Сельхозтрактор — самоходное спецтранспортное средство с двумя и более осями. Мотоблок имеет одну ось и управляется пешим водителем за рукоятки.",
        trap_warning: "Los motocultores sin asiento son guiados a pie; si se les acopla remolque con asiento, tienen límite de 25 km/h.",
        linguistic_focus: "'Dirigible por manceras' describe el control manual directo de la dirección por palancas."
    },

    // Q29 (S29) -> Index 1
    {
        id: "quiz_t00_s29",
        statement_id: "T00_S29",
        question_es: "¿A qué velocidad máxima por construcción y bajo qué condición puede circular un tren turístico?",
        question_ru: "С какой максимальной конструктивной скоростью и на каких условиях может двигаться туристический поезд?",
        options_es: [
            "A 90 km/h por cualquier autopista de peaje nacional.",
            "A una velocidad máxima de 25 km/h y siguiendo itinerarios y horarios expresamente autorizados.",
            "Sin límite de velocidad si cuenta con cinturones de seguridad de cuatro puntos."
        ],
        options_ru: [
            "90 км/ч по любой платной национальной автомагистрали.",
            "С максимальной скоростью 25 км/ч и строго по согласованным маршрутам и графикам.",
            "Без ограничения скорости при наличии четырехточечных ремней безопасности."
        ],
        correct_index: 1,
        explanation_es: "El tren turístico es un vehículo especial para transporte de personas con fines turísticos, con velocidad máxima de 25 km/h y supeditado a una autorización de itinerario y horario expedida por la autoridad competente.",
        explanation_ru: "Туристический автопоезд — специальное ТС для туристов, с макс. скоростью 25 км/ч и движением строго по согласованному властями маршруту.",
        trap_warning: "El tren turístico nunca puede circular libremente por autopistas ni fuera de su itinerario concedido.",
        linguistic_focus: "'Supeditado a autorización previa' limita la libertad de circulación a un recorrido reglado."
    },

    // Q30 (S30) -> Index 2
    {
        id: "quiz_t00_s30",
        statement_id: "T00_S30",
        question_es: "¿Qué elemento diferencial suma la Masa en Orden de Marcha (MOM) respecto a la Tara de un vehículo?",
        question_ru: "Какой дифференцирующий элемент добавляет снаряженная масса (MOM) к собственной массе тары (Tara) автомобиля?",
        options_es: [
            "El peso de cuatro pasajeros adultos de 100 kg cada uno.",
            "La masa de la carga útil máxima autorizada en el techo.",
            "La masa estándar reglamentaria de 75 kg correspondiente al conductor."
        ],
        options_ru: [
            "Вес четырех взрослых пассажиров по 100 кг каждый.",
            "Максимально разрешенную массу груза на крыше.",
            "Нормативную стандартную массу водителя в 75 кг."
        ],
        correct_index: 2,
        explanation_es: "La Tara es el vehículo vacío con fluidos al 90% y herramientas SIN conductor. La Masa en Orden de Marcha (MOM) es exactamente la Tara más los 75 kg estandarizados legalmente para el conductor.",
        explanation_ru: "Tara — это масса автомобиля с техническими жидкостями и инструментами, но БЕЗ водителя. MOM — это Tara плюс законодательно зафиксированные 75 кг веса водителя.",
        trap_warning: "¡Pregunta clásica de examen! Tara = sin conductor. Masa en orden de marcha = con conductor de 75 kg.",
        linguistic_focus: "'Masa estándar de 75 kg' es la convención legal de peso del conductor en la Unión Europea."
    },

    // Q31 (S31) -> Index 0
    {
        id: "quiz_t00_s31",
        statement_id: "T00_S31",
        question_es: "¿Puede la 'Masa en Carga' de un turismo superar su 'Masa Máxima Autorizada' (MMA)?",
        question_ru: "Может ли фактическая масса с нагрузкой (Masa en Carga) легкового автомобиля превышать его максимально разрешенную массу (MMA)?",
        options_es: [
            "No, bajo ningún concepto; la Masa en Carga jamás puede rebasar la MMA fijada en la ficha técnica.",
            "Sí, siempre que los neumáticos estén inflados a la máxima presión admitida.",
            "Sí, con un margen de tolerancia del 20% si se circula de noche por autovía."
        ],
        options_ru: [
            "Нет, ни при каких обстоятельствах; фактическая масса никогда не может превышать MMA из техпаспорта.",
            "Да, при условии накачки шин до максимального допустимого давления.",
            "Да, с погрешностью 20% при ночном движении по автомагистрали."
        ],
        correct_index: 0,
        explanation_es: "La MMA es el límite legal insuperable. La masa en carga (peso efectivo en báscula de vehículo + pasajeros + equipaje) jamás puede superar la MMA fijada por el fabricante y la homologación.",
        explanation_ru: "MMA — непреодолимый предел. Фактический вес автомобиля с людьми и багажом ни в коем случае не может превышать установленную MMA.",
        trap_warning: "No existen tolerancias que permitan superar la MMA; el exceso de peso conlleva sanción e inmovilización.",
        linguistic_focus: "'Jamás puede rebasar' formula una prohibición estricta e incondicional."
    },

    // Q32 (S32) -> Index 1
    {
        id: "quiz_t00_s32",
        statement_id: "T00_S32",
        question_es: "Durante una clase práctica de autoescuela en vías públicas, ¿quién es legalmente el 'conductor' del vehículo?",
        question_ru: "Во время практического урока вождения автошколы на дорогах общего пользования, кто юридически является «водителем» автомобиля?",
        options_es: [
            "El alumno que va sujetando el volante y manejando la palanca de cambios.",
            "El profesor de autoescuela que está a cargo de los mandos adicionales del vehículo.",
            "El director de la Dirección General de Tráfico de la provincia."
        ],
        options_ru: [
            "Ученик, который держит руль и переключает рычаг передач.",
            "Инструктор автошколы, контролирующий дублирующие педали/органы управления автомобиля.",
            "Начальник провинциального управления дорожной полиции DGT."
        ],
        correct_index: 1,
        explanation_es: "El Anexo I de la LTSV establece expresamente que, en vehículos que circulen en función de aprendizaje, es conductor la persona que está a cargo del doble mando (el profesor).",
        explanation_ru: "Приложение I к LTSV прямо устанавливает, что в учебных автомобилях водителем по закону считается лицо, контролирующее дублирующие педали (инструктор).",
        trap_warning: "Aunque el alumno vaya al volante, la ley atribuye la condición legal de conductor al profesor.",
        linguistic_focus: "'Persona que está a cargo de los mandos adicionales' asigna la responsabilidad jurídica de conductor."
    },

    // Q33 (S33) -> Index 2
    {
        id: "quiz_t00_s33",
        statement_id: "T00_S33",
        question_es: "¿Cuál de las siguientes personas tiene legalmente la consideración de 'peatón'?",
        question_ru: "Кто из следующих лиц по закону считается «пешеходом»?",
        options_es: [
            "El ciclista que circula montado en su bicicleta pedaleando por la calzada.",
            "El conductor de un patinete eléctrico que circula a 20 km/h por el carril bici.",
            "La persona que empuja a pie un ciclo o ciclomotor de dos ruedas, o transita en silla de ruedas."
        ],
        options_ru: [
            "Велосипедист, едущий верхом на велосипеде и крутящий педали по проезжей части.",
            "Водитель электросамоката, едущий со скоростью 20 км/ч по велодорожке.",
            "Человек, который катит пешком рядом с собой велосипед или мопед, либо передвигается в инвалидной коляске."
        ],
        correct_index: 2,
        explanation_es: "Quien conduce a pie un ciclo o ciclomotor de dos ruedas deja de ser conductor y se asimila a peatón, al igual que los ocupantes de sillas de ruedas y quienes empujan coches de niños.",
        explanation_ru: "Тот, кто идет пешком и везет рядом велосипед или двухколесный мопед, перестает быть водителем и приравнивается к пешеходу, как и инвалиды в колясках.",
        trap_warning: "Montado en la bicicleta = conductor. Desmontado y empujándola a pie = peatón.",
        linguistic_focus: "'Empuja a pie' determina el cambio instantáneo de estatus jurídico de conductor a peatón."
    },

    // Q34 (S34) -> Index 0
    {
        id: "quiz_t00_s34",
        statement_id: "T00_S34",
        question_es: "¿Qué obligación legal primordial tiene el 'titular' de un vehículo ante un requerimiento de la DGT por infracción?",
        question_ru: "Какова главная обязанность собственника (титуляра) ТС при официальном запросе DGT о правонарушении?",
        options_es: [
            "Identificar fehacientemente al conductor responsable de la infracción en el plazo legal establecido.",
            "Pagar la multa en efectivo de inmediato sin posibilidad de recurrir.",
            "Vender el vehículo a un desguace en un plazo máximo de 48 horas."
        ],
        options_ru: [
            "Достоверно указать (идентифицировать) водителя, совершившего нарушение, в установленный законом срок.",
            "Немедленно оплатить штраф наличными без права на апелляцию.",
            "Продать автомобиль на утилизацию в течение 48 часов."
        ],
        correct_index: 0,
        explanation_es: "El titular registral del vehículo tiene la obligación legal ineludible de identificar al conductor que cometió la infracción; no hacerlo acarrea una sanción muy grave del doble o triple del importe de la multa.",
        explanation_ru: "Собственник ТС по реестру обязан достоверно сообщить данные водителя, управлявшего машиной в момент нарушения; отказ влечет штраф в двойном или тройном размере.",
        trap_warning: "El titular no puede escudarse en que 'no recuerda quién conducía' sin incurrir en infracción muy grave.",
        linguistic_focus: "'Identificar fehacientemente' exige aportar nombre, apellidos, DNI/permiso y domicilio verídicos."
    },

    // Q35 (S35) -> Index 1
    {
        id: "quiz_t00_s35",
        statement_id: "T00_S35",
        question_es: "¿Cuál es una diferencia esencial entre una autopista y una autovía?",
        question_ru: "В чем заключается принципиальная разница между автомагистралью (autopista) и автострадой (autovía)?",
        options_es: [
            "En la autopista se circula por la izquierda y en la autovía por la derecha.",
            "La autopista prohíbe totalmente el acceso directo a propiedades colindantes; la autovía tiene accesos limitados pero no prohibición absoluta.",
            "La autovía tiene cruces al mismo nivel con semáforos urbanos obligatorios."
        ],
        options_ru: [
            "На автомагистрали ездят слева, а на автостраде справа.",
            "Автомагистраль полностью исключает прямой доступ к прилегающим территориям; автострада имеет ограниченные съезды, но без абсолютного запрета.",
            "Автострада имеет одноуровневые перекрестки с обязательными городскими светофорами."
        ],
        correct_index: 1,
        explanation_es: "Tanto autopista como autovía tienen calzadas separadas y carecen de cruces a nivel. La diferencia es que la autopista nunca permite acceso directo a fincas colindantes (está totalmente vallada y cerrada), mientras que la autovía puede presentar accesos limitados a propiedades colindantes.",
        explanation_ru: "Обе дороги имеют раздельные проезжие части и не имеют перекрестков в одном уровне. Но на автомагистрали прямой доступ к прилегающим участкам полностью исключен, а на автостраде могут быть ограниченные съезды.",
        trap_warning: "Ninguna de las dos tiene cruces a nivel; ambas cruzan a distinto nivel.",
        linguistic_focus: "'Sin acceso directo a propiedades colindantes' es el rasgo definitorio estricto de la autopista."
    },

    // Q36 (S36) -> Index 2
    {
        id: "quiz_t00_s36",
        statement_id: "T00_S36",
        question_es: "¿Cómo se define una 'vía para automóviles' según la LTSV?",
        question_ru: "Как определяется «дорога для автомобилей» (vía para automóviles) согласно LTSV?",
        options_es: [
            "Vía urbana peatonal donde se permite aparcar turismos sobre las aceras.",
            "Pista de tierra forestal sin pavimentar apta exclusivamente para todoterrenos 4x4.",
            "Vía reservada exclusivamente a la circulación de automóviles, de una sola calzada y con limitación total de accesos."
        ],
        options_ru: [
            "Пешеходная городская улица, где разрешена парковка легковых авто на тротуарах.",
            "Грунтовая лесная дорога без покрытия, предназначенная только для внедорожников 4х4.",
            "Дорога, предназначенная исключительно для движения автомобилей, имеющая одну проезжую часть и полное ограничение доступа."
        ],
        correct_index: 2,
        explanation_es: "La vía para automóviles (señal S-3) es de una sola calzada (sin mediana física divisoria), con limitación total de accesos a fincas colindantes y reservada exclusivamente a automóviles (prohibidos ciclos, ciclomotores y peatones).",
        explanation_ru: "Дорога для автомобилей (знак S-3) имеет одну проезжую часть (без разделительной полосы), полный запрет прямых съездов к участкам и предназначена только для автомобилей.",
        trap_warning: "No tiene calzadas separadas (es de una sola calzada), pero está blindada al tráfico lento/no automóvil.",
        linguistic_focus: "'De una sola calzada' la diferencia de las autopistas y autovías de doble calzada."
    },

    // Q37 (S37) -> Index 0
    {
        id: "quiz_t00_s37",
        statement_id: "T00_S37",
        question_es: "¿Qué es reglamentariamente una 'travesía' y qué normativa de velocidad se le aplica de forma genérica?",
        question_ru: "Что такое «травесия» (travesía) по правилам и какие нормы скорости к ней применяются в общем порядке?",
        options_es: [
            "El tramo de carretera que discurre por poblado, rigiéndose por las normas y límites de velocidad propios de vías urbanas (50, 30 o 20 km/h).",
            "Un puente marítimo colgante que conecta dos islas a una velocidad fija de 120 km/h.",
            "Una carretera convencional de montaña donde siempre se aplica la velocidad máxima de 90 km/h."
        ],
        options_ru: [
            "Участок дороги, проходящий через населенный пункт, подчиняющийся правилам и скоростным лимитам городских дорог (50, 30 или 20 км/ч).",
            "Подвесной морской мост, соединяющий два острова, со скоростью 120 км/ч.",
            "Обычная горная дорога, где всегда действует загородный лимит 90 км/ч."
        ],
        correct_index: 0,
        explanation_es: "La travesía es el tramo de carretera que discurre por poblado. En ella rigen las normas urbanas, por lo que la velocidad máxima genérica es de 50 km/h (o 30 km/h si dispone de un único carril por sentido).",
        explanation_ru: "Травесия — это отрезок загородной трассы в границах города/поселка. На ней действуют городские правила и лимиты скорости: 50 км/ч (или 30 км/ч при одной полосе в направлении).",
        trap_warning: "Aunque sea una carretera nacional (N-340, etc.), dentro del cartel de poblado es travesía y la velocidad baja a 50/30 km/h.",
        linguistic_focus: "'Tramo de carretera que discurre por poblado' activa automáticamente el régimen urbano."
    },

    // Q38 (S38) -> Index 1
    {
        id: "quiz_t00_s38",
        statement_id: "T00_S38",
        question_es: "En la anatomía de una carretera, ¿cómo se denomina la zona total compuesta por la calzada y los arcenes?",
        question_ru: "В анатомии дороги, как называется общая зона, состоящая из проезжей части и обочин?",
        options_es: [
            "Mediana central.",
            "Plataforma.",
            "Zona de frenado de emergencia."
        ],
        options_ru: [
            "Центральная разделительная полоса.",
            "Дорожное полотно (plataforma).",
            "Зона аварийного торможения."
        ],
        correct_index: 1,
        explanation_es: "El Anexo I de la LTSV define 'plataforma' como la zona de la carretera formada por la calzada (donde circulan ordinariamente los vehículos) y los arcenes laterales.",
        explanation_ru: "Приложение I к LTSV определяет «plataforma» (дорожное полотно) как общую поверхность дороги, состоящую из проезжей части (calzada) и обочин (arcenes).",
        trap_warning: "Calzada es solo por donde ruedan los coches; Plataforma = Calzada + Arcenes.",
        linguistic_focus: "'Plataforma = Calzada + Arcenes' es una de las identidades matemáticas clave del código de tráfico."
    }
];

// Write files
const RULES_OUT = path.join(ROOT_DIR, 'data', 'tema_0_linguistic_rules.json');
const QUIZ_OUT = path.join(ROOT_DIR, 'data', 'tema_0_quiz.json');

fs.writeFileSync(RULES_OUT, JSON.stringify(rules, null, 2), 'utf-8');
console.log(`Successfully generated ${rules.length} rules -> ${RULES_OUT}`);

fs.writeFileSync(QUIZ_OUT, JSON.stringify(quiz, null, 2), 'utf-8');
console.log(`Successfully generated ${quiz.length} questions -> ${QUIZ_OUT}`);

// Verify distribution
const dist = { 0: 0, 1: 0, 2: 0 };
quiz.forEach(q => dist[q.correct_index]++);
console.log(`Answer Distribution: A=${dist[0]}, B=${dist[1]}, C=${dist[2]}`);
