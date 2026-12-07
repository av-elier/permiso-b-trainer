// Complete Generator for Tema 7: Maniobras (RSM, adelantamiento, paradas, estacionamiento, marcha atrás)
// Rules (38 statements) + Quiz Bank (38 questions) + Verification & JSON output

const fs = require('fs');
const path = require('path');

const rules = [
  {
    id: "T07_S01",
    section_num: 1,
    section_title_es: "1. Concepto de maniobra básica frente a progresión normal",
    section_title_ru: "1. Понятие базового маневра и нормального движения",
    source_text_es: "La progresión normal es el movimiento del vehículo adaptado al ritmo general de la corriente circulatoria sin alteraciones relativas de posición. Se considera maniobra básica cualquier alteración sustancial de la situación o posición del vehículo en la calzada: incorporación a la circulación, desplazamiento lateral, cambio de dirección, cambio de sentido, adelantamiento y parada o estacionamiento.",
    translation_ru: "Нормальное движение — это перемещение транспортного средства в общем потоке без изменения относительного положения. Базовым маневром считается любое существенное изменение положения или траектории ТС на проезжей части: выезд на дорогу (включение в движение), перестроение (боковое смещение), поворот, разворот, обгон, а также остановка и стоянка.",
    linguistic_breakdown: {
      syntax_pattern: "Definición canónica diferencial coordinada con enumeración taxativa de categorías reglamentarias ('Se considera maniobra básica...').",
      deontic_modality: "DEFINICIÓN NORMATIVA TAXATIVA",
      modality_marker: "es el movimiento... se considera maniobra básica",
      subject_target: "Todos los conductores que circulan por vías públicas",
      scope_categories: ["Maniobras básicas", "Progresión normal", "Reglas de circulación"],
      action_predicate: "Distinción jurídica entre el flujo ordinario en carril y las maniobras reglamentadas",
      conditions_exceptions: "La marcha atrás no constituye por sí misma una maniobra básica independiente, sino complementaria",
      legal_consequences: "Toda maniobra básica exige la aplicación preceptiva de la regla de seguridad RSM"
    },
    key_vocabulary: [
      { term: "progresión normal", pos: "sustantivo + adjetivo", translation_ru: "нормальное прямолинейное движение в потоке", note: "Движение без изменения ряда и траектории" },
      { term: "maniobra básica", pos: "sustantivo + adjetivo", translation_ru: "базовый маневр", note: "Одно из 6 строго определенных действий в ПДД Испании" },
      { term: "corriente circulatoria", pos: "sustantivo + adjetivo", translation_ru: "транспортный поток", note: "Общее движение транспортных средств" }
    ]
  },
  {
    id: "T07_S02",
    section_num: 1,
    section_title_es: "1. Regla de seguridad RSM: Retrovisor, Señal, Maniobra",
    section_title_ru: "1. Правило безопасности RSM: Зеркало, Сигнал, Маневр",
    source_text_es: "Para realizar con seguridad cualquier maniobra, los conductores deberán seguir escrupulosamente los tres pasos cronológicos de la regla de seguridad RSM: primero Retrovisor (observar el tráfico en todas direcciones por espejos y visión directa), segundo Señal (advertir con suficiente antelación la intención de maniobrar con las señales ópticas o manuales) y tercero Maniobra (ejecutarla cumpliendo la normativa específica).",
    translation_ru: "Для безопасного выполнения любого маневра водители обязаны строго соблюдать три последовательных шага правила безопасности RSM: сначала Зеркало (оценка обстановки во всех направлениях по зеркалам и прямым взглядом), затем Сигнал (заблаговременное предупреждение о намерении световыми или ручными сигналами) и в завершение Маневр (выполнение в точном соответствии с правилами).",
    linguistic_breakdown: {
      syntax_pattern: "Mandato cronológico preceptivo secuencial ('deberán seguir escrupulosamente los tres pasos... primero... segundo... tercero...').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE PROCEDIMIENTO SECUENCIAL",
      modality_marker: "deberán seguir escrupulosamente",
      subject_target: "Todo conductor que pretenda ejecutar una maniobra",
      scope_categories: ["Seguridad vial", "Procedimiento de maniobra", "Regla RSM"],
      action_predicate: "Comprobación visual previa, señalización anticipada y ejecución final reglamentaria",
      conditions_exceptions: "La señalización no otorga ningún derecho de preferencia ni exime de observar antes el retrovisor",
      legal_consequences: "Iniciar la maniobra sin observar o sin señalizar supone infracción grave (200€)"
    },
    key_vocabulary: [
      { term: "regla RSM", pos: "sigla técnica", translation_ru: "правило ЗСМ (Зеркало - Сигнал - Маневр)", note: "Золотой стандарт автошкол Испании (Retrovisor - Señal - Maniobra)" },
      { term: "antelación suficiente", pos: "sustantivo + adjetivo", translation_ru: "достаточное заблаговременное предупреждение", note: "Включение поворотника до начала смещения, а не в момент поворота руля" },
      { term: "visión directa", pos: "sustantivo + adjetivo", translation_ru: "прямой визуальный контроль", note: "Поворот головы для проверки мертвой зоны" }
    ]
  },
  {
    id: "T07_S03",
    section_num: 1,
    section_title_es: "1. Observación por espejos y control del ángulo muerto",
    section_title_ru: "1. Наблюдение по зеркалам и контроль мертвой зоны",
    source_text_es: "Antes de efectuar cualquier maniobra, el conductor deberá cerciorarse de que puede realizarla sin peligro para los demás usuarios de la vía, mediante la observación por los espejos retrovisores y, en caso necesario, mediante la observación directa girando la cabeza para cubrir el ángulo muerto no visible en los retrovisores.",
    translation_ru: "Перед выполнением любого маневра водитель обязан убедиться, что он может совершить его безопасно для других участников движения, глядя в зеркала заднего вида и, при необходимости, путем прямого наблюдения с поворотом головы для контроля слепой (мертвой) зоны, не охватываемой зеркалами.",
    linguistic_breakdown: {
      syntax_pattern: "Obligación de verificación previa exhaustiva con medio instrumental y corporal ('deberá cerciorarse... mediante observación... y girando la cabeza').",
      deontic_modality: "OBLIGACIÓN DE DILIGENCIA VISUAL ACTIVA",
      modality_marker: "deberá cerciorarse",
      subject_target: "Conductor que inicia un cambio de trayectoria",
      scope_categories: ["Ángulo muerto", "Retrovisores", "Observación"],
      action_predicate: "Comprobación combinada de espejos y giro cefálico para neutralizar zonas ciegas",
      conditions_exceptions: "Mirar únicamente por el retrovisor interior es insuficiente ante desplazamientos laterales",
      legal_consequences: "Colisión lateral por omisión de control del ángulo muerto se sanciona por conducción negligente"
    },
    key_vocabulary: [
      { term: "ángulo muerto", pos: "sustantivo + adjetivo", translation_ru: "слепая / мертвая зона", note: "Пространство вокруг машины, невидимое в зеркала" },
      { term: "cerciorarse", pos: "verbo pronominal", translation_ru: "удостовериться / убедиться лично", note: "Ключевой деонтический глагол ПДД Испании" },
      { term: "retrovisor exterior", pos: "sustantivo + adjetivo", translation_ru: "боковое наружное зеркало", note: "Обязательно для оценки дистанции до догоняющих ТС" }
    ]
  },
  {
    id: "T07_S04",
    section_num: 1,
    section_title_es: "1. Señalización óptica frente a manual y prevalencia del brazo",
    section_title_ru: "1. Световая и ручная сигнализация и приоритет сигналов рукой",
    source_text_es: "Las señales ópticas del vehículo deben mantenerse encendidas hasta que concluya la maniobra. En caso de contradicción entre las señales ópticas del vehículo y las efectuadas con el brazo por el conductor, prevalecerán las señales realizadas con el brazo, siempre que sean claramente visibles.",
    translation_ru: "Световые указатели поворота должны оставаться включенными до полного завершения маневра. В случае противоречия между световыми сигналами автомобиля и сигналами, подаваемыми рукой водителя, приоритет имеют сигналы рукой при условии, что они отчетливо видны.",
    linguistic_breakdown: {
      syntax_pattern: "Regla de vigencia temporal coordinada con cláusula jerárquica de prevalencia ('prevalecerán las señales realizadas con el brazo... siempre que sean claramente visibles').",
      deontic_modality: "OBLIGACIÓN DE CONTINUIDAD Y JERARQUÍA DE SEÑALIZACIÓN",
      modality_marker: "deben mantenerse, prevalecerán",
      subject_target: "Conductores que emiten señales de maniobra",
      scope_categories: ["Señales del brazo", "Intermitentes", "Jerarquía de señales"],
      action_predicate: "Mantenimiento de la señal luminosa y primacía de la señal manual en caso de discrepancia",
      conditions_exceptions: "La señal del brazo debe ser perceptible y clara; de lo contrario no tiene eficacia jurídica",
      legal_consequences: "Apagar el intermitente antes de finalizar la maniobra genera confusión e infracción de tráfico"
    },
    key_vocabulary: [
      { term: "prevalecer", pos: "verbo intransitivo", translation_ru: "иметь преимущество / преобладать", note: "Юридический термин главенства одной нормы/сигнала над другой" },
      { term: "señales con el brazo", pos: "sustantivo + locución", translation_ru: "сигналы рукой", note: "Горизонтальная рука = налево, согнутая вверх = направо" },
      { term: "contradicción", pos: "sustantivo femenino", translation_ru: "противоречие / расхождение", note: "Несовпадение поворотника и жеста рукой" }
    ]
  },
  {
    id: "T07_S05",
    section_num: 2,
    section_title_es: "2. Incorporación desde inmuebles o caminos exclusivamente privados",
    section_title_ru: "2. Выезд с прилегающей территории или частных дорог",
    source_text_es: "Siempre que un conductor pretenda incorporarse a una vía de uso público saliendo de una propiedad colindante, garaje o camino exclusivamente privado, deberá cerciorarse previamente de que puede hacerlo sin peligro para nadie, circulando a una velocidad que le permita detenerse en el acto y cediendo el paso a todos los vehículos que transiten por aquélla, cualquiera que sea el sentido en que lo hagan.",
    translation_ru: "Водитель, намеревающийся выехать на дорогу общего пользования с прилегающей территории, из гаража или с сугубо частной дороги, обязан предварительно убедиться в безопасности маневра, двигаясь со скоростью, позволяющей немедленно остановиться, и уступая дорогу всем транспортным средствам, движущимся по ней, независимо от направления их движения.",
    linguistic_breakdown: {
      syntax_pattern: "Condición universal prescriptiva de cesión absoluta de paso ('deberá cerciorarse... cediendo el paso a todos... cualquiera que sea el sentido').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE CESIÓN GENERAL Y VELOCIDAD DE CONTENCIÓN",
      modality_marker: "deberá cerciorarse, cediendo el paso a todos",
      subject_target: "Conductor que accede a la vía pública desde propiedad o camino privado",
      scope_categories: ["Incorporación", "Caminos privados", "Prioridad"],
      action_predicate: "Aproximación ultra-lenta con detención preventiva y cesión a ambos sentidos de circulación",
      conditions_exceptions: "La regla de preferencia de la derecha NO se aplica a favor de quienes salen de un camino privado",
      legal_consequences: "Provocar una colisión al salir de un garaje o camino privado atribuye responsabilidad culpable plena"
    },
    key_vocabulary: [
      { term: "camino exclusivamente privado", pos: "sustantivo + locución", translation_ru: "сугубо частная дорога", note: "Выезд с нее никогда не дает помехи справа" },
      { term: "propiedad colindante", pos: "sustantivo + adjetivo", translation_ru: "прилегающая территория / владение", note: "Дворы, паркинги, автозаправки" },
      { term: "detenerse en el acto", pos: "locución verbal", translation_ru: "немедленно остановиться на месте", note: "Минимальная скорость полного контроля" }
    ]
  },
  {
    id: "T07_S06",
    section_num: 2,
    section_title_es: "2. Carril de aceleración: Comprobación al inicio y detención preventiva",
    section_title_ru: "2. Полоса разгона: Проверка в начале и превентивная остановка",
    source_text_es: "En vías dotadas de carril de aceleración, el conductor de un vehículo que pretenda utilizarlo para incorporarse a la calzada deberá cerciorarse al principio de dicho carril de que puede hacerlo sin peligro, teniendo en cuenta la posición y velocidad de los demás usuarios e incluso deteniéndose al inicio del mismo si fuera necesario, para luego acelerar y alcanzar la velocidad adecuada al final del carril.",
    translation_ru: "На дорогах, оборудованных полосой разгона, водитель обязан оценить дорожную обстановку в самом начале этой полосы, учитывая положение и скорость других участников движения, и при необходимости остановиться именно в начале полосы разгона, чтобы затем набрать достаточную скорость и влиться в поток в конце полосы.",
    linguistic_breakdown: {
      syntax_pattern: "Estructura prescriptiva locativa estricta con antítesis operativa ('deberá cerciorarse al principio... deteniéndose al inicio... para luego acelerar... al final').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE GESTIÓN TÉCNICA DEL ESPACIO",
      modality_marker: "deberá cerciorarse al principio, deteniéndose al inicio si fuera necesario",
      subject_target: "Conductor que utiliza un carril de aceleración",
      scope_categories: ["Carril de aceleración", "Autopistas", "Incorporación"],
      action_predicate: "Verificación en el punto cero, detención temprana si no hay hueco y aceleración progresiva",
      conditions_exceptions: "Jamás debe detenerse al final del carril de aceleración, pues anularía la capacidad de alcanzar la velocidad de la vía",
      legal_consequences: "Detenerse al final del carril genera grave peligro de colisión por alcance en vía rápida"
    },
    key_vocabulary: [
      { term: "carril de aceleración", pos: "sustantivo + locución", translation_ru: "полоса разгона", note: "Специальная полоса для набора скорости автомагистрали" },
      { term: "al principio del carril", pos: "locución adverbial", translation_ru: "в начале полосы", note: "Единственное правильное место для возможной остановки при отсутствии окна в потоке" },
      { term: "alcanzar velocidad adecuada", pos: "locución verbal", translation_ru: "набрать соответствующую скорость", note: "Сравнять скорость с основным потоком перед перестроением" }
    ]
  },
  {
    id: "T07_S07",
    section_num: 2,
    section_title_es: "2. Cooperación obligatoria y transporte colectivo en poblado",
    section_title_ru: "2. Обязанность содействия выезду автобусов в населенном пункте",
    source_text_es: "Con independencia de la obligación de quien se incorpora de ceder el paso, los demás conductores deberán facilitar en la medida de lo posible dicha maniobra. En los poblados, los conductores deberán desplazarse lateralmente siempre que sea posible o reducir su velocidad, llegando a detenerse si fuera preciso, para que los vehículos de transporte colectivo de viajeros puedan incorporarse desde sus paradas señalizadas.",
    translation_ru: "Независимо от обязанности выезжающего водителя уступать дорогу, остальные водители обязаны по мере возможности содействовать маневру. В населенных пунктах водители обязаны перестроиться в соседний ряд, если это возможно, или снизить скорость вплоть до полной остановки, чтобы позволить маршрутным автобусам выехать с обозначенных остановок.",
    linguistic_breakdown: {
      syntax_pattern: "Obligación de solidaridad vial agravada en entorno urbano hacia el servicio público ('deberán desplazarse... o reducir... llegando a detenerse si fuera preciso').",
      deontic_modality: "OBLIGACIÓN LEGAL DE COOPERACIÓN Y FACILITACIÓN ACTIVA",
      modality_marker: "deberán facilitar, deberán desplazarse... llegando a detenerse",
      subject_target: "Conductores que circulan por poblado junto a paradas de autobús",
      scope_categories: ["Transporte colectivo", "Autobuses", "Cooperación vial"],
      action_predicate: "Facilitación activa del reinicio de marcha del transporte urbano",
      conditions_exceptions: "El conductor del autobús no queda exento de señalizar y cerciorarse de no provocar frenadas imprevistas",
      legal_consequences: "Acelerar intencionadamente para impedir la salida del autobús en poblado constituye infracción"
    },
    key_vocabulary: [
      { term: "transporte colectivo de viajeros", pos: "sustantivo + locución", translation_ru: "общественный пассажирский транспорт", note: "Городские рейсовые автобусы" },
      { term: "parada señalizada", pos: "sustantivo + adjetivo", translation_ru: "обозначенная остановка", note: "Знак V-9 или разметка зигзаг" },
      { term: "facilitar la maniobra", pos: "locución verbal", translation_ru: "содействовать выполнению маневра", note: "Освободить полосу или притормозить" }
    ]
  },
  {
    id: "T07_S08",
    section_num: 3,
    section_title_es: "3. Desplazamiento lateral y preferencia del carril ocupado",
    section_title_ru: "3. Боковое смещение (перестроение) и приоритет занятой полосы",
    source_text_es: "Existe desplazamiento lateral cuando un vehículo invade o rebasa las marcas longitudinales que delimitan los carriles. Todo conductor que efectúe un desplazamiento lateral deberá advertirlo con la necesaria antelación mediante los indicadores luminosos y ceder siempre el paso a los vehículos que ya circulan por el carril que pretende ocupar.",
    translation_ru: "Боковое смещение (перестроение) имеет место, когда автомобиль пересекает или наезжает на продольную разметку, разделяющую полосы. Любой водитель, совершающий перестроение, обязан заблаговременно включить указатели поворота и всегда уступать дорогу транспортным средствам, уже движущимся по полосе, которую он намерен занять.",
    linguistic_breakdown: {
      syntax_pattern: "Definición fáctica seguida de mandato de preaviso y principio jurídico de servidumbre ('deberá advertirlo... y ceder siempre el paso a los que ya circulan').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE NO INJERENCIA Y SEÑALIZACIÓN",
      modality_marker: "deberá advertirlo, ceder siempre el paso",
      subject_target: "Conductor que cambia de carril",
      scope_categories: ["Desplazamiento lateral", "Cambio de carril", "Prioridad"],
      action_predicate: "Señalización previa y subordinación absoluta al tráfico preexistente del carril receptor",
      conditions_exceptions: "La señal óptica no confiere derecho a invadir el carril; si hay vehículos en él, se debe esperar",
      legal_consequences: "Cortar la trayectoria en un cambio de carril se sanciona con multa de 200€"
    },
    key_vocabulary: [
      { term: "desplazamiento lateral", pos: "sustantivo + adjetivo", translation_ru: "боковое смещение / перестроение", note: "Смена полосы движения" },
      { term: "carril que pretende ocupar", pos: "sustantivo + locución", translation_ru: "полоса, которую намеревается занять", note: "Полоса с приоритетом движущихся по ней ТС" },
      { term: "marcas longitudinales", pos: "sustantivo + adjetivo", translation_ru: "продольная дорожная разметка", note: "Линии разметки полос" }
    ]
  },
  {
    id: "T07_S09",
    section_num: 4,
    section_title_es: "4. Cambio de dirección a la derecha: Ceñirse al borde derecho",
    section_title_ru: "4. Поворот направо: Прижатие к правому краю проезжей части",
    source_text_es: "Para cambiar de dirección a la derecha, el conductor advertirá su propósito con suficiente antelación y situará su vehículo lo más ceñido posible al borde derecho de la calzada, ejecutando la maniobra en el menor espacio y tiempo posibles.",
    translation_ru: "Для поворота направо водитель обязан заблаговременно подать соответствующий сигнал и занять положение как можно ближе к правому краю проезжей части, выполняя маневр по кратчайшей траектории за минимальное время.",
    linguistic_breakdown: {
      syntax_pattern: "Prescripción de posicionamiento geométrico extremo y economía temporal ('situará su vehículo lo más ceñido posible al borde derecho... en el menor espacio y tiempo').",
      deontic_modality: "OBLIGACIÓN DE POSICIONAMIENTO GEOMÉTRICO PREVENTIVO",
      modality_marker: "advertirá su propósito, situará lo más ceñido posible",
      subject_target: "Conductor que realiza un giro a la derecha",
      scope_categories: ["Cambio de dirección", "Giro a la derecha", "Posicionamiento"],
      action_predicate: "Alineación estricta con el margen derecho para no dejar huecos peligrosos a ciclistas o motos",
      conditions_exceptions: "Salvo que las dimensiones del vehículo o la vía impidan efectuar el giro sin abrirse ligeramente",
      legal_consequences: "Girar a la derecha desde un carril central o izquierdo constituye infracción grave"
    },
    key_vocabulary: [
      { term: "ceñirse al borde", pos: "locución verbal", translation_ru: "прижаться к краю дороги", note: "Занять крайнее правое положение без зазора" },
      { term: "cambio de dirección", pos: "sustantivo + locución", translation_ru: "изменение направления движения (поворот)", note: "Поворот направо или налево на другую улицу" },
      { term: "menor espacio y tiempo", pos: "locución adjetiva", translation_ru: "минимальное пространство и время", note: "Компактная траектория без задержки потока" }
    ]
  },
  {
    id: "T07_S10",
    section_num: 4,
    section_title_es: "4. Cambio de dirección a la izquierda: Sentido único vs Doble sentido",
    section_title_ru: "4. Поворот налево: Одностороннее движение против двухстороннего",
    source_text_es: "Para cambiar de dirección a la izquierda, si la calzada es de sentido único, el conductor deberá situar el vehículo lo más ceñido posible al borde izquierdo; si la calzada es de doble sentido de circulación, deberá situarlo junto al eje de la calzada o a la marca longitudinal de separación de sentidos, sin invadir nunca la zona destinada al sentido contrario.",
    translation_ru: "Для поворота налево на дороге с односторонним движением водитель обязан занять положение как можно ближе к левому краю проезжей части; если дорога двухсторонняя, он обязан занять положение у осевой линии или продольной разметки разделения потоков, категорически не выезжая на полосу встречного движения.",
    linguistic_breakdown: {
      syntax_pattern: "Estructura disyuntiva condicional según el régimen de circulación ('si es de sentido único, deberá... al borde izquierdo; si es de doble sentido, deberá... junto al eje... sin invadir nunca').",
      deontic_modality: "OBLIGACIÓN DISYUNTIVA ESTRICTA Y PROHIBICIÓN ABSOLUTA DE INVASIÓN FRONTAL",
      modality_marker: "deberá situar, sin invadir nunca",
      subject_target: "Conductor que gira a la izquierda",
      scope_categories: ["Giro a la izquierda", "Doble sentido", "Sentido único"],
      action_predicate: "Ocupación del borde izquierdo en sentido único o de la mediana/eje divisorio en doble sentido",
      conditions_exceptions: "En doble sentido está terminantemente prohibido ceñirse al borde izquierdo de la vía",
      legal_consequences: "Invadir el sentido contrario antes de iniciar el giro se tipifica como conducción temeraria"
    },
    key_vocabulary: [
      { term: "eje de la calzada", pos: "sustantivo + locución", translation_ru: "осевая линия проезжей части", note: "Геометрический центр дороги при отсутствии разметки" },
      { term: "calzada de sentido único", pos: "sustantivo + locución", translation_ru: "дорога с односторонним движением", note: "Поворот налево выполняется строго с крайнего левого края" },
      { term: "sin invadir el sentido contrario", pos: "locución prepositiva", translation_ru: "категорически не выезжая на встречную полосу", note: "Абсолютный запрет срезания угла" }
    ]
  },
  {
    id: "T07_S11",
    section_num: 4,
    section_title_es: "4. Giro a la izquierda en vías de tres carriles y doble sentido",
    section_title_ru: "4. Поворот налево на трехполосных дорогах с двухсторонним движением",
    source_text_es: "En calzadas con doble sentido de circulación y tres carriles separados por líneas longitudinales discontinuas, para efectuar un cambio de dirección a la izquierda el conductor deberá colocarse obligatoriamente en el carril central con la antelación necesaria. Queda totalmente prohibido ocupar el carril situado más a la izquierda.",
    translation_ru: "На дорогах с двухсторонним движением и тремя полосами, разделенными прерывистыми линиями, для поворота налево водитель обязан заблаговременно перестроиться в центральную полосу. Выезжать на крайнюю левую полосу категорически запрещено при любых обстоятельствах.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato de posicionamiento en carril compartido coordinado con interdicción absoluta del carril opuesto ('deberá colocarse obligatoriamente en el carril central... Queda totalmente prohibido ocupar el carril más a la izquierda').",
      deontic_modality: "OBLIGACIÓN DE CARRILL CENTRAL Y PROHIBICIÓN TOTAL DE CARRIL EXTREMO",
      modality_marker: "deberá colocarse obligatoriamente, queda totalmente prohibido",
      subject_target: "Conductor en vía de 3 carriles con doble sentido discontinuo",
      scope_categories: ["Tres carriles", "Carril central", "Giro a la izquierda"],
      action_predicate: "Uso exclusivo del carril intermedio para giros a la izquierda y adelantamientos",
      conditions_exceptions: "El carril de la izquierda extrema pertenece exclusivamente al tráfico en sentido opuesto",
      legal_consequences: "Circular por el carril izquierdo en vías de 3 carriles acarrea retirada de 4 puntos y 200€ de multa"
    },
    key_vocabulary: [
      { term: "carril central", pos: "sustantivo + adjetivo", translation_ru: "центральная (средняя) полоса", note: "Используется обоими направлениями только для обгона и поворота налево" },
      { term: "marcas discontinuas", pos: "sustantivo + adjetivo", translation_ru: "прерывистая продольная разметка", note: "Позволяет заезжать на среднюю полосу при ее свободе" },
      { term: "carril más a la izquierda", pos: "sustantivo + locución", translation_ru: "крайняя левая полоса", note: "Встречная полоса — въезд на нее смертельно опасен и запрещен" }
    ]
  },
  {
    id: "T07_S12",
    section_num: 4,
    section_title_es: "4. Giro a la izquierda de ciclos y ciclomotores en vías interurbanas",
    section_title_ru: "4. Поворот налево для велосипедов и мопедов за городом",
    source_text_es: "En vías interurbanas, los conductores de ciclos y ciclomotores de dos ruedas, si no existe un carril especialmente acondicionado para efectuar el giro a la izquierda, deberán situarse a la derecha, fuera de la calzada en el arcén siempre que sea posible, e iniciar el giro desde ese lugar tras verificar que no se aproximan vehículos por ningún sentido.",
    translation_ru: "На загородных дорогах водители двухколесных велосипедов и мопедов при отсутствии специально обустроенной полосы для поворота налево обязаны сместиться вправо, съехать на обочину за пределы проезжей части, если это возможно, и начинать поворот оттуда, убедившись в отсутствии помех с обоих направлений.",
    linguistic_breakdown: {
      syntax_pattern: "Condicional regulatoria de seguridad pasiva para usuarios vulnerables ('si no existe carril acondicionado, deberán situarse a la derecha, fuera de la calzada... e iniciarlo desde ese lugar').",
      deontic_modality: "OBLIGACIÓN PROTECTORA DE TRAYECTORIA EXTERIOR",
      modality_marker: "deberán situarse a la derecha, fuera de la calzada",
      subject_target: "Ciclistas y conductores de ciclomotores en carreteras convencionales",
      scope_categories: ["Ciclos", "Ciclomotores", "Giro interurbano"],
      action_predicate: "Ejecución del cruce transversal desde el arcén derecho y no desde el centro de la calzada",
      conditions_exceptions: "Solo podrán utilizar el centro si existe carril de espera especialmente señalizado y acondicionado",
      legal_consequences: "Detenerse en medio de una carretera convencional sobre un ciclo genera grave riesgo de alcance"
    },
    key_vocabulary: [
      { term: "carril acondicionado para el giro", pos: "sustantivo + locución", translation_ru: "специально обустроенная полоса для поворота", note: "Карман для левого поворота" },
      { term: "fuera de la calzada", pos: "locución adverbial", translation_ru: "за пределами проезжей части (на обочине)", note: "Безопасное место ожидания для велосипедов" },
      { term: "ciclos y ciclomotores", pos: "sustantivo coordinado", translation_ru: "велосипеды и мопеды", note: "Транспортные средства с особым режимом маневрирования на трассе" }
    ]
  },
  {
    id: "T07_S13",
    section_num: 4,
    section_title_es: "4. Intersecciones y centro del cruce: Dejar el centro a la izquierda",
    section_title_ru: "4. Перекрестки и центр пересечения: Оставлять центр слева",
    source_text_es: "Al realizar un cambio de dirección a la izquierda en una intersección que no esté acondicionada o señalizada de forma específica, el conductor dejará a la izquierda el centro de la intersección, cruzándose por detrás de los vehículos que pretendan girar a la izquierda en sentido opuesto.",
    translation_ru: "При выполнении поворота налево на перекрестке, не имеющем специальной разметки или знаков, водитель обязан оставлять центр перекрестка слева от себя, разъезжаясь со встречными автомобилями, также поворачивающими налево, за их задней частью (бортами).",
    linguistic_breakdown: {
      syntax_pattern: "Prescripción de trayectoria de cruce geométrico canónico ('dejará a la izquierda el centro de la intersección, cruzándose por detrás').",
      deontic_modality: "OBLIGACIÓN GEOMÉTRICA DE TRAYECTORIA DE GIRO",
      modality_marker: "dejará a la izquierda el centro",
      subject_target: "Conductores que realizan giros opuestos a la izquierda",
      scope_categories: ["Centro de intersección", "Giro a la izquierda", "Cruce"],
      action_predicate: "Paso por detrás del vehículo que gira en sentido contrario para mantener visibilidad cruzada",
      conditions_exceptions: "Salvo que la intersección esté acondicionada o señalizada expresamente para dejarse el centro a la derecha",
      legal_consequences: "Girar cortando la trayectoria por delante crea puntos ciegos mutuos y riesgo de colisión"
    },
    key_vocabulary: [
      { term: "centro de la intersección", pos: "sustantivo + locución", translation_ru: "центр перекрестка", note: "Геометрическая точка пересечения осей дорог" },
      { term: "cruzarse por detrás", pos: "locución verbal", translation_ru: "разъезжаться правыми бортами / за кормой", note: "Классическое правило разъезда при левом повороте" },
      { term: "intersección acondicionada", pos: "sustantivo + adjetivo", translation_ru: "специально обустроенный перекресток", note: "Перекресток с разметкой направляющих полос" }
    ]
  },
  {
    id: "T07_S14",
    section_num: 5,
    section_title_es: "5. Cambio de sentido de la marcha: Elección de lugar y uso del arcén",
    section_title_ru: "5. Разворот: Выбор места и использование обочины при помехе сзади",
    source_text_es: "El conductor que pretenda invertir el sentido de su marcha deberá elegir un lugar idóneo para efectuar la maniobra sin poner en peligro ni obstaculizar a otros usuarios. Si su permanencia en la calzada esperando para realizar el cambio de sentido impide la marcha de los vehículos que le siguen, deberá salir de la calzada por el lado derecho hacia el arcén hasta que las condiciones le permitan realizarlo.",
    translation_ru: "Водитель, намеревающийся выполнить разворот, обязан выбрать подходящее место для маневра, не создавая опасности или помех другим участникам движения. Если его нахождение на проезжей части в ожидании разворота задерживает попутные автомобили, он обязан съехать на правую обочину и ждать там, пока обстановка не позволит безопасно развернуться.",
    linguistic_breakdown: {
      syntax_pattern: "Condicional subordinada de desvío obligatorio por entorpecimiento ('Si su permanencia... impide la marcha de los que le siguen, deberá salir... hacia el arcén').",
      deontic_modality: "OBLIGACIÓN DE NO RETENCIÓN Y DESVÍO AL ARCÉN",
      modality_marker: "deberá elegir, deberá salir de la calzada por el lado derecho",
      subject_target: "Conductor que pretende dar la vuelta (cambio de sentido)",
      scope_categories: ["Cambio de sentido", "Uso del arcén", "Fluidez del tráfico"],
      action_predicate: "Evacuación de la calzada activa hacia el margen derecho si se genera cola trasera",
      conditions_exceptions: "Está prohibido permanecer detenido en medio del carril bloqueando a los vehículos que van detrás",
      legal_consequences: "Provocar una retención en carretera por un cambio de sentido indebido acarrea sanción por obstrucción"
    },
    key_vocabulary: [
      { term: "cambio de sentido", pos: "sustantivo + locución", translation_ru: "разворот (смена направления на 180 градусов)", note: "Движение в противоположную сторону по той же дороге" },
      { term: "invertir el sentido de la marcha", pos: "locución verbal", translation_ru: "развернуться в обратную сторону", note: "Синоним cambio de sentido" },
      { term: "salir al arcén derecho", pos: "locución verbal", translation_ru: "съехать на правую обочину", note: "Обязанность при задержке попутного потока" }
    ]
  },
  {
    id: "T07_S15",
    section_num: 5,
    section_title_es: "5. Prohibición general de cambio de sentido",
    section_title_ru: "5. Общий запрет на выполнение разворота",
    source_text_es: "Se prohíbe efectuar el cambio de sentido en túneles, pasos inferiores y tramos afectados por la señal túnel, en pasos a nivel, pasos para ciclistas y pasos de peatones, en curvas y cambios de rasante de visibilidad reducida, en autopistas y autovías salvo en los lugares específicamente habilitados, y en todos aquellos tramos de vía donde esté prohibido el adelantamiento, salvo que esté expresamente autorizado.",
    translation_ru: "Запрещается выполнять разворот в тоннелях, подземных переходах и на участках под знаком «Тоннель», на железнодорожных переездах, переходах для пешеходов и велосипедистов, на опасных поворотах и переломах продольного профиля дороги с ограниченной видимостью, на автомагистралях и автострадах (кроме специально обустроенных мест), а также на всех участках дороги, где запрещен обгон, за исключением случаев, когда разворот прямо разрешен знаками.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción categórica con catálogo exhaustivo de lugares protegidos y cláusula refleja de adelantamiento ('Se prohíbe... y en todos aquellos tramos donde esté prohibido el adelantamiento').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE MANIOBRA EN ZONAS DE RIESGO",
      modality_marker: "se prohíbe efectuar el cambio de sentido",
      subject_target: "Todos los conductores",
      scope_categories: ["Prohibición de cambio de sentido", "Túneles", "Zonas peligrosas"],
      action_predicate: "Inhibición absoluta de la maniobra de 180º en zonas sin visibilidad o de alta velocidad",
      conditions_exceptions: "Solo cabe en autopistas mediante pasos a distinto nivel específicamente construidos y señalizados",
      legal_consequences: "Realizar un cambio de sentido en un túnel o curva sin visibilidad es infracción muy grave (500€ y 6 puntos)"
    },
    key_vocabulary: [
      { term: "paso a nivel", pos: "sustantivo + locución", translation_ru: "железнодорожный переезд", note: "Разворот на переезде строго запрещен" },
      { term: "donde esté prohibido adelantar", pos: "locución condicional", translation_ru: "там, где запрещен обгон", note: "Золотое правило: запрет обгона влечет запрет разворота" },
      { term: "lugares habilitados al efecto", pos: "locución sustantiva", translation_ru: "специально обустроенные места", note: "Развязки для разворота на автомагистралях" }
    ]
  },
  {
    id: "T07_S16",
    section_num: 6,
    section_title_es: "6. Marcha atrás: Prohibición general y dos excepciones tasadas",
    section_title_ru: "6. Задний ход: Общий запрет и два исключительных случая",
    source_text_es: "Como norma general se prohíbe circular marcha atrás. Por excepción, se permite únicamente en dos supuestos: cuando no sea posible marchar hacia adelante ni cambiar de dirección o sentido de la marcha (fondo de saco sin salida), o como maniobra complementaria de la parada, el estacionamiento o la incorporación a la circulación.",
    translation_ru: "Как общее правило, движение задним ходом запрещено. В виде исключения оно разрешается только в двух случаях: когда невозможно двигаться вперед, повернуть или развернуться (тупик без выхода), либо в качестве маневра, дополняющего остановку, стоянку или выезд на проезжую часть.",
    linguistic_breakdown: {
      syntax_pattern: "Regla prohibitiva general con delimitación binaria cerrada de supuestos excepcionales ('Como norma general se prohíbe... Por excepción, se permite únicamente en dos supuestos...').",
      deontic_modality: "PROHIBICIÓN GENERAL CON EXCEPCIÓN TAXATIVA BINARIA",
      modality_marker: "se prohíbe, por excepción se permite únicamente",
      subject_target: "Todos los conductores de vehículos a motor y ciclomotores",
      scope_categories: ["Marcha atrás", "Maniobra complementaria", "Prohibiciones"],
      action_predicate: "Restricción absoluta del avance retrógrado a necesidades insalvables de circulación o aparcamiento",
      conditions_exceptions: "Prohibido retroceder por haberse equivocado de calle o por comodidad si se puede avanzar de frente",
      legal_consequences: "Circular marcha atrás de forma injustificada en vía pública se sanciona con multa de 200€"
    },
    key_vocabulary: [
      { term: "marcha atrás", pos: "sustantivo femenino", translation_ru: "движение задним ходом", note: "Не самостоятельный базовый маневр, а исключительный ресурс" },
      { term: "maniobra complementaria", pos: "sustantivo + adjetivo", translation_ru: "дополнительный вспомогательный маневр", note: "Только для парковки или выезда" },
      { term: "fondo de saco", pos: "locución sustantiva", translation_ru: "тупик / тупиковая улица", note: "Улица без сквозного проезда" }
    ]
  },
  {
    id: "T07_S17",
    section_num: 6,
    section_title_es: "6. Marcha atrás en calle sin salida: Sin limitación de recorrido e invasión de cruce",
    section_title_ru: "6. Задний ход в тупике: Без ограничения расстояния и с заездом на перекресток",
    source_text_es: "Cuando no sea posible marchar hacia adelante ni cambiar de dirección o sentido de la marcha, la maniobra de marcha atrás podrá efectuarse con el recorrido indispensable para salir de la vía, no existiendo en este caso limitación de distancia e incluso pudiendo invadir un cruce de vías si fuera estrictamente necesario.",
    translation_ru: "Когда невозможно двигаться вперед, повернуть или развернуться, движение задним ходом разрешается на минимально необходимое для выезда расстояние, при этом ограничение по метражу отсутствует, и даже разрешается заезжать на перекресток, если это строго необходимо.",
    linguistic_breakdown: {
      syntax_pattern: "Permisión excepcional por causa de imposibilidad material sin limitación métrica ('podrá efectuarse con el recorrido indispensable... no existiendo limitación... e incluso pudiendo invadir un cruce').",
      deontic_modality: "PERMISIÓN EXCEPCIONAL EXTENDIDA POR IMPOSIBILIDAD",
      modality_marker: "podrá efectuarse, no existiendo limitación, pudiendo invadir",
      subject_target: "Vehículo bloqueado en callejón o vía sin salida",
      scope_categories: ["Calle sin salida", "Marcha atrás", "Cruce de vías"],
      action_predicate: "Retroceso libre de límite de metros con máxima cautela hasta alcanzar una vía de escape",
      conditions_exceptions: "Solo aplica cuando sea absolutamente inviable cualquier otra maniobra hacia adelante",
      legal_consequences: "Debe realizarse con auxilio de señales de otra persona si la visibilidad es nula"
    },
    key_vocabulary: [
      { term: "recorrido indispensable", pos: "sustantivo + adjetivo", translation_ru: "минимально необходимое расстояние", note: "Ровно столько, сколько нужно для выезда из ловушки" },
      { term: "sin limitación de distancia", pos: "locución adverbial", translation_ru: "без ограничения по дистанции", note: "Лимит в 15 метров здесь НЕ действует" },
      { term: "invadir un cruce de vías", pos: "locución verbal", translation_ru: "выезжать задом на перекресток", note: "Разрешено исключительно при выезде из тупика при невозможности иного пути" }
    ]
  },
  {
    id: "T07_S18",
    section_num: 6,
    section_title_es: "6. Marcha atrás complementaria: Máximo 15 metros y prohibido invadir cruce",
    section_title_ru: "6. Вспомогательный задний ход: Максимум 15 метров и запрет заезда на перекресток",
    source_text_es: "Cuando la marcha atrás se efectúe como maniobra complementaria de la parada, el estacionamiento o la incorporación a la circulación, el recorrido hacia atrás no podrá ser superior a 15 metros ni invadir en ningún caso una intersección o cruce de vías.",
    translation_ru: "Когда движение задним ходом выполняется в качестве вспомогательного маневра при остановке, стоянке или выезде на проезжую часть, пройденное назад расстояние не должно превышать 15 метров, и ни в коем случае нельзя заезжать на перекресток.",
    linguistic_breakdown: {
      syntax_pattern: "Doble limitación taxativa métrica y geométrica ('no podrá ser superior a 15 metros ni invadir en ningún caso una intersección').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE EXCESO MÉTRICO Y GEOMÉTRICO",
      modality_marker: "no podrá ser superior a 15 metros, ni invadir en ningún caso",
      subject_target: "Conductor que aparca o se incorpora usando la marcha atrás",
      scope_categories: ["Estacionamiento", "Límite 15 metros", "Prohibición de cruce"],
      action_predicate: "Contención del retroceso a un máximo de quince metros lineales sin pisar cruces",
      conditions_exceptions: "Superar los 15 metros o invadir un cruce para aparcar invalida la legalidad de la maniobra",
      legal_consequences: "Infracción grave por maniobra indebida de marcha atrás (200€)"
    },
    key_vocabulary: [
      { term: "recorrido máximo de 15 metros", pos: "sustantivo + locución", translation_ru: "максимальная дистанция 15 метров", note: "Жесткий лимит для парковки задним ходом" },
      { term: "prohibido invadir un cruce", pos: "locución prohibitiva", translation_ru: "запрещено заезжать на перекресток", note: "При парковке задом на перекресток выезжать нельзя" },
      { term: "luz de marcha atrás", pos: "sustantivo + locución", translation_ru: "фонарь заднего хода", note: "Белый сигнал сзади при включении задней передачи" }
    ]
  },
  {
    id: "T07_S19",
    section_num: 6,
    section_title_es: "6. Prohibición absoluta de marcha atrás en autopistas y autovías",
    section_title_ru: "6. Абсолютный запрет заднего хода на автомагистралях и автострадах",
    source_text_es: "La maniobra de marcha atrás está terminantemente prohibida en autopistas y autovías bajo cualquier circunstancia o pretexto, incluso en sus arcenes, vías de aceleración o deceleración o cuando el conductor haya sobrepasado una salida.",
    translation_ru: "Движение задним ходом на автомагистралях и автострадах категорически запрещено при любых обстоятельствах и под любым предлогом, включая обочины, полосы разгона и торможения, даже если водитель пропустил свой съезд.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción universal absoluta sin excepción de lugar ni pretexto ('está terminantemente prohibida... bajo cualquier circunstancia... incluso en sus arcenes... o cuando haya sobrepasado una salida').",
      deontic_modality: "PROHIBICIÓN ABSOLUTA IMPERATIVA",
      modality_marker: "está terminantemente prohibida bajo cualquier circunstancia",
      subject_target: "Todos los conductores en autopistas y autovías",
      scope_categories: ["Autopistas", "Autovías", "Marcha atrás"],
      action_predicate: "Obligación de continuar hacia adelante hasta la siguiente salida sin retroceder jamás",
      conditions_exceptions: "No existe ninguna excepción para vehículos ordinarios (únicamente vehículos de emergencia en servicio)",
      legal_consequences: "Retroceder en autopista es infracción muy grave (500€ y retirada de 4 a 6 puntos)"
    },
    key_vocabulary: [
      { term: "terminantemente prohibida", pos: "adverbio + participio", translation_ru: "категорически запрещено", note: "Наивысшая степень строгости запрета в ПДД" },
      { term: "sobrepasar una salida", pos: "locución verbal", translation_ru: "проехать мимо нужного съезда", note: "Требует ехать до следующей развязки, а не сдавать назад" },
      { term: "arcén de autopista", pos: "sustantivo + locución", translation_ru: "обочина автомагистрали", note: "Движение задом по обочине автострады также строго наказуемо" }
    ]
  },
  {
    id: "T07_S20",
    section_num: 7,
    section_title_es: "7. Concepto de adelantamiento frente a rebasamiento",
    section_title_ru: "7. Понятие обгона в сравнении с объездом препятствия",
    source_text_es: "El adelantamiento es la maniobra consistente en sobrepasar a otro vehículo en movimiento de marcha más lenta que circula delante del que se conduce. Es requisito indispensable que ambos vehículos se encuentren en movimiento. Si se sobrepasa a un vehículo inmovilizado por accidente o avería, no se efectúa un adelantamiento sino un rebasamiento.",
    translation_ru: "Обгон — это маневр, заключающийся в опережении другого движущегося более медленно транспортного средства, следующего впереди. Обязательным условием является то, чтобы оба транспортных средства находились в движении. Если опережается автомобиль, остановившийся из-за аварии или поломки, выполняется не обгон, а объезд препятствия (rebasamiento).",
    linguistic_breakdown: {
      syntax_pattern: "Definición técnica sustantiva con condición analítica necesaria ('Es requisito indispensable que ambos vehículos se encuentren en movimiento... sino un rebasamiento').",
      deontic_modality: "DEFINICIÓN NORMATIVA DE PRECISIÓN JURÍDICA",
      modality_marker: "es la maniobra consistente en, es requisito indispensable",
      subject_target: "Todos los conductores",
      scope_categories: ["Adelantamiento", "Rebasamiento", "Vehículos en movimiento"],
      action_predicate: "Calificación jurídica del sobrepaso según el estado cinemático del vehículo precedente",
      conditions_exceptions: "Sobrepasar un vehículo detenido por necesidades del tráfico (semáforo, atasco) no es ni rebasamiento ni adelantamiento",
      legal_consequences: "Las prohibiciones de adelantar no se aplican con igual rigor ante un rebasamiento de obstáculo"
    },
    key_vocabulary: [
      { term: "adelantamiento", pos: "sustantivo masculino", translation_ru: "обгон (опережение движущегося ТС)", note: "Оба ТС обязательно находятся в движении" },
      { term: "rebasamiento", pos: "sustantivo masculino", translation_ru: "объезд (неподвижного объекта / ТС)", note: "Опережение неподвижного препятствия или сломанного ТС" },
      { term: "vehículo inmovilizado", pos: "sustantivo + adjetivo", translation_ru: "неподвижное / сломавшееся ТС", note: "Объезжается по правилам rebasamiento" }
    ]
  },
  {
    id: "T07_S21",
    section_num: 7,
    section_title_es: "7. Supuestos que no se consideran legalmente adelantamiento",
    section_title_ru: "7. Ситуации, которые юридически не считаются обгоном",
    source_text_es: "No se consideran adelantamientos: el avance más rápido de los vehículos de un carril respecto a los de otro en situaciones de saturación del tráfico en que los vehículos ocupen toda la calzada (atascos), el avance por carriles de aceleración o deceleración o carriles reservados, ni los adelantamientos producidos entre ciclistas que circulan en un mismo grupo deportivo.",
    translation_ru: "Не считаются обгоном: более быстрое движение автомобилей по одной полосе по сравнению с другой в условиях затора (пробки), когда машины занимают всю ширину дороги; движение по полосам разгона, торможения или выделенным полосам; а также опережения между велосипедистами, движущимися внутри одной группы.",
    linguistic_breakdown: {
      syntax_pattern: "Exclusión taxativa multifactorial del tipo infractor ('No se consideran adelantamientos: el avance... en saturación... por carriles de aceleración... ni entre ciclistas').",
      deontic_modality: "EXCLUSIÓN NORMATIVA TAXATIVA DE TIPICIDAD",
      modality_marker: "no se consideran adelantamientos",
      subject_target: "Conductores en retenciones, carriles especiales y ciclistas agrupados",
      scope_categories: ["No adelantamiento", "Atascos", "Ciclistas en grupo"],
      action_predicate: "Inaplicación de las normas restrictivas de adelantamiento por la derecha o cambios de carril",
      conditions_exceptions: "En atascos está prohibido cambiar continuamente de carril para zigzaguear, solo se permite para prepararse a girar o salir",
      legal_consequences: "Avanzar por la derecha en un atasco es legal y no constituye infracción de adelantamiento indebido"
    },
    key_vocabulary: [
      { term: "saturación del tráfico", pos: "sustantivo + locución", translation_ru: "затор / высокая плотность движения (пробка)", note: "Движение со скоростью впереди идущих ТС" },
      { term: "carriles de aceleración o deceleración", pos: "sustantivo coordinado", translation_ru: "полосы разгона или торможения", note: "Движение по ним быстрее основного потока не является обгоном" },
      { term: "ciclistas en grupo", pos: "sustantivo + locución", translation_ru: "велосипедисты в группе", note: "Смена позиций внутри пелотона не считается обгоном" }
    ]
  },
  {
    id: "T07_S22",
    section_num: 7,
    section_title_es: "7. Adelantamiento por la derecha: Tres supuestos reglamentarios",
    section_title_ru: "7. Обгон справа: Три строго разрешенных случая",
    source_text_es: "Como norma general el adelantamiento debe efectuarse por la izquierda. Por excepción, se permite adelantar por la derecha en tres únicos casos: al vehículo cuyo conductor esté indicando claramente su propósito de cambiar de dirección a la izquierda o parar a ese lado; a los tranvías que circulen por el centro en vías de doble sentido; y en poblado, en calzadas con al menos dos carriles delimitados para el mismo sentido.",
    translation_ru: "Как общее правило, обгон должен выполняться слева. В виде исключения разрешается опережать справа только в трех случаях: автомобиль, водитель которого четко показывает намерение повернуть налево или остановиться слева; трамваи, движущиеся по центру на дорогах с двухсторонним движением; а также в населенных пунктах на дорогах, имеющих как минимум две полосы в одном направлении, обозначенные разметкой.",
    linguistic_breakdown: {
      syntax_pattern: "Regla imperativa general coordinada con excepción tasada de tres cláusulas ('debe efectuarse por la izquierda. Por excepción, se permite por la derecha en tres únicos casos...').",
      deontic_modality: "OBLIGACIÓN GENERAL CON EXCEPCIONES TASADAS PERMISIVAS",
      modality_marker: "debe efectuarse por la izquierda, por excepción se permite",
      subject_target: "Conductores que adelantan",
      scope_categories: ["Adelantamiento por la derecha", "Giro a la izquierda", "Poblado"],
      action_predicate: "Sobrepaso lateral por el lado derecho bajo condiciones tasadas de seguridad",
      conditions_exceptions: "En autopistas y autovías fuera de poblado está terminantemente prohibido adelantar por la derecha",
      legal_consequences: "Adelantar por la derecha en autopista conlleva multa de 200€"
    },
    key_vocabulary: [
      { term: "adelantamiento por la derecha", pos: "sustantivo + locución", translation_ru: "опережение / обгон справа", note: "Строго регламентированное исключение" },
      { term: "propósito de girar a la izquierda", pos: "sustantivo + locución", translation_ru: "намерение повернуть налево", note: "Позволяет объехать поворачивающего справа" },
      { term: "tranvía por la zona central", pos: "sustantivo + locución", translation_ru: "трамвай по центральной части дороги", note: "Обгоняется справа при двухстороннем движении" }
    ]
  },
  {
    id: "T07_S23",
    section_num: 7,
    section_title_es: "7. Adelantamiento en calzadas de tres carriles y doble sentido",
    section_title_ru: "7. Обгон на дорогах с тремя полосами и двухсторонним движением",
    source_text_es: "En calzadas con doble sentido de circulación y tres carriles separados por marcas discontinuas, el adelantamiento solamente podrá efectuarse utilizando el carril central, y siempre que no haya sido ocupado previamente por un vehículo que circule en sentido contrario. En ningún caso se podrá ocupar el carril situado más a la izquierda.",
    translation_ru: "На дорогах с двухсторонним движением и тремя полосами, разделенными прерывистыми линиями, обгон разрешается выполнять исключительно по центральной полосе и только при условии, что она не была занята встречным автомобилем. Ни в коем случае нельзя выезжать на крайнюю левую полосу.",
    linguistic_breakdown: {
      syntax_pattern: "Permisión restringida a carril medio con condición negativa de no ocupación e interdicción absoluta del carril extremo ('solamente podrá efectuarse utilizando el carril central... En ningún caso se podrá ocupar el carril más a la izquierda').",
      deontic_modality: "PERMISIÓN CONDICIONADA Y PROHIBICIÓN RADICAL DE CARRIL EXTREMO",
      modality_marker: "solamente podrá efectuarse, en ningún caso se podrá ocupar",
      subject_target: "Conductores en tramos de 3 carriles con doble sentido discontinuo",
      scope_categories: ["Carril central", "Tres carriles", "Adelantamiento"],
      action_predicate: "Uso temporal del carril medio para rebasar con retorno inmediato al carril derecho",
      conditions_exceptions: "Si un vehículo del sentido contrario ya está usando el carril central, no se puede iniciar el adelantamiento",
      legal_consequences: "Invadir el tercer carril (izquierda) equivale a circular en sentido contrario (infracción muy grave, 500€ y 6 puntos)"
    },
    key_vocabulary: [
      { term: "carril central de adelantamiento", pos: "sustantivo + locución", translation_ru: "средняя полоса для обгона", note: "Общий ресурс для обоих направлений" },
      { term: "en ningún caso", pos: "locución adverbial negativa", translation_ru: "ни при каких обстоятельствах", note: "Абсолютный маркер запрета" },
      { term: "sentido contrario", pos: "sustantivo + adjetivo", translation_ru: "встречное направление", note: "Имеет равное право на среднюю полосу при приоритете первого въехавшего" }
    ]
  },
  {
    id: "T07_S24",
    section_num: 7,
    section_title_es: "7. Ejecución del adelantamiento: Velocidad notoriamente superior y regreso gradual",
    section_title_ru: "7. Выполнение обгона: Заметно превосходящая скорость и плавное возвращение",
    source_text_es: "Durante el adelantamiento, el conductor deberá circular a una velocidad notoriamente superior a la del vehículo que pretende adelantar, dejando una separación lateral suficiente para realizarlo con seguridad, y deberá reintegrarse a su carril de modo gradual tan pronto como le sea posible, sin obligar a otros usuarios a modificar su trayectoria o velocidad.",
    translation_ru: "Во время обгона водитель обязан двигаться со скоростью, заметно превышающей скорость обгоняемого транспортного средства, соблюдая достаточный боковой интервал для безопасности, и обязан плавно вернуться в свой ряд, как только это станет возможным, не вынуждая других участников движения изменять траекторию или скорость.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato de ejecución dinámica y reingreso pacífico ('deberá circular a velocidad notoriamente superior... y deberá reintegrarse de modo gradual... sin obligar a otros a modificar su trayectoria').",
      deontic_modality: "OBLIGACIÓN DE CELERIDAD DIFERENCIAL Y REINGRESO NO LESIVO",
      modality_marker: "deberá circular a velocidad notoriamente superior, deberá reintegrarse de modo gradual",
      subject_target: "Conductor en fase de ejecución del adelantamiento",
      scope_categories: ["Ejecución de adelantamiento", "Diferencial de velocidad", "Regreso gradual"],
      action_predicate: "Maniobra ágil con reincorporación fluida sin cortar el morro del vehículo adelantado",
      conditions_exceptions: "Si surge peligro imprevisto, se debe desistir de inmediato reduciendo la marcha y regresando al carril propio",
      legal_consequences: "Efectuar adelantamiento paralelo prolongado entorpeciendo el tráfico es sancionable"
    },
    key_vocabulary: [
      { term: "velocidad notoriamente superior", pos: "sustantivo + adjetivo", translation_ru: "заметно превосходящая скорость", note: "Разница скоростей, позволяющая завершить обгон за секунды" },
      { term: "reintegrarse de modo gradual", pos: "locución verbal", translation_ru: "плавно вернуться в свой ряд", note: "Без резкого подрезания обгоняемого ТС" },
      { term: "desistir de la maniobra", pos: "locución verbal", translation_ru: "отказаться от завершения маневра", note: "Притормозить и вернуться назад, если встречная машина ближе, чем казалось" }
    ]
  },
  {
    id: "T07_S25",
    section_num: 7,
    section_title_es: "7. Separación lateral mínima de 1,50 metros al adelantar a ciclistas en carretera",
    section_title_ru: "7. Минимальный боковой интервал 1,50 м при обгоне велосипедистов на трассе",
    source_text_es: "Al adelantar fuera de poblado a peatones, animales, ciclos, ciclomotores, vehículos de tracción animal o a vehículos de auxilio en carretera, el conductor estará obligado a guardar una separación lateral no inferior a 1,50 metros, ocupando parte o la totalidad del carril contiguo o contrario de la calzada.",
    translation_ru: "При обгоне вне населенных пунктов пешеходов, животных, велосипедов, мопедов, гужевых повозок или автомобилей дорожной техпомощи водитель обязан выдерживать боковой интервал не менее 1,50 метра, занимая часть или всю ширину соседней или встречной полосы движения.",
    linguistic_breakdown: {
      syntax_pattern: "Obligación de distanciamiento métrico mínimo con usuarios frágiles ('estará obligado a guardar una separación lateral no inferior a 1,50 metros, ocupando parte o totalidad del carril contiguo').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE DISTANCIA MÉTRICA MÍNIMA DE SEGURIDAD",
      modality_marker: "estará obligado a guardar separación no inferior a 1,50 metros",
      subject_target: "Todos los conductores que rebasan usuarios vulnerables fuera de poblado",
      scope_categories: ["Ciclistas", "Separación 1,5 metros", "Usuarios vulnerables"],
      action_predicate: "Desplazamiento obligatorio con apertura espacial de 150 centímetros como mínimo",
      conditions_exceptions: "Dejar 1 metro o 1,20 metros es antirreglamentario y sancionable",
      legal_consequences: "No respetar la distancia de 1,5 m con ciclistas acarrea pérdida de 6 puntos y 200€ de multa"
    },
    key_vocabulary: [
      { term: "separación no inferior a 1,50 metros", pos: "sustantivo + locución", translation_ru: "боковой интервал не менее 1,50 метра", note: "Абсолютный защитный барьер для велосипедистов" },
      { term: "usuarios frágiles", pos: "sustantivo + adjetivo", translation_ru: "уязвимые участники движения", note: "Пешеходы, велосипеды, мопеды, животные" },
      { term: "ocupar parte del carril contrario", pos: "locución verbal", translation_ru: "занимать часть встречной полосы", note: "Обязательное условие для обеспечения 1,5 м" }
    ]
  },
  {
    id: "T07_S26",
    section_num: 7,
    section_title_es: "7. Adelantamiento a ciclistas en vías con 2 o más carriles: Cambio completo obligatorio",
    section_title_ru: "7. Обгон велосипедистов при наличии 2+ полос: Обязательная полная смена полосы",
    source_text_es: "El conductor de un vehículo que pretenda adelantar a un ciclo o ciclomotor en una vía que cuente con más de un carril por sentido de circulación, estará obligado a realizar un cambio completo de carril, pasando obligatoriamente al carril contiguo.",
    translation_ru: "Водитель автомобиля, намеревающийся обогнать велосипед или мопед на дороге, имеющей более одной полосы в данном направлении движения, обязан совершить полную смену полосы, полностью перестроившись в соседний ряд.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato de cambio íntegro de carril condicionado a infraestructura multicaril ('en vía con más de un carril por sentido... estará obligado a realizar un cambio completo de carril').",
      deontic_modality: "OBLIGACIÓN TAXATIVA DE EVACUACIÓN COMPLETA DE CARRIL",
      modality_marker: "estará obligado a realizar un cambio completo de carril",
      subject_target: "Conductor que adelanta a ciclista en vía multicaril",
      scope_categories: ["Cambio completo de carril", "Ciclistas", "Vías multicarril"],
      action_predicate: "Abandono total del carril por el que circula el ciclista hacia el carril contiguo",
      conditions_exceptions: "No basta con apartarse 1,5 metros dentro del mismo carril si existen dos o más carriles por sentido",
      legal_consequences: "Rebasar a un ciclista en el mismo carril cuando hay otro libre acarrea detracción de 6 puntos"
    },
    key_vocabulary: [
      { term: "cambio completo de carril", pos: "sustantivo + locución", translation_ru: "полная смена полосы движения", note: "Машина всеми четырьмя колесами должна выехать в соседний ряд" },
      { term: "más de un carril por sentido", pos: "locución cuantitativa", translation_ru: "более одной полосы в данном направлении", note: "Автомагистрали, автострады и многополосные шоссе" },
      { term: "carril contiguo", pos: "sustantivo + adjetivo", translation_ru: "соседняя смежная полоса", note: "Вторая полоса попутного направления" }
    ]
  },
  {
    id: "T07_S27",
    section_num: 7,
    section_title_es: "7. Prohibición de adelantar poniendo en peligro a ciclistas en sentido contrario",
    section_title_ru: "7. Запрет обгона при опасности для встречных велосипедистов",
    source_text_es: "Queda terminantemente prohibido adelantar poniendo en peligro o entorpeciendo a ciclistas que circulen en sentido contrario, incluso si estos ciclistas circulan por el arcén de la calzada contraria.",
    translation_ru: "Категорически запрещается начинать обгон, создавая опасность или помехи велосипедистам, движущимся во встречном направлении, даже если эти велосипедисты едут по обочине встречной проезжей части.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción de peligro abstracto extendida a usuarios en el arcén ('Queda terminantemente prohibido... incluso si estos ciclistas circulan por el arcén').",
      deontic_modality: "PROHIBICIÓN TAXATIVA DE RIESGO A TERCEROS VULNERABLES",
      modality_marker: "queda terminantemente prohibido",
      subject_target: "Conductor que pretende adelantar invadiendo el sentido contrario",
      scope_categories: ["Ciclistas en sentido contrario", "Protección del arcén", "Peligro frontal"],
      action_predicate: "Abstención total de adelantar si se aproximan ciclistas de frente",
      conditions_exceptions: "No excusa al conductor que el ciclista circule por el arcén; el viento lateral y el susto pueden provocar caídas mortales",
      legal_consequences: "Infracción muy grave: 500€ de sanción y retirada de 6 puntos del permiso"
    },
    key_vocabulary: [
      { term: "ciclistas en sentido contrario", pos: "sustantivo + locución", translation_ru: "встречные велосипедисты", note: "Главный фактор отмены маневра обгона" },
      { term: "entorpecer", pos: "verbo transitivo", translation_ru: "создавать помеху / стеснять", note: "Вынуждать сбросить скорость или съехать в кювет" },
      { term: "incluso si circulan por el arcén", pos: "locución concesiva", translation_ru: "даже если они едут по обочине", note: "Ловушка экзамена: обочина не дает права идти на таран" }
    ]
  },
  {
    id: "T07_S28",
    section_num: 7,
    section_title_es: "7. Separación lateral en poblado: Ciclos frente a peatones y otros vehículos",
    section_title_ru: "7. Боковой интервал в населенном пункте: Велосипеды против пешеходов и машин",
    source_text_es: "Al adelantar dentro de poblado a ciclos o ciclomotores, los conductores deberán mantener siempre una separación lateral de seguridad no inferior a 1,50 metros. Al adelantar a otros vehículos o peatones en poblado, la separación será proporcional a la velocidad y a la anchura y características de la calzada.",
    translation_ru: "При обгоне (опережении) велосипедов или мопедов в населенном пункте водители обязаны всегда выдерживать боковой интервал безопасности не менее 1,50 метра. При опережении других транспортных средств или пешеходов в городе интервал должен быть пропорционален скорости, ширине и характеристикам проезжей части.",
    linguistic_breakdown: {
      syntax_pattern: "Mandato diferencial urbano entre régimen métrico fijo para dos ruedas y régimen proporcional para los demás ('a ciclos... no inferior a 1,50 metros; a otros... proporcional a la velocidad y anchura').",
      deontic_modality: "OBLIGACIÓN DUAL: MÉTRICA FIJA PARA CICLOS Y PROPORCIONAL GENERAL",
      modality_marker: "deberán mantener siempre no inferior a 1,50 metros, la separación será proporcional",
      subject_target: "Conductores en vías urbanas",
      scope_categories: ["Poblado", "Distancia a ciclistas", "Separación proporcional"],
      action_predicate: "Respeto estricto del metro y medio a ciclistas incluso en calles urbanas estrechas",
      conditions_exceptions: "Si en una calle estrecha no caben 1,5 m de margen, está prohibido adelantar al ciclista",
      legal_consequences: "Adelantar rozando a un ciclista en ciudad conlleva la misma sanción grave de 6 puntos"
    },
    key_vocabulary: [
      { term: "dentro de poblado", pos: "locución adverbial", translation_ru: "в пределах населенного пункта (в городе)", note: "Для велосипедов 1,5 м действуют и в городе, и за городом" },
      { term: "separación proporcional", pos: "sustantivo + adjetivo", translation_ru: "пропорциональный боковой интервал", note: "Интервал до других автомобилей зависит от скорости и ширины улицы" },
      { term: "características de la calzada", pos: "sustantivo + locución", translation_ru: "характеристики и ширина проезжей части", note: "Фактор оценки безопасной дистанции" }
    ]
  },
  {
    id: "T07_S29",
    section_num: 7,
    section_title_es: "7. Rebasamiento sobre línea continua: Usuarios frágiles y obstáculos",
    section_title_ru: "7. Обгон через сплошную линию: Уязвимые участники и неподвижные препятствия",
    source_text_es: "En los tramos de vía en que esté prohibido el adelantamiento con línea longitudinal continua, se permite ocupar el sentido contrario atravesando dicha línea para adelantar a ciclos, ciclomotores, peatones, animales y vehículos de tracción animal, o para rebasar obstáculos y vehículos inmovilizados por avería o accidente, siempre que la velocidad de los mismos permita la maniobra sin peligro.",
    translation_ru: "На участках дорог, где обгон запрещен сплошной линией разметки, разрешается выезжать на встречную полосу с пересечением этой линии для обгона велосипедов, мопедов, пешеходов, животных и гужевого транспорта, а также для объезда препятствий и транспортных средств, остановившихся из-за поломки или аварии, при условии, что маневр может быть выполнен безопасно.",
    linguistic_breakdown: {
      syntax_pattern: "Excepción tasada a la prohibición de cruzar línea continua ('se permite ocupar el sentido contrario atravesando dicha línea para adelantar a ciclos... o rebasar obstáculos... siempre que').",
      deontic_modality: "PERMISIÓN EXCEPCIONAL CONDICIONADA SOBRE MARCA CONTINUA",
      modality_marker: "se permite ocupar el sentido contrario atravesando dicha línea",
      subject_target: "Conductores ante usuarios muy lentos o vehículos inmovilizados",
      scope_categories: ["Línea continua", "Adelantamiento excepcional", "Usuarios vulnerables"],
      action_predicate: "Invasión legítima del carril opuesto para no quedar bloqueado tras un ciclo o avería",
      conditions_exceptions: "Está prohibido cruzar línea continua para adelantar a tractores agrícolas, camiones lentos o turismos",
      legal_consequences: "Cruzar línea continua para adelantar a un tractor agrícola sigue siendo infracción grave con retirada de puntos"
    },
    key_vocabulary: [
      { term: "línea longitudinal continua", pos: "sustantivo + locución", translation_ru: "сплошная продольная линия разметки", note: "По общему правилу пересекать категорически запрещено" },
      { term: "atravesar la línea", pos: "locución verbal", translation_ru: "пересекать линию разметки", note: "Разрешено только для уязвимых ТС и препятствий" },
      { term: "vehículos de tracción animal", pos: "sustantivo + locución", translation_ru: "гужевой транспорт", note: "Входит в список исключений для обгона через сплошную" }
    ]
  },
  {
    id: "T07_S30",
    section_num: 7,
    section_title_es: "7. Obligaciones del vehículo adelantado: No acelerar y ceñirse a la derecha",
    section_title_ru: "7. Обязанности обгоняемого водителя: Не ускоряться и прижаться вправо",
    source_text_es: "El conductor que advierta que va a ser adelantado estará obligado a ceñirse al borde derecho de la calzada sin invadir el arcén. Se prohíbe terminantemente al vehículo que va a ser adelantado aumentar la velocidad o efectuar maniobras que impidan o dificulten el adelantamiento, debiendo reducir su velocidad si se produce una situación de peligro para facilitar la culminación o el desistimiento.",
    translation_ru: "Водитель, заметивший, что его обгоняют, обязан прижаться к правому краю проезжей части, не выезжая на обочину. Обгоняемому водителю категорически запрещается увеличивать скорость или совершать маневры, препятствующие обгону; он обязан снизить скорость при возникновении опасности, чтобы помочь завершить обгон или вернуться назад.",
    linguistic_breakdown: {
      syntax_pattern: "Obligación de contención geométrica y prohibición de aceleración competitiva ('estará obligado a ceñirse al borde derecho... Se prohíbe terminantemente aumentar la velocidad... debiendo reducir si se produce peligro').",
      deontic_modality: "OBLIGACIÓN DE FACILITACIÓN Y PROHIBICIÓN DE RESISTENCIA ACTIVA",
      modality_marker: "estará obligado a ceñirse, se prohíbe terminantemente aumentar la velocidad",
      subject_target: "Conductor del vehículo que es objeto de adelantamiento",
      scope_categories: ["Vehículo adelantado", "Prohibición de acelerar", "Facilitar el paso"],
      action_predicate: "Mantener velocidad constante o aminorarla ante peligro inminente facilitando el hueco",
      conditions_exceptions: "No debe meterse al arcén con un turismo (el arcén no es calzada practicable ordinaria)",
      legal_consequences: "Acelerar cuando te están adelantando constituye infracción grave (200€ y 4 puntos)"
    },
    key_vocabulary: [
      { term: "aumentar la velocidad", pos: "locución verbal", translation_ru: "увеличивать скорость (газовать)", note: "Категорически запрещено при обгоне другими" },
      { term: "ceñirse al borde derecho", pos: "locución verbal", translation_ru: "прижаться к правому краю", note: "Без выезда на обочину для легковых машин" },
      { term: "facilitar la culminación", pos: "locución verbal", translation_ru: "облегчить завершение обгона", note: "Обязанность при возникновении встречного ТС" }
    ]
  },
  {
    id: "T07_S31",
    section_num: 7,
    section_title_es: "7. Obligaciones de vehículos pesados y señal de indicación de adelantamiento",
    section_title_ru: "7. Обязанности тяжелых ТС и подача сигнала разрешения обгона",
    source_text_es: "Los conductores de vehículos pesados, de grandes dimensiones o de marcha lenta deberán aminorar su marcha o apartarse al arcén transitable cuando no puedan ser adelantados con facilidad. Si no pueden ceñirse por completo a la derecha pero el adelantamiento puede realizarse con total seguridad, indicarán la posibilidad al vehículo que les sigue mediante el intermitente derecho o moviendo el brazo de atrás hacia adelante.",
    translation_ru: "Водители тяжелых, крупногабаритных или тихоходных транспортных средств обязаны снизить скорость или сместиться на проходимую обочину, если их невозможно легко обогнать из-за встречного потока или ширины дороги. Если они не могут сместиться вправо, но обгон безопасен, они подадут сигнал следующим за ними с помощью правого поворотника или взмаха рукой сзади наперед.",
    linguistic_breakdown: {
      syntax_pattern: "Prescripción de desvío facultativo y protocolo gestual de habilitación de paso ('deberán aminorar... o apartarse al arcén... indicarán la posibilidad mediante intermitente derecho o moviendo el brazo de atrás adelante').",
      deontic_modality: "OBLIGACIÓN DE APARTAMIENTO Y PROTOCOLO DE SEÑALIZACIÓN COLABORATIVA",
      modality_marker: "deberán aminorar o apartarse, indicarán la posibilidad",
      subject_target: "Conductores de camiones pesados y vehículos lentos/largos",
      scope_categories: ["Vehículos pesados", "Intermitente derecho", "Señales de cortesía oficial"],
      action_predicate: "Uso del arcén transitable o activación del intermitente derecho para autorizar el rebase",
      conditions_exceptions: "El intermitente IZQUIERDO del camión advierte que NO se debe adelantar",
      legal_consequences: "Retener colas kilométricas sin apartarse al arcén transitable es sancionable para vehículos especiales"
    },
    key_vocabulary: [
      { term: "intermitente derecho", pos: "sustantivo + adjetivo", translation_ru: "правый указатель поворота", note: "Официальный сигнал грузовика: «Дорога свободна, можешь обгонять»" },
      { term: "mover el brazo de atrás adelante", pos: "locución verbal", translation_ru: "движение руки сзади наперед", note: "Ручной жест разрешения обгона" },
      { term: "arcén transitable", pos: "sustantivo + adjetivo", translation_ru: "проходимая укрепленная обочина", note: "Место временного разъезда для тяжелых ТС" }
    ]
  },
  {
    id: "T07_S32",
    section_num: 7,
    section_title_es: "7. Prohibición de adelantar en curvas y rasantes de visibilidad reducida",
    section_title_ru: "7. Запрет обгона на опасных поворотах и переломах продольного профиля",
    source_text_es: "Se prohíbe adelantar en las curvas y cambios de rasante de visibilidad reducida y en general donde la visibilidad no sea suficiente, a no ser que los dos sentidos de la circulación estén claramente delimitados por marcas viales y la maniobra pueda efectuarse sin invadir en ningún caso la zona reservada al sentido contrario.",
    translation_ru: "Запрещается обгонять на поворотах и переломах продольного профиля дороги с ограниченной видимостью и в целом там, где видимость недостаточна, за исключением случаев, когда встречные направления четко разделены разметкой и маневр может быть совершен без выезда на полосу встречного движения.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción de visibilidad deficiente con salvedad técnica de carriles múltiples en el mismo sentido ('a no ser que los dos sentidos estén delimitados... sin invadir la zona reservada al sentido contrario').",
      deontic_modality: "PROHIBICIÓN CON SALVEDAD DE NO INVASIÓN FRONTAL",
      modality_marker: "se prohíbe adelantar, a no ser que pueda efectuarse sin invadir",
      subject_target: "Todos los conductores en tramos sin visibilidad",
      scope_categories: ["Curvas sin visibilidad", "Cambios de rasante", "Invasión de sentido contrario"],
      action_predicate: "Prohibición de adelantar si se requiere pisar el carril contrario a ciegas",
      conditions_exceptions: "Si hay dos carriles para nuestro sentido y una línea continua con el sentido contrario, SÍ se puede adelantar por nuestro carril izquierdo",
      legal_consequences: "Adelantar invadiendo el carril contrario en curva sin visibilidad es infracción muy grave (6 puntos y 500€)"
    },
    key_vocabulary: [
      { term: "cambio de rasante", pos: "sustantivo + locución", translation_ru: "перелом продольного профиля дороги (подъем/спуск)", note: "Вершина холма, за которой не видно встречные машины" },
      { term: "visibilidad reducida", pos: "sustantivo + adjetivo", translation_ru: "ограниченная видимость", note: "Фактор абсолютного запрета выезда на встречную" },
      { term: "sin invadir el sentido contrario", pos: "locución prepositiva", translation_ru: "без выезда на встречную полосу", note: "Условие допустимости опережения на повороте" }
    ]
  },
  {
    id: "T07_S33",
    section_num: 7,
    section_title_es: "7. Prohibición de adelantar en pasos de peatones, ciclistas y pasos a nivel",
    section_title_ru: "7. Запрет обгона на пешеходных переходах, велодорожках и переездах",
    source_text_es: "Se prohíbe adelantar en pasos para peatones señalizados, pasos para ciclistas, pasos a nivel y sus proximidades. Sin embargo, no será aplicable la prohibición en pasos para peatones cuando se realice a una velocidad tan suficientemente reducida que permita detenerse en el acto si surgiera peligro de atropello; ni en pasos a nivel a vehículos de dos ruedas que no resten visibilidad, con señales acústicas u ópticas previas.",
    translation_ru: "Запрещается обгонять на обозначенных пешеходных переходах, переходах для велосипедистов, железнодорожных переездах и вблизи них. Однако этот запрет не действует на пешеходных переходах, если обгон выполняется со скоростью настолько малой, что позволяет остановиться на месте при опасности наезда; а на переездах — при обгоне двухколесных ТС, не закрывающих обзор, с предварительной подачей звукового или светового сигнала.",
    linguistic_breakdown: {
      syntax_pattern: "Prohibición de zona vulnerable con excepciones tasadas de velocidad ultra-lenta o dimensiones reducidas ('no será aplicable... a velocidad suficientemente reducida que permita detenerse en el acto; ni... a vehículos de dos ruedas').",
      deontic_modality: "PROHIBICIÓN CON EXCEPCIONES TÉCNICAS ESPECÍFICAS",
      modality_marker: "se prohíbe adelantar, no será aplicable dicha prohibición cuando",
      subject_target: "Todos los conductores ante pasos de peatones o vías férreas",
      scope_categories: ["Pasos de peatones", "Pasos a nivel", "Excepciones de adelantamiento"],
      action_predicate: "Velocidad de detención instantánea ante peatones o aviso previo a vehículos de dos ruedas en vías",
      conditions_exceptions: "En pasos para ciclistas no hay excepción: el adelantamiento está siempre prohibido",
      legal_consequences: "Adelantar a gran velocidad sobre un paso de peatones acarrea sanción grave y detracción de 4 puntos"
    },
    key_vocabulary: [
      { term: "paso para peatones", pos: "sustantivo + locución", translation_ru: "пешеходный переход (зебра)", note: "Обгон разрешен только с черепашьей скоростью для мгновенной остановки" },
      { term: "paso a nivel", pos: "sustantivo + locución", translation_ru: "железнодорожный переезд", note: "Обгон запрещен кроме двухколесных с предварительным сигналом" },
      { term: "peligro de atropello", pos: "sustantivo + locución", translation_ru: "опасность наезда на пешехода", note: "Критерий скорости на пешеходном переходе" }
    ]
  },
  {
    id: "T07_S34",
    section_num: 7,
    section_title_es: "7. Prohibición de adelantar en intersecciones y cuatro excepciones tasadas",
    section_title_ru: "7. Запрет обгона на перекрестках и четыре разрешенных исключения",
    source_text_es: "Se prohíbe adelantar en las intersecciones y sus proximidades, salvo en cuatro supuestos exclusivos: 1) en glorietas y plazas de circulación giratoria; 2) cuando el adelantamiento deba efectuarse por la derecha a vehículos que van a girar a la izquierda; 3) cuando la calzada goce de prioridad de paso señalizada expresamente con la señal de calzada con prioridad (R-3); y 4) cuando el adelantamiento se realice a vehículos de dos ruedas.",
    translation_ru: "Запрещается обгонять на перекрестках и вблизи них, кроме четырех исключительных случаев: 1) на круговых перекрестках (glorietas); 2) когда разрешен обгон справа автомобиля, поворачивающего налево; 3) когда дорога имеет приоритет, обозначенный знаком «Главная дорога» (R-3); и 4) при обгоне двухколесных транспортных средств.",
    linguistic_breakdown: {
      syntax_pattern: "Interdicción de intersección con cuádruple excepción legal taxativa ('Se prohíbe en las intersecciones... salvo en cuatro supuestos: glorietas... por la derecha... calzada con prioridad R-3... vehículos de dos ruedas').",
      deontic_modality: "PROHIBICIÓN GENERAL CON CUATRO EXCEPCIONES TASADAS",
      modality_marker: "se prohíbe adelantar en las intersecciones, salvo cuando",
      subject_target: "Todos los conductores que se aproximan a un cruce",
      scope_categories: ["Intersecciones", "Excepciones de adelantamiento", "Señal R-3"],
      action_predicate: "Comprobación estricta de concurrencia de alguna de las 4 causas de excepción para poder adelantar",
      conditions_exceptions: "Si en la intersección rige la prioridad a la derecha por defecto, está absolutamente prohibido adelantar",
      legal_consequences: "Adelantar indebidamente en una intersección sin prioridad es infracción grave (200€ y 4 puntos)"
    },
    key_vocabulary: [
      { term: "calzada con prioridad (R-3)", pos: "sustantivo + locución", translation_ru: "главная дорога (знак R-3)", note: "Желтый ромб — единственный знак приоритета, разрешающий обгон на перекрестке" },
      { term: "plaza de circulación giratoria", pos: "sustantivo + locución", translation_ru: "круговой перекресток / круговое движение", note: "Обгонять разрешено" },
      { term: "vehículos de dos ruedas", pos: "sustantivo + locución", translation_ru: "двухколесные транспортные средства", note: "Мотоциклы и велосипеды разрешено обгонять на перекрестке" }
    ]
  },
  {
    id: "T07_S35",
    section_num: 8,
    section_title_es: "8. Parada, estacionamiento y detención: Distinción jurídica y regla de los 2 minutos",
    section_title_ru: "8. Остановка, стоянка и служебная остановка: Различия и правило 2 минут",
    source_text_es: "La parada es la inmovilización voluntaria de un vehículo durante un tiempo inferior a dos minutos, sin que el conductor pueda abandonarlo. El estacionamiento es la inmovilización voluntaria de un vehículo que no se encuentra en situación de detención o parada, por tiempo igual o superior a dos minutos o cuando el conductor abandona su puesto. La detención es la inmovilización involuntaria motivada por necesidades del tráfico, señales o emergencias.",
    translation_ru: "Остановка (parada) — это добровольное прекращение движения на время менее двух минут без права водителя покидать транспортное средство. Стоянка (estacionamiento) — это добровольное прекращение движения, не являющееся остановкой, на время 2 минуты и более, либо когда водитель покидает свое рабочее место. Служебная остановка (detención) — это вынужденное прекращение движения из-за затора, сигналов регулировщика, светофора или аварии.",
    linguistic_breakdown: {
      syntax_pattern: "Tripartición conceptual con criterios temporales y de presencia física ('La parada es... inferior a 2 minutos sin abandonarlo; El estacionamiento es... superior a 2 minutos o abandonándolo; La detención es involuntaria...').",
      deontic_modality: "DEFINICIÓN NORMATIVA TRIPARTITA TAXATIVA",
      modality_marker: "es la inmovilización voluntaria, sin que pueda abandonarlo",
      subject_target: "Todos los usuarios de vehículos",
      scope_categories: ["Parada", "Estacionamiento", "Detención", "Regla 2 minutos"],
      action_predicate: "Calificación jurídica de la inmovilización según la voluntad, la duración y la presencia del conductor",
      conditions_exceptions: "Abandonar el vehículo aunque sea por 30 segundos convierte legalmente la maniobra en estacionamiento",
      legal_consequences: "Efectuar una parada donde solo está prohibido estacionar es legal; estacionar allí conlleva multa y retirada con grúa"
    },
    key_vocabulary: [
      { term: "parada", pos: "sustantivo femenino", translation_ru: "остановка (до 2 мин без покидания ТС)", note: "Менее 2 минут, водитель в машине" },
      { term: "estacionamiento", pos: "sustantivo masculino", translation_ru: "стоянка (2+ мин или водитель отошел)", note: "Парковка машины" },
      { term: "detención", pos: "sustantivo femenino", translation_ru: "вынужденная/служебная остановка", note: "Перед красным светофором или в пробке — не маневр" }
    ]
  },
  {
    id: "T07_S36",
    section_num: 8,
    section_title_es: "8. Emplazamiento de parada y estacionamiento: Vías urbanas vs interurbanas",
    section_title_ru: "8. Размещение при остановке и стоянке: Городские и загородные дороги",
    source_text_es: "En vías interurbanas, la parada y el estacionamiento deberán realizarse siempre fuera de la calzada, en el lado derecho y fuera de la parte transitable del arcén, incluso en vías de sentido único. En vías urbanas, se realizará en la calzada o en el arcén; si la vía es de doble sentido, únicamente en el lado derecho; si la vía es de sentido único, podrá situarse en cualquiera de los dos lados, dejando siempre al menos 3 metros libres.",
    translation_ru: "На загородных дорогах остановка и стоянка должны осуществляться всегда за пределами проезжей части, на правой стороне и за пределами проходимой части обочины, даже на дорогах с односторонним движением. На городских улицах парковка производится на проезжей части или обочине: при двухстороннем движении — только справа; при одностороннем — с любой из двух сторон, с обязательным сохранением свободного проезда не менее 3 метров.",
    linguistic_breakdown: {
      syntax_pattern: "Régimen locativo disyuntivo interurbano/urbano con reserva espacial métrica ('interurbanas: fuera de la calzada y del arcén transitable en lado derecho... urbanas: doble sentido lado derecho, sentido único ambos lados... dejando al menos 3 metros libres').",
      deontic_modality: "OBLIGACIÓN GEOMÉTRICA DE EMPLAZAMIENTO",
      modality_marker: "deberán realizarse siempre fuera de la calzada, dejando al menos 3 metros libres",
      subject_target: "Conductores que estacionan o paran",
      scope_categories: ["Vías interurbanas", "Vías urbanas", "Emplazamiento de estacionamiento"],
      action_predicate: "Expulsión del vehículo fuera del flujo y del arcén en carretera; posicionamiento lateral en ciudad",
      conditions_exceptions: "En autopistas y autovías está prohibido parar y estacionar fuera de las áreas de servicio",
      legal_consequences: "Estacionar en el arcén transitable de una carretera convencional es infracción grave"
    },
    key_vocabulary: [
      { term: "fuera del arcén transitable", pos: "locución adverbial", translation_ru: "за пределами проходимой обочины", note: "В поле или на грунтовой площадке за обочиной" },
      { term: "dejar al menos 3 metros libres", pos: "locución métrica", translation_ru: "оставлять не менее 3 метров для проезда", note: "Обязательный зазор до сплошной линии или противоположного бордюра" },
      { term: "vía de sentido único", pos: "sustantivo + locución", translation_ru: "улица с односторонним движением", note: "В городе разрешает парковаться как справа, так и слева" }
    ]
  },
  {
    id: "T07_S37",
    section_num: 8,
    section_title_es: "8. Estacionamiento en pendientes: Freno, marchas y calzos reglamentarios",
    section_title_ru: "8. Стоянка на уклонах: Ручник, передачи и обязательные упоры",
    source_text_es: "Al estacionar en una pendiente, el conductor deberá dejar accionado el freno de estacionamiento y dejar colocada la primera velocidad en pendiente ascendente (cuesta arriba) o la marcha atrás en pendiente descendente (cuesta abajo). En vehículos de más de 3.500 kg, autobuses y conjuntos, se deberán colocar calzos homologados o apoyar las ruedas directrices en el bordillo; queda prohibido utilizar piedras u otros elementos naturales como calzos.",
    translation_ru: "При стоянке на уклоне водитель обязан затянуть стояночный тормоз и включить первую передачу на подъеме (вверх) или передачу заднего хода на спуске (вниз). На автомобилях массой более 3500 кг, автобусах и автопоездах обязательно устанавливаются сертифицированные противооткатные упоры (башмаки) или управляемые колеса упираются в бордюр; категорически запрещено использовать камни и другие подручные природные предметы.",
    linguistic_breakdown: {
      syntax_pattern: "Prescripción de aseguramiento mecánico diferencial y veto de medios rudimentarios ('primera velocidad en ascendente... marcha atrás en descendente... calzos homologados... queda prohibido utilizar piedras').",
      deontic_modality: "OBLIGACIÓN DE ASEGURAMIENTO MECÁNICO Y VETO DE MATERIALES RÚSTICOS",
      modality_marker: "deberá dejar accionado, dejar colocada, queda prohibido utilizar piedras",
      subject_target: "Todos los conductores que estacionan en pendiente sensible",
      scope_categories: ["Pendientes", "Calzos homologados", "Marcha atrás en bajada"],
      action_predicate: "Traba mecánica del tren motriz, freno de estacionamiento y calzado técnico",
      conditions_exceptions: "En vehículos automáticos se colocará la posición 'P' (Parking)",
      legal_consequences: "La caída de un vehículo cuesta abajo por fallo de freno imputa negligencia culpable al conductor"
    },
    key_vocabulary: [
      { term: "pendiente ascendente", pos: "sustantivo + adjetivo", translation_ru: "подъем (дорога вверх)", note: "Включается первая передача (primera velocidad)" },
      { term: "pendiente descendente", pos: "sustantivo + adjetivo", translation_ru: "спуск (дорога вниз)", note: "Включается задняя передача (marcha atrás)" },
      { term: "calzos homologados", pos: "sustantivo + adjetivo", translation_ru: "сертифицированные противооткатные упоры", note: "Обязательны для ТС более 3,5 тонн; камни запрещены" }
    ]
  },
  {
    id: "T07_S38",
    section_num: 8,
    section_title_es: "8. Protocolo de inmovilización por avería o accidente: Señal V-16 y evacuación",
    section_title_ru: "8. Действия при поломке или ДТП: Маяк V-16 и безопасная эвакуация",
    source_text_es: "En caso de inmovilización del vehículo por avería o accidente, el conductor colocará en la parte más alta posible del vehículo el dispositivo de preseñalización de peligro V-16 luminoso geolocalizado. Los ocupantes deberán abandonar el vehículo únicamente si existe un lugar seguro fuera de la plataforma y salir por el lado contrario al flujo de tráfico; se prohíbe terminantemente rellenar el parte de accidente o transitar por la calzada y arcenes.",
    translation_ru: "В случае вынужденной остановки из-за поломки или аварии водитель обязан установить на самую верхнюю точку автомобиля световой геопозиционируемый маяк аварийной сигнализации V-16. Пассажиры должны покидать автомобиль только при наличии безопасного места за пределами проезжей части, выходя через дверь, противоположную потоку движения; категорически запрещается заполнять европротокол или находиться на проезжей части и обочинах.",
    linguistic_breakdown: {
      syntax_pattern: "Protocolo de seguridad activa de emergencia con veto de permanencia sobre el asfalto ('colocará el dispositivo V-16... ocupantes abandonarán únicamente si existe lugar seguro... se prohíbe terminantemente rellenar el parte en la calzada').",
      deontic_modality: "OBLIGACIÓN DE PROTECCIÓN TECNOLÓGICA Y PROHIBICIÓN DE EXPOSICIÓN PEATONAL",
      modality_marker: "colocará el dispositivo V-16, se prohíbe terminantemente rellenar el parte",
      subject_target: "Ocupantes de vehículos accidentados o averiados",
      scope_categories: ["Dispositivo V-16", "Protocolo de avería", "Evacuación segura"],
      action_predicate: "Balizamiento desde el habitáculo, evacuación hacia el exterior seguro y traslado del trámite pericial fuera de la vía",
      conditions_exceptions: "Si no es seguro salir (autopista con tráfico denso sin escapatoria), permanecer dentro con el cinturón abrochado",
      legal_consequences: "Transitar por la calzada de una autovía tras un accidente constituye infracción grave por negligencia peatonal"
    },
    key_vocabulary: [
      { term: "dispositivo V-16", pos: "sustantivo + sigla", translation_ru: "аварийный маяк V-16", note: "Желтый маячок с автономным питанием и геолокацией DGT 3.0" },
      { term: "lado contrario al flujo de tráfico", pos: "sustantivo + locución", translation_ru: "сторона, противоположная транспортному потоку", note: "Безопасная дверь для высадки пассажиров" },
      { term: "plataforma de circulación", pos: "sustantivo + locución", translation_ru: "дорожное полотно (проезжая часть и обочины)", note: "Зона, на которой запрещено стоять и оформлять ДТП" }
    ]
  }
];

