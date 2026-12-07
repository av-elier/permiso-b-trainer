# -*- coding: utf-8 -*-
"""
Build linguistic rules dataset and complete quiz coverage for Tema 1.
"""
import json
import os

linguistic_rules = [
    {
        "id": "T01_S01",
        "section_num": 1,
        "section_title_es": "1. Ámbito de aplicación de las normas de tráfico",
        "section_title_ru": "1. Сфера применения правил дорожного движения",
        "source_text_es": "Los preceptos de esta ley son aplicables en todo el territorio nacional y obligan a los titulares y usuarios de las vías y terrenos públicos aptos para la circulación, tanto urbanos como interurbanos, a los de las vías y terrenos que, sin tener tal aptitud, sean de uso común y, en defecto de otras normas, a los titulares de las vías y terrenos privados que sean utilizados por una colectividad indeterminada de usuarios.",
        "translation_ru": "Нормы применимы на всей национальной территории и обязывают владельцев и пользователей общественных дорог и территорий, пригодных для движения (как городских, так и междугородных), дорог и территорий, которые, не имея такой пригодности, являются территориями общего пользования, а также, при отсутствии других норм, владельцев и пользователей частных дорог и территорий, используемых неопределенным кругом пользователей.",
        "linguistic_breakdown": {
            "syntax_pattern": "Copulativo + adjetivo predicativo ('Son aplicables...') y transitivo con régimen preposicional ('obliga a los titulares y usuarios...') con coordinación copulativa triple.",
            "deontic_modality": "OBLIGATION / APPLICABILITY",
            "modality_marker": "Son aplicables / Obliga a",
            "subject_target": "Titulares y usuarios de vías y terrenos",
            "scope_categories": [
                "Vías y terrenos públicos aptos para la circulación (urbanos e interurbanos)",
                "Vías y terrenos de uso común (aunque carezcan formalmente de aptitud)",
                "Vías y terrenos privados utilizados por una colectividad indeterminada de usuarios (en defecto de otras normas)"
            ],
            "action_predicate": "Sujeción universal a la legislación sobre tráfico y seguridad vial",
            "conditions_exceptions": "En defecto de otras normas para vías privadas de uso colectivo indeterminado",
            "legal_consequences": "Sometimiento al régimen sancionador administrativo de tráfico en todo el territorio español"
        },
        "key_vocabulary": [
            {"term": "ámbito de aplicación", "pos": "locución sustantiva", "translation_ru": "сфера применения", "note": "Определяет границы действия закона"},
            {"term": "territorio nacional", "pos": "sustantivo + adjetivo", "translation_ru": "национальная территория Испании", "note": "Действует единообразно во всех автономиях"},
            {"term": "vías y terrenos públicos", "pos": "sustantivo + adjetivo", "translation_ru": "общественные дороги и территории", "note": "Дороги общего государственного/муниципального фонда"},
            {"term": "aptos para la circulación", "pos": "adjetivo + prep + sustantivo", "translation_ru": "пригодные для движения", "note": "Имеющие инженерное обустройство"},
            {"term": "de uso común", "pos": "locución adjetival", "translation_ru": "общего пользования", "note": "Открытые для свободного проезда"},
            {"term": "colectividad indeterminada", "pos": "sustantivo + adjetivo", "translation_ru": "неопределенный круг пользователей", "note": "Парковки ТЦ, территории заправок, частные дороги с открытым въездом"},
            {"term": "en defecto de", "pos": "locución preposicional", "translation_ru": "при отсутствии / субсидиарно", "note": "Применяется, если нет специального регулирования"}
        ]
    },
    {
        "id": "T01_S02",
        "section_num": 1,
        "section_title_es": "1. Ámbito de aplicación de las normas de tráfico",
        "section_title_ru": "1. Сфера применения правил дорожного движения",
        "source_text_es": "No serán aplicables los preceptos mencionados a los caminos, terrenos, garajes, cocheras u otros locales de similar naturaleza, construidos dentro de fincas privadas, sustraídos al uso público y destinados al uso exclusivo de los propietarios y sus dependientes.",
        "translation_ru": "Предписания закона не применяются к дорогам, земельным участкам, гаражам, крытым стоянкам или иным помещениям аналогичного характера, построенным внутри частных владений, изъятым из публичного пользования и предназначенным для исключительного использования владельцами и их зависимыми лицами (персоналом).",
        "linguistic_breakdown": {
            "syntax_pattern": "Oración copulativa negativa con pasiva de participio coordinada: 'No son aplicables los preceptos... sustraídos... y destinados al uso exclusivo...'",
            "deontic_modality": "PERMISSION_EXCEPTION / NON_APPLICABILITY",
            "modality_marker": "No son aplicables",
            "subject_target": "Caminos, terrenos, garajes y cocheras en fincas privadas",
            "scope_categories": [
                "Caminos y terrenos dentro de fincas privadas",
                "Garajes y cocheras de uso exclusivo privado",
                "Instalaciones análogas sustraídas al uso público"
            ],
            "action_predicate": "Exclusión de la aplicabilidad de la Ley de Tráfico y Seguridad Vial",
            "conditions_exceptions": "Requisitos cumulativos: estar dentro de finca privada, sustraídos al uso público Y de uso exclusivo de propietarios/dependientes",
            "legal_consequences": "Inaplicabilidad de sanciones de tráfico ordinarias en recintos estrictamente privados y cerrados al público"
        },
        "key_vocabulary": [
            {"term": "preceptos de la ley", "pos": "sustantivo + prep + sustantivo", "translation_ru": "предписания/нормы закона", "note": "Юридические статьи и правила"},
            {"term": "fincas privadas", "pos": "sustantivo + adjetivo", "translation_ru": "частные усадьбы / закрытые частные владения", "note": "Огороженные земельные владения"},
            {"term": "garajes y cocheras", "pos": "sustantivos coordinados", "translation_ru": "гаражи и навесы/боксы для авто", "note": "Места хранения ТС"},
            {"term": "sustraídos al uso público", "pos": "participio + prep + sustantivo", "translation_ru": "изъятые из публичного доступа", "note": "Ключевое условие исключения из-под ПДД"},
            {"term": "uso exclusivo", "pos": "sustantivo + adjetivo", "translation_ru": "исключительное пользование", "note": "Только хозяин и его доверенные лица"},
            {"term": "dependientes", "pos": "sustantivo plural", "translation_ru": "зависимые лица / работники / домочадцы", "note": "Персонал или семья владельца"}
        ]
    },
    {
        "id": "T01_S03",
        "section_num": 2,
        "section_title_es": "2. Usuarios",
        "section_title_ru": "2. Участники дорожного движения (пользователи)",
        "source_text_es": "El usuario de la vía está obligado a comportarse de forma que no entorpezca indebidamente la circulación, ni cause peligro, perjuicios o molestias innecesarias a las personas o daños a los bienes o al medioambiente.",
        "translation_ru": "Участники дорожного движения обязаны вести себя таким образом, чтобы не создавать необоснованных помех движению, не причинять опасности, вреда или излишних неудобств людям, а также ущерба имуществу или окружающей среде.",
        "linguistic_breakdown": {
            "syntax_pattern": "Perífrasis pasiva modal obligativa ('están obligados a + infinitivo: comportarse') con subordinada consecutiva negativa en subjuntivo ('de forma que no entorpezcan... ni causen...')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Están obligados a",
            "subject_target": "Los usuarios de la vía (conductores, peatones, pasajeros, jinetes)",
            "scope_categories": ["Conducta general en cualquier vía pública"],
            "action_predicate": "Comportarse con civismo preventivo sin generar riesgos ni molestias",
            "conditions_exceptions": "Sin excepciones: rige para todo usuario de la vía pública",
            "legal_consequences": "Responsabilidad administrativa por entorpecimiento, peligro o daño ecológico/material"
        },
        "key_vocabulary": [
            {"term": "usuarios de la vía", "pos": "sustantivo + locución", "translation_ru": "участники дорожного движения", "note": "Шире, чем conductores: включает пешеходов и пассажиров"},
            {"term": "estar obligado a", "pos": "perífrasis verbal", "translation_ru": "быть обязанным", "note": "Императивное требование закона"},
            {"term": "entorpecer indebidamente", "pos": "verbo + adverbio", "translation_ru": "неправомерно создавать помехи", "note": "Затруднять нормальный ток движения без нужды"},
            {"term": "perjuicios o molestias innecesarias", "pos": "sustantivos coordinados", "translation_ru": "вред или излишние неудобства", "note": "Шум, агрессивное поведение, загромождение"},
            {"term": "daños al medioambiente", "pos": "sustantivo + prep + sustantivo", "translation_ru": "ущерб окружающей среде", "note": "Загрязнение, мусор, слив жидкостей"}
        ]
    },
    {
        "id": "T01_S04",
        "section_num": 3,
        "section_title_es": "3. Conductores",
        "section_title_ru": "3. Водители",
        "source_text_es": "El conductor debe utilizar el vehículo con la diligencia, precaución y atención necesarias para evitar todo daño, propio o ajeno, cuidando de no poner en peligro, tanto a sí mismo como a los demás ocupantes del vehículo y al resto de usuarios de la vía, especialmente a aquellos cuyas características les hagan más vulnerables.",
        "translation_ru": "Водитель должен управлять транспортным средством с необходимой осмотрительностью, предосторожностью и вниманием во избежание любого ущерба (как себе, так и третьим лицам), заботясь о том, чтобы не подвергать опасности как самого себя, так и остальных пассажиров транспортного средства и других участников дорожного движения, особенно тех, чьи особенности делают их наиболее уязвимыми.",
        "linguistic_breakdown": {
            "syntax_pattern": "Verbo modal deóntico ('debe utilizar...') con complemento circunstancial modal trimembre ('con la diligencia, precaución y atención necesarias...') + proposición final ('para evitar...') y gerundio de concomitancia ('cuidando de no poner en peligro...')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Debe utilizar / Cuidando de no",
            "subject_target": "El conductor",
            "scope_categories": ["Conducción en cualquier circunstancia y vía"],
            "action_predicate": "Conducir con máxima diligencia y proteger activamente a los vulnerables",
            "conditions_exceptions": "Énfasis cualificado: 'especialmente a aquellos cuyas características les hagan más vulnerables'",
            "legal_consequences": "Infracción por conducción descuidada o falta de atención; responsabilidad civil y penal por daños"
        },
        "key_vocabulary": [
            {"term": "diligencia, precaución y atención", "pos": "tríada de sustantivos", "translation_ru": "осмотрительность, предосторожность и внимание", "note": "Три кита безопасного вождения по RGC"},
            {"term": "daño propio o ajeno", "pos": "adjetivos opuestos", "translation_ru": "собственный ущерб или ущерб другим", "note": "Охватывает вред имуществу и здоровью"},
            {"term": "ocupantes del vehículo", "pos": "sustantivo plural", "translation_ru": "пассажиры транспортного средства", "note": "Лица, находящиеся внутри ТС"},
            {"term": "usuarios vulnerables", "pos": "sustantivo + adjetivo", "translation_ru": "уязвимые участники движения", "note": "Пешеходы, дети, пожилые, велосипедисты, VMP, мотоциклисты"}
        ]
    },
    {
        "id": "T01_S05",
        "section_num": 3,
        "section_title_es": "3. Conductores",
        "section_title_ru": "3. Водители",
        "source_text_es": "El conductor debe verificar que las placas de matrícula del vehículo no presentan obstáculos que impidan o dificulten su lectura e identificación.",
        "translation_ru": "Водитель обязан проверять, чтобы номерные знаки транспортного средства не имели препятствий, которые мешают или затрудняют их считывание и идентификацию.",
        "linguistic_breakdown": {
            "syntax_pattern": "Verbo deóntico de mandato ('debe verificar') + subordinada sustantiva objetiva ('que las placas no presentan...') con oración de relativo en subjuntivo ('que impidan o dificulten...')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Debe verificar",
            "subject_target": "El conductor (responsable antes y durante el trayecto)",
            "scope_categories": ["Placas de matrícula delantera y trasera"],
            "action_predicate": "Comprobar la plena legibilidad de las matrículas (limpieza, iluminación, sin elementos que las oculten)",
            "conditions_exceptions": "Obligación permanente e incondicional",
            "legal_consequences": "Sanción económica (hasta 200€ por matrícula ilegible o sucia; hasta 6.000€ y 6 puntos si está manipulada intencionadamente)"
        },
        "key_vocabulary": [
            {"term": "placas de matrícula", "pos": "sustantivo compuesto", "translation_ru": "номерные знаки", "note": "Идентификационные таблички ТС"},
            {"term": "verificar", "pos": "verbo transitivo", "translation_ru": "проверять / контролировать", "note": "Обязанность лежит именно на водителе, а не владельце"},
            {"term": "obstáculos", "pos": "sustantivo masculino", "translation_ru": "препятствия / помехи", "note": "Грязь, снег, защитные пленки, изогнутости"},
            {"term": "lectura e identificación", "pos": "sustantivos coordinados", "translation_ru": "считывание и идентификация", "note": "Как визуально человеком, так и камерами контроля"}
        ]
    },
    {
        "id": "T01_S06",
        "section_num": 3,
        "section_title_es": "3. Conductores",
        "section_title_ru": "3. Водители",
        "source_text_es": "Queda terminantemente prohibido conducir de modo negligente o temerario.",
        "translation_ru": "Категорически запрещается управлять транспортным средством небрежно или безрассудно (опасно).",
        "linguistic_breakdown": {
            "syntax_pattern": "Perífrasis pasiva con adverbio enfático de exclusión ('Queda terminantemente prohibido + infinitivo')",
            "deontic_modality": "PROHIBITION",
            "modality_marker": "Queda terminantemente prohibido",
            "subject_target": "Todo conductor",
            "scope_categories": ["Todas las vías y situaciones"],
            "action_predicate": "Conducción negligente (falta de cuidado) o temeraria (desprecio por la seguridad)",
            "conditions_exceptions": "Prohibición absoluta, sin ningún tipo de excepción",
            "legal_consequences": "Infracción grave o muy grave; la temeridad manifiesta puede constituir delito contra la seguridad vial (Código Penal)"
        },
        "key_vocabulary": [
            {"term": "terminantemente prohibido", "pos": "adverbio + participio", "translation_ru": "категорически запрещено", "note": "Высшая степень строгости запрета"},
            {"term": "conducción negligente", "pos": "sustantivo + adjetivo", "translation_ru": "небрежное вождение", "note": "Без должного внимания и аккуратности"},
            {"term": "conducción temeraria", "pos": "sustantivo + adjetivo", "translation_ru": "безрассудное / дерзкое / опасное вождение", "note": "Осознанное создание прямой опасности для жизни"}
        ]
    },
    {
        "id": "T01_S07",
        "section_num": 3,
        "section_title_es": "3. Conductores",
        "section_title_ru": "3. Водители",
        "source_text_es": "Las conductas referidas a la conducción negligente tendrán la consideración de infracciones graves y las referidas a la conducción temeraria tendrán la consideración de infracciones muy graves.",
        "translation_ru": "Небрежное или безрассудное вождение признается грубым правонарушением.",
        "linguistic_breakdown": {
            "syntax_pattern": "Pasiva refleja en futuro simple de indicativo con predicativo legal ('se considerará infracción grave')",
            "deontic_modality": "LEGAL_STATUS / SANCTION",
            "modality_marker": "Se considerará infracción grave",
            "subject_target": "La conducta del infractor",
            "scope_categories": ["Régimen disciplinario y sancionador"],
            "action_predicate": "Tipificación jurídica como infracción grave (y muy grave con pérdida de puntos en casos cualificados)",
            "conditions_exceptions": "Aplica de pleno derecho según la Ley de Tráfico",
            "legal_consequences": "Multa de 200€ a 500€ y detrimento de puntos (hasta 6 puntos)"
        },
        "key_vocabulary": [
            {"term": "infracción grave", "pos": "sustantivo + adjetivo", "translation_ru": "грубое правонарушение", "note": "Категория нарушений с штрафом от 200€ и снятием баллов"},
            {"term": "considerarse", "pos": "verbo pronominal", "translation_ru": "квалифицироваться / считаться", "note": "Юридическая презумпция и квалификация"}
        ]
    },
    {
        "id": "T01_S08",
        "section_num": 3,
        "section_title_es": "3. Conductores",
        "section_title_ru": "3. Водители",
        "source_text_es": "Se prohíbe arrojar, depositar o abandonar sobre la vía objetos o materias que puedan entorpecer la libre circulación, parada o estacionamiento, hacerlos peligrosos o deteriorar aquélla o sus instalaciones, o producir en ella o en sus inmediaciones efectos que modifiquen las condiciones apropiadas para circular, parar o estacionar.",
        "translation_ru": "Запрещается выбрасывать, складировать или оставлять на дороге предметы или материалы, которые могут затруднять свободное движение, остановку или стоянку, либо вызывать на ней или в ее окрестностях последствия, изменяющие надлежащие условия для движения, остановки или стоянки.",
        "linguistic_breakdown": {
            "syntax_pattern": "Pasiva refleja de prohibición ('Se prohíbe') con serie verbal infinitiva disyuntiva ('arrojar, depositar o abandonar') y proposición adjetiva restrictiva con potencial de peligro ('que puedan entorpecer... o producir...')",
            "deontic_modality": "PROHIBITION",
            "modality_marker": "Se prohíbe",
            "subject_target": "Cualquier persona o conductor",
            "scope_categories": ["Vía pública y sus inmediaciones"],
            "action_predicate": "Verter, depositar o abandonar objetos o materiales lesivos",
            "conditions_exceptions": "Aplica tanto si entorpece el movimiento como si afecta a la parada o estacionamiento",
            "legal_consequences": "Sanción económica y obligación de retirada a costa del infractor"
        },
        "key_vocabulary": [
            {"term": "arrojar, depositar o abandonar", "pos": "tríada verbal", "translation_ru": "выбрасывать, складировать или бросать", "note": "Охватывает умышленные и неосторожные действия"},
            {"term": "libre circulación", "pos": "adjetivo + sustantivo", "translation_ru": "беспрепятственное движение", "note": "Свободный проезд ТС"},
            {"term": "parar o estacionar", "pos": "verbos de inmovilización", "translation_ru": "останавливаться или парковаться", "note": "Режимы прекращения движения"},
            {"term": "inmediaciones", "pos": "sustantivo femenino plural", "translation_ru": "окрестности / прилегающая зона", "note": "Обочины, откосы, придорожные полосы"}
        ]
    },
    {
        "id": "T01_S09",
        "section_num": 3,
        "section_title_es": "3. Conductores",
        "section_title_ru": "3. Водители",
        "source_text_es": "No se instalará en vías o terrenos objeto del ámbito de aplicación de la legislación sobre tráfico, circulación de vehículos a motor y seguridad vial ningún aparato, instalación o construcción, ni se realizarán actuaciones como rodajes, encuestas o ensayos, aunque sea con carácter provisional o temporal, que pueda entorpecer la circulación.",
        "translation_ru": "На дорогах или территориях, подпадающих под действие законодательства о дорожном движении, движении моторных транспортных средств и безопасности дорожного движения, не допускается установка каких-либо аппаратов, сооружений или конструкций, а также проведение таких мероприятий, как съемки, опросы или испытания, даже если они носят предварительный или временный характер, способных затруднить движение.",
        "linguistic_breakdown": {
            "syntax_pattern": "Oración negativa pasiva refleja en futuro de mandato ('No se instalará... ni se realizarán...') con cláusula concesiva restrictiva ('aunque sea con carácter provisional o temporal')",
            "deontic_modality": "PROHIBITION",
            "modality_marker": "No se instalará / Ni se realizarán",
            "subject_target": "Entidades, empresas, particulares y organizadores",
            "scope_categories": ["Dominio público viario y zonas de servidumbre"],
            "action_predicate": "Instalación de elementos fijos/móviles o realización de eventos sin autorización que entorpezcan el tráfico",
            "conditions_exceptions": "Requiere autorización administrativa previa expresa; de lo contrario está prohibido incluso si es temporal",
            "legal_consequences": "Retirada inmediata por la autoridad, paralización de actividades y sanción administrativa"
        },
        "key_vocabulary": [
            {"term": "rodajes", "pos": "sustantivo masculino plural", "translation_ru": "кино- или видеосъемки", "note": "Съемки фильмов, рекламы и передач"},
            {"term": "encuestas", "pos": "sustantivo femenino plural", "translation_ru": "опросы", "note": "Опросы водителей на проезжей части"},
            {"term": "ensayos", "pos": "sustantivo masculino plural", "translation_ru": "испытания / тесты", "note": "Технические испытания или заезды"},
            {"term": "carácter provisional o temporal", "pos": "locución adjetival", "translation_ru": "временный характер", "note": "Кратковременность не освобождает от запрета"}
        ]
    },
    {
        "id": "T01_S10",
        "section_num": 4,
        "section_title_es": "4. Señalización de los obstáculos o peligros",
        "section_title_ru": "4. Обозначение препятствий или опасностей",
        "source_text_es": "Quienes hubieran creado sobre la vía algún obstáculo o peligro deberán hacerlo desaparecer lo antes posible, y adoptarán entre tanto las medidas necesarias para que pueda ser advertido por los demás usuarios y para que no se dificulte la circulación.",
        "translation_ru": "Те, кто создал на дороге какое-либо препятствие или опасность, обязаны устранить его как можно скорее, принимая тем временем необходимые меры для того, чтобы оно могло быть замечено другими участниками движения и чтобы не затруднялось движение.",
        "linguistic_breakdown": {
            "syntax_pattern": "Oración de relativo de sujeto indeterminado ('Quienes hubieran creado...') + perífrasis modal obligativa causal ('deberán hacerlo desaparecer...') + gerundio circunstancial temporal ('adoptando entre tanto...') con doble proposición final en subjuntivo ('para que pueda ser advertido... y para que no se dificulte...')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Deberán hacerlo desaparecer / Adoptando",
            "subject_target": "El causante del obstáculo o peligro",
            "scope_categories": ["Cualquier obstáculo sobre la plataforma o calzada"],
            "action_predicate": "Retirada urgente y señalización preventiva inmediata",
            "conditions_exceptions": "Temporalidad estricta: 'lo antes posible' y 'entre tanto'",
            "legal_consequences": "Responsabilidad solidaria por accidentes sobrevenidos por falta de retirada o señalización"
        },
        "key_vocabulary": [
            {"term": "causante", "pos": "sustantivo común", "translation_ru": "виновник / лицо, создавшее препятствие", "note": "Кто уронил груз, сломался или создал помеху"},
            {"term": "hacerlo desaparecer lo antes posible", "pos": "locución verbal", "translation_ru": "устранить его как можно скорее", "note": "Первоочередная обязанность"},
            {"term": "entre tanto", "pos": "locución adverbial temporal", "translation_ru": "тем временем / пока не устранено", "note": "Период до полной ликвидации помехи"},
            {"term": "advertido por los demás usuarios", "pos": "pasiva de percepción", "translation_ru": "замечено другими участниками", "note": "Своевременное оптическое предупреждение"}
        ]
    },
    {
        "id": "T01_S11",
        "section_num": 4,
        "section_title_es": "4. Señalización de los obstáculos o peligros",
        "section_title_ru": "4. Обозначение препятствий или опасностей",
        "source_text_es": "No se considerarán obstáculos en la calzada los resaltos en los pasos para peatones y bandas transversales, siempre que cumplan la regulación básica establecida al efecto por el Ministerio de Fomento y se garantice la seguridad vial de los usuarios y, en particular, de los ciclistas.",
        "translation_ru": "Не считаются препятствиями на проезжей части искусственные неровности на пешеходных переходах и поперечные шумовые полосы при условии, что они соответствуют базовым нормативам, установленным Министерством развития (MITMA), и гарантируют безопасность участников движения, в частности велосипедистов.",
        "linguistic_breakdown": {
            "syntax_pattern": "Negación pasiva refleja ('No se considerarán obstáculos...') con sujeto paciente plural ('los resaltos... y bandas transversales') subordinada a cláusula condicional estricta ('siempre que + subjuntivo: cumplan... y se garantice...')",
            "deontic_modality": "PERMISSION_EXCEPTION / REGULATORY_STANDARD",
            "modality_marker": "No se considerarán obstáculos ... siempre que",
            "subject_target": "Elementos reductores de velocidad en la calzada",
            "scope_categories": ["Pasos de peatones elevados y bandas reductoras de velocidad"],
            "action_predicate": "Exclusión legal de la calificación de obstáculo punible",
            "conditions_exceptions": "Condición indispensable: cumplimiento de la normativa técnica de Fomento/MITMA y seguridad para ciclistas",
            "legal_consequences": "Si no cumplen las normas técnicas (ej. bordes afilados o altura excesiva), son ilegales y la administración titular es responsable"
        },
        "key_vocabulary": [
            {"term": "resaltos en los pasos para peatones", "pos": "locución sustantiva", "translation_ru": "искусственные неровности / возвышенные пешеходные переходы", "note": "'Лежачие полицейские' на переходах"},
            {"term": "bandas transversales", "pos": "sustantivo + adjetivo", "translation_ru": "поперечные шумовые/замедляющие полосы", "note": "Шумовые полосы перед опасными участками"},
            {"term": "Ministerio de Fomento", "pos": "entidad pública", "translation_ru": "Министерство развития (ныне MITMA)", "note": "Орган, устанавливающий технические стандарты дорог"},
            {"term": "siempre que cumplan", "pos": "conjunción condicional + subjuntivo", "translation_ru": "при условии, что соответствуют", "note": "Строгое юридическое условие допустимости"}
        ]
    },
    {
        "id": "T01_S12",
        "section_num": 4,
        "section_title_es": "4. Señalización de los obstáculos o peligros",
        "section_title_ru": "4. Обозначение препятствий или опасностей",
        "source_text_es": "Para advertir la presencia en la vía de cualquier obstáculo o peligro creado, el causante de este deberá señalizarlo de forma eficaz, tanto de día como de noche.",
        "translation_ru": "Для предупреждения о присутствии на дороге любого созданного препятствия или опасности лицо, создавшее его, обязано эффективно обозначить его как днем, так и ночью.",
        "linguistic_breakdown": {
            "syntax_pattern": "Oración final antepuesta ('Para advertir la presencia...') + sujeto explícito ('el causante del mismo') + perífrasis modal obligativa ('deberá señalizarlo...') con complemento circunstancial modal y temporal distributivo ('de forma eficaz tanto de día como de noche')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Deberá señalizarlo",
            "subject_target": "El causante del peligro u obstáculo",
            "scope_categories": ["Señalización 24/7 en cualquier vía"],
            "action_predicate": "Señalizar eficazmente la incidencia",
            "conditions_exceptions": "Aplica con luz solar diurna y en oscuridad nocturna sin distinciones",
            "legal_consequences": "Infracción por omisión de señalización de peligro; agravante en caso de colisión"
        },
        "key_vocabulary": [
            {"term": "de forma eficaz", "pos": "locución adverbial modal", "translation_ru": "эффективным способом", "note": "Так, чтобы приближающиеся водители успели затормозить"},
            {"term": "tanto de día como de noche", "pos": "correlación copulativa temporal", "translation_ru": "как днем, так и ночью", "note": "Ловушка DGT: днем сигнализировать тоже обязательно!"}
        ]
    },
    {
        "id": "T01_S13",
        "section_num": 4,
        "section_title_es": "4. Señalización de los obstáculos o peligros",
        "section_title_ru": "4. Обозначение препятствий или опасностей",
        "source_text_es": "Si por causa de accidente o avería el vehículo o su carga obstaculizasen la calzada, sin perjuicio de encender la luz de emergencia si el vehículo la lleva y, cuando proceda, las luces de posición y de gálibo, en tanto se deja expedita la vía, todo conductor deberá emplear el dispositivo de preseñalización de peligro reglamentario para advertir dicha circunstancia.",
        "translation_ru": "Если препятствие вызвано обездвиживанием (вынужденной остановкой) транспортного средства или падением груза, то при необходимости лицо, создавшее его, обозначает его габаритными огнями и аварийной световой сигнализацией (в случае ее наличия).",
        "linguistic_breakdown": {
            "syntax_pattern": "Prótasis condicional ('Si el obstáculo lo motiva...') + apódosis con futuro directivo ('el causante lo señalizará...') con complementos instrumentales coordinados y adjunto condicional ('en caso de poseerse')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Lo señalizará",
            "subject_target": "El conductor del vehículo inmovilizado o del que cayó la carga",
            "scope_categories": ["Averías, accidentes, caídas de bultos"],
            "action_predicate": "Conectar inmediatamente luces de posición y luz de emergencia",
            "conditions_exceptions": "En caso de poseerse (motos antiguas pueden carecer de luz de emergencia)",
            "legal_consequences": "Infracción por no activar el alumbrado de emergencia en inmovilización de riesgo"
        },
        "key_vocabulary": [
            {"term": "inmovilización del vehículo", "pos": "sustantivo + genitivo", "translation_ru": "обездвиживание / вынужденная остановка ТС", "note": "Остановка из-за поломки, аварии или недомогания"},
            {"term": "caída de la carga", "pos": "sustantivo + genitivo", "translation_ru": "падение груза на проезжую часть", "note": "Потеря перевозимого груза"},
            {"term": "luces de posición", "pos": "sustantivo plural", "translation_ru": "габаритные огни", "note": "Белые спереди, красные сзади"},
            {"term": "luz de emergencia", "pos": "sustantivo compuesto", "translation_ru": "аварийная световая сигнализация", "note": "Одновременная работа всех поворотников"}
        ]
    },
    {
        "id": "T01_S14",
        "section_num": 4,
        "section_title_es": "4. Señalización de los obstáculos o peligros",
        "section_title_ru": "4. Обозначение препятствий или опасностей",
        "source_text_es": "El dispositivo de preseñalización de peligro indica que el vehículo ha quedado inmovilizado en la calzada o que su carga se encuentra caída sobre la misma. Este dispositivo de color amarillo auto se colocará en la parte más alta posible del vehículo inmovilizado garantizado su máxima visibilidad. La alimentación del dispositivo será autónoma a través de una pila o batería que deberá garantizar su uso al cabo de 18 meses. Este dispositivo comunicará, en todo caso, su activación, desactivación y geoposicionamiento, al punto de acceso nacional en materia de tráfico y movilidad.",
        "translation_ru": "Пока проезжая часть освобождается, каждый водитель обязан установить устройство предварительного предупреждения об опасности (V-16). Оно должно быть автомобильного желтого цвета, оснащено функцией геолокации и автономным питанием (батарейка или аккумулятор) и устанавливаться на максимально высокой части обездвиженного транспортного средства, обеспечивая его максимальную видимость.",
        "linguistic_breakdown": {
            "syntax_pattern": "Subordinada temporal ('Mientras se despeja la vía...') + mandato perifrástico ('todo conductor deberá colocar...') seguida de especificación técnica modalizada ('Este deberá ser..., contar con... y colocarse...') con gerundio modal ('garantizando su máxima visibilidad')",
            "deontic_modality": "OBLIGATION & TECHNICAL_SPEC",
            "modality_marker": "Deberá colocar / Deberá ser / Deberá colocarse",
            "subject_target": "Todo conductor inmovilizado en la vía",
            "scope_categories": ["Dispositivo V-16 conectado (DGT 3.0)"],
            "action_predicate": "Colocar baliza luminosa homologada en el techo sin bajar a la calzada",
            "conditions_exceptions": "Requisitos técnicos obligatorios: color amarillo auto, conectividad/geolocalización autónoma, batería independiente, punto más alto",
            "legal_consequences": "Infracción por no llevar o no colocar el dispositivo homologado; riesgo vital de atropello"
        },
        "key_vocabulary": [
            {"term": "dispositivo de preseñalización de peligro", "pos": "locución sustantiva", "translation_ru": "устройство предварительного оповещения об опасности (V-16)", "note": "Заменяет аварийные треугольники"},
            {"term": "amarillo auto", "pos": "locución adjetival de color", "translation_ru": "автомобильный желтый (янтарно-оранжевый)", "note": "Специфический спектр оптического сигнала DGT"},
            {"term": "geolocalización", "pos": "sustantivo femenino", "translation_ru": "геолокация (передача координат в DGT 3.0)", "note": "Автоматическая передача данных в дорожную сеть"},
            {"term": "alimentación autónoma", "pos": "sustantivo + adjetivo", "translation_ru": "автономное питание (батарейка/аккумулятор)", "note": "Не зависит от аккумулятора автомобиля"},
            {"term": "parte más alta posible", "pos": "superlativo relativo", "translation_ru": "наивысшая возможная часть", "note": "Обычно крыша автомобиля, ставится через окно"}
        ]
    },
    {
        "id": "T01_S15",
        "section_num": 4,
        "section_title_es": "4. Señalización de los obstáculos o peligros",
        "section_title_ru": "4. Обозначение препятствий или опасностей",
        "source_text_es": "La actuación de los equipos de los servicios de urgencia, así como la de los de asistencia mecánica y de conservación de carreteras, deberá procurar en todo momento la menor afectación posible sobre el resto de la circulación, ocupando el mínimo posible de la calzada y siguiendo en todo momento las instrucciones que imparta el organismo autónomo Jefatura Central de Tráfico o, en su caso, la autoridad autonómica o local responsable de la regulación del tráfico, o sus agentes.",
        "translation_ru": "Действия бригад экстренных служб, а также служб технической помощи и дорожно-эксплуатационных служб должны в любой момент обеспечивать минимально возможное воздействие на остальное движение, занимая минимально возможную часть проезжей части и строго следуя указаниям автономного органа — Главного управления дорожного движения (DGT) или, в соответствующих случаях, региональных или местных органов власти, ответственных за регулирование движения, либо их агентов.",
        "linguistic_breakdown": {
            "syntax_pattern": "Sujeto compuesto aditivo ('La actuación de los equipos... así como la de...') + perífrasis modal ('deberá procurar...') con subordinadas de gerundio instrumental coordinadas ('ocupando el mínimo... y siguiendo en todo momento las instrucciones...')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Deberá procurar / Siguiendo en todo momento",
            "subject_target": "Equipos de urgencias, grúas de auxilio y conservación viaria",
            "scope_categories": ["Intervenciones en accidentes y averías en vía pública"],
            "action_predicate": "Minimizar la ocupación de calzada y obedecer a la autoridad de tráfico",
            "conditions_exceptions": "En todo momento y bajo subordinación funcional a los agentes de tráfico",
            "legal_consequences": "Infracción disciplinaria y administrativa por perturbación desproporcionada del flujo circulatorio"
        },
        "key_vocabulary": [
            {"term": "servicios de urgencia", "pos": "sustantivo plural", "translation_ru": "экстренные службы (скорая, пожарные, полиция)", "note": "Службы реагирования на ЧС"},
            {"term": "asistencia mecánica", "pos": "sustantivo + adjetivo", "translation_ru": "техпомощь на дорогах / эвакуаторы", "note": "Службы эвакуации и ремонта (V-24)"},
            {"term": "conservación de carreteras", "pos": "sustantivo + genitivo", "translation_ru": "эксплуатация и содержание дорог", "note": "Дорожные ремонтные бригады"},
            {"term": "menor afectación posible", "pos": "superlativo relativo", "translation_ru": "минимально возможное негативное влияние на поток", "note": "Не создавать пробок без абсолютной необходимости"},
            {"term": "Jefatura Central de Tráfico", "pos": "nombre propio institucional", "translation_ru": "Главное управление дорожного движения (DGT)", "note": "Высший орган регулирования движения в Испании"}
        ]
    },
    {
        "id": "T01_S16",
        "section_num": 4,
        "section_title_es": "4. Señalización de los obstáculos o peligros",
        "section_title_ru": "4. Обозначение препятствий или опасностей",
        "source_text_es": "La detención, parada o estacionamiento de los vehículos destinados a los servicios citados deberá efectuarse de forma que no cree un nuevo peligro y donde cause menor obstáculo a la circulación.",
        "translation_ru": "Остановка, служебная остановка или стоянка транспортных средств указанных служб должна осуществляться таким образом, чтобы не создавать новой опасности и в месте, где причиняется наименьшее препятствие для движения.",
        "linguistic_breakdown": {
            "syntax_pattern": "Sujeto trimembre disyuntivo ('La detención, parada o estacionamiento...') + perífrasis modal obligativa pasiva ('deberá efectuarse...') con proposición modal negativa en subjuntivo ('de forma que no cree...') y locativa comparativa ('donde cause menor obstáculo...')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Deberá efectuarse de forma que",
            "subject_target": "Conductores de vehículos de auxilio y urgencias",
            "scope_categories": ["Posicionamiento en el lugar de la intervención"],
            "action_predicate": "Inmovilizar el vehículo de auxilio con seguridad pasiva y fluidez",
            "conditions_exceptions": "No generar nuevos peligros ni bloquear carriles innecesariamente",
            "legal_consequences": "Responsabilidad por accidentes secundarios por mala colocación del vehículo de auxilio"
        },
        "key_vocabulary": [
            {"term": "detención, parada o estacionamiento", "pos": "tipologías de inmovilización", "translation_ru": "остановка по движению, служебная остановка или стоянка", "note": "Три юридических вида прекращения движения"},
            {"term": "no cree un nuevo peligro", "pos": "subordinada modal", "translation_ru": "не создавало новой опасности", "note": "Принцип недопущения цепных ДТП"},
            {"term": "donde cause menor obstáculo", "pos": "subordinada locativa", "translation_ru": "где создается наименьшее препятствие", "note": "Приоритет обочинам и карманам безопасности"}
        ]
    },
    {
        "id": "T01_S17",
        "section_num": 5,
        "section_title_es": "5. Prevención de incendios",
        "section_title_ru": "5. Предотвращение пожаров",
        "source_text_es": "Se prohíbe arrojar a la vía o en sus inmediaciones cualquier objeto que pueda dar lugar a la producción de incendios o, en general, poner en peligro la seguridad vial.",
        "translation_ru": "Запрещается выбрасывать на дорогу или в прилегающую к ней зону любые предметы, которые могут привести к возникновению пожаров или в целом поставить под угрозу безопасность дорожного движения.",
        "linguistic_breakdown": {
            "syntax_pattern": "Pasiva refleja de prohibición ('Se prohíbe + infinitivo: arrojar...') con complemento circunstancial locativo distributivo ('a la vía o en sus inmediaciones') y complemento directo indeterminado con relativa en subjuntivo ('cualquier objeto que pueda dar lugar... o poner en peligro...')",
            "deontic_modality": "PROHIBITION",
            "modality_marker": "Se prohíbe arrojar",
            "subject_target": "Cualquier ocupante o usuario del vehículo",
            "scope_categories": ["Calzada, arcén, cunetas y terrenos colindantes"],
            "action_predicate": "Tirar colillas, botellas de vidrio, colillas encendidas o residuos inflamables",
            "conditions_exceptions": "Prohibición tajante y agravada",
            "legal_consequences": "Infracción muy grave / grave: retirada de 6 puntos del permiso de conducir y multa de hasta 500€; penas de prisión en caso de incendio forestal"
        },
        "key_vocabulary": [
            {"term": "arrojar objetos", "pos": "verbo transitivo + sustantivo", "translation_ru": "выбрасывать предметы (окурки, банки)", "note": "Классический вопрос экзамена DGT"},
            {"term": "dar lugar a la producción de incendios", "pos": "locución verbal causativa", "translation_ru": "привести к возникновению пожаров", "note": "Особый акцент на окурках (colillas)"},
            {"term": "inmediaciones", "pos": "sustantivo plural", "translation_ru": "прилегающая территория / обочины", "note": "Запрещено бросать не только на асфальт, но и в кювет"},
            {"term": "pérdida de 6 puntos", "pos": "sanción DGT", "translation_ru": "лишение 6 баллов", "note": "Ключевая мера наказания по обновленной Ley de Tráfico"}
        ]
    },
    {
        "id": "T01_S18",
        "section_num": 6,
        "section_title_es": "6. Emisión de perturbaciones y contaminantes",
        "section_title_ru": "6. Выбросы, помехи и загрязняющие вещества",
        "source_text_es": "Los vehículos no podrán circular por las vías o terrenos objeto de la legislación sobre tráfico, circulación de vehículos a motor y seguridad vial si emiten perturbaciones electromagnéticas, con niveles de emisión de ruido superiores a los límites establecidos por las normas específicamente reguladoras de la materia, así como tampoco podrán emitir gases o humos en valores superiores a los límites establecidos ni en los supuestos de haber sido objeto de una reforma de importancia no autorizada, todo ello de acuerdo con lo dispuesto en el anexo I del Reglamento General de Vehículos.",
        "translation_ru": "Транспортным средствам запрещается двигаться с излучением электромагнитных помех, шума, газов или других загрязняющих веществ сверх ограничений, предусмотренных специальными нормативными актами в данной области.",
        "linguistic_breakdown": {
            "syntax_pattern": "Modalización negativa de capacidad/permisión ('no podrán circular...') con gerundio de modo ('emitiendo...') y complemento preposicional de límite cuantitativo ('por encima de las limitaciones previstas...')",
            "deontic_modality": "PROHIBITION",
            "modality_marker": "No podrán circular emitiendo",
            "subject_target": "Los vehículos",
            "scope_categories": ["Emisiones acústicas, gaseosas y electromagnéticas"],
            "action_predicate": "Circular superando los umbrales legales de homologación e ITV",
            "conditions_exceptions": "Regulado por las normas técnicas específicas (directivas europeas e ITV)",
            "legal_consequences": "Sanción económica y obligación de someter el vehículo a inspección técnica extraordinaria"
        },
        "key_vocabulary": [
            {"term": "perturbaciones electromagnéticas", "pos": "sustantivo + adjetivo", "translation_ru": "электромагнитные помехи", "note": "Помехи радио- и телекоммуникациям"},
            {"term": "ruidos, gases y contaminantes", "pos": "sustantivos coordinados", "translation_ru": "шум, газы и загрязняющие вещества", "note": "Акустическое и экологическое загрязнение"},
            {"term": "por encima de las limitaciones", "pos": "locución preposicional", "translation_ru": "сверх установленных лимитов", "note": "Превышение предельных децибелов или выбросов CO2/NOx"}
        ]
    },
    {
        "id": "T01_S19",
        "section_num": 6,
        "section_title_es": "6. Emisión de perturbaciones y contaminantes",
        "section_title_ru": "6. Выбросы, помехи и загрязняющие вещества",
        "source_text_es": "Los agentes de la autoridad podrán inmovilizar el vehículo en el caso de que supere los niveles de gases, humos y ruidos permitidos reglamentariamente, según el tipo de vehículo, conforme al artículo 70.2 del texto articulado de la Ley sobre tráfico, circulación de vehículos a motor y seguridad vial.",
        "translation_ru": "Как правило, если они производят шум, дым или газы со значениями, превышающими установленные пределы, агенты дорожной полиции, помимо наложения соответствующего штрафа, вправе задержать (обездвижить) транспортное средство.",
        "linguistic_breakdown": {
            "syntax_pattern": "Prótasis condicional real ('si emiten ruidos...') + apódosis con concesión potestativa ('los agentes... podrán inmovilizar el vehículo') y adición sancionadora ('además de aplicar la sanción que corresponda')",
            "deontic_modality": "POWER / SANCTION",
            "modality_marker": "Podrán inmovilizar el vehículo",
            "subject_target": "Los agentes de la autoridad encargados de la vigilancia del tráfico",
            "scope_categories": ["Control en carretera mediante sonómetros y opacímetros"],
            "action_predicate": "Imposición de multa y medida cautelar de inmovilización",
            "conditions_exceptions": "Condicionado a la superación efectiva de los límites reglamentarios",
            "legal_consequences": "Inmovilización cautelar del vehículo hasta la subsanación de la anomalía"
        },
        "key_vocabulary": [
            {"term": "inmovilizar el vehículo", "pos": "verbo transitivo + sustantivo", "translation_ru": "задержать / обездвижить автомобиль", "note": "Установка блокиратора или эвакуация на штрафстоянку"},
            {"term": "valores superiores a los límites", "pos": "locución cuantitativa", "translation_ru": "значения выше лимитов", "note": "Зафиксированные измерительными приборами"},
            {"term": "además de aplicar la sanción", "pos": "conector aditivo", "translation_ru": "помимо наложения штрафа", "note": "Штраф и задержание применяются одновременно"}
        ]
    },
    {
        "id": "T01_S20",
        "section_num": 6,
        "section_title_es": "6. Emisión de perturbaciones y contaminantes",
        "section_title_ru": "6. Выбросы, помехи и загрязняющие вещества",
        "source_text_es": "Tanto en las vías públicas urbanas como en las interurbanas se prohíbe la circulación de vehículos a motor y ciclomotores con el llamado escape libre, sin el preceptivo dispositivo silenciador de las explosiones.",
        "translation_ru": "Как на городских, так и на междугородных дорогах общего пользования запрещается движение моторных транспортных средств и мопедов с так называемым прямоточным выхлопом, то есть без обязательного глушителя взрывов рабочей смеси.",
        "linguistic_breakdown": {
            "syntax_pattern": "Correlación copulativa de ámbito espacial ('Tanto en vías urbanas como interurbanas...') + pasiva refleja de prohibición ('se prohíbe la circulación...') con aposición explicativa aclaratoria ('es decir, sin el preceptivo dispositivo silenciador...')",
            "deontic_modality": "PROHIBITION",
            "modality_marker": "Se prohíbe la circulación",
            "subject_target": "Vehículos a motor y ciclomotores",
            "scope_categories": ["Todas las vías públicas sin excepción"],
            "action_predicate": "Circular con escape libre o escape modificado sin homologación",
            "conditions_exceptions": "Prohibido para coches, motos Y ciclomotores en cualquier vía",
            "legal_consequences": "Sanción económica e inmovilización inmediata por ruido ensordecedor"
        },
        "key_vocabulary": [
            {"term": "escape libre", "pos": "sustantivo + adjetivo", "translation_ru": "прямоточный выхлоп / прямоток", "note": "Выхлопная труба без глушителя"},
            {"term": "preceptivo", "pos": "adjetivo formal", "translation_ru": "обязательный / предписанный законом", "note": "Юридический синоним 'obligatorio'"},
            {"term": "dispositivo silenciador de las explosiones", "pos": "locución sustantiva técnica", "translation_ru": "глушитель", "note": "Гасит звук расширения газов в цилиндрах"},
            {"term": "ciclomotores", "pos": "sustantivo masculino plural", "translation_ru": "мопеды", "note": "Подпадают под запрет наравне с автомобилями"}
        ]
    },
    {
        "id": "T01_S21",
        "section_num": 6,
        "section_title_es": "6. Emisión de perturbaciones y contaminantes",
        "section_title_ru": "6. Выбросы, помехи и загрязняющие вещества",
        "source_text_es": "Todo conductor que se vea obligado a permanecer con su vehículo detenido en el interior de un túnel u otro lugar cerrado, por un período de tiempo superior a dos minutos, deberá interrumpir el funcionamiento del motor hasta que pueda proseguir la marcha, conservando encendido el alumbrado de posición.",
        "translation_ru": "Каждый водитель, вынужденный оставаться со своим транспортным средством в неподвижном состоянии внутри тоннеля или иного закрытого помещения в течение времени более двух минут, обязан заглушить двигатель до момента, когда сможет продолжить движение, сохранив включенным габаритное освещение.",
        "linguistic_breakdown": {
            "syntax_pattern": "Sujeto con subordinada adjetiva modal de necesidad ('Todo conductor que se vea obligado a permanecer...') + circunstancial de lugar ('en el interior de un túnel...') y de tiempo con umbral ('por un período superior a dos minutos') + mandato ('deberá interrumpir el funcionamiento del motor...') con límite temporal ('hasta que pueda...') y gerundio simultáneo de obligación accesoria ('conservando encendido el alumbrado de posición')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Deberá interrumpir el motor ... conservando encendido",
            "subject_target": "El conductor detenido en túnel o paso inferior",
            "scope_categories": ["Atascos o retenciones en túneles y recintos cerrados"],
            "action_predicate": "Apagar motor para evitar asfixia por CO2/humos, dejando las luces de posición puestas",
            "conditions_exceptions": "Detención superior a dos minutos (> 2 min)",
            "legal_consequences": "Infracción grave por riesgo de intoxicación masiva en recintos confinados"
        },
        "key_vocabulary": [
            {"term": "interior de un túnel", "pos": "sustantivo + genitivo", "translation_ru": "внутри тоннеля", "note": "Закрытое подземное пространство с ограниченной вентиляцией"},
            {"term": "superior a dos minutos", "pos": "comparativo cuantitativo", "translation_ru": "более двух минут", "note": "Критический порог времени по правилам DGT"},
            {"term": "interrumpir el funcionamiento del motor", "pos": "perífrasis verbal", "translation_ru": "заглушить двигатель", "note": "Повернуть ключ/нажать Stop"},
            {"term": "conservando encendido el alumbrado de posición", "pos": "gerundio + participio + sustantivo", "translation_ru": "сохраняя включенными габариты", "note": "Чтобы ТС оставалось видимым в темноте тоннеля"}
        ]
    },
    {
        "id": "T01_S22",
        "section_num": 6,
        "section_title_es": "6. Emisión de perturbaciones y contaminantes",
        "section_title_ru": "6. Выбросы, помехи и загрязняющие вещества",
        "source_text_es": "Para cargar combustible en el depósito de un vehículo, éste debe hallarse con el motor parado.",
        "translation_ru": "Во время заправки топливом двигатель транспортного средства должен быть заглушен.",
        "linguistic_breakdown": {
            "syntax_pattern": "Circunstancial temporal antepuesto ('Durante la carga de combustible') + sujeto paciente ('el motor del vehículo') + perífrasis modal obligativa de estado ('deberá estar parado')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Deberá estar parado",
            "subject_target": "El conductor o usuario al repostar",
            "scope_categories": ["Estaciones de servicio y surtidores"],
            "action_predicate": "Parar el motor obligatoriamente antes de iniciar el suministro",
            "conditions_exceptions": "Obligación absoluta durante todo el proceso de repostaje",
            "legal_consequences": "Sanción económica grave por peligro de deflagración de vapores inflamables"
        },
        "key_vocabulary": [
            {"term": "carga de combustible", "pos": "sustantivo + genitivo", "translation_ru": "заправка топливом (repostaje)", "note": "Наполнение бака бензином/дизелем/газом"},
            {"term": "motor parado", "pos": "sustantivo + participio", "translation_ru": "заглушенный двигатель", "note": "Полное прекращение работы ДВС"}
        ]
    },
    {
        "id": "T01_S23",
        "section_num": 6,
        "section_title_es": "6. Emisión de perturbaciones y contaminantes",
        "section_title_ru": "6. Выбросы, помехи и загрязняющие вещества",
        "source_text_es": "Los propietarios de aparatos distribuidores de combustibles o empleados de estos últimos no podrán facilitar los combustibles para su carga si no está parado el motor y apagadas las luces de los vehículos, los sistemas eléctricos como la radio y los dispositivos emisores de radiación electromagnética como los teléfonos móviles.",
        "translation_ru": "Владельцы топливораздаточных колонок или их работники не вправе отпускать топливо для заправки, если не заглушен двигатель и не выключены фары автомобилей, электрические системы (такие как радио) и устройства, излучающие электромагнитное излучение (такие как мобильные телефоны).",
        "linguistic_breakdown": {
            "syntax_pattern": "Sujeto compuesto ('Los propietarios... o empleados...') + negación modal de permisión ('no podrán facilitar...') subordinada a prótasis condicional negativa con sujeto múltiple pasivo ('si no está parado el motor y apagadas las luces..., los sistemas eléctricos... y los dispositivos emisores...')",
            "deontic_modality": "PROHIBITION / MANDATORY_CHECK",
            "modality_marker": "No podrán facilitar ... si no está",
            "subject_target": "Propietarios y empleados de gasolineras",
            "scope_categories": ["Suministro de carburante en estaciones de servicio"],
            "action_predicate": "Negar el suministro de combustible si el vehículo no está en reposo eléctrico y térmico completo",
            "conditions_exceptions": "Cuatro elementos obligatoriamente apagados: motor, luces, radio/sistemas eléctricos, móviles",
            "legal_consequences": "Sanción a la estación de servicio y al conductor por infracción de seguridad industrial y vial"
        },
        "key_vocabulary": [
            {"term": "aparatos distribuidores de combustibles", "pos": "locución sustantiva", "translation_ru": "топливораздаточные колонки (surtidores)", "note": "Оборудование АЗС"},
            {"term": "facilitar los combustibles", "pos": "verbo + sustantivo", "translation_ru": "отпускать/заливать топливо", "note": "Включение подачи пистолетом"},
            {"term": "luces apagadas", "pos": "sustantivo + participio", "translation_ru": "выключенные фары/фонари", "note": "Исключение искрообразования"},
            {"term": "sistemas eléctricos como la radio", "pos": "ejemplificación técnica", "translation_ru": "электросистемы, такие как радио", "note": "Обесточивание мультимедиа"},
            {"term": "dispositivos emisores de radiación electromagnética", "pos": "perífrasis técnica", "translation_ru": "устройства с электромагнитным излучением (телефоны)", "note": "Мобильные телефоны должны быть выключены"}
        ]
    },
    {
        "id": "T01_S24",
        "section_num": 6,
        "section_title_es": "6. Emisión de perturbaciones y contaminantes",
        "section_title_ru": "6. Выбросы, помехи и загрязняющие вещества",
        "source_text_es": "En ausencia de los propietarios de aparatos distribuidores de combustibles o empleados de estos últimos, el conductor del vehículo o, en su caso, la persona que vaya a cargar el combustible en el vehículo deberá cumplir los mismos requisitos establecidos en el punto anterior.",
        "translation_ru": "В отсутствие владельцев топливораздаточных колонок или их работников водитель транспортного средства или, в соответствующих случаях, лицо, заправляющее топливо, обязано соблюдать те же требования, установленные в предыдущем пункте.",
        "linguistic_breakdown": {
            "syntax_pattern": "Circunstancial condicional de ausencia ('En ausencia de...') + sujeto ('el conductor... o la persona que vaya a cargar...') + perífrasis modal obligativa anafórica ('deberá cumplir los mismos requisitos establecidos...')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Deberá cumplir los mismos requisitos",
            "subject_target": "El conductor o usuario en gasolineras desatendidas (autoservicio)",
            "scope_categories": ["Gasolineras automáticas 24h o modalidad autoservicio"],
            "action_predicate": "Apagar motor, luces, radio y móvil antes de descolgar el boquerel y repostar",
            "conditions_exceptions": "Se transfiere toda la responsabilidad de seguridad directamente al usuario que reposta",
            "legal_consequences": "Infracción directa al conductor por imprudencia con materias inflamables"
        },
        "key_vocabulary": [
            {"term": "en ausencia de", "pos": "locución preposicional", "translation_ru": "в отсутствие персонала (режим самообслуживания)", "note": "Станции self-service"},
            {"term": "cumplir los mismos requisitos", "pos": "mandato referencial", "translation_ru": "соблюдать те же самые требования", "note": "Мотор, свет, радио, телефон — все выключено"}
        ]
    },
    {
        "id": "T01_S25",
        "section_num": 7,
        "section_title_es": "7. Control del vehículo",
        "section_title_ru": "7. Контроль над транспортным средством",
        "source_text_es": "Los conductores deberán estar en todo momento en condiciones de controlar sus vehículos.",
        "translation_ru": "Водители обязаны в любой момент времени находиться в состоянии контролировать свои транспортные средства.",
        "linguistic_breakdown": {
            "syntax_pattern": "Sujeto plural ('Los conductores') + perífrasis modal obligativa de estado ('deberán estar...') + locución temporal de universalidad ('en todo momento') + locución modal predicativa ('en condiciones de controlar sus vehículos')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Deberán estar en todo momento",
            "subject_target": "Todos los conductores",
            "scope_categories": ["Regla de oro de la conducción en cualquier momento y vía"],
            "action_predicate": "Mantener plena capacidad psicofísica y control cinético del vehículo",
            "conditions_exceptions": "Universal: sin lapsos, distracciones ni condiciones excluyentes",
            "legal_consequences": "Pérdida de control tipificada como negligencia o falta grave"
        },
        "key_vocabulary": [
            {"term": "en todo momento", "pos": "locución adverbial temporal", "translation_ru": "в любой момент времени / непрерывно", "note": "Ни секунды потери концентрации"},
            {"term": "en condiciones de controlar", "pos": "locución modal", "translation_ru": "в состоянии контролировать", "note": "Трезвость, бодрость, правильная поза, руки на руле"}
        ]
    },
    {
        "id": "T01_S26",
        "section_num": 7,
        "section_title_es": "7. Control del vehículo",
        "section_title_ru": "7. Контроль над транспортным средством",
        "source_text_es": "Al aproximarse a otros usuarios de la vía, deberán adoptar las precauciones necesarias para su seguridad, especialmente cuando se trate de niños, ancianos, invidentes u otras personas manifiestamente impedidas.",
        "translation_ru": "При приближении к другим участникам дорожного движения водители обязаны принимать необходимые меры предосторожности для их безопасности, особенно когда речь идет о детях, пожилых людях, незрячих или других лицах с явными физическими ограничениями.",
        "linguistic_breakdown": {
            "syntax_pattern": "Construcción temporal de infinitivo ('Al aproximarse a...') + perífrasis modal obligativa ('deberán adoptar las precauciones...') con subordinada adverbial condicional de especificación intensiva ('especialmente cuando se trate de niños, ancianos, invidentes...')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Deberán adoptar ... especialmente cuando",
            "subject_target": "Los conductores",
            "scope_categories": ["Interacción con usuarios vulnerables en la vía"],
            "action_predicate": "Moderar la velocidad, aumentar la separación lateral y prever reacciones imprevistas",
            "conditions_exceptions": "Especial celo y protección ante colectivos vulnerables",
            "legal_consequences": "Infracción grave por no respetar la prioridad o poner en riesgo a peatones vulnerables"
        },
        "key_vocabulary": [
            {"term": "al aproximarse", "pos": "al + infinitivo (temporal)", "translation_ru": "при приближении к", "note": "Момент сближения с пешеходами"},
            {"term": "invidentes", "pos": "sustantivo / adjetivo", "translation_ru": "незрячие / слепые люди", "note": "Пешеходы с белой тростью или собакой-поводырем"},
            {"term": "manifiestamente impedidas", "pos": "adverbio + participio", "translation_ru": "лица с очевидными физическими ограничениями", "note": "Люди на костылях, в колясках, с ходунками"}
        ]
    },
    {
        "id": "T01_S27",
        "section_num": 7,
        "section_title_es": "7. Control del vehículo",
        "section_title_ru": "7. Контроль над транспортным средством",
        "source_text_es": "El conductor de un vehículo está obligado a mantener su propia libertad de movimientos, el campo necesario de visión y la atención permanente a la conducción, que garanticen su propia seguridad, la del resto de los ocupantes del vehículo y la de los demás usuarios de la vía.",
        "translation_ru": "Водитель транспортного средства обязан сохранять собственную свободу движений, необходимое поле зрения и постоянное внимание к вождению, которые гарантируют его собственную безопасность, безопасность остальных пассажиров транспортного средства и других участников дорожного движения.",
        "linguistic_breakdown": {
            "syntax_pattern": "Perífrasis pasiva deóntica ('está obligado a mantener...') con objeto directo trimembre coordinado ('su propia libertad de movimiento, el campo necesario de visión y la atención permanente') + subordinada de relativo consecutiva en subjuntivo ('que garanticen...')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Está obligado a mantener",
            "subject_target": "El conductor",
            "scope_categories": ["Tríada esencial de la conducción segura"],
            "action_predicate": "Preservar permanentemente movimientos ágiles, visión despejada y atención exclusiva al tráfico",
            "conditions_exceptions": "Cualquier interferencia (ropa incómoda, objetos, posturas incorrectas) vulnera esta norma",
            "legal_consequences": "Multa de 80€ a 200€ por conducir sin la debida libertad de movimientos o campo visual"
        },
        "key_vocabulary": [
            {"term": "libertad de movimiento", "pos": "locución sustantiva", "translation_ru": "свобода движений", "note": "Запрет вождения в сковывающей одежде, шлепках или с предметами на коленях"},
            {"term": "campo necesario de visión", "pos": "sustantivo + adjetivo + genitivo", "translation_ru": "необходимое поле зрения", "note": "Свободный обзор на 180° спереди и через зеркала"},
            {"term": "atención permanente", "pos": "sustantivo + adjetivo", "translation_ru": "постоянное внимание к вождению", "note": "Непрерывная концентрация на дорожной обстановке"}
        ]
    },
    {
        "id": "T01_S28",
        "section_num": 7,
        "section_title_es": "7. Control del vehículo",
        "section_title_ru": "7. Контроль над транспортным средством",
        "source_text_es": "A estos efectos, deberá cuidar especialmente de mantener la posición adecuada y que la mantengan el resto de los pasajeros, y la adecuada colocación de los objetos o animales transportados para que no haya interferencia entre el conductor y cualquiera de ellos.",
        "translation_ru": "Водители обязаны особенно следить за сохранением правильного положения тела (посадки) как самим собой, так и остальными пассажирами, а также за правильным размещением перевозимых предметов или животных во избежание помех между водителем и кем-либо из них.",
        "linguistic_breakdown": {
            "syntax_pattern": "Perífrasis obligativa de cuidado ('Deberán cuidar especialmente de...') con régimen de infinitivo ('mantener...') y completiva en subjuntivo ('que la mantengan...') coordinada con sintagma nominal ('así como la adecuada colocación...') y final de infinitivo ('para evitar interferencias...')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Deberán cuidar especialmente",
            "subject_target": "El conductor (responsable del pasaje y de la carga interna)",
            "scope_categories": ["Habitáculo del vehículo: personas, bultos y mascotas"],
            "action_predicate": "Vigilar la postura de los ocupantes y fijar con arnés/red objetos y animales",
            "conditions_exceptions": "Prohibido llevar animales sueltos o pasajeros con los pies en el salpicadero / recostados",
            "legal_consequences": "Sanción económica de 80€ a 200€ por animal suelto o pasajeros en postura antireglamentaria"
        },
        "key_vocabulary": [
            {"term": "posición adecuada", "pos": "sustantivo + adjetivo", "translation_ru": "правильная посадка / положение тела", "note": "Запрещено класть ноги на торпеду или сильно отклонять спинку"},
            {"term": "adecuada colocación de objetos o animales", "pos": "sintagma nominal", "translation_ru": "правильное размещение предметов или животных", "note": "Мягкие игрушки на полке, незакрепленный багаж и непривязанные собаки запрещены"},
            {"term": "evitar interferencias", "pos": "verbo + sustantivo plural", "translation_ru": "не допускать помех управлению", "note": "Животное или груз не должны задеть руль или рычаги"}
        ]
    },
    {
        "id": "T01_S29",
        "section_num": 7,
        "section_title_es": "7. Control del vehículo",
        "section_title_ru": "7. Контроль над транспортным средством",
        "source_text_es": "Se considera incompatible con la obligatoria atención permanente a la conducción el uso por el conductor con el vehículo en movimiento de dispositivos tales como pantallas con acceso a internet, monitores de televisión y reproductores de vídeo o DVD. Se exceptúan, a estos efectos, el uso de monitores que estén a la vista del conductor y cuya utilización sea necesaria para la visión de acceso o bajada de peatones o para la visión en vehículos con cámara de maniobras traseras, así como el dispositivo GPS.",
        "translation_ru": "Считается несовместимым с обязательным постоянным вниманием к вождению использование водителем таких устройств, как экраны с доступом в Интернет, телевизионные мониторы и видео- или DVD-плееры. В этих целях исключение составляет использование мониторов, находящихся в поле зрения водителя, использование которых необходимо для обзора посадки или высадки пешеходов (пассажиров), либо для обзора на транспортных средствах с камерой заднего вида, а также устройство GPS-навигации.",
        "linguistic_breakdown": {
            "syntax_pattern": "Oración atributiva con pasiva refleja de incompatibilidad ('Se considera incompatible...') seguida de oración con cláusula de excepción expresa ('Se exceptúan, a estos efectos, el uso de monitores que...')",
            "deontic_modality": "PROHIBITION WITH SPECIFIC EXCEPTIONS",
            "modality_marker": "Se considera incompatible ... Se exceptúan",
            "subject_target": "El conductor",
            "scope_categories": ["Pantallas y monitores multimedia vs pantallas de ayuda"],
            "action_predicate": "Prohibición de ver televisión, vídeos o navegar por Internet conduciendo",
            "conditions_exceptions": "Excepciones taxativas permitidas: cámara de marcha atrás, monitores de puertas de bus y GPS",
            "legal_consequences": "Infracción grave: sanción económica de 200€ y pérdida de 3 puntos (o 6 si se manipula)"
        },
        "key_vocabulary": [
            {"term": "incompatible", "pos": "adjetivo relacional", "translation_ru": "несовместимый", "note": "Исключает возможность одновременного безопасного выполнения"},
            {"term": "pantallas con acceso a Internet", "pos": "sustantivo + locución", "translation_ru": "экраны с доступом в интернет / браузеры", "note": "Запрещены к просмотру водителем на ходу"},
            {"term": "reproductores de vídeo o DVD", "pos": "sustantivo + genitivo", "translation_ru": "видео- или DVD-плееры", "note": "Запрещено воспроизведение видео для водителя"},
            {"term": "cámara de maniobras traseras", "pos": "locución técnica", "translation_ru": "камера заднего вида / маневрирования", "note": "Законное исключение для облегчения парковки"},
            {"term": "dispositivo GPS", "pos": "sigla sustantivada", "translation_ru": "GPS-навигатор", "note": "Разрешен к просмотру, но программировать на ходу запрещено"}
        ]
    },
    {
        "id": "T01_S30",
        "section_num": 7,
        "section_title_es": "7. Control del vehículo",
        "section_title_ru": "7. Контроль над транспортным средством",
        "source_text_es": "Queda prohibido conducir utilizando cualquier tipo de casco de audio o auricular conectado a aparatos receptores o reproductores de sonido u otros dispositivos que disminuyan la atención permanente a la conducción, excepto durante la realización de las pruebas de aptitud en circuito abierto para la obtención del permiso de conducción en los términos que reglamentariamente se determine.",
        "translation_ru": "Запрещается управлять транспортным средством с использованием любого типа аудиошлемов (накладных наушников) или наушников-вкладышей, подключенных к звукоприемным или звуковоспроизводящим аппаратам либо другим устройствам, снижающим постоянное внимание к вождению, за исключением периода сдачи практических экзаменов по вождению на открытой трассе для получения водительского удостоверения в порядке, установленном регламентом.",
        "linguistic_breakdown": {
            "syntax_pattern": "Perífrasis pasiva de prohibición rotunda ('Queda prohibido conducir utilizando...') con subordinada adjetiva modal ('que disminuyan la atención...') y cláusula exceptiva condicional única ('excepto durante la realización de las pruebas de aptitud en circuito abierto...')",
            "deontic_modality": "PROHIBITION WITH STRICT EXCEPTION",
            "modality_marker": "Queda prohibido ... excepto durante",
            "subject_target": "Conductores de cualquier vehículo (incluidas bicis y VMP)",
            "scope_categories": ["Auriculares de cable, bluetooth, cascos supraaurales"],
            "action_predicate": "Conducir con auriculares puestos en los oídos",
            "conditions_exceptions": "Única excepción legal: examen práctico de conducir en circuito abierto (instrucciones del examinador por radio)",
            "legal_consequences": "Infracción grave: multa de 200€ y retirada de 3 puntos del carnet"
        },
        "key_vocabulary": [
            {"term": "casco de audio", "pos": "sustantivo compuesto", "translation_ru": "накладные наушники", "note": "Закрывают уши снаружи"},
            {"term": "auricular", "pos": "sustantivo masculino", "translation_ru": "наушник-вкладыш / гарнитура в ухо", "note": "Запрещено вставлять даже в одно ухо!"},
            {"term": "disminuyan la atención permanente", "pos": "oración de relativo", "translation_ru": "снижают постоянное внимание", "note": "Изолируют от акустических сигналов скорой, сирен, клаксонов"},
            {"term": "pruebas de aptitud en circuito abierto", "pos": "locución administrativa", "translation_ru": "практический экзамен по вождению в городе/на трассе", "note": "Единственное исключение для связи с инструктором"}
        ]
    },
    {
        "id": "T01_S31",
        "section_num": 7,
        "section_title_es": "7. Control del vehículo",
        "section_title_ru": "7. Контроль над транспортным средством",
        "source_text_es": "Se prohíbe la utilización durante la conducción de dispositivos de telefonía móvil, navegadores o cualquier otro medio o sistema de comunicación, excepto cuando el desarrollo de la comunicación tenga lugar sin emplear las manos ni usar cascos, auriculares o instrumentos similares.",
        "translation_ru": "Запрещается использование во время движения устройств мобильной связи, навигаторов или любых других средств или систем коммуникации, за исключением случаев, когда процесс общения осуществляется без использования рук и без применения накладных наушников, наушников-вкладышей или аналогичных приборов.",
        "linguistic_breakdown": {
            "syntax_pattern": "Pasiva refleja de prohibición ('Se prohíbe la utilización...') con temporal ('durante la conducción') y cláusula restrictiva de excepción en subjuntivo ('excepto cuando el desarrollo... tenga lugar sin emplear las manos ni usar cascos, auriculares...')",
            "deontic_modality": "PROHIBITION WITH HANDS-FREE EXCEPTION",
            "modality_marker": "Se prohíbe ... excepto cuando tenga lugar sin emplear las manos",
            "subject_target": "El conductor en movimiento o detenido en semáforo/atasco",
            "scope_categories": ["Teléfonos inteligentes, tabletas, emisoras"],
            "action_predicate": "Sujetar o manipular el móvil con la mano durante la marcha",
            "conditions_exceptions": "Solo se permite el sistema 'manos libres' integrado con altavoz, sin auriculares",
            "legal_consequences": "Infracción grave: 200€ de multa y pérdida de 6 puntos por sujetar el móvil con la mano (3 puntos si se manipula en soporte)"
        },
        "key_vocabulary": [
            {"term": "dispositivos de telefonía móvil", "pos": "locución sustantiva", "translation_ru": "мобильные телефоны / смартфоны", "note": "Главный фактор отвлечения внимания"},
            {"term": "sin emplear las manos", "pos": "locución modal privativa", "translation_ru": "без использования рук (hands-free)", "note": "Голосовое управление / кнопки на руле"},
            {"term": "ni usar cascos o auriculares", "pos": "coordinación negativa", "translation_ru": "без использования наушников", "note": "Наушники как гарнитура hands-free категорически запрещены"},
            {"term": "pérdida de 6 puntos", "pos": "sanción actualizada", "translation_ru": "снятие 6 штрафных баллов", "note": "Штраф за удержание телефона в руке даже на красном сигнале"}
        ]
    },
    {
        "id": "T01_S32",
        "section_num": 7,
        "section_title_es": "7. Control del vehículo",
        "section_title_ru": "7. Контроль над транспортным средством",
        "source_text_es": "No se considerará dentro de la prohibición la utilización de dispositivos inalámbricos certificados u homologados para la utilización en el casco de protección de los conductores de motocicletas y ciclomotores, con fines de comunicación o navegación, siempre que no afecten a la seguridad en la conducción.",
        "translation_ru": "Не считается подпадающим под запрет использование сертифицированных или омологированных беспроводных устройств, предназначенных для использования в защитном шлеме водителей мотоциклов и мопедов, в целях связи или навигации, при условии, что они не влияют на безопасность вождения.",
        "linguistic_breakdown": {
            "syntax_pattern": "Oración negativa pasiva refleja de exclusión legal ('No se considerará dentro de la prohibición...') con sujeto expansivo ('la utilización de dispositivos inalámbricos certificados u homologados...') subordinada condicional en subjuntivo ('siempre que no afecten a la seguridad...')",
            "deontic_modality": "PERMISSION_EXCEPTION",
            "modality_marker": "No se considerará dentro de la prohibición ... siempre que",
            "subject_target": "Conductores de motocicletas y ciclomotores",
            "scope_categories": ["Intercomunicadores de casco Bluetooth integrados"],
            "action_predicate": "Uso legal de intercomunicadores homologados integrados en el casco",
            "conditions_exceptions": "Requisitos: inalámbricos, homologados/certificados, integrados en el casco, para comunicación/GPS y seguros",
            "legal_consequences": "Plena legalidad; si no están homologados o se usan auriculares intraurales, se mantiene la sanción de 200€"
        },
        "key_vocabulary": [
            {"term": "dispositivos inalámbricos certificados u homologados", "pos": "sintagma nominal técnico", "translation_ru": "сертифицированные беспроводные устройства (интеркомы)", "note": "Легализованы реформой DGT"},
            {"term": "casco de protección", "pos": "sustantivo + genitivo", "translation_ru": "защитный мотошлем", "note": "Шлем водителя мотоцикла или мопеда"},
            {"term": "fines de comunicación o navegación", "pos": "locución preposicional final", "translation_ru": "цели связи или навигации", "note": "Разговоры или подсказки GPS"},
            {"term": "siempre que no afecten a la seguridad", "pos": "condición legal", "translation_ru": "при условии, что не влияют на безопасность", "note": "Громкость не должна заглушать окружающие звуки"}
        ]
    },
    {
        "id": "T01_S33",
        "section_num": 7,
        "section_title_es": "7. Control del vehículo",
        "section_title_ru": "7. Контроль над транспортным средством",
        "source_text_es": "Quedan exentos de dicha prohibición los agentes de la autoridad en el ejercicio de las funciones que tengan encomendadas, así como los vehículos de las Fuerzas Armadas cuando circulen en convoy.",
        "translation_ru": "Освобождаются от указанного запрета представители власти при исполнении возложенных на них обязанностей, а также транспортные средства Вооруженных Сил при движении в колонне.",
        "linguistic_breakdown": {
            "syntax_pattern": "Verbo copulativo de estado con participio predicativo en posición inicial ('Quedan exentos de dicha prohibición...') + sujeto coordinado aditivo ('los agentes de la autoridad... así como los vehículos de las Fuerzas Armadas...') con circunstancial condicional temporal ('cuando circulen en convoy')",
            "deontic_modality": "PERMISSION_EXCEPTION / EXEMPTION",
            "modality_marker": "Quedan exentos de dicha prohibición",
            "subject_target": "Policía, Guardia Civil, agentes de tráfico y convoyes militares",
            "scope_categories": ["Uso operativo de radiotransmisores y equipos de comunicación oficial"],
            "action_predicate": "Utilizar emisoras, 'walkie-talkies' y terminales oficiales en servicio",
            "conditions_exceptions": "Estrictamente ligados al ejercicio de sus funciones oficiales o circulación en convoy militar",
            "legal_consequences": "Exención legal plena tipificada en el Reglamento General de Circulación"
        },
        "key_vocabulary": [
            {"term": "quedan exentos", "pos": "verbo + adjetivo predicativo", "translation_ru": "освобождаются от / являются исключением", "note": "Не подпадают под действие запрета"},
            {"term": "agentes de la autoridad", "pos": "locución jurídica", "translation_ru": "представители власти / сотрудники полиции", "note": "Guardia Civil, Policía Nacional, Local, etc."},
            {"term": "ejercicio de las funciones encomendadas", "pos": "locución formal", "translation_ru": "исполнение возложенных обязанностей", "note": "При исполнении служебных обязанностей"},
            {"term": "Fuerzas Armadas cuando circulen en convoy", "pos": "sintagma condicional", "translation_ru": "Вооруженные Силы при движении в колонне", "note": "Военные колонны со штатной радиосвязью"}
        ]
    },
    {
        "id": "T01_S34",
        "section_num": 7,
        "section_title_es": "7. Control del vehículo",
        "section_title_ru": "7. Контроль над транспортным средством",
        "source_text_es": "Se prohíbe instalar o llevar en los vehículos inhibidores de radares o cinemómetros o cualesquiera otros instrumentos encaminados a eludir o a interferir en el correcto funcionamiento de los sistemas de vigilancia del tráfico, así como emitir o hacer señales con dicha finalidad. Asimismo se prohíbe llevar en el vehículo mecanismos de detección de radares o cinemómetros.",
        "translation_ru": "Запрещается устанавливать или перевозить в транспортных средствах подавители (антирадары-глушилки) радаров или кинемометров либо любые иные приборы, направленные на уклонение от систем контроля дорожного движения или создание помех их правильной работе, а также подавать сигналы с этой целью. Также запрещается иметь в транспортном средстве механизмы обнаружения радаров (радар-детекторы).",
        "linguistic_breakdown": {
            "syntax_pattern": "Doble cláusula de prohibición pasiva refleja coordinada: 'Se prohíbe instalar o llevar... así como emitir o hacer señales...' + cláusula añadida enfática: 'Asimismo se prohíbe llevar en el vehículo mecanismos de detección...'",
            "deontic_modality": "PROHIBITION",
            "modality_marker": "Se prohíbe instalar o llevar / Asimismo se prohíbe llevar",
            "subject_target": "El conductor y titular del vehículo",
            "scope_categories": ["Dispositivos antiradar y detectores"],
            "action_predicate": "Prohibición de poseer/llevar inhibidores (interfieren la onda) o detectores (captan la frecuencia)",
            "conditions_exceptions": "Basta con 'llevarlo' en el coche, aunque esté apagado o desconectado en la guantera",
            "legal_consequences": "Inhibidores: 6.000€ de multa y 6 puntos (taller instalador: hasta 30.000€). Detectores de radar: 500€ de multa y 3 puntos por el mero hecho de llevarlo"
        },
        "key_vocabulary": [
            {"term": "inhibidores de radar", "pos": "sustantivo compuesto", "translation_ru": "подавители радаров / глушилки (антирадары)", "note": "Активно глушат лазер/радиоволну радара — самое тяжелое нарушение"},
            {"term": "cinemómetros", "pos": "sustantivo técnico", "translation_ru": "кинемометры / фоторадары скорости", "note": "Официальное юридическое название радаров скорости"},
            {"term": "detectores de radar", "pos": "sustantivo compuesto", "translation_ru": "радар-детекторы", "note": "Пассивно сканируют частоты; запрещено даже просто возить с собой!"},
            {"term": "emitir o hacer señales", "pos": "locución verbal", "translation_ru": "подавать сигналы (мигать фарами)", "note": "Запрещено мигать дальним светом, предупреждая о засаде"},
            {"term": "eludir o interferir", "pos": "verbos de finalidad ilícita", "translation_ru": "уклоняться или создавать помехи", "note": "Цель — обмануть камеры и посты контроля"}
        ]
    },
    {
        "id": "T01_S35",
        "section_num": 7,
        "section_title_es": "7. Control del vehículo",
        "section_title_ru": "7. Контроль над транспортным средством",
        "source_text_es": "Quedan excluidos de esta prohibición los mecanismos de aviso que informan de la posición de los sistemas de vigilancia del tráfico",
        "translation_ru": "Исключаются из этого запрета механизмы оповещения (информаторы/avisadores), которые информируют о местоположении систем контроля дорожного движения.",
        "linguistic_breakdown": {
            "syntax_pattern": "Perífrasis pasiva de excepción explícita con inversión sintáctica ('Quedan excluidos de esta prohibición...') con sujeto pospuesto determinado ('los mecanismos de aviso que informan de la posición...')",
            "deontic_modality": "PERMISSION / LEGAL_DEVICE",
            "modality_marker": "Quedan excluidos de esta prohibición",
            "subject_target": "Avisadores de radar legales (GPS)",
            "scope_categories": ["Aplicaciones como Google Maps, Waze y avisadores GPS dedicados"],
            "action_predicate": "Uso legítimo de bases de datos públicas de radares fijos",
            "conditions_exceptions": "Solo informan de la posición geográfica pública, no detectan ondas en tiempo real ni interfieren",
            "legal_consequences": "Totalmente legal y permitido por la DGT"
        },
        "key_vocabulary": [
            {"term": "mecanismos de aviso (avisadores)", "pos": "sustantivo técnico", "translation_ru": "системы оповещения о радарах (avisadores)", "note": "GPS-устройства с базой данных стационарных камер DGT"},
            {"term": "quedan excluidos", "pos": "locución pasiva de legalidad", "translation_ru": "исключаются из запрета (полностью разрешены)", "note": "Единственный законный класс устройств оповещения"},
            {"term": "posición de los sistemas de vigilancia", "pos": "sintagma nominal", "translation_ru": "местоположение систем контроля", "note": "Координаты камер, публикуемые самой DGT"}
        ]
    },
    {
        "id": "T01_S36",
        "section_num": 8,
        "section_title_es": "8. Visibilidad en el vehículo",
        "section_title_ru": "8. Обзорность в транспортном средстве",
        "source_text_es": "La superficie acristalada del vehículo deberá permitir, en todo caso, la visibilidad diáfana del conductor sobre toda la vía por la que circule, sin interferencias de láminas o adhesivos.",
        "translation_ru": "Остекленная поверхность транспортного средства должна в любом случае обеспечивать кристально ясную (прозрачную) видимость для водителя по всей дороге, по которой он движется, без помех со стороны пленок или наклеек.",
        "linguistic_breakdown": {
            "syntax_pattern": "Sujeto paciente ('La superficie acristalada...') + perífrasis modal obligativa deóntica ('deberá permitir, en todo caso...') + objeto directo cualificado ('la visibilidad diáfana del conductor sobre toda la vía...') con complemento privativo preposicional ('sin interferencias de láminas o adhesivos')",
            "deontic_modality": "OBLIGATION",
            "modality_marker": "Deberá permitir, en todo caso ... sin interferencias",
            "subject_target": "El vehículo y su conductor",
            "scope_categories": ["Parabrisas delantero y ventanillas laterales delanteras"],
            "action_predicate": "Garantizar 100% de transparencia visual sin adhesivos opacos ni tintados ilegales",
            "conditions_exceptions": "En todo caso (incondicional en el arco frontal de visión)",
            "legal_consequences": "Infracción grave: 200€ de multa y rechazo en la ITV por láminas en cristales delanteros"
        },
        "key_vocabulary": [
            {"term": "superficie acristalada", "pos": "sustantivo + adjetivo", "translation_ru": "остекленная поверхность", "note": "Все окна автомобиля (лобовое, боковые, заднее)"},
            {"term": "visibilidad diáfana", "pos": "sustantivo + adjetivo", "translation_ru": "кристально ясная / прозрачная видимость", "note": "Полное отсутствие оптических искажений и затемнений"},
            {"term": "sin interferencias de láminas o adhesivos", "pos": "locución privativa", "translation_ru": "без помех от пленок или наклеек", "note": "Наклейка ITV или эко-стикер ставятся строго в регламентных углах"}
        ]
    },
    {
        "id": "T01_S37",
        "section_num": 8,
        "section_title_es": "8. Visibilidad en el vehículo",
        "section_title_ru": "8. Обзорность в транспортном средстве",
        "source_text_es": "Únicamente se permitirá circular con láminas adhesivas o cortinillas contra el sol en las ventanillas posteriores cuando el vehículo lleve dos espejos retrovisores exteriores.",
        "translation_ru": "Разрешается двигаться с тонировочными пленками или защитными шторками от солнца на задних стеклах исключительно в том случае, когда на транспортном средстве установлены два наружных зеркала заднего вида.",
        "linguistic_breakdown": {
            "syntax_pattern": "Adverbio restrictivo de exclusividad ('Únicamente') + pasiva refleja de permisión ('se permitirá circular con...') con locución locativa estricta ('en las ventanillas posteriores') condicionada temporal/estructuralmente ('cuando el vehículo lleve dos espejos retrovisores exteriores')",
            "deontic_modality": "CONDITIONAL PERMISSION",
            "modality_marker": "Únicamente se permitirá ... cuando",
            "subject_target": "Turismos y vehículos con cortinillas o lunas tintadas",
            "scope_categories": ["Ventanillas posteriores y luneta trasera (¡NUNCA delanteras!)"],
            "action_predicate": "Uso legal de cortinillas o láminas solares traseras",
            "conditions_exceptions": "Requisito técnico obligatorio: disponer de los dos espejos retrovisores exteriores (izquierdo y derecho)",
            "legal_consequences": "Infracción si falta el espejo derecho al llevar la luneta trasera tapada o tintada"
        },
        "key_vocabulary": [
            {"term": "únicamente se permitirá", "pos": "adverbio + pasiva refleja", "translation_ru": "разрешается исключительно / только", "note": "Классическая формулировка-ловушка DGT"},
            {"term": "ventanillas posteriores", "pos": "sustantivo + adjetivo", "translation_ru": "задние боковые и заднее стекло", "note": "Спереди шторки и пленки категорически запрещены"},
            {"term": "cortinillas contra el sol", "pos": "sustantivo + locución", "translation_ru": "солнцезащитные шторки", "note": "Съемные сетки от солнца"},
            {"term": "dos espejos retrovisores exteriores", "pos": "sintagma nominal técnico", "translation_ru": "два наружных зеркала (левое и правое)", "note": "Компенсируют потерю видимости через салонное зеркало"}
        ]
    },
    {
        "id": "T01_S38",
        "section_num": 8,
        "section_title_es": "8. Visibilidad en el vehículo",
        "section_title_ru": "8. Обзорность в транспортном средстве",
        "source_text_es": "No obstante, la utilización de láminas adhesivas en los vehículos se permitirá en las condiciones establecidas en la reglamentación de vehículos. Queda prohibida, en todo caso, la colocación de vidrios tintados o coloreados no homologados.",
        "translation_ru": "Тем не менее, использование тонировочных пленок на транспортных средствах разрешается при условии, что они являются омологированными (сертифицированными).",
        "linguistic_breakdown": {
            "syntax_pattern": "Conector adversativo de matiz ('No obstante...') + sujeto ('la utilización de láminas adhesivas...') + pasiva refleja de permisión ('se permitirá...') subordinada a cláusula temporal condicional en subjuntivo ('cuando se encuentren homologadas')",
            "deontic_modality": "CONDITIONAL PERMISSION",
            "modality_marker": "Se permitirá cuando se encuentren homologadas",
            "subject_target": "Láminas adhesivas tintadas solares",
            "scope_categories": ["Lunas traseras de vehículos"],
            "action_predicate": "Instalación de láminas tintadas con sello o certificado de homologación",
            "conditions_exceptions": "Debe constar la marca de homologación indeleble en cada cristal y el certificado del instalador",
            "legal_consequences": "Multa de 200€ por láminas no homologadas o 'tintado casero' sin certificado"
        },
        "key_vocabulary": [
            {"term": "no obstante", "pos": "locución conectiva adversativa", "translation_ru": "тем не менее / однако", "note": "Вводит уточняющее юридическое условие"},
            {"term": "homologadas", "pos": "participio adjetival", "translation_ru": "омологированные / сертифицированные", "note": "Соответствующие европейским стандартам безопасности"},
            {"term": "certificado de homologación", "pos": "locución administrativa", "translation_ru": "сертификат соответствия омологации", "note": "Документ, требуемый при прохождении ITV"}
        ]
    }
]

output_dir = 'data'
os.makedirs(output_dir, exist_ok=True)
rules_file = os.path.join(output_dir, 'tema_1_linguistic_rules.json')

with open(rules_file, 'w', encoding='utf-8') as f:
    json.dump(linguistic_rules, f, ensure_ascii=False, indent=2)

print(f"Saved {len(linguistic_rules)} linguistic rules to {rules_file}")
