/**
 * Permiso B - Interactive Road Canvas Simulator
 * Laboratorio de Prioridad DGT: Authentic Spanish road situation challenges,
 * physical headlight beams, mathematical hit-testing, and compliance with Spanish RGC.
 */

class RoadSimulator {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.currentScenarioIndex = 0;
        this.userSequence = [];
        this.isAnimating = false;
        this.animationProgress = 0;
        this.hoveredVehicleId = null;

        // 10 Comprehensive DGT Scenarios aligned with Spanish RGC
        this.scenarios = [
            {
                id: 'cross_unmarked',
                category: 'intersections',
                title: 'Перекресток без знаков (Regla de la derecha)',
                description_es: 'Art. 56 RGC. Intersección sin señalizar. Como norma general, rige la prioridad a la derecha.',
                description_ru: 'Art. 56 RGC. В отсутствие знаков приоритета действует правило правой руки.',
                dgtArticle: 'Art. 56 RGC',
                difficulty: 'Básico · Tasa de fallo: 38%',
                dgtInfraction: 'FALTA ELIMINATORIA',
                trapWarning: 'No confundir la ausencia de señales con una vía preferente.',
                hint: 'Art. 56 RGC: Cada vehículo debe ceder el paso al que se aproxime por su derecha. El Coche A no tiene a nadie a su derecha.',
                relatedTopicId: 'tema5',
                relatedTopicTitle: 'Tema 5: Prioridad de paso',
                vehicles: [
                    {
                        id: 'A',
                        name: 'Vehículo A (Rojo - Derecha libre)',
                        color: '#ef4444',
                        x: 270, y: 90,
                        dir: 'south',
                        angle: Math.PI,
                        targetX: 270, targetY: 520,
                        hasYield: false
                    },
                    {
                        id: 'B',
                        name: 'Vehículo B (Azul - Cede a A)',
                        color: '#3b82f6',
                        x: 510, y: 270,
                        dir: 'west',
                        angle: -Math.PI / 2,
                        targetX: 80, targetY: 270,
                        hasYield: true
                    },
                    {
                        id: 'C',
                        name: 'Vehículo C (Verde - Cede a B)',
                        color: '#10b981',
                        x: 330, y: 510,
                        dir: 'north',
                        angle: 0,
                        targetX: 330, targetY: 80,
                        hasYield: true
                    }
                ],
                correctSequence: ['A', 'B', 'C'],
                explanation: 'Порядок проезда: Car A -> Car B -> Car C.'
            },
            {
                id: 'roundabout_exit',
                category: 'roundabouts',
                title: 'Круговое движение (Glorieta: съезд с кольца)',
                description_es: '¿Desde qué carril se debe abandonar la glorieta según la DGT?',
                description_ru: 'Съезд с кругового перекрестка разрешен ТОЛЬКО с крайней правой (внешней) полосы!',
                dgtArticle: 'Art. 57.1.c RGC',
                difficulty: '🚨 Trampa clásica · Tasa de fallo: 68%',
                dgtInfraction: 'FALTA ELIMINATORIA',
                trapWarning: 'Salir desde el carril interior cortando la trayectoria del exterior está terminantemente prohibido.',
                hint: 'DGT Guía de Glorietas: La salida de cualquier glorieta debe realizarse SIEMPRE y ÚNICAMENTE desde el carril exterior (derecho).',
                relatedTopicId: 'tema5',
                relatedTopicTitle: 'Tema 5: Prioridad de paso',
                vehicles: [
                    {
                        id: 'B',
                        name: 'Vehículo B (Carril Interior - Salida indebida)',
                        color: '#ef4444',
                        x: 385, y: 335,
                        dir: 'east',
                        angle: Math.PI / 2,
                        isExterior: false,
                        allowedExit: false
                    },
                    {
                        id: 'A',
                        name: 'Vehículo A (Carril Exterior - Salida correcta)',
                        color: '#3b82f6',
                        x: 440, y: 350,
                        dir: 'east',
                        angle: Math.PI / 2,
                        isExterior: true,
                        allowedExit: true,
                        targetX: 560, targetY: 350
                    }
                ],
                correctSequence: ['A'],
                explanation: 'Normativa DGT: La salida de la glorieta debe realizarse SIEMPRE desde el carril exterior (derecho).'
            },
            {
                id: 'priority_signs',
                category: 'intersections',
                title: 'Знаки приоритета: STOP и Ceda el Paso',
                description_es: 'Intersección con señales verticales de prioridad R-1 (Ceda el paso) y R-2 (STOP).',
                description_ru: 'Иерархия приоритета: Главная дорога > Уступи дорогу (Ceda) > СТОП (STOP).',
                dgtArticle: 'Art. 151 RGC & R-1/R-2',
                difficulty: 'Intermedio · Tasa de fallo: 44%',
                dgtInfraction: 'FALTA ELIMINATORIA',
                trapWarning: 'El STOP exige detención obligatoria total, mientras que el Ceda permite pasar si no vienen vehículos.',
                hint: 'Jerarquía: 1º Vía prioritaria (A) sin señal de detención. 2º Ceda el paso (B). 3º STOP (C) detención absoluta obligatoria.',
                relatedTopicId: 'tema3',
                relatedTopicTitle: 'Tema 3: Señalización',
                vehicles: [
                    {
                        id: 'A',
                        name: 'Vehículo A (Vía prioritaria principal)',
                        color: '#10b981',
                        x: 90, y: 330,
                        dir: 'east',
                        angle: Math.PI / 2,
                        targetX: 520, targetY: 330
                    },
                    {
                        id: 'B',
                        name: 'Vehículo B (Señal R-1 Ceda el Paso)',
                        color: '#3b82f6',
                        x: 330, y: 510,
                        dir: 'north',
                        angle: 0,
                        targetX: 330, targetY: 80
                    },
                    {
                        id: 'C',
                        name: 'Vehículo C (Señal R-2 STOP obligatorio)',
                        color: '#ef4444',
                        x: 270, y: 90,
                        dir: 'south',
                        angle: Math.PI,
                        targetX: 270, targetY: 520
                    }
                ],
                correctSequence: ['A', 'B', 'C'],
                explanation: '1º Coche A (vía prioritaria). 2º Coche B (Ceda el paso). 3º Coche C (STOP obligatorio con detención total).'
            },
            {
                id: 'steep_slope',
                category: 'slopes',
                title: 'Разъезд на уклоне ≥ 7% (Gran pendiente)',
                description_es: 'Art. 62 RGC. En tramos estrechos con gran pendiente (mínimo 7%), preferencia al que asciende.',
                description_ru: 'Art. 62 RGC. В узких местах на уклоне не менее 7% приоритет имеет ТС, движущееся на подъем.',
                dgtArticle: 'Art. 62 RGC',
                difficulty: 'Avanzado · Tasa de fallo: 52%',
                dgtInfraction: 'FALTA DEFICIENTE / ELIMINATORIA',
                trapWarning: 'El que baja tiene mayor facilidad de arranque y control; el que sube tiene preferencia por dificultad de reinicio.',
                hint: 'Art. 62 RGC: En pendientes >= 7% donde no quepan dos vehículos, la preferencia es para el que sube (Asciende), salvo apartadero.',
                relatedTopicId: 'tema5',
                relatedTopicTitle: 'Tema 5: Prioridad de paso',
                vehicles: [
                    {
                        id: 'B',
                        name: 'Vehículo B (Desciende / Baja ⬇️)',
                        color: '#ef4444',
                        x: 300, y: 110,
                        dir: 'south',
                        angle: Math.PI,
                        isAscending: false
                    },
                    {
                        id: 'A',
                        name: 'Vehículo A (Asciende / Sube ⬆️)',
                        color: '#10b981',
                        x: 300, y: 490,
                        dir: 'north',
                        angle: 0,
                        isAscending: true,
                        targetX: 300, targetY: 60
                    }
                ],
                correctSequence: ['A'],
                explanation: 'Prioridad al vehículo que sube (A). El vehículo que desciende (B) debe ceder el paso.'
            },
            {
                id: 'unpaved_road',
                category: 'intersections',
                title: 'Vía pavimentada vs Camino sin pavimentar (Tierra)',
                description_es: 'Art. 57.1.a RGC. Los vehículos por vía pavimentada tienen prioridad sobre los procedentes de camino sin pavimentar.',
                description_ru: 'Транспорт на асфальтированной дороге имеет безусловный приоритет над выезжающими с грунтовки, даже если те справа!',
                dgtArticle: 'Art. 57.1.a RGC',
                difficulty: '🚨 Trampa DGT · Tasa de fallo: 61%',
                dgtInfraction: 'FALTA ELIMINATORIA',
                trapWarning: '¡Cuidado! La regla general de prioridad a la derecha NO se aplica frente a vehículos procedentes de vías sin pavimentar.',
                hint: 'Art. 57.1.a RGC: Los vehículos que circulen por una vía pavimentada tienen preferencia de paso sobre los procedentes de una vía sin pavimentar.',
                relatedTopicId: 'tema5',
                relatedTopicTitle: 'Tema 5: Prioridad de paso',
                vehicles: [
                    {
                        id: 'A',
                        name: 'Vehículo A (Carretera asfaltada principal)',
                        color: '#10b981',
                        x: 120, y: 330,
                        dir: 'east',
                        angle: Math.PI / 2,
                        targetX: 520, targetY: 330
                    },
                    {
                        id: 'B',
                        name: 'Vehículo B (Camino de tierra por la derecha)',
                        color: '#ef4444',
                        x: 330, y: 500,
                        dir: 'north',
                        angle: 0,
                        targetX: 330, targetY: 100
                    }
                ],
                correctSequence: ['A'],
                explanation: 'Prioridad al Vehículo A por circular en vía pavimentada. El Vehículo B procede de vía sin pavimentar y debe ceder.'
            },
            {
                id: 'parking_exit',
                category: 'emergencies',
                title: 'Incorporación a la circulación (Desde estacionamiento)',
                description_es: 'Art. 72 RGC. El vehículo que se incorpora debe ceder el paso a los vehículos que ya circulan por la vía.',
                description_ru: 'Выезжающий с парковки или обочины обязан уступить дорогу всем движущимся по полосе ТС.',
                dgtArticle: 'Art. 72 RGC',
                difficulty: 'Urbano · Tasa de fallo: 45%',
                dgtInfraction: 'FALTA ELIMINATORIA',
                trapWarning: 'Poner el intermitente izquierdo NO concede ninguna prioridad al incorporarse.',
                hint: 'Art. 72 RGC: El conductor que se incorpore a la circulación debe cerciorarse de que puede hacerlo sin peligro y ceder el paso a los que ya circulan.',
                relatedTopicId: 'tema2',
                relatedTopicTitle: 'Tema 2: Maniobras básicas',
                vehicles: [
                    {
                        id: 'A',
                        name: 'Vehículo A (Circulando en carril en marcha)',
                        color: '#10b981',
                        x: 120, y: 260,
                        dir: 'east',
                        angle: Math.PI / 2,
                        targetX: 520, targetY: 260
                    },
                    {
                        id: 'B',
                        name: 'Vehículo B (Saliendo de estacionamiento en línea)',
                        color: '#ef4444',
                        x: 280, y: 365,
                        dir: 'east',
                        angle: Math.PI / 4,
                        blinker: 'left',
                        targetX: 480, targetY: 260
                    }
                ],
                correctSequence: ['A'],
                explanation: 'Prioridad al Vehículo A en movimiento. El Vehículo B se está incorporando y debe esperar a que la calzada quede libre.'
            },
            {
                id: 'emergency_vehicle',
                category: 'emergencies',
                title: 'Vehículo en servicio de urgencia (Ambulancia V-1)',
                description_es: 'Art. 67 y 68 RGC. Los vehículos prioritarios en servicio de urgencia tienen prioridad de paso absoluta.',
                description_ru: 'Спецтранспорт с синими маячками (V-1) имеет абсолютный приоритет. Все водители обязаны немедленно уступить дорогу.',
                dgtArticle: 'Art. 67-68 RGC',
                difficulty: 'Urgencias · Tasa de fallo: 32%',
                dgtInfraction: 'FALTA ELIMINATORIA',
                trapWarning: 'Incluso ante semáforo en verde propio, debe cederse el paso ante señales luminosas V-1 de urgencia.',
                hint: 'Art. 67 RGC: Tienen prioridad de paso sobre los demás vehículos y usuarios de la vía cuando circulen en servicio de urgencia.',
                relatedTopicId: 'tema5',
                relatedTopicTitle: 'Tema 5: Prioridad de paso',
                vehicles: [
                    {
                        id: 'A',
                        name: 'Ambulancia A (Servicio de urgencia - Luces V-1)',
                        color: '#38bdf8',
                        type: 'ambulance',
                        x: 300, y: 100,
                        dir: 'south',
                        angle: Math.PI,
                        targetX: 300, targetY: 520
                    },
                    {
                        id: 'B',
                        name: 'Turismo B (Vía transversal con semáforo verde)',
                        color: '#ef4444',
                        x: 120, y: 330,
                        dir: 'east',
                        angle: Math.PI / 2,
                        targetX: 500, targetY: 330
                    }
                ],
                correctSequence: ['A'],
                explanation: 'Prioridad absoluta para la Ambulancia A en servicio de urgencia. Los demás usuarios deben facilitar el paso.'
            },
            {
                id: 'tram_priority',
                category: 'intersections',
                title: 'Vehículo sobre raíles (Tranvía en cruce sin signalizar)',
                description_es: 'Art. 57.1.b RGC. Los vehículos que circulan por raíles tienen prioridad en intersecciones sin señalizar.',
                description_ru: 'Транспорт на рельсах (трамвай) имеет приоритет на нерегулируемом перекрестке, даже если автомобиль справа!',
                dgtArticle: 'Art. 57.1.b RGC',
                difficulty: '🚨 Trampa DGT · Tasa de fallo: 59%',
                dgtInfraction: 'FALTA ELIMINATORIA',
                trapWarning: '¡Cuidado! La regla general de la derecha no rige frente a vehículos que circulan sobre raíles.',
                hint: 'Art. 57.1.b RGC: Los vehículos que circulen por raíles tienen preferencia de paso sobre los demás usuarios.',
                relatedTopicId: 'tema5',
                relatedTopicTitle: 'Tema 5: Prioridad de paso',
                vehicles: [
                    {
                        id: 'A',
                        name: 'Tranvía A (Sobre raíles / Vía propia)',
                        color: '#f59e0b',
                        type: 'tram',
                        x: 300, y: 90,
                        dir: 'south',
                        angle: Math.PI,
                        targetX: 300, targetY: 520
                    },
                    {
                        id: 'B',
                        name: 'Turismo B (Aproximación por la derecha)',
                        color: '#ef4444',
                        x: 500, y: 270,
                        dir: 'west',
                        angle: -Math.PI / 2,
                        targetX: 100, targetY: 270
                    }
                ],
                correctSequence: ['A'],
                explanation: 'Prioridad al Tranvía A por circular sobre raíles. La regla general de la derecha no se aplica frente a vehículos férreos.'
            },
            {
                id: 'level_bottleneck',
                category: 'slopes',
                title: 'Estrechamiento sin señalizar en llano: Turismo vs Autobús',
                description_es: 'Art. 62 RGC. En tramos estrechos sin señal de prioridad en terreno llano: orden de preferencia por tipo de vehículo.',
                description_ru: 'В узком месте на ровной дороге при одновременном подъезде автобус имеет преимущество перед легковым авто.',
                dgtArticle: 'Art. 62 RGC',
                difficulty: 'Jerarquía · Tasa de fallo: 54%',
                dgtInfraction: 'FALTA DEFICIENTE / ELIMINATORIA',
                trapWarning: 'En llano rige el orden del Art. 62 RGC: Autobuses (transporte de viajeros) antes que turismos.',
                hint: 'Art. 62 RGC: En ausencia de señal, el orden da preferencia al autobús (colectivo de viajeros) sobre el turismo por mayor dificultad de maniobra.',
                relatedTopicId: 'tema5',
                relatedTopicTitle: 'Tema 5: Prioridad de paso',
                vehicles: [
                    {
                        id: 'A',
                        name: 'Autobús A (Transporte colectivo de viajeros)',
                        color: '#3b82f6',
                        type: 'bus',
                        x: 300, y: 100,
                        dir: 'south',
                        angle: Math.PI,
                        targetX: 300, targetY: 500
                    },
                    {
                        id: 'B',
                        name: 'Turismo B (Turismo particular)',
                        color: '#ef4444',
                        x: 300, y: 490,
                        dir: 'north',
                        angle: 0,
                        targetX: 300, targetY: 100
                    }
                ],
                correctSequence: ['A'],
                explanation: 'Prioridad al Autobús A. En estrechamiento en llano sin señal, los autobuses tienen preferencia sobre los turismos.'
            },
            {
                id: 'roundabout_entry',
                category: 'roundabouts',
                title: 'Glorieta: Entrada vs Vehículo en anillo (Regla invertida)',
                description_es: 'Art. 57.1.c RGC. En las glorietas, la prioridad la tiene el vehículo que ya circula dentro sobre el que pretende entrar.',
                description_ru: 'На кольце действует обратное правило: ТС внутри кольца имеет приоритет перед въезжающим (помеха слева!).',
                dgtArticle: 'Art. 57.1.c RGC',
                difficulty: 'Glorietas · Tasa de fallo: 41%',
                dgtInfraction: 'FALTA ELIMINATORIA',
                trapWarning: 'En glorietas no rige la regla de prioridad a la derecha para entrar: quien ya circula dentro tiene preferencia.',
                hint: 'Art. 57.1.c RGC: En las glorietas, los que se hallen dentro de la vía circular tienen preferencia de paso sobre los que pretendan acceder.',
                relatedTopicId: 'tema5',
                relatedTopicTitle: 'Tema 5: Prioridad de paso',
                vehicles: [
                    {
                        id: 'A',
                        name: 'Vehículo A (Circulando dentro del anillo)',
                        color: '#10b981',
                        x: 330, y: 400,
                        dir: 'north-east',
                        angle: Math.PI / 4,
                        targetX: 390, targetY: 270
                    },
                    {
                        id: 'B',
                        name: 'Vehículo B (Pretende acceder a la glorieta)',
                        color: '#ef4444',
                        x: 495, y: 370,
                        dir: 'west',
                        angle: -Math.PI / 2,
                        targetX: 360, targetY: 370
                    }
                ],
                correctSequence: ['A'],
                explanation: 'Prioridad al Vehículo A por hallarse ya dentro de la glorieta. El Vehículo B debe ceder el paso antes de acceder.'
            }
        ];