const quiz = [
  {
    id: "quiz_t7_s01",
    statement_id: "T07_S01",
    section_num: 1,
    question_es: "¿Cuál de las siguientes acciones se considera legalmente una de las maniobras básicas de circulación?",
    question_ru: "Какое из следующих действий юридически считается одним из базовых маневров движения?",
    options_es: [
      "La incorporación a la circulación o el desplazamiento lateral.",
      "La marcha atrás en cualquier circunstancia como maniobra independiente básica.",
      "La detención ante una luz roja de un semáforo."
    ],
    options_ru: [
      "Выезд на проезжую часть (включение в движение) или боковое смещение (перестроение).",
      "Движение задним ходом в любых обстоятельствах как самостоятельный базовый маневр.",
      "Остановка перед красным сигналом светофора."
    ],
    correct_index: 0,
    explanation_es: "Las maniobras básicas reglamentarias son: incorporación, desplazamiento lateral, cambio de dirección, cambio de sentido, adelantamiento, y parada y estacionamiento. La marcha atrás es una maniobra complementaria, y la detención es involuntaria.",
    explanation_ru: "Базовыми маневрами являются: выезд на дорогу, перестроение, поворот, разворот, обгон, остановка и стоянка. Задний ход является лишь вспомогательным маневром, а служебная остановка на светофоре вынужденна.",
    trap_warning: "Маршрутная остановка на светофоре или задний ход базовыми самостоятельными маневрами не являются!",
    linguistic_focus: "Maniobras básicas canónicas: incorporación, desplazamiento lateral, giros, cambio de sentido, adelantamiento, parada y estacionamiento.",
    vocabulary_hints: [
      { word: "maniobra básica", ru: "базовый маневр" },
      { word: "desplazamiento lateral", ru: "перестроение / смещение" }
    ]
  },
  {
    id: "quiz_t7_s02",
    statement_id: "T07_S02",
    section_num: 1,
    question_es: "¿Cuál es el orden cronológico estricto que exige la regla de seguridad RSM para realizar cualquier maniobra?",
    question_ru: "Каков строгий хронологический порядок действий по правилу безопасности RSM при выполнении любого маневра?",
    options_es: [
      "1º Señal, 2º Retrovisor y 3º Maniobra.",
      "1º Retrovisor, 2º Señal y 3º Maniobra.",
      "1º Maniobra, 2º Señal y 3º Retrovisor."
    ],
    options_ru: [
      "1º Сигнал, 2º Зеркало и 3º Маневр.",
      "1º Зеркало, 2º Сигнал и 3º Маневр.",
      "1º Маневр, 2º Сигнал и 3º Зеркало."
    ],
    correct_index: 1,
    explanation_es: "La regla RSM exige siempre: 1º Retrovisor (comprobar la posibilidad), 2º Señal (advertir con antelación) y 3º Maniobra (ejecutar la acción). Poner el intermitente antes de mirar o sin comprobar no otorga ninguna prioridad.",
    explanation_ru: "Правило RSM строго требует: 1º Retrovisor (проверить зеркала), 2º Señal (включить поворотник) и 3º Maniobra (выполнить маневр). Включение поворотника до оценки зеркал является ошибкой.",
    trap_warning: "Включение поворотника не дает преимущества и не должно предшествовать проверке по зеркалам!",
    linguistic_focus: "Secuencia cronológica fija: Retrovisor -> Señal -> Maniobra (RSM).",
    vocabulary_hints: [
      { word: "regla RSM", ru: "правило Зеркало-Сигнал-Маневр" },
      { word: "orden cronológico", ru: "хронологический порядок" }
    ]
  },
  {
    id: "quiz_t7_s03",
    statement_id: "T07_S03",
    section_num: 1,
    question_es: "Para comprobar que no existen vehículos en el ángulo muerto antes de realizar un desplazamiento lateral, ¿qué debe hacer el conductor?",
    question_ru: "Чтобы убедиться в отсутствии автомобилей в мертвой зоне перед перестроением, что обязан сделать водитель?",
    options_es: [
      "Mirar únicamente por el espejo retrovisor interior del vehículo.",
      "Hacer sonar el claxon de advertencia para que se aparten los demás.",
      "Comprobar los retrovisores y, en su caso, girar ligeramente la cabeza mediante visión directa."
    ],
    options_ru: [
      "Посмотреть только в салонное зеркало заднего вида.",
      "Подать предупреждающий звуковой сигнал, чтобы остальные освободили полосу.",
      "Проверить зеркала и при необходимости слегка повернуть голову для прямого визуального контроля."
    ],
    correct_index: 2,
    explanation_es: "El ángulo muerto no queda cubierto en su totalidad por los espejos, por lo que el conductor debe recurrir a la visión directa girando la cabeza brevemente hacia el lateral.",
    explanation_ru: "Зеркала не закрывают слепую зону полностью, поэтому водитель обязан дополнить контроль зеркал быстрым поворотом головы в сторону маневра.",
    trap_warning: "Одного салонного зеркала недостаточно для контроля боковых слепых зон!",
    linguistic_focus: "Visión directa: girar la cabeza para cubrir el ángulo muerto lateral.",
    vocabulary_hints: [
      { word: "ángulo muerto", ru: "мертвая / слепая зона" },
      { word: "visión directa", ru: "прямой взгляд (поворот головы)" }
    ]
  },
  {
    id: "quiz_t7_s04",
    statement_id: "T07_S04",
    section_num: 1,
    question_es: "Si existe una contradicción entre la señal luminosa de un vehículo y la señal que hace el conductor con el brazo, ¿cuál prevalece?",
    question_ru: "Если возникает противоречие между световым указателем поворота и сигналом, который водитель подает рукой, какой сигнал имеет приоритет?",
    options_es: [
      "Prevalece la señal efectuada con el brazo, siempre que sea claramente visible.",
      "Prevalece siempre la señal luminosa, por ser un dispositivo técnico homologado.",
      "Ninguna prevalece y el conductor queda obligado a detener el vehículo de inmediato."
    ],
    options_ru: [
      "Приоритет имеет сигнал рукой, при условии что он отчетливо виден.",
      "Всегда преобладает световой сигнал, так как это сертифицированное техническое устройство.",
      "Ни один не имеет силы, и водитель обязан немедленно остановить автомобиль."
    ],
    correct_index: 0,
    explanation_es: "Las señales manuales realizadas con el brazo prevalecen sobre las señales ópticas del vehículo cuando haya contradicción entre ambas, siempre que sean perceptibles.",
    explanation_ru: "Сигналы, подаваемые рукой водителя, имеют юридический приоритет над световыми приборами машины в случае их расхождения, если жест рукой хорошо заметен.",
    trap_warning: "Световой прибор не отменяет сигнал рукой: жест рукой всегда главнее поворотника!",
    linguistic_focus: "Principio de jerarquía de señales: el brazo prevalece sobre el intermitente.",
    vocabulary_hints: [
      { word: "prevalecer", ru: "преобладать / иметь приоритет" },
      { word: "señales con el brazo", ru: "сигналы рукой" }
    ]
  },
  {
    id: "quiz_t7_s05",
    statement_id: "T07_S05",
    section_num: 2,
    question_es: "Al salir de un camino exclusivamente privado o de un garaje para incorporarse a una vía pública, ¿a quién se debe ceder el paso?",
    question_ru: "При выезде с сугубо частной дороги или из гаража на дорогу общего пользования, кому необходимо уступить дорогу?",
    options_es: [
      "Únicamente a los vehículos que se aproximen por el lado izquierdo.",
      "A todos los vehículos que circulen por la vía pública, cualquiera que sea el sentido en que lo hagan.",
      "Solo a los vehículos que se aproximen por el lado derecho, aplicando la norma general."
    ],
    options_ru: [
      "Только автомобилям, приближающимся слева.",
      "Всем транспортным средствам на дороге общего пользования, независимо от направления их движения.",
      "Только автомобилям справа, руководствуясь общим правилом помехи справа."
    ],
    correct_index: 1,
    explanation_es: "Al acceder a la vía pública desde un camino privado, garaje o propiedad colindante se debe ceder el paso a todos los vehículos de la vía principal, provengan de la derecha o de la izquierda.",
    explanation_ru: "При выезде с частной дороги или прилегающей территории правило помехи справа не действует: уступать нужно абсолютно всем машинам с обоих направлений.",
    trap_warning: "Правило приоритета справа не защищает тех, кто выезжает с частной территории!",
    linguistic_focus: "Ceder el paso a todos los vehículos, cualquiera que sea el sentido.",
    vocabulary_hints: [
      { word: "camino exclusivamente privado", ru: "частная дорога" },
      { word: "propiedad colindante", ru: "прилегающая территория" }
    ]
  },
  {
    id: "quiz_t7_s06",
    statement_id: "T07_S06",
    section_num: 2,
    question_es: "Si un conductor necesita detenerse para ceder el paso al incorporarse mediante un carril de aceleración, ¿dónde debe hacerlo?",
    question_ru: "Если водителю необходимо остановиться, чтобы уступить дорогу при выезде по полосе разгона, где он обязан это сделать?",
    options_es: [
      "Al final del carril de aceleración, justo antes de pisar las marcas de la autopista.",
      "En el centro del carril de aceleración, acelerando al mismo tiempo con el freno de mano.",
      "Al principio del carril de aceleración, para tener espacio suficiente de acelerar tras la detención."
    ],
    options_ru: [
      "В самом конце полосы разгона, прямо перед выездом на автомагистраль.",
      "Посередине полосы разгона, одновременно подгазовывая на ручном тормозе.",
      "В самом начале полосы разгона, чтобы сохранить пространство для последующего разгона."
    ],
    correct_index: 2,
    explanation_es: "En un carril de aceleración la comprobación y posible detención se efectúan al principio. Detenerse al final dejaría al vehículo sin pista para ganar velocidad, provocando grave riesgo.",
    explanation_ru: "Останавливаться при необходимости нужно только в НАЧАЛЕ полосы разгона. Остановка в конце полосы лишит машину возможности набрать скорость потока.",
    trap_warning: "Никогда не останавливайтесь в конце полосы разгона — это тяжелейшая аварийная ловушка!",
    linguistic_focus: "Comprobación y detención al principio del carril de aceleración.",
    vocabulary_hints: [
      { word: "al principio del carril", ru: "в начале полосы" },
      { word: "carril de aceleración", ru: "полоса разгона" }
    ]
  },
  {
    id: "quiz_t7_s07",
    statement_id: "T07_S07",
    section_num: 2,
    question_es: "En una vía urbana en poblado, un autobús de transporte colectivo indica su salida desde una parada señalizada. ¿Qué deben hacer los demás conductores?",
    question_ru: "На городской улице рейсовый автобус показывает левый поворотник, выезжая с обозначенной остановки. Что обязаны сделать остальные водители?",
    options_es: [
      "Facilitar la maniobra desplazándose lateralmente si es posible o reduciendo la velocidad, llegando a detenerse si fuera preciso.",
      "Mantener la velocidad constante y pasar antes que el autobús, ya que el autobús siempre pierde la prioridad al incorporarse.",
      "Acelerar con rapidez para rebasarlo antes de que comience a invadir el carril."
    ],
    options_ru: [
      "Облегчить маневр, перестроившись в соседний ряд или снизив скорость, вплоть до полной остановки при необходимости.",
      "Сохранять постоянную скорость и проехать вперед, так как автобус при выезде обязан всем уступать.",
      "Быстро ускориться, чтобы проскочить до того, как автобус начнет смещаться в полосу."
    ],
    correct_index: 0,
    explanation_es: "En poblado los conductores están obligados a facilitar la incorporación a los autobuses de transporte público desde paradas señalizadas, desplazándose o llegando a detenerse si fuera preciso.",
    explanation_ru: "В населенных пунктах водители обязаны оказывать содействие отъезжающим от остановок маршрутным автобусам, смещаясь в соседний ряд или притормаживая вплоть до остановки.",
    trap_warning: "В городе закон обязывает уступать и содействовать выезду маршрутных автобусов с остановок!",
    linguistic_focus: "Obligación activa en poblado: facilitar la incorporación de transporte colectivo.",
    vocabulary_hints: [
      { word: "transporte colectivo", ru: "общественный транспорт" },
      { word: "llegando a detenerse", ru: "вплоть до полной остановки" }
    ]
  },
  {
    id: "quiz_t7_s08",
    statement_id: "T07_S08",
    section_num: 3,
    question_es: "Al realizar un desplazamiento lateral para cambiar de carril, ¿quién tiene la prioridad de paso?",
    question_ru: "При перестроении (боковом смещении) в соседний ряд, кто пользуется приоритетом?",
    options_es: [
      "El vehículo que ha encendido antes el intermitente, por haber avisado con antelación.",
      "Los vehículos que ya circulan por el carril que se pretende ocupar.",
      "El vehículo que procede del carril situado más a la derecha en todo caso."
    ],
    options_ru: [
      "Автомобиль, который раньше включил указатель поворота.",
      "Автомобили, которые уже движутся по полосе, на которую планируется перестроиться.",
      "В любом случае автомобиль, перестраивающийся из крайнего правого ряда."
    ],
    correct_index: 1,
    explanation_es: "El conductor que cambia de carril debe ceder siempre el paso a los vehículos que ya circulan por el carril ocupado. El intermitente solo avisa de la intención, no confiere ninguna preferencia.",
    explanation_ru: "Полоса принадлежит тем, кто по ней уже едет. Поворотник лишь информирует о намерении, но не дает права влезать и подрезать движущиеся ТС.",
    trap_warning: "Включение поворотника не дает права на полосу и не обязывает других пропускать вас!",
    linguistic_focus: "Ceder siempre el paso a los vehículos que circulan por el carril que se pretende ocupar.",
    vocabulary_hints: [
      { word: "carril ocupado", ru: "занятая полоса" },
      { word: "ceder siempre el paso", ru: "всегда уступать дорогу" }
    ]
  },
  {
    id: "quiz_t7_s09",
    statement_id: "T07_S09",
    section_num: 4,
    question_es: "Para cambiar de dirección hacia la derecha con un turismo, ¿cómo debe situarse el conductor en la calzada?",
    question_ru: "Для поворота направо на легковом автомобиле, как водитель обязан занять положение на проезжей части?",
    options_es: [
      "En el eje de la calzada para tener mejor ángulo de visión de los peatones.",
      "Abriéndose previamente hacia el carril izquierdo para no tocar el bordillo.",
      "Lo más ceñido posible al borde derecho de la calzada."
    ],
    options_ru: [
      "По центру (оси) дороги, чтобы иметь лучший угол обзора пешеходов.",
      "Предварительно сместившись влево, чтобы не задеть правый бордюр.",
      "Как можно ближе к правому краю проезжей части."
    ],
    correct_index: 2,
    explanation_es: "Salvo casos especiales por dimensiones del vehículo, el giro a la derecha exige ceñirse todo lo posible al borde derecho de la calzada para evitar dejar huecos a otros usuarios frágiles.",
    explanation_ru: "Поворот направо требует максимально прижаться к правому краю проезжей части, не допуская зазоров, куда могут вклиниться мотоциклы или самокаты.",
    trap_warning: "Водителю легкового автомобиля запрещено 'замахиваться' влево перед правым поворотом!",
    linguistic_focus: "Ceñirse todo lo posible al borde derecho de la calzada.",
    vocabulary_hints: [
      { word: "ceñirse", ru: "прижаться / занять крайнее положение" },
      { word: "borde derecho", ru: "правый край" }
    ]
  },
  {
    id: "quiz_t7_s10",
    statement_id: "T07_S10",
    section_num: 4,
    question_es: "En una vía de sentido único, ¿dónde debe situarse el vehículo para cambiar de dirección a la izquierda?",
    question_ru: "На улице с односторонним движением, где обязан расположиться автомобиль для поворота налево?",
    options_es: [
      "Lo más ceñido posible al borde izquierdo de la calzada.",
      "Junto al eje central imaginario de la calzada sin pisar la izquierda.",
      "En el borde derecho de la calzada, iniciando el giro en ángulo recto."
    ],
    options_ru: [
      "Как можно ближе к левому краю проезжей части.",
      "У воображаемой центральной оси проезжей части, не заезжая налево.",
      "У правого края проезжей части, начиная поворот под прямым углом."
    ],
    correct_index: 0,
    explanation_es: "En vías de sentido único, al no haber peligro de tráfico frontal, el giro a la izquierda se realiza situándose lo más ceñido posible al borde izquierdo de la calzada.",
    explanation_ru: "На односторонней дороге встречного движения нет, поэтому поворот налево выполняется строго с крайнего левого края дороги.",
    trap_warning: "Не путайте одностороннюю улицу (крайний левый край) и двухстороннюю (осевая линия)!",
    linguistic_focus: "En sentido único: situarse ceñido al borde izquierdo.",
    vocabulary_hints: [
      { word: "vía de sentido único", ru: "дорога с односторонним движением" },
      { word: "borde izquierdo", ru: "левый край дороги" }
    ]
  },
  {
    id: "quiz_t7_s11",
    statement_id: "T07_S11",
    section_num: 4,
    question_es: "En una carretera de doble sentido con tres carriles separados por marcas discontinuas, ¿desde qué carril se efectúa el giro a la izquierda?",
    question_ru: "На двухсторонней загородной трассе с тремя полосами, разделенными прерывистой разметкой, с какой полосы выполняется поворот налево?",
    options_es: [
      "Desde el carril situado más a la izquierda, invadiendo el sentido contrario.",
      "Obligatoriamente desde el carril central.",
      "Desde el carril derecho, cortando transversalmente los demás carriles."
    ],
    options_ru: [
      "С крайней левой полосы, выезжая на встречную сторону.",
      "Обязательно из центральной (средней) полосы.",
      "С правого ряда, пересекая остальные полосы поперек."
    ],
    correct_index: 1,
    explanation_es: "En vías de doble sentido y tres carriles con líneas discontinuas, el carril central se utiliza exclusivamente para adelantar y girar a la izquierda. El carril izquierdo extremo está totalmente prohibido.",
    explanation_ru: "На трехполосных дорогах средняя полоса служит для обгона и поворота налево. Въезд на крайнюю левую полосу строго запрещен, так как она предназначена для встречного движения.",
    trap_warning: "Крайняя левая полоса на 3-полосной дороге категорически запрещена!",
    linguistic_focus: "En tres carriles y doble sentido: giro a la izquierda obligatoriamente desde el carril central.",
    vocabulary_hints: [
      { word: "carril central", ru: "центральная полоса" },
      { word: "marcas discontinuas", ru: "прерывистая разметка" }
    ]
  },
  {
    id: "quiz_t7_s12",
    statement_id: "T07_S12",
    section_num: 4,
    question_es: "En carretera convencional fuera de poblado, ¿cómo debe girar a la izquierda un ciclista si no hay carril acondicionado?",
    question_ru: "На загородной трассе, как велосипедист обязан повернуть налево, если нет специально обустроенного кармана?",
    options_es: [
      "Colocándose en el eje central de la calzada para detener a los coches que vienen detrás.",
      "Efectuando el giro directamente desde el centro del carril a gran velocidad.",
      "Situándose a la derecha, fuera de la calzada en el arcén si es posible, e iniciarlo desde allí."
    ],
    options_ru: [
      "Встав на осевую линию дороги, чтобы задержать едущие сзади машины.",
      "Выполнив поворот прямо из центра полосы на высокой скорости.",
      "Сместившись вправо, на обочину за пределы проезжей части, и начав поворот оттуда."
    ],
    correct_index: 2,
    explanation_es: "Fuera de poblado, los ciclos y ciclomotores de dos ruedas deben situarse a la derecha fuera de la calzada en el arcén e iniciar el giro a la izquierda desde ese punto para evitar atropellos en el centro de la vía.",
    explanation_ru: "За городом велосипедисты и мопеды не должны стоять посреди скоростной трассы: поворот налево совершается только с правой обочины после пропуска всех машин.",
    trap_warning: "Велосипедистам на загородной трассе запрещено ждать левого поворота на осевой линии!",
    linguistic_focus: "Ciclos en vías interurbanas: situarse a la derecha fuera de la calzada para girar a la izquierda.",
    vocabulary_hints: [
      { word: "arcén derecho", ru: "правая обочина" },
      { word: "fuera de la calzada", ru: "за пределами проезжей части" }
    ]
  },
  {
    id: "quiz_t7_s13",
    statement_id: "T07_S13",
    section_num: 4,
    question_es: "Al realizar un giro a la izquierda en una intersección ordinaria sin señalizar, ¿cómo deben cruzarse dos vehículos que giran en sentidos opuestos?",
    question_ru: "При повороте налево на обычном неразмеченном перекрестке, как должны разъехаться два автомобиля, поворачивающих налево навстречу друг другу?",
    options_es: [
      "Dejando a la izquierda el centro de la intersección y cruzándose por detrás.",
      "Dejando a la derecha el centro de la intersección y cruzándose por delante.",
      "Deteniéndose ambos y decidiendo quién pasa primero por acuerdo verbal."
    ],
    options_ru: [
      "Оставляя центр перекрестка слева от себя и разъезжаясь правыми бортами (за кормой).",
      "Оставляя центр перекрестка справа и разъезжаясь левыми бортами перед центром.",
      "Остановившись оба и договорившись на словах о порядке проезда."
    ],
    correct_index: 0,
    explanation_es: "La norma general establece que al girar a la izquierda se dejará el centro de la intersección a la izquierda, cruzándose por detrás, salvo diseño o señalización expresa que indique lo contrario.",
    explanation_ru: "По общим правилам DGT Испании, поворачивающие налево оставляют геометрический центр перекрестка слева, разъезжаясь правыми бортами за центром.",
    trap_warning: "По умолчанию в Испании центр перекрестка оставляют слева (разъезд правыми бортами)!",
    linguistic_focus: "Dejar a la izquierda el centro de la intersección (cruce por detrás).",
    vocabulary_hints: [
      { word: "centro de la intersección", ru: "центр перекрестка" },
      { word: "cruzarse por detrás", ru: "разъезжаться правыми бортами / сзади" }
    ]
  },
  {
    id: "quiz_t7_s14",
    statement_id: "T07_S14",
    section_num: 5,
    question_es: "Si un conductor va a hacer un cambio de sentido y los coches que vienen detrás no pueden pasar mientras él espera, ¿qué debe hacer?",
    question_ru: "Если водитель намеревается развернуться, но ожидающие позади автомобили не могут проехать из-за него, что он обязан предпринять?",
    options_es: [
      "Hacer el cambio de sentido de inmediato aunque se aproxime tráfico de frente.",
      "Salir de la calzada por el lado derecho hacia el arcén hasta que las condiciones le permitan realizarlo.",
      "Permanecer en el carril tocando el claxon para avisar a los que le siguen."
    ],
    options_ru: [
      "Немедленно развернуться, даже если навстречу едет поток машин.",
      "Съехать с проезжей части на правую обочину и ждать там момента, когда можно безопасно развернуться.",
      "Оставаться в полосе, сигналя клаксоном для предупреждения едущих сзади."
    ],
    correct_index: 1,
    explanation_es: "Si al esperar para cambiar de sentido se impide la marcha de los vehículos que le siguen, el conductor está obligado a salirse al arcén derecho a esperar para no bloquear la circulación.",
    explanation_ru: "Водитель не имеет права перекрывать полосу: если сзади скапливаются машины, он обязан съехать на правую обочину и ждать окна для разворота там.",
    trap_warning: "Запрещено стоять посреди полосы и тормозить попутный поток при развороте!",
    linguistic_focus: "Salir de la calzada por el lado derecho hacia el arcén si se impide la marcha detrás.",
    vocabulary_hints: [
      { word: "cambio de sentido", ru: "разворот" },
      { word: "salir al arcén derecho", ru: "съехать на правую обочину" }
    ]
  },
  {
    id: "quiz_t7_s15",
    statement_id: "T07_S15",
    section_num: 5,
    question_es: "¿En cuál de los siguientes lugares está prohibido realizar un cambio de sentido de la marcha?",
    question_ru: "В каком из следующих мест запрещено выполнять разворот?",
    options_es: [
      "En glorietas o plazas de circulación giratoria con visibilidad.",
      "En tramos de carretera recta con visibilidad y línea discontinua.",
      "En pasos a nivel, túneles, pasos de peatones y en tramos donde esté prohibido el adelantamiento."
    ],
    options_ru: [
      "На круговых перекрестках при наличии хорошей видимости.",
      "На прямых участках дорог с отличным обзором и прерывистой линией.",
      "На железнодорожных переездах, в тоннелях, на пешеходных переходах и там, где запрещен обгон."
    ],
    correct_index: 2,
    explanation_es: "El cambio de sentido está prohibido en pasos a nivel, túneles, pasos de peatones, curvas sin visibilidad, autopistas y en todos los tramos donde esté prohibido adelantar.",
    explanation_ru: "Разворот строго запрещен на ж/д переездах, в тоннелях, на пешеходных переходах и на всех участках дороги, где запрещен обгон.",
    trap_warning: "Там, где запрещен обгон, по общему правилу запрещен и разворот!",
    linguistic_focus: "Prohibición categórica de cambio de sentido en pasos de peatones, túneles y donde no se puede adelantar.",
    vocabulary_hints: [
      { word: "paso a nivel", ru: "ж/д переезд" },
      { word: "prohibido adelantar", ru: "запрещен обгон" }
    ]
  },
  {
    id: "quiz_t7_s16",
    statement_id: "T07_S16",
    section_num: 6,
    question_es: "¿Cuál es la norma general sobre la circulación marcha atrás en las vías públicas?",
    question_ru: "Каково общее правило относительно движения задним ходом на дорогах общего пользования?",
    options_es: [
      "Está prohibida con carácter general, salvo en dos excepciones muy concretas.",
      "Está permitida libremente siempre que se utilicen las luces de emergencia.",
      "Está permitida hasta 50 metros en cualquier calle urbana si no viene nadie."
    ],
    options_ru: [
      "Оно запрещено в общем порядке, за исключением двух строго оговоренных случаев.",
      "Оно разрешено свободно при условии включения аварийной световой сигнализации.",
      "Оно разрешено на расстояние до 50 метров на любой городской улице, если никого нет."
    ],
    correct_index: 0,
    explanation_es: "La norma general prohíbe la marcha atrás. Solo se autoriza: 1) en calle sin salida cuando no se pueda seguir ni girar, y 2) como complemento de parada, estacionamiento o incorporación.",
    explanation_ru: "Движение задним ходом в общем порядке запрещено. Допускается только при выезде из тупика либо как элемент парковки/выезда с места стоянки.",
    trap_warning: "Включение аварийки не дает права ехать задним ходом по обычной улице!",
    linguistic_focus: "Como norma general está prohibido circular marcha atrás.",
    vocabulary_hints: [
      { word: "norma general", ru: "общее правило" },
      { word: "excepciones tasadas", ru: "строго оговоренные исключения" }
    ]
  },
  {
    id: "quiz_t7_s17",
    statement_id: "T07_S17",
    section_num: 6,
    question_es: "Si un conductor se encuentra en una calle sin salida y no puede avanzar ni dar la vuelta, ¿cuántos metros puede retroceder marcha atrás?",
    question_ru: "Если водитель оказался в тупиковой улице и не может двигаться вперед или развернуться, сколько метров разрешено проехать задним ходом?",
    options_es: [
      "Como máximo 15 metros, sin poder invadir nunca una intersección.",
      "El recorrido mínimo indispensable, sin limitación de metros e incluso invadiendo un cruce de ser necesario.",
      "Exactamente 30 metros, pero únicamente en horario nocturno."
    ],
    options_ru: [
      "Максимум 15 метров, категорически не заезжая на перекресток.",
      "Минимально необходимое расстояние без ограничения метров, даже с заездом на перекресток при крайней нужде.",
      "Ровно 30 метров, но только в ночное время суток."
    ],
    correct_index: 1,
    explanation_es: "En una calle sin salida donde no se puede marchar hacia adelante ni cambiar de sentido, no rige el límite de 15 metros y se puede retroceder lo que haga falta, incluso invadiendo un cruce.",
    explanation_ru: "В безвыходном тупике лимит в 15 метров не применяется: можно пятиться назад сколько угодно до выхода из тупика и даже заезжать задом на перекресток.",
    trap_warning: "Лимит 15 метров не действует в тупиках, он применяется только при парковке!",
    linguistic_focus: "En fondo de saco sin salida: sin limitación de recorrido e invasión de cruce permitida.",
    vocabulary_hints: [
      { word: "recorrido indispensable", ru: "необходимое расстояние" },
      { word: "sin limitación de metros", ru: "без ограничения по метрам" }
    ]
  },
  {
    id: "quiz_t7_s18",
    statement_id: "T07_S18",
    section_num: 6,
    question_es: "Al realizar la maniobra de marcha atrás como maniobra complementaria para estacionar, ¿qué limitaciones existen?",
    question_ru: "При выполнении маневра заднего хода в качестве вспомогательного действия для парковки, какие действуют ограничения?",
    options_es: [
      "No hay límite de metros, pero está prohibido invadir intersecciones.",
      "El recorrido máximo es de 50 metros y se permite invadir intersecciones si se toca el claxon.",
      "No podrá ser superior a 15 metros ni invadir en ningún caso una intersección de vías."
    ],
    options_ru: [
      "Ограничения по метражу нет, но запрещено заезжать на перекрестки.",
      "Максимальное расстояние 50 метров, и разрешается заезжать на перекресток, если посигналить.",
      "Не более 15 метров пути и категорический запрет заезда на перекресток в любом случае."
    ],
    correct_index: 2,
    explanation_es: "Como maniobra complementaria del estacionamiento, la marcha atrás tiene un límite legal estricto: máximo 15 metros y prohibición absoluta de invadir un cruce de vías.",
    explanation_ru: "При парковке задним ходом действуют два жестких правила: не более 15 метров расстояния и абсолютный запрет заезда задом на перекресток.",
    trap_warning: "15 метров и ни сантиметра на перекресток — классический вопрос DGT!",
    linguistic_focus: "Maniobra complementaria: máximo 15 metros y prohibido invadir cruces.",
    vocabulary_hints: [
      { word: "no superior a 15 metros", ru: "не более 15 метров" },
      { word: "ni invadir un cruce", ru: "и не выезжать на перекресток" }
    ]
  },
  {
    id: "quiz_t7_s19",
    statement_id: "T07_S19",
    section_num: 6,
    question_es: "Si un conductor se pasa de largo la salida de una autopista, ¿puede retroceder marcha atrás por el arcén?",
    question_ru: "Если водитель пропустил нужный съезд на автомагистрали, может ли он сдать назад по обочине?",
    options_es: [
      "No, en autopistas y autovías la marcha atrás está terminantemente prohibida bajo cualquier circunstancia.",
      "Sí, siempre que no sobrepase los 15 metros reglamentarios y encienda la luz de emergencia.",
      "Sí, si circula exclusivamente por el arcén sin pisar las líneas de la calzada."
    ],
    options_ru: [
      "Нет, на автомагистралях и автострадах задний ход категорически запрещен при любых обстоятельствах.",
      "Да, при условии что он проедет не более 15 метров и включит аварийную сигнализацию.",
      "Да, если он едет строго по обочине, не наезжая на разметку проезжей части."
    ],
    correct_index: 0,
    explanation_es: "En autopistas y autovías la maniobra de marcha atrás está terminantemente prohibida. Si se pasa una salida, es obligatorio continuar hasta el siguiente enlace.",
    explanation_ru: "На скоростных трассах движение задним ходом запрещено абсолютно, даже по обочине. Пропустив съезд, нужно ехать вперед до следующей развязки.",
    trap_warning: "Никаких исключений: на автострадах задний ход запрещен абсолютно!",
    linguistic_focus: "En autopistas y autovías la marcha atrás está terminantemente prohibida.",
    vocabulary_hints: [
      { word: "terminantemente prohibida", ru: "категорически запрещена" },
      { word: "sobrepasar la salida", ru: "пропустить съезд" }
    ]
  },
  {
    id: "quiz_t7_s20",
    statement_id: "T07_S20",
    section_num: 7,
    question_es: "¿Cuál es la diferencia jurídica entre un adelantamiento y un rebasamiento?",
    question_ru: "В чем заключается юридическое различие между обгоном (adelantamiento) и объездом (rebasamiento)?",
    options_es: [
      "El adelantamiento se realiza siempre por la derecha y el rebasamiento por la izquierda.",
      "En el adelantamiento ambos vehículos están en movimiento; en el rebasamiento el vehículo sobrepasado está inmovilizado por causas ajenas al tráfico.",
      "El rebasamiento solo lo realizan los vehículos pesados y el adelantamiento los turismos."
    ],
    options_ru: [
      "Обгон всегда выполняется справа, а объезд — слева.",
      "При обгоне оба автомобиля находятся в движении; при объезде обгоняемый автомобиль неподвижен по причинам, не связанным с движением потока.",
      "Объезд выполняют только грузовики, а обгон — легковые машины."
    ],
    correct_index: 1,
    explanation_es: "El adelantamiento exige que ambos vehículos estén en movimiento. Rebasar es sobrepasar a un obstáculo o vehículo inmovilizado por avería o accidente.",
    explanation_ru: "Обгон возможен только тогда, когда оба ТС движутся. Опережение неподвижного сломанного автомобиля юридически является объездом препятствия (rebasamiento).",
    trap_warning: "Обгон требует движения обоих ТС; неподвижную машину объезжают (rebasamiento)!",
    linguistic_focus: "Adelantamiento (en movimiento) frente a rebasamiento (inmovilizado).",
    vocabulary_hints: [
      { word: "adelantamiento", ru: "обгон движущегося ТС" },
      { word: "rebasamiento", ru: "объезд неподвижного ТС" }
    ]
  },
  {
    id: "quiz_t7_s21",
    statement_id: "T07_S21",
    section_num: 7,
    question_es: "En una situación de atasco o retención con tráfico denso en el que los vehículos ocupan toda la calzada, ¿se considera adelantamiento avanzar más rápido por el carril derecho?",
    question_ru: "В условиях затора (пробки) с плотным потоком, когда машины занимают всю ширину дороги, считается ли обгоном более быстрое движение по правой полосе?",
    options_es: [
      "Sí, es un adelantamiento por la derecha ilegal y está severamente sancionado.",
      "Solo si se rebasa a más de tres vehículos consecutivos.",
      "No, el hecho de que los vehículos de un carril avancen más rápidamente que los de otro no se considera adelantamiento."
    ],
    options_ru: [
      "Да, это незаконный обгон справа, который строго наказывается.",
      "Только если опередить более трех автомобилей подряд.",
      "Нет, тот факт, что автомобили в одной полосе движутся быстрее, чем в другой при заторе, обгоном не считается."
    ],
    correct_index: 2,
    explanation_es: "En atascos o saturación donde la velocidad depende del vehículo de delante, avanzar más rápido por un carril no es adelantamiento y es totalmente legal.",
    explanation_ru: "В пробке полосы движутся независимо: опережение по правому ряду в тянучке не считается обгоном и полностью разрешено.",
    trap_warning: "В заторе опережение справа не является запрещенным обгоном!",
    linguistic_focus: "En saturación de tráfico: no se considera adelantamiento el avance diferencial entre carriles.",
    vocabulary_hints: [
      { word: "saturación del tráfico", ru: "затор / пробка" },
      { word: "avance más rápido", ru: "более быстрое продвижение" }
    ]
  },
  {
    id: "quiz_t7_s22",
    statement_id: "T07_S22",
    section_num: 7,
    question_es: "¿En cuál de los siguientes casos está expresamente permitido adelantar por la derecha?",
    question_ru: "В каком из следующих случаев прямо разрешено обгонять (опережать) справа?",
    options_es: [
      "Al vehículo cuyo conductor indique claramente su propósito de girar a la izquierda o parar a ese lado.",
      "En autopistas y autovías cuando el vehículo del carril izquierdo circule por debajo del límite de velocidad.",
      "En cualquier carretera convencional siempre que no vengan ciclistas de frente."
    ],
    options_ru: [
      "Автомобиль, водитель которого четко показывает намерение повернуть налево или остановиться у левого края.",
      "На автомагистралях, если машина в левом ряду едет медленнее установленного лимита.",
      "На любой загородной трассе при условии, что навстречу нет велосипедистов."
    ],
    correct_index: 0,
    explanation_es: "Se permite adelantar por la derecha: al vehículo que va a girar a la izquierda o parar en ese lado, a los tranvías centrales, y en poblado con al menos dos carriles delimitados para el mismo sentido.",
    explanation_ru: "Обгон справа разрешен, когда передняя машина поворачивает налево, при объезде центрального трамвая и в городе при наличии 2+ размеченных полос.",
    trap_warning: "На трассе нельзя обгонять справа тихохода в левом ряду: это разрешено только при левом повороте ТС!",
    linguistic_focus: "Excepción de adelantamiento por la derecha: vehículo que gira a la izquierda.",
    vocabulary_hints: [
      { word: "girar a la izquierda", ru: "поворачивать налево" },
      { word: "adelantar por la derecha", ru: "обгонять справа" }
    ]
  },
  {
    id: "quiz_t7_s23",
    statement_id: "T07_S23",
    section_num: 7,
    question_es: "En una calzada de doble sentido y tres carriles separados por marcas discontinuas, ¿se puede ocupar el carril izquierdo para adelantar?",
    question_ru: "На дороге с двухсторонним движением и тремя полосами с прерывистой разметкой, можно ли выезжать на крайнюю левую полосу для обгона?",
    options_es: [
      "Sí, si el carril central está ocupado y tenemos prisa justificada.",
      "En ningún caso se podrá ocupar el carril situado más a la izquierda.",
      "Sí, pero únicamente para adelantar a vehículos pesados."
    ],
    options_ru: [
      "Да, если средний ряд занят и водитель спешит по уважительной причине.",
      "Ни при каких обстоятельствах нельзя выезжать на крайнюю левую полосу.",
      "Да, но только для обгона тяжелых грузовиков."
    ],
    correct_index: 1,
    explanation_es: "En calzadas de tres carriles y doble sentido el adelantamiento se realiza exclusivamente por el carril central. El carril izquierdo pertenece en exclusiva al sentido contrario y está totalmente prohibido.",
    explanation_ru: "На трехполосных дорогах обгон совершается только по средней полосе. Крайняя левая полоса — встречная, въезд на нее строго запрещен всегда.",
    trap_warning: "Крайняя левая полоса трехполоски — это встречка: въезд на нее равен самоубийству и запрещен!",
    linguistic_focus: "En tres carriles y doble sentido: en ningún caso ocupar el carril más a la izquierda.",
    vocabulary_hints: [
      { word: "en ningún caso", ru: "ни в коем случае" },
      { word: "carril izquierdo", ru: "левая полоса (встречная)" }
    ]
  },
  {
    id: "quiz_t7_s24",
    statement_id: "T07_S24",
    section_num: 7,
    question_es: "Tras finalizar un adelantamiento en una vía convencional, ¿cómo debe regresar el conductor a su carril derecho?",
    question_ru: "После завершения обгона на обычной дороге, как водитель обязан вернуться в свою правую полосу?",
    options_es: [
      "Frenando en seco para situarse a la misma velocidad que el vehículo adelantado.",
      "Cortando de forma inmediata la trayectoria del vehículo adelantado para despejar el carril contrario.",
      "De modo gradual y progresivo tan pronto como sea posible, sin obligar al adelantado a modificar su velocidad."
    ],
    options_ru: [
      "Резко затормозив, чтобы сравнять скорость со скоростью обгоняемого автомобиля.",
      "Немедленно подрезав обгоняемый автомобиль, чтобы скорее освободить встречную полосу.",
      "Плавно и постепенно, как только это станет возможным, не вынуждая обгоняемого менять скорость."
    ],
    correct_index: 2,
    explanation_es: "El regreso al carril propio debe realizarse tan pronto como sea posible de manera gradual y suave, comprobando por el retrovisor derecho que se ve el vehículo adelantado y sin cortarle el paso.",
    explanation_ru: "Возвращение в свой ряд выполняется плавно, как только в правом зеркале появится передок обогнанной машины, без подрезания и резкого торможения.",
    trap_warning: "Возврат должен быть плавным и безопасным, подрезать обгоняемого запрещено!",
    linguistic_focus: "Reintegrarse de modo gradual sin obligar a modificar velocidad o trayectoria.",
    vocabulary_hints: [
      { word: "de modo gradual", ru: "плавным образом" },
      { word: "reintegrarse al carril", ru: "вернуться в свой ряд" }
    ]
  },
  {
    id: "quiz_t7_s25",
    statement_id: "T07_S25",
    section_num: 7,
    question_es: "Al adelantar fuera de poblado a un ciclista en una carretera convencional, ¿cuál es la distancia lateral mínima obligatoria?",
    question_ru: "При обгоне велосипедиста вне населенного пункта на обычной дороге, каков минимальный обязательный боковой интервал?",
    options_es: [
      "Al menos 1,50 metros, ocupando parte o la totalidad del carril contiguo o contrario.",
      "Exactamente 1 metro si se circula a menos de 50 km/h.",
      "Una distancia prudencial proporcional a la anchura del arcén, sin mínimo fijo."
    ],
    options_ru: [
      "Не менее 1,50 метра, занимая часть или всю ширину соседней или встречной полосы.",
      "Ровно 1 метр при движении со скоростью менее 50 км/ч.",
      "Разумное расстояние пропорционально ширине обочины без фиксированного минимума."
    ],
    correct_index: 0,
    explanation_es: "Fuera de poblado es obligatorio dejar una distancia mínima lateral de 1,50 metros al adelantar a ciclistas, ocupando parte o la totalidad del carril contrario si fuera necesario.",
    explanation_ru: "За городом закон жестко требует оставлять не менее 1,5 метра бокового зазора до велосипедиста, выезжая частично или полностью на соседнюю полосу.",
    trap_warning: "Никаких '1 метр' или 'на глаз' — закон Испании жестко требует минимум 1,50 метра!",
    linguistic_focus: "Separación lateral obligatoria: al menos 1,50 metros fuera de poblado.",
    vocabulary_hints: [
      { word: "al menos 1,50 metros", ru: "как минимум 1,50 метра" },
      { word: "separación lateral", ru: "боковой интервал" }
    ]
  },
  {
    id: "quiz_t7_s26",
    statement_id: "T07_S26",
    section_num: 7,
    question_es: "En una calzada con dos carriles para el mismo sentido, ¿cómo se debe adelantar a un ciclista según la normativa vigente?",
    question_ru: "На дороге с двумя полосами в одном направлении, как необходимо обгонять велосипедиста по действующим правилам?",
    options_es: [
      "Apartándose dentro del mismo carril dejando 1 metro de distancia sin cambiar de carril.",
      "Realizando de forma obligatoria un cambio completo de carril, pasando íntegramente al carril contiguo.",
      "Haciendo ráfagas de luces para que el ciclista se detenga en el arcén."
    ],
    options_ru: [
      "Сместившись внутри этой же полосы на 1 метр, не меняя ряда.",
      "Обязательно совершив полную смену полосы, целиком перестроившись в соседний ряд.",
      "Мигая фарами, чтобы велосипедист остановился на обочине."
    ],
    correct_index: 1,
    explanation_es: "Cuando la calzada cuente con más de un carril por sentido de circulación, es obligatorio realizar el cambio completo de carril para adelantar a ciclos o ciclomotores.",
    explanation_ru: "Если в вашем направлении есть две или более полос, закон категорически требует полностью сменить полосу и обогнать велосипедиста со второго ряда.",
    trap_warning: "Если полос в вашу сторону две и больше — смена полосы должна быть ПОЛНОЙ!",
    linguistic_focus: "Obligatorio el cambio completo de carril en vías de más de un carril por sentido.",
    vocabulary_hints: [
      { word: "cambio completo de carril", ru: "полная смена полосы" },
      { word: "carril contiguo", ru: "соседняя полоса" }
    ]
  },
  {
    id: "quiz_t7_s27",
    statement_id: "T07_S27",
    section_num: 7,
    question_es: "Si en sentido contrario se aproximan ciclistas circulando por su propio arcén, ¿está permitido iniciar un adelantamiento invadiendo el sentido contrario?",
    question_ru: "Если навстречу едут велосипедисты по своей обочине, разрешено ли начинать обгон с выездом на встречную полосу?",
    options_es: [
      "Sí, porque los ciclistas van por el arcén y no por la calzada principal.",
      "Sí, siempre que no toquemos el claxon para no asustarlos.",
      "No, queda terminantemente prohibido adelantar poniendo en peligro o entorpeciendo a ciclistas que vengan de frente, aunque vayan por el arcén."
    ],
    options_ru: [
      "Да, потому что велосипедисты едут по обочине, а не по проезжей части.",
      "Да, при условии, что мы не будем сигналить клаксоном, чтобы их не напугать.",
      "Нет, категорически запрещено обгонять, создавая опасность или помеху встречным велосипедистам, даже если они едут по обочине."
    ],
    correct_index: 2,
    explanation_es: "Está terminantemente prohibido adelantar si se pone en peligro a ciclistas que circulen en sentido contrario, incluso si estos circulan correctamente por el arcén.",
    explanation_ru: "Закон абсолютно запрещает обгон в лоб велосипедистам, даже если они едут по обочине: воздушная волна и испуг могут привести к трагедии.",
    trap_warning: "Встречный велосипедист на обочине полностью блокирует возможность вашего обгона!",
    linguistic_focus: "Prohibido adelantar con ciclistas de frente, incluso si circulan por el arcén.",
    vocabulary_hints: [
      { word: "sentido contrario", ru: "встречное направление" },
      { word: "entorpecer", ru: "создавать помеху / стеснять" }
    ]
  },
  {
    id: "quiz_t7_s28",
    statement_id: "T07_S28",
    section_num: 7,
    question_es: "Al adelantar a un ciclista dentro de poblado (zona urbana), ¿qué separación lateral se debe mantener?",
    question_ru: "При обгоне (опережении) велосипедиста в населенном пункте (городе), какой боковой интервал необходимо соблюдать?",
    options_es: [
      "Una separación lateral de seguridad no inferior a 1,50 metros.",
      "Cualquier separación proporcional a la velocidad, sin necesidad de alcanzar 1,50 metros.",
      "Exactamente 50 centímetros, debido a la estrechez de las calles urbanas."
    ],
    options_ru: [
      "Боковой интервал безопасности не менее 1,50 метра.",
      "Любой интервал, пропорциональный скорости, без необходимости выдерживать 1,50 м.",
      "Ровно 50 сантиметров из-за узости городских улиц."
    ],
    correct_index: 0,
    explanation_es: "Para ciclos y ciclomotores, la separación lateral mínima obligatoria es de 1,50 metros tanto dentro como fuera de poblado. Para otros vehículos en poblado sí es proporcional.",
    explanation_ru: "Для велосипедов и мопедов норма в 1,50 метра действует КАК ЗА ГОРОДОМ, ТАК И В ГОРОДЕ. Пропорциональный интервал в городе действует только для автомобилей.",
    trap_warning: "В городе до велосипеда тоже обязательно держать 1,50 метра!",
    linguistic_focus: "Separación no inferior a 1,50 metros a ciclistas también en poblado.",
    vocabulary_hints: [
      { word: "dentro de poblado", ru: "в городе / в населенном пункте" },
      { word: "separación no inferior a 1,50 metros", ru: "интервал не менее 1,50 м" }
    ]
  },
  {
    id: "quiz_t7_s29",
    statement_id: "T07_S29",
    section_num: 7,
    question_es: "¿En cuál de los siguientes casos está permitido rebasar una línea continua invadiendo el sentido contrario?",
    question_ru: "В каком из следующих случаев разрешено пересекать сплошную линию разметки с выездом на встречную полосу?",
    options_es: [
      "Para adelantar a un camión pesado o tractor agrícola que circule muy despacio.",
      "Para adelantar a ciclos, ciclomotores, peatones, animales o rebasar vehículos inmovilizados, sin peligro.",
      "Para adelantar a cualquier turismo si no se superan los 90 km/h."
    ],
    options_ru: [
      "Для обгона тяжелого грузовика или трактора, который едет очень медленно.",
      "Для обгона велосипедов, мопедов, пешеходов, животных или объезда сломавшихся машин при отсутствии опасности.",
      "Для обгона любого легкового автомобиля, если не превышать 90 км/ч."
    ],
    correct_index: 1,
    explanation_es: "Se puede rebasar la línea continua invadiendo el carril contrario únicamente para adelantar a ciclos, ciclomotores, peatones, animales, tracción animal o sortear vehículos inmovilizados. Jamás para tractores o camiones lentos.",
    explanation_ru: "Пересекать сплошную линию разрешено только ради велосипедов, мопедов, пешеходов, животных и стоящих сломанных машин. Тракторы через сплошную обгонять строго запрещено!",
    trap_warning: "Трактор через сплошную обгонять нельзя! Только велосипеды, мопеды, пешеходов и неподвижные ТС.",
    linguistic_focus: "Excepción sobre línea continua: ciclos, ciclomotores, peatones y vehículos inmovilizados.",
    vocabulary_hints: [
      { word: "línea continua", ru: "сплошная линия разметки" },
      { word: "vehículo inmovilizado", ru: "неподвижное (сломанное) ТС" }
    ]
  },
  {
    id: "quiz_t7_s30",
    statement_id: "T07_S30",
    section_num: 7,
    question_es: "Cuando el conductor de un vehículo advierte que va a ser adelantado por otro, ¿qué le prohíbe la normativa expresamente?",
    question_ru: "Когда водитель замечает, что его обгоняет другой автомобиль, что ему прямо запрещают правила?",
    options_es: [
      "Encender las luces de cruce.",
      "Ceñirse al borde derecho de la calzada.",
      "Aumentar la marcha o velocidad y realizar maniobras que impidan o dificulten el adelantamiento."
    ],
    options_ru: [
      "Включать ближний свет фар.",
      "Прижиматься к правому краю проезжей части.",
      "Увеличивать скорость и совершать маневры, препятствующие или мешающие обгону."
    ],
    correct_index: 2,
    explanation_es: "El vehículo adelantado tiene la obligación de ceñirse a la derecha y la prohibición expresa de aumentar la velocidad o dificultar la maniobra.",
    explanation_ru: "Обгоняемому категорически запрещено давить на газ или препятствовать обгону. Он обязан прижаться вправо и сохранять скорость либо притормозить при опасности.",
    trap_warning: "Увеличивать скорость, когда вас обгоняют — строго наказуемое нарушение!",
    linguistic_focus: "Prohibición taxativa al adelantado: aumentar la velocidad o dificultar el adelantamiento.",
    vocabulary_hints: [
      { word: "aumentar la velocidad", ru: "увеличивать скорость" },
      { word: "dificultar el adelantamiento", ru: "затруднять обгон" }
    ]
  },
  {
    id: "quiz_t7_s31",
    statement_id: "T07_S31",
    section_num: 7,
    question_es: "Si un camión de grandes dimensiones no puede ceñirse a la derecha pero comprueba que el adelantamiento es seguro, ¿cómo puede indicarlo al turismo que le sigue?",
    question_ru: "Если крупногабаритный грузовик не может прижаться вправо, но видит, что обгон безопасен, как он может показать это следующей сзади легковушке?",
    options_es: [
      "Con el intermitente derecho o moviendo el brazo de atrás hacia adelante.",
      "Con el intermitente izquierdo o encendiendo la luz de marcha atrás.",
      "Tocando dos veces breves el claxon y acelerando a fondo."
    ],
    options_ru: [
      "Включением правого указателя поворота или движением руки сзади наперед.",
      "Включением левого поворотника или включением фонаря заднего хода.",
      "Двумя короткими звуковыми сигналами и резким ускорением."
    ],
    correct_index: 0,
    explanation_es: "Los vehículos pesados pueden indicar que se les puede adelantar mediante el intermitente derecho o moviendo el brazo horizontalmente de atrás adelante. El intermitente izquierdo indica peligro o prohibición.",
    explanation_ru: "Сигналом разрешения обгона со стороны грузовика является ПРАВЫЙ поворотник (или взмах рукой вперед). Левый поворотник у грузовика означает: «Не суйся, впереди помеха!»",
    trap_warning: "Левый поворотник фуры запрещает обгон, а правый — разрешает!",
    linguistic_focus: "Indicación de adelantamiento seguro: intermitente derecho o brazo de atrás adelante.",
    vocabulary_hints: [
      { word: "intermitente derecho", ru: "правый поворотник (разрешение)" },
      { word: "de atrás adelante", ru: "сзади наперед (жест рукой)" }
    ]
  },
  {
    id: "quiz_t7_s32",
    statement_id: "T07_S32",
    section_num: 7,
    question_es: "¿Se puede adelantar en una curva de visibilidad reducida si no se invade el sentido contrario?",
    question_ru: "Можно ли совершить обгон (опережение) в повороте с ограниченной видимостью, если при этом не выезжать на встречную полосу?",
    options_es: [
      "No, en curvas de visibilidad reducida el adelantamiento está prohibido en todo caso sin excepción.",
      "Sí, si los dos sentidos están claramente delimitados y la maniobra se realiza sin invadir el carril contrario.",
      "Solo si se adelanta a vehículos de tracción animal."
    ],
    options_ru: [
      "Нет, в закрытых поворотах обгон запрещен абсолютно в любых случаях без исключений.",
      "Да, если встречные направления четко разделены разметкой и маневр совершается без выезда на встречную.",
      "Только если обгоняется гужевая повозка."
    ],
    correct_index: 1,
    explanation_es: "La prohibición de adelantar en curvas y cambios de rasante sin visibilidad decae si los sentidos están delimitados y se puede adelantar sin pisar la zona reservada al sentido contrario.",
    explanation_ru: "Если на повороте есть две полосы в вашу сторону и сплошная линия со встречкой, опережать по своей полосе без выезда на встречку разрешено.",
    trap_warning: "Если встречная полоса не затрагивается и есть свой попутный второй ряд — опережение в повороте законно!",
    linguistic_focus: "Curvas sin visibilidad: permitido si los sentidos están delimitados sin invadir el contrario.",
    vocabulary_hints: [
      { word: "sentidos claramente delimitados", ru: "четко разделенные встречные потоки" },
      { word: "sin invadir el sentido contrario", ru: "без выезда на встречную" }
    ]
  },
  {
    id: "quiz_t7_s33",
    statement_id: "T07_S33",
    section_num: 7,
    question_es: "¿Cuándo está permitido adelantar en un paso para peatones señalizado?",
    question_ru: "Когда разрешено совершить обгон (опережение) на обозначенном пешеходном переходе?",
    options_es: [
      "En ningún caso, porque en los pasos de peatones el adelantamiento está totalmente prohibido.",
      "Siempre que no haya ningún peatón visible a menos de 50 metros.",
      "Cuando se realice a una velocidad tan reducida que permita detenerse a tiempo si surgiera peligro de atropello."
    ],
    options_ru: [
      "Ни в коем случае, так как на пешеходных переходах обгон запрещен абсолютно.",
      "Всегда, если на расстоянии ближе 50 метров не видно пешеходов.",
      "Когда опережение совершается на настолько малой скорости, что позволяет остановиться мгновенно при любой опасности."
    ],
    correct_index: 2,
    explanation_es: "En pasos para peatones señalizados se puede adelantar a cualquier vehículo a una velocidad tan reducida que permita frenar en el acto ante cualquier peligro de atropello.",
    explanation_ru: "На пешеходном переходе опережение разрешено, только если машина движется с черепашьей скоростью, позволяющей остановиться мгновенно.",
    trap_warning: "На пешеходном переходе можно опережать, но только на сверхнизкой контролируемой скорости!",
    linguistic_focus: "Excepción en paso de peatones: a velocidad tan reducida que permita detenerse en el acto.",
    vocabulary_hints: [
      { word: "paso para peatones", ru: "пешеходный переход" },
      { word: "velocidad suficientemente reducida", ru: "достаточно малая скорость" }
    ]
  },
  {
    id: "quiz_t7_s34",
    statement_id: "T07_S34",
    section_num: 7,
    question_es: "¿En cuál de las siguientes intersecciones SÍ está permitido adelantar?",
    question_ru: "На каком из следующих перекрестков разрешено совершать обгон?",
    options_es: [
      "En aquellas intersecciones donde la calzada goce de prioridad señalizada con la señal R-3 (calzada con prioridad).",
      "En todas las intersecciones que carezcan de señales de tráfico, aplicando la regla de la derecha.",
      "En intersecciones urbanas estrechas con semáforo en ámbar intermitente."
    ],
    options_ru: [
      "На перекрестках, где дорога пользуется приоритетом, обозначенным знаком R-3 (Главная дорога).",
      "На всех нерегулируемых перекрестках без знаков, где действует помеха справа.",
      "На узких городских перекрестках с мигающим желтым светофором."
    ],
    correct_index: 0,
    explanation_es: "Está permitido adelantar en intersecciones si se circula por una calzada que goza de prioridad expresamente señalizada con la señal R-3, en glorietas, por la derecha reglamentaria o a vehículos de 2 ruedas.",
    explanation_ru: "Обгон на перекрестке разрешен, если дорога главная (знак R-3 желтый ромб), на кольцах, при разрешенном обгоне справа и при обгоне двухколесных ТС.",
    trap_warning: "Знак R-3 (желтый ромб приоритета) — редкий случай, когда обгон на перекрестке разрешен!",
    linguistic_focus: "Adelantamiento permitido en intersección con señal R-3 (calzada con prioridad).",
    vocabulary_hints: [
      { word: "calzada con prioridad", ru: "главная дорога (R-3)" },
      { word: "intersección", ru: "перекресток" }
    ]
  },
  {
    id: "quiz_t7_s35",
    statement_id: "T07_S35",
    section_num: 8,
    question_es: "Un conductor inmoviliza su turismo durante 45 segundos para comprar el periódico, bajándose del vehículo. ¿Cómo se califica legalmente esta maniobra?",
    question_ru: "Водитель остановил машину на 45 секунд, чтобы купить газету, и вышел из автомобиля. Как юридически квалифицируется это действие?",
    options_es: [
      "Como una parada reglamentaria, por durar menos de dos minutos.",
      "Como un estacionamiento, porque el conductor ha abandonado su puesto.",
      "Como una detención involuntaria impuesta por necesidades personales."
    ],
    options_ru: [
      "Как законная остановка (parada), так как она длилась менее двух минут.",
      "Как стоянка (estacionamiento), потому что водитель покинул свое рабочее место.",
      "Как вынужденная служебная остановка (detención) по личной необходимости."
    ],
    correct_index: 1,
    explanation_es: "Para que sea 'parada' se requieren dos condiciones conjuntas: menos de dos minutos Y que el conductor no abandone el vehículo. Si el conductor se baja del coche, se convierte en estacionamiento de forma inmediata.",
    explanation_ru: "Остановка (parada) требует ДВУХ условий одновременно: менее 2 минут И водитель не покидает автомобиль. Если водитель вышел из машины даже на 20 секунд — это стоянка (estacionamiento).",
    trap_warning: "Вышел из машины на 30 секунд — это уже СТОЯНКА (estacionamiento), а не остановка!",
    linguistic_focus: "Criterio de estacionamiento: tiempo >= 2 minutos O abandono del vehículo por el conductor.",
    vocabulary_hints: [
      { word: "parada", ru: "остановка (< 2 мин, водитель внутри)" },
      { word: "estacionamiento", ru: "стоянка (выйти из машины = стоянка)" }
    ]
  },
  {
    id: "quiz_t7_s36",
    statement_id: "T07_S36",
    section_num: 8,
    question_es: "En una carretera convencional fuera de poblado, ¿dónde se debe estacionar el vehículo?",
    question_ru: "На загородной обычной трассе вне населенного пункта, где необходимо припарковать автомобиль?",
    options_es: [
      "Sobre la parte transitable del arcén derecho, dejando encendidas las luces de emergencia.",
      "En cualquiera de los dos lados si la vía es de sentido único.",
      "Siempre fuera de la calzada y fuera de la parte transitable del arcén, en el lado derecho."
    ],
    options_ru: [
      "На проходимой части правой обочины с включенной аварийкой.",
      "С любой из двух сторон, если дорога с односторонним движением.",
      "Всегда за пределами проезжей части и за пределами проходимой обочины, с правой стороны."
    ],
    correct_index: 2,
    explanation_es: "En vías interurbanas tanto la parada como el estacionamiento deben realizarse siempre en el lado derecho y totalmente fuera de la calzada y de la parte transitable del arcén.",
    explanation_ru: "На загородной трассе парковаться на проезжей части или на обочине строго запрещено: машина должна стоять полностью за пределами обочины с правой стороны.",
    trap_warning: "На загородной обочине стоять нельзя — только ЗА ее пределами в поле/площадке!",
    linguistic_focus: "Vías interurbanas: parada y estacionamiento siempre fuera de la calzada y del arcén transitable.",
    vocabulary_hints: [
      { word: "fuera de la calzada", ru: "за пределами проезжей части" },
      { word: "arcén transitable", ru: "проходимая обочина (стоянка запрещена)" }
    ]
  },
  {
    id: "quiz_t7_s37",
    statement_id: "T07_S37",
    section_num: 8,
    question_es: "Al estacionar un turismo en una pendiente descendente (cuesta abajo), ¿qué precauciones debe adoptar el conductor?",
    question_ru: "При парковке легкового автомобиля на спуске (под уклон вниз), какие меры предосторожности обязан принять водитель?",
    options_es: [
      "Dejar accionado el freno de estacionamiento y colocada la marcha atrás.",
      "Dejar colocado el freno de mano y la primera velocidad.",
      "Dejar el coche en punto muerto colocando piedras naturales delante de los neumáticos."
    ],
    options_ru: [
      "Затянуть стояночный тормоз и включить передачу заднего хода.",
      "Затянуть ручник и включить первую передачу.",
      "Оставить машину на нейтралке, подложив природные камни под колеса."
    ],
    correct_index: 0,
    explanation_es: "En pendientes descendentes (cuesta abajo) se deja accionado el freno de estacionamiento y la marcha atrás colocada. La primera marcha se deja en pendientes ascendentes (cuesta arriba). Usar piedras está prohibido.",
    explanation_ru: "На спуске вниз включается передача заднего хода (marcha atrás) и затягивается ручник. Первая передача включается на подъеме вверх. Камни под колеса класть запрещено!",
    trap_warning: "Спуск вниз — включается задняя передача (marcha atrás), а не первая!",
    linguistic_focus: "Pendiente descendente: marcha atrás y freno de estacionamiento.",
    vocabulary_hints: [
      { word: "pendiente descendente", ru: "спуск (вниз)" },
      { word: "marcha atrás", ru: "задняя передача" }
    ]
  },
  {
    id: "quiz_t7_s38",
    statement_id: "T07_S38",
    section_num: 8,
    question_es: "Si un vehículo sufre una avería en autopista y queda inmovilizado, ¿qué deben hacer los ocupantes respecto a salir del coche y rellenar el parte?",
    question_ru: "Если автомобиль сломался на автомагистрали и не может двигаться, что должны делать пассажиры относительно выхода из машины и оформления документов?",
    options_es: [
      "Deben salir todos a la calzada con chalecos reflectantes y rellenar el parte amistoso en el arcén.",
      "Colocar la señal V-16, salir solo si hay lugar seguro fuera de la plataforma por el lado sin tráfico, y no rellenar el parte en la vía.",
      "Empujar el vehículo marcha atrás hacia la entrada más cercana de la autopista."
    ],
    options_ru: [
      "Все должны выйти на проезжую часть в светоотражающих жилетах и заполнить европротокол на обочине.",
      "Установить маяк V-16, выходить только при наличии безопасного места за пределами дороги со стороны, противоположной потоку, и не оформлять ДТП на дороге.",
      "Толкать автомобиль задом к ближайшему въезду на автостраду."
    ],
    correct_index: 1,
    explanation_es: "Se debe colocar el dispositivo V-16 en el techo. Los ocupantes solo abandonan el coche si hay lugar seguro fuera de la plataforma (por el lado opuesto al tráfico) y está terminantemente prohibido tramitar el parte en la vía.",
    explanation_ru: "Маяк V-16 крепится на крышу. Пассажиры выходят только при наличии безопасного укрытия за отбойником через противоположную дверь. Заполнять европротокол на трассе категорически запрещено!",
    trap_warning: "Заполнять документы о ДТП на проезжей части или на обочине строго запрещено законом!",
    linguistic_focus: "Dispositivo V-16, evacuación segura y prohibición de atestado en la plataforma de circulación.",
    vocabulary_hints: [
      { word: "dispositivo V-16", ru: "маяк V-16" },
      { word: "plataforma de circulación", ru: "проезжая часть и обочины (опасная зона)" }
    ]
  }
];

console.log("Writing data files for Tema 7...");

const rulesPath = path.join(__dirname, '..', 'data', 'tema_7_linguistic_rules.json');
const quizPath = path.join(__dirname, '..', 'data', 'tema_7_quiz.json');

fs.writeFileSync(rulesPath, JSON.stringify(rules, null, 2), 'utf-8');
console.log(`✓ Saved ${rules.length} rules to ${rulesPath}`);

fs.writeFileSync(quizPath, JSON.stringify(quiz, null, 2), 'utf-8');
console.log(`✓ Saved ${quiz.length} quiz questions to ${quizPath}`);

// Verification of balanced options
const counts = { 0: 0, 1: 0, 2: 0 };
quiz.forEach(q => counts[q.correct_index] = (counts[q.correct_index] || 0) + 1);
console.log("Answer distribution:", counts);
