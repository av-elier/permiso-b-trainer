# -*- coding: utf-8 -*-
"""
Build complete quiz questions bank with 1-to-1 mapping to all 38 statements of Tema 1.
"""
import json
import os

tema_1_quiz_questions = [
    {
        "id": "quiz_t1_s01",
        "statement_id": "T01_S01",
        "section_num": 1,
        "question_es": "Las normas de la legislación sobre tráfico y seguridad vial son aplicables...",
        "question_ru": "Нормы законодательства о дорожном движении и безопасности движения применимы...",
        "options_es": [
            "Únicamente en vías públicas urbanas e interurbanas de titularidad estatal.",
            "En todo el territorio nacional, incluyendo vías públicas, de uso común y vías privadas utilizadas por una colectividad indeterminada de usuarios.",
            "Solo a los conductores de vehículos de motor, quedando excluidos peatones y ciclistas."
        ],
        "options_ru": [
            "Исключительно на городских и междугородных дорогах, находящихся в государственной собственности.",
            "На всей национальной территории, включая общественные дороги, дороги общего пользования и частные дороги, используемые неопределенным кругом лиц.",
            "Только к водителям механических ТС, исключая пешеходов и велосипедистов."
        ],
        "correct_index": 1,
        "explanation_es": "El ámbito de aplicación abarca todo el territorio nacional y obliga a titulares y usuarios de vías públicas, de uso común y privadas utilizadas por una colectividad indeterminada de usuarios (en defecto de otras normas).",
        "explanation_ru": "Сфера применения закона охватывает всю территорию Испании: общественные дороги, территории общего пользования и частные дороги, открытые для неопределенного круга лиц (парковки ТЦ и т.д.).",
        "trap_warning": "Ловушка ограничительных слов: варианты со словом 'Únicamente' или 'Solo' часто исключают часть законной сферы применения.",
        "linguistic_focus": "Copulativo de extensión territorial y enumeración tripartita de vías (públicas, de uso común, privadas colectivas).",
        "vocabulary_hints": [
            {"word": "territorio nacional", "ru": "национальная территория"},
            {"word": "colectividad indeterminada", "ru": "неопределенный круг лиц / пользователей"}
        ]
    },
    {
        "id": "quiz_t1_s02",
        "statement_id": "T01_S02",
        "section_num": 1,
        "question_es": "¿Son aplicables los preceptos de la Ley de Tráfico a los garajes construidos dentro de una finca privada destinados al uso exclusivo de su dueño?",
        "question_ru": "Применяются ли нормы Закона о дорожном движении к гаражам, построенным внутри частного владения и предназначенным для исключительного использования владельцем?",
        "options_es": [
            "Sí, la ley de tráfico rige en cualquier espacio donde se pueda mover un vehículo a motor.",
            "No, no son aplicables a recintos privados sustraídos al uso público y destinados al uso exclusivo de propietarios y dependientes.",
            "Sí, pero únicamente si ocurre un siniestro con heridos."
        ],
        "options_ru": [
            "Да, нормы ПДД действуют в любом месте, где может передвигаться моторное ТС.",
            "Нет, они не применяются к частным объектам, изъятым из общественного пользования и предназначенным исключительно для владельцев и их персонала.",
            "Да, но только в случае ДТП с пострадавшими."
        ],
        "correct_index": 1,
        "explanation_es": "La ley excluye expresamente caminos, garajes y terrenos dentro de fincas privadas sustraídos al uso público y reservados al uso exclusivo de los propietarios.",
        "explanation_ru": "Закон прямо исключает частные закрытые владения, гаражи и внутренние проезды, если они изъяты из публичного доступа и служат только хозяину.",
        "trap_warning": "Различайте 'частная территория с открытым доступом' (действуют ПДД) и 'закрытое частное владение с исключительным доступом' (ПДД не действуют).",
        "linguistic_focus": "Construcción copulativa negativa de exclusión: 'No son aplicables... sustraídos al uso público...'",
        "vocabulary_hints": [
            {"word": "fincas privadas", "ru": "частные владения / закрытые участки"},
            {"word": "sustraídos al uso público", "ru": "изъятые из публичного доступа"}
        ]
    },
    {
        "id": "quiz_t1_s03",
        "statement_id": "T01_S03",
        "section_num": 2,
        "question_es": "Como norma general, ¿cómo están obligados a comportarse los usuarios de la vía pública?",
        "question_ru": "Каково общее правило поведения участников дорожного движения на дорогах общего пользования?",
        "options_es": [
            "De forma que no entorpezcan indebidamente la circulación ni causen peligro, perjuicios o molestias innecesarias a personas o al medioambiente.",
            "Dando siempre prioridad absoluta a los vehículos de transporte colectivo, independientemente de la señalización.",
            "Evitando únicamente los daños a otros vehículos, no siendo responsables del medioambiente."
        ],
        "options_ru": [
            "Таким образом, чтобы не создавать необоснованных помех движению и не причинять опасности, вреда или излишних неудобств людям или окружающей среде.",
            "Всегда уступая безусловный приоритет общественному транспорту, независимо от знаков.",
            "Избегая лишь повреждения других ТС, не неся ответственности за окружающую среду."
        ],
        "correct_index": 0,
        "explanation_es": "Los usuarios deben evitar entorpecer indebidamente la circulación, no causar peligro ni molestias innecesarias y no dañar a bienes ni al medioambiente.",
        "explanation_ru": "Главный принцип: не мешать без нужды, не создавать опасности/неудобств и беречь людей, имущество и окружающую среду.",
        "trap_warning": "Термин 'usuarios' шире, чем водители — правило в равной степени распространяется на пешеходов и пассажиров.",
        "linguistic_focus": "Subordinada consecutiva negativa en subjuntivo: 'de forma que no entorpezcan... ni causen...'",
        "vocabulary_hints": [
            {"word": "entorpezcan indebidamente", "ru": "неправомерно создают помехи"},
            {"word": "molestias innecesarias", "ru": "излишние неудобства"}
        ]
    },
    {
        "id": "quiz_t1_s04",
        "statement_id": "T01_S04",
        "section_num": 3,
        "question_es": "¿Hacia quiénes debe tener el conductor un especial cuidado y consideración para evitar daños?",
        "question_ru": "По отношению к кому водитель обязан проявлять особую осторожность и внимание во избежание причинения вреда?",
        "options_es": [
            "Hacia los vehículos de gran tonelaje por su mayor inercia.",
            "Especialmente hacia aquellos usuarios cuyas características les hagan más vulnerables.",
            "Únicamente hacia los agentes de tráfico y vehículos prioritarios en servicio."
        ],
        "options_ru": [
            "К большегрузным автомобилям из-за их высокой инерции.",
            "Особенно к тем участникам движения, особенности которых делают их наиболее уязвимыми.",
            "Исключительно к сотрудникам дорожной полиции и машинам экстренных служб."
        ],
        "correct_index": 1,
        "explanation_es": "El conductor debe extremar la precaución para proteger a todos los ocupantes y usuarios, 'especialmente a aquellos cuyas características les hagan más vulnerables' (peatones, ciclistas, niños, ancianos).",
        "explanation_ru": "Закон обязывает проявлять особую защиту к уязвимым категориям (vulnerables): пешеходам, детям, пожилым, велосипедистам и самокатчикам.",
        "trap_warning": "Слово 'especialmente' указывает на нормативный приоритет защиты уязвимых лиц в концепции нулевого травматизма DGT.",
        "linguistic_focus": "Locución adverbial intensificadora: 'especialmente a aquellos cuyas características les hagan más vulnerables'.",
        "vocabulary_hints": [
            {"word": "usuarios vulnerables", "ru": "уязвимые участники движения"},
            {"word": "diligencia y precaución", "ru": "осмотрительность и предосторожность"}
        ]
    },
    {
        "id": "quiz_t1_s05",
        "statement_id": "T01_S05",
        "section_num": 3,
        "question_es": "Respecto a las placas de matrícula del vehículo, ¿cuál es la obligación del conductor antes de iniciar la marcha?",
        "question_ru": "Какова обязанность водителя в отношении номерных знаков ТС перед началом поездки?",
        "options_es": [
            "Verificar únicamente que coincida el número con el permiso de circulación una vez al mes.",
            "Verificar que no presentan obstáculos que impidan o dificulten su lectura e identificación.",
            "Instalar protectores de plástico ahumado para evitar que se manchen con el barro."
        ],
        "options_ru": [
            "Проверять лишь совпадение номера со свидетельством о регистрации раз в месяц.",
            "Убедиться, что на них нет препятствий, мешающих или затрудняющих их считывание и идентификацию.",
            "Установить защитные затемненные пластиковые накладки, чтобы они не пачкались грязью."
        ],
        "correct_index": 1,
        "explanation_es": "El conductor debe verificar que las placas de matrícula se encuentren limpias, legibles y totalmente despejadas de obstáculos que impidan su lectura.",
        "explanation_ru": "Водитель обязан следить за чистотой номеров. Грязь, наклейки или рамки, закрывающие символы — штраф 200€.",
        "trap_warning": "Установка пленок, сеток или лаков против камер считается манипуляцией (штраф 6.000€ и лишение 6 баллов!).",
        "linguistic_focus": "Verbo de obligación con subordinada sustantiva: 'debe verificar que no presentan obstáculos...'",
        "vocabulary_hints": [
            {"word": "placas de matrícula", "ru": "номерные знаки"},
            {"word": "dificulten su lectura", "ru": "затрудняют их считывание"}
        ]
    },
    {
        "id": "quiz_t1_s06",
        "statement_id": "T01_S06",
        "section_num": 3,
        "question_es": "¿Está permitido en alguna circunstancia conducir de modo negligente o temerario?",
        "question_ru": "Разрешено ли при каких-либо обстоятельствах управлять ТС небрежно или безрассудно (опасно)?",
        "options_es": [
            "Sí, en situaciones de emergencia grave para trasladar a un herido.",
            "Queda terminantemente prohibido conducir de modo negligente o temerario en cualquier circunstancia.",
            "Solo si no se pone en peligro a terceras personas ni a otros vehículos."
        ],
        "options_ru": [
            "Да, в экстренных ситуациях для доставки раненого в больницу.",
            "Категорически запрещается управлять небрежно или безрассудно при любых обстоятельствах.",
            "Только если это не подвергает опасности третьих лиц или другие ТС."
        ],
        "correct_index": 1,
        "explanation_es": "El Reglamento General de Circulación prohíbe de forma terminante y absoluta la conducción negligente o temeraria.",
        "explanation_ru": "Запрет категорический (terminantemente prohibido): даже в экстренной ситуации нельзя нарушать базовые принципы безопасности.",
        "trap_warning": "Дистракторы с 'в экстренной ситуации' часто вводят в заблуждение — чрезвычайная ситуация не дает права ехать вслепую или опасно.",
        "linguistic_focus": "Locución enfática prohibitiva absoluta: 'Queda terminantemente prohibido...'",
        "vocabulary_hints": [
            {"word": "terminantemente prohibido", "ru": "категорически запрещено"},
            {"word": "negligente o temerario", "ru": "небрежный или безрассудный"}
        ]
    },
    {
        "id": "quiz_t1_s07",
        "statement_id": "T01_S07",
        "section_num": 3,
        "question_es": "¿Cómo está calificada legalmente la infracción por conducción negligente o temeraria?",
        "question_ru": "Как юридически квалифицируется правонарушение за небрежное или безрассудное вождение?",
        "options_es": [
            "Como infracción leve, sin retirada de puntos.",
            "Se considerará infracción grave (pudiendo ser muy grave o delito penal en casos de manifiesta temeridad).",
            "Únicamente como falta administrativa sin sanción económica."
        ],
        "options_ru": [
            "Как незначительное правонарушение (leve) без снятия баллов.",
            "Признается грубым правонарушением (infracción grave), а при явном безрассудстве — особо грубым или уголовным преступлением.",
            "Исключительно как мелкий административный проступок без штрафа."
        ],
        "correct_index": 1,
        "explanation_es": "La conducción negligente o temeraria tiene carácter de infracción grave o muy grave según el peligro creado.",
        "explanation_ru": "По закону это как минимум 'infracción grave' (штраф от 200€) или 'muy grave' (500€ и до 6 баллов), вплоть до уголовной статьи 380 CP.",
        "trap_warning": "В DGT классификация: Leve (до 100€, без баллов), Grave (200€, возможны баллы), Muy grave (500€+, снятие 6 баллов).",
        "linguistic_focus": "Pasiva refleja con valor de tipificación legal: 'se considerará infracción grave'.",
        "vocabulary_hints": [
            {"word": "infracción grave", "ru": "грубое правонарушение"},
            {"word": "delito penal", "ru": "уголовное преступление"}
        ]
    },
    {
        "id": "quiz_t1_s08",
        "statement_id": "T01_S08",
        "section_num": 3,
        "question_es": "¿Se permite depositar o abandonar sobre la vía pública objetos o materias?",
        "question_ru": "Разрешается ли складывать или оставлять на дороге общего пользования предметы или материалы?",
        "options_es": [
            "Sí, siempre que se señalicen con triángulos reflectantes y no superen 1 metro de altura.",
            "Se prohíbe arrojar, depositar o abandonar materias que puedan entorpecer la circulación, parar, estacionar o modificar las condiciones de la vía.",
            "Sí, en vías urbanas durante las horas nocturnas para carga y descarga."
        ],
        "options_ru": [
            "Да, при условии их обозначения отражающими треугольниками и высоте до 1 метра.",
            "Запрещается выбрасывать, складировать или оставлять материалы, способные затруднить движение, остановку, стоянку или изменить условия движения.",
            "Да, на городских улицах в ночные часы для погрузки и разгрузки."
        ],
        "correct_index": 1,
        "explanation_es": "Queda terminantemente prohibido arrojar o depositar cualquier objeto sobre la vía o sus márgenes que pueda alterar la seguridad o fluidez.",
        "explanation_ru": "Запрещено выбрасывать, оставлять стройматериалы, мусор или предметы, которые могут помешать проезду или парковке.",
        "trap_warning": "Запрет касается не только центра полосы, но и обочин (inmediaciones) и мест стоянки.",
        "linguistic_focus": "Serie verbal disyuntiva: 'arrojar, depositar o abandonar'.",
        "vocabulary_hints": [
            {"word": "depositar o abandonar", "ru": "складировать или бросать"},
            {"word": "modificar las condiciones", "ru": "изменять условия безопасности"}
        ]
    },
    {
        "id": "quiz_t1_s09",
        "statement_id": "T01_S09",
        "section_num": 3,
        "question_es": "¿Está permitido realizar rodajes de películas, encuestas o ensayos en la vía pública si tienen carácter provisional?",
        "question_ru": "Разрешается ли проводить видеосъемки, опросы или испытания на дорогах общего пользования, если они носят временный характер?",
        "options_es": [
            "Sí, si duran menos de dos horas y no se corta el tráfico.",
            "No, no se podrán realizar ni instalar aparatos o construcciones que puedan entorpecer la circulación, aunque sea con carácter provisional o temporal.",
            "Sí, siempre que los participantes lleven chalecos reflectantes homologados."
        ],
        "options_ru": [
            "Да, если они длятся менее двух часов и не перекрывают движение.",
            "Нет, запрещается проводить их или устанавливать сооружения, способные затруднить движение, даже если они носят временный характер.",
            "Да, при условии, что все участники надели сертифицированные светоотражающие жилеты."
        ],
        "correct_index": 1,
        "explanation_es": "Sin la oportuna autorización administrativa, no se puede instalar ningún obstáculo ni realizar rodajes o ensayos, aunque sean temporales.",
        "explanation_ru": "Даже временные съемки или опросы запрещены без официального согласования, если они создают помехи транспорту.",
        "trap_warning": "Оговорка 'хотя бы и временный' (aunque sea con carácter provisional) означает, что краткость не служит оправданием.",
        "linguistic_focus": "Cláusula concesiva restrictiva: 'aunque sea con carácter provisional o temporal'.",
        "vocabulary_hints": [
            {"word": "rodajes", "ru": "кино/видеосъемки"},
            {"word": "encuestas", "ru": "опросы водителей/пешеходов"},
            {"word": "carácter provisional", "ru": "временный характер"}
        ]
    },
    {
        "id": "quiz_t1_s10",
        "statement_id": "T01_S10",
        "section_num": 4,
        "question_es": "Si un usuario crea un obstáculo o peligro en la calzada de forma sobrevenida, ¿cuál es su primera obligación?",
        "question_ru": "Если участник движения непреднамеренно создал препятствие или опасность на проезжей части, в чем его первая обязанность?",
        "options_es": [
            "Hacerlo desaparecer lo antes posible, adoptando entre tanto las medidas necesarias para que sea advertido por los demás usuarios.",
            "Continuar la marcha y llamar a su compañía de seguros desde el destino final.",
            "Esperar obligatoriamente dentro del vehículo a la llegada de una grúa sin señalizar."
        ],
        "options_ru": [
            "Устранить его как можно скорее, принимая тем временем необходимые меры для предупреждения других участников движения.",
            "Продолжить движение и позвонить в страховую компанию уже по прибытии в пункт назначения.",
            "Обязательно сидеть внутри машины и ждать эвакуатор, ничего не обозначая."
        ],
        "correct_index": 0,
        "explanation_es": "Quien crea un obstáculo debe retirarlo con la máxima celeridad posible y, mientras tanto, advertir eficazmente del peligro al resto del tráfico.",
        "explanation_ru": "Создавший помеху (уронивший груз и т.д.) обязан убрать его как можно скорее, а до уборки — немедленно обозначить опасность.",
        "trap_warning": "Нельзя просто уехать: оставление препятствия на дороге без обозначения — грубое нарушение с риском уголовной ответственности.",
        "linguistic_focus": "Perífrasis modal y temporal con gerundio: 'deberán hacerlo desaparecer lo antes posible, adoptando entre tanto...'",
        "vocabulary_hints": [
            {"word": "hacer desaparecer", "ru": "ликвидировать / устранить"},
            {"word": "entre tanto", "ru": "тем временем / до устранения"}
        ]
    },
    {
        "id": "quiz_t1_s11",
        "statement_id": "T01_S11",
        "section_num": 4,
        "question_es": "¿Se consideran legalmente 'obstáculos' en la calzada los resaltos en pasos para peatones y las bandas transversales?",
        "question_ru": "Считаются ли юридически 'препятствиями' на проезжей части искусственные неровности на пешеходных переходах и поперечные шумовые полосы?",
        "options_es": [
            "Sí, y por ello están prohibidos en cualquier carretera española.",
            "No se considerarán obstáculos, siempre que cumplan la regulación básica de Fomento/MITMA y garanticen la seguridad, en particular de ciclistas.",
            "Solo se consideran obstáculos si se instalan fuera de poblado."
        ],
        "options_ru": [
            "Да, и поэтому они запрещены на любых испанских дорогах.",
            "Не считаются препятствиями при условии, что соответствуют регламенту Fomento/MITMA и обеспечивают безопасность, в частности велосипедистов.",
            "Считаются препятствиями только если установлены вне населенных пунктов."
        ],
        "correct_index": 1,
        "explanation_es": "No son obstáculos punibles si se ajustan a las especificaciones técnicas reglamentarias de altura, rampa y señalización, garantizando la seguridad.",
        "explanation_ru": "'Лежачие полицейские' и шумовые полосы законны, если соответствуют нормативам Министерства развития и безопасны для двухколесных ТС.",
        "trap_warning": "Слова 'siempre que cumplan' подчеркивают: несертифицированные, слишком крутые самодельные бугры нарушают закон.",
        "linguistic_focus": "Condicional restrictiva en subjuntivo: 'siempre que cumplan la regulación básica...'",
        "vocabulary_hints": [
            {"word": "resaltos", "ru": "искусственные неровности (лежачие полицейские)"},
            {"word": "bandas transversales", "ru": "поперечные шумовые/замедляющие полосы"}
        ]
    },
    {
        "id": "quiz_t1_s12",
        "statement_id": "T01_S12",
        "section_num": 4,
        "question_es": "¿En qué momento debe el causante de un obstáculo en la vía señalizarlo de forma eficaz?",
        "question_ru": "В какое время суток лицо, создавшее препятствие на дороге, обязано эффективно его обозначить?",
        "options_es": [
            "Únicamente entre la puesta y la salida del sol (de noche).",
            "Tanto de día como de noche.",
            "Solo cuando la visibilidad meteorológica sea inferior a 100 metros."
        ],
        "options_ru": [
            "Исключительно между заходом и восходом солнца (ночью).",
            "Как днем, так и ночью.",
            "Только при метеорологической видимости менее 100 метров."
        ],
        "correct_index": 1,
        "explanation_es": "La obligación de señalizar cualquier peligro u obstáculo sobre la vía rige las 24 horas del día: tanto de día como de noche.",
        "explanation_ru": "Обозначать опасность обязательно всегда — как в темное время суток, так и при ярком дневном свете.",
        "trap_warning": "Опасная ловушка DGT: многие ошибочно думают, что днем препятствие и так видно, поэтому днем знак не нужен. Это неверно!",
        "linguistic_focus": "Correlación copulativa distributiva temporal: 'tanto de día como de noche'.",
        "vocabulary_hints": [
            {"word": "tanto de día como de noche", "ru": "как днем, так и ночью (круглосуточно)"},
            {"word": "señalizar de forma eficaz", "ru": "эффективно обозначить"}
        ]
    },
    {
        "id": "quiz_t1_s13",
        "statement_id": "T01_S13",
        "section_num": 4,
        "question_es": "Si un vehículo queda inmovilizado en la calzada por avería o caída de la carga, ¿con qué alumbrado deberá advertirlo?",
        "question_ru": "Если автомобиль вынужденно остановился на проезжей части из-за поломки или падения груза, какими световыми приборами он должен это обозначить?",
        "options_es": [
            "Únicamente con las luces de largo alcance conectadas de forma intermitente.",
            "Con las luces de posición y la luz de emergencia en caso de poseerse.",
            "Con la luz antiniebla trasera exclusivamente."
        ],
        "options_ru": [
            "Исключительно мигающим дальним светом фар.",
            "Габаритными огнями и аварийной световой сигнализацией (при ее наличии).",
            "Исключительно задним противотуманным фонарем."
        ],
        "correct_index": 1,
        "explanation_es": "El vehículo inmovilizado debe señalizarse con las luces de posición (para delimitar su volumen) y la señal de emergencia (todos los intermitentes a la vez).",
        "explanation_ru": "Включаются габаритные огни (luces de posición) и аварийка (luz de emergencia).",
        "trap_warning": "Габаритные огни показывают габариты машины ночью и в туннеле, а аварийная сигнализация предупреждает об опасности остановки.",
        "linguistic_focus": "Coordinación aditiva instrumental: 'con las luces de posición y la luz de emergencia en caso de poseerse'.",
        "vocabulary_hints": [
            {"word": "luces de posición", "ru": "габаритные огни"},
            {"word": "luz de emergencia", "ru": "аварийная световая сигнализация (аварийка)"}
        ]
    },
    {
        "id": "quiz_t1_s14",
        "statement_id": "T01_S14",
        "section_num": 4,
        "question_es": "¿Cuáles son las características reglamentarias del dispositivo de preseñalización de peligro V-16?",
        "question_ru": "Каковы нормативные характеристики устройства предварительного оповещения об опасности V-16?",
        "options_es": [
            "Luz roja giratoria conectada a la toma de mechero de 12V del salpicadero.",
            "Color amarillo auto, dotado de geolocalización, alimentación autónoma (pila o batería) y colocado en la parte más alta del vehículo.",
            "Triángulo metálico reflectante situado obligatoriamente a 200 metros del coche."
        ],
        "options_ru": [
            "Красный проблесковый маячок, подключаемый к прикуривателю 12В на торпеде.",
            "Автомобильный желтый цвет, наличие геолокации, автономное питание (батарейка/аккумулятор) и установка на наивысшей части ТС.",
            "Металлический светоотражающий треугольник, выставляемый обязательно за 200 метров."
        ],
        "correct_index": 1,
        "explanation_es": "El dispositivo oficial V-16 emite destellos color amarillo auto 360º, tiene batería autónoma, envía la ubicación por geolocalización a la plataforma DGT 3.0 y se coloca en el techo sin bajar a la calzada.",
        "explanation_ru": "Новый маячок V-16: желтый/оранжевый свет, автономная батарейка, IoT-геолокация в сеть DGT 3.0, крепится на крышу рукой через окно.",
        "trap_warning": "Остерегайтесь старых маячков без геолокации: с 2026 года закон требует обязательную связь с сервером DGT.",
        "linguistic_focus": "Sintagma descriptivo técnico copulativo: 'amarillo auto, geolocalización y alimentación autónoma'.",
        "vocabulary_hints": [
            {"word": "amarillo auto", "ru": "автомобильный желтый/оранжевый свет"},
            {"word": "geolocalización", "ru": "геолокация (DGT 3.0)"},
            {"word": "alimentación autónoma", "ru": "автономное питание (батарейка)"}
        ]
    },
    {
        "id": "quiz_t1_s15",
        "statement_id": "T01_S15",
        "section_num": 4,
        "question_es": "Los equipos de asistencia mecánica y conservación de carreteras, al actuar en la vía, deben procurar...",
        "question_ru": "Бригады техпомощи и дорожно-эксплуатационных служб при работе на дороге обязаны стремиться...",
        "options_es": [
            "Cortar totalmente la autopista por defecto para mayor comodidad del operario.",
            "La menor afectación posible sobre la circulación, ocupando el mínimo de calzada y siguiendo las instrucciones de la DGT o sus agentes.",
            "Dar por finalizada su labor antes de las 18:00 horas independientemente del estado de la avería."
        ],
        "options_ru": [
            "Полностью перекрывать автомагистраль по умолчанию для удобства рабочих.",
            "Оказывать минимально возможное воздействие на движение, занимая минимум проезжей части и следуя указаниям DGT или полиции.",
            "Завершать работы строго до 18:00 независимо от состояния неисправности."
        ],
        "correct_index": 1,
        "explanation_es": "Los servicios de auxilio deben minimizar el impacto en el tráfico, ocupar el menor espacio indispensable y acatar las órdenes de los agentes de tráfico.",
        "explanation_ru": "Службы эвакуации и ремонта должны минимизировать заторы, занимать минимум места и подчиняться командам инспекторов DGT.",
        "trap_warning": "Приоритет безопасности дорожного потока — даже машины техпомощи обязаны подчиняться распоряжениям регулировщиков.",
        "linguistic_focus": "Superlativo relativo modal: 'la menor afectación posible... ocupando el mínimo posible...'",
        "vocabulary_hints": [
            {"word": "menor afectación posible", "ru": "минимально возможное негативное влияние"},
            {"word": "ocupando el mínimo", "ru": "занимая минимальное пространство"}
        ]
    },
    {
        "id": "quiz_t1_s16",
        "statement_id": "T01_S16",
        "section_num": 4,
        "question_es": "¿Cómo debe efectuarse la parada o estacionamiento de los vehículos de auxilio en carretera?",
        "question_ru": "Как должна осуществляться остановка или стоянка автомобилей аварийно-спасательных служб и техпомощи?",
        "options_es": [
            "De forma que no cree un nuevo peligro y donde cause menor obstáculo a la circulación.",
            "Siempre en el carril izquierdo para ser más visibles.",
            "En cualquier lugar sin restricciones, al tratarse de vehículos autorizados."
        ],
        "options_ru": [
            "Таким образом, чтобы не создавать новой опасности и в месте, где причиняется наименьшее препятствие для движения.",
            "Всегда на крайней левой полосе для лучшей заметности.",
            "В абсолютно любом месте без ограничений, так как это спецтранспорт."
        ],
        "correct_index": 0,
        "explanation_es": "La detención, parada o estacionamiento debe realizarse con la mayor precaución para no generar un peligro secundario y reduciendo al mínimo la molestia al tráfico.",
        "explanation_ru": "Останавливать эвакуатор или машину техпомощи нужно так, чтобы не спровоцировать новое ДТП и минимально перекрывать полосы.",
        "trap_warning": "Даже спецтранспорт не имеет права бросать автомобиль поперек дороги, если есть возможность встать безопаснее.",
        "linguistic_focus": "Subordinada final y consecutiva: 'de forma que no cree un nuevo peligro y donde cause menor obstáculo'.",
        "vocabulary_hints": [
            {"word": "no cree un nuevo peligro", "ru": "не создавало новой опасности"},
            {"word": "menor obstáculo", "ru": "наименьшее препятствие"}
        ]
    },
    {
        "id": "quiz_t1_s17",
        "statement_id": "T01_S17",
        "section_num": 5,
        "question_es": "¿Qué sanción de puntos conlleva arrojar a la vía o en sus inmediaciones objetos que puedan producir incendios (como colillas)?",
        "question_ru": "Какое снятие баллов влечет за собой выбрасывание на дорогу или прилегающую территорию предметов, способных вызвать пожар (например, окурков)?",
        "options_es": [
            "No conlleva pérdida de puntos, solo sanción económica de 80€.",
            "La pérdida de 6 puntos del permiso de conducción (además de la sanción económica grave).",
            "La pérdida de 2 puntos únicamente si el hecho ocurre durante los meses de verano."
        ],
        "options_ru": [
            "Не влечет снятия баллов, только штраф 80€.",
            "Лишение 6 штрафных баллов (помимо крупного административного штрафа).",
            "Лишение 2 баллов только в том случае, если это произошло в летние месяцы."
        ],
        "correct_index": 1,
        "explanation_es": "La Ley de Tráfico sanciona arrojar a la vía objetos que puedan provocar incendios o accidentes con la pérdida de 6 puntos y multa de 500€.",
        "explanation_ru": "Выброс окурка или легковоспламеняющихся предметов наказывается снятием 6 баллов и штрафом 500€ круглый год.",
        "trap_warning": "Топ-ловушка обновлений DGT: раньше за окурки снимали 4 балла, теперь — ровно 6 баллов!",
        "linguistic_focus": "Prohibición categórica: 'Se prohíbe arrojar... cualquier objeto que pueda dar lugar a la producción de incendios'.",
        "vocabulary_hints": [
            {"word": "producción de incendios", "ru": "возникновение пожаров"},
            {"word": "pérdida de 6 puntos", "ru": "снятие 6 баллов"}
        ]
    },
    {
        "id": "quiz_t1_s18",
        "statement_id": "T01_S18",
        "section_num": 6,
        "question_es": "¿Está permitido circular emitiendo perturbaciones electromagnéticas, ruidos o gases contaminantes?",
        "question_ru": "Разрешено ли двигаться с излучением электромагнитных помех, шума или загрязняющих газов?",
        "options_es": [
            "Sí, siempre que el vehículo tenga la ITV favorable en vigor.",
            "No podrán circular emitiendo perturbaciones, ruidos o contaminantes por encima de las limitaciones previstas en las normas.",
            "Solo se prohíbe en zonas de bajas emisiones (ZBE) de las grandes ciudades."
        ],
        "options_ru": [
            "Да, если у автомобиля действует положительный техосмотр ITV.",
            "Запрещается двигаться с выбросами помех, шума или газов сверх установленных нормативами пределов.",
            "Запрещено только в зонах с низким уровнем выбросов (ZBE) крупных городов."
        ],
        "correct_index": 1,
        "explanation_es": "Ningún vehículo puede superar los límites reglamentarios de emisión sonora, gaseosa ni electromagnética en ninguna vía pública.",
        "explanation_ru": "Запрещено превышать установленные нормы шума (в дБ) и токсичности выхлопа в любом месте дорожной сети.",
        "trap_warning": "Наличие талона ITV не дает права ездить с пробитым глушителем или дымящим мотором.",
        "linguistic_focus": "Modalidad prohibitiva con límite: 'no podrán circular emitiendo... por encima de las limitaciones'.",
        "vocabulary_hints": [
            {"word": "perturbaciones electromagnéticas", "ru": "электромагнитные помехи"},
            {"word": "por encima de las limitaciones", "ru": "сверх установленных пределов"}
        ]
    },
    {
        "id": "quiz_t1_s19",
        "statement_id": "T01_S19",
        "section_num": 6,
        "question_es": "Si un vehículo emite humos o ruidos en valores claramente superiores a los límites legales, los agentes de la autoridad podrán...",
        "question_ru": "Если автомобиль производит дым или шум в значениях, явно превышающих законные нормы, сотрудники полиции вправе...",
        "options_es": [
            "Únicamente redactar una advertencia verbal sin sanción económica.",
            "Además de aplicar la sanción que corresponda, podrán inmovilizar el vehículo.",
            "Retirar el permiso de conducir de forma definitiva en el acto."
        ],
        "options_ru": [
            "Ограничиться устным предупреждением без штрафа.",
            "Помимо наложения соответствующего штрафа, вправе задержать (обездвижить) транспортное средство.",
            "Безоговорочно аннулировать водительское удостоверение на месте."
        ],
        "correct_index": 1,
        "explanation_es": "Los agentes tienen la facultad legal no solo de multar al conductor, sino de aplicar la medida cautelar de inmovilización del vehículo.",
        "explanation_ru": "Полиция имеет право не только выписать штраф, но и немедленно задержать автомобиль (inmovilizar) до устранения неисправности.",
        "trap_warning": "Задержание ТС (inmovilización) — законная обеспечительная мера для предотвращения загрязнения или грохота.",
        "linguistic_focus": "Potestad sancionadora añadida: 'los agentes, además de aplicar la sanción, podrán inmovilizar el vehículo'.",
        "vocabulary_hints": [
            {"word": "inmovilizar el vehículo", "ru": "задержать / обездвижить автомобиль"},
            {"word": "valores superiores a los límites", "ru": "значения выше лимитов"}
        ]
    },
    {
        "id": "quiz_t1_s20",
        "statement_id": "T01_S20",
        "section_num": 6,
        "question_es": "¿Dónde y a qué vehículos está prohibido circular con el llamado 'escape libre'?",
        "question_ru": "Где и каким транспортным средствам запрещено движение с так называемым 'прямоточным выхлопом' (escape libre)?",
        "options_es": [
            "Solo a los camiones y turismos en vías urbanas.",
            "Tanto en vías públicas urbanas como interurbanas, a todos los vehículos a motor y ciclomotores.",
            "Solo a las motocicletas de gran cilindrada en autopistas."
        ],
        "options_ru": [
            "Только грузовикам и легковым автомобилям на городских улицах.",
            "Как на городских, так и на междугородных дорогах — всем моторным ТС и мопедам.",
            "Только мощным мотоциклам на автомагистралях."
        ],
        "correct_index": 1,
        "explanation_es": "Se prohíbe terminantemente la circulación con escape libre (sin silenciador de explosiones) a vehículos de motor y ciclomotores, tanto en ciudad como en carretera.",
        "explanation_ru": "Прямоток запрещен везде (в городе и на трассе) и для всех — включая мопеды (ciclomotores).",
        "trap_warning": "Внимание на слово 'ciclomotores': мопеды тоже подпадают под запрет, хотя мопед формально не 'vehículo de motor'.",
        "linguistic_focus": "Ámbito subjetivo y espacial absoluto: 'Tanto en vías urbanas como interurbanas... vehículos a motor y ciclomotores'.",
        "vocabulary_hints": [
            {"word": "escape libre", "ru": "прямоток (выхлоп без глушителя)"},
            {"word": "dispositivo silenciador", "ru": "глушитель"}
        ]
    },
    {
        "id": "quiz_t1_s21",
        "statement_id": "T01_S21",
        "section_num": 6,
        "question_es": "Al quedar detenido en el interior de un túnel por un atasco durante más de dos minutos, ¿qué debe hacer el conductor?",
        "question_ru": "Оказавшись в пробке внутри тоннеля на время более двух минут, что обязан сделать водитель?",
        "options_es": [
            "Dejar el motor encendido con las luces de largo alcance activadas.",
            "Interrumpir el funcionamiento del motor conservando encendido el alumbrado de posición.",
            "Apagar todas las luces del vehículo para ahorrar batería y mantener el motor en marcha."
        ],
        "options_ru": [
            "Оставить двигатель работающим с включенным дальним светом.",
            "Заглушить двигатель, сохранив включенными габаритные огни.",
            "Выключить все световые приборы для экономии аккумулятора, оставив мотор работать."
        ],
        "correct_index": 1,
        "explanation_es": "Si la detención en túnel supera los 2 minutos, es preceptivo apagar el motor para no acumular gases tóxicos, dejando las luces de posición puestas para ser visto.",
        "explanation_ru": "Более 2 минут в тоннеле: глушим мотор (чтобы не задохнуться угарным газом), но обязательно оставляем габариты (luces de posición).",
        "trap_warning": "Магическое число DGT: 'более 2 минут'. Не путайте габариты (posición) с полным выключением фар!",
        "linguistic_focus": "Condición cuantitativa temporal con obligación simultánea: 'superior a dos minutos... deberá interrumpir el motor, conservando encendido...'",
        "vocabulary_hints": [
            {"word": "superior a dos minutos", "ru": "более двух минут (> 2 min)"},
            {"word": "alumbrado de posición", "ru": "габаритные огни"}
        ]
    },
    {
        "id": "quiz_t1_s22",
        "statement_id": "T01_S22",
        "section_num": 6,
        "question_es": "Durante la operación de carga de combustible en el vehículo, el motor...",
        "question_ru": "Во время заправки транспортного средства топливом двигатель...",
        "options_es": [
            "Puede permanecer al ralentí si el conductor no baja del vehículo.",
            "Deberá estar obligatoriamente parado.",
            "Solo debe apagarse si se reposta gasolina, no siendo necesario con diésel."
        ],
        "options_ru": [
            "Может работать на холостом ходу, если водитель не выходит из машины.",
            "Должен быть в обязательном порядке заглушен.",
            "Нужно глушить только при заправке бензином, а дизель можно не глушить."
        ],
        "correct_index": 1,
        "explanation_es": "Durante el repostaje el motor debe estar siempre apagado, sin importar el tipo de carburante.",
        "explanation_ru": "При заправке двигатель обязан быть выключен всегда, независимо от бензина, дизеля или газа.",
        "trap_warning": "Ловушка о типе топлива: требование едино для всех видов горючего.",
        "linguistic_focus": "Mandato obligativo de estado: 'deberá estar parado'.",
        "vocabulary_hints": [
            {"word": "carga de combustible", "ru": "заправка топливом"},
            {"word": "motor parado", "ru": "заглушенный двигатель"}
        ]
    },
    {
        "id": "quiz_t1_s23",
        "statement_id": "T01_S23",
        "section_num": 6,
        "question_es": "¿Qué elementos deben estar apagados en el vehículo para que se pueda suministrar combustible en una gasolinera?",
        "question_ru": "Какие приборы и элементы должны быть выключены в автомобиле для отпуска топлива на АЗС?",
        "options_es": [
            "Únicamente el limpiaparabrisas y el aire acondicionado.",
            "El motor, las luces del vehículo, los sistemas eléctricos como la radio y los teléfonos móviles.",
            "Solo el motor, pudiendo permanecer encendidas las luces de cruce y la radio."
        ],
        "options_ru": [
            "Только стеклоочистители и кондиционер.",
            "Двигатель, фары, электрические системы (такие как радио) и мобильные телефоны.",
            "Только двигатель; ближний свет и радио можно оставить включенными."
        ],
        "correct_index": 1,
        "explanation_es": "El reglamento exige cuatro elementos apagados: motor parado, luces apagadas, sistemas eléctricos (radio) apagados y dispositivos emisores (móviles) apagados.",
        "explanation_ru": "Четыре правила АЗС: выключить двигатель, фары, радио и мобильный телефон во избежание искр и статики.",
        "trap_warning": "Частая ловушка: телефон и радио тоже должны быть выключены, а не только двигатель!",
        "linguistic_focus": "Prótasis condicional múltiple negativa: 'si no está parado el motor y apagadas las luces, radio y móviles'.",
        "vocabulary_hints": [
            {"word": "sistemas eléctricos como la radio", "ru": "электросистемы, такие как радио"},
            {"word": "dispositivos emisores (móviles)", "ru": "излучающие приборы (телефоны)"}
        ]
    },
    {
        "id": "quiz_t1_s24",
        "statement_id": "T01_S24",
        "section_num": 6,
        "question_es": "En estaciones de servicio desatendidas (en ausencia de empleados), ¿quién debe cumplir los requisitos de seguridad al repostar?",
        "question_ru": "На автоматических АЗС самообслуживания (в отсутствие работников), кто обязан соблюдать правила безопасности при заправке?",
        "options_es": [
            "La empresa propietaria de la estación mediante cámaras de control remoto.",
            "El conductor del vehículo o la persona que vaya a cargar el combustible.",
            "Quedan suspendidas las obligaciones de apagar la radio al no haber empleados presentes."
        ],
        "options_ru": [
            "Компания-владелец АЗС с помощью камер удаленного наблюдения.",
            "Водитель транспортного средства или лицо, осуществляющее заправку топлива.",
            "Требование выключать радио отменяется в связи с отсутствием персонала."
        ],
        "correct_index": 1,
        "explanation_es": "En gasolineras autoservicio, la obligación de apagar motor, luces, radio y móvil recae directamente sobre la persona que realiza la carga.",
        "explanation_ru": "При самообслуживании вся полнота ответственности переходит на самого водителя или заправляющего.",
        "trap_warning": "Отсутствие оператора не освобождает от правил пожарной безопасности.",
        "linguistic_focus": "Extensión subjetiva de la obligación: 'En ausencia de... el conductor o la persona que cargue deberá cumplir los mismos requisitos'.",
        "vocabulary_hints": [
            {"word": "en ausencia de empleados", "ru": "в отсутствие персонала (самообслуживание)"},
            {"word": "los mismos requisitos", "ru": "те же самые требования"}
        ]
    },
    {
        "id": "quiz_t1_s25",
        "statement_id": "T01_S25",
        "section_num": 7,
        "question_es": "¿En qué momento debe estar el conductor en condiciones de controlar su vehículo?",
        "question_ru": "В какой момент времени водитель обязан быть в состоянии контролировать свое транспортное средство?",
        "options_es": [
            "Únicamente cuando circule a velocidades superiores a 50 km/h o con lluvia.",
            "En todo momento, de forma ininterrumpida mientras esté al volante.",
            "Solo en intersecciones y tramos de visibilidad reducida."
        ],
        "options_ru": [
            "Только при движении со скоростью выше 50 км/ч или во время дождя.",
            "В любой момент времени, непрерывно, пока находится за рулем.",
            "Только на перекрестках и участках с ограниченным обзором."
        ],
        "correct_index": 1,
        "explanation_es": "El conductor debe estar en condiciones de controlar su vehículo 'en todo momento', sin excepciones ni lapsos de distracción.",
        "explanation_ru": "Водитель обязан контролировать машину всегда и непрерывно (en todo momento).",
        "trap_warning": "Формулировка 'en todo momento' исключает любые оправдания потерей внимания даже на прямом участке пустой дороги.",
        "linguistic_focus": "Universalidad temporal deóntica: 'deberán estar en todo momento en condiciones de controlar...'",
        "vocabulary_hints": [
            {"word": "en todo momento", "ru": "в любой момент / непрерывно"},
            {"word": "controlar su vehículo", "ru": "контролировать транспортное средство"}
        ]
    },
    {
        "id": "quiz_t1_s26",
        "statement_id": "T01_S26",
        "section_num": 7,
        "question_es": "Al aproximarse a niños, ancianos, invidentes o personas con movilidad reducida, ¿qué conducta debe adoptar el conductor?",
        "question_ru": "При приближении к детям, пожилым людям, незрячим или лицам с ограниченной подвижностью, какую тактику обязан выбрать водитель?",
        "options_es": [
            "Tocar el claxon con insistencia para que despejen rápidamente el paso.",
            "Adoptar las precauciones necesarias para la seguridad de los mismos, moderando la velocidad.",
            "Acelerar para rebasarlos cuanto antes y reducir el tiempo de exposición."
        ],
        "options_ru": [
            "Настойчиво сигналить клаксоном, чтобы они быстрее освободили дорогу.",
            "Принять необходимые меры предосторожности для их безопасности, снизив скорость.",
            "Ускориться, чтобы опередить их как можно быстрее и сократить время опасности."
        ],
        "correct_index": 1,
        "explanation_es": "Ante usuarios vulnerables (niños, ancianos, invidentes) es obligatorio extremar las precauciones y moderar la velocidad para evitar atropellos.",
        "explanation_ru": "Рядом с детьми, стариками или слепыми пешеходами водитель обязан сбавить скорость и быть готовым к неожиданным действиям пешехода.",
        "trap_warning": "Подача звукового сигнала в городе запрещена, кроме предотвращения неминуемого ДТП; пугать детей и стариков клаксоном нельзя.",
        "linguistic_focus": "Construcción temporal e intensificadora: 'Al aproximarse a otros usuarios... especialmente cuando se trate de niños, ancianos...'",
        "vocabulary_hints": [
            {"word": "invidentes", "ru": "незрячие (слепые) люди"},
            {"word": "manifiestamente impedidas", "ru": "лица с явными физическими ограничениями"}
        ]
    },
    {
        "id": "quiz_t1_s27",
        "statement_id": "T01_S27",
        "section_num": 7,
        "question_es": "¿Cuáles son las tres condiciones fundamentales que el conductor está obligado a mantener permanentemente?",
        "question_ru": "Каковы три фундаментальных условия, которые водитель обязан поддерживать непрерывно?",
        "options_es": [
            "Velocidad constante, depósito de combustible lleno y música relajante.",
            "Libertad de movimientos, campo necesario de visión y atención permanente a la conducción.",
            "Luces de largo alcance encendidas, teléfono en soporte y ventanillas bajadas."
        ],
        "options_ru": [
            "Постоянную скорость, полный бак топлива и расслабляющую музыку.",
            "Свободу движений, необходимое поле зрения и постоянное внимание к вождению.",
            "Включенный дальний свет, телефон в держателе и опущенные стекла."
        ],
        "correct_index": 1,
        "explanation_es": "La tríada reglamentaria obligatoria del conductor comprende: libertad de movimiento, campo de visión diáfano y atención permanente.",
        "explanation_ru": "Золотая триада водителя: свобода движений (удобная одежда/посадка), обзорность (чистые стекла/зеркала) и внимание к дороге.",
        "trap_warning": "Любой фактор, сковывающий руки/ноги (шлепки, объемные пуховики) или закрывающий обзор, нарушает статью 18 RGC.",
        "linguistic_focus": "Tríada nominal objetiva deóntica: 'libertad de movimiento, el campo necesario de visión y la atención permanente'.",
        "vocabulary_hints": [
            {"word": "libertad de movimiento", "ru": "свобода движений"},
            {"word": "campo necesario de visión", "ru": "необходимое поле зрения"},
            {"word": "atención permanente", "ru": "постоянное внимание"}
        ]
    },
    {
        "id": "quiz_t1_s28",
        "statement_id": "T01_S28",
        "section_num": 7,
        "question_es": "¿Qué debe vigilar el conductor respecto a la posición de los pasajeros y la colocación de animales u objetos?",
        "question_ru": "За чем обязан следить водитель в отношении посадки пассажиров и размещения животных или багажа?",
        "options_es": [
            "Solo debe vigilar al copiloto, siendo los ocupantes traseros libres de colocarse como deseen.",
            "Cuidar de mantener la posición adecuada de los pasajeros y la colocación de objetos o animales para evitar interferencias en la conducción.",
            "Que los perros viajen preferentemente sueltos en el asiento delantero para estar acompañados."
        ],
        "options_ru": [
            "Следить только за передним пассажиром; сзади пассажиры могут сидеть как угодно.",
            "Обеспечивать правильную посадку пассажиров и фиксацию предметов или животных во избежание помех в управлении.",
            "Чтобы собаки ехали непривязанными на переднем сиденье для лучшего контроля."
        ],
        "correct_index": 1,
        "explanation_es": "El conductor es responsable de que nadie adopte posturas peligrosas (como pies en el salpicadero) y de que bultos y mascotas no interfieran con los mandos.",
        "explanation_ru": "Водитель обязан следить за посадкой всех пассажиров и фиксацией животных (ремнями/сетками), исключая любые помехи рулению.",
        "trap_warning": "Пассажир с ногами на приборной панели или собака на коленях у водителя — прямое основание для штрафа.",
        "linguistic_focus": "Régimen verbal de vigilancia: 'Deberán cuidar especialmente de mantener la posición adecuada... y evitar interferencias'.",
        "vocabulary_hints": [
            {"word": "posición adecuada", "ru": "правильная посадка"},
            {"word": "evitar interferencias", "ru": "не допускать помех"}
        ]
    },
    {
        "id": "quiz_t1_s29",
        "statement_id": "T01_S29",
        "section_num": 7,
        "question_es": "¿Qué pantallas o monitores SÍ están legalmente autorizados a la vista del conductor durante la marcha?",
        "question_ru": "Какие экраны или мониторы ЗАКОННО разрешено располагать в поле зрения водителя во время движения?",
        "options_es": [
            "Cualquier pantalla siempre que reproduzca películas infantiles o retransmisiones deportivas.",
            "Monitores para visión de acceso/bajada de peatones, cámaras de maniobras traseras y dispositivos GPS.",
            "Pantallas táctiles para navegar libremente por Internet mientras no se escriba texto."
        ],
        "options_ru": [
            "Любые экраны, если они транслируют детские фильмы или спортивные матчи.",
            "Мониторы дверей посадки/высадки пешеходов, камеры заднего хода и GPS-навигаторы.",
            "Сенсорные экраны для свободного серфинга в интернете, пока не набирается текст."
        ],
        "correct_index": 1,
        "explanation_es": "Las pantallas con TV, vídeos o Internet son incompatibles con la atención y están prohibidas. Se exceptúan taxativamente: cámara de marcha atrás, visión de puertas de autobús y GPS.",
        "explanation_ru": "Разрешены только камеры маневрирования/заднего вида, контроль дверей автобуса и GPS-навигатор. Телевизоры и видео водителю запрещены.",
        "trap_warning": "GPS разрешен к просмотру, но программировать маршрут вручную во время движения категорически запрещено!",
        "linguistic_focus": "Cláusula atributiva de incompatibilidad y excepción taxativa: 'Se considera incompatible... Se exceptúan...'",
        "vocabulary_hints": [
            {"word": "cámara de maniobras traseras", "ru": "камера заднего вида / маневрирования"},
            {"word": "se exceptúan", "ru": "делаются исключения для"}
        ]
    },
    {
        "id": "quiz_t1_s30",
        "statement_id": "T01_S30",
        "section_num": 7,
        "question_es": "¿En qué única circunstancia se permite conducir utilizando cascos de audio o auriculares conectados a receptores de sonido?",
        "question_ru": "В каком единственном случае разрешается управлять ТС с использованием наушников (накладных или вкладышей)?",
        "options_es": [
            "Cuando se utilice un solo auricular para escuchar música a bajo volumen.",
            "Durante la realización de las pruebas de aptitud en circuito abierto para la obtención del permiso de conducción.",
            "En trayectos nocturnos por autopista para prevenir la somnolencia."
        ],
        "options_ru": [
            "При использовании одного наушника для тихой музыки.",
            "Во время сдачи практического экзамена на открытой трассе для получения водительских прав.",
            "В ночных поездках по автомагистрали для предотвращения сна за рулем."
        ],
        "correct_index": 1,
        "explanation_es": "Conducir con auriculares está absolutamente prohibido (incluso con uno solo). La única excepción legal es el examen práctico de moto en circuito abierto.",
        "explanation_ru": "Наушники в ушах запрещены даже в одно ухо! Единственное исключение — практический экзамен DGT (связь экзаменатора с курсантом).",
        "trap_warning": "Ловушка: 'один наушник разрешен' — это миф! Запрещены любые наушники (multa 200€ и -3 балла).",
        "linguistic_focus": "Prohibición perentoria con excepción singular: 'Queda prohibido... excepto durante la realización de las pruebas de aptitud...'",
        "vocabulary_hints": [
            {"word": "casco de audio o auricular", "ru": "накладные наушники или вкладыши"},
            {"word": "pruebas de aptitud en circuito abierto", "ru": "практический экзамен по вождению"}
        ]
    },
    {
        "id": "quiz_t1_s31",
        "statement_id": "T01_S31",
        "section_num": 7,
        "question_es": "¿Cuándo está permitido utilizar un dispositivo de telefonía móvil durante la conducción?",
        "question_ru": "Когда разрешено использовать мобильный телефон во время движения?",
        "options_es": [
            "Cuando se sujete con la mano izquierda apoyada en la ventanilla.",
            "Cuando la comunicación tenga lugar mediante un sistema de manos libres sin emplear las manos ni cascos o auriculares.",
            "Siempre que el vehículo esté detenido en la fase roja de un semáforo."
        ],
        "options_ru": [
            "Если удерживать его левой рукой, опертой на стекло двери.",
            "Когда разговор ведется через систему громкой связи (hands-free) без участия рук и без наушников.",
            "В любой момент, пока автомобиль стоит на красный сигнал светофора."
        ],
        "correct_index": 1,
        "explanation_es": "Solo es legal el manos libres integrado o altavoz, sin usar las manos ni auriculares. Sujetar el móvil con la mano, incluso en un semáforo, resta 6 puntos.",
        "explanation_ru": "Разрешен только настоящий Hands-Free без рук и без наушников. Держать телефон в руке (даже на светофоре) = потеря 6 баллов и 200€.",
        "trap_warning": "Остановка на красный свет — это часть дорожного движения (conducción), брать телефон в руки на светофоре категорически запрещено!",
        "linguistic_focus": "Subordinada modal privativa: 'excepto cuando tenga lugar sin emplear las manos ni usar cascos, auriculares'.",
        "vocabulary_hints": [
            {"word": "sin emplear las manos", "ru": "без использования рук (громкая связь)"},
            {"word": "detenido en un semáforo", "ru": "остановившийся на светофоре"}
        ]
    },
    {
        "id": "quiz_t1_s32",
        "statement_id": "T01_S32",
        "section_num": 7,
        "question_es": "¿Está permitido a los conductores de motos y ciclomotores usar intercomunicadores inalámbricos integrados en el casco?",
        "question_ru": "Разрешено ли водителям мотоциклов и мопедов использовать беспроводные интеркомы, встроенные в шлем?",
        "options_es": [
            "No, la prohibición de auriculares se aplica exactamente igual sin excepciones.",
            "Sí, se permite la utilización de dispositivos inalámbricos certificados u homologados en el casco con fines de comunicación o navegación.",
            "Solo si la motocicleta circula a menos de 45 km/h."
        ],
        "options_ru": [
            "Нет, запрет на наушники действует одинаково жестко без исключений.",
            "Да, разрешено использование сертифицированных или омологированных беспроводных устройств в шлеме для связи или навигации.",
            "Только если мотоцикл движется со скоростью менее 45 км/ч."
        ],
        "correct_index": 1,
        "explanation_es": "La reforma de la Ley de Tráfico autoriza expresamente los intercomunicadores inalámbricos homologados en cascos de moto para comunicarse o escuchar el GPS.",
        "explanation_ru": "Реформа DGT официально легализовала беспроводные гарнитуры (интеркомы) в мотошлемах при наличии омологации.",
        "trap_warning": "Устройства должны быть именно беспроводными и сертифицированными (homologados), не являясь проводами с наушниками-затычками.",
        "linguistic_focus": "Exclusión legal de prohibición: 'No se considerará dentro de la prohibición la utilización de dispositivos inalámbricos certificados...'",
        "vocabulary_hints": [
            {"word": "dispositivos inalámbricos homologados", "ru": "сертифицированные беспроводные устройства"},
            {"word": "casco de protección", "ru": "защитный мотошлем"}
        ]
    },
    {
        "id": "quiz_t1_s33",
        "statement_id": "T01_S33",
        "section_num": 7,
        "question_es": "¿Quiénes quedan expresamente exentos de la prohibición de utilizar sistemas de comunicación durante la conducción?",
        "question_ru": "Кто прямо освобожден от запрета на использование систем связи во время движения?",
        "options_es": [
            "Los taxistas y conductores de vehículos de reparto urgente en todo momento.",
            "Los agentes de la autoridad en el ejercicio de sus funciones y los vehículos de las Fuerzas Armadas en convoy.",
            "Los conductores que acrediten más de diez años de antigüedad en el permiso B."
        ],
        "options_ru": [
            "Таксисты и курьеры срочной доставки в любое время.",
            "Представители органов власти при исполнении своих обязанностей и транспорт Вооруженных Сил в колонне.",
            "Водители со стажем более 10 лет по категории B."
        ],
        "correct_index": 1,
        "explanation_es": "La ley exime únicamente a policías y fuerzas de seguridad en servicio, así como a convoyes militares con emisoras reglamentarias.",
        "explanation_ru": "Исключение сделано только для полиции/спецслужб при исполнении служебных обязанностей и военных колонн.",
        "trap_warning": "Таксисты, курьеры и дальнобойщики НЕ освобождаются от запрета и обязаны использовать hands-free.",
        "linguistic_focus": "Predicativo de exención institucional: 'Quedan exentos de dicha prohibición los agentes de la autoridad... y las Fuerzas Armadas'.",
        "vocabulary_hints": [
            {"word": "quedan exentos", "ru": "освобождаются от ответственности / исключение"},
            {"word": "ejercicio de sus funciones", "ru": "исполнение служебных обязанностей"}
        ]
    },
    {
        "id": "quiz_t1_s34",
        "statement_id": "T01_S34",
        "section_num": 7,
        "question_es": "¿Qué consecuencia legal tiene llevar en el vehículo un mecanismo de detección de radares (detector de radar)?",
        "question_ru": "Каковы правовые последствия наличия в автомобиле механизма обнаружения радаров (радар-детектора)?",
        "options_es": [
            "Es completamente legal si el aparato se encuentra apagado en la guantera.",
            "Está prohibido el mero hecho de llevarlo en el vehículo, constituyendo infracción grave con multa de 500 € y retirada de 3 puntos.",
            "Solo se sanciona si el radar detectado pertenece a la Policía Local pero no a la DGT."
        ],
        "options_ru": [
            "Это полностью законно, если прибор выключен и лежит в бардачке.",
            "Запрещен сам факт его перевозки/наличия в ТС: штраф 500€ и лишение 3 баллов (ингибиторы/глушилки — 6.000€ и 6 баллов).",
            "Штрафуется только если обнаружен радар муниципальной полиции, но не DGT."
        ],
        "correct_index": 1,
        "explanation_es": "Llevar un detector en el vehículo (aunque esté apagado) es infracción grave: 500€ y 3 puntos. Llevar un inhibidor (que interfiere la señal) es infracción muy grave: 6.000€ y 6 puntos.",
        "explanation_ru": "Запрещено даже просто ВОЗИТЬ радар-детектор (500€ и 3 балла). А глушилка-антирадар (inhibidor) — 6.000€ и 6 баллов!",
        "trap_warning": "С 2022 года наказуемо именно 'llevar' (возить/иметь в авто), полицейским больше не нужно доказывать, что он был включен.",
        "linguistic_focus": "Ampliación del verbo de conducta: 'instalar o llevar en los vehículos... Asimismo se prohíbe llevar'.",
        "vocabulary_hints": [
            {"word": "inhibidores de radares", "ru": "глушилки радаров (антирадары)"},
            {"word": "mecanismos de detección", "ru": "радар-детекторы"},
            {"word": "eludir o interferir", "ru": "уклоняться или глушить сигнал"}
        ]
    },
    {
        "id": "quiz_t1_s35",
        "statement_id": "T01_S35",
        "section_num": 7,
        "question_es": "¿Es legal utilizar mecanismos de aviso (avisadores) que informan de la posición geográfica de los radares de tráfico?",
        "question_ru": "Законно ли использовать системы оповещения (avisadores), информирующие о координатах камер контроля скорости?",
        "options_es": [
            "No, cualquier dispositivo que informe sobre radares está totalmente prohibido.",
            "Sí, quedan expresamente excluidos de la prohibición y su utilización es completamente legal.",
            "Solo es legal para vehículos comerciales y de transporte de mercancías."
        ],
        "options_ru": [
            "Нет, любые приборы, сообщающие о радарах, полностью запрещены.",
            "Да, они прямо исключены из запрета, их использование абсолютно законно.",
            "Законно только для коммерческого транспорта и грузоперевозок."
        ],
        "correct_index": 1,
        "explanation_es": "Los avisadores de radar (que usan la base de datos pública y oficial de la DGT vía satélite/GPS, como Google Maps o Waze) son 100% legales.",
        "explanation_ru": "Avisadores (предупреждалки в навигаторах по открытой базе координат DGT) полностью легальны.",
        "trap_warning": "Четкая граница DGT: Avisador (GPS база) = ЛЕГАЛЬНО. Detector (ловит частоту) = ЗАПРЕЩЕНО (-3 балла). Inhibidor (глушит радар) = ЗАПРЕЩЕНО (-6 баллов).",
        "linguistic_focus": "Exclusión expresa de permisión: 'Quedan excluidos de esta prohibición los mecanismos de aviso que informan de la posición...'",
        "vocabulary_hints": [
            {"word": "mecanismos de aviso (avisadores)", "ru": "системы оповещения о радарах по GPS"},
            {"word": "quedan excluidos", "ru": "исключаются из запрета (разрешены)"}
        ]
    },
    {
        "id": "quiz_t1_s36",
        "statement_id": "T01_S36",
        "section_num": 8,
        "question_es": "¿Cómo debe ser la visibilidad del conductor a través de la superficie acristalada del vehículo?",
        "question_ru": "Какой должна быть видимость для водителя через остекленную поверхность транспортного средства?",
        "options_es": [
            "Diáfana sobre toda la vía por la que circule, sin interferencias de láminas o adhesivos en el campo de visión.",
            "Suficiente para distinguir bultos voluminosos a menos de 20 metros.",
            "Se permite tapar el parabrisas delantero hasta un 50% con cortinillas decorativas."
        ],
        "options_ru": [
            "Кристально ясной (diáfana) по всей дороге, без помех от пленок или наклеек в поле зрения.",
            "Достаточной для распознавания крупных объектов на расстоянии менее 20 метров.",
            "Разрешается закрывать лобовое стекло декоративными шторками до 50% площади."
        ],
        "correct_index": 0,
        "explanation_es": "La visibilidad debe ser diáfana en todo el arco visual frontal y lateral delantero, sin adhesivos ni láminas que perturben la visión.",
        "explanation_ru": "Закон требует 'visibilidad diáfana' — кристально прозрачный, ничем не искаженный обзор дороги без тонировки спереди.",
        "trap_warning": "Термин 'diáfana' означает полную прозрачность и отсутствие помех (на лобовом и передних боковых стеклах).",
        "linguistic_focus": "Obligación de resultado cualitativo: 'deberá permitir, en todo caso, la visibilidad diáfana...'",
        "vocabulary_hints": [
            {"word": "superficie acristalada", "ru": "остекленная поверхность (стекла)"},
            {"word": "visibilidad diáfana", "ru": "кристально ясная/прозрачная видимость"}
        ]
    },
    {
        "id": "quiz_t1_s37",
        "statement_id": "T01_S37",
        "section_num": 8,
        "question_es": "¿Cuándo se permite circular con láminas adhesivas o cortinillas contra el sol en las ventanillas posteriores?",
        "question_ru": "Когда разрешается двигаться с тонировочными пленками или защитными шторками на задних стеклах?",
        "options_es": [
            "En cualquier vehículo, independientemente de los retrovisores que lleve.",
            "Únicamente cuando el vehículo lleve dos espejos retrovisores exteriores (izquierdo y derecho).",
            "Solo si no viajan pasajeros en los asientos traseros."
        ],
        "options_ru": [
            "На любом транспортном средстве, независимо от установленных зеркал.",
            "Исключительно тогда, когда на ТС установлены два наружных зеркала заднего вида (левое и правое).",
            "Только если на задних сиденьях нет пассажиров."
        ],
        "correct_index": 1,
        "explanation_es": "Si se instalan cortinillas o láminas traseras que anulan la visión por el espejo interior, es obligatorio disponer de los dos espejos retrovisores exteriores.",
        "explanation_ru": "Задние стекла можно тонировать или завешивать шторками ТОЛЬКО при наличии обоих наружных зеркал (левого и правого).",
        "trap_warning": "Обратите внимание: слово 'Únicamente' здесь ПРАВИЛЬНОЕ, потому что наружное правое зеркало обязательно при закрытом заднем стекле!",
        "linguistic_focus": "Permisión condicional técnica estricta: 'Únicamente se permitirá... cuando el vehículo lleve dos espejos retrovisores exteriores'.",
        "vocabulary_hints": [
            {"word": "ventanillas posteriores", "ru": "задние боковые и заднее стекло"},
            {"word": "dos espejos retrovisores exteriores", "ru": "два наружных зеркала"}
        ]
    },
    {
        "id": "quiz_t1_s38",
        "statement_id": "T01_S38",
        "section_num": 8,
        "question_es": "Para que la instalación de láminas adhesivas solares en un turismo sea legal, ¿qué requisito deben cumplir?",
        "question_ru": "Чтобы установка тонировочных пленок на легковом автомобиле была законной, какому требованию они должны соответствовать?",
        "options_es": [
            "Deben encontrarse debidamente homologadas y contar con su certificado o grabado reglamentario.",
            "Basta con que el conductor firme una declaración responsable manuscrita.",
            "Deben ser de color verde oscuro para mitigar el deslumbramiento."
        ],
        "options_ru": [
            "Они должны быть надлежащим образом омологированы (сертифицированы) и иметь маркировку или сертификат.",
            "Достаточно письменного заявления самого водителя.",
            "Они обязательно должны быть темно-зеленого цвета для уменьшения бликов."
        ],
        "correct_index": 0,
        "explanation_es": "Las láminas adhesivas deben estar homologadas para poder superar la inspección técnica ITV y circular legalmente.",
        "explanation_ru": "Пленки обязаны иметь омологацию (homologadas): специальное клеймо на стекле и сертификат мастера-установщика.",
        "trap_warning": "Самодельная тонировка без сертификата омологации — это штраф 200€ и непройденный техосмотр ITV.",
        "linguistic_focus": "Condición administrativa de homologación: 'se permitirá cuando se encuentren homologadas'.",
        "vocabulary_hints": [
            {"word": "homologadas", "ru": "омологированные / сертифицированные"},
            {"word": "láminas adhesivas", "ru": "тонировочные пленки"}
        ]
    }
]

output_dir = 'data'
quiz_file = os.path.join(output_dir, 'tema_1_quiz.json')

with open(quiz_file, 'w', encoding='utf-8') as f:
    json.dump(tema_1_quiz_questions, f, ensure_ascii=False, indent=2)

print(f"Saved {len(tema_1_quiz_questions)} quiz questions to {quiz_file}")