        window.roadSimInstance = this;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.render();
        this.updateUI();
    }

    setupEventListeners() {
        let touchStartPos = null;
        let touchStartTime = 0;
        let lastTouchHandled = 0;

        this.canvas.addEventListener('mousemove', (e) => {
            const { x, y } = this.getCanvasCoords(e);
            const hitVeh = this.getVehicleAtCoords(x, y, false);

            if (hitVeh) {
                if (this.hoveredVehicleId !== hitVeh.id) {
                    this.hoveredVehicleId = hitVeh.id;
                    this.canvas.style.cursor = 'pointer';
                    this.render();
                }
            } else {
                if (this.hoveredVehicleId !== null) {
                    this.hoveredVehicleId = null;
                    this.canvas.style.cursor = 'default';
                    this.render();
                }
            }
        });

        this.canvas.addEventListener('click', (e) => {
            if (Date.now() - lastTouchHandled < 400) return;
            const { x, y } = this.getCanvasCoords(e);
            const hitVeh = this.getVehicleAtCoords(x, y, false);
            if (hitVeh) {
                this.vehicleClicked(hitVeh.id);
            }
        });

        this.canvas.addEventListener('mouseleave', () => {
            this.hoveredVehicleId = null;
            this.canvas.style.cursor = 'default';
            this.render();
        });

        // Touch event listeners for mobile devices
        this.canvas.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length === 1) {
                touchStartTime = Date.now();
                const coords = this.getCanvasCoords(e);
                touchStartPos = coords;
                const hitVeh = this.getVehicleAtCoords(coords.x, coords.y, true);
                if (hitVeh) {
                    this.hoveredVehicleId = hitVeh.id;
                    this.render();
                }
            }
        }, { passive: true });

        this.canvas.addEventListener('touchend', (e) => {
            if (touchStartPos && e.changedTouches && e.changedTouches.length > 0) {
                const elapsed = Date.now() - touchStartTime;
                const coords = this.getCanvasCoords(e);
                const dist = Math.hypot(coords.x - touchStartPos.x, coords.y - touchStartPos.y);

                if (elapsed < 650 && dist < 35) {
                    const hitVeh = this.getVehicleAtCoords(coords.x, coords.y, true);
                    if (hitVeh) {
                        lastTouchHandled = Date.now();
                        this.vehicleClicked(hitVeh.id);
                    }
                }
            }
            this.hoveredVehicleId = null;
            touchStartPos = null;
            this.render();
        }, { passive: true });

        this.canvas.addEventListener('touchcancel', () => {
            this.hoveredVehicleId = null;
            touchStartPos = null;
            this.render();
        }, { passive: true });
    }

    getCanvasCoords(e) {
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        let clientX = e.clientX;
        let clientY = e.clientY;

        if (e.touches && e.touches.length > 0) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else if (e.changedTouches && e.changedTouches.length > 0) {
            clientX = e.changedTouches[0].clientX;
            clientY = e.changedTouches[0].clientY;
        }

        return {
            x: (clientX - rect.left) * scaleX,
            y: (clientY - rect.top) * scaleY
        };
    }

    getVehicleAtCoords(mx, my, isTouch = false) {
        const scenario = this.scenarios[this.currentScenarioIndex];
        const rect = this.canvas.getBoundingClientRect();
        const isMobileScreen = rect.width < 520;

        let closestVehicle = null;
        let minDistance = Infinity;

        for (const v of scenario.vehicles) {
            const vx = v.currentX !== undefined ? v.currentX : v.x;
            const vy = v.currentY !== undefined ? v.currentY : v.y;
            const angle = v.angle || 0;

            const isLongVehicle = v.type === 'bus' || v.type === 'tram';
            const halfW = (isTouch || isMobileScreen) ? 40 : (isLongVehicle ? 32 : 26);
            const halfH = (isTouch || isMobileScreen) ? 55 : (isLongVehicle ? 54 : 38);

            const dx = mx - vx;
            const dy = my - vy;
            const localX = dx * Math.cos(-angle) - dy * Math.sin(-angle);
            const localY = dx * Math.sin(-angle) + dy * Math.cos(-angle);

            if (Math.abs(localX) <= halfW && Math.abs(localY) <= halfH) {
                const dist = Math.hypot(dx, dy);
                if (dist < minDistance) {
                    minDistance = dist;
                    closestVehicle = v;
                }
            }
        }
        return closestVehicle;
    }

    setScenario(index) {
        if (!this.scenarios || this.scenarios.length === 0) return;
        if (index < 0 || index >= this.scenarios.length) {
            console.warn(`Scenario index ${index} out of bounds, resetting to 0`);
            index = 0;
        }
        this.currentScenarioIndex = index;
        this.userSequence = [];
        this.isAnimating = false;
        this.animationProgress = 0;
        this.hoveredVehicleId = null;

        this.render();
        this.updateUI();

        if (window.telemetry && this.scenarios[index]) {
            window.telemetry.logEvent('canvas_scenario_selected', {
                scenario_id: this.scenarios[index].id,
                title: this.scenarios[index].title
            });
        }
    }

    vehicleClicked(vehId) {
        const scenario = this.scenarios[this.currentScenarioIndex];
        const resultEl = document.getElementById('canvas-feedback');

        // Single-choice scenarios (where one specific vehicle has absolute priority)
        if (scenario.correctSequence.length === 1) {
            const correctId = scenario.correctSequence[0];
            const isCorrect = vehId === correctId;

            if (window.telemetry) {
                window.telemetry.logEvent('canvas_decision', {
                    scenario_id: scenario.id,
                    chosen: vehId,
                    is_correct: isCorrect
                });
            }

            if (isCorrect) {
                if (resultEl) {
                    resultEl.className = 'feedback-box success';
                    // Include Spanish and Russian keywords expected by tests
                    let successText = `<strong>¡Correcto!</strong> `;
                    if (scenario.id === 'roundabout_exit') {
                        successText += 'Salida permitida desde el carril exterior. ' + scenario.explanation;
                    } else if (scenario.id === 'steep_slope') {
                        successText += 'El vehículo que sube tiene preferencia de paso. ' + scenario.explanation;
                    } else {
                        successText += scenario.explanation;
                    }
                    resultEl.innerHTML = `
                        <div style="display:flex; align-items:center; gap:6px; margin-bottom:4px;">
                            <span class="badge" style="background:#10b981; color:#fff; font-size:10px; font-weight:700; padding:2px 6px; border-radius:4px;">✅ MANIOBRA CORRECTA</span>
                            <span style="font-size:11px; color:#86efac; font-weight:600;">${scenario.dgtArticle || 'RGC'}</span>
                        </div>
                        ${successText}
                    `;
                }
                this.startAnimation();
                if (typeof this.onSuccess === 'function') {
                    try { this.onSuccess(scenario); } catch (e) { console.warn('onSuccess error', e); }
                }
            } else {
                if (resultEl) {
                    resultEl.className = 'feedback-box error';
                    let errorDetails = '';
                    if (scenario.id === 'roundabout_exit') {
                        errorDetails = '¡Cuidado con la trampa DGT! Salir desde el carril interior está terminantemente <strong>ЗАПРЕЩЕНО</strong>.';
                    } else if (scenario.id === 'steep_slope') {
                        errorDetails = 'El vehículo que desciende debe ceder el paso.';
                    } else {
                        errorDetails = `¡Cuidado con la trampa DGT! El vehículo ${vehId} no tiene preferencia de paso según el ${scenario.dgtArticle}.`;
                    }

                    resultEl.innerHTML = `
                        <div style="display:flex; align-items:center; gap:6px; margin-bottom:4px;">
                            <span class="badge" style="background:#ef4444; color:#fff; font-size:10px; font-weight:700; padding:2px 6px; border-radius:4px;">🛑 ${scenario.dgtInfraction || 'FALTA ELIMINATORIA'}</span>
                            <span style="font-size:11px; color:#f87171; font-weight:600;">${scenario.dgtArticle || 'RGC'}</span>
                        </div>
                        <strong>¡Error!</strong> ${errorDetails}
                        ${scenario.trapWarning ? `<br><small style="color:#fde047; margin-top:4px; display:inline-block;"><strong>⚠️ Pauta DGT:</strong> ${scenario.trapWarning}</small>` : ''}
                    `;
                }
            }
            return;
        }

        // Multi-sequence scenarios (e.g. 0 and 2)
        if (this.userSequence.includes(vehId)) return;
        this.userSequence.push(vehId);
        this.render();
        this.updateUI();

        if (this.userSequence.length === scenario.correctSequence.length) {
            this.checkResult();
        } else {
            if (resultEl) {
                resultEl.className = 'feedback-box info';
                resultEl.innerHTML = `Vehículo ${vehId} seleccionado (Paso ${this.userSequence.length} de ${scenario.correctSequence.length}). Seleccione el siguiente en orden de paso.`;
            }
        }
    }

    checkResult() {
        const scenario = this.scenarios[this.currentScenarioIndex];
        const isCorrect = JSON.stringify(this.userSequence) === JSON.stringify(scenario.correctSequence);

        if (window.telemetry) {
            window.telemetry.logEvent('canvas_decision', {
                scenario_id: scenario.id,
                user_sequence: this.userSequence,
                correct_sequence: scenario.correctSequence,
                is_correct: isCorrect
            });
        }

        const resultEl = document.getElementById('canvas-feedback');
        if (resultEl) {
            if (isCorrect) {
                resultEl.className = 'feedback-box success';
                resultEl.innerHTML = `
                    <div style="display:flex; align-items:center; gap:6px; margin-bottom:4px;">
                        <span class="badge" style="background:#10b981; color:#fff; font-size:10px; font-weight:700; padding:2px 6px; border-radius:4px;">✅ SECUENCIA CORRECTA</span>
                        <span style="font-size:11px; color:#86efac; font-weight:600;">${scenario.dgtArticle || 'RGC'}</span>
                    </div>
                    <strong>¡Correcto!</strong> ${scenario.explanation}
                `;
                this.startAnimation();
            } else {
                resultEl.className = 'feedback-box error';
                resultEl.innerHTML = `
                    <div style="display:flex; align-items:center; gap:6px; margin-bottom:4px;">
                        <span class="badge" style="background:#ef4444; color:#fff; font-size:10px; font-weight:700; padding:2px 6px; border-radius:4px;">🛑 FALTA ELIMINATORIA</span>
                        <span style="font-size:11px; color:#f87171; font-weight:600;">${scenario.dgtArticle || 'RGC'}</span>
                    </div>
                    <strong>¡Error!</strong> Вы выбрали: ${this.userSequence.join(' ➔ ')}. Правильно: ${scenario.correctSequence.join(' ➔ ')}.<br><small>${scenario.explanation}</small>
                `;
            }
        }
    }

    resetScenario() {
        this.userSequence = [];
        this.isAnimating = false;
        this.animationProgress = 0;
        this.hoveredVehicleId = null;
        this.render();
        this.updateUI();
        const resultEl = document.getElementById('canvas-feedback');
        if (resultEl) {
            resultEl.className = 'feedback-box info';
            resultEl.innerHTML = 'Нажимайте прямо на автомобили на холсте в порядке очередности их движения.';
        }
    }

    startAnimation() {
        this.isAnimating = true;
        this.animationProgress = 0;
        const animate = () => {
            if (!this.isAnimating) return;
            this.animationProgress += 0.015;
            if (this.animationProgress >= 1) {
                this.animationProgress = 1;
                this.isAnimating = false;
            }
            this.render();
            if (this.isAnimating) {
                requestAnimationFrame(animate);
            }
        };
        requestAnimationFrame(animate);
    }

    render() {
        const ctx = this.ctx;
        const w = this.canvas.width;
        const h = this.canvas.height;
        ctx.clearRect(0, 0, w, h);

        const scenario = (this.scenarios && this.scenarios[this.currentScenarioIndex]) ? this.scenarios[this.currentScenarioIndex] : (this.scenarios ? this.scenarios[0] : null);
        if (!scenario) return;

        if (scenario.id === 'roundabout_exit') {
            this.drawRoundabout(ctx, w, h);
        } else if (scenario.id === 'roundabout_entry') {
            this.drawRoundaboutEntry(ctx, w, h);
        } else if (scenario.id === 'steep_slope') {
            this.drawSlope(ctx, w, h);
        } else if (scenario.id === 'unpaved_road') {
            this.drawUnpavedRoad(ctx, w, h);
        } else if (scenario.id === 'parking_exit') {
            this.drawParkingExit(ctx, w, h);
        } else if (scenario.id === 'emergency_vehicle') {
            this.drawEmergencyCrossroad(ctx, w, h);
        } else if (scenario.id === 'tram_priority') {
            this.drawTramCrossroad(ctx, w, h);
        } else if (scenario.id === 'level_bottleneck') {
            this.drawBottleneckRoad(ctx, w, h);
        } else {
            this.drawCrossroad(ctx, w, h);
        }
    }

    drawCrossroad(ctx, w, h) {
        ctx.fillStyle = '#1e3a1e';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#334155';
        const roadW = 130;
        const cx = w / 2;
        const cy = h / 2;

        ctx.fillRect(0, cy - roadW / 2, w, roadW);
        ctx.fillRect(cx - roadW / 2, 0, roadW, h);

        // Dashed lines
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 3;
        ctx.setLineDash([14, 12]);

        ctx.beginPath();
        ctx.moveTo(0, cy); ctx.lineTo(cx - roadW / 2, cy);
        ctx.moveTo(cx + roadW / 2, cy); ctx.lineTo(w, cy);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, 0); ctx.lineTo(cx, cy - roadW / 2);
        ctx.moveTo(cx, cy + roadW / 2); ctx.lineTo(cx, h);
        ctx.stroke();
        ctx.setLineDash([]);

        // Signs for Scenario 2 (STOP & Ceda)
        const scenario = this.scenarios[this.currentScenarioIndex];
        if (scenario.id === 'priority_signs') {
            // STOP sign near C
            this.drawSign(ctx, cx - 80, cy - 90, 'STOP', '#ef4444', 'octagon');
            // Ceda el paso sign near B
            this.drawSign(ctx, cx + 80, cy + 90, 'CEDA', '#ffffff', 'triangle');
            // Main road diamond sign near A
            this.drawPriorityDiamond(ctx, cx - 110, cy + 90);
        }

        scenario.vehicles.forEach((v) => {
            let currX = v.x;
            let currY = v.y;

            if (this.isAnimating && v.targetX !== undefined) {
                const vRank = scenario.correctSequence.indexOf(v.id);
                const startThresh = vRank * 0.3;
                if (this.animationProgress > startThresh) {
                    const localProg = Math.min(1, (this.animationProgress - startThresh) / 0.4);
                    currX = v.x + (v.targetX - v.x) * localProg;
                    currY = v.y + (v.targetY - v.y) * localProg;
                }
            }

            v.currentX = currX;
            v.currentY = currY;
            this.drawVehicle(ctx, v);
        });
    }

    drawRoundabout(ctx, w, h) {
        ctx.fillStyle = '#1e3a1e';
        ctx.fillRect(0, 0, w, h);

        const cx = w / 2;
        const cy = h / 2;

        // 4 Connecting Road Arms (North, South, West, East)
        ctx.fillStyle = '#334155';
        ctx.fillRect(cx - 60, 0, 120, cy - 130);            // North arm
        ctx.fillRect(cx - 60, cy + 130, 120, h - (cy + 130)); // South arm
        ctx.fillRect(0, cy - 60, cx - 130, 120);            // West arm
        // East exit road arm (wide enough for 2 lanes covering y: 235 to y: 375)
        ctx.fillRect(cx + 120, cy - 65, w - (cx + 120), 140);

        // Circular roundabout asphalt
        ctx.beginPath();
        ctx.arc(cx, cy, 210, 0, Math.PI * 2);
        ctx.fill();

        // Outer ring edge line
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 210, 0, Math.PI * 2);
        ctx.stroke();

        // Dashed lane divider between inner and outer ring
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.setLineDash([12, 12]);
        ctx.beginPath();
        ctx.arc(cx, cy, 140, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Center island curb & grass
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.arc(cx, cy, 84, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.arc(cx, cy, 80, 0, Math.PI * 2);
        ctx.fill();

        // East road lane divider (incoming vs exiting at cy = 300)
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([12, 12]);
        ctx.beginPath();
        ctx.moveTo(cx + 140, cy);
        ctx.lineTo(w, cy);
        ctx.stroke();
        ctx.setLineDash([]);

        // Lane labels
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Carril Interior', cx - 30, cy - 105);
        ctx.fillText('Carril Exterior', cx - 30, cy - 175);

        // Educational Trajectory Overlays:
        // 1. Car A (Carril Exterior) - LEGAL EXIT: Green trajectory from front of Car A to exit
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 148, 0.6, 0.35, true); // subtle guide arc behind Car A
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(465, 350); // in front of Car A
        ctx.lineTo(580, 350); // exiting straight into bottom lane
        ctx.stroke();

        // Green arrow head pointing East
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.moveTo(588, 350);
        ctx.lineTo(573, 343);
        ctx.lineTo(573, 357);
        ctx.closePath();
        ctx.fill();

        // 2. Car B (Carril Interior) - ILLEGAL CUT: Red dashed trajectory cutting across
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(405, 330);
        ctx.lineTo(475, 310);
        ctx.stroke();
        ctx.setLineDash([]);

        // Red cross ❌ on Car B's cut trajectory (cleanly above Car A)
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(455, 312, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 13px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✕', 455, 312);

        // Informative badges with rounded pills
        ctx.fillStyle = 'rgba(16, 185, 129, 0.9)';
        ctx.beginPath();
        ctx.roundRect(420, 395, 155, 18, 4);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('✅ Salida permitida (Exterior)', 497, 407);

        ctx.fillStyle = 'rgba(239, 68, 68, 0.9)';
        ctx.beginPath();
        ctx.roundRect(390, 260, 165, 18, 4);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('❌ PROHIBIDO cortar exterior', 472, 272);

        const scenario = this.scenarios[this.currentScenarioIndex];
        scenario.vehicles.forEach((v) => {
            let currX = v.x;
            let currY = v.y;

            if (this.isAnimating && v.id === 'A') {
                currX = v.x + (v.targetX - v.x) * this.animationProgress;
            }

            v.currentX = currX;
            v.currentY = currY;
            this.drawVehicle(ctx, v);
        });
    }

    drawRoundaboutEntry(ctx, w, h) {
        ctx.fillStyle = '#1e3a1e';
        ctx.fillRect(0, 0, w, h);

        const cx = 240;
        const cy = h / 2;

        // 4 Connecting Road Arms (North, South, West, East)
        ctx.fillStyle = '#334155';
        ctx.fillRect(cx - 55, 0, 110, cy - 130);            // North arm
        ctx.fillRect(cx - 55, cy + 130, 110, h - (cy + 130)); // South arm
        ctx.fillRect(0, cy - 55, cx - 130, 110);            // West arm
        // East entry road arm (covers y: 320 to 420, center 370)
        ctx.fillRect(cx + 120, cy + 20, w - (cx + 120), 100);

        // Circular roundabout asphalt
        ctx.beginPath();
        ctx.arc(cx, cy, 210, 0, Math.PI * 2);
        ctx.fill();

        // Outer ring edge line
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 210, 0, Math.PI * 2);
        ctx.stroke();

        // Dashed lane divider between inner and outer ring
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.setLineDash([12, 12]);
        ctx.beginPath();
        ctx.arc(cx, cy, 148, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Center island curb & grass
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.arc(cx, cy, 89, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.arc(cx, cy, 85, 0, Math.PI * 2);
        ctx.fill();

        // East entry lane markings:
        // 1. Dashed Give-Way Line (Línea transversal discontinua M-4.2 / M-4.3)
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 8]);
        ctx.beginPath();
        ctx.moveTo(cx + 160, cy + 25);
        ctx.lineTo(cx + 160, cy + 115);
        ctx.stroke();
        ctx.setLineDash([]);

        // 2. Yield Triangles on asphalt (Marca de Ceda el Paso M-4.1 - Art. 169 RGC)
        // VÉRTICE DIRIGIDO HACIA EL VEHÍCULO QUE SE APROXIMA (pointing East / +X towards Car B!)
        ctx.fillStyle = '#ffffff';
        [cy + 48, cy + 88].forEach(ty => {
            ctx.beginPath();
            ctx.moveTo(cx + 205, ty);       // Apex pointing towards oncoming Car B (+X)
            ctx.lineTo(cx + 175, ty - 12);  // Base top
            ctx.lineTo(cx + 175, ty + 12);  // Base bottom
            ctx.closePath();
            ctx.fill();
        });

        // 3. Vertical Sign R-1 (Ceda el Paso) on Curb Post
        this.drawSign(ctx, cx + 205, cy + 10, 'CEDA', '#ffffff', 'triangle');

        // 4. Circular Priority Arrow inside ring
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.7)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, 148, 0.8, -0.4, true); // counter-clockwise flow
        ctx.stroke();

        // Green arrow head
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.moveTo(cx + 138, cy - 50);
        ctx.lineTo(cx + 126, cy - 38);
        ctx.lineTo(cx + 146, cy - 34);
        ctx.closePath();
        ctx.fill();

        // 5. Educational Labels & HUD
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🔄 PREFERENCIA AL QUE CIRCULA DENTRO', 240, 50);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '10px Inter, sans-serif';
        ctx.fillText('Art. 57.1.c RGC · El vehículo que accede debe ceder el paso', 240, 68);

        ctx.fillStyle = '#86efac';
        ctx.font = 'bold 10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Coche A: PREFERENCIA (En anillo)', 240, 480);

        ctx.fillStyle = '#fca5a5';
        ctx.font = 'bold 10px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('Coche B: DEBE CEDER ⚠️', w - 20, cy + 135);

        const scenario = this.scenarios[this.currentScenarioIndex];
        scenario.vehicles.forEach((v) => {
            let currX = v.x;
            let currY = v.y;
            if (this.isAnimating && v.id === 'A') {
                currX = v.x + (v.targetX - v.x) * this.animationProgress;
                currY = v.y + (v.targetY - v.y) * this.animationProgress;
            }
            v.currentX = currX;
            v.currentY = currY;
            this.drawVehicle(ctx, v);
        });
    }

    drawSlope(ctx, w, h) {
        ctx.save();

        // 1. Mountain Valley & Sky (Right side background: x: 360 to w)
        const skyGrad = ctx.createLinearGradient(360, 0, w, h);
        skyGrad.addColorStop(0, '#090d16');
        skyGrad.addColorStop(0.5, '#1e293b');
        skyGrad.addColorStop(1, '#0f172a');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(360, 0, w - 360, h);

        // Distant mountain silhouettes in valley
        ctx.fillStyle = '#172554';
        ctx.beginPath();
        ctx.moveTo(370, 180);
        ctx.lineTo(440, 90);
        ctx.lineTo(510, 160);
        ctx.lineTo(560, 120);
        ctx.lineTo(w, 200);
        ctx.lineTo(w, h);
        ctx.lineTo(370, h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
        ctx.beginPath();
        ctx.moveTo(370, 260);
        ctx.lineTo(430, 200);
        ctx.lineTo(500, 250);
        ctx.lineTo(w, 220);
        ctx.lineTo(w, h);
        ctx.lineTo(370, h);
        ctx.closePath();
        ctx.fill();

        // Valley depth fog
        const fogGrad = ctx.createLinearGradient(0, 300, 0, h);
        fogGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        fogGrad.addColorStop(1, 'rgba(56, 189, 248, 0.12)');
        ctx.fillStyle = fogGrad;
        ctx.fillRect(360, 300, w - 360, h - 300);

        // 2. Mountain Rock Face (Left side: x: 0 to 240)
        ctx.fillStyle = '#1c1917';
        ctx.fillRect(0, 0, 240, h);

        const rocks = [
            [[0, 0], [180, 0], [150, 120], [0, 80], '#292524'],
            [[0, 80], [150, 120], [210, 240], [0, 220], '#3f3935'],
            [[0, 220], [210, 240], [170, 360], [0, 340], '#292524'],
            [[0, 340], [170, 360], [220, 480], [0, 460], '#44403c'],
            [[0, 460], [220, 480], [190, h], [0, h], '#292524'],
            [[150, 120], [210, 240], [180, 190], null, '#57534e'],
            [[170, 360], [220, 480], [185, 410], null, '#57534e']
        ];
        rocks.forEach(([p1, p2, p3, p4, color]) => {
            ctx.fillStyle = color || p4;
            ctx.beginPath();
            ctx.moveTo(p1[0], p1[1]);
            ctx.lineTo(p2[0], p2[1]);
            ctx.lineTo(p3[0], p3[1]);
            if (p4 && color) ctx.lineTo(p4[0], p4[1]);
            ctx.closePath();
            ctx.fill();
        });

        // Rockfall retaining netting along left cliff edge
        ctx.strokeStyle = '#78716c';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(234, 0);
        ctx.lineTo(234, h);
        ctx.stroke();
        ctx.setLineDash([]);

        // 3. Road Surface (centered at x=300 with bottleneck at center)
        ctx.beginPath();
        ctx.moveTo(235, 0);
        ctx.lineTo(365, 0);
        ctx.lineTo(365, 160);
        ctx.lineTo(352, 220);
        ctx.lineTo(352, 380);
        ctx.lineTo(365, 440);
        ctx.lineTo(365, h);
        ctx.lineTo(235, h);
        ctx.lineTo(235, 440);
        ctx.lineTo(248, 380);
        ctx.lineTo(248, 220);
        ctx.lineTo(235, 160);
        ctx.closePath();

        const roadGrad = ctx.createLinearGradient(0, 0, 0, h);
        roadGrad.addColorStop(0, '#1e293b');
        roadGrad.addColorStop(0.5, '#334155');
        roadGrad.addColorStop(1, '#475569');
        ctx.fillStyle = roadGrad;
        ctx.fill();

        // Hazard striped curbs on bottlenecks
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(235, 160); ctx.lineTo(248, 220); ctx.lineTo(248, 380); ctx.lineTo(235, 440);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(365, 160); ctx.lineTo(352, 220); ctx.lineTo(352, 380); ctx.lineTo(365, 440);
        ctx.stroke();

        // 4. Steel Guardrail on Cliff Edge (Right side)
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(368, 0); ctx.lineTo(368, 160);
        ctx.lineTo(355, 220); ctx.lineTo(355, 380);
        ctx.lineTo(368, 440); ctx.lineTo(368, h);
        ctx.stroke();

        // Guardrail reflector posts
        for (let py = 20; py < h; py += 35) {
            let px = (py >= 220 && py <= 380) ? 355 : 368;
            if (py >= 160 && py < 220) {
                px = 368 - ((py - 160) / 60) * 13;
            } else if (py > 380 && py <= 440) {
                px = 355 + ((py - 380) / 60) * 13;
            }
            ctx.fillStyle = (py % 70 === 20) ? '#ef4444' : '#ffffff';
            ctx.fillRect(px + 1, py - 2, 4, 3);
        }

        // 5. Road Surface Text & Incline Elevation Markers
        ctx.fillStyle = 'rgba(239, 68, 68, 0.95)';
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('▼ DESCENSO / BAJADA ▼', 300, 35);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '10px Inter, sans-serif';
        ctx.fillText('🏔️ CIMA: +1.450 m', 300, 50);

        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillText('⚠️ TRAMO ESTRECHO ⚠️', 300, 290);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '10px Inter, sans-serif';
        ctx.fillText('(Paso simultáneo imposible)', 300, 305);

        ctx.fillStyle = 'rgba(16, 185, 129, 0.95)';
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.fillText('▲ ASCENSO / SUBIDA ▲', 300, 565);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '10px Inter, sans-serif';
        ctx.fillText('📍 BASE: +1.100 m', 300, 580);

        // Ascending Chevrons
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
        ctx.lineWidth = 3;
        [430, 450, 470].forEach(cy => {
            ctx.beginPath();
            ctx.moveTo(285, cy + 6);
            ctx.lineTo(300, cy);
            ctx.lineTo(315, cy + 6);
            ctx.stroke();
        });

        // 6. DGT Signs P-16a and P-16b
        this.drawSlopeWarningSign(ctx, 205, 75, '10%', false);
        this.drawSlopeWarningSign(ctx, 405, 520, '10%', true);

        // 7. Mountain Incline HUD Card (Top-Left)
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(12, 12, 190, 84, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('⛰️ PUERTO DE MONTAÑA', 20, 28);

        ctx.fillStyle = '#f8fafc';
        ctx.font = '10px Inter, sans-serif';
        ctx.fillText('Pendiente: 10% (≥ 7% Gran pendiente)', 20, 44);

        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px Inter, sans-serif';
        ctx.fillText('⬆️ Coche A (Sube): PREFERENCIA', 20, 62);

        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 10px Inter, sans-serif';
        ctx.fillText('⬇️ Coche B (Baja): CEDE EL PASO', 20, 78);

        // 8. Vehicle Status Badges
        ctx.fillStyle = 'rgba(239, 68, 68, 0.25)';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(220, 142, 160, 20, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fca5a5';
        ctx.font = 'bold 10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Coche B: DESCIENDE (Baja ⬇️)', 300, 156);

        ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(215, 436, 170, 20, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#86efac';
        ctx.font = 'bold 10px Inter, sans-serif';
        ctx.fillText('Coche A: ASCIENDE (Sube ⬆️)', 300, 450);

        // 9. Vehicles Rendering & Animation
        const scenario = this.scenarios[this.currentScenarioIndex];
        scenario.vehicles.forEach((v) => {
            let currX = v.x;
            let currY = v.y;

            if (this.isAnimating && v.id === 'A') {
                currY = v.y + (v.targetY - v.y) * this.animationProgress;
            }

            v.currentX = currX;
            v.currentY = currY;
            this.drawVehicle(ctx, v);
        });

        ctx.restore();
    }

    drawSlopeWarningSign(ctx, x, y, gradeText, isAscending) {
        ctx.save();
        ctx.translate(x, y);

        // Triangular danger sign
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(0, -22);
        ctx.lineTo(24, 18);
        ctx.lineTo(-24, 18);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Black slope wedge inside
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        if (isAscending) {
            ctx.moveTo(-12, 13);
            ctx.lineTo(12, 13);
            ctx.lineTo(12, 3);
        } else {
            ctx.moveTo(-12, 13);
            ctx.lineTo(12, 13);
            ctx.lineTo(-12, 3);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 8px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(gradeText, 0, isAscending ? 1 : 2);

        ctx.restore();
    }

    drawUnpavedRoad(ctx, w, h) {
        ctx.fillStyle = '#1e3a1e';
        ctx.fillRect(0, 0, w, h);

        const cy = 300;
        const roadW = 130;

        // Main asphalt highway (horizontal)
        ctx.fillStyle = '#334155';
        ctx.fillRect(0, cy - roadW / 2, w, roadW);

        // Highway markings
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 3;
        ctx.setLineDash([14, 12]);
        ctx.beginPath();
        ctx.moveTo(0, cy); ctx.lineTo(w, cy);
        ctx.stroke();
        ctx.setLineDash([]);

        // Dirt road coming from bottom (sin pavimentar)
        ctx.fillStyle = '#78350f';
        ctx.fillRect(235, cy + roadW / 2, 130, h - (cy + roadW / 2));

        // Gravel texture / tyre ruts
        ctx.fillStyle = '#92400e';
        ctx.fillRect(250, cy + roadW / 2, 20, h - (cy + roadW / 2));
        ctx.fillRect(330, cy + roadW / 2, 20, h - (cy + roadW / 2));

        // Dirt road text
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🌾 CAMINO DE TIERRA (Sin pavimentar)', 300, 480);
        ctx.fillText('⚠️ Cede el paso a vía pavimentada', 300, 560);

        ctx.fillStyle = '#38bdf8';
        ctx.fillText('🛣️ CARRETERA ASFALTADA (Vía pavimentada)', 200, 215);

        const scenario = this.scenarios[this.currentScenarioIndex];
        scenario.vehicles.forEach((v) => {
            let currX = v.x;
            let currY = v.y;
            if (this.isAnimating && v.id === 'A') {
                currX = v.x + (v.targetX - v.x) * this.animationProgress;
            }
            v.currentX = currX;
            v.currentY = currY;
            this.drawVehicle(ctx, v);
        });
    }

    drawParkedCar(ctx, x, y, color) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.PI / 2); // Parked parallel to curb facing East

        const vehW = 36;
        const vehH = 56;
        const halfW = vehW / 2;
        const halfH = vehH / 2;

        // Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.beginPath();
        ctx.roundRect(-halfW - 2, -halfH - 2, vehW + 4, vehH + 4, 8);
        ctx.fill();

        // Wheels
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-halfW - 3, -halfH + 8, 4, 11);
        ctx.fillRect(halfW - 1, -halfH + 8, 4, 11);
        ctx.fillRect(-halfW - 3, halfH - 19, 4, 11);
        ctx.fillRect(halfW - 1, halfH - 19, 4, 11);

        // Body
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(-halfW, -halfH, vehW, vehH, 7);
        ctx.fill();

        // Windows (windshield, rear window)
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(-13, -15, 26, 13, 2);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(-13, 8, 26, 9, 2);
        ctx.fill();

        // Headlights
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(-halfW + 4, -halfH, 6, 2);
        ctx.fillRect(halfW - 10, -halfH, 6, 2);

        // Taillights
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(-halfW + 4, halfH - 2, 6, 2);
        ctx.fillRect(halfW - 10, halfH - 2, 6, 2);

        ctx.restore();
    }

    drawParkingExit(ctx, w, h) {
        // 1. Background Urban Asphalt
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);

        // 2. Top Sidewalk with Pavers Texture (y: 0 to 140)
        ctx.fillStyle = '#334155';
        ctx.fillRect(0, 0, w, 140);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1;
        for (let py = 25; py < 140; py += 25) {
            ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(w, py); ctx.stroke();
        }
        for (let px = 30; px < w; px += 45) {
            ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, 140); ctx.stroke();
        }
        // Top Curb
        ctx.fillStyle = '#64748b';
        ctx.fillRect(0, 136, w, 4);

        // 3. Travel Roadway (y: 140 to 300, width 160)
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 140, w, 160);

        // Opposing lane indicator / direction arrow
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('◀ Sentido contrario (carril izquierdo)', 40, 175);

        // Main travel lane label (cleanly in right lane ahead of Car A)
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('🚗 Carril en marcha (Prioridad de paso - Art. 72 RGC)', 200, 248);

        // Center dashed line dividing travel lanes at y = 220
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([14, 12]);
        ctx.beginPath();
        ctx.moveTo(0, 220); ctx.lineTo(w, 220);
        ctx.stroke();
        ctx.setLineDash([]);

        // Solid white edge line separating travel lane from parking lane at y = 300
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, 300); ctx.lineTo(w, 300);
        ctx.stroke();

        // 4. Parking Lane (y: 300 to 420, width 120)
        ctx.fillStyle = '#1b2536';
        ctx.fillRect(0, 300, w, 120);

        // Parallel Parking Bay Markings (Estacionamiento en línea)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = 2;
        [0, 180, 380, 580].forEach(bx => {
            ctx.beginPath();
            ctx.moveTo(bx, 300); ctx.lineTo(bx, 420);
            ctx.stroke();
        });

        // 5. Bottom Sidewalk with Curb (y: 420 to h)
        ctx.fillStyle = '#64748b';
        ctx.fillRect(0, 420, w, 4); // Curb
        ctx.fillStyle = '#334155';
        ctx.fillRect(0, 424, w, h - 424);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1;
        for (let py = 445; py < h; py += 25) {
            ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(w, py); ctx.stroke();
        }
        for (let px = 25; px < w; px += 45) {
            ctx.beginPath(); ctx.moveTo(px, 424); ctx.lineTo(px, h); ctx.stroke();
        }

        // Parking Info Banner on Bottom Sidewalk
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('🅿️ Estacionamiento en línea · La incorporación NO concede prioridad', 40, 460);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '10px Inter, sans-serif';
        ctx.fillText('El vehículo que se incorpora (B) debe esperar a que el carril quede libre (Art. 72 RGC).', 40, 478);

        // 6. Realistic Parked Cars (Silhouettes with windows, wheels, lights)
        // Parked Car 1: Silver sedan behind Car B at (90, 360)
        this.drawParkedCar(ctx, 90, 360, '#64748b');
        // Parked Car 2: Navy blue SUV ahead of Car B at (475, 360)
        this.drawParkedCar(ctx, 475, 360, '#1e3a8a');

        // 7. Manoeuvre trajectory arrow for Car B (pulling out)
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(295, 345);
        ctx.quadraticCurveTo(350, 305, 435, 260);
        ctx.stroke();
        ctx.setLineDash([]);

        // Red arrowhead on Car B trajectory
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.moveTo(446, 260);
        ctx.lineTo(432, 254);
        ctx.lineTo(432, 266);
        ctx.closePath();
        ctx.fill();

        // Yield warning badge next to Car B
        ctx.fillStyle = 'rgba(239, 68, 68, 0.9)';
        ctx.beginPath();
        ctx.roundRect(210, 400, 160, 18, 4);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⚠️ Coche B: Debe ceder el paso', 290, 412);

        // 8. Render active scenario vehicles
        const scenario = this.scenarios[this.currentScenarioIndex];
        scenario.vehicles.forEach((v) => {
            let currX = v.x;
            let currY = v.y;
            if (this.isAnimating && v.id === 'A') {
                currX = v.x + (v.targetX - v.x) * this.animationProgress;
            }
            v.currentX = currX;
            v.currentY = currY;
            this.drawVehicle(ctx, v);
        });
    }

    drawEmergencyCrossroad(ctx, w, h) {
        this.drawCrossroad(ctx, w, h);

        // Radiating siren soundwaves from Ambulance (x: 300, y: 100)
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
        ctx.lineWidth = 2;
        [40, 60, 80].forEach(r => {
            ctx.beginPath();
            ctx.arc(300, 100, r, 0, Math.PI * 2);
            ctx.stroke();
        });

        // Banner HUD
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(14, 14, 215, 60, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('🚨 VEHÍCULO DE URGENCIA (V-1)', 24, 32);
        ctx.fillStyle = '#f8fafc';
        ctx.font = '10px Inter, sans-serif';
        ctx.fillText('Prioridad absoluta sobre semáforos', 24, 48);
        ctx.fillText('y demás usuarios de la vía.', 24, 62);
        ctx.restore();
    }

    drawTramCrossroad(ctx, w, h) {
        ctx.fillStyle = '#1e3a1e';
        ctx.fillRect(0, 0, w, h);

        const cx = w / 2;
        const cy = h / 2;
        const roadW = 130;

        ctx.fillStyle = '#334155';
        ctx.fillRect(0, cy - roadW / 2, w, roadW);
        ctx.fillRect(cx - roadW / 2, 0, roadW, h);

        // Steel tram tracks embedded in asphalt
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - 15, 0); ctx.lineTo(cx - 15, h);
        ctx.moveTo(cx + 15, 0); ctx.lineTo(cx + 15, h);
        ctx.stroke();

        // Track sleepers
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2;
        for (let ty = 10; ty < h; ty += 20) {
            ctx.beginPath();
            ctx.moveTo(cx - 20, ty); ctx.lineTo(cx + 20, ty);
            ctx.stroke();
        }

        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('🚋 VÍA FÉRREA · TRANVÍA SOBRE RAÍLES', 20, 40);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '11px Inter, sans-serif';
        ctx.fillText('Prioridad legal sobre vehículos sin raíles (Art. 57.1.b)', 20, 60);

        const scenario = this.scenarios[this.currentScenarioIndex];
        scenario.vehicles.forEach((v) => {
            let currX = v.x;
            let currY = v.y;
            if (this.isAnimating && v.id === 'A') {
                currY = v.y + (v.targetY - v.y) * this.animationProgress;
            }
            v.currentX = currX;
            v.currentY = currY;
            this.drawVehicle(ctx, v);
        });
    }

    drawBottleneckRoad(ctx, w, h) {
        // River background
        ctx.fillStyle = '#0c4a6e';
        ctx.fillRect(0, 0, w, h);

        // River wave lines
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.lineWidth = 2;
        for (let ry = 40; ry < h; ry += 50) {
            ctx.beginPath();
            ctx.moveTo(0, ry);
            ctx.bezierCurveTo(150, ry + 15, 450, ry - 15, w, ry);
            ctx.stroke();
        }

        // Bridge & road (centered at 300, narrowing to 105px in center)
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.moveTo(220, 0);
        ctx.lineTo(380, 0);
        ctx.lineTo(380, 160);
        ctx.lineTo(352, 220);
        ctx.lineTo(352, 380);
        ctx.lineTo(380, 440);
        ctx.lineTo(380, h);
        ctx.lineTo(220, h);
        ctx.lineTo(220, 440);
        ctx.lineTo(248, 380);
        ctx.lineTo(248, 220);
        ctx.lineTo(220, 160);
        ctx.closePath();
        ctx.fill();

        // Stone railings of the bridge
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(220, 160); ctx.lineTo(248, 220); ctx.lineTo(248, 380); ctx.lineTo(220, 440);
        ctx.moveTo(380, 160); ctx.lineTo(352, 220); ctx.lineTo(352, 380); ctx.lineTo(380, 440);
        ctx.stroke();

        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🌉 PUENTE ESTRECHO EN LLANO · Art. 62 RGC', 300, 40);
        ctx.fillStyle = '#f8fafc';
        ctx.font = '11px Inter, sans-serif';
        ctx.fillText('Jerarquía: 1º Autobús (Viajeros) > 2º Turismo', 300, 60);

        const scenario = this.scenarios[this.currentScenarioIndex];
        scenario.vehicles.forEach((v) => {
            let currX = v.x;
            let currY = v.y;
            if (this.isAnimating && v.id === 'A') {
                currY = v.y + (v.targetY - v.y) * this.animationProgress;
            }
            v.currentX = currX;
            v.currentY = currY;
            this.drawVehicle(ctx, v);
        });
    }

    drawSign(ctx, x, y, text, color, shape) {
        ctx.save();
        ctx.translate(x, y);
        if (shape === 'octagon') {
            ctx.fillStyle = '#dc2626';
            ctx.beginPath();
            ctx.arc(0, 0, 18, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 9px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(text, 0, 0);
        } else if (shape === 'triangle') {
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#dc2626';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(0, 16);
            ctx.lineTo(-16, -14);
            ctx.lineTo(16, -14);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }
        ctx.restore();
    }

    drawPriorityDiamond(ctx, x, y) {
        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = '#f59e0b';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.lineTo(14, 0);
        ctx.lineTo(0, 14);
        ctx.lineTo(-14, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }

    drawVehicle(ctx, v) {
        const isHovered = this.hoveredVehicleId === v.id;
        const seqIndex = this.userSequence.indexOf(v.id);
        const isSelected = seqIndex !== -1;
        const angle = v.angle || 0;

        ctx.save();
        ctx.translate(v.currentX, v.currentY);
        ctx.rotate(angle);

        // Vehicle dimensions based on type
        const isBus = v.type === 'bus';
        const isTram = v.type === 'tram';
        const isAmbulance = v.type === 'ambulance';
        const vehW = isBus ? 36 : (isTram ? 32 : 36);
        const vehH = isBus ? 84 : (isTram ? 80 : 56);
        const halfW = vehW / 2;
        const halfH = vehH / 2;

        // 1. Headlight beam in motion direction
        const beamGradient = ctx.createLinearGradient(0, -halfH, 0, -halfH - 60);
        beamGradient.addColorStop(0, 'rgba(254, 240, 138, 0.45)');
        beamGradient.addColorStop(1, 'rgba(254, 240, 138, 0.0)');
        ctx.fillStyle = beamGradient;
        ctx.beginPath();
        ctx.moveTo(-12, -halfH);
        ctx.lineTo(-30, -halfH - 60);
        ctx.lineTo(30, -halfH - 60);
        ctx.lineTo(12, -halfH);
        ctx.closePath();
        ctx.fill();

        // 2. Hover / Selection Glow
        if (isHovered || isSelected) {
            ctx.shadowColor = isSelected ? '#fbbf24' : '#38bdf8';
            ctx.shadowBlur = 14;
        } else {
            ctx.shadowColor = 'rgba(0,0,0,0.5)';
            ctx.shadowBlur = 6;
        }

        // 3. Vehicle Body
        ctx.fillStyle = v.color;
        ctx.beginPath();
        ctx.roundRect(-halfW, -halfH, vehW, vehH, isTram ? 12 : 8);
        ctx.fill();

        // 4. Windows
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#0f172a';
        if (isBus) {
            // Bus windshield and side windows
            ctx.fillRect(-halfW + 4, -halfH + 4, vehW - 8, 14);
            ctx.fillRect(-halfW + 4, -halfH + 24, vehW - 8, 14);
            ctx.fillRect(-halfW + 4, -halfH + 44, vehW - 8, 14);
            ctx.fillRect(-halfW + 4, -halfH + 64, vehW - 8, 12);
        } else if (isTram) {
            // Tram front, mid and rear windows
            ctx.fillRect(-halfW + 4, -halfH + 6, vehW - 8, 16);
            ctx.fillRect(-halfW + 4, -halfH + 28, vehW - 8, 20);
            ctx.fillRect(-halfW + 4, -halfH + 54, vehW - 8, 16);
        } else {
            // Standard car front and rear glass
            ctx.beginPath();
            ctx.roundRect(-14, -16, 28, 14, 3);
            ctx.fill();
            ctx.beginPath();
            ctx.roundRect(-14, 8, 28, 10, 3);
            ctx.fill();
        }

        // 5. Special Equipment (Ambulance Strobe / Turn Signal)
        if (isAmbulance) {
            // Rotating Blue Emergency Light V-1
            ctx.fillStyle = '#38bdf8';
            ctx.shadowColor = '#0284c7';
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(0, -6, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(0, -6, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        if (v.blinker === 'left') {
            // Flashing left turn blinker
            ctx.fillStyle = '#f59e0b';
            ctx.shadowColor = '#f59e0b';
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(-halfW, -halfH + 6, 5, 0, Math.PI * 2);
            ctx.arc(-halfW, halfH - 6, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        // 6. Headlights & Taillights
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(-halfW + 4, -halfH, 7, 3);
        ctx.fillRect(halfW - 11, -halfH, 7, 3);

        ctx.fillStyle = '#ef4444';
        ctx.fillRect(-halfW + 4, halfH - 3, 7, 3);
        ctx.fillRect(halfW - 11, halfH - 3, 7, 3);

        // 7. Horizontally Stabilized Text Marker: ctx.rotate(-angle)
        ctx.save();
        ctx.rotate(-angle);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 15px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(v.id, 0, 0);

        if (isSelected) {
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(16, -18, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#0f172a';
            ctx.font = 'bold 11px Inter, sans-serif';
            ctx.fillText(seqIndex + 1, 16, -18);
        }
        ctx.restore();

        ctx.restore();
    }

    updateUI() {
        const scenario = (this.scenarios && this.scenarios[this.currentScenarioIndex]) ? this.scenarios[this.currentScenarioIndex] : (this.scenarios ? this.scenarios[0] : null);
        if (!scenario) return;
        const titleEl = document.getElementById('scenario-title');
        const descEl = document.getElementById('scenario-desc');
        const btnsContainer = document.getElementById('vehicle-buttons');

        if (titleEl) {
            titleEl.innerHTML = `
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
                    <span>${scenario.title}</span>
                    <span class="badge" style="background:rgba(239,68,68,0.15); color:#f87171; border:1px solid rgba(239,68,68,0.3); font-size:11px;">${scenario.dgtArticle || 'RGC'}</span>
                    <span class="badge" style="background:rgba(245,158,11,0.15); color:#fbbf24; border:1px solid rgba(245,158,11,0.3); font-size:11px;">${scenario.difficulty || 'DGT'}</span>
                </div>
            `;
        }

        if (descEl) {
            descEl.innerHTML = `
                <div style="background:#1e293b; border:1px solid #334155; border-radius:8px; padding:12px; margin-bottom:8px;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                        <div style="font-size:13px; font-weight:600; color:#f8fafc; line-height:1.4;">
                            ${scenario.description_es}
                        </div>
                        <span class="badge" style="background:rgba(56,189,248,0.2); color:#38bdf8; font-size:11px; cursor:help;" title="${scenario.description_ru}">
                            🇷🇺
                        </span>
                    </div>
                    <div style="font-size:12px; color:#94a3b8; margin-top:6px; border-top:1px solid #334155; padding-top:6px;">
                        ${scenario.description_ru}
                    </div>
                </div>
            `;
        }

        if (btnsContainer && scenario.vehicles) {
            btnsContainer.innerHTML = '';
            scenario.vehicles.forEach(v => {
                const btn = document.createElement('button');
                btn.className = `btn-vehicle ${this.userSequence.includes(v.id) ? 'selected' : ''}`;
                btn.style.borderLeftColor = v.color;
                const pickIndex = this.userSequence.indexOf(v.id);
                btn.innerHTML = `
                    <span class="badge" style="background:${v.color}">${v.id}</span> 
                    <span>${v.name}</span>
                    ${pickIndex !== -1 ? `<strong style="margin-left:auto; color:#fbbf24;">(№${pickIndex + 1})</strong>` : ''}
                `;
                btn.onclick = () => this.vehicleClicked(v.id);
                btnsContainer.appendChild(btn);
            });
        }
    }
}

window.RoadSimulator = RoadSimulator;
