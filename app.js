/**
 * Permiso B Gamified Learning Application - Main UI & Controller
 * Features:
 * - Intention-gated Peek Translations (hidden by default, revealed on hover/hold with dwell tracking)
 * - 30-question full DGT exam simulation with direct question grid navigation
 * - Mathematical hit-testing support for Canvas
 * - Real-time Product Telemetry and Spanish Independence Index
 */

document.addEventListener('DOMContentLoaded', () => {
    const data = window.DGT_DATA;
    if (!data) {
        console.error('DGT_DATA not loaded!');
        return;
    }

    // Load user reader preferences (default to normal)
    let initialReaderViewMode = 'normal';
    try {
        const savedPrefs = localStorage.getItem('dgt_reader_prefs_v1');
        if (savedPrefs) {
            const p = JSON.parse(savedPrefs);
            if (p && (p.viewMode === 'normal' || p.viewMode === 'xray')) {
                initialReaderViewMode = p.viewMode;
            }
        }
    } catch (e) {}

    // Gamification & Level Progression System
    const LEVELS = [
        { level: 1, minXp: 0, maxXp: 150, title: 'Novato (L)', icon: '🔰', desc: 'Iniciando el camino hacia el Permiso B' },
        { level: 2, minXp: 150, maxXp: 350, title: 'Alumno Práctico', icon: '🚗', desc: 'Dominando las prioridades y normas básicas' },
        { level: 3, minXp: 350, maxXp: 650, title: 'Conductor Novel', icon: '⚡', desc: 'Comprensión sólida de velocidades y señalización' },
        { level: 4, minXp: 650, maxXp: 1050, title: 'Conductor Seguro', icon: '🛡️', desc: 'Seguridad vial, maniobras y cero dudas en glorietas' },
        { level: 5, minXp: 1050, maxXp: 1550, title: 'Maestro del RGC', icon: '📜', desc: 'Conocimiento experto del articulado normativo' },
        { level: 6, minXp: 1550, maxXp: 2200, title: 'Experto DGT', icon: '🎓', desc: 'Trampas frecuentes superadas sin fallos' },
        { level: 7, minXp: 2200, maxXp: Infinity, title: 'Piloto Legendario', icon: '👑', desc: 'Preparación total para el examen oficial de la DGT' }
    ];

    function getLevelInfo(xp) {
        const currentXp = Math.max(0, Number(xp) || 0);
        let currentLevelObj = LEVELS[0];
        for (let i = LEVELS.length - 1; i >= 0; i--) {
            if (currentXp >= LEVELS[i].minXp) {
                currentLevelObj = LEVELS[i];
                break;
            }
        }
        const isMaxLevel = currentLevelObj.maxXp === Infinity;
        const levelRange = isMaxLevel ? 1000 : (currentLevelObj.maxXp - currentLevelObj.minXp);
        const xpIntoLevel = currentXp - currentLevelObj.minXp;
        const progressPercent = isMaxLevel ? 100 : Math.min(100, Math.max(0, Math.round((xpIntoLevel / levelRange) * 100)));
        const xpToNext = isMaxLevel ? 0 : (currentLevelObj.maxXp - currentXp);

        return {
            ...currentLevelObj,
            progressPercent,
            xpToNext,
            nextLevelXp: currentLevelObj.maxXp
        };
    }

    const PROFILE_STORAGE_KEY = 'dgt_user_profile_v1';
    const PROFILE_SCHEMA_VERSION = 1;

    function loadUserProfile() {
        const today = new Date().toISOString().slice(0, 10);
        const defaultProfile = {
            version: PROFILE_SCHEMA_VERSION,
            xp: 120,
            streak: 3,
            hearts: 3,
            lastActiveDate: today,
            awardedInlineQuizIds: [],
            awardedScenarioIds: []
        };
        try {
            const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
            if (!raw) return defaultProfile;
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') return defaultProfile;

            let streak = typeof parsed.streak === 'number' ? parsed.streak : 3;
            const lastActive = parsed.lastActiveDate;
            if (lastActive && lastActive !== today) {
                const diffTime = Math.abs(new Date(today) - new Date(lastActive));
                const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
                if (diffDays === 1) {
                    streak += 1;
                } else if (diffDays > 1) {
                    streak = 1;
                }
            }

            return {
                version: PROFILE_SCHEMA_VERSION,
                xp: typeof parsed.xp === 'number' && !isNaN(parsed.xp) ? Math.max(0, parsed.xp) : 120,
                streak,
                hearts: typeof parsed.hearts === 'number' ? Math.max(0, Math.min(3, parsed.hearts)) : 3,
                lastActiveDate: today,
                awardedInlineQuizIds: Array.isArray(parsed.awardedInlineQuizIds) ? parsed.awardedInlineQuizIds : [],
                awardedScenarioIds: Array.isArray(parsed.awardedScenarioIds) ? parsed.awardedScenarioIds : []
            };
        } catch (e) {
            console.warn('Failed to load profile:', e);
            return defaultProfile;
        }
    }

    function saveUserProfile() {
        try {
            const payload = {
                version: PROFILE_SCHEMA_VERSION,
                xp: state.xp,
                streak: state.streak,
                hearts: state.hearts,
                lastActiveDate: state.lastActiveDate || new Date().toISOString().slice(0, 10),
                awardedInlineQuizIds: Array.from(state.awardedInlineQuizIds || []),
                awardedScenarioIds: Array.from(state.awardedScenarioIds || [])
            };
            localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(payload));
        } catch (e) {
            console.warn('Failed to save profile:', e);
        }
    }

    function showLevelUpCelebration(levelInfo) {
        const modal = document.getElementById('level-up-modal');
        if (!modal) return;

        const badge = document.getElementById('level-up-badge');
        const icon = document.getElementById('level-up-icon');
        const title = document.getElementById('level-up-title');
        const desc = document.getElementById('level-up-desc');
        const xpEl = document.getElementById('level-up-xp');

        if (badge) badge.innerText = `NIVEL ${levelInfo.level}`;
        if (icon) icon.innerText = levelInfo.icon || '🚗';
        if (title) title.innerText = levelInfo.title;
        if (desc) desc.innerText = levelInfo.desc;
        if (xpEl) xpEl.innerText = `${state.xp} XP`;

        levelUpLayer.open();

        const closeBtn = document.getElementById('btn-close-level-up');
        if (closeBtn) closeBtn.onclick = () => levelUpLayer.close();
        modal.onclick = (e) => {
            if (e.target === modal) {
                levelUpLayer.close();
            }
        };
    }

    let pendingLevelUp = null;

    function addXp(amount, reason = '', options = {}) {
        if (typeof amount !== 'number' || isNaN(amount) || amount <= 0) return;
        const oldLevelInfo = getLevelInfo(state.xp);
        state.xp += amount;
        saveUserProfile();
        updateHeaderStats();

        const newLevelInfo = getLevelInfo(state.xp);
        if (newLevelInfo.level > oldLevelInfo.level) {
            const isMidExam = (state.quizMode === 'general' || state.quizMode === 'topic') && state.currentTab === 'quiz';
            if (options.showModal !== false && !isMidExam) {
                showLevelUpCelebration(newLevelInfo);
            } else if (isMidExam) {
                pendingLevelUp = newLevelInfo;
            }

            if (window.telemetry) {
                window.telemetry.logEvent('level_up', {
                    oldLevel: oldLevelInfo.level,
                    newLevel: newLevelInfo.level,
                    newTitle: newLevelInfo.title,
                    xp: state.xp,
                    reason
                });
            }
        }
    }

    const userProfile = loadUserProfile();

    // App State
    const state = {
        currentTab: 'topics',
        xp: userProfile.xp,
        streak: userProfile.streak,
        hearts: userProfile.hearts,
        maxHearts: 3,
        lastActiveDate: userProfile.lastActiveDate,
        currentQuizIndex: 0,
        activeTopicId: null,
        quizMode: 'general', // 'general' | 'topic' | 'stream' | 'mistakes' | 'cifras'
        activeTopicQuizId: null,
        topicQuizLimit: 38,
        topicQuizOnlyNew: false,
        topicQuizIncludeNotMasteredFallback: false,
        currentTopicQuestions: [],
        topicQuizMeta: null,
        currentExamTicketId: 1,
        currentExamTicketTitle: 'Billete #1',
        currentExamQuestions: [],
        userAnswers: {}, // question_id -> { pickedIndex, isCorrect, usedPeek }
        // Simulacro Real DGT & Exam Attempt Realism State
        examVariant: 'practice', // 'practice' | 'simulacro_real'
        simulacroSubmitted: false,
        simulacroDraftAnswers: {}, // question_id -> pickedIndex (deferred grading before submit)
        examStartedAt: Date.now(),
        examElapsedSeconds: null,
        examRemainingSeconds: 1800,
        examAttemptPeekedBeforeAnswer: new Set(),
        examAttemptTotalPeeks: 0,
        examTimedOut: false,
        // Glossary Weak-Words State
        glossaryFilter: 'all', // 'all' | 'weak'
        weakWordsPreviewMode: false,
        streamCurrentQuestion: null,
        streamCurrentServeInfo: null, // { isDueError, isCleanReview }
        streamAnswerState: null, // { questionId, pickedIndex, isCorrect, isErrorConquered, usedPeek, xpAwarded, wasCleanReviewCleared }
        dailyMission: null, // { day, slots, index, answers, completed, bonusXp }
        mistakesSession: null,
        cifrasFilter: 'all',
        cifrasSession: null,
        // Option shuffle view caches & sequence counters (stable within a view, reshuffled on new view)
        optionOrderCache: new Map(),
        streamViewSeq: 1,
        examViewSeq: 1,
        topicQuizViewSeq: 1,
        readerViewSeq: 1,
        mistakesViewSeq: 1,
        cifrasViewSeq: 1,
        // Reader State
        readerViewMode: initialReaderViewMode, // 'normal' | 'xray'
        readerFilterClass: 'all', // 'all' | 'prohibicion' | 'obligacion' | 'excepcion' | 'definicion' | 'dato' | 'sancion'
        readerFilterStatus: 'all', // 'all' | 'wrong' | 'unmastered'
        readerCardXrayState: {}, // stmtId -> boolean
        awardedInlineQuizIds: new Set(userProfile.awardedInlineQuizIds || []),
        awardedScenarioIds: new Set(userProfile.awardedScenarioIds || [])
    };

    // Helper to retrieve quiz bank for a given topic
    function getTopicQuizBank(topicId) {
        if (data[`tema_${topicId}_quiz`] && data[`tema_${topicId}_quiz`].length > 0) return data[`tema_${topicId}_quiz`];
        const topic = data.topics && data.topics.find(t => t.id === topicId);
        if (topic && topic.quiz_bank && topic.quiz_bank.length > 0) return topic.quiz_bank;
        return null;
    }

    // Helper to retrieve all questions across all 14 topics (532 questions total)
    function getAllTopicQuestions() {
        const list = [];
        for (let t = 0; t <= 13; t++) {
            const bank = getTopicQuizBank(t);
            if (bank && bank.length > 0) {
                bank.forEach(q => {
                    list.push({ ...q, topic_id: t });
                });
            }
        }
        return list;
    }

    // Dynamic Stratified Exam Ticket Generator (30 questions balanced across all 14 topics)
    function generateExamTicket(ticketId = 1) {
        const all = getAllTopicQuestions();
        const selected = [];
        const isRandom = ticketId === 'random';

        let seed = typeof ticketId === 'number' ? ticketId * 9973 + 42 : Math.floor(Math.random() * 100000);
        function nextRand() {
            if (isRandom) return Math.random();
            seed = (seed * 9301 + 49297) % 233280;
            return seed / 233280;
        }

        // 1. Sample exactly 2 questions from each of the 14 topics (14 * 2 = 28 questions)
        for (let t = 0; t <= 13; t++) {
            const topicQs = all.filter(q => q.topic_id === t);
            if (topicQs.length >= 2) {
                const i1 = Math.floor(nextRand() * topicQs.length);
                let i2 = Math.floor(nextRand() * topicQs.length);
                while (i2 === i1) i2 = Math.floor(nextRand() * topicQs.length);
                selected.push(topicQs[i1], topicQs[i2]);
            } else if (topicQs.length === 1) {
                selected.push(topicQs[0]);
            }
        }

        // 2. Sample 2 extra questions from core tricky topics (speeds, intersections/roundabouts, maneuvers, road signs, road safety/alcohol)
        const priorityTopics = [5, 6, 7, 9, 3];
        const p1 = priorityTopics[Math.floor(nextRand() * priorityTopics.length)];
        const p2Candidates = priorityTopics.filter(t => t !== p1);
        const p2 = p2Candidates[Math.floor(nextRand() * p2Candidates.length)];

        const extra1 = all.find(q => q.topic_id === p1 && !selected.some(s => s.id === q.id));
        if (extra1) selected.push(extra1);
        const extra2 = all.find(q => q.topic_id === p2 && !selected.some(s => s.id === q.id));
        if (extra2) selected.push(extra2);

        // Fill up to 30 if needed
        while (selected.length < 30) {
            const rem = all.find(q => !selected.some(s => s.id === q.id));
            if (!rem) break;
            selected.push(rem);
        }

        // 3. Shuffle with Fisher-Yates and anti-adjacent topic interleaving
        const shuffled = [...selected];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(nextRand() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        for (let i = 1; i < shuffled.length; i++) {
            if (shuffled[i].topic_id === shuffled[i - 1].topic_id && i + 1 < shuffled.length) {
                for (let k = i + 1; k < shuffled.length; k++) {
                    if (shuffled[k].topic_id !== shuffled[i - 1].topic_id) {
                        [shuffled[i], shuffled[k]] = [shuffled[k], shuffled[i]];
                        break;
                    }
                }
            }
        }

        return shuffled.slice(0, 30);
    }

    // Adaptive Stream Engine (Infinite Feed with Explicit Due-Queue SRS & Cold Mastery)
    const STREAM_STATE_SCHEMA_VERSION = 2;

    class StreamEngine {
        constructor() {
            this.storageKey = 'dgt_stream_state_v1';
            this.schemaVersion = STREAM_STATE_SCHEMA_VERSION;
            this.STEP0_MIN_DELAY = 4;
            this.STEP0_MAX_DELAY = 6;
            this.STEP0_FALLBACK_MS = 60 * 60 * 1000;          // 1h session-gap fallback for fresh errors
            this.STEP1_DELAY_MS = 24 * 60 * 60 * 1000;        // 1 day (24h) after 1st cold recovery
            this.STEP2_DELAY_MS = 4 * 24 * 60 * 60 * 1000;    // 4 days (96h) after 2nd cold recovery
            this.CLEAN_REVIEW_MIN_DELAY = 4;
            this.CLEAN_REVIEW_MAX_DELAY = 6;
            this.MASTERY_MIN_SPAN_MS = 12 * 60 * 60 * 1000;   // >= 12 hours or >= 2 calendar days
            this.ERROR_COOLDOWN_RECENT = 3;
            this.NORMAL_COOLDOWN_RECENT = 12;

            this.allQuestions = getAllTopicQuestions();
            this.questionMap = new Map(this.allQuestions.map(q => [q.id, q]));
            this.topicQuestionsMap = new Map();
            for (let t = 0; t <= 13; t++) {
                this.topicQuestionsMap.set(t, this.allQuestions.filter(q => q.topic_id === t));
            }
            this.state = this.loadState();
        }

        isColdSource(source) {
            return source !== 'topic_reader_inline';
        }

        _randomInt(min, max) {
            return min + Math.floor(Math.random() * (max - min + 1));
        }

        _formatDateUTC(ms) {
            return new Date(ms).toISOString().slice(0, 10);
        }

        _createEmptyState() {
            return {
                version: STREAM_STATE_SCHEMA_VERSION,
                migratedFromVersion: null,
                migrations: [],
                streamAnswerSeq: 0,
                stats: {
                    totalAnswered: 0,
                    totalCorrect: 0,
                    currentStreak: 0,
                    bestStreak: 0,
                    sessionAnswered: 0,
                    sessionCorrect: 0
                },
                questionStats: {},
                recentTopicIds: [],
                recentQuestionIds: [],
                consecutiveWrong: 0
            };
        }

        _normalizeQuestionStat(raw, defaultSource = 'stream') {
            const s = (raw && typeof raw === 'object') ? { ...raw } : {};
            s.seenCount = Number(s.seenCount) || 0;
            s.correctCount = Number(s.correctCount) || 0;
            s.wrongCount = Number(s.wrongCount) || 0;
            s.lastOutcome = s.lastOutcome || null;
            s.lastSeenTime = Number(s.lastSeenTime) || 0;
            s.lastSource = s.lastSource || defaultSource;
            s.sources = (s.sources && typeof s.sources === 'object') ? { ...s.sources } : {};

            // Migrate legacy v1 entries that lack cold/inline separation fields
            const hasColdFields = typeof s.coldSeenCount === 'number';
            if (!hasColdFields) {
                const inlineFromSources = Number(s.sources.topic_reader_inline) || 0;
                const coldTotal = Math.max(0, s.seenCount - inlineFromSources);
                const coldWrong = Math.min(s.wrongCount, coldTotal);
                const coldCorrect = Math.min(s.correctCount, Math.max(0, coldTotal - coldWrong));

                s.coldSeenCount = coldTotal;
                s.coldCorrectCount = coldCorrect;
                s.coldWrongCount = coldWrong;
                // Legacy v1 did not record translation peek usage; never fabricate 100% clean.
                // Actual peek counts are backfilled from telemetry during v1 -> v2 migration.
                s.cleanColdCorrectCount = 0;
                s.coldCleanAttempts = 0;
                s.coldPeekTrackedAttempts = 0;
                s.coldLastSeenTime = coldTotal > 0 ? s.lastSeenTime : 0;

                if (coldTotal === 0) {
                    s.coldLastOutcome = null;
                } else if (s.lastOutcome === 'wrong' && s.lastSource !== 'topic_reader_inline') {
                    s.coldLastOutcome = 'wrong';
                } else if (coldCorrect === 0 && coldWrong > 0) {
                    s.coldLastOutcome = 'wrong';
                } else {
                    s.coldLastOutcome = 'correct';
                }

                s.coldCorrectDates = [];
                s.cleanColdCorrectTimes = [];

                s.inlineSeenCount = inlineFromSources;
                s.inlineWrongCount = Math.max(0, s.wrongCount - coldWrong);
                s.inlineCorrectCount = Math.max(0, inlineFromSources - s.inlineWrongCount);
                s.inlineLastOutcome = inlineFromSources > 0
                    ? (s.lastSource === 'topic_reader_inline' ? s.lastOutcome : (s.inlineWrongCount > 0 ? 'wrong' : 'correct'))
                    : null;

                s.needsCleanReview = false;
                s.cleanReviewDueAfterAnswers = null;

                if (s.coldLastOutcome === 'wrong') {
                    s.lastOutcome = 'wrong';
                    s.reviewStep = 0;
                    s.dueAfterAnswers = 0;
                    s.dueAtMs = 0;
                } else {
                    s.reviewStep = null;
                    s.dueAfterAnswers = null;
                    s.dueAtMs = null;
                }
            } else {
                s.coldSeenCount = Number(s.coldSeenCount) || 0;
                s.coldCorrectCount = Number(s.coldCorrectCount) || 0;
                s.coldWrongCount = Number(s.coldWrongCount) || 0;
                s.cleanColdCorrectCount = Number(s.cleanColdCorrectCount) || 0;
                s.coldCleanAttempts = typeof s.coldCleanAttempts === 'number' ? s.coldCleanAttempts : 0;
                s.coldPeekTrackedAttempts = typeof s.coldPeekTrackedAttempts === 'number'
                    ? s.coldPeekTrackedAttempts
                    : s.coldSeenCount;
                s.coldLastOutcome = s.coldLastOutcome || null;
                s.coldLastSeenTime = Number(s.coldLastSeenTime) || 0;
                s.coldCorrectDates = Array.isArray(s.coldCorrectDates) ? s.coldCorrectDates.filter(Boolean) : [];
                s.cleanColdCorrectTimes = Array.isArray(s.cleanColdCorrectTimes) ? s.cleanColdCorrectTimes.filter(t => typeof t === 'number') : [];
                s.inlineSeenCount = Number(s.inlineSeenCount) || 0;
                s.inlineCorrectCount = Number(s.inlineCorrectCount) || 0;
                s.inlineWrongCount = Number(s.inlineWrongCount) || 0;
                s.inlineLastOutcome = s.inlineLastOutcome || null;
                s.needsCleanReview = Boolean(s.needsCleanReview);
                s.cleanReviewDueAfterAnswers = (typeof s.cleanReviewDueAfterAnswers === 'number') ? s.cleanReviewDueAfterAnswers : null;
                s.reviewStep = (typeof s.reviewStep === 'number') ? s.reviewStep : null;
                s.dueAfterAnswers = (typeof s.dueAfterAnswers === 'number') ? s.dueAfterAnswers : null;
                s.dueAtMs = (typeof s.dueAtMs === 'number') ? s.dueAtMs : null;

                if (s.coldLastOutcome === 'wrong') {
                    s.lastOutcome = 'wrong';
                    if (s.reviewStep === null) {
                        s.reviewStep = 0;
                        s.dueAfterAnswers = 0;
                        s.dueAtMs = 0;
                    }
                }
            }

            return s;
        }

        // Reconcile legacy v1 questionStats against the chronological telemetry event log so
        // pre-v2 translation peeks and open-book reader answers are reflected honestly instead
        // of defaulting to 100% Spanish Independence.
        _migrateV1ToV2(base, prevVersion, telemetryEvents) {
            const events = Array.isArray(telemetryEvents) ? telemetryEvents : [];
            const peeksByQuestion = {};
            const evByQuestion = new Map();

            const ensureRec = (qId) => {
                if (!evByQuestion.has(qId)) {
                    evByQuestion.set(qId, {
                        coldTotal: 0,
                        coldCorrect: 0,
                        coldWrong: 0,
                        cleanAttempts: 0,
                        cleanCorrect: 0,
                        cleanCorrectDates: [],
                        cleanCorrectTimes: [],
                        lastColdOutcome: null,
                        lastColdTime: 0,
                        lastColdUsedPeek: false,
                        inlineTotal: 0,
                        inlineCorrect: 0,
                        inlineWrong: 0,
                        lastInlineOutcome: null
                    });
                }
                return evByQuestion.get(qId);
            };

            for (const ev of events) {
                if (!ev || !ev.eventType) continue;
                const p = ev.payload || {};
                const tsMs = ev.timestamp ? Date.parse(ev.timestamp) : 0;
                const validTs = Number.isFinite(tsMs) && tsMs > 0 ? tsMs : 0;

                if (ev.eventType === 'translation_peek') {
                    const qId = p.question_id;
                    if (qId && qId !== 'general') {
                        peeksByQuestion[qId] = (peeksByQuestion[qId] || 0) + 1;
                    }
                } else if (ev.eventType === 'quiz_answer' || ev.eventType === 'stream_answer') {
                    const qId = p.question_id || p.quiz_id;
                    if (!qId) continue;
                    const usedPeek = typeof p.used_peek === 'boolean'
                        ? p.used_peek
                        : Boolean(peeksByQuestion[qId]);
                    delete peeksByQuestion[qId];

                    const rec = ensureRec(qId);
                    rec.coldTotal++;
                    if (p.is_correct) {
                        rec.coldCorrect++;
                        rec.lastColdOutcome = 'correct';
                    } else {
                        rec.coldWrong++;
                        rec.lastColdOutcome = 'wrong';
                    }
                    if (!usedPeek) {
                        rec.cleanAttempts++;
                        if (p.is_correct) {
                            rec.cleanCorrect++;
                            if (validTs > 0) {
                                const dayStr = this._formatDateUTC(validTs);
                                if (!rec.cleanCorrectDates.includes(dayStr)) rec.cleanCorrectDates.push(dayStr);
                                rec.cleanCorrectTimes.push(validTs);
                            }
                        }
                    }
                    if (validTs > 0) rec.lastColdTime = validTs;
                    rec.lastColdUsedPeek = usedPeek;
                } else if (ev.eventType === 'statement_quiz_answered') {
                    const qId = p.question_id || p.quiz_id;
                    if (!qId) continue;
                    const rec = ensureRec(qId);
                    rec.inlineTotal++;
                    if (p.is_correct) {
                        rec.inlineCorrect++;
                        rec.lastInlineOutcome = 'correct';
                    } else {
                        rec.inlineWrong++;
                        rec.lastInlineOutcome = 'wrong';
                    }
                }
            }

            let matchedQuestions = 0;
            let reclassifiedInlineOnly = 0;
            let untrackedLegacyQuestions = 0;

            for (const qId of Object.keys(base.questionStats)) {
                const s = base.questionStats[qId];
                const rec = evByQuestion.get(qId);

                if (!rec) {
                    // No telemetry log for this legacy v1 question: preserve coverage/accuracy,
                    // but mark peek tracking as 0 so it does not fabricate 100% independence.
                    if ((s.coldSeenCount || 0) > 0) {
                        s.coldPeekTrackedAttempts = 0;
                        s.coldCleanAttempts = 0;
                        s.cleanColdCorrectCount = 0;
                        s.coldCorrectDates = [];
                        s.cleanColdCorrectTimes = [];
                        untrackedLegacyQuestions++;
                    }
                    continue;
                }

                matchedQuestions++;

                // Reconcile inline vs cold split (older v1 entries often saved sources: {})
                const totalKnown = Math.max(s.seenCount, rec.coldTotal + rec.inlineTotal);
                const inlineTotal = Math.max(s.inlineSeenCount || 0, rec.inlineTotal);
                const cappedInline = Math.min(totalKnown, inlineTotal);
                const coldTotal = rec.coldTotal > 0
                    ? Math.max(rec.coldTotal, totalKnown - cappedInline)
                    : Math.max(0, totalKnown - cappedInline);

                s.seenCount = totalKnown;
                s.inlineSeenCount = cappedInline;
                s.inlineWrongCount = Math.max(s.inlineWrongCount || 0, rec.inlineWrong);
                s.inlineCorrectCount = Math.max(rec.inlineCorrect, Math.max(0, s.inlineSeenCount - s.inlineWrongCount));
                if (rec.lastInlineOutcome) s.inlineLastOutcome = rec.lastInlineOutcome;

                if (coldTotal === 0) {
                    if ((s.coldSeenCount || 0) > 0) reclassifiedInlineOnly++;
                    s.coldSeenCount = 0;
                    s.coldCorrectCount = 0;
                    s.coldWrongCount = 0;
                    s.coldPeekTrackedAttempts = 0;
                    s.coldCleanAttempts = 0;
                    s.cleanColdCorrectCount = 0;
                    s.coldLastOutcome = null;
                    s.coldLastSeenTime = 0;
                    s.coldCorrectDates = [];
                    s.cleanColdCorrectTimes = [];
                    s.needsCleanReview = false;
                    s.cleanReviewDueAfterAnswers = null;
                    s.reviewStep = null;
                    s.dueAfterAnswers = null;
                    s.dueAtMs = null;
                    continue;
                }

                s.coldSeenCount = coldTotal;
                s.coldWrongCount = Math.max(rec.coldWrong, Math.min(s.wrongCount, coldTotal));
                s.coldCorrectCount = Math.max(
                    rec.coldCorrect,
                    Math.min(coldTotal - s.coldWrongCount, Math.max(0, s.correctCount - s.inlineCorrectCount))
                );
                if (rec.lastColdTime > 0) {
                    s.coldLastSeenTime = Math.max(s.coldLastSeenTime || 0, rec.lastColdTime);
                }

                // Backfill true peek tracking from telemetry (never assume untracked extras were clean)
                const trackedCold = Math.min(s.coldSeenCount, rec.coldTotal);
                s.coldPeekTrackedAttempts = trackedCold;
                s.coldCleanAttempts = Math.min(trackedCold, rec.cleanAttempts);
                s.cleanColdCorrectCount = Math.min(s.coldCorrectCount, rec.cleanCorrect);
                s.coldCorrectDates = rec.cleanCorrectDates.slice();
                s.cleanColdCorrectTimes = rec.cleanCorrectTimes.slice(-20);

                if (rec.lastColdOutcome) {
                    s.coldLastOutcome = rec.lastColdOutcome;
                }
                if (s.coldLastOutcome === 'wrong') {
                    s.lastOutcome = 'wrong';
                    s.needsCleanReview = false;
                    s.cleanReviewDueAfterAnswers = null;
                    if (s.reviewStep === null) {
                        s.reviewStep = 0;
                        s.dueAfterAnswers = 0;
                        s.dueAtMs = 0;
                    }
                } else if (rec.lastColdOutcome === 'correct' && rec.lastColdUsedPeek && s.coldSeenCount === rec.coldTotal) {
                    s.needsCleanReview = true;
                    s.cleanReviewDueAfterAnswers = base.streamAnswerSeq || 0;
                } else {
                    s.needsCleanReview = false;
                    s.cleanReviewDueAfterAnswers = null;
                }
            }

            base.version = STREAM_STATE_SCHEMA_VERSION;
            base.migratedFromVersion = prevVersion;
            base.migrations = Array.isArray(base.migrations) ? base.migrations.slice() : [];
            base.migrations.push({
                id: 'v1_to_v2_reconcile_peeks_from_telemetry',
                from: prevVersion,
                to: STREAM_STATE_SCHEMA_VERSION,
                at: new Date().toISOString(),
                matchedQuestions,
                reclassifiedInlineOnly,
                untrackedLegacyQuestions
            });
            return base;
        }

        loadState() {
            try {
                const raw = localStorage.getItem(this.storageKey);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed && typeof parsed.version === 'number' && parsed.version >= 1 && parsed.version <= STREAM_STATE_SCHEMA_VERSION) {
                        const base = this._createEmptyState();
                        base.version = parsed.version;
                        base.migratedFromVersion = parsed.migratedFromVersion !== undefined ? parsed.migratedFromVersion : null;
                        base.migrations = Array.isArray(parsed.migrations) ? parsed.migrations.slice() : [];

                        const loadedStats = (parsed.stats && typeof parsed.stats === 'object') ? parsed.stats : {};
                        base.stats.totalAnswered = Number(loadedStats.totalAnswered) || 0;
                        base.stats.totalCorrect = Number(loadedStats.totalCorrect) || 0;
                        base.stats.currentStreak = Number(loadedStats.currentStreak) || 0;
                        base.stats.bestStreak = Number(loadedStats.bestStreak) || 0;
                        // Always reset per-session counters cleanly on new page load / session init
                        base.stats.sessionAnswered = 0;
                        base.stats.sessionCorrect = 0;

                        base.streamAnswerSeq = typeof parsed.streamAnswerSeq === 'number'
                            ? parsed.streamAnswerSeq
                            : base.stats.totalAnswered;
                        base.recentTopicIds = Array.isArray(parsed.recentTopicIds) ? parsed.recentTopicIds.slice(-8) : [];
                        base.recentQuestionIds = Array.isArray(parsed.recentQuestionIds) ? parsed.recentQuestionIds.slice(-20) : [];
                        base.consecutiveWrong = Number(parsed.consecutiveWrong) || 0;

                        const rawQStats = (parsed.questionStats && typeof parsed.questionStats === 'object')
                            ? parsed.questionStats
                            : {};
                        for (const qId of Object.keys(rawQStats)) {
                            base.questionStats[qId] = this._normalizeQuestionStat(rawQStats[qId]);
                        }

                        if (parsed.version < STREAM_STATE_SCHEMA_VERSION) {
                            const telemetryEvents = (window.telemetry && window.telemetry.logs && Array.isArray(window.telemetry.logs.events))
                                ? window.telemetry.logs.events
                                : [];
                            this._migrateV1ToV2(base, parsed.version, telemetryEvents);
                            try {
                                localStorage.setItem(this.storageKey, JSON.stringify(base));
                            } catch (saveErr) {
                                console.warn('Failed to persist migrated stream state v2', saveErr);
                            }
                        }

                        return base;
                    }
                }
            } catch (e) {
                console.warn('Failed to load stream state from localStorage', e);
            }
            return this._createEmptyState();
        }

        saveState() {
            try {
                localStorage.setItem(this.storageKey, JSON.stringify(this.state));
            } catch (e) {
                console.warn('Failed to save stream state', e);
            }
        }

        resetProgress() {
            this.state = this._createEmptyState();
            this.saveState();
        }

        getQuestionStat(qId) {
            if (!qId || !this.state || !this.state.questionStats) return null;
            return this.state.questionStats[qId] || null;
        }

        _resolveStat(statOrId) {
            if (!statOrId) return null;
            if (typeof statOrId === 'string') return this.getQuestionStat(statOrId);
            return statOrId;
        }

        isQuestionMastered(statOrId) {
            const s = this._resolveStat(statOrId);
            if (!s) return false;
            if (s.coldLastOutcome === 'wrong' || s.lastOutcome === 'wrong') return false;
            if ((s.cleanColdCorrectCount || 0) < 2) return false;
            if (s.needsCleanReview) return false;

            const uniqueDays = new Set(Array.isArray(s.coldCorrectDates) ? s.coldCorrectDates : []).size;
            if (uniqueDays >= 2) return true;

            const times = Array.isArray(s.cleanColdCorrectTimes) ? s.cleanColdCorrectTimes : [];
            if (times.length >= 2) {
                const minT = Math.min(...times);
                const maxT = Math.max(...times);
                if ((maxT - minT) >= this.MASTERY_MIN_SPAN_MS) return true;
            }
            return false;
        }

        isErrorDue(statOrId, now = Date.now()) {
            const s = this._resolveStat(statOrId);
            if (!s) return false;

            if (s.reviewStep === 0 || s.coldLastOutcome === 'wrong') {
                const dueSeq = typeof s.dueAfterAnswers === 'number' ? s.dueAfterAnswers : 0;
                if ((this.state.streamAnswerSeq || 0) >= dueSeq) return true;
                if (typeof s.dueAtMs === 'number' && now >= s.dueAtMs) return true;
                return false;
            }
            if (s.reviewStep === 1 || s.reviewStep === 2) {
                return typeof s.dueAtMs === 'number' && now >= s.dueAtMs;
            }
            return false;
        }

        isCleanReviewDue(statOrId) {
            const s = this._resolveStat(statOrId);
            if (!s) return false;
            if (!s.needsCleanReview) return false;
            if (s.coldLastOutcome === 'wrong' || s.reviewStep === 0) return false;
            const dueSeq = typeof s.cleanReviewDueAfterAnswers === 'number' ? s.cleanReviewDueAfterAnswers : 0;
            return (this.state.streamAnswerSeq || 0) >= dueSeq;
        }

        getTopicAccuracy(topicId) {
            let correct = 0;
            let total = 0;
            const topicQs = this.topicQuestionsMap.get(topicId) || [];
            for (const q of topicQs) {
                const s = this.state.questionStats[q.id];
                if (s && (s.coldSeenCount || 0) > 0) {
                    correct += (s.coldCorrectCount || 0);
                    total += (s.coldSeenCount || 0);
                }
            }
            if (total === 0) return 0.5; // neutral prior
            return (correct + 1) / (total + 2); // Laplace smoothing
        }

        getTopicCoverage(topicId) {
            const topicQs = this.topicQuestionsMap.get(topicId) || [];
            const total = topicQs.length;
            let seen = 0;
            let coldSeen = 0;
            let mastered = 0;
            let pendingErrors = 0;
            let coldCorrect = 0;
            let coldAnswers = 0;

            for (const q of topicQs) {
                const s = this.state.questionStats[q.id];
                if (s && s.seenCount > 0) {
                    seen++;
                    if ((s.coldSeenCount || 0) > 0) {
                        coldSeen++;
                        coldCorrect += (s.coldCorrectCount || 0);
                        coldAnswers += (s.coldSeenCount || 0);
                    }
                    if (this.isQuestionMastered(s)) mastered++;
                    if (s.coldLastOutcome === 'wrong' || s.reviewStep === 0) pendingErrors++;
                }
            }

            const coverageRatio = total > 0 ? (coldSeen / total) : 0;
            return {
                topicId,
                total,
                seen,
                coldSeen,
                mastered,
                pendingErrors,
                coverageRatio,
                coveragePercent: Math.round(coverageRatio * 100),
                coldAccuracy: coldAnswers > 0 ? Math.round((coldCorrect / coldAnswers) * 100) : null
            };
        }

        getDueErrors(now = Date.now(), options = {}) {
            const respectCooldown = Boolean(options && options.respectCooldown);
            const topicIdFilter = (options && options.topicId !== undefined && options.topicId !== null)
                ? options.topicId
                : null;
            const recent3Set = respectCooldown
                ? new Set(this.state.recentQuestionIds.slice(-this.ERROR_COOLDOWN_RECENT))
                : null;

            const results = [];
            for (const q of this.allQuestions) {
                if (topicIdFilter !== null && q.topic_id !== topicIdFilter) continue;
                if (recent3Set && recent3Set.has(q.id)) continue;
                const s = this.state.questionStats[q.id];
                if (!s || !this.isErrorDue(s, now)) continue;

                const isStep0 = s.reviewStep === 0 || s.coldLastOutcome === 'wrong';
                const overdueBy = isStep0
                    ? Math.max(0, (this.state.streamAnswerSeq || 0) - (s.dueAfterAnswers || 0))
                    : (typeof s.dueAtMs === 'number' ? Math.max(0, Math.round((now - s.dueAtMs) / 3600000)) : 0);

                results.push({
                    question: q,
                    questionId: q.id,
                    topicId: q.topic_id,
                    stat: s,
                    reviewStep: isStep0 ? 0 : s.reviewStep,
                    overdueBy,
                    isDue: true
                });
            }

            results.sort((a, b) => {
                if (a.reviewStep !== b.reviewStep) return a.reviewStep - b.reviewStep;
                if (b.overdueBy !== a.overdueBy) return b.overdueBy - a.overdueBy;
                return (a.stat.coldLastSeenTime || 0) - (b.stat.coldLastSeenTime || 0);
            });
            return results;
        }

        getPendingFailedQuestions(options = {}) {
            const includeRecovering = Boolean(options && options.includeRecovering);
            const topicIdFilter = (options && options.topicId !== undefined && options.topicId !== null)
                ? options.topicId
                : null;
            const now = (options && typeof options.now === 'number') ? options.now : Date.now();

            const results = [];
            for (const q of this.allQuestions) {
                if (topicIdFilter !== null && q.topic_id !== topicIdFilter) continue;
                const s = this.state.questionStats[q.id];
                if (!s) continue;

                const isUnresolved = s.coldLastOutcome === 'wrong' || s.reviewStep === 0;
                const isRecovering = includeRecovering && (s.reviewStep === 1 || s.reviewStep === 2);
                if (!isUnresolved && !isRecovering) continue;

                results.push({
                    question: q,
                    questionId: q.id,
                    topicId: q.topic_id,
                    stat: s,
                    reviewStep: isUnresolved ? 0 : s.reviewStep,
                    isDue: this.isErrorDue(s, now),
                    dueAfterAnswers: s.dueAfterAnswers,
                    dueAtMs: s.dueAtMs,
                    wrongCount: s.coldWrongCount || s.wrongCount || 1,
                    lastSeenTime: s.coldLastSeenTime || s.lastSeenTime || 0
                });
            }

            results.sort((a, b) => {
                if (a.reviewStep !== b.reviewStep) return a.reviewStep - b.reviewStep;
                if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
                return a.lastSeenTime - b.lastSeenTime;
            });
            return results;
        }

        getDueCleanReviews(options = {}) {
            const dueOnly = options && options.dueOnly !== undefined ? Boolean(options.dueOnly) : false;
            const results = [];
            for (const q of this.allQuestions) {
                const s = this.state.questionStats[q.id];
                if (!s || !s.needsCleanReview) continue;
                if (s.coldLastOutcome === 'wrong' || s.reviewStep === 0) continue;
                const isDue = this.isCleanReviewDue(s);
                if (dueOnly && !isDue) continue;
                results.push({
                    question: q,
                    questionId: q.id,
                    topicId: q.topic_id,
                    stat: s,
                    isDue,
                    dueAfterAnswers: s.cleanReviewDueAfterAnswers
                });
            }
            return results;
        }

        getLaggingTopics(threshold = 0.25) {
            const lagging = [];
            for (let t = 0; t <= 13; t++) {
                const cov = this.getTopicCoverage(t);
                if (cov.coverageRatio < threshold) {
                    const topicObj = data.topics && data.topics.find(top => top.id === t);
                    lagging.push({
                        topicId: t,
                        title_es: topicObj ? topicObj.title_es : `Tema ${t}`,
                        title_ru: topicObj ? topicObj.title_ru : '',
                        icon: topicObj ? topicObj.icon : '🚗',
                        total: cov.total,
                        coldSeen: cov.coldSeen,
                        seen: cov.seen,
                        coverageRatio: cov.coverageRatio,
                        coveragePercent: cov.coveragePercent,
                        deficit: Number((1 - cov.coverageRatio).toFixed(4)),
                        coldAccuracy: cov.coldAccuracy
                    });
                }
            }
            lagging.sort((a, b) => {
                if (a.coverageRatio !== b.coverageRatio) return a.coverageRatio - b.coverageRatio;
                return a.topicId - b.topicId;
            });
            return lagging;
        }

        getCleanReadinessStats(now = Date.now()) {
            const totalBank = this.allQuestions.length;
            let coldSeenCount = 0;
            let inlineOnlySeenCount = 0;
            let cleanMasteredCount = 0;
            let pendingErrorsCount = 0;
            let dueErrorsCount = 0;
            let needsCleanReviewCount = 0;
            let coldTotalAnswers = 0;
            let coldTotalCorrect = 0;
            let coldCleanAnswers = 0;
            let coldPeekTrackedAnswers = 0;
            let coldCleanCorrect = 0;

            for (const q of this.allQuestions) {
                const s = this.state.questionStats[q.id];
                if (!s || s.seenCount === 0) continue;

                const hasCold = (s.coldSeenCount || 0) > 0;
                if (hasCold) {
                    coldSeenCount++;
                    coldTotalAnswers += s.coldSeenCount;
                    coldTotalCorrect += (s.coldCorrectCount || 0);
                    const tracked = typeof s.coldPeekTrackedAttempts === 'number'
                        ? Math.min(s.coldSeenCount, Math.max(0, s.coldPeekTrackedAttempts))
                        : s.coldSeenCount;
                    coldPeekTrackedAnswers += tracked;
                    coldCleanAnswers += Math.min(tracked, Math.max(0, s.coldCleanAttempts || 0));
                    coldCleanCorrect += (s.cleanColdCorrectCount || 0);
                } else if ((s.inlineSeenCount || 0) > 0) {
                    inlineOnlySeenCount++;
                }

                if (this.isQuestionMastered(s)) cleanMasteredCount++;
                if (s.coldLastOutcome === 'wrong' || s.reviewStep === 0) pendingErrorsCount++;
                if (this.isErrorDue(s, now)) dueErrorsCount++;
                if (s.needsCleanReview && s.coldLastOutcome !== 'wrong') needsCleanReviewCount++;
            }

            const laggingTopics = this.getLaggingTopics(0.25);

            return {
                totalBank,
                coldSeenCount,
                coldCoveragePercent: totalBank > 0 ? Math.round((coldSeenCount / totalBank) * 100) : 0,
                inlineOnlySeenCount,
                cleanMasteredCount,
                cleanMasteryPercent: totalBank > 0 ? Math.round((cleanMasteredCount / totalBank) * 100) : 0,
                pendingErrorsCount,
                dueErrorsCount,
                needsCleanReviewCount,
                coldTotalAnswers,
                coldTotalCorrect,
                coldCleanAnswers,
                coldPeekTrackedAnswers,
                legacyUntrackedPeekAnswers: Math.max(0, coldTotalAnswers - coldPeekTrackedAnswers),
                coldCleanCorrect,
                coldAccuracyPercent: coldTotalAnswers > 0 ? Math.round((coldTotalCorrect / coldTotalAnswers) * 100) : null,
                cleanColdAccuracyPercent: coldCleanAnswers > 0 ? Math.round((coldCleanCorrect / coldCleanAnswers) * 100) : null,
                spanishIndependencePercent: coldPeekTrackedAnswers > 0
                    ? Math.round((coldCleanAnswers / coldPeekTrackedAnswers) * 100)
                    : null,
                laggingTopicsCount: laggingTopics.length,
                laggingTopics,
                sessionAnswered: this.state.stats.sessionAnswered,
                sessionCorrect: this.state.stats.sessionCorrect,
                streamAnswerSeq: this.state.streamAnswerSeq || 0
            };
        }

        pickNextQuestion(now = Date.now()) {
            const recent3Set = new Set(this.state.recentQuestionIds.slice(-this.ERROR_COOLDOWN_RECENT));
            const recent12Set = new Set(this.state.recentQuestionIds.slice(-this.NORMAL_COOLDOWN_RECENT));

            // Anti-clustering on topics: forbid topic T if last 2 served were from T
            let forbiddenTopic = null;
            const last2Topics = this.state.recentTopicIds.slice(-2);
            if (last2Topics.length === 2 && last2Topics[0] === last2Topics[1]) {
                forbiddenTopic = last2Topics[0];
            }
            const lastTopic = this.state.recentTopicIds.length > 0
                ? this.state.recentTopicIds[this.state.recentTopicIds.length - 1]
                : null;
            const recent6Topics = this.state.recentTopicIds.slice(-6);
            const topicRecentCounts = {};
            for (const tid of recent6Topics) {
                topicRecentCounts[tid] = (topicRecentCounts[tid] || 0) + 1;
            }

            const pickBestFromPool = (pool, scoreFn) => {
                if (!pool || pool.length === 0) return null;
                let filtered = pool;
                if (forbiddenTopic !== null) {
                    const nonForbidden = pool.filter(q => q.topic_id !== forbiddenTopic);
                    if (nonForbidden.length > 0) filtered = nonForbidden;
                }
                let bestQ = null;
                let bestScore = -Infinity;
                for (const q of filtered) {
                    const sc = scoreFn(q);
                    if (sc > bestScore) {
                        bestScore = sc;
                        bestQ = q;
                    }
                }
                return bestQ;
            };

            // TIER 0: Confidence boost when consecutiveWrong >= 2
            // Pick a RANDOM previously-won cold question (never argmax(correctCount))
            if ((this.state.consecutiveWrong || 0) >= 2) {
                let boostPool = this.allQuestions.filter(q => {
                    if (recent12Set.has(q.id)) return false;
                    const s = this.state.questionStats[q.id];
                    return s && (s.coldCorrectCount || 0) > 0 && s.coldLastOutcome === 'correct';
                });
                if (boostPool.length === 0) {
                    boostPool = this.allQuestions.filter(q => {
                        if (recent3Set.has(q.id)) return false;
                        const s = this.state.questionStats[q.id];
                        return s && (s.coldCorrectCount || 0) > 0 && s.coldLastOutcome === 'correct';
                    });
                }
                if (boostPool.length > 0) {
                    if (forbiddenTopic !== null) {
                        const nonForbidden = boostPool.filter(q => q.topic_id !== forbiddenTopic);
                        if (nonForbidden.length > 0) boostPool = nonForbidden;
                    }
                    return boostPool[Math.floor(Math.random() * boostPool.length)];
                }
            }

            // TIER 1: Overdue Cold Errors (SRS Due Queue: Step 0 -> 4-6 Qs, Step 1 -> 24h, Step 2 -> 96h)
            // Strictly outranks unseen questions while respecting >= 3 recent cooldown
            const dueErrorPool = this.allQuestions.filter(q => {
                if (recent3Set.has(q.id)) return false;
                const s = this.state.questionStats[q.id];
                return s && this.isErrorDue(s, now);
            });
            if (dueErrorPool.length > 0) {
                return pickBestFromPool(dueErrorPool, (q) => {
                    const s = this.state.questionStats[q.id];
                    let score = 0;
                    if (s.reviewStep === 0 || s.coldLastOutcome === 'wrong') {
                        const seqOverdue = Math.max(0, (this.state.streamAnswerSeq || 0) - (s.dueAfterAnswers || 0));
                        score = 2000 + Math.min(500, seqOverdue * 40) + Math.min(200, (s.coldWrongCount || 1) * 30);
                    } else {
                        const hoursOverdue = typeof s.dueAtMs === 'number' ? Math.max(0, (now - s.dueAtMs) / 3600000) : 0;
                        score = 1000 + Math.min(500, hoursOverdue * 10);
                    }
                    if (lastTopic !== null && q.topic_id === lastTopic) score -= 120;
                    score += (Math.random() - 0.5) * 20;
                    return score;
                });
            }

            // TIER 2: Due Clean Reviews (previously answered cold-correct WITH Russian peek)
            const dueCleanPool = this.allQuestions.filter(q => {
                if (recent3Set.has(q.id)) return false;
                const s = this.state.questionStats[q.id];
                return s && this.isCleanReviewDue(s);
            });
            if (dueCleanPool.length > 0) {
                return pickBestFromPool(dueCleanPool, (q) => {
                    const s = this.state.questionStats[q.id];
                    const seqOverdue = Math.max(0, (this.state.streamAnswerSeq || 0) - (s.cleanReviewDueAfterAnswers || 0));
                    let score = 1000 + Math.min(400, seqOverdue * 30);
                    if (lastTopic !== null && q.topic_id === lastTopic) score -= 120;
                    score += (Math.random() - 0.5) * 20;
                    return score;
                });
            }

            // Precompute per-topic coverage & weakness metrics once
            const topicMetrics = {};
            for (let t = 0; t <= 13; t++) {
                const cov = this.getTopicCoverage(t);
                const acc = this.getTopicAccuracy(t);
                topicMetrics[t] = {
                    coverageRatio: cov.coverageRatio,
                    coverageDeficit: 1.0 - cov.coverageRatio,
                    weakness: 1.0 - acc,
                    isLagging: cov.coverageRatio < 0.25
                };
            }

            // TIER 3: Unseen Cold Questions (Coverage Deficit + Lagging Lift + Weakness + Anti-Clustering)
            const unseenColdPool = this.allQuestions.filter(q => {
                if (recent12Set.has(q.id)) return false;
                const s = this.state.questionStats[q.id];
                return !s || (s.coldSeenCount || 0) === 0;
            });
            if (unseenColdPool.length > 0) {
                return pickBestFromPool(unseenColdPool, (q) => {
                    const tm = topicMetrics[q.topic_id] || { coverageDeficit: 1, weakness: 0.5, isLagging: true };
                    let score = 0;
                    score += tm.coverageDeficit * 600;
                    if (tm.isLagging) score += 250;
                    score += tm.weakness * 300;
                    if (lastTopic !== null && q.topic_id === lastTopic) {
                        score -= 400;
                    }
                    score -= (topicRecentCounts[q.topic_id] || 0) * 180;
                    score += Math.random() * 80;
                    return score;
                });
            }

            // TIER 4: Non-Mastered Cold Questions (Learning / Need 2nd Clean Day)
            let learningPool = this.allQuestions.filter(q => {
                if (recent12Set.has(q.id)) return false;
                const s = this.state.questionStats[q.id];
                return s && !this.isQuestionMastered(s);
            });
            if (learningPool.length === 0) {
                learningPool = this.allQuestions.filter(q => {
                    if (recent3Set.has(q.id)) return false;
                    const s = this.state.questionStats[q.id];
                    return s && !this.isQuestionMastered(s);
                });
            }
            if (learningPool.length > 0) {
                return pickBestFromPool(learningPool, (q) => {
                    const s = this.state.questionStats[q.id];
                    const tm = topicMetrics[q.topic_id] || { weakness: 0.5 };
                    const hoursSinceSeen = s.coldLastSeenTime ? Math.min(240, (now - s.coldLastSeenTime) / 3600000) : 240;
                    let score = (2 - Math.min(2, s.cleanColdCorrectCount || 0)) * 300;
                    score += tm.weakness * 250;
                    score += hoursSinceSeen * 5;
                    if (lastTopic !== null && q.topic_id === lastTopic) score -= 400;
                    score -= (topicRecentCounts[q.topic_id] || 0) * 150;
                    score += Math.random() * 60;
                    return score;
                });
            }

            // TIER 5: Maintenance Review (All Mastered)
            let masteredPool = this.allQuestions.filter(q => !recent12Set.has(q.id));
            if (masteredPool.length === 0) masteredPool = this.allQuestions;
            return pickBestFromPool(masteredPool, (q) => {
                const s = this.state.questionStats[q.id];
                const hoursSinceSeen = (s && s.coldLastSeenTime) ? Math.min(720, (now - s.coldLastSeenTime) / 3600000) : 720;
                let score = hoursSinceSeen * 5 - ((s && s.coldCorrectCount) || 0) * 30;
                if (lastTopic !== null && q.topic_id === lastTopic) score -= 300;
                score -= (topicRecentCounts[q.topic_id] || 0) * 120;
                score += Math.random() * 60;
                return score;
            }) || this.allQuestions[0];
        }

        recordAnswer(qId, isCorrect, options = {}) {
            const source = (options && options.source) || 'stream';
            const usedPeek = Boolean(options && options.usedPeek);
            const now = (options && typeof options.now === 'number') ? options.now : Date.now();
            const isCold = this.isColdSource(source);
            const q = this.questionMap.get(qId);

            if (!this.state.questionStats[qId]) {
                this.state.questionStats[qId] = this._normalizeQuestionStat({
                    seenCount: 0, correctCount: 0, wrongCount: 0, lastOutcome: null, lastSeenTime: 0,
                    lastSource: source, sources: {},
                    coldSeenCount: 0, coldCorrectCount: 0, coldWrongCount: 0,
                    cleanColdCorrectCount: 0, coldCleanAttempts: 0, coldPeekTrackedAttempts: 0,
                    coldLastOutcome: null, coldLastSeenTime: 0,
                    coldCorrectDates: [], cleanColdCorrectTimes: [],
                    inlineSeenCount: 0, inlineCorrectCount: 0, inlineWrongCount: 0, inlineLastOutcome: null,
                    needsCleanReview: false, cleanReviewDueAfterAnswers: null,
                    reviewStep: null, dueAfterAnswers: null, dueAtMs: null
                }, source);
            } else {
                this.state.questionStats[qId] = this._normalizeQuestionStat(this.state.questionStats[qId], source);
            }

            const s = this.state.questionStats[qId];
            s.seenCount++;
            s.lastSeenTime = now;
            s.lastSource = source;
            s.sources = s.sources || {};
            s.sources[source] = (s.sources[source] || 0) + 1;
            if (isCorrect) s.correctCount++;
            else s.wrongCount++;

            // ----------------------------------------------------
            // INLINE READER PATH (isolated from cold mastery & SRS)
            // ----------------------------------------------------
            if (!isCold) {
                s.inlineSeenCount++;
                if (isCorrect) s.inlineCorrectCount++;
                else s.inlineWrongCount++;
                s.inlineLastOutcome = isCorrect ? 'correct' : 'wrong';

                // NEVER clear a pending cold fallo via inline reader!
                const hasPendingColdFallo = s.coldLastOutcome === 'wrong' || s.reviewStep === 0;
                if (isCorrect) {
                    if (!hasPendingColdFallo) {
                        s.lastOutcome = 'correct';
                    } else {
                        s.lastOutcome = 'wrong';
                    }
                } else {
                    s.lastOutcome = 'wrong';
                }

                this.saveState();
                return {
                    isCorrect,
                    streak: this.state.stats.currentStreak,
                    bestStreak: this.state.stats.bestStreak,
                    isErrorConquered: false,
                    wasCleanReviewCleared: false,
                    usedPeek,
                    reviewStep: s.reviewStep,
                    isMastered: this.isQuestionMastered(s)
                };
            }

            // ----------------------------------------------------
            // COLD MODES PATH (stream, exam_ticket, topic_test)
            // ----------------------------------------------------
            const wasPreviouslyWrong = s.coldLastOutcome === 'wrong' || s.reviewStep === 0;
            const wasDueError = this.isErrorDue(s, now);
            const wasNeedsCleanReview = Boolean(s.needsCleanReview);

            if (source === 'stream') {
                this.state.streamAnswerSeq = (this.state.streamAnswerSeq || 0) + 1;
            }

            s.coldSeenCount++;
            s.coldPeekTrackedAttempts = (s.coldPeekTrackedAttempts || 0) + 1;
            s.coldLastSeenTime = now;
            s.coldLastOutcome = isCorrect ? 'correct' : 'wrong';
            s.lastOutcome = isCorrect ? 'correct' : 'wrong';
            if (!usedPeek) {
                s.coldCleanAttempts = (s.coldCleanAttempts || 0) + 1;
            }

            this.state.stats.totalAnswered++;
            this.state.stats.sessionAnswered++;

            if (isCorrect) {
                s.coldCorrectCount++;
                this.state.stats.totalCorrect++;
                this.state.stats.sessionCorrect++;
                this.state.stats.currentStreak++;
                if (this.state.stats.currentStreak > this.state.stats.bestStreak) {
                    this.state.stats.bestStreak = this.state.stats.currentStreak;
                }
                this.state.consecutiveWrong = 0;

                // Clean vs Peeked-correct handling
                if (usedPeek) {
                    s.needsCleanReview = true;
                    const cleanDelay = source === 'stream'
                        ? this._randomInt(this.CLEAN_REVIEW_MIN_DELAY, this.CLEAN_REVIEW_MAX_DELAY)
                        : 0;
                    s.cleanReviewDueAfterAnswers = (this.state.streamAnswerSeq || 0) + cleanDelay;
                } else {
                    s.cleanColdCorrectCount = (s.cleanColdCorrectCount || 0) + 1;
                    const dayStr = this._formatDateUTC(now);
                    if (!s.coldCorrectDates.includes(dayStr)) {
                        s.coldCorrectDates.push(dayStr);
                    }
                    s.cleanColdCorrectTimes.push(now);
                    if (s.cleanColdCorrectTimes.length > 20) {
                        s.cleanColdCorrectTimes.shift();
                    }
                    s.needsCleanReview = false;
                    s.cleanReviewDueAfterAnswers = null;
                }

                // Explicit SRS Recovery Progression: Step 0 -> Step 1 (24h) -> Step 2 (96h) -> Step 3 (graduated)
                if (wasPreviouslyWrong) {
                    s.reviewStep = 1;
                    s.dueAfterAnswers = null;
                    s.dueAtMs = now + this.STEP1_DELAY_MS;
                } else if (s.reviewStep === 1 && wasDueError) {
                    s.reviewStep = 2;
                    s.dueAfterAnswers = null;
                    s.dueAtMs = now + this.STEP2_DELAY_MS;
                } else if (s.reviewStep === 2 && wasDueError) {
                    s.reviewStep = 3;
                    s.dueAfterAnswers = null;
                    s.dueAtMs = null;
                }
            } else {
                s.coldWrongCount++;
                this.state.stats.currentStreak = 0;
                this.state.consecutiveWrong++;

                // Step 0: Fresh error due after 4-6 Stream questions (or immediately after cooldown if from exam/topic)
                s.reviewStep = 0;
                const step0Delay = source === 'stream'
                    ? this._randomInt(this.STEP0_MIN_DELAY, this.STEP0_MAX_DELAY)
                    : 0;
                s.dueAfterAnswers = (this.state.streamAnswerSeq || 0) + step0Delay;
                s.dueAtMs = now + this.STEP0_FALLBACK_MS;
                s.needsCleanReview = false;
                s.cleanReviewDueAfterAnswers = null;
            }

            this.state.recentQuestionIds.push(qId);
            if (this.state.recentQuestionIds.length > 20) this.state.recentQuestionIds.shift();

            if (q) {
                this.state.recentTopicIds.push(q.topic_id);
                if (this.state.recentTopicIds.length > 8) this.state.recentTopicIds.shift();
            }

            this.saveState();

            return {
                isCorrect,
                streak: this.state.stats.currentStreak,
                bestStreak: this.state.stats.bestStreak,
                isErrorConquered: isCorrect && wasPreviouslyWrong,
                wasCleanReviewCleared: isCorrect && !usedPeek && wasNeedsCleanReview,
                usedPeek,
                reviewStep: s.reviewStep,
                isMastered: this.isQuestionMastered(s)
            };
        }

        getSummaryStats() {
            const totalBank = this.allQuestions.length; // 532
            let seenCount = 0;
            let coldSeenCount = 0;
            let masteredCount = 0;
            let totalColdWins = 0;
            let totalColdLosses = 0;
            let totalAllWins = 0;
            let totalAllLosses = 0;

            const topicStats = [];
            for (let t = 0; t <= 13; t++) {
                const topicObj = data.topics && data.topics.find(top => top.id === t);
                const topicQuestions = this.topicQuestionsMap.get(t) || [];
                let tSeen = 0;
                let tColdSeen = 0;
                let tColdCorrect = 0;
                let tColdAnswers = 0;
                let tAllCorrect = 0;
                let tAllAnswers = 0;
                let tMastered = 0;

                topicQuestions.forEach(q => {
                    const s = this.state.questionStats[q.id];
                    if (s && s.seenCount > 0) {
                        tSeen++;
                        tAllCorrect += (s.correctCount || 0);
                        tAllAnswers += (s.correctCount || 0) + (s.wrongCount || 0);
                        if ((s.coldSeenCount || 0) > 0) {
                            tColdSeen++;
                            tColdCorrect += (s.coldCorrectCount || 0);
                            tColdAnswers += (s.coldSeenCount || 0);
                        }
                        if (this.isQuestionMastered(s)) {
                            tMastered++;
                        }
                    }
                });

                seenCount += tSeen;
                coldSeenCount += tColdSeen;
                masteredCount += tMastered;
                totalColdWins += tColdCorrect;
                totalColdLosses += Math.max(0, tColdAnswers - tColdCorrect);
                totalAllWins += tAllCorrect;
                totalAllLosses += Math.max(0, tAllAnswers - tAllCorrect);

                const accuracy = tColdAnswers > 0
                    ? Math.round((tColdCorrect / tColdAnswers) * 100)
                    : (tAllAnswers > 0 ? Math.round((tAllCorrect / tAllAnswers) * 100) : null);
                const coverage = topicQuestions.length > 0 ? Math.round((tSeen / topicQuestions.length) * 100) : 0;
                const coldCoverage = topicQuestions.length > 0 ? Math.round((tColdSeen / topicQuestions.length) * 100) : 0;

                topicStats.push({
                    topicId: t,
                    title_es: topicObj ? topicObj.title_es : `Tema ${t}`,
                    title_ru: topicObj ? topicObj.title_ru : '',
                    icon: topicObj ? topicObj.icon : '🚗',
                    total: topicQuestions.length,
                    seen: tSeen,
                    coldSeen: tColdSeen,
                    mastered: tMastered,
                    coverage,
                    coldCoverage,
                    accuracy
                });
            }

            const totalColdAnswers = totalColdWins + totalColdLosses;
            const totalAnswers = totalAllWins + totalAllLosses;
            const overallAccuracy = totalColdAnswers > 0
                ? Math.round((totalColdWins / totalColdAnswers) * 100)
                : (totalAnswers > 0 ? Math.round((totalAllWins / totalAnswers) * 100) : 0);
            const coveragePercent = totalBank > 0 ? Math.round((seenCount / totalBank) * 100) : 0;
            const coldCoveragePercent = totalBank > 0 ? Math.round((coldSeenCount / totalBank) * 100) : 0;

            return {
                totalBank,
                seenCount,
                coldSeenCount,
                masteredCount,
                coveragePercent,
                coldCoveragePercent,
                overallAccuracy,
                totalAnswers,
                currentStreak: this.state.stats.currentStreak,
                bestStreak: this.state.stats.bestStreak,
                sessionAnswered: this.state.stats.sessionAnswered,
                sessionCorrect: this.state.stats.sessionCorrect,
                topicStats
            };
        }
    }

    let streamEngine = new StreamEngine();
    window.StreamEngine = StreamEngine;
    window.streamEngine = streamEngine;

    // Fisher-Yates option order helper: stable per viewKey while viewing a question,
    // mapping display slot (0..n-1) -> canonical index in q.options_es / q.options_ru.
    function getShuffledOptionOrder(viewKey, optionCount) {
        if (!optionCount || optionCount <= 0) return [];
        if (state.optionOrderCache.has(viewKey)) {
            const cached = state.optionOrderCache.get(viewKey);
            if (cached.length === optionCount) return cached;
        }
        const order = Array.from({ length: optionCount }, (_, i) => i);
        for (let i = order.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [order[i], order[j]] = [order[j], order[i]];
        }
        if (state.optionOrderCache.size > 2000) {
            state.optionOrderCache.clear();
        }
        state.optionOrderCache.set(viewKey, order);
        return order;
    }

    // Active question translation-peek tracker (>=250ms dwell before answering)
    const activeQuestionPeekState = {
        peekedQuestionIds: new Set(),
        activePeeks: new Map() // badge -> { questionId, targetType, startTime }
    };

    function clearQuestionPeekState(questionId) {
        if (!questionId) return;
        activeQuestionPeekState.peekedQuestionIds.delete(questionId);
        for (const [badge, entry] of activeQuestionPeekState.activePeeks.entries()) {
            if (entry.questionId === questionId) {
                activeQuestionPeekState.activePeeks.delete(badge);
            }
        }
    }

    // Translation badges of the inline quizzes inside a lesson are open-book reading: they never mark a
    // question as peeked, so a later cold answer on the same question is judged on its own.
    function isInlineReaderPeek(badge) {
        return badge.dataset.inlineReader === 'true';
    }

    function consumeQuestionPeekState(questionId) {
        if (!questionId) return false;
        let usedPeek = activeQuestionPeekState.peekedQuestionIds.has(questionId);
        const now = Date.now();
        for (const [badge, entry] of Array.from(activeQuestionPeekState.activePeeks.entries())) {
            if (entry.questionId === questionId && entry.targetType !== 'explanation') {
                if ((now - entry.startTime) >= 250) {
                    usedPeek = true;
                }
                if (typeof badge._endPeek === 'function') {
                    badge._endPeek(true, 'answer_submitted');
                }
                activeQuestionPeekState.activePeeks.delete(badge);
            }
        }
        activeQuestionPeekState.peekedQuestionIds.delete(questionId);
        return usedPeek;
    }

    function selectNextStreamQuestion() {
        const nextQ = streamEngine.pickNextQuestion();
        state.streamViewSeq += 1;
        state.streamCurrentQuestion = nextQ;
        const stat = nextQ ? streamEngine.getQuestionStat(nextQ.id) : null;
        state.streamCurrentServeInfo = {
            isDueError: Boolean(stat && streamEngine.isErrorDue(stat)),
            isCleanReview: Boolean(stat && stat.needsCleanReview && stat.coldLastOutcome !== 'wrong' && stat.reviewStep !== 0)
        };
        if (nextQ) clearQuestionPeekState(nextQ.id);
        return nextQ;
    }

    // =========================================================
    // WAVE 2 HELPERS: Topic Sprints, Cross-Topic Mistakes, Cifras y Plazos Blitz
    // =========================================================
    const CIFRAS_BLITZ_SIZE = 12;
    const CIFRAS_BLITZ_SECONDS = 180; // 3:00 countdown
    const CIFRAS_FILTERS = [
        { key: 'all', label: 'Todas', topics: null },
        { key: 'velocidad', label: 'Velocidad (T5)', topics: [5] },
        { key: 'permisos', label: 'Permisos y Plazos (T10)', topics: [10] },
        { key: 'senales', label: 'Señales y Vía (T4/T9)', topics: [4, 9] },
        { key: 'seguridad', label: 'Seguridad y Pesos (T2/T3/T13)', topics: [2, 3, 13] }
    ];

    let cifrasTimerInterval = null;

    function shuffleCopy(list) {
        const arr = [...list];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function formatClock(totalSeconds) {
        const clamped = Math.max(0, Math.floor(Number(totalSeconds) || 0));
        const mins = Math.floor(clamped / 60);
        const secs = clamped % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    function updateMistakesBadge() {
        const badge = document.getElementById('mistakes-count-badge');
        if (!badge || !streamEngine) return;
        const count = streamEngine.getPendingFailedQuestions({ includeRecovering: true }).length;
        badge.innerText = String(count);
        badge.classList.toggle('has-errors', count > 0);
        badge.classList.toggle('zero-errors', count === 0);
    }

    function buildTopicSprintQuestions(topicId, options = {}) {
        const bank = getTopicQuizBank(topicId) || [];
        const limit = (options && typeof options.limit === 'number' && options.limit > 0) ? options.limit : 38;
        const onlyNew = Boolean(options && options.onlyNew);
        const fallbackNotMastered = Boolean(options && options.fallbackNotMastered);

        const unseenList = bank.filter(q => {
            const s = streamEngine ? streamEngine.getQuestionStat(q.id) : null;
            return !s || (s.coldSeenCount || 0) === 0;
        });
        const notMasteredList = bank.filter(q => !streamEngine || !streamEngine.isQuestionMastered(q.id));

        if (!onlyNew && !fallbackNotMastered && limit >= bank.length) {
            return {
                questions: [...bank],
                totalBank: bank.length,
                unseenCount: unseenList.length,
                notMasteredCount: notMasteredList.length,
                isEmptyOnlyNew: false,
                usingNotMasteredFallback: false
            };
        }

        if (onlyNew) {
            if (unseenList.length === 0) {
                if (fallbackNotMastered && notMasteredList.length > 0) {
                    return {
                        questions: shuffleCopy(notMasteredList).slice(0, Math.min(limit, notMasteredList.length)),
                        totalBank: bank.length,
                        unseenCount: 0,
                        notMasteredCount: notMasteredList.length,
                        isEmptyOnlyNew: false,
                        usingNotMasteredFallback: true
                    };
                }
                return {
                    questions: [],
                    totalBank: bank.length,
                    unseenCount: 0,
                    notMasteredCount: notMasteredList.length,
                    isEmptyOnlyNew: true,
                    usingNotMasteredFallback: false
                };
            }
            const chosen = limit >= unseenList.length
                ? [...unseenList]
                : shuffleCopy(unseenList).slice(0, limit);
            return {
                questions: chosen,
                totalBank: bank.length,
                unseenCount: unseenList.length,
                notMasteredCount: notMasteredList.length,
                isEmptyOnlyNew: false,
                usingNotMasteredFallback: false
            };
        }

        // Sprint 10 / Medio 20: prioritize pending errors -> unseen -> non-mastered -> mastered
        const failedBucket = [];
        const unseenBucket = [];
        const learningBucket = [];
        const masteredBucket = [];

        bank.forEach(q => {
            const s = streamEngine ? streamEngine.getQuestionStat(q.id) : null;
            if (s && (s.coldLastOutcome === 'wrong' || s.reviewStep === 0)) {
                failedBucket.push(q);
            } else if (!s || (s.coldSeenCount || 0) === 0) {
                unseenBucket.push(q);
            } else if (!streamEngine.isQuestionMastered(s)) {
                learningBucket.push(q);
            } else {
                masteredBucket.push(q);
            }
        });

        const prioritized = [
            ...shuffleCopy(failedBucket),
            ...shuffleCopy(unseenBucket),
            ...shuffleCopy(learningBucket),
            ...shuffleCopy(masteredBucket)
        ];

        return {
            questions: prioritized.slice(0, Math.min(limit, bank.length)),
            totalBank: bank.length,
            unseenCount: unseenList.length,
            notMasteredCount: notMasteredList.length,
            isEmptyOnlyNew: false,
            usingNotMasteredFallback: false
        };
    }

    let cifrasAllPoolCache = null;
    function getCifrasPool(filterKey = 'all') {
        if (!cifrasAllPoolCache) {
            const all = [];
            for (let t = 0; t <= 13; t++) {
                const rawRules = data[`tema_${t}_linguistic_rules`] || [];
                const ruleMap = new Map();
                rawRules.forEach(r => {
                    const cls = r.deontic_class || (r.linguistic_breakdown && r.linguistic_breakdown.deontic_class) || '';
                    ruleMap.set(r.id, { cls, rule: r });
                });
                const bank = getTopicQuizBank(t) || [];
                bank.forEach(q => {
                    const entry = ruleMap.get(q.statement_id);
                    if (entry && (entry.cls === 'dato' || entry.cls === 'excepcion')) {
                        all.push({
                            ...q,
                            topic_id: t,
                            deontic_class: entry.cls,
                            rule_source_es: entry.rule.source_text_es || ''
                        });
                    }
                });
            }
            cifrasAllPoolCache = all;
        }
        const filterObj = CIFRAS_FILTERS.find(f => f.key === filterKey);
        if (!filterObj || !filterObj.topics) return cifrasAllPoolCache;
        const allowed = new Set(filterObj.topics);
        return cifrasAllPoolCache.filter(q => allowed.has(q.topic_id));
    }
    window.getCifrasPool = getCifrasPool;

    function sampleCifrasBlitzQuestions(filterKey = 'all', count = CIFRAS_BLITZ_SIZE) {
        const pool = getCifrasPool(filterKey);
        if (pool.length <= count) return shuffleCopy(pool);

        const failedBucket = [];
        const unseenBucket = [];
        const otherBucket = [];

        pool.forEach(q => {
            const s = streamEngine ? streamEngine.getQuestionStat(q.id) : null;
            if (s && (s.coldLastOutcome === 'wrong' || s.reviewStep === 0)) {
                failedBucket.push(q);
            } else if (!s || (s.coldSeenCount || 0) === 0) {
                unseenBucket.push(q);
            } else {
                otherBucket.push(q);
            }
        });

        // Blend failed + unseen + random other for variety while prioritizing weak spots
        const combined = [
            ...shuffleCopy(failedBucket),
            ...shuffleCopy(unseenBucket),
            ...shuffleCopy(otherBucket)
        ];
        return combined.slice(0, count);
    }

    function clearCifrasTimer() {
        if (cifrasTimerInterval !== null) {
            clearInterval(cifrasTimerInterval);
            cifrasTimerInterval = null;
        }
    }

    function updateCifrasTimerDOM() {
        const sess = state.cifrasSession;
        if (!sess) return;
        const timerEl = document.getElementById('cifras-timer-display');
        const fillEl = document.getElementById('cifras-timer-bar-fill');
        if (timerEl) {
            if (sess.isOvertime) {
                timerEl.innerText = '⏱️ 00:00 · Tiempo extra';
                timerEl.classList.add('timer-overtime');
                timerEl.classList.remove('timer-warn');
            } else {
                timerEl.innerText = `⏱️ ${formatClock(sess.secondsRemaining)}`;
                timerEl.classList.remove('timer-overtime');
                timerEl.classList.toggle('timer-warn', sess.secondsRemaining <= 30);
            }
        }
        if (fillEl) {
            const pct = Math.max(0, Math.min(100, (sess.secondsRemaining / CIFRAS_BLITZ_SECONDS) * 100));
            fillEl.style.width = `${pct}%`;
            fillEl.classList.toggle('timer-overtime', sess.isOvertime);
            fillEl.classList.toggle('timer-warn', !sess.isOvertime && sess.secondsRemaining <= 30);
        }
    }

    function startCifrasTimer() {
        clearCifrasTimer();
        if (!state.cifrasSession || state.cifrasSession.completed) return;
        cifrasTimerInterval = setInterval(() => {
            if (state.quizMode !== 'cifras' || state.currentTab !== 'quiz' || !state.cifrasSession || state.cifrasSession.completed) {
                clearCifrasTimer();
                return;
            }
            if (state.cifrasSession.secondsRemaining > 0) {
                state.cifrasSession.secondsRemaining -= 1;
                if (state.cifrasSession.secondsRemaining === 0) {
                    state.cifrasSession.isOvertime = true;
                }
            } else {
                state.cifrasSession.isOvertime = true;
            }
            updateCifrasTimerDOM();
        }, 1000);
    }

    // Helper to get questions for current quiz mode
    function getCurrentQuizQuestions() {
        if (state.quizMode === 'topic' && state.activeTopicQuizId !== null) {
            if (state.topicQuizMeta && Array.isArray(state.currentTopicQuestions)) {
                return state.currentTopicQuestions;
            }
            const bank = getTopicQuizBank(state.activeTopicQuizId);
            if (bank && bank.length > 0) return bank;
        }
        if (state.quizMode === 'stream') {
            return state.streamCurrentQuestion ? [state.streamCurrentQuestion] : [];
        }
        if (state.quizMode === 'mistakes') {
            return state.mistakesSession ? state.mistakesSession.queue.map(i => i.question) : [];
        }
        if (state.quizMode === 'cifras') {
            return state.cifrasSession ? state.cifrasSession.questions : [];
        }
        // General Exam mode (DGT 30)
        if (!state.currentExamQuestions || state.currentExamQuestions.length === 0) {
            state.currentExamQuestions = generateExamTicket(state.currentExamTicketId || 1);
        }
        return state.currentExamQuestions;
    }

    // =========================================================
    // SIMULACRO REAL DGT TIMER & EXAM ATTEMPT TRACKING
    // =========================================================
    let simulacroTimerInterval = null;

    function getSimulacroDurationSeconds() {
        const custom = Number(window.DGT_SIMULACRO_DURATION_SECONDS);
        return (Number.isFinite(custom) && custom > 0) ? Math.floor(custom) : 1800; // 30:00 default
    }

    function formatDurationMMSS(totalSeconds) {
        const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0));
        const mins = Math.floor(safe / 60);
        const secs = safe % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    function isSimulacroActive() {
        return state.quizMode === 'general' && state.examVariant === 'simulacro_real' && !state.simulacroSubmitted;
    }

    function stopSimulacroTimer() {
        if (simulacroTimerInterval !== null) {
            clearInterval(simulacroTimerInterval);
            simulacroTimerInterval = null;
        }
    }

    function resetExamAttemptTracking() {
        state.examStartedAt = Date.now();
        state.examElapsedSeconds = null;
        state.examRemainingSeconds = getSimulacroDurationSeconds();
        state.examAttemptPeekedBeforeAnswer = new Set();
        state.examAttemptTotalPeeks = 0;
        state.examTimedOut = false;
    }

    function updateSimulacroTimerDisplay() {
        const timerEl = document.getElementById('simulacro-timer');
        if (!timerEl) return;
        timerEl.innerText = `⏱️ ${formatDurationMMSS(state.examRemainingSeconds)}`;
        timerEl.classList.toggle('timer-warning', state.examRemainingSeconds > 0 && state.examRemainingSeconds < 300);
        timerEl.classList.toggle('timer-critical', state.examRemainingSeconds > 0 && state.examRemainingSeconds < 60);
    }

    function startSimulacroTimer(options = {}) {
        const resume = Boolean(options && options.resume);
        stopSimulacroTimer();
        const duration = getSimulacroDurationSeconds();
        if (resume && state.examRemainingSeconds > 0 && state.examRemainingSeconds < duration) {
            state.examStartedAt = Date.now() - Math.max(0, duration - state.examRemainingSeconds) * 1000;
            state.examElapsedSeconds = null;
            state.examTimedOut = false;
        } else {
            state.examStartedAt = Date.now();
            state.examElapsedSeconds = null;
            state.examRemainingSeconds = duration;
            state.examTimedOut = false;
        }
        updateSimulacroTimerDisplay();

        simulacroTimerInterval = setInterval(() => {
            if (!isSimulacroActive()) {
                stopSimulacroTimer();
                return;
            }
            const elapsed = Math.floor((Date.now() - state.examStartedAt) / 1000);
            state.examRemainingSeconds = Math.max(0, duration - elapsed);
            updateSimulacroTimerDisplay();

            if (state.examRemainingSeconds <= 0) {
                submitSimulacroExam({ timedOut: true });
            }
        }, 1000);
    }

    function flushPinnedPeeks(reason = 'flush') {
        document.querySelectorAll('.translation-peek-badge.pinned').forEach(b => {
            if (b._endPeek) b._endPeek(true, reason);
        });
    }

    function recordExamAttemptPeek(questionId) {
        if (!questionId || questionId === 'general') return;
        if (state.quizMode !== 'general' && state.quizMode !== 'topic') return;
        // Don't count post-exam review peeks against the already-completed attempt
        if (state.quizMode === 'general' && state.examVariant === 'simulacro_real' && state.simulacroSubmitted) return;

        const currentQs = getCurrentQuizQuestions();
        const belongsToCurrent = currentQs.some(q => q.id === questionId);
        if (!belongsToCurrent) return;

        state.examAttemptTotalPeeks += 1;
        if (state.userAnswers[questionId] === undefined) {
            state.examAttemptPeekedBeforeAnswer.add(questionId);
        }
    }

    function setExamVariant(variant) {
        stopSimulacroTimer();
        state.quizMode = 'general';
        state.activeTopicQuizId = null;
        state.examVariant = variant === 'simulacro_real' ? 'simulacro_real' : 'practice';
        state.simulacroSubmitted = false;
        state.simulacroDraftAnswers = {};
        state.userAnswers = {};
        state.currentQuizIndex = 0;
        state.hearts = 3;
        if (!state.currentExamQuestions || state.currentExamQuestions.length === 0) {
            state.currentExamQuestions = generateExamTicket(state.currentExamTicketId || 1);
        }
        resetExamAttemptTracking();
        updateHeaderStats();

        if (state.examVariant === 'simulacro_real') {
            startSimulacroTimer();
            if (window.telemetry) {
                window.telemetry.logEvent('simulacro_started', {
                    ticket_id: state.currentExamTicketId,
                    duration_seconds: state.examRemainingSeconds,
                    total_questions: state.currentExamQuestions.length
                });
            }
        }
        renderQuiz();
    }
    window.setExamVariant = setExamVariant;

    // Initialize Canvas Simulator
    let roadSim = null;
    if (window.RoadSimulator && document.getElementById('roadCanvas')) {
        roadSim = new window.RoadSimulator('roadCanvas');
        roadSim.onSuccess = (scenario) => {
            if (scenario && scenario.id) {
                if (!state.awardedScenarioIds.has(scenario.id)) {
                    state.awardedScenarioIds.add(scenario.id);
                    addXp(15, `Simulador: ${scenario.title || 'Maniobra correcta'}`, { showModal: false });
                }
            }
        };
    }

    // Tab Navigation
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    function switchToTab(targetTab) {
        // The Canvas Simulator and the telemetry dashboard live in modals: keep the
        // current tab untouched and only surface the requested modal.
        if (targetTab === 'simulator') {
            openSimulatorModal();
            return;
        }
        if (targetTab === 'telemetry') {
            openTelemetryModal();
            return;
        }
        activeQuestionPeekState.activePeeks.clear();
        if (targetTab !== 'quiz') {
            clearCifrasTimer();
            stopSimulacroTimer();
        }
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));

        const targetBtn = document.querySelector(`.tab-btn[data-tab="${targetTab}"]`);
        const targetEl = document.getElementById(`tab-${targetTab}`);
        if (targetBtn) targetBtn.classList.add('active');
        if (targetEl) targetEl.classList.add('active');
        state.currentTab = targetTab;

        updateMistakesBadge();

        if (targetTab === 'glossary') {
            renderGlossaryView();
        } else if (targetTab === 'quiz') {
            if (isSimulacroActive() && simulacroTimerInterval === null) {
                const hasExistingAttempt = Object.keys(state.simulacroDraftAnswers || {}).length > 0
                    || (state.examRemainingSeconds > 0 && state.examRemainingSeconds < getSimulacroDurationSeconds());
                if (!hasExistingAttempt) {
                    resetExamAttemptTracking();
                }
                startSimulacroTimer({ resume: hasExistingAttempt });
            }
            renderQuiz();
            if (state.quizMode === 'cifras' && state.cifrasSession && !state.cifrasSession.completed) {
                startCifrasTimer();
            }
        } else if (targetTab === 'topics') {
            renderTopics();
        }
        reconcileMissionLayer();

        if (window.telemetry) {
            window.telemetry.logEvent('tab_switched', { tab: targetTab });
        }
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;
            // "Examen DGT" always means the 30-question official exam, never a practice runner
            if (targetTab === 'quiz' && state.quizMode !== 'general') {
                switchToGeneralQuiz();
            }
            switchToTab(targetTab);
        });
    });

    // Start Topic Specific Quiz Mode (defaults to full 38-question canonical bank unless options passed)
    function startTopicQuiz(topicId, options = {}) {
        clearCifrasTimer();
        stopSimulacroTimer();
        const hasExplicitLimit = options && typeof options.limit === 'number' && options.limit > 0;
        const hasExplicitOnlyNew = options && typeof options.onlyNew === 'boolean';
        const limit = hasExplicitLimit ? options.limit : 38;
        const onlyNew = hasExplicitOnlyNew ? options.onlyNew : false;
        const fallbackNotMastered = Boolean(options && options.fallbackNotMastered);
        state.quizMode = 'topic';
        state.activeTopicQuizId = topicId;
        state.topicQuizLimit = limit;
        state.topicQuizOnlyNew = onlyNew;
        state.topicQuizIncludeNotMasteredFallback = fallbackNotMastered;

        const built = buildTopicSprintQuestions(topicId, { limit, onlyNew, fallbackNotMastered });
        state.currentTopicQuestions = built.questions;
        state.topicQuizMeta = built;

        if (hasExplicitLimit || hasExplicitOnlyNew || (options && options.resetAnswers)) {
            built.questions.forEach(q => {
                delete state.userAnswers[q.id];
                clearQuestionPeekState(q.id);
            });
            state.hearts = 3;
            updateHeaderStats();
        }

        state.currentQuizIndex = 0;
        state.topicQuizViewSeq += 1;
        resetExamAttemptTracking();

        closeTopicReader();

        switchToTab('quiz');
        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (window.telemetry) {
            window.telemetry.logEvent('topic_quiz_started', {
                topic_id: topicId,
                total_questions: built.questions.length,
                limit,
                only_new: onlyNew
            });
        }
    }
    window.startTopicQuiz = startTopicQuiz;

    function switchToGeneralQuiz() {
        clearCifrasTimer();
        stopSimulacroTimer();
        state.quizMode = 'general';
        state.activeTopicQuizId = null;
        if (!state.currentExamQuestions || state.currentExamQuestions.length === 0) {
            state.currentExamQuestions = generateExamTicket(state.currentExamTicketId || 1);
            state.examViewSeq += 1;
        }
        state.currentQuizIndex = 0;
        if (isSimulacroActive()) {
            const hasExistingAttempt = Object.keys(state.simulacroDraftAnswers || {}).length > 0
                || (state.examRemainingSeconds > 0 && state.examRemainingSeconds < getSimulacroDurationSeconds());
            if (!hasExistingAttempt) {
                resetExamAttemptTracking();
            }
            startSimulacroTimer({ resume: hasExistingAttempt });
        }
        renderQuiz();
    }
    window.switchToGeneralQuiz = switchToGeneralQuiz;

    function switchToStreamMode() {
        clearCifrasTimer();
        stopSimulacroTimer();
        state.quizMode = 'stream';
        state.activeTopicQuizId = null;
        if (!streamEngine) {
            streamEngine = new StreamEngine();
            window.streamEngine = streamEngine;
        }
        if (!state.streamCurrentQuestion) {
            selectNextStreamQuestion();
        }
        switchToTab('quiz');
        renderQuiz();

        if (window.telemetry) {
            window.telemetry.logEvent('stream_mode_started', {
                total_studied: streamEngine.getSummaryStats().seenCount
            });
        }
    }
    window.switchToStreamMode = switchToStreamMode;

    function switchToMistakesDrill() {
        clearCifrasTimer();
        stopSimulacroTimer();
        state.quizMode = 'mistakes';
        state.activeTopicQuizId = null;
        if (!streamEngine) {
            streamEngine = new StreamEngine();
            window.streamEngine = streamEngine;
        }
        const pendingItems = streamEngine.getPendingFailedQuestions({ includeRecovering: true });
        state.mistakesViewSeq += 1;
        state.mistakesSession = {
            queue: pendingItems,
            index: 0,
            answerState: null,
            recoveredCount: 0,
            attemptedCount: 0,
            sessionXp: 0,
            totalInitial: pendingItems.length,
            completed: false
        };
        if (pendingItems.length > 0) {
            clearQuestionPeekState(pendingItems[0].question.id);
        }
        updateMistakesBadge();
        switchToTab('quiz');
        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (window.telemetry) {
            window.telemetry.logEvent('mistakes_drill_started', {
                total_pending: pendingItems.length
            });
        }
    }
    window.switchToMistakesDrill = switchToMistakesDrill;

    function switchToCifrasBlitz(filterKey) {
        clearCifrasTimer();
        stopSimulacroTimer();
        state.quizMode = 'cifras';
        state.activeTopicQuizId = null;
        const chosenFilter = filterKey || state.cifrasFilter || 'all';
        state.cifrasFilter = chosenFilter;

        const questions = sampleCifrasBlitzQuestions(chosenFilter, CIFRAS_BLITZ_SIZE);
        state.cifrasViewSeq += 1;
        state.cifrasSession = {
            filterKey: chosenFilter,
            questions,
            index: 0,
            answerState: null,
            answers: {},
            correctCount: 0,
            cleanAnswersCount: 0,
            cleanCorrectCount: 0,
            sessionXp: 0,
            startedAtMs: Date.now(),
            finishedAtMs: null,
            secondsRemaining: CIFRAS_BLITZ_SECONDS,
            isOvertime: false,
            completed: false
        };
        if (questions.length > 0) {
            clearQuestionPeekState(questions[0].id);
        }

        switchToTab('quiz');
        startCifrasTimer();
        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (window.telemetry) {
            window.telemetry.logEvent('cifras_blitz_started', {
                filter: chosenFilter,
                total_questions: questions.length,
                timer_seconds: CIFRAS_BLITZ_SECONDS
            });
        }
    }
    window.switchToCifrasBlitz = switchToCifrasBlitz;

    function switchExamTicket(ticketId) {
        clearCifrasTimer();
        stopSimulacroTimer();
        state.quizMode = 'general';
        state.activeTopicQuizId = null;
        state.currentExamTicketId = ticketId;
        state.currentExamQuestions = generateExamTicket(ticketId);
        state.examViewSeq += 1;
        state.currentExamTicketTitle = ticketId === 'random' 
            ? `Billete Aleatorio #${Math.floor(Math.random() * 9000 + 1000)}` 
            : `Billete #${ticketId}`;
        state.userAnswers = {};
        state.currentExamQuestions.forEach(q => clearQuestionPeekState(q.id));
        state.simulacroDraftAnswers = {};
        state.simulacroSubmitted = false;
        state.currentQuizIndex = 0;
        state.hearts = 3;
        resetExamAttemptTracking();
        if (state.examVariant === 'simulacro_real') {
            startSimulacroTimer();
        }
        updateHeaderStats();
        renderQuiz();

        if (window.telemetry) {
            window.telemetry.logEvent('exam_ticket_generated', {
                ticket_id: ticketId,
                total_questions: state.currentExamQuestions.length
            });
        }
    }
    window.switchExamTicket = switchExamTicket;

    // Quick-Practice Strip on the Ruta de Temas (one tap to each bite-sized mode)
    const quickStreamBtn = document.getElementById('btn-quick-stream');
    if (quickStreamBtn) {
        quickStreamBtn.addEventListener('click', () => {
            switchToStreamMode();
        });
    }

    const quickMistakesBtn = document.getElementById('btn-quick-mistakes');
    if (quickMistakesBtn) {
        quickMistakesBtn.addEventListener('click', () => {
            switchToMistakesDrill();
        });
    }

    const quickCifrasBtn = document.getElementById('btn-quick-cifras');
    if (quickCifrasBtn) {
        quickCifrasBtn.addEventListener('click', () => {
            switchToCifrasBlitz(state.cifrasFilter || 'all');
        });
    }

    // Hero banner launch button
    const heroStreamBtn = document.getElementById('btn-launch-stream-hero');
    if (heroStreamBtn) {
        heroStreamBtn.addEventListener('click', () => {
            switchToStreamMode();
        });
    }

    // =========================================================
    // 1a. BROWSER HISTORY LAYERS (the system Back closes what the user opened)
    // =========================================================
    // A layer is anything opened over the page content: a mission run, the lesson reader, a modal.
    // Each one adds a same-URL history entry, so the system Back gesture closes that layer instead of
    // leaving the app. A layer closed from the UI closes at once; its entry is consumed right after.
    const navLayers = (() => {
        const stack = []; // [{ kind, close }], bottom first
        // The entry the document was loaded on keeps its state: it tells which layer was open before a reload
        const loadedEntry = (history.state && history.state.dgtNav) || null;
        let seq = loadedEntry ? loadedEntry.seq : 0;
        let pendingBacks = 0;
        let pendingScrollY = null;
        let supported = true;
        const entryState = () => (history.state && history.state.dgtNav) || null;
        const write = (method, kind) => {
            try {
                history[method]({ dgtNav: { seq: ++seq, depth: stack.length, kind } }, '');
            } catch (e) {
                supported = false;
            }
        };
        if (!loadedEntry) write('replaceState', 'root');

        return {
            loadedEntry() {
                return loadedEntry;
            },
            push(kind, close) {
                const layer = { kind, close };
                stack.push(layer);
                write('pushState', kind);
                return layer;
            },
            // Takes over the entry the browser already holds for this layer (reload while it was open)
            adopt(kind, close) {
                const layer = { kind, close };
                stack.push(layer);
                return layer;
            },
            dismiss(layer) {
                const i = stack.indexOf(layer);
                if (i === -1) return false;
                stack.splice(i, 1);
                if (supported && entryState() && entryState().depth > stack.length) {
                    pendingBacks += 1;
                    pendingScrollY = window.scrollY;
                    history.back();
                }
                return true;
            },
            dismissKind(kind) {
                for (let i = stack.length - 1; i >= 0; i--) {
                    if (stack[i].kind === kind) return this.dismiss(stack[i]);
                }
                return false;
            },
            has(kind) {
                return stack.some(layer => layer.kind === kind);
            },
            onPopState() {
                if (pendingBacks > 0) {
                    pendingBacks -= 1;
                    // Going back makes the browser restore the scroll saved when the layer opened. The page
                    // underneath keeps the place it was scrolled to meanwhile (e.g. to the answer's verdict).
                    if (pendingBacks === 0 && pendingScrollY !== null) {
                        const y = pendingScrollY;
                        pendingScrollY = null;
                        const hold = () => {
                            if (Math.abs(window.scrollY - y) > 1) window.scrollTo({ top: y, behavior: 'instant' });
                        };
                        hold();
                        requestAnimationFrame(() => {
                            hold();
                            requestAnimationFrame(hold);
                        });
                    }
                    return;
                }
                const entry = entryState();
                const depth = entry ? entry.depth : 0;
                if (depth < stack.length) {
                    while (stack.length > depth) {
                        const layer = stack.pop();
                        if (layer) layer.close();
                    }
                    return;
                }
                // Entries whose layer is already gone (Forward into a closed one, or layers that were
                // open before a reload): step back out of them; a mission entry reopens its mission.
                if (depth > stack.length) {
                    if (entry && entry.kind === 'mission' && restoreMissionLayer()) return;
                    if (depth > 0) history.back();
                }
            }
        };
    })();
    window.addEventListener('popstate', () => navLayers.onPopState());

    // Makes a modal a history layer: opening it adds an entry, closing it from the UI hides the modal at
    // once and consumes that entry, and the system Back hides it the same way.
    function createModalLayer(kind, modal, afterClose) {
        let layer = null;
        const hide = () => {
            layer = null;
            if (modal) modal.classList.remove('active');
            if (afterClose) afterClose();
        };
        return {
            open() {
                if (modal) modal.classList.add('active');
                if (!layer) layer = navLayers.push(kind, hide);
            },
            close() {
                if (layer) {
                    const opened = layer;
                    layer = null;
                    navLayers.dismiss(opened);
                }
                if (modal) modal.classList.remove('active');
                if (afterClose) afterClose();
            },
            isOpen() {
                return Boolean(modal && modal.classList.contains('active'));
            }
        };
    }
    const levelUpLayer = createModalLayer('level-up', document.getElementById('level-up-modal'), null);
    const streamStatsLayer = createModalLayer('stream-stats', document.getElementById('stream-stats-modal'), null);
    const flashcardLayer = createModalLayer('flashcards', document.getElementById('flashcard-drill-modal'), null);
    const telemetryLayer = createModalLayer('telemetry', document.getElementById('telemetry-modal'), null);
    const simulatorLayer = createModalLayer('simulator', document.getElementById('simulator-modal'), null);

    // =========================================================
    // 1b. DAILY MISSION (Misión de Hoy · 10 preguntas) & 3-AXIS READINESS
    // =========================================================
    const DAILY_MISSION_STORAGE_KEY = 'dgt_daily_mission_v1';
    // Schema 2 of the same key adds the in-progress mission to the day log kept by schema 1
    const DAILY_MISSION_SCHEMA_VERSION = 2;
    const DAILY_MISSION_SIZE = 10;
    const DAILY_MISSION_ERROR_SLOTS = 3;
    const DAILY_MISSION_LAGGING_SLOTS = 5;
    const DAILY_MISSION_CHALLENGE_SLOTS = 2;
    const DAILY_MISSION_BONUS_XP = 50;
    // An answer that still took this long while the tab was visible is a hesitant one for "Para repasar"
    const MISSION_SLOW_ANSWER_MS = 60000;
    const LAGGING_TOPIC_THRESHOLD = 0.25;
    const READINESS_MIN_COLD_ANSWERS = 30;

    const MISSION_SLOT_META = {
        error: '⚠️ Tu fallo',
        lagging: '🌱 Tema atrasado',
        fresh: '🆕 Pregunta nueva',
        challenge: '🇪🇸 Reto sin 🇷🇺'
    };

    // Why a norm lands in "Para repasar" after a mission. The list is built by the app from what the
    // learner did, so nobody has to save norms by hand.
    const MISSION_REVIEW_REASONS = {
        wrong: { label: 'Fallo', className: 'is-wrong' },
        peek: { label: 'Con traducción', className: 'is-peek' },
        vocab: { label: 'Vocabulario', className: 'is-vocab' },
        slow: { label: 'Más de 1 min', className: 'is-slow' }
    };

    function buildMissionReviewQueue(mission) {
        const queue = [];
        if (!mission || !Array.isArray(mission.slots)) return queue;
        mission.slots.forEach((slot, i) => {
            const answer = mission.answers[i];
            const q = answer && streamEngine ? streamEngine.questionMap.get(slot.questionId) : null;
            if (!answer || !q || !q.statement_id) return;
            const reasons = [];
            if (!answer.isCorrect) reasons.push('wrong');
            if (answer.usedPeek) reasons.push('peek');
            if (answer.usedVocab) reasons.push('vocab');
            if (answer.responseMs >= MISSION_SLOW_ANSWER_MS) reasons.push('slow');
            if (reasons.length > 0) queue.push({ statementId: q.statement_id, topicId: q.topic_id, reasons });
        });
        return queue;
    }

    function openMissionReview(index) {
        const queue = buildMissionReviewQueue(state.dailyMission);
        if (queue.length === 0) return;
        const i = Math.max(0, Math.min(index || 0, queue.length - 1));
        if (window.telemetry) {
            const reasonCounts = {};
            queue.forEach(item => item.reasons.forEach(reason => { reasonCounts[reason] = (reasonCounts[reason] || 0) + 1; }));
            window.telemetry.logEvent('mission_review_opened', { norms: queue.length, reason_counts: reasonCounts });
        }
        const item = queue[i];
        openTopicReader(item.topicId, { focusStatementId: item.statementId, reviewQueue: queue, reviewIndex: i });
    }

    // Clock of the current mission question. It runs only while the tab is visible; re-rendering the same
    // unanswered question (tab switch, translation peek) keeps it running instead of restarting it.
    const missionAnswerClock = {
        key: '',
        startedAt: 0,
        accumulated: 0,
        usedVocab: false,
        start(key) {
            if (this.key === key) {
                this.resume();
                return;
            }
            this.key = key;
            this.accumulated = 0;
            this.usedVocab = false;
            this.startedAt = document.hidden ? 0 : Date.now();
        },
        pause() {
            if (!this.startedAt) return;
            this.accumulated += Date.now() - this.startedAt;
            this.startedAt = 0;
        },
        resume() {
            if (!this.startedAt && this.key) this.startedAt = Date.now();
        },
        // Stops the clock and returns the active milliseconds spent on the question (0 when never started)
        finish() {
            this.pause();
            const elapsed = this.accumulated;
            this.key = '';
            this.accumulated = 0;
            return elapsed;
        }
    };
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) missionAnswerClock.pause();
        else missionAnswerClock.resume();
    });

    function getDayKey(ms = Date.now()) {
        return new Date(ms).toISOString().slice(0, 10);
    }

    function shuffleList(list) {
        const arr = list.slice();
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    let dailyMissionLogCache = null;

    function loadDailyMissionLog() {
        if (dailyMissionLogCache) return dailyMissionLogCache;
        let log = { version: DAILY_MISSION_SCHEMA_VERSION, days: {}, activeMission: null };
        let upgraded = false;
        try {
            const raw = localStorage.getItem(DAILY_MISSION_STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : null;
            if (parsed && typeof parsed === 'object' && parsed.days && typeof parsed.days === 'object') {
                log = {
                    version: DAILY_MISSION_SCHEMA_VERSION,
                    days: parsed.days,
                    activeMission: parsed.activeMission && typeof parsed.activeMission === 'object' ? parsed.activeMission : null
                };
                upgraded = parsed.version !== DAILY_MISSION_SCHEMA_VERSION;
            }
        } catch (e) {
            console.warn('Failed to load daily mission log', e);
        }
        dailyMissionLogCache = log;
        // A log saved by an earlier version is written back in the current shape at once
        if (upgraded) saveDailyMissionLog();
        return log;
    }

    function saveDailyMissionLog() {
        try {
            localStorage.setItem(DAILY_MISSION_STORAGE_KEY, JSON.stringify(dailyMissionLogCache));
        } catch (e) {
            console.warn('Failed to save daily mission log', e);
        }
    }

    function isValidActiveMission(mission) {
        if (!mission || mission.completed || !Array.isArray(mission.slots) || !Array.isArray(mission.answers)) return false;
        if (mission.slots.length === 0 || mission.slots.length > DAILY_MISSION_SIZE) return false;
        if (!(mission.index >= 0 && mission.index < mission.slots.length)) return false;
        return mission.slots.every(slot => slot && streamEngine && streamEngine.questionMap.has(slot.questionId));
    }

    // The in-progress mission is saved after every answer and every move, so a reload or a closed tab
    // brings the learner back to the same question instead of building a new mission.
    function saveActiveMission() {
        const log = loadDailyMissionLog();
        const mission = state.dailyMission;
        log.activeMission = isValidActiveMission(mission)
            ? { day: mission.day, slots: mission.slots, index: mission.index, answers: mission.answers, completed: false, bonusXp: mission.bonusXp }
            : null;
        saveDailyMissionLog();
    }

    function restoreActiveMission() {
        const active = loadDailyMissionLog().activeMission;
        if (!active) return;
        if (active.day !== getDayKey() || !isValidActiveMission(active)) {
            loadDailyMissionLog().activeMission = null;
            saveDailyMissionLog();
            return;
        }
        state.dailyMission = {
            day: active.day,
            slots: active.slots,
            index: active.index,
            answers: active.answers,
            completed: false,
            bonusXp: active.bonusXp || 0
        };
    }

    function getDailyMissionDayRecord(day) {
        const days = loadDailyMissionLog().days;
        return (day && days[day]) || null;
    }

    // Builds today's 10 slots from the Wave 1 engine queues: up to 3 pending errors,
    // up to 5 unseen questions from lagging topics, 2 no-translation challenges
    // (due clean reviews first, otherwise fresh unseen), then balanced unseen backfill.
    function buildDailyMissionComposition(now = Date.now()) {
        const usedIds = new Set();
        const groups = { error: [], lagging: [], fresh: [], challenge: [] };
        const coverageByTopic = new Map();
        for (let t = 0; t <= 13; t++) {
            coverageByTopic.set(t, streamEngine.getTopicCoverage(t));
        }

        const take = (question, slot, extra) => {
            if (!question || usedIds.has(question.id)) return false;
            usedIds.add(question.id);
            groups[slot].push(Object.assign({
                questionId: question.id,
                topicId: question.topic_id,
                slot
            }, extra || {}));
            return true;
        };

        // 1. Pending errors: due ones first, then the rest of the unresolved queue
        const recentIds = new Set((streamEngine.state.recentQuestionIds || []).slice(-streamEngine.ERROR_COOLDOWN_RECENT));
        const errorEntries = new Map();
        streamEngine.getDueErrors(now).forEach(entry => errorEntries.set(entry.questionId, entry));
        streamEngine.getPendingFailedQuestions({ now }).forEach(entry => {
            if (!errorEntries.has(entry.questionId)) errorEntries.set(entry.questionId, entry);
        });
        for (const entry of errorEntries.values()) {
            if (groups.error.length >= DAILY_MISSION_ERROR_SLOTS) break;
            if (recentIds.has(entry.questionId)) continue;
            take(entry.question, 'error', { reviewStep: entry.reviewStep });
        }

        // Balanced unseen picker: rounds over topics ordered by fewest picks in this
        // mission, then by lowest cold coverage, so no topic monopolises the mission.
        const picksByTopic = {};
        Object.keys(groups).forEach(slot => {
            groups[slot].forEach(s => {
                picksByTopic[s.topicId] = (picksByTopic[s.topicId] || 0) + 1;
            });
        });
        const pickBalancedUnseen = (count, slot, topicAllowed) => {
            const unseenByTopic = new Map();
            for (let t = 0; t <= 13; t++) {
                if (topicAllowed && !topicAllowed(t)) continue;
                const pool = streamEngine.allQuestions.filter(q => {
                    if (q.topic_id !== t || usedIds.has(q.id)) return false;
                    const s = streamEngine.state.questionStats[q.id];
                    return !s || (s.coldSeenCount || 0) === 0;
                });
                if (pool.length > 0) unseenByTopic.set(t, shuffleList(pool));
            }
            let picked = 0;
            while (picked < count && unseenByTopic.size > 0) {
                const order = Array.from(unseenByTopic.keys()).sort((a, b) => {
                    const byPicks = (picksByTopic[a] || 0) - (picksByTopic[b] || 0);
                    if (byPicks !== 0) return byPicks;
                    const byCoverage = coverageByTopic.get(a).coverageRatio - coverageByTopic.get(b).coverageRatio;
                    return byCoverage !== 0 ? byCoverage : a - b;
                });
                for (const t of order) {
                    const pool = unseenByTopic.get(t);
                    const q = pool.pop();
                    if (pool.length === 0) unseenByTopic.delete(t);
                    take(q, slot);
                    picksByTopic[t] = (picksByTopic[t] || 0) + 1;
                    picked++;
                    if (picked >= count) break;
                }
            }
            return picked;
        };

        // 2. Unseen questions from lagging topics
        pickBalancedUnseen(DAILY_MISSION_LAGGING_SLOTS, 'lagging', t => coverageByTopic.get(t).coverageRatio < LAGGING_TOPIC_THRESHOLD);

        // 3. No-translation challenges: at most DAILY_MISSION_CHALLENGE_SLOTS clean reviews (due ones first),
        // skipping questions answered moments ago like the error slots do, then fresh unseen questions
        const cleanReviews = streamEngine.getDueCleanReviews();
        const byDueOrder = (a, b) => (a.dueAfterAnswers || 0) - (b.dueAfterAnswers || 0);
        const cleanReviewOrder = cleanReviews.filter(r => r.isDue).sort(byDueOrder).concat(cleanReviews.filter(r => !r.isDue).sort(byDueOrder));
        for (const r of cleanReviewOrder) {
            if (groups.challenge.length >= DAILY_MISSION_CHALLENGE_SLOTS) break;
            if (recentIds.has(r.questionId)) continue;
            take(r.question, 'challenge', { origin: 'clean_review' });
        }
        pickBalancedUnseen(DAILY_MISSION_CHALLENGE_SLOTS - groups.challenge.length, 'challenge');

        // 4. Backfill with balanced unseen questions from any topic
        const filled = () => groups.error.length + groups.lagging.length + groups.fresh.length + groups.challenge.length;
        pickBalancedUnseen(DAILY_MISSION_SIZE - filled(), 'fresh');

        // 5. Last resort (whole bank already seen): oldest seen question that is not a pending error
        if (filled() < DAILY_MISSION_SIZE) {
            const seenPool = streamEngine.allQuestions.filter(q => {
                if (usedIds.has(q.id)) return false;
                const s = streamEngine.state.questionStats[q.id];
                return s && s.coldLastOutcome !== 'wrong' && s.reviewStep !== 0;
            }).sort((a, b) => {
                const ta = (streamEngine.state.questionStats[a.id].coldLastSeenTime || 0);
                const tb = (streamEngine.state.questionStats[b.id].coldLastSeenTime || 0);
                return ta - tb;
            });
            for (const q of seenPool) {
                if (filled() >= DAILY_MISSION_SIZE) break;
                take(q, 'fresh');
            }
        }

        // Presentation order: core slots in priority order with the challenges spread through them
        const core = groups.error.concat(groups.lagging, groups.fresh);
        const challenges = groups.challenge;
        const slots = new Array(filled()).fill(null);
        challenges.forEach((slot, i) => {
            const pos = Math.min(slots.length - 1, Math.round((slots.length * (i + 1)) / (challenges.length + 1)) - 1);
            let insertAt = Math.max(0, pos);
            while (insertAt < slots.length && slots[insertAt] !== null) insertAt++;
            if (insertAt < slots.length) slots[insertAt] = slot;
        });
        let coreIdx = 0;
        for (let i = 0; i < slots.length; i++) {
            if (slots[i] === null && coreIdx < core.length) slots[i] = core[coreIdx++];
        }

        return {
            day: getDayKey(now),
            size: slots.length,
            slots,
            counts: {
                error: groups.error.length,
                lagging: groups.lagging.length,
                fresh: groups.fresh.length,
                challenge: groups.challenge.length
            }
        };
    }

    function renderMissionHero() {
        const badgeEl = document.getElementById('hero-mission-badge');
        if (!badgeEl || !streamEngine) return;
        const iconEl = document.getElementById('hero-mission-icon');
        const titleEl = document.getElementById('hero-mission-title');
        const descEl = document.getElementById('hero-mission-desc');
        const breakdownEl = document.getElementById('mission-breakdown');
        const ctaBtn = document.getElementById('btn-launch-daily-mission');
        const heroCard = document.getElementById('hero-stream-card');

        const today = getDayKey();
        const dayRecord = getDailyMissionDayRecord(today);
        const inProgress = state.dailyMission && state.dailyMission.day === today && !state.dailyMission.completed;
        const doneToday = Boolean(dayRecord && dayRecord.missionsCompleted > 0);
        const composition = inProgress ? { slots: state.dailyMission.slots } : buildDailyMissionComposition();

        heroCard.classList.toggle('is-completed', doneToday);
        heroCard.classList.toggle('is-in-progress', Boolean(inProgress));

        if (inProgress) {
            const position = Math.min(state.dailyMission.index + 1, state.dailyMission.slots.length);
            iconEl.textContent = doneToday ? '🔁' : '🎯';
            badgeEl.textContent = doneToday ? 'MISIÓN EXTRA EN CURSO' : 'MISIÓN DE HOY EN CURSO';
            titleEl.textContent = `Misión de Hoy · Pregunta ${position} / ${state.dailyMission.slots.length}`;
            descEl.textContent = 'Tu misión de hoy te espera. Terminas las 10 preguntas y recibes el resumen.';
        } else if (doneToday) {
            const last = dayRecord.lastScore || {};
            iconEl.textContent = '✅';
            badgeEl.textContent = 'MISIÓN DE HOY';
            titleEl.textContent = '✅ Misión de hoy completada';
            descEl.textContent = `Hoy ya has completado ${dayRecord.missionsCompleted} ${dayRecord.missionsCompleted === 1 ? 'misión' : 'misiones'}`
                + (typeof last.correct === 'number' ? ` (${last.correct}/${last.total} aciertos)` : '')
                + '. Si quieres seguir, haz una misión extra: tus respuestas también cuentan para el repaso.';
        } else {
            iconEl.textContent = '🎯';
            badgeEl.textContent = 'MISIÓN DE HOY';
            titleEl.textContent = 'Misión de Hoy · 10 preguntas (~6 min)';
            descEl.textContent = '10 preguntas elegidas para ti: tus fallos pendientes, los temas que van atrasados y 2 retos sin traducción.';
        }

        ctaBtn.textContent = inProgress
            ? 'Continuar misión ➔'
            : (doneToday ? 'Misión extra · 10 preguntas ➔' : 'Empezar misión ➔');

        breakdownEl.innerHTML = ['error', 'lagging', 'fresh', 'challenge']
            .map(slot => ({ slot, count: composition.slots.filter(s => s.slot === slot).length }))
            .filter(entry => entry.count > 0)
            .map(entry => `<span class="mb-chip mb-${entry.slot}" data-mission-slot="${entry.slot}">${MISSION_SLOT_META[entry.slot]} <strong>${entry.count}</strong></span>`)
            .join('');
    }

    function renderReadinessWidget() {
        const widget = document.getElementById('readiness-widget');
        if (!widget || !streamEngine) return;
        const stats = streamEngine.getCleanReadinessStats(Date.now());
        const hasColdAnswers = stats.coldTotalAnswers > 0;
        const hasIndependenceData = stats.coldPeekTrackedAnswers > 0;
        // Answer-based axes need at least one official exam's worth of cold answers
        // before they may be reported as "on target" (the raw value is always shown).
        const answerSampleReady = stats.coldTotalAnswers >= READINESS_MIN_COLD_ANSWERS;
        const independenceSampleReady = stats.coldPeekTrackedAnswers >= READINESS_MIN_COLD_ANSWERS;
        const accuracySmallSampleNote = `muestra inicial: ${stats.coldTotalAnswers}/${READINESS_MIN_COLD_ANSWERS} respuestas`;
        const independenceSmallSampleNote = `muestra inicial: ${stats.coldPeekTrackedAnswers}/${READINESS_MIN_COLD_ANSWERS} respuestas`;
        const untrackedSuffix = stats.legacyUntrackedPeekAnswers > 0
            ? ` · ${stats.legacyUntrackedPeekAnswers} previas sin registro 🇷🇺`
            : '';
        const axes = {
            coverage: {
                value: stats.coldCoveragePercent,
                eligible: true,
                smallSampleNote: accuracySmallSampleNote,
                detail: `${stats.coldSeenCount} / ${stats.totalBank} preguntas vistas`
            },
            accuracy: {
                value: hasColdAnswers ? stats.coldAccuracyPercent : null,
                eligible: answerSampleReady,
                smallSampleNote: accuracySmallSampleNote,
                detail: hasColdAnswers
                    ? `${stats.coldTotalCorrect} / ${stats.coldTotalAnswers} respuestas correctas`
                    : 'Sin respuestas en frío todavía'
            },
            independence: {
                value: hasIndependenceData ? stats.spanishIndependencePercent : null,
                eligible: independenceSampleReady,
                smallSampleNote: independenceSmallSampleNote,
                detail: hasIndependenceData
                    ? `${stats.coldCleanAnswers} / ${stats.coldPeekTrackedAnswers} respuestas sin traducción${untrackedSuffix}`
                    : (hasColdAnswers
                        ? 'Sin registro de 🇷🇺 en respuestas previas (empieza al responder)'
                        : 'Sin respuestas en frío todavía')
            }
        };

        let axesAtTarget = 0;
        Object.keys(axes).forEach(key => {
            const axisEl = widget.querySelector(`.rw-axis[data-axis="${key}"]`);
            if (!axisEl) return;
            const target = parseInt(axisEl.dataset.target, 10);
            const axis = axes[key];
            const valueEl = axisEl.querySelector('.rw-axis-value');
            const fillEl = axisEl.querySelector('.rw-bar-fill');
            const detailEl = axisEl.querySelector('.rw-axis-foot span:first-child');
            const hasValue = typeof axis.value === 'number';
            const lowSample = hasValue && !axis.eligible;
            const reached = hasValue && axis.eligible && axis.value >= target;
            if (reached) axesAtTarget++;

            valueEl.textContent = hasValue ? `${axis.value}%` : '—';
            axisEl.dataset.value = hasValue ? String(axis.value) : '';
            axisEl.classList.toggle('at-target', reached);
            axisEl.classList.toggle('no-data', !hasValue);
            axisEl.classList.toggle('low-sample', lowSample);
            fillEl.style.width = hasValue ? `${Math.min(100, axis.value)}%` : '0%';
            if (detailEl) detailEl.textContent = lowSample ? `${axis.detail} · ${axis.smallSampleNote}` : axis.detail;
        });

        const summaryEl = document.getElementById('readiness-axes-summary');
        if (summaryEl) summaryEl.textContent = `${axesAtTarget} / 3 ejes en objetivo`;
    }

    function renderHomeDashboard() {
        renderMissionHero();
        renderReadinessWidget();
    }

    // System Back on a mission question pauses the run and returns to the home tab
    function closeMissionLayer() {
        if (state.currentTab === 'quiz' && state.quizMode === 'mission') switchToTab('topics');
    }

    // A mission in progress opened again: from the home button or by the browser (reload, Forward)
    function logMissionResumed(source) {
        if (!window.telemetry) return;
        const mission = state.dailyMission;
        window.telemetry.logEvent('daily_mission_resumed', {
            mission_day: mission.day,
            question_index: mission.index,
            total_questions: mission.slots.length,
            source
        });
    }

    // Reload or Forward onto the history entry of a mission run: reopen that run on its current question
    function restoreMissionLayer() {
        const mission = state.dailyMission;
        if (!mission || mission.completed || mission.day !== getDayKey()) return false;
        navLayers.adopt('mission', closeMissionLayer);
        showMissionRunner();
        logMissionResumed('history');
        return true;
    }

    // Leaving the mission by any other way than Back drops its entry, so one Back still leaves the app
    function reconcileMissionLayer() {
        const missionOnScreen = state.currentTab === 'quiz' && state.quizMode === 'mission' && Boolean(state.dailyMission);
        if (!missionOnScreen) navLayers.dismissKind('mission');
    }

    function showMissionRunner() {
        state.quizMode = 'mission';
        state.activeTopicQuizId = null;
        if (readerLayer.isOpen()) closeTopicReader();
        switchToTab('quiz');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (!navLayers.has('mission')) navLayers.push('mission', closeMissionLayer);
    }

    function startDailyMission() {
        clearCifrasTimer();
        stopSimulacroTimer();
        const today = getDayKey();
        const current = state.dailyMission;
        let isNewMission = false;
        if (!current || current.day !== today || current.completed) {
            const composition = buildDailyMissionComposition();
            composition.slots.forEach(s => clearQuestionPeekState(s.questionId));
            state.dailyMission = {
                day: today,
                slots: composition.slots,
                index: 0,
                answers: [],
                completed: false,
                bonusXp: 0
            };
            saveActiveMission();
            isNewMission = true;
        }

        showMissionRunner();

        if (window.telemetry) {
            if (isNewMission) {
                window.telemetry.logEvent('daily_mission_started', {
                    mission_day: today,
                    total_questions: state.dailyMission.slots.length,
                    slot_counts: state.dailyMission.slots.reduce((acc, s) => {
                        acc[s.slot] = (acc[s.slot] || 0) + 1;
                        return acc;
                    }, {})
                });
            } else {
                logMissionResumed('button');
            }
        }
    }

    function completeDailyMission() {
        const mission = state.dailyMission;
        if (!mission || mission.completed) return;
        mission.completed = true;
        mission.completedAt = Date.now();
        saveActiveMission();

        const answers = mission.answers.filter(Boolean);
        const correct = answers.filter(a => a.isCorrect).length;
        const clean = answers.filter(a => !a.usedPeek).length;
        const cleanChallenges = answers.filter((a, i) => mission.slots[i] && mission.slots[i].slot === 'challenge' && a.isCorrect && !a.usedPeek).length;

        const day = getDayKey(mission.completedAt);
        const log = loadDailyMissionLog();
        const record = log.days[day] || { day, missionsCompleted: 0, bonusXp: 0, bonusAwardedAt: null, firstCompletedAt: null };
        record.missionsCompleted += 1;
        record.firstCompletedAt = record.firstCompletedAt || mission.completedAt;
        record.lastCompletedAt = mission.completedAt;
        record.lastScore = { correct, total: mission.slots.length, clean, cleanChallenges };
        if (record.bonusXp > 0) {
            mission.bonusXp = 0;
        } else {
            mission.bonusXp = DAILY_MISSION_BONUS_XP;
            record.bonusXp = DAILY_MISSION_BONUS_XP;
            record.bonusAwardedAt = mission.completedAt;
        }
        log.days[day] = record;
        saveDailyMissionLog();

        if (window.telemetry) {
            window.telemetry.logEvent('daily_mission_completed', {
                mission_day: day,
                correct,
                total: mission.slots.length,
                clean,
                clean_challenges: cleanChallenges,
                bonus_xp: mission.bonusXp,
                missions_completed_today: record.missionsCompleted
            });
        }
        if (mission.bonusXp > 0) {
            addXp(mission.bonusXp, 'Misión de Hoy completada');
        }
    }

    function advanceDailyMission() {
        const mission = state.dailyMission;
        if (!mission || mission.completed) return;
        const currentSlot = mission.slots[mission.index];
        if (currentSlot) clearQuestionPeekState(currentSlot.questionId);
        mission.index += 1;
        if (mission.index >= mission.slots.length) {
            completeDailyMission();
        } else {
            saveActiveMission();
        }
        renderQuiz();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderMissionRecap(mission) {
        return mission.slots.map((slot, i) => {
            const answer = mission.answers[i] || {};
            const q = streamEngine.questionMap.get(slot.questionId);
            const topic = data.topics && data.topics.find(t => t.id === slot.topicId);
            return `
                <li class="mr-row ${answer.isCorrect ? 'is-correct' : 'is-wrong'}">
                    <span class="mr-result">${answer.isCorrect ? '✓' : '✗'}</span>
                    <span class="mr-tag mr-${slot.slot}">${MISSION_SLOT_META[slot.slot]}</span>
                    <span class="mr-ref">${q && q.statement_id ? q.statement_id : slot.questionId}${topic ? ` · Tema ${topic.id}` : ''}</span>
                    <span class="mr-peek">${answer.usedPeek ? 'Con 🇷🇺' : 'Sin 🇷🇺'}</span>
                </li>
            `;
        }).join('');
    }

    // =========================================================
    // 1c. PRACTICE RUNNER BAR (shared top bar of every practice mode)
    // =========================================================
    const PRACTICE_RUNNER_TITLES = {
        mission: '🎯 Misión de Hoy',
        stream: '⚡ Stream Infinito',
        mistakes: '⚠️ Mis Fallos',
        cifras: '🔢 Cifras y Plazos (3 min)'
    };

    function practiceRunnerBarHtml(mode, title = '', extraHtml = '') {
        return `
            <div class="practice-runner-bar" data-runner-mode="${mode}">
                <button class="practice-runner-back-btn" id="btn-runner-back-topics" title="Volver a la Ruta de Temas">← Volver a Ruta</button>
                ${extraHtml}
                <span class="practice-runner-title">${title || PRACTICE_RUNNER_TITLES[mode] || ''}</span>
            </div>
        `;
    }

    // Mobile mission bar: one segment per question, coloured by the recorded answer
    function missionBarExtraHtml(mission) {
        const total = mission.slots.length;
        const position = Math.min(mission.index + 1, total);
        const segments = mission.slots.map((slotItem, i) => {
            const recorded = mission.answers[i];
            let stateClass = '';
            if (recorded) stateClass = recorded.isCorrect ? ' is-correct' : ' is-wrong';
            else if (i === mission.index) stateClass = ' is-current';
            return `<i class="mission-seg${stateClass}"></i>`;
        }).join('');
        const slot = mission.slots[mission.index];
        return `
            <span class="mission-bar-progress" role="progressbar" aria-label="Progreso de la Misión de Hoy" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${Math.min(mission.index, total)}">${segments}</span>
            <span class="mission-bar-count" aria-label="Pregunta ${position} de ${total}">${position}/${total}</span>
            ${slot ? `<span class="mission-slot-tag slot-${slot.slot} mission-bar-tag">${MISSION_SLOT_META[slot.slot]}</span>` : ''}
        `;
    }

    // After an answer the explanation opens below the chosen option; on small screens
    // shift the page just enough to bring the verdict line into view.
    function revealMissionVerdict() {
        const feedbackBox = document.getElementById('quiz-feedback-box');
        const nextBar = document.querySelector('#mission-question-card .stream-next-bar');
        if (!feedbackBox || feedbackBox.style.display === 'none' || !nextBar) return;
        if (!window.matchMedia('(max-width: 768px)').matches) return;
        const visibleBottom = nextBar.getBoundingClientRect().top - 96;
        const feedbackTop = feedbackBox.getBoundingClientRect().top;
        if (feedbackTop > visibleBottom) {
            window.scrollBy({ top: Math.round(feedbackTop - visibleBottom), behavior: 'smooth' });
        }
    }

    function wirePracticeRunnerBar(container) {
        if (!container) return;
        const backBtn = container.querySelector('#btn-runner-back-topics');
        if (backBtn) {
            backBtn.onclick = () => switchToTab('topics');
        }
    }

    function renderMissionCompleteCard(container) {
        const mission = state.dailyMission;
        const answers = mission.answers.filter(Boolean);
        const correct = answers.filter(a => a.isCorrect).length;
        const clean = answers.filter(a => !a.usedPeek).length;
        const total = mission.slots.length;
        const dayRecord = getDailyMissionDayRecord(mission.day) || getDailyMissionDayRecord(getDayKey(mission.completedAt));
        const extraToday = dayRecord && dayRecord.missionsCompleted > 1;

        container.innerHTML = `
            ${practiceRunnerBarHtml('mission')}
            <div class="quiz-card mission-complete-card" id="mission-complete-card" data-score="${correct}" data-total="${total}" data-clean="${clean}" data-bonus-xp="${mission.bonusXp}">
                <div class="mc-icon">🏁</div>
                <h3 class="mc-title">Misión completada</h3>
                <p class="mc-sub">Misión de Hoy · ${total} preguntas${extraToday ? ' · misión extra' : ''}</p>
                <div class="mc-stats">
                    <div class="mc-stat">
                        <strong id="mission-score">${correct}/${total}</strong>
                        <span>Aciertos</span>
                    </div>
                    <div class="mc-stat">
                        <strong id="mission-clean">${clean}/${total}</strong>
                        <span>Sin 🇷🇺</span>
                    </div>
                    <div class="mc-stat">
                        <strong id="mission-bonus">${mission.bonusXp > 0 ? `+${mission.bonusXp} XP` : 'Ya conseguido'}</strong>
                        <span>Bonus diario</span>
                    </div>
                </div>
                ${renderMissionReview(mission)}
                <ul class="mission-recap">${renderMissionRecap(mission)}</ul>
                <div class="mc-actions">
                    <button class="stream-next-btn" id="btn-mission-continue-stream">Seguir en Stream Infinito ➔</button>
                    <button class="btn-secondary" id="btn-mission-back-topics">Volver a Temas</button>
                </div>
            </div>
        `;

        document.getElementById('btn-mission-continue-stream').onclick = () => switchToStreamMode();
        document.getElementById('btn-mission-back-topics').onclick = () => switchToTab('topics');
        const reviewBtn = document.getElementById('btn-mission-review');
        if (reviewBtn) reviewBtn.onclick = () => openMissionReview(0);
        container.querySelectorAll('.mrv-item').forEach(btn => {
            btn.onclick = () => openMissionReview(parseInt(btn.dataset.reviewIndex, 10));
        });
        wirePracticeRunnerBar(container);
    }

    // "Para repasar" on the results card: the norms of this mission that were missed, answered with the
    // translation or with a vocabulary lookup, or thought over for a long time
    function renderMissionReview(mission) {
        const queue = buildMissionReviewQueue(mission);
        if (queue.length === 0) {
            return `
                <div class="mission-review is-empty" id="mission-review">
                    <span class="mrv-head-title">Para repasar</span>
                    <span class="mrv-empty">Sin normas pendientes de repasar</span>
                </div>`;
        }
        const rows = queue.map((item, i) => {
            const topic = data.topics && data.topics.find(t => t.id === item.topicId);
            const reasons = item.reasons.map(reason => {
                const meta = MISSION_REVIEW_REASONS[reason];
                return meta ? `<span class="mrv-reason ${meta.className}">${meta.label}</span>` : '';
            }).join('');
            return `
                <li>
                    <button type="button" class="mrv-item" data-review-index="${i}">
                        <span class="mrv-code">${item.statementId}</span>
                        <span class="mrv-topic">Tema ${item.topicId}${topic ? ` · ${topic.title_es}` : ''}</span>
                        <span class="mrv-reasons">${reasons}</span>
                    </button>
                </li>`;
        }).join('');
        return `
            <div class="mission-review" id="mission-review">
                <div class="mrv-head">
                    <span class="mrv-head-title">Para repasar</span>
                    <span class="mrv-count">${queue.length} ${queue.length === 1 ? 'norma' : 'normas'}</span>
                </div>
                <ul class="mrv-list">${rows}</ul>
                <button type="button" class="stream-next-btn mrv-start" id="btn-mission-review">Repasar ahora ➔</button>
            </div>`;
    }

    function renderDailyMissionQuiz(container) {
        const mission = state.dailyMission;
        if (!mission || mission.completed) {
            if (mission && mission.completed) {
                renderMissionCompleteCard(container);
            } else {
                container.innerHTML = `
                    ${practiceRunnerBarHtml('mission')}
                    <div class="quiz-card mission-complete-card" id="mission-intro-card">
                        <h3 class="mc-title">Misión de Hoy · 10 preguntas (~6 min)</h3>
                        <p class="mc-sub">Tus fallos pendientes, los temas atrasados y 2 retos sin traducción.</p>
                        <div class="mc-actions">
                            <button class="stream-next-btn" id="btn-mission-start">Empezar misión ➔</button>
                        </div>
                    </div>
                `;
                const startBtn = document.getElementById('btn-mission-start');
                if (startBtn) startBtn.onclick = () => startDailyMission();
                wirePracticeRunnerBar(container);
            }
            return;
        }

        const total = mission.slots.length;
        const slot = mission.slots[mission.index];
        const q = slot ? streamEngine.questionMap.get(slot.questionId) : null;
        if (!q) {
            mission.index += 1;
            if (mission.index >= total) completeDailyMission();
            renderDailyMissionQuiz(container);
            return;
        }

        const answer = mission.answers[mission.index] || null;
        const isAnswered = Boolean(answer);
        const isChallenge = slot.slot === 'challenge';
        // Challenge cards lock the [ 🇷🇺 ] peeks until the answer is submitted
        const allowPeek = !isChallenge || isAnswered;
        const position = mission.index + 1;
        const correctSoFar = mission.answers.filter(a => a && a.isCorrect).length;
        const activeTopic = data.topics && data.topics.find(t => t.id === q.topic_id);
        const optionOrder = getShuffledOptionOrder(`mission:${mission.day}:${mission.index}:${q.id}`, (q.options_es || []).length);
        const progressPercent = Math.round(((isAnswered ? position : mission.index) / total) * 100);
        // On a phone the action bar also holds the norm button, so Next keeps to a short label
        const shortNextLabel = window.matchMedia('(max-width: 768px)').matches && Boolean(q.statement_id);
        const nextLabel = position >= total
            ? (shortNextLabel ? 'Resultado' : 'Ver resultado')
            : (shortNextLabel ? 'Siguiente' : 'Siguiente Pregunta');

        container.innerHTML = `
            ${practiceRunnerBarHtml('mission', '', missionBarExtraHtml(mission))}
            <div class="mission-hud">
                <div class="mission-hud-top">
                    <span class="mission-title" id="mission-title">Misión de Hoy · Pregunta ${position} / ${total}</span>
                    <span class="mission-slot-tag slot-${slot.slot}" id="mission-slot-tag" data-slot="${slot.slot}">${MISSION_SLOT_META[slot.slot]}</span>
                </div>
                <div class="mission-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${isAnswered ? position : mission.index}">
                    <div class="mission-progress-fill" id="mission-progress-fill" style="width:${progressPercent}%;"></div>
                </div>
                <div class="mission-hud-meta">
                    <span>✅ Aciertos: <strong id="mission-correct-count">${correctSoFar}</strong> / ${isAnswered ? position : mission.index}</span>
                    <span>${slot.slot === 'challenge' && !isAnswered ? '🔒 Traducción 🇷🇺 bloqueada hasta responder' : ''}</span>
                </div>
            </div>

            <div class="quiz-card mission-card" id="mission-question-card" data-question-id="${q.id}" data-slot="${slot.slot}" data-peek-locked="${allowPeek ? 'false' : 'true'}">
                <span class="mission-topic-legend">${activeTopic ? `Tema ${activeTopic.id} · ${escapeHtml(activeTopic.title_es)}` : 'Examen tipo DGT'}${q.is_trap ? '<i class="mission-trap-mark" title="Trampa DGT">⚠️</i>' : ''}</span>
                <div class="quiz-header">
                    <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
                        <span class="qmh-badge" style="background:rgba(56,189,248,0.2); color:var(--primary); font-size:12px;">🎯 MISIÓN DE HOY</span>
                        ${q.statement_id ? `<span class="statement-badge" title="Стейтмент RGC: ${q.statement_id}">📜 ${q.statement_id}</span>` : ''}
                        <span style="font-size:11px; background:#0284c7; color:#fff; padding:2px 8px; border-radius:10px;">
                            ${activeTopic ? `Tema ${activeTopic.id}: ${activeTopic.title_es}` : 'Examen tipo DGT'}
                        </span>
                        ${q.is_trap ? '<span style="font-size:11px; background:#e11d48; color:#fff; padding:2px 8px; border-radius:10px;">⚠️ Trampa DGT</span>' : ''}
                        ${isChallenge && !isAnswered ? '<span class="stream-clean-review-badge">🇪🇸 Responde sin mirar la traducción</span>' : ''}
                    </div>
                    <div style="font-size:12px; color:var(--text-muted); font-weight:600;">
                        Pregunta <strong>${position}</strong> de <strong>${total}</strong>
                    </div>
                </div>

                <div class="quiz-body-layout">
                    ${q.img ? `<div class="quiz-img-container"><img src="${q.img}" alt="Pregunta DGT" onerror="this.parentElement.style.display='none';"></div>` : ''}
                    <div class="quiz-text-container">
                        <div class="quiz-question-es">
                            ${allowPeek ? tokenizeText(q.question_es) : escapeHtml(q.question_es)}
                            ${allowPeek ? `
                                <button class="translation-peek-badge" data-question-id="${q.id}" data-target-type="question" data-target-id="mission-q-trans" data-peek-text="${escapeHtml(q.question_ru)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                    <span class="flag-icon">🇷🇺</span> Удерживайте перевод
                                </button>
                            ` : '<span class="mission-peek-lock" title="La traducción se abre al responder">🔒 Sin traducción</span>'}
                        </div>
                        <div class="translation-peek-box" id="mission-q-trans"></div>
                    </div>
                </div>

                <div class="quiz-options">
                    ${optionOrder.map((canonicalIdx, displayIdx) => {
                        const opt = q.options_es[canonicalIdx];
                        let btnClass = 'option-btn';
                        if (isAnswered) {
                            if (canonicalIdx === q.correct_index) btnClass += ' correct';
                            else if (canonicalIdx === answer.pickedIndex) btnClass += ' wrong';
                        }
                        const optRu = q.options_ru && q.options_ru[canonicalIdx] ? q.options_ru[canonicalIdx] : '';
                        const optTransId = `mission-opt-trans-${q.id}-${displayIdx}`;
                        return `
                            <button class="${btnClass}" data-mission-idx="${canonicalIdx}" data-display-idx="${displayIdx}" ${isAnswered ? 'aria-disabled="true"' : ''}>
                                <div class="opt-row">
                                    <div class="opt-es">${String.fromCharCode(65 + displayIdx)}) ${opt}</div>
                                    ${allowPeek ? `
                                        <span class="translation-peek-badge" data-question-id="${q.id}" data-target-type="option_${canonicalIdx}" data-target-id="${optTransId}" data-peek-text="${escapeHtml(optRu)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                            <span class="flag-icon">🇷🇺</span>
                                        </span>
                                    ` : ''}
                                </div>
                                <div class="translation-peek-box" id="${optTransId}"></div>
                            </button>
                        `;
                    }).join('')}
                </div>

                <div id="quiz-feedback-box" class="quiz-explanation" style="display:${isAnswered ? 'block' : 'none'}; border-left-color:${isAnswered ? (answer.isCorrect ? 'var(--success)' : 'var(--danger)') : 'var(--accent)'};">
                    ${isAnswered ? `
                        <strong style="color:${answer.isCorrect ? 'var(--success)' : 'var(--danger)'}; font-size:14px;">
                            ${answer.isCorrect
                                ? (answer.usedPeek ? '¡Correcto! (+20 XP)' : '¡Correcto! (+30 XP · Sin traducción 🇪🇸)')
                                : '¡Error en la respuesta!'}
                        </strong>
                        ${isChallenge && answer.isCorrect && !answer.usedPeek ? `
                            <div><span class="stream-recovery-badge">🇪🇸 Reto superado sin traducción</span></div>
                        ` : ''}
                        <p style="margin-top:6px; color:#e2e8f0; font-size:13px;">${q.explanation_es || ''}</p>
                        ${q.explanation_ru ? `
                            <div style="margin-top:8px;">
                                <span class="translation-peek-badge" data-question-id="${q.id}" data-target-type="explanation" data-target-id="mission-expl-trans" data-peek-text="${escapeHtml(q.explanation_ru)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                    <span class="flag-icon">🇷🇺</span> Удерживайте перевод пояснения
                                </span>
                                <div class="translation-peek-box" id="mission-expl-trans"></div>
                            </div>
                        ` : ''}
                        ${q.trap_warning ? `<p style="font-size:12px; color:#fde047; margin-top:8px;"><strong>⚠️ Pauta DGT:</strong> ${q.trap_warning}</p>` : ''}
                        ${q.linguistic_focus ? `
                            <div class="linguistic-focus-box">
                                <div class="lfb-header">🔬 Análisis Lingüístico y Deóntico (Norma ${q.statement_id || ''})</div>
                                <div class="lfb-text">${q.linguistic_focus}</div>
                                ${q.vocabulary_hints && q.vocabulary_hints.length > 0 ? `
                                    <div class="lfb-vocab-list">
                                        ${q.vocabulary_hints.map(v => `<span class="vocab-hint-chip"><strong>${v.word}:</strong> ${v.ru}</span>`).join('')}
                                    </div>
                                ` : ''}
                            </div>
                        ` : ''}
                    ` : ''}
                </div>

                ${isAnswered ? `
                    <div class="stream-next-bar">
                        ${q.statement_id ? `
                            <button type="button" class="btn-mission-norm" id="btn-mission-ver-norma" data-statement-id="${q.statement_id}" title="Abrir la norma ${q.statement_id} en la lección">
                                Ver norma ${q.statement_id}
                            </button>
                        ` : ''}
                        <button class="stream-next-btn" id="btn-mission-next">
                            ${nextLabel} ➔
                            <span class="stream-key-hint">Enter ↵</span>
                        </button>
                    </div>
                ` : ''}
            </div>
        `;

        attachVocabListeners();
        attachPeekTranslationListeners();
        wirePracticeRunnerBar(container);

        const card = document.getElementById('mission-question-card');
        if (!isAnswered) missionAnswerClock.start(`${mission.day}:${mission.index}:${q.id}`);
        // Capture phase: the word's own handler stops the click before it bubbles up to the card
        card.addEventListener('click', (e) => {
            if (e.target.closest('.vocab-token')) missionAnswerClock.usedVocab = true;
        }, true);

        container.querySelectorAll('.option-btn').forEach(btn => {
            btn.onclick = (e) => {
                if (e.target.closest('.translation-peek-badge') || e.target.closest('.translation-peek-box')) return;
                if (mission.answers[mission.index]) return;

                const pickedIndex = parseInt(btn.dataset.missionIdx, 10);
                const displayPick = parseInt(btn.dataset.displayIdx, 10);
                const usedPeek = consumeQuestionPeekState(q.id);
                const isCorrect = pickedIndex === q.correct_index;
                const recordRes = streamEngine.recordAnswer(q.id, isCorrect, {
                    source: 'stream',
                    usedPeek
                });
                const xpAwarded = isCorrect ? (usedPeek ? 20 : 30) : 0;
                const responseMs = missionAnswerClock.finish();

                mission.answers[mission.index] = {
                    questionId: q.id,
                    pickedIndex,
                    isCorrect,
                    usedPeek,
                    usedVocab: missionAnswerClock.usedVocab,
                    responseMs,
                    xpAwarded
                };
                saveActiveMission();

                if (isCorrect) {
                    addXp(xpAwarded, usedPeek ? `Misión de Hoy: ${q.id}` : `Misión de Hoy sin traducción: ${q.id}`);
                } else {
                    updateHeaderStats();
                }

                if (window.telemetry) {
                    window.telemetry.logEvent('stream_answer', {
                        question_id: q.id,
                        statement_id: q.statement_id || null,
                        topic_id: q.topic_id,
                        user_pick: pickedIndex,
                        correct_index: q.correct_index,
                        display_pick: displayPick,
                        option_order: optionOrder,
                        used_peek: usedPeek,
                        used_vocab: mission.answers[mission.index].usedVocab,
                        response_ms: responseMs,
                        xp_awarded: xpAwarded,
                        is_correct: isCorrect,
                        is_error_conquered: recordRes.isErrorConquered,
                        current_streak: recordRes.streak,
                        context: 'daily_mission',
                        mission_day: mission.day,
                        mission_index: mission.index,
                        mission_slot: slot.slot
                    });
                }

                renderHomeDashboard();
                renderQuiz();
                revealMissionVerdict();
            };
        });

        const nextBtn = document.getElementById('btn-mission-next');
        if (nextBtn) {
            nextBtn.onclick = () => advanceDailyMission();
        }
        const verNormaBtn = document.getElementById('btn-mission-ver-norma');
        if (verNormaBtn) {
            verNormaBtn.onclick = () => openTopicReader(q.topic_id, {
                focusStatementId: q.statement_id,
                returnLabel: '← Volver a la misión'
            });
        }
    }

    const missionHeroBtn = document.getElementById('btn-launch-daily-mission');
    if (missionHeroBtn) {
        missionHeroBtn.addEventListener('click', () => {
            startDailyMission();
        });
    }

    window.dailyMission = {
        buildComposition: buildDailyMissionComposition,
        start: startDailyMission,
        getState: () => state.dailyMission
    };

    // Keyboard navigation for Stream, Daily Mission, Mistakes Drill & Cifras Blitz
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.code !== 'Space') return;
        if (state.currentTab !== 'quiz') return;
        if (document.querySelector('.reader-modal.active, .level-up-modal.active')) return;
        if (state.quizMode === 'stream' && state.streamAnswerState) {
            const nextBtn = document.getElementById('btn-stream-next');
            if (nextBtn) {
                e.preventDefault();
                nextBtn.click();
            }
        } else if (state.quizMode === 'mission') {
            const missionNextBtn = document.getElementById('btn-mission-next');
            if (missionNextBtn) {
                e.preventDefault();
                missionNextBtn.click();
            }
        } else if (state.quizMode === 'mistakes' && state.mistakesSession && state.mistakesSession.answerState) {
            const nextBtn = document.getElementById('btn-mistakes-next');
            if (nextBtn) {
                e.preventDefault();
                nextBtn.click();
            }
        } else if (state.quizMode === 'cifras' && state.cifrasSession && state.cifrasSession.answerState) {
            const nextBtn = document.getElementById('btn-cifras-next');
            if (nextBtn) {
                e.preventDefault();
                nextBtn.click();
            }
        }
    });

    function openStreamStatsModal() {
        const modal = document.getElementById('stream-stats-modal');
        const body = document.getElementById('stream-stats-body');
        if (!modal || !body) return;

        if (!streamEngine) streamEngine = new StreamEngine();
        const summary = streamEngine.getSummaryStats();

        body.innerHTML = `
            <div class="stream-stats-grid">
                <div class="ss-kpi-card">
                    <div class="ss-kpi-value">${summary.seenCount} / ${summary.totalBank}</div>
                    <div class="ss-kpi-label">Вопросов изучено (${summary.coveragePercent}%)</div>
                </div>
                <div class="ss-kpi-card">
                    <div class="ss-kpi-value" style="color:var(--success);">${summary.masteredCount}</div>
                    <div class="ss-kpi-label">Освоено (≥2 побед)</div>
                </div>
                <div class="ss-kpi-card">
                    <div class="ss-kpi-value" style="color:#38bdf8;">${summary.overallAccuracy}%</div>
                    <div class="ss-kpi-label">Общая точность</div>
                </div>
                <div class="ss-kpi-card">
                    <div class="ss-kpi-value" style="color:#f97316;">🔥 ${summary.bestStreak}</div>
                    <div class="ss-kpi-label">Лучшая серия (сессия: ${summary.currentStreak})</div>
                </div>
            </div>

            <h3 style="font-size:15px; color:#fff; margin-bottom:4px;">Радар тем ПДД (все 14 разделов):</h3>
            <p style="font-size:12px; color:var(--text-muted); margin-bottom:12px;">
                Алгоритм адаптивно чаще выдает темы с более низкой точностью и возвращает ваши ошибки.
            </p>

            <div class="topic-radar-list">
                ${summary.topicStats.map(t => {
                    const barClass = t.accuracy !== null ? (t.accuracy >= 80 ? 'good' : (t.accuracy >= 60 ? 'medium' : 'poor')) : 'medium';
                    return `
                        <div class="radar-item">
                            <div class="radar-item-header">
                                <span>${t.icon} Tema ${t.topicId}: ${t.title_es}</span>
                                <span style="font-size:12px;">
                                    ${t.seen}/${t.total} (${t.coverage}%) • 
                                    <strong style="color:${t.accuracy !== null ? (t.accuracy >= 80 ? 'var(--success)' : (t.accuracy >= 60 ? 'var(--accent)' : 'var(--danger)')) : 'var(--text-muted)'};">
                                        ${t.accuracy !== null ? `${t.accuracy}% точность` : 'Ещё не начато'}
                                    </strong>
                                </span>
                            </div>
                            <div class="radar-bar-bg">
                                <div class="radar-bar-fill ${barClass}" style="width:${Math.max(4, t.coverage)}%;"></div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>

            <div style="margin-top:24px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                <button class="btn-secondary btn-sm" id="btn-reset-stream-data" style="color:var(--danger); border-color:rgba(239,68,68,0.4);">
                    ⚠️ Сбросить прогресс Stream
                </button>
                <button class="btn-primary" id="btn-close-stats-modal">
                    Продолжить тренировку ➔
                </button>
            </div>
        `;

        streamStatsLayer.open();

        const closeBtn = document.getElementById('btn-close-stats-modal');
        if (closeBtn) closeBtn.onclick = () => streamStatsLayer.close();

        const resetBtn = document.getElementById('btn-reset-stream-data');
        if (resetBtn) {
            resetBtn.onclick = () => {
                if (confirm('Вы уверены, что хотите сбросить весь прогресс и историю Stream-режима?')) {
                    streamEngine.resetProgress();
                    state.streamAnswerState = null;
                    state.dailyMission = null;
                    saveActiveMission();
                    selectNextStreamQuestion();
                    streamStatsLayer.close();
                    renderHomeDashboard();
                    renderQuiz();
                }
            };
        }
    }

    const closeStatsX = document.getElementById('close-stream-stats');
    if (closeStatsX) {
        closeStatsX.onclick = () => streamStatsLayer.close();
    }


    // =========================================================
    // 1. TOPICS ROUTE (Ruta de Temas 0–13)
    // =========================================================
    // The interactive Priority Lab trains the priority rules of this topic
    const SIMULATOR_LAB_TOPIC_ID = 6;

    // Helper: Normalize statement schema differences across all topics (0..13)
    function normalizeStatement(raw, topicId) {
        const lb = raw.linguistic_breakdown || {};
        const deonticClass = raw.deontic_class || lb.deontic_class || 'definicion';

        // Extract markers array (Spanish)
        let markers = [];
        if (Array.isArray(lb.modality_markers)) {
            markers = lb.modality_markers;
        } else if (typeof lb.modality_marker === 'string') {
            markers = lb.modality_marker.split(/[\/,;]|\.{2,}|…/).map(s => s.trim()).filter(Boolean);
        }

        // Extract canonical 1:1 Russian markers array (Variant A)
        let markers_ru = [];
        if (Array.isArray(lb.modality_markers_ru)) {
            markers_ru = lb.modality_markers_ru.map(s => (s || '').trim()).filter(Boolean);
        } else if (typeof lb.modality_marker_ru === 'string') {
            markers_ru = lb.modality_marker_ru.split(/[\/,;]|\.{2,}|…/).map(s => s.trim()).filter(Boolean);
        } else if (Array.isArray(raw.modality_markers_ru)) {
            markers_ru = raw.modality_markers_ru.map(s => (s || '').trim()).filter(Boolean);
        }

        // Who (subject target)
        let who = '';
        if (Array.isArray(lb.target_subjects)) {
            who = lb.target_subjects.join(', ');
        } else if (typeof lb.subject_target === 'string') {
            who = lb.subject_target;
        }

        // Where (scope categories)
        let where = '';
        if (Array.isArray(lb.scope_categories)) {
            where = lb.scope_categories.join(', ');
        } else if (typeof lb.scope_categories === 'string') {
            where = lb.scope_categories;
        }

        // What (action predicate)
        const what = lb.action_predicate || '';

        // Salvo (conditions and exceptions)
        const salvo = lb.conditions_exceptions || lb.conditions_and_exceptions || '';

        // Consequence (legal consequences / sanctions)
        const consequence = lb.legal_consequences || '';

        // Syntax pattern
        const syntax = lb.syntax_pattern || '';

        // Key vocabulary
        const vocab = (raw.key_vocabulary || []).map(v => ({
            es: v.term || v.term_es || '',
            ru: v.translation_ru || v.term_ru || '',
            pos: v.pos || '',
            note: v.note || v.context || ''
        }));

        return {
            id: raw.id,
            section_num: raw.section_num || 1,
            section_title_es: raw.section_title_es || `Sección ${raw.section_num || 1}`,
            section_title_ru: raw.section_title_ru || `Раздел ${raw.section_num || 1}`,
            source_text_es: raw.source_text_es || '',
            translation_ru: raw.translation_ru || '',
            deontic_class: deonticClass,
            markers,
            markers_ru,
            who,
            where,
            what,
            salvo,
            consequence,
            syntax,
            vocab
        };
    }

    // Helper: Get statement mastery status from StreamEngine / user history
    function getStatementMasteryStatus(stmtId, quizId) {
        if (!quizId) {
            const allQ = getAllTopicQuestions();
            const foundQ = allQ.find(q => q.statement_id === stmtId);
            quizId = foundQ ? foundQ.id : null;
        }
        if (!quizId || !streamEngine || !streamEngine.state || !streamEngine.state.questionStats) {
            return 'nuevo';
        }
        const s = streamEngine.getQuestionStat(quizId);
        if (!s || s.seenCount === 0) return 'nuevo';
        if (s.coldLastOutcome === 'wrong' || s.lastOutcome === 'wrong') return 'fallado';
        if (streamEngine.isQuestionMastered(s)) return 'dominado';
        return 'aprendiendo';
    }

    function getStatementStatusMeta(status, stat) {
        if (status === 'dominado') return { icon: '✅', label: 'Dominado' };
        if (status === 'fallado') return { icon: '⚠️', label: 'Fallo pendiente' };
        if (status === 'nuevo') return { icon: '○', label: 'Sin responder' };
        // 'aprendiendo' breakdown (inline-only vs cold in-progress vs needs clean review)
        if (!stat || (stat.coldSeenCount || 0) === 0) {
            return { icon: '📖', label: 'Leído' };
        }
        if (stat.needsCleanReview) {
            return { icon: '🇪🇸', label: 'Repasar sin 🇷🇺' };
        }
        if ((stat.cleanColdCorrectCount || 0) >= 2) {
            return { icon: '⚡', label: 'En progreso (otro día)' };
        }
        return { icon: '⚡', label: `En progreso (${stat.cleanColdCorrectCount || 0}/2)` };
    }

    // Helper: Topic mastery summary breakdown
    function getTopicMasterySummary(topicId) {
        const rules = data[`tema_${topicId}_linguistic_rules`] || [];
        const quizBank = getTopicQuizBank(topicId) || [];
        const qMap = new Map(quizBank.map(q => [q.statement_id, q]));

        let nuevo = 0;
        let fallado = 0;
        let aprendiendo = 0;
        let dominado = 0;

        rules.forEach(r => {
            const q = qMap.get(r.id);
            const st = getStatementMasteryStatus(r.id, q ? q.id : null);
            if (st === 'dominado') dominado++;
            else if (st === 'aprendiendo') aprendiendo++;
            else if (st === 'fallado') fallado++;
            else nuevo++;
        });

        const total = rules.length;
        const percentDominado = total > 0 ? Math.round((dominado / total) * 100) : 0;

        return {
            total,
            nuevo,
            fallado,
            aprendiendo,
            dominado,
            percentDominado
        };
    }

    // Helper: Select top radar traps for a topic
    function getRadarTrapsForTopic(topicId, normalizedStatements, quizByStmt) {
        const rawRules = data[`tema_${topicId}_linguistic_rules`] || [];
        const normRules = normalizedStatements || rawRules.map(r => normalizeStatement(r, topicId));
        const qMap = quizByStmt || new Map((getTopicQuizBank(topicId) || []).map(q => [q.statement_id, q]));
        const topic = data.topics && data.topics.find(t => t.id === topicId);

        const candidates = [];

        // 1. Pending personal failures
        normRules.forEach(r => {
            const q = qMap.get(r.id);
            if (q && streamEngine && streamEngine.state.questionStats[q.id]) {
                const s = streamEngine.state.questionStats[q.id];
                if (s.coldLastOutcome === 'wrong' || s.lastOutcome === 'wrong') {
                    candidates.push({
                        rule: r,
                        quiz: q,
                        priority: 100 + (s.coldWrongCount || s.wrongCount || 1),
                        tag: 'Fallo personal',
                        tagClass: 'rt-tag-personal'
                    });
                }
            }
        });

        // 2. Curated traps
        if (topic && topic.traps && topic.traps.length > 0) {
            topic.traps.forEach((tr, idx) => {
                const matched = normRules.find(r => r.source_text_es.toLowerCase().includes(tr.title_es.toLowerCase().slice(0, 15))) || normRules[idx] || normRules[0];
                const q = matched ? qMap.get(matched.id) : null;
                if (matched && q && !candidates.some(c => c.rule.id === matched.id)) {
                    candidates.push({
                        rule: matched,
                        quiz: q,
                        priority: 80,
                        tag: 'Trampa típica de examen',
                        tagClass: 'rt-tag-official',
                        curatedTitle: tr.title_es
                    });
                }
            });
        }

        // 3. Heuristic categorical traps or dato/prohibicion
        normRules.forEach(r => {
            const q = qMap.get(r.id);
            if (q && !candidates.some(c => c.rule.id === r.id)) {
                const optText = (q.options_es || []).join(' ').toLowerCase();
                const hasCat = /únicamente|unicamente|siempre|nunca|jamás|exclusivamente|en ningún caso|en todo caso/.test(optText);
                if (hasCat || r.deontic_class === 'dato' || r.deontic_class === 'prohibicion') {
                    candidates.push({
                        rule: r,
                        quiz: q,
                        priority: hasCat ? 50 : 30,
                        tag: hasCat ? 'Palabra trampa' : 'Dato clave',
                        tagClass: 'rt-tag-heuristic'
                    });
                }
            }
        });

        candidates.sort((a, b) => b.priority - a.priority);
        return candidates;
    }

    function escapeRegExp(string) {
        return String(string).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    // Helper: Highlight modal markers (verbatim phrases of the plain text) using Unicode word boundaries.
    // Call it on the raw text, before tokenizeText(): a glossary token then nests inside its <mark>
    // instead of splitting the marker phrase so that it no longer matches.
    function highlightMarkers(htmlText, markers, deonticClass) {
        if (!markers || markers.length === 0 || !htmlText) return htmlText;
        const validMarkers = markers
            .map(m => (m || '').trim())
            .filter(m => m.length >= 2)
            .sort((a, b) => b.length - a.length);
        if (validMarkers.length === 0) return htmlText;

        const pattern = validMarkers.map(m => {
            const escaped = escapeRegExp(m);
            const prefix = /^\p{L}/u.test(m) ? '(?<![\\p{L}\\p{N}])' : '';
            const suffix = /\p{L}$/u.test(m) ? '(?![\\p{L}\\p{N}])' : '';
            return `${prefix}${escaped}${suffix}`;
        }).join('|');

        const combinedRegex = new RegExp(`(<[^>]+>)|(${pattern})`, 'giu');
        return htmlText.replace(combinedRegex, (match, tag, markerMatch) => {
            if (tag) return tag;
            return `<mark class="marker-highlight marker-cls-${deonticClass}">${markerMatch}</mark>`;
        });
    }

    // Helper: Highlight key Russian deontic markers in 1:1 synchrony with Spanish (no .ru-vocab-token blue underlines)
    function highlightRussianText(text, deonticClass, markersRu = []) {
        if (!text) return '';

        // 1. Canonical 1:1 per-statement Russian deontic markers (Variant A)
        const validMarkersRu = (markersRu || []).map(m => (m || '').trim()).filter(m => m.length >= 2);
        if (validMarkersRu.length > 0) {
            return highlightMarkers(text, validMarkersRu, deonticClass);
        }

        // 2. Fallback only if statement has no explicit modality_markers_ru
        let res = text;
        const deonticPatterns = {
            prohibicion: [
                'категорически запрещено', 'строго запрещено', 'запрещено', 'запрещается',
                'не разрешается', 'ни в коем случае', 'не допускается', 'исключительно',
                'только при наличии', 'только при', 'только если', 'не более', 'не менее',
                'одно место', 'единственное место', 'не имеют права', 'не должен', 'не должны',
                'не может', 'не могут', 'нельзя'
            ],
            obligacion: [
                'обязан', 'обязаны', 'должен', 'должны', 'обязательно', 'необходимо',
                'предписывается', 'в обязательном порядке', 'подлежит', 'требуется',
                'обязан иметь', 'должно быть', 'имеет преимущество', 'имеют преимущество',
                'уступить дорогу', 'обязан уступить'
            ],
            excepcion: [
                'за исключением', 'кроме', 'исключая', 'разрешается', 'разрешено',
                'допускается', 'в виде исключения', 'если только', 'не требуется',
                'не считается', 'не считаются', 'освобождаются', 'могут'
            ],
            dato: [
                'не более', 'не менее', 'максимальная', 'минимальная', 'предел',
                'составляет', 'равна', 'увеличивается', 'уменьшается'
            ],
            definicion: [
                'считается', 'считаются', 'понимается', 'определяется как', 'представляет собой',
                'является', 'являются', 'называется'
            ],
            sancion: [
                'штраф', 'евро', 'баллов', 'лишение', 'санкция', 'ответственность', 'задержание ТС',
                'преступление', 'правонарушение'
            ]
        };

        const markers = (deonticPatterns[deonticClass] || []).sort((a, b) => b.length - a.length);
        if (markers.length > 0) {
            res = highlightMarkers(res, markers, deonticClass);
        }

        const unitRegex = /(<mark\b[^>]*>[\s\S]*?<\/mark>|<[^>]+>)|((?<![\p{L}\p{N}])(?:от\s+\d+(?:[.,]\d+)?\s+до\s+\d+(?:[.,]\d+)?\s*км\/ч|\d+(?:[.,]\d+)?\s*(?:км\/ч|м|см|мм|г\/л|мг\/л|Вт|кВт|кг|т|%|лет|года|месяцев|секунд|сек|мин|минут|часов|ч|дней|бар))(?![\\p{L}\\p{N}]))/giu;
        res = res.replace(unitRegex, (match, tag, unitMatch) => {
            if (tag) return tag;
            return `<mark class="marker-highlight marker-cls-${deonticClass}">${unitMatch}</mark>`;
        });

        return res;
    }

    // Helper: Show floating XP reward
    function showInlineXpBadge(cardEl, text) {
        if (!cardEl) return;
        const badge = document.createElement('div');
        badge.className = 'floating-xp-badge';
        badge.innerText = text;
        cardEl.style.position = 'relative';
        cardEl.appendChild(badge);
        setTimeout(() => badge.remove(), 1500);
    }

    // =========================================================
    // 1. TOPICS ROUTE (Ruta de Temas 0–13)
    // =========================================================
    function renderTopics() {
        const grid = document.getElementById('topics-grid');
        if (!grid) return;
        grid.innerHTML = '';

        data.topics.forEach(topic => {
            const card = document.createElement('div');
            card.className = 'topic-card';

            const mastery = getTopicMasterySummary(topic.id);
            const quizBank = getTopicQuizBank(topic.id);
            const topicQuizCount = quizBank ? quizBank.length : 0;

            // Mastery bar segments
            const pDom = mastery.total > 0 ? (mastery.dominado / mastery.total) * 100 : 0;
            const pApr = mastery.total > 0 ? (mastery.aprendiendo / mastery.total) * 100 : 0;
            const pFal = mastery.total > 0 ? (mastery.fallado / mastery.total) * 100 : 0;
            const pNue = mastery.total > 0 ? (mastery.nuevo / mastery.total) * 100 : 100;

            const masteryBarHtml = `
                <div class="topic-card-mastery-wrap">
                    <div class="tcm-labels">
                        <span class="tcm-text"><strong>${mastery.dominado}/${mastery.total}</strong> dominados (${mastery.percentDominado}%)</span>
                        ${mastery.fallado > 0 ? `<button class="tcm-fallos-chip" data-topic-id="${topic.id}" title="Ver fallos pendientes">⚠️ ${mastery.fallado} ${mastery.fallado === 1 ? 'fallo' : 'fallos'}</button>` : ''}
                    </div>
                    <div class="topic-card-mastery-bar">
                        <div class="tcmb-fill fill-dom" style="width: ${pDom}%;" title="Dominados: ${mastery.dominado}"></div>
                        <div class="tcmb-fill fill-apr" style="width: ${pApr}%;" title="Aprendiendo: ${mastery.aprendiendo}"></div>
                        <div class="tcmb-fill fill-fal" style="width: ${pFal}%;" title="Fallados: ${mastery.fallado}"></div>
                        <div class="tcmb-fill fill-nue" style="width: ${pNue}%;" title="Sin responder: ${mastery.nuevo}"></div>
                    </div>
                </div>
            `;

            // Golden Rule with Intention-Gated Peek translation (RU hidden by default!)
            let goldenRuleHtml = '';
            if (topic.golden_rules && topic.golden_rules.length > 0) {
                const gRuleRu = topic.golden_rules[0];
                goldenRuleHtml = `
                    <div class="golden-rule-tag">
                        <div class="golden-rule-line">
                            <span>⭐ <strong>Regla de Oro:</strong> Clave para el examen</span>
                            <span class="translation-peek-badge" data-target-id="gr-peek-${topic.id}" data-peek-text="${escapeHtml(gRuleRu)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                <span class="flag-icon">🇷🇺</span> Ver regla
                            </span>
                        </div>
                        <div class="translation-peek-box" id="gr-peek-${topic.id}"></div>
                    </div>
                `;
            }

            card.innerHTML = `
                <div>
                    <div class="topic-header">
                        <div class="topic-icon">${topic.icon || '🚗'}</div>
                        <div class="topic-title">
                            <h3>Tema ${topic.id}: ${topic.title_es}</h3>
                            <div class="sub-ru">${topic.title_ru}</div>
                        </div>
                    </div>
                    ${masteryBarHtml}
                    ${goldenRuleHtml}
                </div>
                <div class="topic-footer">
                    ${topic.id === SIMULATOR_LAB_TOPIC_ID ? `<button class="topic-sim-chip" data-topic-id="${topic.id}" title="Laboratorio Interactivo de Prioridad (10 escenarios)">🎮 Simulador</button>` : ''}
                    ${topicQuizCount > 0 ? `<button class="topic-sprint-quick-btn" data-topic-id="${topic.id}" title="Sprint rápido de 10 preguntas">⚡ Sprint 10</button>` : ''}
                    <button class="topic-footer-read-btn" data-topic-id="${topic.id}">📖 Lección</button>
                </div>
            `;

            // The card body opens the lesson; every control inside the card keeps its own action
            card.onclick = (e) => {
                if (e.target.closest('.topic-sprint-quick-btn') || e.target.closest('.topic-sim-chip')
                    || e.target.closest('.translation-peek-badge') || e.target.closest('.translation-peek-box')) {
                    return;
                }
                const fallosChip = e.target.closest('.tcm-fallos-chip');
                if (fallosChip) {
                    e.stopPropagation();
                    openTopicReader(topic.id, { filterStatus: 'wrong' });
                    return;
                }
                openTopicReader(topic.id);
            };

            const simChip = card.querySelector('.topic-sim-chip');
            if (simChip) {
                simChip.onclick = (e) => {
                    e.stopPropagation();
                    openSimulatorModal(0);
                };
            }

            const sprintQuickBtn = card.querySelector('.topic-sprint-quick-btn');
            if (sprintQuickBtn) {
                sprintQuickBtn.onclick = (e) => {
                    e.stopPropagation();
                    startTopicQuiz(topic.id, { limit: 10, resetAnswers: true });
                };
            }

            const footerReadBtn = card.querySelector('.topic-footer-read-btn');
            if (footerReadBtn) {
                footerReadBtn.onclick = (e) => {
                    e.stopPropagation();
                    openTopicReader(topic.id);
                };
            }

            grid.appendChild(card);
        });

        attachPeekTranslationListeners();
        renderHomeDashboard();
    }

    // =========================================================
    // 2. NEW ENHANCED TOPIC READER (Deontic Scanner, Radar, Rayos X, Inline Quiz)
    // =========================================================
    const readerModal = document.getElementById('reader-modal');
    const readerTitle = document.getElementById('reader-title');
    const readerSubTitle = document.getElementById('reader-subtitle');
    const readerBody = document.getElementById('reader-body');
    const closeReaderBtn = document.getElementById('close-reader');
    const readerLayer = createModalLayer('reader', readerModal, () => renderTopics()); // Refresh mastery bars on grid

    function closeTopicReader() {
        const wasOpen = readerLayer.isOpen();
        readerLayer.close();
        return wasOpen;
    }
    if (closeReaderBtn) closeReaderBtn.onclick = () => closeTopicReader();

    function openTopicReader(topicId, options = {}) {
        const topic = data.topics.find(t => t.id === topicId);
        if (!topic || !readerBody) return;

        state.activeTopicId = topicId;
        state.readerViewSeq += 1;
        if (readerBody) readerBody.classList.remove('reader-focus-layout');
        readerTitle.innerText = `Tema ${topic.id}: ${topic.title_es}`;
        readerSubTitle.innerText = topic.title_ru;

        // Apply requested filter status (e.g. from fallos chip)
        state.readerFilterStatus = (options && options.filterStatus) || 'all';
        state.readerFilterClass = 'all';

        const rawRules = data[`tema_${topicId}_linguistic_rules`] || [];
        const quizBank = getTopicQuizBank(topic.id) || [];
        const quizByStmt = new Map(quizBank.map(q => [q.statement_id, q]));

        const statements = rawRules.map(r => normalizeStatement(r, topic.id));
        const mastery = getTopicMasterySummary(topic.id);
        const radarTraps = getRadarTrapsForTopic(topic.id, statements, quizByStmt);

        // Class counts for toolbar
        const countsByClass = {
            all: statements.length,
            prohibicion: 0,
            obligacion: 0,
            excepcion: 0,
            definicion: 0,
            dato: 0,
            sancion: 0
        };
        statements.forEach(s => {
            if (countsByClass[s.deontic_class] !== undefined) {
                countsByClass[s.deontic_class]++;
            }
        });

        let html = '';

        // 1. TOP HEADER: Dominio Progress Bar
        const pDom = mastery.total > 0 ? (mastery.dominado / mastery.total) * 100 : 0;
        const pApr = mastery.total > 0 ? (mastery.aprendiendo / mastery.total) * 100 : 0;
        const pFal = mastery.total > 0 ? (mastery.fallado / mastery.total) * 100 : 0;
        const pNue = mastery.total > 0 ? (mastery.nuevo / mastery.total) * 100 : 100;

        html += `
            <div class="reader-dominio-container" id="reader-dominio-summary">
                <div class="rdc-header">
                    <span class="rdc-title">
                        <span>🎯 Dominio del Tema:</span>
                        <strong style="color:var(--primary);">${mastery.dominado} / ${mastery.total} normas</strong> (${mastery.percentDominado}%)
                    </span>
                    <span class="rdc-stats">
                        ${mastery.fallado > 0 ? `<span style="color:#f87171; font-weight:700;">⚠️ ${mastery.fallado} fallos pendientes</span>` : '✓ Sin fallos pendientes'}
                    </span>
                </div>
                <div class="rdc-bar">
                    <div class="tcmb-fill fill-dom" style="width: ${pDom}%;" title="Dominados: ${mastery.dominado}"></div>
                    <div class="tcmb-fill fill-apr" style="width: ${pApr}%;" title="Aprendiendo: ${mastery.aprendiendo}"></div>
                    <div class="tcmb-fill fill-fal" style="width: ${pFal}%;" title="Fallados: ${mastery.fallado}"></div>
                    <div class="tcmb-fill fill-nue" style="width: ${pNue}%;" title="Sin responder: ${mastery.nuevo}"></div>
                </div>
                <div class="rdc-legend">
                    <span class="rdc-legend-item"><span class="rdc-dot dot-dom"></span> Dominado (${mastery.dominado})</span>
                    <span class="rdc-legend-item"><span class="rdc-dot dot-apr"></span> En progreso (${mastery.aprendiendo})</span>
                    <span class="rdc-legend-item"><span class="rdc-dot dot-fal"></span> Con fallos (${mastery.fallado})</span>
                    <span class="rdc-legend-item"><span class="rdc-dot dot-nue"></span> Nuevo (${mastery.nuevo})</span>
                </div>
            </div>
        `;

        // 1b. Contextual entry to the interactive Priority Lab, which trains this topic's rules
        if (topicId === SIMULATOR_LAB_TOPIC_ID) {
            html += `
                <div class="reader-sim-banner" id="reader-sim-banner">
                    <div class="rsb-text">
                        <strong>🎮 Laboratorio Interactivo de Prioridad (10 escenarios)</strong>
                        <span>Practica intersecciones, glorietas, pendientes y vehículos de urgencia pulsando directamente sobre los vehículos del lienzo.</span>
                    </div>
                    <button class="btn-primary rsb-btn" id="btn-reader-open-simulator">Abrir Simulador Canvas ➔</button>
                </div>
            `;
        }

        // 2. RADAR DE TRAMPAS DGT (Top 3 key traps with Intention-Gated Peek)
        if (radarTraps.length > 0) {
            const topTraps = radarTraps.slice(0, 3);
            const extraTraps = radarTraps.slice(3);

            html += `
                <div class="radar-trampas-card">
                    <div class="rtc-header">
                        <span class="rtc-title">
                            <span>⚠️ RADAR DE TRAMPAS DGT</span>
                            <span style="font-size:12px; font-weight:600; color:#cbd5e1;">(Puntos críticos de examen)</span>
                        </span>
                        <span style="font-size:12px; color:#fca5a5; font-weight:600;">3 claves destacadas</span>
                    </div>
                    <div class="radar-traps-list">
                        ${topTraps.map(item => `
                            <div class="radar-trap-item">
                                <div class="rti-main-row">
                                    <div class="rti-left">
                                        <div class="rti-meta-tags">
                                            <span class="rti-stmt-badge">${item.rule.id}</span>
                                            <span class="rti-marker-pill">«${(item.rule.markers && item.rule.markers[0]) || 'DGT'}»</span>
                                            <span class="rti-tag ${item.tagClass}">${item.tag}</span>
                                        </div>
                                        <div class="rti-text">${escapeHtml(item.quiz.question_es)}</div>
                                    </div>
                                    <div class="rti-right">
                                        <span class="translation-peek-badge" data-target-id="radar-peek-${item.rule.id}" data-peek-text="${escapeHtml(item.quiz.trap_warning)}" data-stmt-id="${item.rule.id}" title="Наведите для разбора ловушки DGT">
                                            <span class="flag-icon">🇷🇺</span> Ver trampa
                                        </span>
                                        <button class="btn-rti-jump" data-target-stmt="${item.rule.id}">Ir a norma ➔</button>
                                    </div>
                                </div>
                                <div class="translation-peek-box" id="radar-peek-${item.rule.id}"></div>
                            </div>
                        `).join('')}
                    </div>

                    ${extraTraps.length > 0 ? `
                        <details style="margin-top:12px; font-size:12px; color:#fca5a5;">
                            <summary style="cursor:pointer; font-weight:700;">Ver las ${radarTraps.length} trampas analizadas del tema ▾</summary>
                            <div class="radar-traps-list" style="margin-top:10px;">
                                ${extraTraps.map(item => `
                                    <div class="radar-trap-item">
                                        <div class="rti-main-row">
                                            <div class="rti-left">
                                                <div class="rti-meta-tags">
                                                    <span class="rti-stmt-badge">${item.rule.id}</span>
                                                    <span class="rti-marker-pill">«${(item.rule.markers && item.rule.markers[0]) || 'DGT'}»</span>
                                                    <span class="rti-tag ${item.tagClass}">${item.tag}</span>
                                                </div>
                                                <div class="rti-text">${escapeHtml(item.quiz.question_es)}</div>
                                            </div>
                                            <div class="rti-right">
                                                <span class="translation-peek-badge" data-target-id="radar-peek-${item.rule.id}" data-peek-text="${escapeHtml(item.quiz.trap_warning)}" data-stmt-id="${item.rule.id}">
                                                    <span class="flag-icon">🇷🇺</span> Ver trampa
                                                </span>
                                                <button class="btn-rti-jump" data-target-stmt="${item.rule.id}">Ir a norma ➔</button>
                                            </div>
                                        </div>
                                        <div class="translation-peek-box" id="radar-peek-${item.rule.id}"></div>
                                    </div>
                                `).join('')}
                            </div>
                        </details>
                    ` : ''}
                </div>
            `;
        }

        // 3. STICKY TOOLBAR (Deontic Filters & Rayos X View Mode Toggle)
        const isXrayMode = state.readerViewMode === 'xray';

        html += `
            <div class="reader-sticky-toolbar">
                <div class="reader-filter-row">
                    <button class="reader-filter-chip ${state.readerFilterClass === 'all' && state.readerFilterStatus === 'all' ? 'active' : ''}" data-filter-type="class" data-filter-val="all">
                        Todos (${countsByClass.all})
                    </button>
                    ${countsByClass.prohibicion > 0 ? `
                        <button class="reader-filter-chip chip-prohibicion ${state.readerFilterClass === 'prohibicion' ? 'active' : ''}" data-filter-type="class" data-filter-val="prohibicion">
                            🛑 Prohibiciones (${countsByClass.prohibicion})
                        </button>
                    ` : ''}
                    ${countsByClass.obligacion > 0 ? `
                        <button class="reader-filter-chip chip-obligacion ${state.readerFilterClass === 'obligacion' ? 'active' : ''}" data-filter-type="class" data-filter-val="obligacion">
                            📋 Obligaciones (${countsByClass.obligacion})
                        </button>
                    ` : ''}
                    ${countsByClass.excepcion > 0 ? `
                        <button class="reader-filter-chip chip-excepcion ${state.readerFilterClass === 'excepcion' ? 'active' : ''}" data-filter-type="class" data-filter-val="excepcion">
                            🟢 Excepciones (${countsByClass.excepcion})
                        </button>
                    ` : ''}
                    ${countsByClass.definicion > 0 ? `
                        <button class="reader-filter-chip chip-definicion ${state.readerFilterClass === 'definicion' ? 'active' : ''}" data-filter-type="class" data-filter-val="definicion">
                            📖 Definiciones (${countsByClass.definicion})
                        </button>
                    ` : ''}
                    ${countsByClass.dato > 0 ? `
                        <button class="reader-filter-chip chip-dato ${state.readerFilterClass === 'dato' ? 'active' : ''}" data-filter-type="class" data-filter-val="dato">
                            📊 Cifras y datos (${countsByClass.dato})
                        </button>
                    ` : ''}
                    ${countsByClass.sancion > 0 ? `
                        <button class="reader-filter-chip chip-sancion ${state.readerFilterClass === 'sancion' ? 'active' : ''}" data-filter-type="class" data-filter-val="sancion">
                            ⚖️ Sanciones (${countsByClass.sancion})
                        </button>
                    ` : ''}
                </div>

                <div class="reader-toolbar-bottom">
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                        ${mastery.fallado > 0 ? `
                            <button class="reader-filter-chip chip-wrong ${state.readerFilterStatus === 'wrong' ? 'active' : ''}" data-filter-type="status" data-filter-val="wrong">
                                ⚠️ Mis fallos (${mastery.fallado})
                            </button>
                        ` : ''}
                        <button class="reader-filter-chip ${state.readerFilterStatus === 'unmastered' ? 'active' : ''}" data-filter-type="status" data-filter-val="unmastered">
                            ○ Sin dominar (${mastery.total - mastery.dominado})
                        </button>
                    </div>

                    <div class="reader-view-toggle">
                        <button class="rvt-btn ${!isXrayMode ? 'active' : ''}" data-view="normal">
                            <span>📖 Modo Normal</span>
                        </button>
                        <button class="rvt-btn rvt-xray ${isXrayMode ? 'active' : ''}" data-view="xray">
                            <span>🔬 Rayos X DGT</span>
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Empty filter state placeholder
        html += `
            <div class="reader-empty-filter-box" id="reader-empty-filter">
                <h4>No hay normas que coincidan con los filtros seleccionados</h4>
                <p>Prueba a restablecer los filtros para volver a ver todas las normas de este tema.</p>
                <button class="btn-secondary" id="btn-reset-reader-filters">Restablecer filtros</button>
            </div>
        `;

        // 4. GROUP STATEMENTS BY SECTION
        const secMap = new Map();
        statements.forEach(s => {
            if (!secMap.has(s.section_num)) {
                secMap.set(s.section_num, {
                    num: s.section_num,
                    title_es: s.section_title_es,
                    title_ru: s.section_title_ru,
                    list: []
                });
            }
            secMap.get(s.section_num).list.push(s);
        });

        secMap.forEach(sec => {
            html += `
                <div class="stmt-section-group" data-section-num="${sec.num}">
                    <div class="stmt-section-header">
                        <div>
                            <h3 class="ssh-title">${sec.title_es}</h3>
                            <div class="ssh-subtitle">${sec.title_ru}</div>
                        </div>
                        <span class="ssh-count">${sec.list.length} ${sec.list.length === 1 ? 'norma' : 'normas'}</span>
                    </div>
            `;

            sec.list.forEach(norm => {
                const quiz = quizByStmt.get(norm.id);
                const quizId = quiz ? quiz.id : null;
                const status = getStatementMasteryStatus(norm.id, quizId);
                const qStat = (quizId && streamEngine) ? streamEngine.getQuestionStat(quizId) : null;
                const isCardXrayOpen = isXrayMode || Boolean(state.readerCardXrayState[norm.id]);

                // Class labels & icons
                const classMeta = {
                    prohibicion: { icon: '🛑', label: 'Prohibición' },
                    obligacion: { icon: '📋', label: 'Obligación' },
                    excepcion: { icon: '🟢', label: 'Excepción' },
                    definicion: { icon: '📖', label: 'Definición' },
                    dato: { icon: '📊', label: 'Cifra / Dato' },
                    sancion: { icon: '⚖️', label: 'Sanción' }
                }[norm.deontic_class] || { icon: '📖', label: 'Norma' };

                // Status labels & icons
                const statusMeta = getStatementStatusMeta(status, qStat);
                const inlineOptionOrder = quiz
                    ? getShuffledOptionOrder(`inline:${state.readerViewSeq}:${quiz.id}`, (quiz.options_es || []).length)
                    : [];
                const inlineCorrectDisplayIdx = quiz ? inlineOptionOrder.indexOf(quiz.correct_index) : 0;

                html += `
                    <div class="stmt-card deontic-cls-${norm.deontic_class}" id="stmt-${norm.id}" data-stmt-id="${norm.id}" data-cls="${norm.deontic_class}" data-status="${status}">
                        <div class="stmt-card-header">
                            <div class="stmt-header-left">
                                <span class="stmt-class-badge cls-${norm.deontic_class}">
                                    ${classMeta.icon} ${classMeta.label}
                                </span>
                                <span class="stmt-id-badge">${norm.id}</span>
                                <span class="stmt-status-badge status-${status}">
                                    ${statusMeta.icon} ${statusMeta.label}
                                </span>
                            </div>
                            <div class="stmt-header-right">
                                <button class="btn-stmt-xray-toggle ${isCardXrayOpen ? 'active' : ''}" data-stmt-id="${norm.id}" title="Alternar modo Rayos X para esta norma">
                                    🔬 Rayos X
                                </button>
                                <span class="translation-peek-badge" data-target-id="stmt-trans-${norm.id}" data-peek-text="${escapeHtml(norm.translation_ru)}" data-stmt-id="${norm.id}" data-target-type="statement" title="Наведите для перевода нормы • Кликните, чтобы закрепить">
                                    <span class="flag-icon">🇷🇺</span> Перевод
                                </span>
                            </div>
                        </div>

                        <div class="stmt-rule-body">
                            ${quiz && quiz.img ? `
                                <div class="stmt-rule-visual-layout">
                                    <div class="stmt-visual-box">
                                        <img src="${quiz.img}" alt="Señal o esquema DGT (${norm.id})" loading="lazy" onerror="this.parentElement.style.display='none';">
                                    </div>
                                    <div class="stmt-visual-text">
                                        <p class="stmt-source-text">
                                            ${tokenizeText(highlightMarkers(norm.source_text_es, norm.markers, norm.deontic_class))}
                                        </p>
                                    </div>
                                </div>
                            ` : `
                                <p class="stmt-source-text">
                                    ${tokenizeText(highlightMarkers(norm.source_text_es, norm.markers, norm.deontic_class))}
                                </p>
                            `}
                            <div class="stmt-translation-drawer translation-peek-box" id="stmt-trans-${norm.id}" data-has-rich-content="true" title="Кликните для скрытия">
                                <div class="stmt-trans-content">
                                    ${highlightRussianText(norm.translation_ru, norm.deontic_class, norm.markers_ru)}
                                </div>
                            </div>
                        </div>

                        <!-- RAYOS X ANATOMY LAYER -->
                        <div class="stmt-xray-layer ${isCardXrayOpen ? 'visible' : ''}" id="xray-${norm.id}">
                            <div class="xray-title">
                                <span>🔬 Rayos X DGT: Anatomía de la Norma</span>
                            </div>
                            <div class="xray-grid">
                                ${norm.who ? `
                                    <div class="xray-item">
                                        <div class="xray-label">👤 ¿Quién? (Sujeto)</div>
                                        <div class="xray-val">${escapeHtml(norm.who)}</div>
                                    </div>
                                ` : ''}
                                ${norm.where ? `
                                    <div class="xray-item">
                                        <div class="xray-label">📍 ¿Dónde o cuándo? (Ámbito)</div>
                                        <div class="xray-val">${escapeHtml(norm.where)}</div>
                                    </div>
                                ` : ''}
                                ${norm.what ? `
                                    <div class="xray-item">
                                        <div class="xray-label">⚡ ¿Qué se prescribe? (Acción)</div>
                                        <div class="xray-val">${escapeHtml(norm.what)}</div>
                                    </div>
                                ` : ''}
                                ${norm.salvo ? `
                                    <div class="xray-item" style="border-left:2px solid #22c55e;">
                                        <div class="xray-label" style="color:#4ade80;">🟢 ¿Salvo qué excepciones?</div>
                                        <div class="xray-val">${escapeHtml(norm.salvo)}</div>
                                    </div>
                                ` : ''}
                                ${norm.consequence ? `
                                    <div class="xray-item" style="border-left:2px solid #f43f5e;">
                                        <div class="xray-label" style="color:#fb7185;">⚖️ Consecuencia legal / Sanción</div>
                                        <div class="xray-val">${escapeHtml(norm.consequence)}</div>
                                    </div>
                                ` : ''}
                                ${norm.markers.length > 0 ? `
                                    <div class="xray-item">
                                        <div class="xray-label">🔑 Marcadores modales</div>
                                        <div class="xray-val">${norm.markers.map(m => `«<strong>${escapeHtml(m)}</strong>»`).join(', ')}</div>
                                    </div>
                                ` : ''}
                            </div>

                            ${norm.syntax ? `
                                <div class="xray-syntax-note">
                                    <strong>Estructura gramatical:</strong> ${escapeHtml(norm.syntax)}
                                </div>
                            ` : ''}

                            <!-- TRAP WARNING BOX -->
                            ${quiz && quiz.trap_warning ? `
                                <div class="stmt-xray-trap-box">
                                    <div class="xray-trap-header">
                                        <span>⚠️ ¿Cómo te engaña la DGT en el examen?</span>
                                        <span class="translation-peek-badge" data-target-id="trap-peek-box-${norm.id}" data-peek-text="${escapeHtml(quiz.trap_warning)}" data-stmt-id="${norm.id}" title="Наведите для разбора ловушки DGT">
                                            <span class="flag-icon">🇷🇺</span> Ver trampa de examen
                                        </span>
                                    </div>
                                    <div class="translation-peek-box" id="trap-peek-box-${norm.id}"></div>
                                    ${quiz.linguistic_focus ? `
                                        <div class="xray-trap-focus">
                                            <strong>Foco lingüístico DGT:</strong> ${escapeHtml(quiz.linguistic_focus)}
                                        </div>
                                    ` : ''}
                                </div>
                            ` : ''}

                            <!-- KEY VOCABULARY CHIPS -->
                            ${norm.vocab.length > 0 ? `
                                <div class="stmt-xray-vocab-box">
                                    <div class="xray-vocab-label">📚 Vocabulario jurídico clave:</div>
                                    <div class="xray-vocab-chips">
                                        ${norm.vocab.map(v => `
                                            <span class="xray-vocab-chip" title="${escapeHtml(v.ru + (v.note ? ' — ' + v.note : ''))}">
                                                ${escapeHtml(v.es)}
                                            </span>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}
                        </div>

                        <!-- INLINE MICRO-QUIZ -->
                        ${quiz ? `
                            <div class="stmt-inline-quiz-container" id="quiz-block-${norm.id}">
                                <button class="siq-toggle-btn" data-stmt-id="${norm.id}">
                                    <span>🎯 Ponte a prueba · 1 pregunta tipo examen</span>
                                    <span class="siq-toggle-icon">▾</span>
                                </button>
                                <div class="siq-body" id="siq-body-${norm.id}">
                                    ${quiz.img ? `
                                        <div class="siq-visual-box">
                                            <img src="${quiz.img}" alt="Pregunta DGT (${norm.id})" loading="lazy" onerror="this.parentElement.style.display='none';">
                                        </div>
                                    ` : ''}
                                    <div class="siq-question-header">
                                        <p class="siq-question-text">${escapeHtml(quiz.question_es)}</p>
                                        <span class="translation-peek-badge" data-target-id="quiz-q-trans-${norm.id}" data-peek-text="${escapeHtml(quiz.question_ru)}" data-stmt-id="${norm.id}" data-question-id="${quiz.id}" data-inline-reader="true" title="Перевод вопроса">
                                            <span class="flag-icon">🇷🇺</span>
                                        </span>
                                    </div>
                                    <div class="translation-peek-box" id="quiz-q-trans-${norm.id}"></div>

                                    <div class="siq-options">
                                        ${inlineOptionOrder.map((canonicalIdx, displayIdx) => {
                                            const optEs = quiz.options_es[canonicalIdx];
                                            const optRu = (quiz.options_ru && quiz.options_ru[canonicalIdx]) || '';
                                            const letter = String.fromCharCode(65 + displayIdx);
                                            return `
                                                <button class="siq-opt-btn" data-stmt-id="${norm.id}" data-quiz-id="${quiz.id}" data-opt-idx="${displayIdx}" data-correct-idx="${inlineCorrectDisplayIdx}" data-canonical-idx="${canonicalIdx}" data-canonical-correct-idx="${quiz.correct_index}">
                                                    <span class="siq-opt-letter">${letter}</span>
                                                    <span style="flex:1;">${escapeHtml(optEs)}</span>
                                                    ${optRu ? `
                                                        <span class="translation-peek-badge" data-target-id="quiz-opt-trans-${norm.id}-${displayIdx}" data-target-type="option_${canonicalIdx}" data-peek-text="${escapeHtml(optRu)}" data-stmt-id="${norm.id}" data-question-id="${quiz.id}" data-inline-reader="true">
                                                            <span class="flag-icon">🇷🇺</span>
                                                        </span>
                                                    ` : ''}
                                                </button>
                                                <div class="translation-peek-box" id="quiz-opt-trans-${norm.id}-${displayIdx}"></div>
                                            `;
                                        }).join('')}
                                    </div>

                                    <div class="siq-feedback" id="siq-feedback-${norm.id}" style="display:none;"></div>
                                </div>
                            </div>
                        ` : ''}
                    </div>
                `;
            });

            html += `</div>`; // Close stmt-section-group
        });

        // 5. BOTTOM CTA: Full Topic Test (not while the lesson was opened on one norm from a mission)
        if (!options.focusStatementId) {
            html += `
                <div style="background:rgba(15, 23, 42, 0.95); border:1px solid rgba(56, 189, 248, 0.4); border-radius:14px; padding:24px; text-align:center; margin-top:36px;">
                    <h3 style="color:#fff; margin-top:0; margin-bottom:8px; font-size:18px;">¿Preparado para el test completo de este tema? 🎓</h3>
                    <p style="color:#94a3b8; font-size:13.5px; margin-bottom:18px; max-width:600px; margin-left:auto; margin-right:auto;">
                        Ponte a prueba con las 38 preguntas tipo examen calibradas con análisis lingüístico 1:1 y simulación real de tiempo.
                    </p>
                    <button class="btn-primary" id="btn-reader-quiz" style="padding:12px 28px; font-size:15px; font-weight:700;">
                        Comenzar Test Completo del Tema ${topic.id} (38 preguntas) ➔
                    </button>
                </div>
            `;
        }

        readerBody.innerHTML = html;
        readerLayer.open();

        // Apply filters immediately
        applyReaderFilters();
        renderReaderContextBar(topicId, options);
        if (options.focusStatementId) focusReaderStatement(options.focusStatementId);

        // -------------------------------------------------------------
        // WIRE EVENT LISTENERS
        // -------------------------------------------------------------

        // 1. Filter chips
        const filterChips = readerBody.querySelectorAll('.reader-filter-chip');
        filterChips.forEach(chip => {
            chip.onclick = () => {
                const type = chip.dataset.filterType;
                const val = chip.dataset.filterVal;
                if (type === 'class') {
                    state.readerFilterClass = val;
                    if (val === 'all') state.readerFilterStatus = 'all';
                } else if (type === 'status') {
                    state.readerFilterStatus = (state.readerFilterStatus === val) ? 'all' : val;
                }

                // Update active state on chips
                filterChips.forEach(c => {
                    const cType = c.dataset.filterType;
                    const cVal = c.dataset.filterVal;
                    if (cType === 'class') {
                        c.classList.toggle('active', cVal === state.readerFilterClass);
                    } else if (cType === 'status') {
                        c.classList.toggle('active', cVal === state.readerFilterStatus);
                    }
                });

                applyReaderFilters();

                if (window.telemetry) {
                    window.telemetry.logEvent('reader_filter_applied', {
                        topic_id: topicId,
                        filter_class: state.readerFilterClass,
                        filter_status: state.readerFilterStatus
                    });
                }
            };
        });

        // Reset filters button
        const resetBtn = document.getElementById('btn-reset-reader-filters');
        if (resetBtn) {
            resetBtn.onclick = () => {
                state.readerFilterClass = 'all';
                state.readerFilterStatus = 'all';
                filterChips.forEach(c => {
                    if (c.dataset.filterVal === 'all') c.classList.add('active');
                    else c.classList.remove('active');
                });
                applyReaderFilters();
            };
        }

        // 2. View Mode Toggle (Normal vs Rayos X)
        const viewBtns = readerBody.querySelectorAll('.rvt-btn');
        viewBtns.forEach(btn => {
            btn.onclick = () => {
                const mode = btn.dataset.view;
                state.readerViewMode = mode;
                try {
                    localStorage.setItem('dgt_reader_prefs_v1', JSON.stringify({ viewMode: mode }));
                } catch (e) {}

                viewBtns.forEach(b => b.classList.toggle('active', b.dataset.view === mode));

                const xrayLayers = readerBody.querySelectorAll('.stmt-xray-layer');
                const cardToggles = readerBody.querySelectorAll('.btn-stmt-xray-toggle');
                xrayLayers.forEach(layer => {
                    layer.classList.toggle('visible', mode === 'xray');
                });
                cardToggles.forEach(t => {
                    t.classList.toggle('active', mode === 'xray');
                });

                if (window.telemetry) {
                    window.telemetry.logEvent('reader_view_toggled', {
                        topic_id: topicId,
                        view: mode,
                        scope: 'global'
                    });
                }
            };
        });

        // 3. Jump to Statement from Radar
        const jumpBtns = readerBody.querySelectorAll('.btn-rti-jump');
        jumpBtns.forEach(btn => {
            btn.onclick = () => {
                const stmtId = btn.dataset.targetStmt;
                const targetCard = document.getElementById(`stmt-${stmtId}`);
                if (targetCard) {
                    // Reset filter if target is hidden
                    if (targetCard.style.display === 'none') {
                        state.readerFilterClass = 'all';
                        state.readerFilterStatus = 'all';
                        applyReaderFilters();
                    }
                    targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    targetCard.classList.add('highlight-flash');
                    setTimeout(() => targetCard.classList.remove('highlight-flash'), 2000);

                    if (window.telemetry) {
                        window.telemetry.logEvent('radar_item_clicked', {
                            statement_id: stmtId,
                            topic_id: topicId
                        });
                    }
                }
            };
        });

        // 4. Per-card Rayos X toggle buttons
        const cardXrayBtns = readerBody.querySelectorAll('.btn-stmt-xray-toggle');
        cardXrayBtns.forEach(btn => {
            btn.onclick = (e) => {
                e.stopPropagation();
                const stmtId = btn.dataset.stmtId;
                const layer = document.getElementById(`xray-${stmtId}`);
                if (layer) {
                    const isNowVisible = !layer.classList.contains('visible');
                    layer.classList.toggle('visible', isNowVisible);
                    btn.classList.toggle('active', isNowVisible);
                    state.readerCardXrayState[stmtId] = isNowVisible;

                    if (window.telemetry && isNowVisible) {
                        window.telemetry.logEvent('statement_xray_opened', {
                            statement_id: stmtId,
                            trigger: 'click'
                        });
                    }
                }
            };
        });

        // 5. Inline Micro-Quiz Accordion toggles
        const siqToggles = readerBody.querySelectorAll('.siq-toggle-btn');
        siqToggles.forEach(btn => {
            btn.onclick = () => {
                const stmtId = btn.dataset.stmtId;
                const body = document.getElementById(`siq-body-${stmtId}`);
                const icon = btn.querySelector('.siq-toggle-icon');
                if (body) {
                    const isExpanded = body.classList.toggle('expanded');
                    if (icon) icon.innerText = isExpanded ? '▴' : '▾';
                }
            };
        });

        // 6. Inline Micro-Quiz Options click
        const siqOptBtns = readerBody.querySelectorAll('.siq-opt-btn');
        siqOptBtns.forEach(btn => {
            btn.onclick = (e) => {
                if (e.target.closest('.translation-peek-badge') || e.target.closest('.translation-peek-box')) {
                    return;
                }
                const stmtId = btn.dataset.stmtId;
                const quizId = btn.dataset.quizId;
                const optIdx = parseInt(btn.dataset.optIdx, 10);
                const correctIdx = parseInt(btn.dataset.correctIdx, 10);
                const canonicalIdx = btn.dataset.canonicalIdx !== undefined ? parseInt(btn.dataset.canonicalIdx, 10) : optIdx;
                const canonicalCorrectIdx = btn.dataset.canonicalCorrectIdx !== undefined ? parseInt(btn.dataset.canonicalCorrectIdx, 10) : correctIdx;
                const isCorrect = (canonicalIdx === canonicalCorrectIdx);

                const cardEl = document.getElementById(`stmt-${stmtId}`);
                const container = document.getElementById(`siq-body-${stmtId}`);
                if (!container) return;

                // Disable all options in this question block
                const siblings = container.querySelectorAll('.siq-opt-btn');
                siblings.forEach(b => {
                    b.disabled = true;
                    const bIdx = parseInt(b.dataset.optIdx, 10);
                    if (bIdx === correctIdx) b.classList.add('correct');
                    if (bIdx === optIdx && !isCorrect) b.classList.add('wrong');
                });

                // Record answer in StreamEngine with distinctive attribution
                if (streamEngine) {
                    streamEngine.recordAnswer(quizId, isCorrect, { source: 'topic_reader_inline' });
                }

                // If correct for first time: +5 XP!
                if (isCorrect) {
                    if (!state.awardedInlineQuizIds.has(quizId)) {
                        state.awardedInlineQuizIds.add(quizId);
                        addXp(5, `Test temático: ${quizId}`);
                        showInlineXpBadge(cardEl, '+5 XP ⚡');
                    }
                } else {
                    // Auto-reveal Rayos X on mistake to show rule anatomy & trap!
                    const xrayLayer = document.getElementById(`xray-${stmtId}`);
                    const xrayToggle = cardEl.querySelector('.btn-stmt-xray-toggle');
                    if (xrayLayer) {
                        xrayLayer.classList.add('visible');
                        if (xrayToggle) xrayToggle.classList.add('active');
                        state.readerCardXrayState[stmtId] = true;
                    }
                }

                // Feedback box
                const quiz = quizByStmt.get(stmtId);
                const feedbackEl = document.getElementById(`siq-feedback-${stmtId}`);
                if (feedbackEl && quiz) {
                    feedbackEl.className = `siq-feedback ${isCorrect ? 'correct' : 'wrong'}`;
                    feedbackEl.innerHTML = `
                        <div style="font-weight:700; margin-bottom:4px; color:${isCorrect ? '#4ade80' : '#f87171'};">
                            ${isCorrect ? '✅ ¡Correcto! +5 XP' : '❌ Respuesta incorrecta. Revisa el análisis de Rayos X arriba.'}
                        </div>
                        <div>${escapeHtml(quiz.explanation_es)}</div>
                        <div style="margin-top:6px;">
                            <span class="translation-peek-badge" data-target-id="fb-peek-${stmtId}" data-peek-text="${escapeHtml(quiz.explanation_ru)}" data-stmt-id="${stmtId}">
                                <span class="flag-icon">🇷🇺</span> Ver explicación completa
                            </span>
                            <div class="translation-peek-box" id="fb-peek-${stmtId}" style="margin-top:4px;"></div>
                        </div>
                    `;
                    feedbackEl.style.display = 'block';
                }

                // Update status badge on card
                const updatedStatus = getStatementMasteryStatus(stmtId, quizId);
                if (cardEl) {
                    cardEl.dataset.status = updatedStatus;
                    const statusBadge = cardEl.querySelector('.stmt-status-badge');
                    if (statusBadge) {
                        statusBadge.className = `stmt-status-badge status-${updatedStatus}`;
                        const sMeta = getStatementStatusMeta(updatedStatus, streamEngine ? streamEngine.getQuestionStat(quizId) : null);
                        statusBadge.innerHTML = `${sMeta.icon} ${sMeta.label}`;
                    }
                }

                // Refresh Dominio Header live stats
                refreshReaderDominioHeader(topicId);

                // Telemetry
                if (window.telemetry) {
                    window.telemetry.logEvent('statement_quiz_answered', {
                        statement_id: stmtId,
                        quiz_id: quizId,
                        topic_id: topicId,
                        user_pick: canonicalIdx,
                        correct_index: canonicalCorrectIdx,
                        display_pick: optIdx,
                        is_correct: isCorrect,
                        source: 'topic_reader_inline'
                    });
                }

                attachPeekTranslationListeners();
            };
        });

        // 7. Full topic test button
        const fullQuizBtn = document.getElementById('btn-reader-quiz') || document.getElementById('btn-reader-full-quiz');
        if (fullQuizBtn) {
            fullQuizBtn.onclick = () => {
                closeTopicReader();
                startTopicQuiz(topicId);
            };
        }

        // 7b. Contextual Priority Lab banner (Tema 6)
        const readerSimBtn = document.getElementById('btn-reader-open-simulator');
        if (readerSimBtn) {
            readerSimBtn.onclick = () => openSimulatorModal(0);
        }

        // Attach Tooltips and Peeks
        attachVocabListeners();
        attachPeekTranslationListeners();

        if (window.telemetry) {
            window.telemetry.logEvent('topic_opened', {
                topic_id: topicId,
                title: topic.title_es
            });
        }
        if (options.focusStatementId && window.telemetry) {
            window.telemetry.logEvent('reader_norm_focused', {
                topic_id: topicId,
                statement_id: options.focusStatementId,
                source: Array.isArray(options.reviewQueue) ? 'mission_review' : 'daily_mission'
            });
        }
    }

    // Bar between the lesson header and its content: the way back to the mission, or the position in the
    // "Para repasar" list with the reason why the norm is in it
    function renderReaderContextBar(topicId, options) {
        const bar = document.getElementById('reader-context');
        if (!bar) return;
        const queue = Array.isArray(options.reviewQueue) ? options.reviewQueue : null;
        let html = '';
        if (queue && queue.length > 0) {
            const index = Math.max(0, Math.min(options.reviewIndex || 0, queue.length - 1));
            const reasons = (queue[index].reasons || []).map(reason => {
                const meta = MISSION_REVIEW_REASONS[reason];
                return meta ? `<span class="mrv-reason ${meta.className}">${meta.label}</span>` : '';
            }).join('');
            html = `
                <span class="reader-context-label">Para repasar · ${index + 1} / ${queue.length}</span>
                <span class="reader-context-reasons">${reasons}</span>
                <span class="reader-context-actions">
                    ${index > 0 ? '<button type="button" class="reader-context-btn" id="btn-review-prev">← Anterior</button>' : ''}
                    ${index < queue.length - 1
                        ? '<button type="button" class="reader-context-btn is-primary" id="btn-review-next">Siguiente norma ➔</button>'
                        : '<button type="button" class="reader-context-btn is-primary" id="btn-review-done">Listo</button>'}
                </span>`;
        } else if (options.returnLabel) {
            html = `<button type="button" class="reader-context-btn is-primary" id="btn-reader-return">${escapeHtml(options.returnLabel)}</button>`;
        }
        bar.innerHTML = html;
        bar.hidden = html === '';

        const step = (delta) => {
            const index = Math.max(0, Math.min((options.reviewIndex || 0) + delta, queue.length - 1));
            const item = queue[index];
            openTopicReader(item.topicId, { focusStatementId: item.statementId, reviewQueue: queue, reviewIndex: index });
        };
        const prevBtn = document.getElementById('btn-review-prev');
        if (prevBtn) prevBtn.onclick = () => step(-1);
        const nextBtn = document.getElementById('btn-review-next');
        if (nextBtn) nextBtn.onclick = () => step(1);
        const doneBtn = document.getElementById('btn-review-done');
        if (doneBtn) doneBtn.onclick = () => closeTopicReader();
        const returnBtn = document.getElementById('btn-reader-return');
        if (returnBtn) returnBtn.onclick = () => closeTopicReader();
    }

    // Opens the lesson on one norm: on its section title when that sits close above, otherwise on the
    // norm card itself. Cards outside the viewport skip their layout (content-visibility), so the
    // position is measured with that switched off and re-applied while lazy pictures load.
    function focusReaderStatement(stmtId) {
        const card = document.getElementById(`stmt-${stmtId}`);
        if (!card || !readerBody) return false;
        readerBody.classList.add('reader-focus-layout');
        const sectionGroup = card.closest('.stmt-section-group');
        const sectionHeader = sectionGroup ? sectionGroup.querySelector('.stmt-section-header') : null;
        const toolbar = readerBody.querySelector('.reader-sticky-toolbar');

        const place = () => {
            if (!card.isConnected) return;
            let target = card;
            if (sectionHeader && card.getBoundingClientRect().top - sectionHeader.getBoundingClientRect().top <= window.innerHeight * 0.5) {
                target = sectionHeader;
            }
            const toolbarHeight = toolbar && getComputedStyle(toolbar).position === 'sticky' ? toolbar.getBoundingClientRect().height : 0;
            readerBody.scrollTop += target.getBoundingClientRect().top - readerBody.getBoundingClientRect().top - toolbarHeight - 12;
        };
        place();
        card.classList.remove('highlight-flash');
        void card.offsetWidth;
        card.classList.add('highlight-flash');
        setTimeout(() => card.classList.remove('highlight-flash'), 2000);
        const reapply = () => place();
        readerBody.addEventListener('load', reapply, true);
        setTimeout(() => readerBody.removeEventListener('load', reapply, true), 4000);
        return true;
    }

    // Helper: Refresh reader Dominio progress bar
    function refreshReaderDominioHeader(topicId) {
        const wrap = document.getElementById('reader-dominio-summary');
        if (!wrap) return;
        const mastery = getTopicMasterySummary(topicId);

        const pDom = mastery.total > 0 ? (mastery.dominado / mastery.total) * 100 : 0;
        const pApr = mastery.total > 0 ? (mastery.aprendiendo / mastery.total) * 100 : 0;
        const pFal = mastery.total > 0 ? (mastery.fallado / mastery.total) * 100 : 0;
        const pNue = mastery.total > 0 ? (mastery.nuevo / mastery.total) * 100 : 100;

        wrap.innerHTML = `
            <div class="rdc-header">
                <span class="rdc-title">
                    <span>🎯 Dominio del Tema:</span>
                    <strong style="color:var(--primary);">${mastery.dominado} / ${mastery.total} normas</strong> (${mastery.percentDominado}%)
                </span>
                <span class="rdc-stats">
                    ${mastery.fallado > 0 ? `<span style="color:#f87171; font-weight:700;">⚠️ ${mastery.fallado} fallos pendientes</span>` : '✓ Sin fallos pendientes'}
                </span>
            </div>
            <div class="rdc-bar">
                <div class="tcmb-fill fill-dom" style="width: ${pDom}%;" title="Dominados: ${mastery.dominado}"></div>
                <div class="tcmb-fill fill-apr" style="width: ${pApr}%;" title="Aprendiendo: ${mastery.aprendiendo}"></div>
                <div class="tcmb-fill fill-fal" style="width: ${pFal}%;" title="Fallados: ${mastery.fallado}"></div>
                <div class="tcmb-fill fill-nue" style="width: ${pNue}%;" title="Sin responder: ${mastery.nuevo}"></div>
            </div>
            <div class="rdc-legend">
                <span class="rdc-legend-item"><span class="rdc-dot dot-dom"></span> Dominado (${mastery.dominado})</span>
                <span class="rdc-legend-item"><span class="rdc-dot dot-apr"></span> En progreso (${mastery.aprendiendo})</span>
                <span class="rdc-legend-item"><span class="rdc-dot dot-fal"></span> Con fallos (${mastery.fallado})</span>
                <span class="rdc-legend-item"><span class="rdc-dot dot-nue"></span> Nuevo (${mastery.nuevo})</span>
            </div>
        `;
    }

    // Helper: Apply Reader Filter criteria to DOM cards and sections
    function applyReaderFilters() {
        const readerBodyEl = document.getElementById('reader-body');
        if (!readerBodyEl) return;

        const filterClass = state.readerFilterClass || 'all';
        const filterStatus = state.readerFilterStatus || 'all';

        let visibleCount = 0;
        const cards = readerBodyEl.querySelectorAll('.stmt-card');
        cards.forEach(card => {
            const cClass = card.dataset.cls;
            const cStatus = card.dataset.status;

            let matchClass = (filterClass === 'all' || cClass === filterClass);
            let matchStatus = true;
            if (filterStatus === 'wrong') {
                matchStatus = (cStatus === 'fallado');
            } else if (filterStatus === 'unmastered') {
                matchStatus = (cStatus !== 'dominado');
            }

            if (matchClass && matchStatus) {
                card.style.display = '';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Hide section groups if all statements in it are hidden
        const sections = readerBodyEl.querySelectorAll('.stmt-section-group');
        sections.forEach(sec => {
            const secCards = sec.querySelectorAll('.stmt-card');
            const hasVisible = Array.from(secCards).some(c => c.style.display !== 'none');
            sec.style.display = hasVisible ? '' : 'none';
        });

        const emptyBox = document.getElementById('reader-empty-filter');
        if (emptyBox) {
            emptyBox.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    }

    // Pre-compile glossary patterns once for maximum performance and zero garbage collection
    let compiledGlossaryTerms = null;
    function getCompiledGlossaryTerms() {
        if (compiledGlossaryTerms) return compiledGlossaryTerms;
        if (!data.glossary || !Array.isArray(data.glossary)) return null;

        const termMap = new Map();
        data.glossary.forEach(g => {
            const termsToMatch = new Set();
            if (g.term_es) {
                termsToMatch.add(g.term_es);
                const parts = g.term_es.split(/[/()]/).map(s => s.trim()).filter(s => s.length >= 2);
                parts.forEach(p => termsToMatch.add(p));
            }
            if (Array.isArray(g.aliases)) {
                g.aliases.forEach(a => { if (a && a.length >= 2) termsToMatch.add(a.trim()); });
            }

            termsToMatch.forEach(t => {
                const lower = t.toLowerCase();
                if (!termMap.has(lower) || t.length > termMap.get(lower).term.length) {
                    termMap.set(lower, { term: t, termId: g.id });
                }
            });
        });

        const sorted = Array.from(termMap.values()).sort((a, b) => b.term.length - a.term.length);
        if (sorted.length === 0) return null;

        const pattern = sorted.map(item => {
            const escaped = escapeRegExp(item.term);
            const prefix = /^\p{L}/u.test(item.term) ? '(?<![\\p{L}\\p{N}])' : '';
            const suffix = /\p{L}$/u.test(item.term) ? '(?![\\p{L}\\p{N}])' : '';
            return `${prefix}${escaped}${suffix}`;
        }).join('|');

        const regex = new RegExp(`(<[^>]+>)|(${pattern})`, 'giu');
        compiledGlossaryTerms = { regex, termMap };
        return compiledGlossaryTerms;
    }

    // Tokenize text for interactive glossary hover in a single safe pass without tag/attribute corruption
    function tokenizeText(text) {
        if (!text) return text;
        const glossaryBundle = getCompiledGlossaryTerms();
        if (!glossaryBundle) return text;
        const { regex, termMap } = glossaryBundle;
        return text.replace(regex, (match, tag, termMatch) => {
            if (tag) return tag; // skip existing HTML tags
            const entry = termMap.get(termMatch.toLowerCase());
            const termId = entry ? entry.termId : 'vocab';
            return `<span class="vocab-token" data-term-id="${termId}">${termMatch}</span>`;
        });
    }

    function escapeHtml(string) {
        return String(string)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // Tooltip for Vocabulary
    const tooltip = document.getElementById('global-tooltip');
    // The card of a word tapped on a phone is a history layer too: Back closes it and nothing else
    const vocabSheetLayer = createModalLayer('vocab-sheet', null, () => {
        if (tooltip) tooltip.style.display = 'none';
    });

    function hideVocabTooltip() {
        vocabSheetLayer.close();
    }

    function showVocabTooltip(span, clientX, clientY, isTap = false) {
        const termId = span.dataset.termId;
        const g = data.glossary.find(item => item.id === termId);
        if (!g || !tooltip) return;

        const isMobile = window.innerWidth <= 768;
        const closeBtnHtml = isMobile || isTap ? `<button id="close-vocab-tooltip" aria-label="Cerrar" style="float:right; background:transparent; border:none; color:#94a3b8; font-size:16px; font-weight:700; cursor:pointer; padding:0 4px; line-height:1;">✕</button>` : '';

        tooltip.innerHTML = `
            ${closeBtnHtml}
            <div style="font-weight:700; color:var(--primary); font-size:14px;">${g.term_es} <span style="color:#fcd34d; font-size:12px;">[${g.phonetic}]</span></div>
            <div style="color:#fff; font-weight:600; margin:4px 0;">${g.translation_ru}</div>
            <div style="color:#94a3b8; font-size:11px; margin-bottom:6px;">${g.explanation_ru}</div>
            ${g.trap_warning ? `<div style="color:#fca5a5; font-size:10px; background:rgba(239,68,68,0.2); padding:4px 6px; border-radius:4px;">⚠️ ${g.trap_warning}</div>` : ''}
        `;
        tooltip.style.display = 'block';

        if (isMobile) {
            tooltip.classList.add('mobile-vocab-sheet');
            tooltip.style.left = '16px';
            tooltip.style.right = '16px';
            tooltip.style.bottom = '80px';
            tooltip.style.top = 'auto';
            tooltip.style.maxWidth = 'calc(100% - 32px)';
            tooltip.style.pointerEvents = 'auto';
            vocabSheetLayer.open();
        } else {
            tooltip.classList.remove('mobile-vocab-sheet');
            tooltip.style.right = 'auto';
            tooltip.style.bottom = 'auto';
            tooltip.style.maxWidth = '320px';
            tooltip.style.pointerEvents = isTap ? 'auto' : 'none';
            tooltip.style.left = Math.min(window.innerWidth - 340, (clientX || 20) + 10) + 'px';
            tooltip.style.top = ((clientY || 20) + 15) + 'px';
        }

        const closeBtn = document.getElementById('close-vocab-tooltip');
        if (closeBtn) {
            closeBtn.onclick = (e) => {
                e.stopPropagation();
                hideVocabTooltip();
            };
        }

        if (window.telemetry) {
            window.telemetry.logEvent('vocabulary_lookup', {
                term_id: g.id,
                term_es: g.term_es,
                translation_ru: g.translation_ru
            });
        }
    }

    let globalVocabDismissInstalled = false;
    function installGlobalVocabDismiss() {
        if (globalVocabDismissInstalled) return;
        globalVocabDismissInstalled = true;
        document.addEventListener('click', (e) => {
            if (tooltip && tooltip.style.display === 'block') {
                if (!tooltip.contains(e.target) && !e.target.closest('.vocab-token')) {
                    hideVocabTooltip();
                }
            }
        });
    }

    function attachVocabListeners() {
        installGlobalVocabDismiss();
        document.querySelectorAll('.vocab-token').forEach(span => {
            if (span._vocabListenersAttached) return;
            span._vocabListenersAttached = true;

            span.addEventListener('mouseenter', (e) => {
                if (window.innerWidth > 768) {
                    showVocabTooltip(span, e.clientX, e.clientY, false);
                }
            });

            span.addEventListener('mouseleave', () => {
                if (window.innerWidth > 768 && tooltip && !tooltip.classList.contains('mobile-vocab-sheet')) {
                    hideVocabTooltip();
                }
            });

            // Tap/Click for mobile touch & accessible desktop click
            span.addEventListener('click', (e) => {
                e.stopPropagation();
                showVocabTooltip(span, e.clientX, e.clientY, true);
            });
        });
    }

    // =========================================================
    // INTENTION-GATED PEEK TRANSLATION CONTROLLER (Req 1)
    // =========================================================
    let globalPeekDismissInstalled = false;
    function installGlobalPeekDismiss() {
        if (globalPeekDismissInstalled) return;
        globalPeekDismissInstalled = true;
        document.addEventListener('click', (e) => {
            const pinnedBadges = document.querySelectorAll('.translation-peek-badge.pinned');
            pinnedBadges.forEach(b => {
                const targetBox = b._targetBox;
                if (!b.contains(e.target) && (!targetBox || !targetBox.contains(e.target))) {
                    if (b._endPeek) b._endPeek(true, 'document:click:outside');
                }
            });
        });
    }

    function attachPeekTranslationListeners() {
        installGlobalPeekDismiss();
        const badges = document.querySelectorAll('.translation-peek-badge');

        badges.forEach(badge => {
            if (badge._peekListenersAttached) return;
            badge._peekListenersAttached = true;

            let peekStartTime = 0;
            let isPinned = false;

            // Robust targetBox lookup
            let targetBox = null;
            if (badge.dataset.targetId) {
                targetBox = document.getElementById(badge.dataset.targetId);
            }
            if (!targetBox && badge.nextElementSibling && badge.nextElementSibling.classList.contains('translation-peek-box')) {
                targetBox = badge.nextElementSibling;
            }
            if (!targetBox && badge.parentElement && badge.parentElement.nextElementSibling && badge.parentElement.nextElementSibling.classList.contains('translation-peek-box')) {
                targetBox = badge.parentElement.nextElementSibling;
            }
            if (!targetBox) {
                const parentContainer = badge.closest('.option-btn, .quiz-explanation, .quiz-card, div');
                if (parentContainer) {
                    targetBox = parentContainer.querySelector('.translation-peek-box');
                }
            }

            badge._targetBox = targetBox;

            const startPeek = (pin = false) => {
                if (peekStartTime === 0) {
                    peekStartTime = Date.now();
                }
                const qId = badge.dataset.questionId;
                const targetType = badge.dataset.targetType || 'unknown';
                if (qId && qId !== 'general' && targetType !== 'explanation' && !isInlineReaderPeek(badge)) {
                    if (!activeQuestionPeekState.activePeeks.has(badge)) {
                        activeQuestionPeekState.activePeeks.set(badge, {
                            questionId: qId,
                            targetType,
                            startTime: peekStartTime
                        });
                    }
                }
                badge.classList.add('active-hold');
                if (pin) {
                    isPinned = true;
                    badge.classList.add('pinned');
                    badge.setAttribute('aria-pressed', 'true');
                }
                if (targetBox) {
                    if (!targetBox.dataset.hasRichContent && badge.dataset.peekText) {
                        targetBox.innerHTML = `🇷🇺 ${badge.dataset.peekText}${isPinned ? ' <span class="trans-pin-indicator" title="Перевод закреплен. Кликните для скрытия">📌</span>' : ''}`;
                    }
                    targetBox.classList.add('revealed');
                    if (isPinned) targetBox.classList.add('pinned');
                }
            };

            const endPeek = (force = false, reason = '') => {
                if (!force && isPinned) return;
                isPinned = false;
                badge.classList.remove('pinned');
                badge.removeAttribute('aria-pressed');
                activeQuestionPeekState.activePeeks.delete(badge);
                if (peekStartTime === 0) return;
                const dwellMs = Date.now() - peekStartTime;
                peekStartTime = 0;
                badge.classList.remove('active-hold');
                if (targetBox) {
                    targetBox.classList.remove('revealed');
                    targetBox.classList.remove('pinned');
                }

                // Log if intentional hold (>= 250ms) and flag active question as peeked
                if (dwellMs >= 250) {
                    const qId = badge.dataset.questionId || 'general';
                    const targetType = badge.dataset.targetType || 'unknown';
                    if (qId !== 'general' && targetType !== 'explanation' && !isInlineReaderPeek(badge)) {
                        activeQuestionPeekState.peekedQuestionIds.add(qId);
                    }
                    if (!isInlineReaderPeek(badge)) recordExamAttemptPeek(qId);
                    if (window.telemetry) {
                        window.telemetry.logEvent('translation_peek', {
                            question_id: qId,
                            target: targetType,
                            dwell_ms: dwellMs,
                            snippet: (badge.dataset.peekText || '').slice(0, 60)
                        });
                    }
                }
            };

            badge._endPeek = endPeek;
            badge._isPinned = () => isPinned;

            // Hover interactions
            badge.addEventListener('mouseenter', () => startPeek(isPinned));
            badge.addEventListener('mouseleave', (e) => {
                if (e.relatedTarget && (
                    badge.contains(e.relatedTarget) || 
                    e.relatedTarget === targetBox || 
                    (targetBox && targetBox.contains(e.relatedTarget))
                )) {
                    return;
                }
                endPeek(false, 'badge:mouseleave');
            });

            if (targetBox) {
                targetBox.addEventListener('mouseleave', (e) => {
                    if (e.relatedTarget === badge || (badge && badge.contains(e.relatedTarget))) {
                        return;
                    }
                    endPeek(false, 'targetBox:mouseleave');
                });

                targetBox.addEventListener('click', (e) => {
                    const selection = window.getSelection();
                    if (selection && selection.toString().trim().length > 0) {
                        return;
                    }
                    e.stopPropagation();
                    endPeek(true, 'targetBox:click:dismiss');
                });
            }

            // Mouse hold & click-to-pin
            badge.addEventListener('mousedown', (e) => {
                e.stopPropagation();
                startPeek(isPinned);
            });
            badge.addEventListener('mouseup', (e) => {
                e.stopPropagation();
                if (!badge.matches(':hover') && !isPinned) {
                    endPeek(false, 'mouseup');
                }
            });
            badge.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                if (isPinned) {
                    endPeek(true, 'badge:click:unpin');
                } else {
                    // Close any other currently pinned badges first
                    document.querySelectorAll('.translation-peek-badge.pinned').forEach(otherBadge => {
                        if (otherBadge !== badge && otherBadge._endPeek) {
                            otherBadge._endPeek(true, 'switch-pinned');
                        }
                    });
                    startPeek(true);
                }
            });

            // Touch support for mobile devices
            badge.addEventListener('touchstart', (e) => {
                e.stopPropagation();
                startPeek(isPinned);
            }, { passive: true });

            badge.addEventListener('touchend', (e) => {
                e.stopPropagation();
                if (!isPinned && peekStartTime > 0) {
                    const elapsed = Date.now() - peekStartTime;
                    if (elapsed >= 250) {
                        endPeek(false, 'touchend:hold');
                    }
                }
            });

            badge.addEventListener('touchcancel', () => {
                if (!isPinned) {
                    endPeek(false, 'touchcancel');
                }
            });
        });
    }

    // =========================================================
    // 2. QUIZ ENGINE - DGT EXAM, TICKETS & STREAM INFINITO
    // =========================================================

    function renderStreamQuiz(container) {
        if (!streamEngine) {
            streamEngine = new StreamEngine();
            window.streamEngine = streamEngine;
        }
        if (!state.streamCurrentQuestion) {
            selectNextStreamQuestion();
        }

        const q = state.streamCurrentQuestion;
        const summary = streamEngine.getSummaryStats();
        const isAnswered = state.streamAnswerState && state.streamAnswerState.questionId === q.id;
        const activeTopic = data.topics && data.topics.find(t => t.id === q.topic_id);
        const serveInfo = state.streamCurrentServeInfo || {};
        const optionOrder = getShuffledOptionOrder(`stream:${state.streamViewSeq}:${q.id}`, (q.options_es || []).length);

        container.innerHTML = `
            ${practiceRunnerBarHtml('stream')}

            <!-- Stream Mode HUD -->
            <div class="stream-hud">
                <div class="stream-hud-left">
                    <span class="stream-streak-badge">
                        🔥 Racha: <strong>${summary.currentStreak}</strong>
                    </span>
                    <span class="stream-progress-pill">
                        📚 ${summary.seenCount} / 532 (${summary.coveragePercent}%)
                    </span>
                    <span class="stream-progress-pill">
                        🎯 ${summary.overallAccuracy}% precisión
                    </span>
                    <span class="stream-progress-pill" style="border-color:rgba(56, 189, 248, 0.4); color:var(--primary); font-weight:700;">
                        ${activeTopic ? `${activeTopic.icon || '🚗'} Tema ${activeTopic.id}: ${activeTopic.title_es}` : 'Examen tipo DGT'}
                    </span>
                </div>
                <div>
                    <button class="btn-secondary btn-sm" id="btn-open-stream-stats" style="font-weight:700;">
                        📊 Radar de Temas y Estadísticas
                    </button>
                </div>
            </div>

            <!-- Stream Question Card -->
            <div class="quiz-card stream-card">
                <div class="quiz-header">
                    <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
                        <span class="qmh-badge" style="background:rgba(56,189,248,0.2); color:var(--primary); font-size:12px;">
                            ⚡ MODO STREAM INFINITO
                        </span>
                        ${q.statement_id ? `<span class="statement-badge" title="Стейтмент RGC: ${q.statement_id}">📜 ${q.statement_id}</span>` : ''}
                        <span style="font-size:11px; background:#0284c7; color:#fff; padding:2px 8px; border-radius:10px;">
                            ${activeTopic ? `Tema ${activeTopic.id}: ${activeTopic.title_es}` : 'Examen tipo DGT'}
                        </span>
                        ${q.is_trap ? '<span style="font-size:11px; background:#e11d48; color:#fff; padding:2px 8px; border-radius:10px;">⚠️ Trampa DGT</span>' : ''}
                        ${serveInfo.isCleanReview ? '<span class="stream-clean-review-badge">🇪🇸 Repasar sin traducción</span>' : ''}
                        ${!serveInfo.isCleanReview && serveInfo.isDueError ? '<span class="stream-due-error-badge">🔁 Repaso de fallo</span>' : ''}
                    </div>
                    <div style="font-size:12px; color:var(--text-muted); font-weight:600;">
                        Respondidas en sesión: <strong>${summary.sessionAnswered}</strong>
                    </div>
                </div>

                <div class="quiz-body-layout">
                    ${q.img ? `<div class="quiz-img-container"><img src="${q.img}" alt="Pregunta DGT" onerror="this.parentElement.style.display='none';"></div>` : ''}
                    <div class="quiz-text-container">
                        <div class="quiz-question-es">
                            ${tokenizeText(q.question_es)}
                            <button class="translation-peek-badge" data-question-id="${q.id}" data-target-type="question" data-target-id="stream-q-trans" data-peek-text="${escapeHtml(q.question_ru)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                <span class="flag-icon">🇷🇺</span> Удерживайте перевод
                            </button>
                        </div>
                        <div class="translation-peek-box" id="stream-q-trans"></div>
                    </div>
                </div>

                <!-- Options (shuffled display order mapped back to canonical indices) -->
                <div class="quiz-options">
                    ${optionOrder.map((canonicalIdx, displayIdx) => {
                        const opt = q.options_es[canonicalIdx];
                        let btnClass = 'option-btn';
                        if (isAnswered) {
                            if (canonicalIdx === q.correct_index) btnClass += ' correct';
                            else if (canonicalIdx === state.streamAnswerState.pickedIndex) btnClass += ' wrong';
                        }
                        const optRu = q.options_ru && q.options_ru[canonicalIdx] ? q.options_ru[canonicalIdx] : '';
                        const optTransId = `stream-opt-trans-${q.id}-${displayIdx}`;
                        return `
                            <button class="${btnClass}" data-stream-idx="${canonicalIdx}" data-display-idx="${displayIdx}" ${isAnswered ? 'aria-disabled="true"' : ''}>
                                <div class="opt-row">
                                    <div class="opt-es">${String.fromCharCode(65 + displayIdx)}) ${opt}</div>
                                    <span class="translation-peek-badge" data-question-id="${q.id}" data-target-type="option_${canonicalIdx}" data-target-id="${optTransId}" data-peek-text="${escapeHtml(optRu)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                        <span class="flag-icon">🇷🇺</span>
                                    </span>
                                </div>
                                <div class="translation-peek-box" id="${optTransId}"></div>
                            </button>
                        `;
                    }).join('')}
                </div>

                <!-- Feedback Explanation Box -->
                <div id="quiz-feedback-box" class="quiz-explanation" style="${isAnswered ? 'display:block;' : 'display:none;'} border-left-color:${isAnswered ? (state.streamAnswerState.isCorrect ? 'var(--success)' : 'var(--danger)') : 'var(--accent)'};">
                    ${isAnswered ? `
                        <strong style="color:${state.streamAnswerState.isCorrect ? 'var(--success)' : 'var(--danger)'}; font-size:14px;">
                            ${state.streamAnswerState.isCorrect
                                ? (state.streamAnswerState.usedPeek ? '¡Correcto! (+20 XP)' : '¡Correcto! (+30 XP · Sin traducción 🇪🇸)')
                                : '¡Error en la respuesta!'}
                        </strong>
                        ${state.streamAnswerState.isCorrect && state.streamAnswerState.usedPeek ? `
                            <div>
                                <span class="stream-peeked-requeue-badge">🇪🇸 Con traducción · Volverá para repasar sin traducción</span>
                            </div>
                        ` : ''}
                        ${state.streamAnswerState.wasCleanReviewCleared ? `
                            <div>
                                <span class="stream-recovery-badge">🇪🇸 ¡Superado sin traducción!</span>
                            </div>
                        ` : ''}
                        ${state.streamAnswerState.isErrorConquered ? `
                            <div>
                                <span class="stream-recovery-badge">🎉 ¡Error superado! Has respondido correctamente a un fallo anterior.</span>
                            </div>
                        ` : ''}
                        <p style="margin-top:6px; color:#e2e8f0; font-size:13px;">${q.explanation_es || ''}</p>
                        ${q.explanation_ru ? `
                            <div style="margin-top:8px;">
                                <span class="translation-peek-badge" data-question-id="${q.id}" data-target-type="explanation" data-target-id="stream-expl-trans" data-peek-text="${escapeHtml(q.explanation_ru)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                    <span class="flag-icon">🇷🇺</span> Удерживайте перевод пояснения
                                </span>
                                <div class="translation-peek-box" id="stream-expl-trans"></div>
                            </div>
                        ` : ''}
                        ${q.trap_warning ? `<p style="font-size:12px; color:#fde047; margin-top:8px;"><strong>⚠️ Pauta DGT:</strong> ${q.trap_warning}</p>` : ''}
                        ${renderSimulatorLinkHtml(q.statement_id)}
                        ${q.linguistic_focus ? `
                            <div class="linguistic-focus-box">
                                <div class="lfb-header">🔬 Análisis Lingüístico y Deóntico (Norma ${q.statement_id || ''})</div>
                                <div class="lfb-text">${q.linguistic_focus}</div>
                                ${q.vocabulary_hints && q.vocabulary_hints.length > 0 ? `
                                    <div class="lfb-vocab-list">
                                        ${q.vocabulary_hints.map(v => `<span class="vocab-hint-chip"><strong>${v.word}:</strong> ${v.ru}</span>`).join('')}
                                    </div>
                                ` : ''}
                            </div>
                        ` : ''}
                    ` : ''}
                </div>

                ${isAnswered ? `
                    <div class="stream-next-bar">
                        <button class="stream-next-btn" id="btn-stream-next">
                            Siguiente Pregunta ➔
                            <span class="stream-key-hint">Enter ↵</span>
                        </button>
                    </div>
                ` : ''}
            </div>
        `;

        attachVocabListeners();
        attachPeekTranslationListeners();

        // Wire stats button
        const btnStats = document.getElementById('btn-open-stream-stats');
        if (btnStats) btnStats.onclick = () => openStreamStatsModal();
        wirePracticeRunnerBar(container);

        // Wire option buttons
        const optBtns = container.querySelectorAll('.option-btn');
        optBtns.forEach(btn => {
            btn.onclick = (e) => {
                if (e.target.closest('.translation-peek-badge') || e.target.closest('.translation-peek-box')) return;
                if (state.streamAnswerState && state.streamAnswerState.questionId === q.id) return;

                const pickedIndex = parseInt(btn.dataset.streamIdx, 10);
                const displayPick = parseInt(btn.dataset.displayIdx, 10);
                const usedPeek = consumeQuestionPeekState(q.id);
                const isCorrect = pickedIndex === q.correct_index;
                const recordRes = streamEngine.recordAnswer(q.id, isCorrect, {
                    source: 'stream',
                    usedPeek
                });
                const xpAwarded = isCorrect ? (usedPeek ? 20 : 30) : 0;

                state.streamAnswerState = {
                    questionId: q.id,
                    pickedIndex,
                    isCorrect,
                    isErrorConquered: recordRes.isErrorConquered,
                    wasCleanReviewCleared: recordRes.wasCleanReviewCleared,
                    usedPeek,
                    xpAwarded
                };

                if (isCorrect) {
                    addXp(xpAwarded, usedPeek ? `Modo Flujo: ${q.id}` : `Modo Flujo sin traducción: ${q.id}`);
                } else {
                    updateHeaderStats();
                }

                if (window.telemetry) {
                    window.telemetry.logEvent('stream_answer', {
                        question_id: q.id,
                        statement_id: q.statement_id || null,
                        topic_id: q.topic_id,
                        user_pick: pickedIndex,
                        correct_index: q.correct_index,
                        display_pick: displayPick,
                        option_order: optionOrder,
                        used_peek: usedPeek,
                        xp_awarded: xpAwarded,
                        is_correct: isCorrect,
                        is_error_conquered: recordRes.isErrorConquered,
                        current_streak: recordRes.streak
                    });
                }

                renderQuiz();
            };
        });

        // Wire next button
        const nextBtn = document.getElementById('btn-stream-next');
        if (nextBtn) {
            nextBtn.onclick = () => {
                state.streamAnswerState = null;
                selectNextStreamQuestion();
                renderQuiz();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            };
        }
    }

    function renderMistakesDrill(container) {
        if (!streamEngine) {
            streamEngine = new StreamEngine();
            window.streamEngine = streamEngine;
        }
        if (!state.mistakesSession) {
            const pendingItems = streamEngine.getPendingFailedQuestions({ includeRecovering: true });
            state.mistakesSession = {
                queue: pendingItems,
                index: 0,
                answerState: null,
                recoveredCount: 0,
                attemptedCount: 0,
                sessionXp: 0,
                totalInitial: pendingItems.length,
                completed: false
            };
        }

        const sess = state.mistakesSession;
        const total = sess.queue.length;

        // Empty state: 0 pending or recovering errors across all 14 topics
        if (total === 0) {
            container.innerHTML = `
                ${practiceRunnerBarHtml('mistakes')}
                <div class="quiz-card mistakes-empty-card" id="mistakes-empty-state">
                    <div class="mistakes-empty-icon">🎉</div>
                    <h3>¡Cero fallos pendientes!</h3>
                    <p>
                        No tienes errores pendientes ni en recuperación en ninguno de los 14 temas del Permiso B.
                        ¡Excelente precisión! Sigue entrenando para consolidar tu dominio.
                    </p>
                    <div class="mistakes-empty-actions">
                        <button class="btn-primary" id="btn-mistakes-empty-stream">⚡ Ir a Stream Infinito</button>
                        <button class="btn-secondary" id="btn-mistakes-empty-cifras">🔢 Practicar Cifras y Plazos</button>
                    </div>
                </div>
            `;
            const btnStream = document.getElementById('btn-mistakes-empty-stream');
            if (btnStream) btnStream.onclick = () => switchToStreamMode();
            const btnCifras = document.getElementById('btn-mistakes-empty-cifras');
            if (btnCifras) btnCifras.onclick = () => switchToCifrasBlitz('all');
            wirePracticeRunnerBar(container);
            return;
        }

        // End-of-drill summary screen
        if (sess.completed || sess.index >= total) {
            const remainingNow = streamEngine.getPendingFailedQuestions({ includeRecovering: true });
            const unresolvedNow = remainingNow.filter(i => i.reviewStep === 0).length;
            const pct = total > 0 ? Math.round((sess.recoveredCount / total) * 100) : 100;
            container.innerHTML = `
                ${practiceRunnerBarHtml('mistakes')}
                <div class="quiz-card mistakes-summary-card" id="mistakes-summary">
                    <div style="font-size:48px; margin-bottom:10px;">${unresolvedNow === 0 ? '🏆' : '💪'}</div>
                    <h2 style="color:${unresolvedNow === 0 ? 'var(--success)' : '#fbbf24'}; margin-bottom:6px;">
                        ${unresolvedNow === 0 ? '¡Ronda de Fallos Superada!' : 'Ronda de Mis Fallos Completada'}
                    </h2>
                    <p style="color:var(--text-muted); font-size:14px; margin-bottom:20px;">
                        Has repasado ${sess.attemptedCount} errores de todos los temas (Temas 0–13).
                    </p>
                    <div class="blitz-score-grid">
                        <div class="metric-card">
                            <div class="metric-value" style="color:var(--success);">${sess.recoveredCount}/${total}</div>
                            <div class="metric-label">Superados (${pct}%)</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-value" style="color:${unresolvedNow > 0 ? 'var(--danger)' : 'var(--success)'};">${unresolvedNow}</div>
                            <div class="metric-label">Fallos sin superar</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-value" style="color:#fbbf24;">+${sess.sessionXp} XP</div>
                            <div class="metric-label">XP ganado</div>
                        </div>
                    </div>
                    <div class="mistakes-empty-actions" style="margin-top:20px;">
                        ${remainingNow.length > 0 ? `<button class="btn-primary" id="btn-mistakes-retry-remaining">🔁 Repasar pendientes (${remainingNow.length})</button>` : ''}
                        <button class="btn-secondary" id="btn-mistakes-to-stream">⚡ Ir a Stream Infinito</button>
                        <button class="btn-secondary" id="btn-mistakes-to-cifras">🔢 Cifras y Plazos</button>
                    </div>
                </div>
            `;
            const retryBtn = document.getElementById('btn-mistakes-retry-remaining');
            if (retryBtn) retryBtn.onclick = () => switchToMistakesDrill();
            const toStream = document.getElementById('btn-mistakes-to-stream');
            if (toStream) toStream.onclick = () => switchToStreamMode();
            const toCifras = document.getElementById('btn-mistakes-to-cifras');
            if (toCifras) toCifras.onclick = () => switchToCifrasBlitz('all');
            wirePracticeRunnerBar(container);
            return;
        }

        const item = sess.queue[sess.index];
        const q = item.question;
        const activeTopic = data.topics && data.topics.find(t => t.id === item.topicId);
        const isAnswered = Boolean(sess.answerState && sess.answerState.questionId === q.id);
        const ans = isAnswered ? sess.answerState : null;
        const optionOrder = getShuffledOptionOrder(`mistakes:${state.mistakesViewSeq}:${sess.index}:${q.id}`, (q.options_es || []).length);

        const stepBadgeHtml = item.reviewStep === 0
            ? `<span class="mistakes-step-badge step-0">🔴 Fallo sin superar (${item.wrongCount}×)</span>`
            : `<span class="mistakes-step-badge step-${item.reviewStep}">🟡 Recuperación Paso ${item.reviewStep}/2</span>`;

        const unresolvedCount = sess.queue.filter(i => i.reviewStep === 0).length;
        const recoveringCount = total - unresolvedCount;

        container.innerHTML = `
            ${practiceRunnerBarHtml('mistakes')}
            <div class="mistakes-hud">
                <div class="stream-hud-left">
                    <span class="mistakes-progress-pill">
                        ⚠️ Fallo <strong>${sess.index + 1} / ${total}</strong>
                    </span>
                    <span class="stream-progress-pill">
                        🔴 ${unresolvedCount} sin superar · 🟡 ${recoveringCount} recuperación
                    </span>
                    <span class="stream-progress-pill" style="border-color:rgba(16,185,129,0.4); color:#34d399; font-weight:700;">
                        🎉 Superados: ${sess.recoveredCount}
                    </span>
                </div>
                <div>
                    <span class="stream-progress-pill" style="border-color:rgba(56,189,248,0.4); color:var(--primary); font-weight:700;">
                        ${activeTopic ? `${activeTopic.icon || '🚗'} Tema ${activeTopic.id}: ${activeTopic.title_es}` : `Tema ${item.topicId}`}
                    </span>
                </div>
            </div>

            <div class="quiz-card mistakes-card">
                <div class="quiz-header">
                    <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
                        <span class="qmh-badge" style="background:rgba(239,68,68,0.2); border-color:rgba(239,68,68,0.45); color:#fca5a5;">
                            ⚠️ MIS FALLOS (TODOS LOS TEMAS)
                        </span>
                        ${stepBadgeHtml}
                        ${q.statement_id ? `<span class="statement-badge" title="Стейтмент RGC: ${q.statement_id}">📜 ${q.statement_id}</span>` : ''}
                        ${q.is_trap ? '<span style="font-size:11px; background:#e11d48; color:#fff; padding:2px 8px; border-radius:10px;">⚠️ Trampa DGT</span>' : ''}
                    </div>
                    <div style="font-size:12px; color:var(--text-muted); font-weight:600;">
                        Tema ${item.topicId}
                    </div>
                </div>

                <div class="quiz-body-layout">
                    ${q.img ? `<div class="quiz-img-container"><img src="${q.img}" alt="Pregunta DGT" onerror="this.parentElement.style.display='none';"></div>` : ''}
                    <div class="quiz-text-container">
                        <div class="quiz-question-es">
                            ${tokenizeText(q.question_es)}
                            <button class="translation-peek-badge" data-question-id="${q.id}" data-target-type="question" data-target-id="mistakes-q-trans" data-peek-text="${escapeHtml(q.question_ru)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                <span class="flag-icon">🇷🇺</span> Удерживайте перевод
                            </button>
                        </div>
                        <div class="translation-peek-box" id="mistakes-q-trans"></div>
                    </div>
                </div>

                <div class="quiz-options">
                    ${optionOrder.map((canonicalIdx, displayIdx) => {
                        const opt = q.options_es[canonicalIdx];
                        let btnClass = 'option-btn';
                        if (isAnswered) {
                            if (canonicalIdx === q.correct_index) btnClass += ' correct';
                            else if (canonicalIdx === ans.pickedIndex) btnClass += ' wrong';
                        }
                        const optRu = q.options_ru && q.options_ru[canonicalIdx] ? q.options_ru[canonicalIdx] : '';
                        const optTransId = `mistakes-opt-trans-${q.id}-${displayIdx}`;
                        return `
                            <button class="${btnClass}" data-mistakes-idx="${canonicalIdx}" data-display-idx="${displayIdx}" ${isAnswered ? 'aria-disabled="true"' : ''}>
                                <div class="opt-row">
                                    <div class="opt-es">${String.fromCharCode(65 + displayIdx)}) ${opt}</div>
                                    <span class="translation-peek-badge" data-question-id="${q.id}" data-target-type="option_${canonicalIdx}" data-target-id="${optTransId}" data-peek-text="${escapeHtml(optRu)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                        <span class="flag-icon">🇷🇺</span>
                                    </span>
                                </div>
                                <div class="translation-peek-box" id="${optTransId}"></div>
                            </button>
                        `;
                    }).join('')}
                </div>

                <div id="quiz-feedback-box" class="quiz-explanation" style="${isAnswered ? 'display:block;' : 'display:none;'} border-left-color:${isAnswered ? (ans.isCorrect ? 'var(--success)' : 'var(--danger)') : 'var(--accent)'};">
                    ${isAnswered ? `
                        <strong style="color:${ans.isCorrect ? 'var(--success)' : 'var(--danger)'}; font-size:14px;">
                            ${ans.isCorrect
                                ? (ans.usedPeek ? `¡Correcto! (+${ans.xpAwarded} XP)` : `¡Correcto! (+${ans.xpAwarded} XP · Sin traducción 🇪🇸)`)
                                : '¡Error de nuevo! Seguirá en tu cola de fallos.'}
                        </strong>
                        ${ans.isCorrect ? `
                            <div>
                                <span class="stream-recovery-badge">🎉 ¡Error superado! ${ans.isErrorConquered ? 'Pasa a recuperación programada (+24h).' : 'Refuerzo de recuperación registrado (la revisión programada seguirá su calendario).'}</span>
                                ${ans.usedPeek ? `<span class="stream-peeked-requeue-badge">🇪🇸 Volverá para repasar sin traducción 🇷🇺</span>` : ''}
                            </div>
                        ` : ''}
                        <p style="margin-top:6px; color:#e2e8f0; font-size:13px;">${q.explanation_es || ''}</p>
                        ${q.explanation_ru ? `
                            <div style="margin-top:8px;">
                                <span class="translation-peek-badge" data-question-id="${q.id}" data-target-type="explanation" data-target-id="mistakes-expl-trans" data-peek-text="${escapeHtml(q.explanation_ru)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                    <span class="flag-icon">🇷🇺</span> Удерживайте перевод пояснения
                                </span>
                                <div class="translation-peek-box" id="mistakes-expl-trans"></div>
                            </div>
                        ` : ''}
                        ${q.trap_warning ? `<p style="font-size:12px; color:#fde047; margin-top:8px;"><strong>⚠️ Pauta DGT:</strong> ${q.trap_warning}</p>` : ''}
                        ${q.linguistic_focus ? `
                            <div class="linguistic-focus-box">
                                <div class="lfb-header">🔬 Análisis Lingüístico y Deóntico (Norma ${q.statement_id || ''})</div>
                                <div class="lfb-text">${q.linguistic_focus}</div>
                            </div>
                        ` : ''}
                    ` : ''}
                </div>

                ${isAnswered ? `
                    <div class="stream-next-bar">
                        <button class="stream-next-btn" id="btn-mistakes-next">
                            ${sess.index < total - 1 ? 'Siguiente Fallo ➔' : 'Ver Resumen 🏆'}
                            <span class="stream-key-hint">Enter ↵</span>
                        </button>
                    </div>
                ` : ''}
            </div>
        `;

        attachVocabListeners();
        attachPeekTranslationListeners();
        wirePracticeRunnerBar(container);

        const optBtns = container.querySelectorAll('.option-btn');
        optBtns.forEach(btn => {
            btn.onclick = (e) => {
                if (e.target.closest('.translation-peek-badge') || e.target.closest('.translation-peek-box')) return;
                if (sess.answerState && sess.answerState.questionId === q.id) return;

                const pickedIndex = parseInt(btn.dataset.mistakesIdx, 10);
                const displayPick = parseInt(btn.dataset.displayIdx, 10);
                const usedPeek = consumeQuestionPeekState(q.id);
                const isCorrect = pickedIndex === q.correct_index;

                const recordRes = streamEngine.recordAnswer(q.id, isCorrect, {
                    source: 'mistakes_drill',
                    usedPeek
                });
                const xpAwarded = isCorrect ? (usedPeek ? 15 : 25) : 0;

                sess.attemptedCount += 1;
                if (isCorrect) {
                    sess.recoveredCount += 1;
                    sess.sessionXp += xpAwarded;
                    addXp(xpAwarded, `Mis Fallos: ${q.id}`);
                } else {
                    updateHeaderStats();
                }

                sess.answerState = {
                    questionId: q.id,
                    pickedIndex,
                    isCorrect,
                    isErrorConquered: recordRes.isErrorConquered,
                    usedPeek,
                    xpAwarded
                };

                updateMistakesBadge();

                if (window.telemetry) {
                    window.telemetry.logEvent('quiz_answer', {
                        question_id: q.id,
                        statement_id: q.statement_id || null,
                        tema_id: item.topicId,
                        topic_id: item.topicId,
                        user_pick: pickedIndex,
                        correct_index: q.correct_index,
                        display_pick: displayPick,
                        option_order: optionOrder,
                        used_peek: usedPeek,
                        xp_awarded: xpAwarded,
                        is_correct: isCorrect,
                        is_error_conquered: recordRes.isErrorConquered,
                        mode: 'mistakes_drill'
                    });
                }

                renderQuiz();
            };
        });

        const nextBtn = document.getElementById('btn-mistakes-next');
        if (nextBtn) {
            nextBtn.onclick = () => {
                sess.answerState = null;
                if (sess.index < total - 1) {
                    sess.index += 1;
                    clearQuestionPeekState(sess.queue[sess.index].question.id);
                } else {
                    sess.completed = true;
                }
                renderQuiz();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            };
        }
    }

    function renderCifrasScorecard(container) {
        const sess = state.cifrasSession;
        const total = sess.questions.length;
        const elapsedSec = Math.max(1, Math.round(((sess.finishedAtMs || Date.now()) - sess.startedAtMs) / 1000));
        const paceSec = total > 0 ? (elapsedSec / total).toFixed(1) : '0.0';
        const pct = total > 0 ? Math.round((sess.correctCount / total) * 100) : 0;
        const filterObj = CIFRAS_FILTERS.find(f => f.key === sess.filterKey) || CIFRAS_FILTERS[0];
        const pendingErrorsNow = streamEngine ? streamEngine.getPendingFailedQuestions({ includeRecovering: true }).length : 0;

        const filterPillsHtml = CIFRAS_FILTERS.map(f => `
            <button class="cifras-filter-pill ${sess.filterKey === f.key ? 'active' : ''}" data-cifras-filter="${f.key}">
                ${f.label}
            </button>
        `).join('');

        container.innerHTML = `
            ${practiceRunnerBarHtml('cifras')}
            <div class="cifras-filter-bar">${filterPillsHtml}</div>

            <div class="quiz-card cifras-scorecard" id="cifras-scorecard">
                <div style="font-size:50px; margin-bottom:10px;">${pct >= 85 ? '🏆' : (pct >= 65 ? '⚡' : '🔢')}</div>
                <div class="qmh-badge" style="margin-bottom:8px; background:rgba(245,158,11,0.2); border-color:rgba(245,158,11,0.45); color:#fbbf24;">
                    🔢 BLITZ COMPLETADO · ${filterObj.label}
                </div>
                <h2 style="color:#fff; margin:6px 0 4px; font-size:22px;">
                    ${pct >= 85 ? '¡Dominio de Cifras y Plazos!' : (pct >= 65 ? '¡Buen ritmo! Sigue afinando los datos' : 'Repasa las cifras clave y repite el Blitz')}
                </h2>
                <p style="color:var(--text-muted); font-size:13px; margin-bottom:20px;">
                    Tiempo total: <strong>${formatClock(elapsedSec)}</strong> ${sess.isOvertime ? '(por encima del objetivo 03:00)' : '(dentro del objetivo 03:00)'}
                </p>

                <div class="blitz-score-grid">
                    <div class="metric-card">
                        <div class="metric-value" style="color:var(--success);">${sess.correctCount}/${total}</div>
                        <div class="metric-label">Puntuación (${pct}%)</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value" style="color:#38bdf8;">${paceSec} s</div>
                        <div class="metric-label">Ritmo / pregunta</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value" style="color:#34d399;">${sess.cleanCorrectCount}/${total}</div>
                        <div class="metric-label">Limpias sin 🇷🇺</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value" style="color:#fbbf24;">+${sess.sessionXp} XP</div>
                        <div class="metric-label">XP ganado</div>
                    </div>
                </div>

                <div class="mistakes-empty-actions" style="margin-top:22px;">
                    <button class="btn-primary" id="btn-cifras-another">Otro Blitz ➔</button>
                    ${pendingErrorsNow > 0 ? `<button class="btn-secondary" id="btn-cifras-to-mistakes">⚠️ Repasar Mis Fallos (${pendingErrorsNow})</button>` : ''}
                    <button class="btn-secondary" id="btn-cifras-to-stream">⚡ Ir a Stream Infinito</button>
                </div>
            </div>
        `;

        container.querySelectorAll('.cifras-filter-pill').forEach(pill => {
            pill.onclick = () => switchToCifrasBlitz(pill.dataset.cifrasFilter);
        });
        wirePracticeRunnerBar(container);
        const anotherBtn = document.getElementById('btn-cifras-another');
        if (anotherBtn) anotherBtn.onclick = () => switchToCifrasBlitz(sess.filterKey);
        const toMistakes = document.getElementById('btn-cifras-to-mistakes');
        if (toMistakes) toMistakes.onclick = () => switchToMistakesDrill();
        const toStream = document.getElementById('btn-cifras-to-stream');
        if (toStream) toStream.onclick = () => switchToStreamMode();
    }

    function renderCifrasBlitz(container) {
        if (!state.cifrasSession) {
            switchToCifrasBlitz(state.cifrasFilter || 'all');
            return;
        }
        const sess = state.cifrasSession;
        const total = sess.questions.length;

        if (sess.completed || sess.index >= total) {
            clearCifrasTimer();
            renderCifrasScorecard(container);
            return;
        }

        const q = sess.questions[sess.index];
        const activeTopic = data.topics && data.topics.find(t => t.id === q.topic_id);
        const isAnswered = Boolean(sess.answerState && sess.answerState.questionId === q.id);
        const ans = isAnswered ? sess.answerState : null;
        const optionOrder = getShuffledOptionOrder(`cifras:${state.cifrasViewSeq}:${sess.index}:${q.id}`, (q.options_es || []).length);
        const timerPct = Math.max(0, Math.min(100, (sess.secondsRemaining / CIFRAS_BLITZ_SECONDS) * 100));

        const filterPillsHtml = CIFRAS_FILTERS.map(f => `
            <button class="cifras-filter-pill ${sess.filterKey === f.key ? 'active' : ''}" data-cifras-filter="${f.key}">
                ${f.label}
            </button>
        `).join('');

        const deonticBadgeHtml = q.deontic_class === 'excepcion'
            ? '<span class="cifras-deontic-badge cls-excepcion">🟢 Excepción RGC</span>'
            : '<span class="cifras-deontic-badge cls-dato">📊 Cifra / Dato DGT</span>';

        container.innerHTML = `
            ${practiceRunnerBarHtml('cifras')}
            <div class="cifras-filter-bar">${filterPillsHtml}</div>

            <div class="cifras-hud">
                <div class="stream-hud-left">
                    <span class="cifras-progress-pill">
                        🔢 Blitz <strong>${sess.index + 1} / ${total}</strong>
                    </span>
                    <span class="stream-progress-pill" style="color:#34d399; border-color:rgba(16,185,129,0.35);">
                        ✅ ${sess.correctCount} aciertos
                    </span>
                    <span class="stream-progress-pill" style="color:#fbbf24; border-color:rgba(245,158,11,0.35);">
                        ⚡ +${sess.sessionXp} XP
                    </span>
                </div>
                <div class="cifras-timer-wrap">
                    <span class="cifras-timer-pill ${sess.isOvertime ? 'timer-overtime' : (sess.secondsRemaining <= 30 ? 'timer-warn' : '')}" id="cifras-timer-display">
                        ${sess.isOvertime ? '⏱️ 00:00 · Tiempo extra' : `⏱️ ${formatClock(sess.secondsRemaining)}`}
                    </span>
                </div>
                <div class="cifras-timer-bar">
                    <div class="cifras-timer-bar-fill ${sess.isOvertime ? 'timer-overtime' : (sess.secondsRemaining <= 30 ? 'timer-warn' : '')}" id="cifras-timer-bar-fill" style="width:${timerPct}%;"></div>
                </div>
            </div>

            <div class="quiz-card cifras-card" data-deontic-class="${q.deontic_class}" data-topic-id="${q.topic_id}">
                <div class="quiz-header">
                    <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
                        <span class="qmh-badge" style="background:rgba(245,158,11,0.18); border-color:rgba(245,158,11,0.45); color:#fbbf24;">
                            🔢 CIFRAS Y PLAZOS DGT
                        </span>
                        ${deonticBadgeHtml}
                        ${q.statement_id ? `<span class="statement-badge" title="Norma RGC: ${q.statement_id}">📜 ${q.statement_id}</span>` : ''}
                        <span style="font-size:11px; background:#0284c7; color:#fff; padding:2px 8px; border-radius:10px;">
                            ${activeTopic ? `Tema ${activeTopic.id}: ${activeTopic.title_es}` : `Tema ${q.topic_id}`}
                        </span>
                    </div>
                    <div style="font-size:12px; color:var(--text-muted); font-weight:600;">
                        ${sess.index + 1} de ${total}
                    </div>
                </div>

                <div class="quiz-body-layout">
                    ${q.img ? `<div class="quiz-img-container"><img src="${q.img}" alt="Pregunta DGT" onerror="this.parentElement.style.display='none';"></div>` : ''}
                    <div class="quiz-text-container">
                        <div class="quiz-question-es">
                            ${tokenizeText(q.question_es)}
                            <button class="translation-peek-badge" data-question-id="${q.id}" data-target-type="question" data-target-id="cifras-q-trans" data-peek-text="${escapeHtml(q.question_ru)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                <span class="flag-icon">🇷🇺</span> Удерживайте перевод
                            </button>
                        </div>
                        <div class="translation-peek-box" id="cifras-q-trans"></div>
                    </div>
                </div>

                <div class="quiz-options">
                    ${optionOrder.map((canonicalIdx, displayIdx) => {
                        const opt = q.options_es[canonicalIdx];
                        let btnClass = 'option-btn';
                        if (isAnswered) {
                            if (canonicalIdx === q.correct_index) btnClass += ' correct';
                            else if (canonicalIdx === ans.pickedIndex) btnClass += ' wrong';
                        }
                        const optRu = q.options_ru && q.options_ru[canonicalIdx] ? q.options_ru[canonicalIdx] : '';
                        const optTransId = `cifras-opt-trans-${q.id}-${displayIdx}`;
                        return `
                            <button class="${btnClass}" data-cifras-idx="${canonicalIdx}" data-display-idx="${displayIdx}" ${isAnswered ? 'aria-disabled="true"' : ''}>
                                <div class="opt-row">
                                    <div class="opt-es">${String.fromCharCode(65 + displayIdx)}) ${opt}</div>
                                    <span class="translation-peek-badge" data-question-id="${q.id}" data-target-type="option_${canonicalIdx}" data-target-id="${optTransId}" data-peek-text="${escapeHtml(optRu)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                        <span class="flag-icon">🇷🇺</span>
                                    </span>
                                </div>
                                <div class="translation-peek-box" id="${optTransId}"></div>
                            </button>
                        `;
                    }).join('')}
                </div>

                <div id="quiz-feedback-box" class="quiz-explanation" style="${isAnswered ? 'display:block;' : 'display:none;'} border-left-color:${isAnswered ? (ans.isCorrect ? 'var(--success)' : 'var(--danger)') : 'var(--accent)'};">
                    ${isAnswered ? `
                        <strong style="color:${ans.isCorrect ? 'var(--success)' : 'var(--danger)'}; font-size:14px;">
                            ${ans.isCorrect
                                ? (ans.usedPeek ? `¡Correcto! (+${ans.xpAwarded} XP)` : `¡Correcto! (+${ans.xpAwarded} XP · Sin traducción 🇪🇸)`)
                                : '¡Fallo en dato/excepción DGT! Fíjate bien en la regla clave:'}
                        </strong>
                        ${q.trap_warning ? `
                            <div class="cifras-rule-highlight">
                                <strong>⚠️ Clave ${q.deontic_class === 'excepcion' ? 'Excepción' : 'Cifra'} DGT:</strong> ${q.trap_warning}
                            </div>
                        ` : ''}
                        <p style="margin-top:8px; color:#e2e8f0; font-size:13px;">${q.explanation_es || ''}</p>
                        ${q.explanation_ru ? `
                            <div style="margin-top:8px;">
                                <span class="translation-peek-badge" data-question-id="${q.id}" data-target-type="explanation" data-target-id="cifras-expl-trans" data-peek-text="${escapeHtml(q.explanation_ru)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                    <span class="flag-icon">🇷🇺</span> Удерживайте перевод пояснения
                                </span>
                                <div class="translation-peek-box" id="cifras-expl-trans"></div>
                            </div>
                        ` : ''}
                    ` : ''}
                </div>

                ${isAnswered ? `
                    <div class="stream-next-bar">
                        <button class="stream-next-btn" id="btn-cifras-next">
                            ${sess.index < total - 1 ? 'Siguiente Dato ➔' : 'Ver Scorecard 🏆'}
                            <span class="stream-key-hint">Enter ↵</span>
                        </button>
                    </div>
                ` : ''}
            </div>
        `;

        attachVocabListeners();
        attachPeekTranslationListeners();
        wirePracticeRunnerBar(container);

        // Wire filter pills
        container.querySelectorAll('.cifras-filter-pill').forEach(pill => {
            pill.onclick = () => {
                switchToCifrasBlitz(pill.dataset.cifrasFilter);
            };
        });

        // Wire option buttons
        const optBtns = container.querySelectorAll('.option-btn');
        optBtns.forEach(btn => {
            btn.onclick = (e) => {
                if (e.target.closest('.translation-peek-badge') || e.target.closest('.translation-peek-box')) return;
                if (sess.answerState && sess.answerState.questionId === q.id) return;

                const pickedIndex = parseInt(btn.dataset.cifrasIdx, 10);
                const displayPick = parseInt(btn.dataset.displayIdx, 10);
                const usedPeek = consumeQuestionPeekState(q.id);
                const isCorrect = pickedIndex === q.correct_index;

                if (streamEngine) {
                    streamEngine.recordAnswer(q.id, isCorrect, {
                        source: 'cifras_blitz',
                        usedPeek
                    });
                }

                const xpAwarded = isCorrect ? (usedPeek ? 15 : 20) : 0;
                if (!usedPeek) sess.cleanAnswersCount += 1;
                if (isCorrect) {
                    sess.correctCount += 1;
                    if (!usedPeek) sess.cleanCorrectCount += 1;
                    sess.sessionXp += xpAwarded;
                    addXp(xpAwarded, `Cifras Blitz: ${q.id}`, { showModal: false });
                } else {
                    updateHeaderStats();
                }

                sess.answers[q.id] = { pickedIndex, isCorrect, usedPeek };
                sess.answerState = { questionId: q.id, pickedIndex, isCorrect, usedPeek, xpAwarded };

                updateMistakesBadge();

                if (window.telemetry) {
                    window.telemetry.logEvent('quiz_answer', {
                        question_id: q.id,
                        statement_id: q.statement_id || null,
                        tema_id: q.topic_id,
                        topic_id: q.topic_id,
                        deontic_class: q.deontic_class,
                        cifras_filter: sess.filterKey,
                        user_pick: pickedIndex,
                        correct_index: q.correct_index,
                        display_pick: displayPick,
                        option_order: optionOrder,
                        used_peek: usedPeek,
                        xp_awarded: xpAwarded,
                        is_correct: isCorrect,
                        mode: 'cifras_blitz'
                    });
                }

                renderQuiz();
            };
        });

        // Wire next button
        const nextBtn = document.getElementById('btn-cifras-next');
        if (nextBtn) {
            nextBtn.onclick = () => {
                sess.answerState = null;
                if (sess.index < total - 1) {
                    sess.index += 1;
                    clearQuestionPeekState(sess.questions[sess.index].id);
                } else {
                    clearCifrasTimer();
                    sess.completed = true;
                    sess.finishedAtMs = Date.now();
                }
                renderQuiz();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            };
        }
    }

    function renderQuiz() {
        const container = document.getElementById('quiz-container');
        if (!container) return;
        reconcileMissionLayer();

        if (state.quizMode === 'mission') {
            renderDailyMissionQuiz(container);
            return;
        }

        if (state.quizMode === 'stream') {
            renderStreamQuiz(container);
            return;
        }
        if (state.quizMode === 'mistakes') {
            renderMistakesDrill(container);
            return;
        }
        if (state.quizMode === 'cifras') {
            renderCifrasBlitz(container);
            return;
        }

        const currentQuestions = getCurrentQuizQuestions();
        const totalQuestions = currentQuestions.length;
        const activeTopic = state.quizMode === 'topic' ? (data.topics && data.topics.find(t => t.id === state.activeTopicQuizId)) : null;

        // Live unseen count for current topic sprint controls
        const topicMeta = state.quizMode === 'topic' && state.activeTopicQuizId !== null
            ? (state.topicQuizMeta || buildTopicSprintQuestions(state.activeTopicQuizId, { limit: state.topicQuizLimit, onlyNew: state.topicQuizOnlyNew }))
            : null;
        const sprintLabel = state.topicQuizLimit === 10
            ? '⚡ Sprint 10'
            : (state.topicQuizLimit === 20 ? '📋 Medio 20' : '🎓 Completo 38');

        // Practice runner bar: only a topic test runs inside the Examen tab as a "guest"
        const runnerBarHtml = state.quizMode === 'topic'
            ? practiceRunnerBarHtml('topic', `🎯 Test por Tema${sprintLabel ? ` · ${sprintLabel}` : ''}`)
            : '';

        // Exam / Topic Test header
        const modeHeaderHtml = `
            ${runnerBarHtml}
            <div class="quiz-mode-header">
                <div class="qmh-info">
                    <span class="qmh-badge">
                        ${state.quizMode === 'topic'
                            ? `🎯 Test por Tema: Tema ${state.activeTopicQuizId}`
                            : (state.examVariant === 'simulacro_real' ? '🎯 Simulacro Real DGT (30 min · sin 🇷🇺)' : '📋 Examen tipo DGT (30 preguntas)')}
                    </span>
                    <h3>${state.quizMode === 'topic' ? (activeTopic ? `Tema ${activeTopic.id}: ${activeTopic.title_es}` : 'Test Específico por Tema') : `Simulacro de examen tipo DGT — ${state.currentExamTicketTitle || 'Billete #1'}`}</h3>
                    <div class="qmh-sub">
                        ${state.quizMode === 'topic'
                            ? `${totalQuestions} preguntas (${sprintLabel}${state.topicQuizOnlyNew ? ' · 🌱 Solo nuevas' : ''}) • Análisis lingüístico y deóntico 1:1${topicMeta && state.topicQuizOnlyNew && topicMeta.unseenCount > 0 && topicMeta.unseenCount < state.topicQuizLimit ? ` • Quedan ${topicMeta.unseenCount} nuevas` : ''}`
                            : (state.examVariant === 'simulacro_real'
                                ? 'Condiciones reales DGT: temporizador de 30:00, sin ayuda 🇷🇺 y corrección al entregar el examen.'
                                : '30 preguntas tipo examen, mezcla de los 14 temas (máx. 3 fallos para APTO) • Muestreo representativo')}
                    </div>
                    ${state.quizMode === 'topic' && topicMeta ? `
                        <div class="topic-sprint-bar">
                            <span class="tsb-label">Tamaño:</span>
                            <button class="sprint-pill ${state.topicQuizLimit === 10 ? 'active' : ''}" data-sprint-limit="10">⚡ Sprint 10</button>
                            <button class="sprint-pill ${state.topicQuizLimit === 20 ? 'active' : ''}" data-sprint-limit="20">📋 Medio 20</button>
                            <button class="sprint-pill ${state.topicQuizLimit === 38 ? 'active' : ''}" data-sprint-limit="38">🎓 Completo 38</button>
                            <button class="sprint-toggle-btn ${state.topicQuizOnlyNew ? 'active' : ''}" id="btn-topic-only-new" title="Filtrar solo preguntas no vistas en modo frío">
                                🌱 Solo nuevas (${topicMeta.unseenCount})
                            </button>
                        </div>
                    ` : ''}
                    ${state.quizMode === 'general' ? `
                        <div class="exam-variant-toggle" role="group" aria-label="Modalidad de examen">
                            <button class="exam-variant-btn ${state.examVariant === 'practice' ? 'active' : ''}" id="btn-variant-practice" data-exam-variant="practice">
                                📖 Práctica guiada (con 🇷🇺)
                            </button>
                            <button class="exam-variant-btn variant-simulacro ${state.examVariant === 'simulacro_real' ? 'active' : ''}" id="btn-variant-simulacro" data-exam-variant="simulacro_real">
                                🎯 Simulacro Real DGT (30 min · sin 🇷🇺)
                            </button>
                        </div>
                        <div class="exam-ticket-bar">
                            <span style="font-size:12px; color:var(--text-muted); font-weight:700;">Billete:</span>
                            ${[1, 2, 3, 4, 5].map(num => `
                                <button class="ticket-pill ${state.currentExamTicketId === num ? 'active' : ''}" data-ticket-id="${num}">
                                    #${num}
                                </button>
                            `).join('')}
                            <button class="ticket-pill ${state.currentExamTicketId === 'random' ? 'active' : ''}" data-ticket-id="random" style="border-color:var(--primary); color:var(--primary); font-weight:700;">
                                🎲 Aleatorio
                            </button>
                            <button class="btn-secondary btn-sm" id="btn-new-random-ticket" style="margin-left:4px; padding:3px 8px; font-size:11px;">
                                🔄 Nuevo
                            </button>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;

        if (totalQuestions === 0) {
            if (state.quizMode === 'topic' && state.topicQuizOnlyNew && topicMeta) {
                container.innerHTML = `
                    ${modeHeaderHtml}
                    <div class="quiz-card topic-all-seen-card" id="topic-only-new-empty">
                        <div style="font-size:44px; margin-bottom:10px;">🎉</div>
                        <h3 style="color:#fff; margin-bottom:8px;">¡Ya has visto todas las preguntas de Tema ${state.activeTopicQuizId}!</h3>
                        <p style="color:var(--text-muted); font-size:14px; margin-bottom:18px;">
                            Has respondido al menos una vez en modo frío las ${topicMeta.totalBank} normas de este tema.
                            ${topicMeta.notMasteredCount > 0 ? `Aún quedan <strong>${topicMeta.notMasteredCount}</strong> normas sin dominar por completo.` : '¡Todas las normas de este tema están dominadas!'}
                        </p>
                        <div class="mistakes-empty-actions">
                            ${topicMeta.notMasteredCount > 0 ? `
                                <button class="btn-primary" id="btn-topic-practice-not-mastered">
                                    ⚡ Repasar sin dominar (${Math.min(state.topicQuizLimit, topicMeta.notMasteredCount)})
                                </button>
                            ` : ''}
                            <button class="btn-secondary" id="btn-topic-show-all">
                                📋 Mostrar todas (${Math.min(state.topicQuizLimit, topicMeta.totalBank)})
                            </button>
                        </div>
                    </div>
                `;
                // Wire sprint controls & actions
                wireTopicHeaderControls(container);
                const btnNotMastered = document.getElementById('btn-topic-practice-not-mastered');
                if (btnNotMastered) {
                    btnNotMastered.onclick = () => startTopicQuiz(state.activeTopicQuizId, {
                        limit: state.topicQuizLimit,
                        onlyNew: true,
                        fallbackNotMastered: true,
                        resetAnswers: true
                    });
                }
                const btnShowAll = document.getElementById('btn-topic-show-all');
                if (btnShowAll) {
                    btnShowAll.onclick = () => startTopicQuiz(state.activeTopicQuizId, {
                        limit: state.topicQuizLimit,
                        onlyNew: false,
                        resetAnswers: true
                    });
                }
                return;
            }
            container.innerHTML = `
                <div class="quiz-card" style="text-align:center;">
                    <p style="color:var(--text-muted);">No hay preguntas disponibles para este modo.</p>
                    <button class="btn-primary" onclick="switchToGeneralQuiz()">Ir al Examen General</button>
                </div>
            `;
            return;
        }

        if (state.currentQuizIndex >= totalQuestions) {
            state.currentQuizIndex = 0;
        }

        const q = currentQuestions[state.currentQuizIndex];
        const simulacroActive = isSimulacroActive();
        const simulacroReview = state.quizMode === 'general' && state.examVariant === 'simulacro_real' && state.simulacroSubmitted;
        const draftPickedIndex = simulacroActive ? state.simulacroDraftAnswers[q.id] : undefined;
        const isAnswered = !simulacroActive && state.userAnswers[q.id] !== undefined;
        const isReviewUnanswered = simulacroReview && state.userAnswers[q.id] === undefined;
        const userAnswer = isAnswered ? state.userAnswers[q.id] : null;
        const simulacroAnsweredCount = simulacroActive ? Object.keys(state.simulacroDraftAnswers).length : 0;
        const optionViewKey = state.quizMode === 'topic'
            ? `topic:${state.topicQuizViewSeq}:${q.id}`
            : `exam:${state.examViewSeq}:${q.id}`;
        const optionOrder = getShuffledOptionOrder(optionViewKey, (q.options_es || []).length);

        // Simulacro Live Status Bar / Post-Exam Review Banner
        const timerWarningClass = state.examRemainingSeconds > 0 && state.examRemainingSeconds < 60
            ? ' timer-warning timer-critical'
            : (state.examRemainingSeconds > 0 && state.examRemainingSeconds < 300 ? ' timer-warning' : '');

        const simulacroBannerHtml = simulacroActive ? `
            <div class="simulacro-status-bar" id="simulacro-status-bar">
                <div class="simulacro-status-left">
                    <span class="simulacro-timer-pill${timerWarningClass}" id="simulacro-timer">⏱️ ${formatDurationMMSS(state.examRemainingSeconds)}</span>
                    <span class="simulacro-lock-pill" id="simulacro-lock-pill">🔒 Sin 🇷🇺 · Modo examen real</span>
                    <span class="simulacro-answered-pill" id="simulacro-answered-count">Respondidas: ${simulacroAnsweredCount}/${totalQuestions}</span>
                </div>
                <div class="simulacro-status-right">
                    <button class="btn-submit-simulacro" id="btn-submit-simulacro">Entregar examen ✓</button>
                </div>
            </div>
        ` : (simulacroReview ? `
            <div class="simulacro-review-banner" id="simulacro-review-banner">
                <span>🧐 <strong>Modo Revisión Post-Examen:</strong> Explicaciones, trampas DGT y traducción 🇷🇺 desbloqueadas.</span>
                <button class="btn-secondary btn-sm" id="btn-back-to-results">📊 Volver a resultados</button>
            </div>
        ` : '');

        // 1. Navigation Grid (1..totalQuestions)
        let navGridHtml = '<div class="question-nav-grid">';
        for (let i = 0; i < totalQuestions; i++) {
            const qId = currentQuestions[i].id;
            let statusClass = '';
            if (i === state.currentQuizIndex) statusClass += ' active';
            if (simulacroActive) {
                if (state.simulacroDraftAnswers[qId] !== undefined) {
                    statusClass += ' answered';
                }
            } else {
                const ans = state.userAnswers[qId];
                if (ans) {
                    statusClass += ans.isCorrect ? ' correct' : ' wrong';
                } else if (simulacroReview) {
                    statusClass += ' wrong unanswered-review';
                }
            }
            navGridHtml += `<button class="q-dot-btn ${statusClass}" data-goto-index="${i}">${i + 1}</button>`;
        }
        navGridHtml += '</div>';

        // 2. Question Layout (Image + Text)
        const imgHtml = q.img 
            ? `<div class="quiz-img-container"><img src="${q.img}" alt="Pregunta DGT" onerror="this.parentElement.style.display='none';"></div>` 
            : '';

        const showFeedbackBox = !simulacroActive && (isAnswered || isReviewUnanswered);

        container.innerHTML = `
            ${modeHeaderHtml}

            <div class="quiz-card${simulacroActive ? ' simulacro-active-card' : ''}">
                ${simulacroBannerHtml}
                ${navGridHtml}

                <div class="quiz-header">
                    <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
                        <span style="font-size:13px; color:var(--text-muted); font-weight:700;">
                            Pregunta ${state.currentQuizIndex + 1} de ${totalQuestions}
                        </span>
                        ${q.statement_id ? `<span class="statement-badge" title="Стейтмент RGC / DGT: ${q.statement_id}">📜 ${q.statement_id}</span>` : ''}
                        <span style="font-size:11px; background:#0284c7; color:#fff; padding:2px 8px; border-radius:10px;">
                            ${q.section_num ? `Sección ${q.section_num}` : (q.category || 'Examen tipo DGT')}
                        </span>
                        ${(!simulacroActive && q.is_trap) ? '<span style="font-size:11px; background:#e11d48; color:#fff; padding:2px 8px; border-radius:10px;">⚠️ Trampa DGT</span>' : ''}
                    </div>
                    ${simulacroActive ? `
                        <div style="color:#94a3b8; font-size:12px; font-weight:700;">
                            Sin corrección inmediata · Puedes cambiar tu respuesta
                        </div>
                    ` : `
                        <div style="color:#f43f5e; font-weight:700;">
                            ❤️ ${state.hearts}/${state.maxHearts} vidas
                        </div>
                    `}
                </div>

                <div class="quiz-body-layout">
                    ${imgHtml}
                    <div class="quiz-text-container">
                        <!-- Question in Spanish (with 🇷🇺 locked during Simulacro Real DGT) -->
                        <div class="quiz-question-es">
                            ${simulacroActive ? escapeHtml(q.question_es) : tokenizeText(q.question_es)}
                            ${simulacroActive ? '' : `
                                <button class="translation-peek-badge" data-question-id="${q.id}" data-target-type="question" data-target-id="q-trans-box" data-peek-text="${escapeHtml(q.question_ru)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                    <span class="flag-icon">🇷🇺</span> Удерживайте перевод
                                </button>
                            `}
                        </div>
                        ${simulacroActive ? '' : '<div class="translation-peek-box" id="q-trans-box"></div>'}
                    </div>
                </div>

                <!-- Options in Spanish (shuffled per view; 🇷🇺 locked & neutral selection during Simulacro Real DGT) -->
                <div class="quiz-options">
                    ${optionOrder.map((canonicalIdx, displayIdx) => {
                        const opt = q.options_es[canonicalIdx];
                        let btnClass = 'option-btn';
                        let disabledAttr = '';
                        if (simulacroActive) {
                            if (draftPickedIndex === canonicalIdx) btnClass += ' selected';
                        } else if (isAnswered) {
                            disabledAttr = 'aria-disabled="true"';
                            if (canonicalIdx === q.correct_index) btnClass += ' correct';
                            else if (canonicalIdx === userAnswer.pickedIndex) btnClass += ' wrong';
                        } else if (isReviewUnanswered) {
                            disabledAttr = 'aria-disabled="true"';
                            if (canonicalIdx === q.correct_index) btnClass += ' correct';
                        }
                        const optRu = q.options_ru && q.options_ru[canonicalIdx] ? q.options_ru[canonicalIdx] : '';
                        const optTransId = `opt-trans-${q.id}-${displayIdx}`;
                        return `
                            <button class="${btnClass}" data-index="${canonicalIdx}" data-display-idx="${displayIdx}" ${disabledAttr}>
                                <div class="opt-row">
                                    <div class="opt-es">${String.fromCharCode(65 + displayIdx)}) ${opt}</div>
                                    ${simulacroActive
                                        ? (draftPickedIndex === canonicalIdx ? '<span class="option-selected-tag">Marcada</span>' : '')
                                        : `
                                            <span class="translation-peek-badge" data-question-id="${q.id}" data-target-type="option_${canonicalIdx}" data-target-id="${optTransId}" data-peek-text="${escapeHtml(optRu)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                                <span class="flag-icon">🇷🇺</span>
                                            </span>
                                        `}
                                </div>
                                ${simulacroActive ? '' : `<div class="translation-peek-box" id="${optTransId}"></div>`}
                            </button>
                        `;
                    }).join('')}
                </div>

                <!-- Feedback Explanation Box (strictly hidden during active Simulacro Real DGT) -->
                <div id="quiz-feedback-box" class="quiz-explanation" style="${showFeedbackBox ? 'display:block;' : 'display:none;'} border-left-color:${showFeedbackBox ? ((userAnswer && userAnswer.isCorrect) ? 'var(--success)' : 'var(--danger)') : 'var(--accent)'};">
                    ${showFeedbackBox ? `
                        <strong style="color:${(userAnswer && userAnswer.isCorrect) ? 'var(--success)' : 'var(--danger)'}; font-size:14px;">
                            ${isReviewUnanswered
                                ? '⏱️ Sin responder (cuenta como fallo en el examen oficial)'
                                : (userAnswer.isCorrect ? '¡Correcto! (+20 XP)' : '¡Error en la respuesta! (-1 vida)')}
                        </strong>
                        <p style="margin-top:6px; color:#e2e8f0; font-size:13px;">${q.explanation_es || ''}</p>
                        ${q.explanation_ru ? `
                            <div style="margin-top:8px;">
                                <span class="translation-peek-badge" data-question-id="${q.id}" data-target-type="explanation" data-target-id="expl-trans-box" data-peek-text="${escapeHtml(q.explanation_ru)}" title="Наведите для перевода • Кликните, чтобы закрепить">
                                    <span class="flag-icon">🇷🇺</span> Удерживайте перевод пояснения
                                </span>
                                <div class="translation-peek-box" id="expl-trans-box"></div>
                            </div>
                        ` : ''}
                        ${q.trap_warning ? `<p style="font-size:12px; color:#fde047; margin-top:8px;"><strong>⚠️ Pauta DGT:</strong> ${q.trap_warning}</p>` : ''}
                        ${renderSimulatorLinkHtml(q.statement_id)}
                        ${q.linguistic_focus ? `
                            <div class="linguistic-focus-box">
                                <div class="lfb-header">🔬 Análisis Lingüístico y Deóntico (Norma ${q.statement_id || ''})</div>
                                <div class="lfb-text">${q.linguistic_focus}</div>
                                ${q.vocabulary_hints && q.vocabulary_hints.length > 0 ? `
                                    <div class="lfb-vocab-list">
                                        ${q.vocabulary_hints.map(v => `<span class="vocab-hint-chip"><strong>${v.word}:</strong> ${v.ru}</span>`).join('')}
                                    </div>
                                ` : ''}
                            </div>
                        ` : ''}
                    ` : ''}
                </div>
                
                <!-- Navigation Buttons -->
                <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-top:20px;">
                    <button class="btn-secondary" id="btn-prev-quiz" ${state.currentQuizIndex === 0 ? 'disabled' : ''}>
                        ⬅ Anterior
                    </button>
                    <button class="btn-primary" id="btn-next-quiz">
                        ${state.currentQuizIndex === totalQuestions - 1
                            ? (simulacroActive ? 'Entregar examen ✓' : (simulacroReview ? 'Volver a resultados 📊' : 'Finalizar Test 🏆'))
                            : 'Siguiente Pregunta ➔'}
                    </button>
                </div>
            </div>
        `;

        if (!simulacroActive) {
            attachVocabListeners();
            attachPeekTranslationListeners();
        }

        // Wire Exam Variant Toggle (Práctica guiada vs Simulacro Real DGT)
        container.querySelectorAll('.exam-variant-btn').forEach(btn => {
            btn.onclick = () => {
                const targetVariant = btn.dataset.examVariant;
                if (targetVariant !== state.examVariant || state.simulacroSubmitted) {
                    setExamVariant(targetVariant);
                }
            };
        });

        // Wire Simulacro Submit & Back to Results buttons
        const submitSimulacroBtn = document.getElementById('btn-submit-simulacro');
        if (submitSimulacroBtn) {
            submitSimulacroBtn.onclick = () => submitSimulacroExam({ timedOut: false });
        }

        const backToResultsBtn = document.getElementById('btn-back-to-results');
        if (backToResultsBtn) {
            backToResultsBtn.onclick = () => showExamResults();
        }

        wireTopicHeaderControls(container);

        // Exam Ticket Switcher wiring
        container.querySelectorAll('.ticket-pill').forEach(pill => {
            pill.onclick = () => {
                const tId = pill.dataset.ticketId === 'random' ? 'random' : parseInt(pill.dataset.ticketId);
                switchExamTicket(tId);
            };
        });

        const btnNewRand = document.getElementById('btn-new-random-ticket');
        if (btnNewRand) {
            btnNewRand.onclick = () => switchExamTicket('random');
        }

        // Question Nav Dots Jump Handler
        container.querySelectorAll('.q-dot-btn').forEach(dot => {
            dot.onclick = () => {
                flushPinnedPeeks('question_jump');
                const targetIdx = parseInt(dot.dataset.gotoIndex);
                state.currentQuizIndex = targetIdx;
                renderQuiz();
            };
        });

        // Auto-scroll active dot into center of navigation bar (crucial on mobile)
        const activeDot = container.querySelector('.q-dot-btn.active');
        if (activeDot && typeof activeDot.scrollIntoView === 'function') {
            try {
                activeDot.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            } catch (err) {}
        }

        // Option selection
        const optBtns = container.querySelectorAll('.option-btn');

        optBtns.forEach(btn => {
            btn.onclick = (e) => {
                // If user clicked the peek badge or translation box inside the button, don't submit answer
                if (e.target.closest('.translation-peek-badge') || e.target.closest('.translation-peek-box')) return;

                const pickedIndex = parseInt(btn.dataset.index, 10);
                const displayPick = parseInt(btn.dataset.displayIdx, 10);

                // Simulacro Real DGT: deferred grading — record/change choice neutrally without revealing right/wrong
                if (simulacroActive) {
                    state.simulacroDraftAnswers[q.id] = pickedIndex;
                    renderQuiz();
                    return;
                }

                // Post-exam review is read-only
                if (simulacroReview) return;

                if (state.userAnswers[q.id] !== undefined) return;

                // Flush any currently pinned translation peeks before marking question answered
                flushPinnedPeeks('answer_submit');

                const usedPeek = consumeQuestionPeekState(q.id);
                const isCorrect = pickedIndex === q.correct_index;

                state.userAnswers[q.id] = { pickedIndex, isCorrect, usedPeek };

                // Track in StreamEngine stats with source attribution & peek tracking
                if (streamEngine) {
                    streamEngine.recordAnswer(q.id, isCorrect, {
                        source: state.quizMode === 'topic' ? 'topic_test' : 'exam_ticket',
                        usedPeek
                    });
                }

                updateMistakesBadge();

                // Telemetry logging (canonical user_pick & correct_index)
                if (window.telemetry) {
                    window.telemetry.logEvent('quiz_answer', {
                        question_id: q.id,
                        statement_id: q.statement_id || null,
                        tema_id: q.tema_id || state.activeTopicQuizId,
                        user_pick: pickedIndex,
                        correct_index: q.correct_index,
                        display_pick: displayPick,
                        option_order: optionOrder,
                        used_peek: usedPeek,
                        is_correct: isCorrect,
                        trap_id: q.is_trap ? 'dgt_trap' : null,
                        mode: state.quizMode === 'topic' ? 'topic_test' : 'exam',
                        exam_variant: state.quizMode === 'topic' ? null : state.examVariant,
                        topic_id: getQuestionTopicId(q.id),
                        ticket_id: state.quizMode === 'topic' ? null : state.currentExamTicketId
                    });
                }

                if (isCorrect) {
                    addXp(20, `Test: ${q.id}`);
                } else {
                    state.hearts = Math.max(0, state.hearts - 1);
                    saveUserProfile();
                    updateHeaderStats();
                }

                renderQuiz();
            };
        });

        // Next / Prev button handlers
        const nextBtn = document.getElementById('btn-next-quiz');
        const prevBtn = document.getElementById('btn-prev-quiz');

        if (nextBtn) {
            nextBtn.onclick = () => {
                flushPinnedPeeks('question_next');
                if (state.currentQuizIndex < totalQuestions - 1) {
                    state.currentQuizIndex++;
                    renderQuiz();
                } else if (simulacroActive) {
                    submitSimulacroExam({ timedOut: false });
                } else {
                    showExamResults();
                }
            };
        }

        if (prevBtn) {
            prevBtn.onclick = () => {
                flushPinnedPeeks('question_prev');
                if (state.currentQuizIndex > 0) {
                    state.currentQuizIndex--;
                    renderQuiz();
                }
            };
        }
    }

    function wireTopicHeaderControls(container) {
        wirePracticeRunnerBar(container);
        // Topic Sprint length pills (10 / 20 / 38)
        if (container) {
            container.querySelectorAll('.sprint-pill').forEach(pill => {
                pill.onclick = () => {
                    const newLimit = parseInt(pill.dataset.sprintLimit, 10);
                    if (state.activeTopicQuizId !== null && newLimit > 0) {
                        startTopicQuiz(state.activeTopicQuizId, {
                            limit: newLimit,
                            onlyNew: state.topicQuizOnlyNew,
                            resetAnswers: true
                        });
                    }
                };
            });
        }
        // "Solo nuevas" toggle button
        const onlyNewBtn = document.getElementById('btn-topic-only-new');
        if (onlyNewBtn) {
            onlyNewBtn.onclick = () => {
                if (state.activeTopicQuizId !== null) {
                    startTopicQuiz(state.activeTopicQuizId, {
                        limit: state.topicQuizLimit,
                        onlyNew: !state.topicQuizOnlyNew,
                        resetAnswers: true
                    });
                }
            };
        }
    }

    function submitSimulacroExam(options = {}) {
        if (state.simulacroSubmitted) return;
        const timedOut = !!(options && options.timedOut);

        stopSimulacroTimer();
        const duration = getSimulacroDurationSeconds();
        const rawElapsed = Math.max(0, Math.round((Date.now() - (state.examStartedAt || Date.now())) / 1000));
        state.examElapsedSeconds = timedOut ? duration : Math.min(duration, rawElapsed);
        state.examTimedOut = timedOut;
        state.simulacroSubmitted = true;

        const currentQuestions = getCurrentQuizQuestions();
        let answeredCount = 0;
        let correctCount = 0;

        currentQuestions.forEach(q => {
            const pickedIndex = state.simulacroDraftAnswers[q.id];
            if (pickedIndex !== undefined) {
                answeredCount++;
                const isCorrect = pickedIndex === q.correct_index;
                if (isCorrect) correctCount++;
                state.userAnswers[q.id] = { pickedIndex, isCorrect, usedPeek: false };

                if (streamEngine) {
                    streamEngine.recordAnswer(q.id, isCorrect, { source: 'exam_ticket', usedPeek: false });
                }

                if (window.telemetry) {
                    window.telemetry.logEvent('quiz_answer', {
                        question_id: q.id,
                        statement_id: q.statement_id || null,
                        tema_id: q.tema_id || state.activeTopicQuizId,
                        user_pick: pickedIndex,
                        correct_index: q.correct_index,
                        used_peek: false,
                        is_correct: isCorrect,
                        trap_id: q.is_trap ? 'dgt_trap' : null,
                        mode: 'exam',
                        exam_variant: 'simulacro_real',
                        topic_id: getQuestionTopicId(q.id),
                        ticket_id: state.currentExamTicketId
                    });
                }
            }
        });

        updateMistakesBadge();

        if (correctCount > 0) {
            addXp(correctCount * 20, `Simulacro Real DGT: ${correctCount}/${currentQuestions.length}`);
        }

        const total = currentQuestions.length;
        const errorsCount = total - correctCount;
        if (window.telemetry) {
            window.telemetry.logEvent('simulacro_submitted', {
                ticket_id: state.currentExamTicketId,
                exam_variant: 'simulacro_real',
                total_questions: total,
                answered: answeredCount,
                correct: correctCount,
                errors: errorsCount,
                elapsed_seconds: state.examElapsedSeconds,
                timed_out: timedOut
            });
        }

        showExamResults({ timedOut });
    }

    function showExamResults(options = {}) {
        stopSimulacroTimer();
        flushPinnedPeeks('exam_results');
        const container = document.getElementById('quiz-container');
        const currentQuestions = getCurrentQuizQuestions();
        const total = currentQuestions.length;
        let answeredCount = 0;
        let correctCount = 0;
        let independentCount = 0;

        const isSimulacro = state.quizMode === 'general' && state.examVariant === 'simulacro_real';

        currentQuestions.forEach(q => {
            const ans = state.userAnswers[q.id];
            if (ans !== undefined) {
                answeredCount++;
                if (ans.isCorrect) correctCount++;
                if (isSimulacro || (!ans.usedPeek && !state.examAttemptPeekedBeforeAnswer.has(q.id))) {
                    independentCount++;
                }
            }
        });

        const unansweredCount = Math.max(0, total - answeredCount);
        const errorsCount = Math.max(0, total - correctCount);
        const passThreshold = state.quizMode === 'topic' ? Math.ceil(total * 0.9) : (total - 3);
        const maxAllowedErrors = Math.max(0, total - passThreshold);
        const isPassed = total > 0 && correctCount >= passThreshold;
        const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
        const independentRatio = total > 0 ? (independentCount / total) : 0;
        const independentPct = total > 0 ? Math.round(independentRatio * 100) : 0;
        const peekedQuestionsCount = Math.max(0, answeredCount - independentCount);
        const totalPeeks = isSimulacro ? 0 : state.examAttemptTotalPeeks;
        const sprintLabel = state.topicQuizLimit === 10
            ? '⚡ Sprint 10'
            : (state.topicQuizLimit === 20 ? '📋 Medio 20' : '🎓 Completo 38');

        if (state.examElapsedSeconds === null) {
            state.examElapsedSeconds = Math.max(0, Math.round((Date.now() - (state.examStartedAt || Date.now())) / 1000));
        }
        const elapsedFormatted = formatDurationMMSS(state.examElapsedSeconds);
        const timeLimitSuffix = state.quizMode === 'general' ? ` / ${formatDurationMMSS(getSimulacroDurationSeconds())}` : '';
        const timedOut = !!(options && options.timedOut) || state.examTimedOut;

        // Tiered Honest Verdict
        let verdictClass = 'verdict-failed';
        let verdictTitle = '❌ NO APTO';
        let verdictColor = 'var(--danger)';
        let verdictBadge = isSimulacro
            ? 'Simulacro Real DGT'
            : (state.quizMode === 'topic' ? `Tema ${state.activeTopicQuizId} · ${sprintLabel}` : 'Práctica guiada');
        let verdictSubtitle = '';
        let honestNoteHtml = '';

        if (!isPassed) {
            verdictClass = 'verdict-failed';
            verdictTitle = '❌ NO APTO';
            verdictColor = 'var(--danger)';
            verdictSubtitle = timedOut
                ? `Se agotó el tiempo oficial de 30:00 (${correctCount}/${total} aciertos, ${errorsCount} fallos${unansweredCount > 0 ? `, ${unansweredCount} sin responder` : ''}).`
                : (state.quizMode === 'topic'
                    ? `Tema ${state.activeTopicQuizId} · ${sprintLabel}${state.topicQuizOnlyNew ? ' · 🌱 Solo nuevas' : ''}: necesitas al menos ${passThreshold}/${total} aciertos (90%).`
                    : `Criterio oficial DGT: máximo ${maxAllowedErrors} fallos de ${total} preguntas (has tenido ${errorsCount}${unansweredCount > 0 ? `, incluidas ${unansweredCount} sin responder` : ''}).`);
        } else if (isSimulacro || independentRatio >= 0.85) {
            verdictClass = 'verdict-pure';
            verdictTitle = '🏆 APTO PURO (Nivel Examen DGT)';
            verdictColor = 'var(--success)';
            verdictBadge = isSimulacro ? 'Simulacro Real DGT · Sin 🇷🇺' : `Autonomía ${independentPct}% en español`;
            verdictSubtitle = isSimulacro
                ? `¡Excelente! Has aprobado en condiciones de examen real en ${elapsedFormatted} sin usar traducción 🇷🇺.`
                : `¡Nivel sólido! Has aprobado respondiendo el ${independentPct}% de las preguntas sin traducción 🇷🇺.`;
        } else {
            verdictClass = 'verdict-assisted';
            verdictTitle = '⚠️ APROBADO CON AYUDA 🇷🇺';
            verdictColor = '#fbbf24';
            verdictBadge = 'Precaución · Dependencia de traducción';
            verdictSubtitle = `Acertaste ${correctCount}/${total}, pero necesitaste traducción 🇷🇺 en ${peekedQuestionsCount}/${total} preguntas (${totalPeeks} consultas).`;
            honestNoteHtml = `
                <div class="exam-honest-note" id="exam-honest-note">
                    <strong>Evaluación honesta DGT:</strong> En el examen oficial de la DGT <strong>no existe botón de traducción al ruso 🇷🇺</strong> y el reloj de 30:00 corre sin pausa. Para confirmar que estás listo de verdad, supera el <strong>Simulacro Real DGT (sin 🇷🇺)</strong> y repasa tus palabras difíciles.
                </div>
            `;
        }

        const weakWordsCount = typeof buildPersonalWeakWords === 'function' ? buildPersonalWeakWords().length : 0;

        container.innerHTML = `
            ${state.quizMode === 'topic' ? practiceRunnerBarHtml('topic', `🎯 Test por Tema · Tema ${state.activeTopicQuizId}${sprintLabel ? ` · ${sprintLabel}` : ''}`) : ''}
            <div class="quiz-card exam-results-card" id="exam-results-card">
                <div class="exam-verdict-banner ${verdictClass}" id="exam-verdict-banner" data-verdict="${verdictClass}">
                    <div class="exam-verdict-badge">${verdictBadge}</div>
                    <h2 id="exam-verdict-title" style="color:${verdictColor}; margin-bottom:8px; font-size:24px;">
                        ${verdictTitle}
                    </h2>
                    <p style="color:#cbd5e1; margin:0; font-size:14px;">
                        ${verdictSubtitle}
                    </p>
                    ${honestNoteHtml}
                </div>

                <div class="exam-results-kpi-grid">
                    <div class="metric-card">
                        <div class="metric-label">Aciertos</div>
                        <div class="metric-value" style="color:var(--success);">${correctCount}/${total}</div>
                        <div class="kpi-sub">${percent}% precisión</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-label">Fallos (máx. ${maxAllowedErrors})</div>
                        <div class="metric-value" style="color:${errorsCount <= maxAllowedErrors ? 'var(--success)' : 'var(--danger)'};">${errorsCount}</div>
                        <div class="kpi-sub">${unansweredCount > 0 ? `${unansweredCount} sin responder` : 'Todas respondidas'}</div>
                    </div>
                    <div class="metric-card" id="result-kpi-independence">
                        <div class="metric-label">Sin traducción 🇷🇺</div>
                        <div class="metric-value" style="color:${independentRatio >= 0.85 ? 'var(--success)' : '#fbbf24'};">${independentCount}/${total} (${independentPct}%)</div>
                        <div class="kpi-sub">${totalPeeks} ${totalPeeks === 1 ? 'consulta 🇷🇺' : 'consultas 🇷🇺'}</div>
                    </div>
                    <div class="metric-card" id="result-kpi-time">
                        <div class="metric-label">Tiempo</div>
                        <div class="metric-value" style="color:#38bdf8;">${elapsedFormatted}${timeLimitSuffix}</div>
                        <div class="kpi-sub">${timedOut ? 'Tiempo agotado' : 'Duración del intento'}</div>
                    </div>
                </div>

                <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
                    ${(state.quizMode === 'general' && (!isSimulacro || verdictClass === 'verdict-assisted')) ? `
                        <button class="btn-primary" id="btn-results-try-simulacro" style="background:linear-gradient(135deg,#f59e0b,#ea580c); color:#0f172a; font-weight:800;">
                            🎯 Probar Simulacro Real DGT (sin 🇷🇺)
                        </button>
                    ` : ''}
                    ${state.quizMode === 'topic' ? `
                        <button class="btn-primary" id="btn-results-new-sprint" style="background:#10b981; border-color:#10b981;">⚡ Nuevo Sprint 10</button>
                    ` : ''}
                    <button class="btn-secondary" id="btn-review-exam">🧐 Revisar respuestas${isSimulacro ? ' (🇷🇺 desbloqueado)' : ''}</button>
                    <button class="btn-secondary" id="btn-results-weak-words" style="border-color:rgba(245,158,11,0.5); color:#fde047;">
                        🔥 Mis palabras difíciles${weakWordsCount > 0 ? ` (${weakWordsCount})` : ''}
                    </button>
                    <button class="btn-primary" id="btn-restart-exam">${state.quizMode === 'topic' ? '🔄 Repetir este test' : '🔄 Repetir este billete'}</button>
                    ${state.quizMode === 'general' ? `
                        <button class="btn-primary" id="btn-results-new-ticket" style="background:#10b981; border-color:#10b981;">🎲 Nuevo billete aleatorio (30)</button>
                    ` : ''}
                    <button class="btn-secondary" id="btn-results-to-stream">⚡ Stream Infinito</button>
                    ${state.quizMode === 'topic' ? `
                        <button class="btn-secondary" id="btn-results-back-topics">🗺️ Volver a Temas</button>
                    ` : ''}
                </div>
            </div>
        `;

        const trySimulacroBtn = document.getElementById('btn-results-try-simulacro');
        if (trySimulacroBtn) {
            trySimulacroBtn.onclick = () => setExamVariant('simulacro_real');
        }

        const weakWordsBtn = document.getElementById('btn-results-weak-words');
        if (weakWordsBtn) {
            weakWordsBtn.onclick = () => openGlossaryWeakWords();
        }

        document.getElementById('btn-restart-exam').onclick = () => {
            currentQuestions.forEach(q => {
                delete state.userAnswers[q.id];
                clearQuestionPeekState(q.id);
            });
            if (state.quizMode === 'topic') state.topicQuizViewSeq += 1;
            else state.examViewSeq += 1;
            state.simulacroDraftAnswers = {};
            state.simulacroSubmitted = false;
            state.currentQuizIndex = 0;
            state.hearts = 3;
            resetExamAttemptTracking();
            if (isSimulacro) {
                startSimulacroTimer();
            }
            updateHeaderStats();
            renderQuiz();
        };

        const newSprintBtn = document.getElementById('btn-results-new-sprint');
        if (newSprintBtn) {
            newSprintBtn.onclick = () => startTopicQuiz(state.activeTopicQuizId, {
                limit: 10,
                onlyNew: state.topicQuizOnlyNew,
                resetAnswers: true
            });
        }

        const newTicketBtn = document.getElementById('btn-results-new-ticket');
        if (newTicketBtn) {
            newTicketBtn.onclick = () => switchExamTicket('random');
        }

        const toStreamBtn = document.getElementById('btn-results-to-stream');
        if (toStreamBtn) {
            toStreamBtn.onclick = () => switchToStreamMode();
        }

        document.getElementById('btn-review-exam').onclick = () => {
            state.currentQuizIndex = 0;
            renderQuiz();
        };

        const backBtn = document.getElementById('btn-results-back-topics');
        if (backBtn) {
            backBtn.onclick = () => {
                switchToTab('topics');
            };
        }
        wirePracticeRunnerBar(container);

        if (pendingLevelUp) {
            showLevelUpCelebration(pendingLevelUp);
            pendingLevelUp = null;
        }
    }


    // =========================================================
    // 3. GLOSSARY & PERSONAL WEAK-WORDS DECK («Mis palabras difíciles»)
    // =========================================================
    let ruleIndexCache = null;
    function getRuleIndex() {
        if (!ruleIndexCache) {
            ruleIndexCache = new Map();
            for (let t = 0; t <= 13; t++) {
                const rules = data[`tema_${t}_linguistic_rules`] || [];
                rules.forEach(r => {
                    if (r && r.id) ruleIndexCache.set(r.id, r);
                });
            }
        }
        return ruleIndexCache;
    }

    let glossaryLookupCache = null;
    function getGlossaryLookupMaps() {
        if (!glossaryLookupCache) {
            const byId = new Map();
            const byNormTerm = new Map();
            (data.glossary || []).forEach(g => {
                if (!g) return;
                if (g.id) byId.set(g.id, g);
                if (g.term_es) {
                    byNormTerm.set(g.term_es.trim().toLowerCase(), g);
                    g.term_es.split(/[/()]/).map(s => s.trim().toLowerCase()).filter(s => s.length >= 2)
                        .forEach(part => { if (!byNormTerm.has(part)) byNormTerm.set(part, g); });
                }
                if (Array.isArray(g.aliases)) {
                    g.aliases.forEach(a => {
                        const norm = String(a || '').trim().toLowerCase();
                        if (norm.length >= 2 && !byNormTerm.has(norm)) byNormTerm.set(norm, g);
                    });
                }
            });
            glossaryLookupCache = { byId, byNormTerm };
        }
        return glossaryLookupCache;
    }

    function buildPersonalWeakWords() {
        const events = (window.telemetry && window.telemetry.logs && Array.isArray(window.telemetry.logs.events))
            ? window.telemetry.logs.events
            : [];

        const peeksByQuestion = new Map();
        const lookupsByKey = new Map();

        events.forEach(ev => {
            if (!ev || typeof ev.eventType !== 'string') return;
            const p = ev.payload || {};
            if (ev.eventType === 'translation_peek') {
                const qId = p.question_id;
                if (qId && qId !== 'general') {
                    peeksByQuestion.set(qId, (peeksByQuestion.get(qId) || 0) + 1);
                }
            } else if (ev.eventType === 'vocabulary_lookup') {
                const termEs = String(p.term_es || p.word || '').trim();
                const termId = p.term_id || null;
                if (!termEs && !termId) return;
                const key = (termId || termEs).toLowerCase();
                const existing = lookupsByKey.get(key) || {
                    term_id: termId,
                    term_es: termEs,
                    translation_ru: p.translation_ru || '',
                    count: 0
                };
                existing.count += 1;
                if (!existing.term_es && termEs) existing.term_es = termEs;
                if (!existing.translation_ru && p.translation_ru) existing.translation_ru = p.translation_ru;
                lookupsByKey.set(key, existing);
            }
        });

        const weakMap = new Map();
        const { byId, byNormTerm } = getGlossaryLookupMaps();
        const qIndex = getQuestionIndex();
        const rIndex = getRuleIndex();

        function upsertWeakWord(entry) {
            const rawTerm = String(entry.term_es || '').trim();
            if (!rawTerm) return;
            const normKey = rawTerm.toLowerCase();
            const gMatch = (entry.term_id && byId.get(entry.term_id)) || byNormTerm.get(normKey) || null;
            const canonicalKey = gMatch && gMatch.term_es ? gMatch.term_es.trim().toLowerCase() : normKey;

            let item = weakMap.get(canonicalKey);
            if (!item) {
                item = {
                    id: (gMatch && gMatch.id) || `weak_${canonicalKey.replace(/[^a-z0-9]+/gi, '_')}`,
                    term_es: (gMatch && gMatch.term_es) || rawTerm,
                    phonetic: (gMatch && gMatch.phonetic) || entry.phonetic || '',
                    pos: entry.pos || '',
                    category: (gMatch && gMatch.category) || entry.category || 'Vocabulario DGT',
                    translation_ru: (gMatch && gMatch.translation_ru) || entry.translation_ru || '',
                    note_ru: (gMatch && gMatch.explanation_ru) || entry.note_ru || '',
                    context_es: (gMatch && (gMatch.example || gMatch.definition_es)) || entry.context_es || '',
                    trap_warning: (gMatch && gMatch.trap_warning) || entry.trap_warning || '',
                    statement_ids: new Set(),
                    question_ids: new Set(),
                    sources: new Set(),
                    frictionCount: 0,
                    peekCount: 0,
                    lookupCount: 0
                };
                weakMap.set(canonicalKey, item);
            }

            if (!item.translation_ru && entry.translation_ru) item.translation_ru = entry.translation_ru;
            if (!item.note_ru && entry.note_ru) item.note_ru = entry.note_ru;
            if (!item.context_es && entry.context_es) item.context_es = entry.context_es;
            if (!item.trap_warning && entry.trap_warning) item.trap_warning = entry.trap_warning;
            if (!item.phonetic && entry.phonetic) item.phonetic = entry.phonetic;
            if (!item.pos && entry.pos) item.pos = entry.pos;
            if (entry.statement_id) item.statement_ids.add(entry.statement_id);
            if (entry.question_id) item.question_ids.add(entry.question_id);
            if (entry.source) item.sources.add(entry.source);

            item.frictionCount += (entry.frictionDelta || 0);
            item.peekCount += (entry.peekDelta || 0);
            item.lookupCount += (entry.lookupDelta || 0);
        }

        // Source A: Questions with >= 2 translation_peek events -> vocabulary_hints + linked rule key_vocabulary
        peeksByQuestion.forEach((peekCount, qId) => {
            if (peekCount < 2) return;
            const q = qIndex.get(qId);
            if (!q) return;

            const seenInThisQuestion = new Set();
            const addFromQuestion = (payload) => {
                const norm = String(payload.term_es || '').trim().toLowerCase();
                if (!norm || seenInThisQuestion.has(norm)) return;
                seenInThisQuestion.add(norm);
                upsertWeakWord(payload);
            };

            if (Array.isArray(q.vocabulary_hints)) {
                q.vocabulary_hints.forEach(vh => {
                    if (!vh || !vh.word) return;
                    addFromQuestion({
                        term_es: vh.word,
                        translation_ru: vh.ru || '',
                        context_es: q.question_es || '',
                        trap_warning: q.trap_warning || '',
                        statement_id: q.statement_id || '',
                        question_id: q.id,
                        source: 'translation_peek',
                        frictionDelta: peekCount,
                        peekDelta: peekCount
                    });
                });
            }

            const linkedRule = q.statement_id ? rIndex.get(q.statement_id) : null;
            if (linkedRule && Array.isArray(linkedRule.key_vocabulary)) {
                linkedRule.key_vocabulary.forEach(kv => {
                    const termEs = kv && (kv.term || kv.term_es);
                    if (!termEs) return;
                    addFromQuestion({
                        term_es: termEs,
                        translation_ru: kv.translation_ru || kv.term_ru || kv.term_ru_es || '',
                        note_ru: kv.note || kv.context || '',
                        pos: kv.pos || '',
                        context_es: linkedRule.source_text_es || q.question_es || '',
                        trap_warning: q.trap_warning || '',
                        statement_id: linkedRule.id || q.statement_id || '',
                        question_id: q.id,
                        source: 'translation_peek',
                        frictionDelta: peekCount,
                        peekDelta: peekCount
                    });
                });
            }
        });

        // Source B: Terms tapped via vocabulary_lookup
        lookupsByKey.forEach(lookup => {
            const gMatch = (lookup.term_id && byId.get(lookup.term_id)) || byNormTerm.get((lookup.term_es || '').toLowerCase()) || null;
            upsertWeakWord({
                term_id: gMatch ? gMatch.id : lookup.term_id,
                term_es: gMatch ? gMatch.term_es : lookup.term_es,
                phonetic: gMatch ? gMatch.phonetic : '',
                translation_ru: (gMatch && gMatch.translation_ru) || lookup.translation_ru || '',
                note_ru: (gMatch && gMatch.explanation_ru) || '',
                context_es: (gMatch && (gMatch.example || gMatch.definition_es)) || '',
                trap_warning: (gMatch && gMatch.trap_warning) || '',
                category: (gMatch && gMatch.category) || 'Vocabulario DGT',
                source: 'vocabulary_lookup',
                frictionDelta: lookup.count,
                lookupDelta: lookup.count
            });
        });

        return Array.from(weakMap.values())
            .map(item => ({
                ...item,
                statement_ids: Array.from(item.statement_ids),
                question_ids: Array.from(item.question_ids),
                sources: Array.from(item.sources)
            }))
            .sort((a, b) => {
                if (b.frictionCount !== a.frictionCount) return b.frictionCount - a.frictionCount;
                if (b.lookupCount !== a.lookupCount) return b.lookupCount - a.lookupCount;
                const trapDiff = (b.trap_warning ? 1 : 0) - (a.trap_warning ? 1 : 0);
                if (trapDiff !== 0) return trapDiff;
                return a.term_es.localeCompare(b.term_es, 'es');
            });
    }
    window.buildPersonalWeakWords = buildPersonalWeakWords;

    function getPreviewHighTrapTerms() {
        return (data.glossary || [])
            .filter(g => g && g.trap_warning)
            .slice(0, 12)
            .map(g => ({
                id: g.id,
                term_es: g.term_es,
                phonetic: g.phonetic || '',
                pos: '',
                category: g.category || 'Trampa DGT',
                translation_ru: g.translation_ru || '',
                note_ru: g.explanation_ru || '',
                context_es: g.example || g.definition_es || '',
                trap_warning: g.trap_warning || '',
                statement_ids: [],
                question_ids: [],
                sources: ['dgt_trap_preview'],
                frictionCount: 0,
                peekCount: 0,
                lookupCount: 0,
                isPreview: true
            }));
    }

    function renderGlossary(filteredList = null) {
        const grid = document.getElementById('glossary-grid');
        if (!grid) return;
        grid.innerHTML = '';

        const list = filteredList || data.glossary;

        list.forEach(g => {
            const card = document.createElement('div');
            card.className = 'glossary-card';
            card.innerHTML = `
                <div class="glossary-header">
                    <span class="glossary-term">${g.term_es}</span>
                    <span class="glossary-phonetic">[${g.phonetic}]</span>
                </div>
                <div class="glossary-ru">${g.translation_ru}</div>
                <div class="glossary-desc">${g.explanation_ru}</div>
                ${g.trap_warning ? `<div class="glossary-trap">⚠️ <strong>Подвох DGT:</strong> ${g.trap_warning}</div>` : ''}
            `;
            grid.appendChild(card);
        });
    }

    function renderWeakWordsGrid(query = '') {
        const grid = document.getElementById('glossary-grid');
        if (!grid) return;
        grid.innerHTML = '';

        const personalWeak = buildPersonalWeakWords();
        const hasPersonal = personalWeak.length > 0;

        if (!hasPersonal && !state.weakWordsPreviewMode) {
            grid.innerHTML = `
                <div class="weak-empty-state" id="weak-words-empty-state">
                    <div style="font-size:36px; margin-bottom:8px;">✨</div>
                    <h3>Todavía no tienes palabras difíciles registradas</h3>
                    <p>
                        Tu mazo personal se llena automáticamente cuando consultas la traducción 🇷🇺 <strong>2 o más veces</strong> en una misma pregunta o cuando tocas términos jurídicos en las lecciones.
                    </p>
                    <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
                        <button class="btn-primary" id="btn-preview-trap-terms">
                            ⚡ Vista previa: Términos trampa DGT
                        </button>
                        <button class="btn-secondary" id="btn-drill-preview-terms">
                            🃏 Practicar tarjetas trampa DGT
                        </button>
                    </div>
                </div>
            `;

            const previewBtn = document.getElementById('btn-preview-trap-terms');
            if (previewBtn) {
                previewBtn.onclick = () => {
                    state.weakWordsPreviewMode = true;
                    renderGlossaryView();
                };
            }
            const drillPreviewBtn = document.getElementById('btn-drill-preview-terms');
            if (drillPreviewBtn) {
                drillPreviewBtn.onclick = () => openFlashcardDrill({ usePreviewIfEmpty: true });
            }
            return;
        }

        const sourceList = hasPersonal ? personalWeak : getPreviewHighTrapTerms();
        const qNorm = (query || '').toLowerCase().trim();
        const filtered = qNorm
            ? sourceList.filter(w =>
                (w.term_es || '').toLowerCase().includes(qNorm) ||
                (w.translation_ru || '').toLowerCase().includes(qNorm) ||
                (w.note_ru || '').toLowerCase().includes(qNorm) ||
                (w.context_es || '').toLowerCase().includes(qNorm) ||
                (w.category || '').toLowerCase().includes(qNorm)
            )
            : sourceList;

        if (!hasPersonal && state.weakWordsPreviewMode) {
            const banner = document.createElement('div');
            banner.className = 'weak-preview-banner';
            banner.innerHTML = `
                <span>⚡ <strong>Vista previa:</strong> Términos trampa frecuentes del examen DGT (cuando acumules consultas 🇷🇺 aparecerán tus palabras personales aquí).</span>
                <button class="btn-secondary btn-sm" id="btn-exit-weak-preview">Ocultar vista previa</button>
            `;
            grid.appendChild(banner);
            const exitBtn = banner.querySelector('#btn-exit-weak-preview');
            if (exitBtn) {
                exitBtn.onclick = () => {
                    state.weakWordsPreviewMode = false;
                    renderGlossaryView();
                };
            }
        }

        if (filtered.length === 0) {
            const emptyMatch = document.createElement('div');
            emptyMatch.className = 'weak-empty-state';
            emptyMatch.innerHTML = `<p style="margin:0;">No se encontraron palabras difíciles que coincidan con «${escapeHtml(query)}».</p>`;
            grid.appendChild(emptyMatch);
            return;
        }

        filtered.forEach((w, idx) => {
            const card = document.createElement('div');
            card.className = 'glossary-card weak-word-card';
            card.dataset.weakTerm = w.term_es;
            card.dataset.friction = String(w.frictionCount);

            const revealBoxId = `weak-peek-box-${idx}`;
            const contextSnippet = w.context_es
                ? (w.context_es.length > 140 ? w.context_es.slice(0, 137) + '…' : w.context_es)
                : '';

            const sourceLabel = w.isPreview
                ? '⚠️ Trampa típica de examen'
                : (w.sources.includes('vocabulary_lookup') && w.sources.includes('translation_peek')
                    ? '🔍 Glosario + 🇷🇺 Test'
                    : (w.sources.includes('vocabulary_lookup') ? '🔍 Glosario' : `🇷🇺 Test${w.statement_ids[0] ? ` · ${w.statement_ids[0]}` : ''}`));

            card.innerHTML = `
                <div class="weak-word-meta">
                    <span class="weak-friction-badge">${w.isPreview ? '⚠️ Alta trampa DGT' : `🔥 ${w.frictionCount} ${w.frictionCount === 1 ? 'consulta' : 'consultas'}`}</span>
                    <span class="weak-source-pill">${escapeHtml(sourceLabel)}</span>
                </div>
                <div class="glossary-header">
                    <span class="glossary-term">${escapeHtml(w.term_es)}</span>
                    ${w.phonetic ? `<span class="glossary-phonetic">[${escapeHtml(w.phonetic)}]</span>` : (w.pos ? `<span class="glossary-phonetic">${escapeHtml(w.pos)}</span>` : '')}
                </div>
                ${contextSnippet ? `<div class="weak-context-es">${escapeHtml(contextSnippet)}</div>` : ''}
                <div>
                    <span class="translation-peek-badge" data-target-id="${revealBoxId}" data-target-type="weak_word_card" data-peek-text="${escapeHtml(w.translation_ru || '')}" title="Haz clic o mantén para revelar el significado 🇷🇺">
                        <span class="flag-icon">🇷🇺</span> Revelar significado${w.trap_warning ? ' y trampa' : ''}
                    </span>
                    <div class="translation-peek-box" id="${revealBoxId}" data-has-rich-content="true">
                        <div style="font-weight:700; color:#38bdf8; margin-bottom:4px;">🇷🇺 ${escapeHtml(w.translation_ru || 'Sin traducción registrada')}</div>
                        ${w.note_ru ? `<div style="font-size:12px; color:#cbd5e1; margin-bottom:4px;">${escapeHtml(w.note_ru)}</div>` : ''}
                        ${w.trap_warning ? `<div style="font-size:11.5px; color:#fca5a5;">⚠️ <strong>Trampa DGT:</strong> ${escapeHtml(w.trap_warning)}</div>` : ''}
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });

        attachPeekTranslationListeners();
    }

    function renderGlossaryView() {
        const weakWords = buildPersonalWeakWords();
        const countEl = document.getElementById('weak-words-count');
        if (countEl) countEl.innerText = String(weakWords.length);

        document.querySelectorAll('.glossary-filter-pill').forEach(pill => {
            pill.classList.toggle('active', pill.dataset.glossaryFilter === state.glossaryFilter);
        });

        const searchEl = document.getElementById('glossary-search');
        const query = searchEl ? searchEl.value.toLowerCase().trim() : '';

        if (state.glossaryFilter === 'weak') {
            renderWeakWordsGrid(query);
        } else {
            if (!query) {
                renderGlossary();
            } else {
                const filtered = data.glossary.filter(g =>
                    g.term_es.toLowerCase().includes(query) ||
                    g.translation_ru.toLowerCase().includes(query) ||
                    g.explanation_ru.toLowerCase().includes(query) ||
                    g.category.toLowerCase().includes(query)
                );
                renderGlossary(filtered);
            }
        }
    }

    function openGlossaryWeakWords() {
        state.glossaryFilter = 'weak';
        const searchEl = document.getElementById('glossary-search');
        if (searchEl) searchEl.value = '';
        switchToTab('glossary');
    }
    window.openGlossaryWeakWords = openGlossaryWeakWords;

    // Wire Glossary Filter Pills
    document.querySelectorAll('.glossary-filter-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            state.glossaryFilter = pill.dataset.glossaryFilter === 'weak' ? 'weak' : 'all';
            renderGlossaryView();
        });
    });

    // =========================================================
    // FLASHCARD DRILL («Practicar tarjetas»)
    // =========================================================
    let flashcardDrillState = null;

    function openFlashcardDrill(options = {}) {
        const usePreviewIfEmpty = options.usePreviewIfEmpty !== false;
        const personalWeak = buildPersonalWeakWords();
        let deck = personalWeak;
        let isPreview = false;

        if (deck.length === 0) {
            if (!usePreviewIfEmpty) return;
            deck = getPreviewHighTrapTerms();
            isPreview = true;
        }
        if (deck.length === 0) return;

        flashcardDrillState = {
            queue: deck.map(item => ({ ...item })),
            initialDeck: deck.map(item => ({ ...item })),
            totalInitial: deck.length,
            knownCount: 0,
            reviewClicks: 0,
            isPreview,
            revealed: false,
            xpAwarded: false
        };

        const modal = document.getElementById('flashcard-drill-modal');
        const titleEl = document.getElementById('flashcard-modal-title');
        if (titleEl) {
            titleEl.innerText = isPreview
                ? '🃏 Practicar tarjetas · Términos trampa DGT (Vista previa)'
                : '🃏 Practicar tarjetas · Mis palabras difíciles';
        }
        if (modal) flashcardLayer.open();

        renderFlashcardDrill();

        if (window.telemetry) {
            window.telemetry.logEvent('flashcard_drill_started', {
                deck_size: deck.length,
                is_preview: isPreview
            });
        }
    }
    window.openFlashcardDrill = openFlashcardDrill;

    function closeFlashcardDrill() {
        flashcardLayer.close();
    }

    function renderFlashcardDrill() {
        const body = document.getElementById('flashcard-drill-body');
        if (!body || !flashcardDrillState) return;

        const drill = flashcardDrillState;
        const progressPct = drill.totalInitial > 0
            ? Math.min(100, Math.round((drill.knownCount / drill.totalInitial) * 100))
            : 100;

        if (drill.queue.length === 0) {
            if (!drill.xpAwarded) {
                drill.xpAwarded = true;
                addXp(15, 'Repaso de tarjetas DGT', { showModal: false });
            }
            body.innerHTML = `
                <div class="flashcard-complete-box" id="flashcard-complete-box">
                    <div style="font-size:48px; margin-bottom:10px;">🎉</div>
                    <h3 style="color:#10b981; font-size:20px; margin-bottom:8px;">¡Mazo completado! (+15 XP)</h3>
                    <p style="color:#cbd5e1; font-size:13.5px; margin-bottom:18px;">
                        Has dominado las <strong>${drill.totalInitial}</strong> tarjetas de esta sesión${drill.reviewClicks > 0 ? ` (${drill.reviewClicks} repasos extra)` : ''}.
                    </p>
                    <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
                        <button class="btn-primary" id="btn-fc-restart">🔄 Practicar de nuevo</button>
                        <button class="btn-secondary" id="btn-fc-close-done">Cerrar</button>
                    </div>
                </div>
            `;
            const restartBtn = document.getElementById('btn-fc-restart');
            if (restartBtn) {
                restartBtn.onclick = () => {
                    drill.queue = drill.initialDeck.map(item => ({ ...item }));
                    drill.knownCount = 0;
                    drill.reviewClicks = 0;
                    drill.revealed = false;
                    renderFlashcardDrill();
                };
            }
            const closeDoneBtn = document.getElementById('btn-fc-close-done');
            if (closeDoneBtn) closeDoneBtn.onclick = () => closeFlashcardDrill();
            return;
        }

        const card = drill.queue[0];

        body.innerHTML = `
            <div class="flashcard-top-meta">
                <span>Pendientes: <strong>${drill.queue.length}</strong> · Dominadas: <strong>${drill.knownCount}/${drill.totalInitial}</strong></span>
                <span class="weak-friction-badge">${card.isPreview ? '⚠️ Trampa típica de examen' : `🔥 ${card.frictionCount} ${card.frictionCount === 1 ? 'consulta' : 'consultas'}`}</span>
            </div>
            <div class="flashcard-progress-track">
                <div class="flashcard-progress-fill" style="width:${progressPct}%;"></div>
            </div>

            <div class="flashcard-card" id="flashcard-active-card">
                <div class="flashcard-term-es" id="fc-term-es">${escapeHtml(card.term_es)}</div>
                ${card.phonetic
                    ? `<div class="flashcard-phonetic" id="fc-phonetic">[${escapeHtml(card.phonetic)}]</div>`
                    : (card.pos ? `<div class="flashcard-phonetic" id="fc-phonetic">${escapeHtml(card.pos)}</div>` : '')}
                ${card.context_es ? `<div class="flashcard-context-es" id="fc-context-es">${escapeHtml(card.context_es)}</div>` : ''}

                <button class="flashcard-reveal-btn" id="btn-fc-reveal" type="button" aria-expanded="${drill.revealed ? 'true' : 'false'}">
                    ${drill.revealed ? '🇷🇺 Significado revelado' : '🇷🇺 Revelar significado y trampa (clic o mantener)'}
                </button>

                <div class="flashcard-back${drill.revealed ? ' revealed' : ''}" id="fc-answer-back">
                    <div class="flashcard-translation-ru" id="fc-translation-ru">${escapeHtml(card.translation_ru || 'Sin traducción registrada')}</div>
                    ${card.note_ru ? `<div class="flashcard-note-ru" id="fc-note-ru">${escapeHtml(card.note_ru)}</div>` : ''}
                    ${card.trap_warning ? `<div class="flashcard-trap-box" id="fc-trap-warning">⚠️ <strong>Trampa DGT:</strong> ${escapeHtml(card.trap_warning)}</div>` : ''}
                </div>
            </div>

            <div class="flashcard-actions">
                <button class="btn-fc-review" id="btn-fc-review" type="button">🔁 Repasar</button>
                <button class="btn-fc-known" id="btn-fc-known" type="button">✅ Lo sé</button>
            </div>
        `;

        const revealBtn = document.getElementById('btn-fc-reveal');
        const answerBack = document.getElementById('fc-answer-back');
        if (revealBtn && answerBack) {
            let holdTimer = null;
            const doReveal = (trigger) => {
                if (!drill.revealed) {
                    drill.revealed = true;
                    answerBack.classList.add('revealed');
                    revealBtn.setAttribute('aria-expanded', 'true');
                    revealBtn.innerText = '🇷🇺 Significado revelado';
                    if (window.telemetry) {
                        window.telemetry.logEvent('flashcard_reveal', {
                            term_es: card.term_es,
                            friction_count: card.frictionCount,
                            trigger
                        });
                    }
                }
            };

            revealBtn.addEventListener('click', () => doReveal('click'));
            revealBtn.addEventListener('mousedown', () => {
                holdTimer = setTimeout(() => doReveal('hold'), 220);
            });
            revealBtn.addEventListener('mouseup', () => { if (holdTimer) clearTimeout(holdTimer); });
            revealBtn.addEventListener('mouseleave', () => { if (holdTimer) clearTimeout(holdTimer); });
            revealBtn.addEventListener('touchstart', () => {
                holdTimer = setTimeout(() => doReveal('touch_hold'), 220);
            }, { passive: true });
            revealBtn.addEventListener('touchend', () => { if (holdTimer) clearTimeout(holdTimer); });
        }

        const reviewBtn = document.getElementById('btn-fc-review');
        if (reviewBtn) {
            reviewBtn.onclick = () => {
                const current = drill.queue.shift();
                const insertPos = Math.min(2, drill.queue.length);
                drill.queue.splice(insertPos, 0, current);
                drill.reviewClicks += 1;
                drill.revealed = false;
                if (window.telemetry) {
                    window.telemetry.logEvent('flashcard_rated', {
                        term_es: current.term_es,
                        rating: 'review'
                    });
                }
                renderFlashcardDrill();
            };
        }

        const knownBtn = document.getElementById('btn-fc-known');
        if (knownBtn) {
            knownBtn.onclick = () => {
                const current = drill.queue.shift();
                drill.knownCount += 1;
                drill.revealed = false;
                if (window.telemetry) {
                    window.telemetry.logEvent('flashcard_rated', {
                        term_es: current.term_es,
                        rating: 'known'
                    });
                }
                renderFlashcardDrill();
            };
        }
    }

    const startDrillBtn = document.getElementById('btn-start-flashcard-drill');
    if (startDrillBtn) {
        startDrillBtn.addEventListener('click', () => openFlashcardDrill({ usePreviewIfEmpty: true }));
    }

    const closeDrillBtn = document.getElementById('close-flashcard-drill');
    if (closeDrillBtn) {
        closeDrillBtn.addEventListener('click', () => closeFlashcardDrill());
    }

    const drillModalEl = document.getElementById('flashcard-drill-modal');
    if (drillModalEl) {
        drillModalEl.addEventListener('click', (e) => {
            if (e.target === drillModalEl) closeFlashcardDrill();
        });
    }

    const glossaryInput = document.getElementById('glossary-search');
    if (glossaryInput) {
        glossaryInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            renderGlossaryView();
            if (query && window.telemetry) {
                const visibleCards = document.querySelectorAll('#glossary-grid .glossary-card').length;
                window.telemetry.logEvent('glossary_search', { query: query, matches_count: visibleCards, filter: state.glossaryFilter });
            }
        });
    }

    // =========================================================
    // 4. PRODUCT TELEMETRY & ANALYTICS DASHBOARD (Req 4.1)
    // =========================================================
    function updateTelemetryView() {
        if (!window.telemetry) return;
        const summary = window.telemetry.getSummary();

        document.getElementById('metric-total-events').innerText = summary.totalEvents;
        document.getElementById('metric-accuracy').innerText = summary.quizAccuracy + '%';
        document.getElementById('metric-canvas-attempts').innerText = summary.canvasAttempts;
        document.getElementById('metric-duration').innerText = Math.round(summary.sessionDurationSeconds / 60) + ' мин';
        renderTopicResultsTable(buildTopicResults());

        // Translation peek metrics
        const peekCountEl = document.getElementById('metric-peeks-count');
        if (peekCountEl) peekCountEl.innerText = summary.totalPeeks;

        const indepEl = document.getElementById('metric-independence');
        if (indepEl) indepEl.innerText = summary.spanishIndependenceIndex + '%';

        // Top queried words
        const wordsContainer = document.getElementById('top-queried-words');
        if (wordsContainer) {
            wordsContainer.innerHTML = summary.topQueriedWords.length > 0
                ? summary.topQueriedWords.map(([w, cnt]) => `
                    <div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #334155; font-size:13px;">
                        <span style="color:var(--primary); font-weight:600;">${w}</span>
                        <span style="color:#fcd34d;">${cnt} кликов</span>
                    </div>
                `).join('')
                : '<p style="color:var(--text-muted); font-size:13px;">Пока нет запросов слов. Читайте уроки и нажимайте на термины!</p>';
        }

        // Top error topics
        const topicsContainer = document.getElementById('top-error-topics');
        if (topicsContainer) {
            topicsContainer.innerHTML = summary.topErrorTopics.length > 0
                ? summary.topErrorTopics.map(([tId, cnt]) => `
                    <div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #334155; font-size:13px;">
                        <span>Tema ${tId}</span>
                        <span style="color:var(--danger); font-weight:700;">${cnt} ошибок</span>
                    </div>
                `).join('')
                : '<p style="color:var(--text-muted); font-size:13px;">Ошибок пока нет — отличный результат!</p>';
        }

        // Stream table
        const tbody = document.getElementById('log-table-body');
        if (tbody) {
            const recentEvents = window.telemetry.logs.events.slice(-15).reverse();
            tbody.innerHTML = recentEvents.map(e => `
                <tr>
                    <td style="color:var(--text-muted);">${new Date(e.timestamp).toLocaleTimeString()}</td>
                    <td><span class="badge" style="background:#0284c7; font-size:10px; padding:2px 6px; border-radius:4px;">${e.eventType}</span></td>
                    <td style="font-family:monospace; color:#cbd5e1;">${JSON.stringify(e.payload).slice(0, 75)}...</td>
                </tr>
            `).join('');
        }
    }

    const exportBtn = document.getElementById('btn-export-telemetry');
    if (exportBtn) {
        exportBtn.onclick = () => {
            if (window.telemetry) window.telemetry.exportJSON();
        };
    }

    const resetBtn = document.getElementById('btn-reset-telemetry');
    if (resetBtn) {
        resetBtn.onclick = () => {
            if (confirm('Сбросить всю записанную статистику и телеметрию сессии?')) {
                if (window.telemetry) window.telemetry.reset();
                updateTelemetryView();
                renderGlossaryView();
            }
        };
    }

    // Telemetry dashboard modal (opened from the 📊 header button)
    function openTelemetryModal() {
        const modal = document.getElementById('telemetry-modal');
        if (!modal) return;
        telemetryLayer.open();
        updateTelemetryView();
    }
    window.openTelemetryModal = openTelemetryModal;

    function closeTelemetryModal() {
        telemetryLayer.close();
    }
    window.closeTelemetryModal = closeTelemetryModal;

    const openTelemetryBtn = document.getElementById('btn-open-telemetry-modal');
    if (openTelemetryBtn) {
        openTelemetryBtn.addEventListener('click', () => openTelemetryModal());
    }

    const closeTelemetryBtn = document.getElementById('close-telemetry-modal');
    if (closeTelemetryBtn) {
        closeTelemetryBtn.onclick = () => closeTelemetryModal();
    }

    const telemetryModalEl = document.getElementById('telemetry-modal');
    if (telemetryModalEl) {
        telemetryModalEl.addEventListener('click', (e) => {
            if (e.target === telemetryModalEl) closeTelemetryModal();
        });
    }

    // =========================================================
    // 4b. RAW RESULTS BY TOPIC (data only, no readiness verdict)
    // =========================================================
    const TOPIC_RESULTS_FORMAT = 'dgt_topic_results_v1';
    const RECENT_ANSWERS_WINDOW = 10;
    const RECENT_DAYS_WINDOW = 7;
    const EXAM_MAX_ERRORS = 3;
    const EXAM_TICKET_SIZE = 30;
    const TOPIC_TEST_PASS_RATIO = 0.9;

    let questionIndexCache = null;

    // Topic banks are stored without a topic field; the index maps every question id to its topic.
    function getQuestionIndex() {
        if (!questionIndexCache) {
            questionIndexCache = new Map();
            getAllTopicQuestions().forEach(q => questionIndexCache.set(q.id, q));
        }
        return questionIndexCache;
    }

    function getQuestionTopicId(questionId) {
        const q = questionId ? getQuestionIndex().get(questionId) : null;
        return q ? q.topic_id : null;
    }

    function createAnswerBucket() {
        return { answers: 0, correct: 0, wrong: 0 };
    }

    function addAnswerToBucket(bucket, isCorrect) {
        bucket.answers++;
        if (isCorrect) bucket.correct++;
        else bucket.wrong++;
    }

    function roundPercent(part, total) {
        return total > 0 ? Math.round((part / total) * 1000) / 10 : null;
    }

    function finalizeAnswerBucket(bucket) {
        return {
            answers: bucket.answers,
            correct: bucket.correct,
            wrong: bucket.wrong,
            accuracy_pct: roundPercent(bucket.correct, bucket.answers)
        };
    }

    function finalizeAnswerBuckets(buckets) {
        const result = {};
        Object.keys(buckets).forEach(mode => {
            result[mode] = finalizeAnswerBucket(buckets[mode]);
        });
        return result;
    }

    // Telemetry events -> chronological answers with a resolved topic and mode.
    // Events recorded before the "mode" field existed get their mode from the last lifecycle event.
    function normalizeAnswerEvents(events) {
        const answers = [];
        const peeksByQuestion = {};
        const seenQuestionIds = new Set();
        // A fresh page load shows exam ticket #1.
        let context = { mode: 'exam', ticketId: 1, topicId: null, totalQuestions: null };
        let examSeq = 1;
        let topicTestSeq = 1;

        (events || []).forEach(ev => {
            if (!ev || typeof ev.eventType !== 'string') return;
            const p = ev.payload || {};

            if (ev.eventType === 'session_start') {
                context = { mode: 'exam', ticketId: 1, topicId: null, totalQuestions: null };
                examSeq++;
                topicTestSeq++;
                return;
            }
            if (ev.eventType === 'exam_ticket_generated') {
                context = { mode: 'exam', ticketId: p.ticket_id !== undefined ? p.ticket_id : null, topicId: null, totalQuestions: p.total_questions !== undefined ? p.total_questions : null };
                examSeq++;
                return;
            }
            if (ev.eventType === 'topic_quiz_started') {
                context = { mode: 'topic_test', ticketId: null, topicId: p.topic_id !== undefined ? p.topic_id : null, totalQuestions: p.total_questions !== undefined ? p.total_questions : null };
                topicTestSeq++;
                return;
            }
            if (ev.eventType === 'stream_mode_started') {
                context = { mode: 'stream', ticketId: null, topicId: null, totalQuestions: null };
                return;
            }
            if (ev.eventType === 'translation_peek') {
                const peekedId = p.question_id;
                if (peekedId && peekedId !== 'general') {
                    peeksByQuestion[peekedId] = (peeksByQuestion[peekedId] || 0) + 1;
                }
                return;
            }

            const isQuizAnswer = ev.eventType === 'quiz_answer';
            const isStreamAnswer = ev.eventType === 'stream_answer';
            const isInlineAnswer = ev.eventType === 'statement_quiz_answered';
            if (!isQuizAnswer && !isStreamAnswer && !isInlineAnswer) return;

            const questionId = p.question_id || p.quiz_id || null;
            const bankQuestion = questionId ? getQuestionIndex().get(questionId) : null;
            let mode = 'unknown';
            let modeSource = 'event_type';
            if (isStreamAnswer) {
                mode = 'stream';
            } else if (isInlineAnswer) {
                mode = 'topic_reader_inline';
            } else if (p.mode === 'exam' || p.mode === 'topic_test' || p.mode === 'mistakes_drill' || p.mode === 'cifras_blitz' || p.mode === 'daily_mission') {
                mode = p.mode;
                modeSource = 'recorded';
            } else {
                modeSource = 'inferred';
                if (context.mode === 'exam' || context.mode === 'topic_test') mode = context.mode;
            }

            let topicId = bankQuestion ? bankQuestion.topic_id : null;
            if (topicId === null && p.topic_id !== undefined && p.topic_id !== null) topicId = p.topic_id;
            if (topicId === null && p.tema_id !== undefined && p.tema_id !== null) topicId = p.tema_id;
            if (topicId === null && mode === 'topic_test') topicId = context.topicId;

            const inExam = mode === 'exam';
            const inTopicTest = mode === 'topic_test';
            const recordedPeeksBefore = questionId ? (peeksByQuestion[questionId] || 0) : 0;
            const usedPeek = typeof p.used_peek === 'boolean'
                ? p.used_peek
                : recordedPeeksBefore > 0;
            const peeksBeforeForAttempt = typeof p.used_peek === 'boolean'
                ? (p.used_peek ? Math.max(1, recordedPeeksBefore) : 0)
                : recordedPeeksBefore;
            if (!isInlineAnswer && questionId) {
                delete peeksByQuestion[questionId];
            }
            answers.push({
                ts: ev.timestamp,
                event_id: ev.id || null,
                session_id: ev.sessionId || null,
                event_type: ev.eventType,
                mode,
                mode_source: modeSource,
                topic_id: topicId,
                question_id: questionId,
                statement_id: p.statement_id || (bankQuestion ? bankQuestion.statement_id : null),
                is_correct: !!p.is_correct,
                is_first_attempt: questionId ? !seenQuestionIds.has(questionId) : null,
                user_pick: p.user_pick !== undefined ? p.user_pick : null,
                correct_index: p.correct_index !== undefined ? p.correct_index : null,
                used_peek: usedPeek,
                translation_peeks_before_answer: peeksBeforeForAttempt,
                ticket_id: inExam ? (p.ticket_id !== undefined ? p.ticket_id : context.ticketId) : null,
                exam_seq: examSeq,
                exam_total_questions: context.totalQuestions,
                topic_test_seq: topicTestSeq,
                topic_test_id: inTopicTest ? context.topicId : null,
                topic_test_total_questions: context.totalQuestions,
                exam_attempt: null,
                topic_test_attempt: null
            });
            if (questionId) seenQuestionIds.add(questionId);
        });
        return { answers, peeksByQuestion };
    }

    // Groups answers into exam-ticket and topic-test attempts. A new attempt starts when the ticket
    // or test is regenerated, the page is reloaded, or a question is answered again.
    function assignAttempts(answers) {
        const examAttempts = [];
        const topicTestAttempts = [];

        answers.forEach(a => {
            const isExam = a.mode === 'exam';
            const list = isExam ? examAttempts : (a.mode === 'topic_test' ? topicTestAttempts : null);
            if (!list) return;

            const seq = isExam ? a.exam_seq : a.topic_test_seq;
            const key = isExam ? a.ticket_id : a.topic_test_id;
            let current = list.length > 0 ? list[list.length - 1] : null;
            if (!current || current.seq !== seq || current.key !== key || current.question_ids.indexOf(a.question_id) !== -1) {
                const testTopicId = a.topic_test_id !== null ? a.topic_test_id : a.topic_id;
                current = {
                    seq: seq,
                    key: key,
                    total_questions: isExam
                        ? (a.exam_total_questions || EXAM_TICKET_SIZE)
                        : (a.topic_test_total_questions || (getTopicQuizBank(testTopicId) || []).length),
                    started_at: a.ts,
                    last_answer_at: a.ts,
                    answers: 0,
                    correct: 0,
                    question_ids: [],
                    topic_ids: [],
                    mode_sources: {}
                };
                list.push(current);
            }
            current.last_answer_at = a.ts;
            current.answers++;
            if (a.is_correct) current.correct++;
            current.question_ids.push(a.question_id);
            if (a.topic_id !== null && current.topic_ids.indexOf(a.topic_id) === -1) current.topic_ids.push(a.topic_id);
            current.mode_sources[a.mode_source] = true;
            if (isExam) a.exam_attempt = examAttempts.length;
            else a.topic_test_attempt = topicTestAttempts.length;
        });
        return { exam: examAttempts, topicTest: topicTestAttempts };
    }

    function finalizeAttempt(attempt, index, passThreshold) {
        const total = attempt.total_questions;
        const sources = Object.keys(attempt.mode_sources);
        return {
            attempt: index + 1,
            started_at: attempt.started_at,
            last_answer_at: attempt.last_answer_at,
            total_questions: total > 0 ? total : null,
            answered: attempt.answers,
            correct: attempt.correct,
            errors: attempt.answers - attempt.correct,
            unanswered: total > 0 ? Math.max(0, total - attempt.answers) : null,
            completed: total > 0 ? attempt.answers >= total : null,
            passed: total > 0 ? attempt.correct >= passThreshold(total) : null,
            mode_source: sources.length === 1 ? sources[0] : 'mixed'
        };
    }

    // Counts answers into lifetime, first-attempt, recent-window and per-mode buckets
    // and keeps one running row per question.
    function accumulateAnswers(list, recentCutoffMs) {
        const recentStart = Math.max(0, list.length - RECENT_ANSWERS_WINDOW);
        const acc = {
            all: createAnswerBucket(),
            first: createAnswerBucket(),
            recent: createAnswerBucket(),
            periodAll: createAnswerBucket(),
            periodFirst: createAnswerBucket(),
            byMode: {},
            rows: new Map()
        };
        list.forEach((a, idx) => {
            addAnswerToBucket(acc.all, a.is_correct);
            if (a.is_first_attempt) addAnswerToBucket(acc.first, a.is_correct);
            if (idx >= recentStart) addAnswerToBucket(acc.recent, a.is_correct);
            if (new Date(a.ts).getTime() >= recentCutoffMs) {
                addAnswerToBucket(acc.periodAll, a.is_correct);
                if (a.is_first_attempt) addAnswerToBucket(acc.periodFirst, a.is_correct);
            }
            if (!acc.byMode[a.mode]) acc.byMode[a.mode] = createAnswerBucket();
            addAnswerToBucket(acc.byMode[a.mode], a.is_correct);

            if (!a.question_id) return;
            let row = acc.rows.get(a.question_id);
            if (!row) {
                row = createAnswerBucket();
                row.first_attempt_correct = null;
                row.first_answer_at = a.ts;
                row.last_answer_at = a.ts;
                row.last_outcome = null;
                row.by_mode = {};
                acc.rows.set(a.question_id, row);
            }
            addAnswerToBucket(row, a.is_correct);
            if (a.is_first_attempt) row.first_attempt_correct = a.is_correct;
            row.last_answer_at = a.ts;
            row.last_outcome = a.is_correct ? 'correct' : 'wrong';
            if (!row.by_mode[a.mode]) row.by_mode[a.mode] = createAnswerBucket();
            addAnswerToBucket(row.by_mode[a.mode], a.is_correct);
        });
        return acc;
    }

    function summarizeAccumulator(acc) {
        const summary = {
            all_answers: finalizeAnswerBucket(acc.all),
            first_attempts: finalizeAnswerBucket(acc.first),
            last_7_days: {
                all_answers: finalizeAnswerBucket(acc.periodAll),
                first_attempts: finalizeAnswerBucket(acc.periodFirst)
            },
            by_mode: finalizeAnswerBuckets(acc.byMode)
        };
        summary[`last_${RECENT_ANSWERS_WINDOW}_answers`] = finalizeAnswerBucket(acc.recent);
        return summary;
    }

    function buildTopicResults() {
        const generatedAt = new Date();
        const events = window.telemetry && window.telemetry.logs && Array.isArray(window.telemetry.logs.events)
            ? window.telemetry.logs.events
            : [];
        const normalized = normalizeAnswerEvents(events);
        const answers = normalized.answers;
        const attempts = assignAttempts(answers);
        const recentCutoffMs = generatedAt.getTime() - RECENT_DAYS_WINDOW * 24 * 60 * 60 * 1000;

        const bankByTopic = {};
        getQuestionIndex().forEach(q => {
            if (!bankByTopic[q.topic_id]) bankByTopic[q.topic_id] = [];
            bankByTopic[q.topic_id].push(q);
        });

        const topics = (data.topics || []).map(topic => {
            const bank = bankByTopic[topic.id] || [];
            const topicAnswers = answers.filter(a => a.topic_id === topic.id);
            const acc = accumulateAnswers(topicAnswers, recentCutoffMs);
            let translationPeeks = 0;

            const questions = bank.map(q => {
                const row = acc.rows.get(q.id);
                const peeks = normalized.peeksByQuestion[q.id] || 0;
                translationPeeks += peeks;
                return {
                    question_id: q.id,
                    statement_id: q.statement_id || null,
                    is_trap: !!q.is_trap,
                    answers: row ? row.answers : 0,
                    correct: row ? row.correct : 0,
                    wrong: row ? row.wrong : 0,
                    first_attempt_correct: row ? row.first_attempt_correct : null,
                    first_answer_at: row ? row.first_answer_at : null,
                    last_answer_at: row ? row.last_answer_at : null,
                    last_outcome: row ? row.last_outcome : null,
                    translation_peeks: peeks,
                    by_mode: row ? finalizeAnswerBuckets(row.by_mode) : {}
                };
            });

            return Object.assign({
                topic_id: topic.id,
                title_es: topic.title_es,
                title_ru: topic.title_ru || null,
                questions_in_bank: bank.length,
                questions_seen: acc.rows.size,
                coverage_pct: roundPercent(acc.rows.size, bank.length),
                first_answer_at: topicAnswers.length > 0 ? topicAnswers[0].ts : null,
                last_answer_at: topicAnswers.length > 0 ? topicAnswers[topicAnswers.length - 1].ts : null,
                translation_peeks: translationPeeks,
                questions: questions
            }, summarizeAccumulator(acc));
        });

        const totalsAcc = accumulateAnswers(answers, recentCutoffMs);
        const seenQuestionIds = new Set(answers.filter(a => a.question_id && a.topic_id !== null).map(a => a.question_id));
        const totals = Object.assign({
            questions_in_bank: getQuestionIndex().size,
            questions_seen: seenQuestionIds.size,
            topics_with_answers: topics.filter(t => t.all_answers.answers > 0).length,
            first_answer_at: answers.length > 0 ? answers[0].ts : null,
            last_answer_at: answers.length > 0 ? answers[answers.length - 1].ts : null,
            unassigned_answers: answers.filter(a => a.topic_id === null).length
        }, summarizeAccumulator(totalsAcc));

        const examAttempts = attempts.exam.map((attempt, i) => Object.assign(
            { ticket_id: attempt.key },
            finalizeAttempt(attempt, i, total => total - EXAM_MAX_ERRORS)
        ));
        const topicTestAttempts = attempts.topicTest.map((attempt, i) => Object.assign(
            { topic_ids: attempt.topic_ids },
            finalizeAttempt(attempt, i, total => Math.ceil(total * TOPIC_TEST_PASS_RATIO))
        ));

        const streamState = streamEngine && streamEngine.state ? streamEngine.state : null;
        const streamQuestionStats = streamState && streamState.questionStats
            ? Object.keys(streamState.questionStats).map(qid => {
                const s = streamState.questionStats[qid];
                return {
                    question_id: qid,
                    topic_id: getQuestionTopicId(qid),
                    seen_count: s.seenCount || 0,
                    correct_count: s.correctCount || 0,
                    wrong_count: s.wrongCount || 0,
                    cold_seen_count: s.coldSeenCount || 0,
                    cold_correct_count: s.coldCorrectCount || 0,
                    cold_clean_attempts: s.coldCleanAttempts || 0,
                    cold_peek_tracked_attempts: typeof s.coldPeekTrackedAttempts === 'number' ? s.coldPeekTrackedAttempts : (s.coldSeenCount || 0),
                    clean_cold_correct_count: s.cleanColdCorrectCount || 0,
                    inline_seen_count: s.inlineSeenCount || 0,
                    needs_clean_review: Boolean(s.needsCleanReview),
                    review_step: typeof s.reviewStep === 'number' ? s.reviewStep : null,
                    cold_correct_dates: Array.isArray(s.coldCorrectDates) ? s.coldCorrectDates : [],
                    is_mastered: streamEngine ? streamEngine.isQuestionMastered(s) : false,
                    last_outcome: s.lastOutcome || null,
                    last_seen_at: s.lastSeenTime > 0 ? new Date(s.lastSeenTime).toISOString() : null,
                    sources: s.sources || {}
                };
            })
            : [];

        return {
            export_meta: {
                format: TOPIC_RESULTS_FORMAT,
                generated_at: generatedAt.toISOString(),
                data_version: data.version || null,
                stats_schema_versions: {
                    telemetry: (window.telemetry && window.telemetry.logs && window.telemetry.logs.schemaVersion) || null,
                    stream_engine: streamState ? streamState.version : null,
                    profile: PROFILE_SCHEMA_VERSION
                },
                description: 'Сырые результаты ответов по темам Permiso B. Вердикт о готовности к экзамену не выносится: данные собраны для самостоятельной оценки.',
                sources: {
                    answers: 'Журнал событий телеметрии (localStorage: dgt_user_telemetry_v2)',
                    stream_engine: 'Агрегированный прогресс Stream (localStorage: dgt_stream_state_v1); на его основе строится освоение тем в приложении',
                    question_bank: 'Банк вопросов data.js: 14 тем по 38 вопросов'
                },
                definitions: {
                    answer: 'Одно нажатие варианта ответа в любом режиме.',
                    mode: {
                        exam: 'Экзаменационный билет (30 вопросов по всем темам).',
                        topic_test: 'Тест по одной теме.',
                        stream: 'Stream Infinito: адаптивный поток, ошибки возвращаются повторно.',
                        mistakes_drill: 'Кросс-темная отработка незакрытых ошибок (Mis Fallos).',
                        cifras_blitz: 'Блиц-тренажер по цифрам, срокам и исключениям (Cifras y Plazos).',
                        topic_reader_inline: 'Микро-вопрос внутри урока темы.',
                        unknown: 'Режим не удалось определить по старым записям.'
                    },
                    mode_source: {
                        recorded: 'Режим записан в событии.',
                        inferred: 'Режим восстановлен по порядку событий (записи без поля mode), может быть неточным.',
                        event_type: 'Режим однозначно задан типом события.'
                    },
                    is_first_attempt: 'true, если это первый ответ на данный вопрос за всю историю журнала. Повторные ответы (например, возврат ошибки в Stream) первой попыткой не считаются.',
                    accuracy_pct: 'correct / answers * 100 с точностью 0.1; null, если ответов нет.',
                    last_10_answers: 'Последние 10 ответов по теме в хронологическом порядке.',
                    last_7_days: 'Ответы за 7 суток до момента экспорта.',
                    questions_seen: 'Число разных вопросов темы, на которые есть хотя бы один ответ.',
                    exam_attempt: 'Восстановленная попытка билета: начинается с генерации билета или загрузки страницы; новая попытка начинается при повторной генерации билета, загрузке страницы или повторном ответе на тот же вопрос.',
                    passed: 'Критерий приложения: для билета correct >= total_questions - 3, для теста по теме correct >= 90% вопросов. Пропущенные вопросы считаются неверными.',
                    translation_peeks_before_answer: 'Число просмотров русского перевода этого вопроса (удержание не менее 250 мс), записанных до данного ответа.'
                },
                caveats: [
                    'Журнал событий и прогресс Stream хранятся в браузере и сбрасываются отдельно, поэтому answers и stream_engine могут расходиться.',
                    'Точность всех ответов завышается повторами: в Stream ошибки возвращаются до правильного ответа. Для экзаменационной оценки сравнивайте first_attempts.',
                    'В билете по 2 вопроса на тему, поэтому by_mode.exam по одной теме малоинформативен без учета нескольких билетов.'
                ]
            },
            totals: totals,
            topics: topics,
            exam_attempts: examAttempts,
            topic_test_attempts: topicTestAttempts,
            answers: answers.map(a => ({
                ts: a.ts,
                event_id: a.event_id,
                session_id: a.session_id,
                event_type: a.event_type,
                mode: a.mode,
                mode_source: a.mode_source,
                topic_id: a.topic_id,
                question_id: a.question_id,
                statement_id: a.statement_id,
                is_correct: a.is_correct,
                is_first_attempt: a.is_first_attempt,
                user_pick: a.user_pick,
                correct_index: a.correct_index,
                used_peek: a.used_peek,
                translation_peeks_before_answer: a.translation_peeks_before_answer,
                ticket_id: a.ticket_id,
                exam_attempt: a.exam_attempt,
                topic_test_attempt: a.topic_test_attempt
            })),
            stream_engine: {
                version: streamState ? streamState.version : null,
                migrated_from_version: streamState ? streamState.migratedFromVersion : null,
                migrations: streamState && Array.isArray(streamState.migrations) ? streamState.migrations : [],
                stats: streamState ? streamState.stats : null,
                question_stats: streamQuestionStats
            }
        };
    }

    function formatBucketCell(bucket) {
        if (!bucket || bucket.answers === 0) return '—';
        return `<span class="tr-pct">${bucket.accuracy_pct}%</span><span class="tr-count">${bucket.correct}/${bucket.answers}</span>`;
    }

    function formatShortDateTime(iso) {
        const d = new Date(iso);
        if (isNaN(d.getTime())) return '—';
        const pad = n => String(n).padStart(2, '0');
        return `${pad(d.getDate())}.${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    function renderTopicResultsTable(report) {
        const tbody = document.getElementById('topic-results-table-body');
        if (!tbody) return;

        const recentAnswersLabel = document.getElementById('topic-results-recent-answers-label');
        if (recentAnswersLabel) recentAnswersLabel.innerText = `Последние ${RECENT_ANSWERS_WINDOW}`;
        const recentDaysLabel = document.getElementById('topic-results-recent-days-label');
        if (recentDaysLabel) recentDaysLabel.innerText = `За ${RECENT_DAYS_WINDOW} дней`;

        const recentAnswersKey = `last_${RECENT_ANSWERS_WINDOW}_answers`;
        const hasAnswers = report && report.totals.all_answers.answers > 0;
        tbody.innerHTML = !hasAnswers
            ? '<tr><td colspan="8" style="color:var(--text-muted);">Ответов пока не записано.</td></tr>'
            : report.topics.map(t => `
                <tr>
                    <td class="topic-name">${t.topic_id}: ${escapeHtml(t.title_es)}</td>
                    <td class="num">${t.questions_seen}/${t.questions_in_bank}</td>
                    <td class="num">${formatBucketCell(t.all_answers)}</td>
                    <td class="num">${formatBucketCell(t.first_attempts)}</td>
                    <td class="num">${formatBucketCell(t[recentAnswersKey])}</td>
                    <td class="num">${formatBucketCell(t.last_7_days.all_answers)}</td>
                    <td class="num">${formatBucketCell(t.by_mode.exam)}</td>
                    <td>${t.last_answer_at ? formatShortDateTime(t.last_answer_at) : '—'}</td>
                </tr>
            `).join('');
    }

    function downloadJsonFile(payload, filename) {
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    function formatLocalFileStamp(date) {
        const pad = n => String(n).padStart(2, '0');
        return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}_${pad(date.getHours())}${pad(date.getMinutes())}`;
    }

    const topicResultsExportBtn = document.getElementById('btn-export-topic-results');
    if (topicResultsExportBtn) {
        topicResultsExportBtn.onclick = () => {
            downloadJsonFile(buildTopicResults(), `dgt_topic_results_${formatLocalFileStamp(new Date())}.json`);
        };
    }

    // Statement to Simulator scenario index mapping (canvas_simulator.js scenarios 0..9).
    // Priority rules live in Tema 6; incorporation is Tema 7, the tram definition is Tema 0.
    const STATEMENT_TO_SIM_MAP = {
        'T06_S04': 0, // Cruces sin señalizar: regla general de la derecha
        'T06_S11': 0, // Señal P-2: intersección con prioridad de la derecha
        'T06_S10': 2, // Vía con prioridad (R-3, P-1) frente a la vía secundaria
        'T06_S12': 2, // Señales de Ceda el Paso (R-1) y STOP (R-2)
        'T06_S30': 3, // Tramos de gran pendiente (>= 7%): preferencia del que sube
        'T06_S05': 4, // Excepción 1: vía pavimentada sobre sin pavimentar
        'T07_S05': 5, // Incorporación desde propiedad colindante o garaje: ceder el paso
        'T06_S20': 6, // Vehículos prioritarios en servicio de urgencia (señal V-1)
        'T06_S21': 6, // Conductores ordinarios ante vehículos prioritarios
        'T06_S06': 7, // Excepción 2: vehículos sobre raíles
        'T00_S10': 7, // El tranvía tiene prioridad de paso en las intersecciones
        'T06_S27': 8, // Estrechamiento sin señalizar: orden de vehículos
        'T06_S28': 8, // Orden de vehículos: autobuses antes que turismos
        'T06_S07': 9  // Excepción 3: glorietas, prioridad dentro del anillo
    };

    function renderSimulatorLinkHtml(statementId) {
        const scenarioIdx = STATEMENT_TO_SIM_MAP[statementId];
        if (scenarioIdx === undefined) return '';
        return `
            <div style="margin-top:10px;">
                <button class="btn-sim-link" onclick="window.openSimulatorScenario(${scenarioIdx})" style="display:inline-flex; align-items:center; gap:6px; background:rgba(56, 189, 248, 0.15); border:1px solid rgba(56, 189, 248, 0.4); color:#38bdf8; padding:6px 12px; border-radius:6px; font-size:12px; font-weight:600; cursor:pointer;">
                    🎮 Simular esta situación en el Laboratorio de Prioridad ➔
                </button>
            </div>
        `;
    }

    // Keep the category pills and the scenario tabs in step with the scenario shown in the modal
    function syncSimulatorScenarioControls(scenarioIdx) {
        document.querySelectorAll('.cat-pill').forEach(p => {
            p.classList.toggle('active', p.dataset.cat === 'all');
        });
        document.querySelectorAll('.scenario-btn').forEach(b => {
            b.classList.toggle('active', parseInt(b.dataset.scenario, 10) === scenarioIdx);
            b.style.display = '';
        });
    }

    // Canvas Simulator modal: must be visible before the canvas and its controls are
    // rendered, so hit-testing and the button panel match the laid-out canvas.
    function openSimulatorModal(scenarioIdx) {
        const modal = document.getElementById('simulator-modal');
        if (!modal || !roadSim) return;
        simulatorLayer.open();
        if (typeof scenarioIdx === 'number') {
            roadSim.setScenario(scenarioIdx);
            syncSimulatorScenarioControls(roadSim.currentScenarioIndex);
        }
        roadSim.render();
        roadSim.updateUI();

        if (window.telemetry) {
            window.telemetry.logEvent('simulator_modal_opened', {
                scenario_index: roadSim.currentScenarioIndex,
                requested_scenario: typeof scenarioIdx === 'number' ? scenarioIdx : null
            });
        }
    }
    window.openSimulatorModal = openSimulatorModal;

    function closeSimulatorModal() {
        simulatorLayer.close();
    }
    window.closeSimulatorModal = closeSimulatorModal;

    const closeSimulatorBtn = document.getElementById('close-simulator-modal');
    if (closeSimulatorBtn) {
        closeSimulatorBtn.onclick = () => closeSimulatorModal();
    }

    const simulatorModalEl = document.getElementById('simulator-modal');
    if (simulatorModalEl) {
        simulatorModalEl.addEventListener('click', (e) => {
            if (e.target === simulatorModalEl) closeSimulatorModal();
        });
    }

    window.openSimulatorScenario = function(idx) {
        openSimulatorModal(idx);
    };

    // Escape closes the topmost contextual modal (the simulator can sit above a lesson)
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (simulatorModalEl && simulatorModalEl.classList.contains('active')) {
            closeSimulatorModal();
            return;
        }
        if (telemetryModalEl && telemetryModalEl.classList.contains('active')) {
            closeTelemetryModal();
            return;
        }
        if (tooltip && tooltip.style.display === 'block' && tooltip.classList.contains('mobile-vocab-sheet')) {
            hideVocabTooltip();
            return;
        }
        if (levelUpLayer.isOpen()) {
            levelUpLayer.close();
            return;
        }
        if (readerLayer.isOpen()) {
            closeTopicReader();
            return;
        }
        if (streamStatsLayer.isOpen()) {
            streamStatsLayer.close();
            return;
        }
        if (flashcardLayer.isOpen()) flashcardLayer.close();
    });

    // Canvas Simulator Scenario buttons
    document.querySelectorAll('.scenario-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.scenario-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const idx = parseInt(btn.dataset.scenario);
            if (roadSim) roadSim.setScenario(idx);
        });
    });

    // Category Filter Pills
    document.querySelectorAll('.cat-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            const cat = pill.dataset.cat;
            let firstVisibleScenario = null;
            document.querySelectorAll('.scenario-btn').forEach(btn => {
                const btnCat = btn.dataset.cat;
                if (cat === 'all' || btnCat === cat) {
                    btn.style.display = '';
                    if (firstVisibleScenario === null) {
                        firstVisibleScenario = parseInt(btn.dataset.scenario);
                    }
                } else {
                    btn.style.display = 'none';
                }
            });
            // If current scenario is hidden, switch to the first visible one
            if (roadSim && firstVisibleScenario !== null) {
                const currentBtn = document.querySelector(`.scenario-btn[data-scenario="${roadSim.currentScenarioIndex}"]`);
                if (currentBtn && currentBtn.style.display === 'none') {
                    document.querySelectorAll('.scenario-btn').forEach(b => b.classList.remove('active'));
                    const targetBtn = document.querySelector(`.scenario-btn[data-scenario="${firstVisibleScenario}"]`);
                    if (targetBtn) targetBtn.classList.add('active');
                    roadSim.setScenario(firstVisibleScenario);
                }
            }
        });
    });

    // Random Scenario Challenge Button
    const btnRandom = document.getElementById('btn-random-scenario');
    if (btnRandom) {
        btnRandom.onclick = () => {
            if (!roadSim || !roadSim.scenarios) return;
            const total = roadSim.scenarios.length;
            let nextIdx = Math.floor(Math.random() * total);
            if (nextIdx === roadSim.currentScenarioIndex) {
                nextIdx = (nextIdx + 1) % total;
            }
            // Show all buttons and reset category pill
            document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('active', p.dataset.cat === 'all'));
            document.querySelectorAll('.scenario-btn').forEach(b => {
                b.style.display = '';
                b.classList.toggle('active', parseInt(b.dataset.scenario) === nextIdx);
            });
            roadSim.setScenario(nextIdx);
        };
    }

    // Hint Button
    const btnHint = document.getElementById('btn-hint-scenario');
    if (btnHint) {
        btnHint.onclick = () => {
            if (!roadSim || !roadSim.scenarios) return;
            const scenario = roadSim.scenarios[roadSim.currentScenarioIndex];
            const resultEl = document.getElementById('canvas-feedback');
            if (resultEl && scenario) {
                resultEl.className = 'feedback-box info';
                resultEl.innerHTML = `
                    <div style="display:flex; align-items:center; gap:6px; margin-bottom:4px;">
                        <span class="badge" style="background:#f59e0b; color:#0f172a; font-size:10px; font-weight:700; padding:2px 6px; border-radius:4px;">💡 PISTA DGT</span>
                        <span style="font-size:11px; color:#fbbf24; font-weight:600;">${scenario.dgtArticle || 'RGC'}</span>
                    </div>
                    <strong>Pauta de prioridad:</strong> ${scenario.hint || scenario.description_es}
                    ${scenario.trapWarning ? `<br><small style="color:#fde047; margin-top:4px; display:inline-block;"><strong>⚠️ Cuidado con la trampa:</strong> ${scenario.trapWarning}</small>` : ''}
                `;
            }
        };
    }

    const resetCanvasBtn = document.getElementById('btn-reset-canvas');
    if (resetCanvasBtn) {
        resetCanvasBtn.onclick = () => {
            if (roadSim) roadSim.resetScenario();
        };
    }

    function updateHeaderStats() {
        const levelInfo = getLevelInfo(state.xp);

        const badgeEl = document.getElementById('header-level-badge');
        const titleEl = document.getElementById('header-level-title');
        const xpEl = document.getElementById('header-xp');
        const barFill = document.getElementById('header-xp-bar-fill');
        const barContainer = document.getElementById('header-xp-bar-container');
        const heartsEl = document.getElementById('header-hearts');
        const streakEl = document.getElementById('header-streak');

        if (badgeEl) badgeEl.innerText = `Nivel ${levelInfo.level}`;
        if (titleEl) titleEl.innerText = `${levelInfo.icon} ${levelInfo.title}`;
        if (xpEl) xpEl.innerText = `${state.xp} XP`;
        if (barFill) barFill.style.width = `${levelInfo.progressPercent}%`;
        if (barContainer) {
            barContainer.title = levelInfo.maxXp === Infinity 
                ? `${state.xp} XP (Nivel máximo)`
                : `${state.xp} / ${levelInfo.maxXp} XP (Nivel ${levelInfo.level} ➔ ${levelInfo.level + 1})`;
        }
        if (heartsEl) heartsEl.innerText = `${state.hearts}/${state.maxHearts}`;
        if (streakEl) streakEl.innerText = `${state.streak} días`;
    }

    // After a reload the browser still holds the entries of the layers that were open. The entry of a
    // mission run reopens that run; entries of layers that cannot be reopened are stepped over.
    function syncHistoryAfterLoad() {
        const entry = navLayers.loadedEntry();
        if (!entry || !entry.depth) return;
        if (entry.kind === 'mission' && restoreMissionLayer()) return;
        history.back();
    }

    // Initial render
    restoreActiveMission();
    renderTopics();
    renderQuiz();
    renderGlossaryView();
    updateHeaderStats();
    updateMistakesBadge();
    syncHistoryAfterLoad();

    const levelStatItem = document.querySelector('.stat-item-level');
    if (levelStatItem) {
        levelStatItem.style.cursor = 'pointer';
        levelStatItem.title = 'Haz clic para ver tu rango y progreso de nivel';
        levelStatItem.addEventListener('click', () => {
            showLevelUpCelebration(getLevelInfo(state.xp));
        });
    }
});
