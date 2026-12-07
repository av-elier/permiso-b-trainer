/**
 * Permiso B Gamified - Single-User Product Telemetry & Analytics Engine
 * Tracks user interactions, mistakes, vocabulary queries, translation peeks,
 * and time spent to allow continuous product iteration tailored to the user.
 */

const TELEMETRY_IDLE_TIMEOUT_MS = 30 * 60 * 1000;
const TELEMETRY_SCHEMA_VERSION = 2;
// Answer events recorded in cold-test conditions (a wrong answer costs a life or breaks the streak).
const TELEMETRY_COLD_ANSWER_EVENTS = ['quiz_answer', 'stream_answer'];

class TelemetryEngine {
    constructor() {
        this.storageKey = 'dgt_user_telemetry_v2';
        this.schemaVersion = TELEMETRY_SCHEMA_VERSION;
        this.sessionStartTime = Date.now();
        this.currentSessionId = 'sess_' + Date.now();
        this.lastActivityTimestamp = Date.now();
        this.logs = this.loadLogs();
        this.listeners = [];
        // Stats are a projection of the event log: rebuild so logs written by older
        // versions (which skipped stream_answer) get corrected KPIs without a reset.
        this.rebuildStats();
        this.logEvent('session_start', {
            userAgent: navigator.userAgent,
            timestamp: new Date().toISOString()
        });
    }

    loadLogs() {
        const createEmpty = () => ({
            schemaVersion: TELEMETRY_SCHEMA_VERSION,
            migratedFromVersion: null,
            sessions: [],
            events: [],
            stats: this.getInitialStats()
        });
        try {
            const data = localStorage.getItem(this.storageKey);
            if (!data) return createEmpty();
            const parsed = JSON.parse(data);
            if (!parsed || typeof parsed !== 'object') return createEmpty();
            const prevVersion = typeof parsed.schemaVersion === 'number' ? parsed.schemaVersion : 1;
            const normalized = {
                schemaVersion: TELEMETRY_SCHEMA_VERSION,
                migratedFromVersion: prevVersion < TELEMETRY_SCHEMA_VERSION
                    ? prevVersion
                    : (parsed.migratedFromVersion !== undefined ? parsed.migratedFromVersion : null),
                sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
                events: Array.isArray(parsed.events) ? parsed.events : [],
                stats: parsed.stats || this.getInitialStats()
            };
            return normalized;
        } catch (e) {
            console.error('Failed to load telemetry from localStorage', e);
            return createEmpty();
        }
    }

    getInitialStats() {
        return {
            totalEvents: 0,
            vocabularyTaps: {},          // term -> count
            translationPeeks: {},        // question_id/context -> { count, totalDwellMs }
            questionsWithPeeks: new Set(),
            topicErrors: {},             // topic_id -> count
            topicSuccesses: {},          // topic_id -> count
            trapsTriggered: {},          // trap_id -> count
            quizAttempts: 0,             // quiz_answer + stream_answer
            quizCorrect: 0,
            inlineAttempts: 0,           // statement_quiz_answered (open-book, kept apart from cold answers)
            inlineCorrect: 0,
            canvasAttempts: 0,
            canvasErrors: 0,
            timeSpentSeconds: 0
        };
    }

    saveLogs() {
        try {
            // Convert any Set to array for serialization
            const toSave = JSON.parse(JSON.stringify(this.logs));
            localStorage.setItem(this.storageKey, JSON.stringify(toSave));
            this.notifyListeners();
        } catch (e) {
            console.error('Failed to save telemetry to localStorage', e);
        }
    }

    logEvent(eventType, payload = {}) {
        const now = Date.now();
        if (now - this.lastActivityTimestamp > TELEMETRY_IDLE_TIMEOUT_MS) {
            // A tab left open for days must not report one multi-day session.
            this.lastActivityTimestamp = now;
            this.currentSessionId = 'sess_' + now;
            this.sessionStartTime = now;
            this.logEvent('session_start', {
                reason: 'idle_timeout',
                userAgent: navigator.userAgent,
                timestamp: new Date().toISOString()
            });
        }
        this.lastActivityTimestamp = now;

        const event = {
            id: 'evt_' + Math.random().toString(36).substr(2, 9),
            schemaVersion: TELEMETRY_SCHEMA_VERSION,
            sessionId: this.currentSessionId,
            timestamp: new Date().toISOString(),
            timeSinceSessionStartMs: now - this.sessionStartTime,
            eventType: eventType,
            payload: payload
        };

        this.logs.events.push(event);
        this.updateStats(event);
        this.saveLogs();
        return event;
    }

    // quiz_answer carries topic_id (or tema_id in topic tests); stream_answer carries topic_id.
    resolveTopicId(p) {
        const raw = (p.topic_id !== undefined && p.topic_id !== null) ? p.topic_id
            : (p.tema_id !== undefined && p.tema_id !== null) ? p.tema_id : 'unknown';
        if (typeof raw === 'string' && raw.trim() !== '' && !isNaN(Number(raw))) return Number(raw);
        return raw;
    }

    rebuildStats() {
        this.logs.stats = this.getInitialStats();
        for (const event of this.logs.events) {
            this.updateStats(event);
        }
    }

    updateStats(event) {
        this.logs.stats.totalEvents++;
        const p = event.payload || {};

        if (event.eventType === 'vocabulary_lookup') {
            const word = p.term_es || p.word || 'unknown';
            this.logs.stats.vocabularyTaps[word] = (this.logs.stats.vocabularyTaps[word] || 0) + 1;
        } 
        else if (event.eventType === 'translation_peek') {
            const qId = p.question_id || p.context || 'general';
            if (!this.logs.stats.translationPeeks[qId]) {
                this.logs.stats.translationPeeks[qId] = { count: 0, totalDwellMs: 0, targets: {} };
            }
            this.logs.stats.translationPeeks[qId].count++;
            this.logs.stats.translationPeeks[qId].totalDwellMs += (p.dwell_ms || 0);
            
            const target = p.target || 'question';
            this.logs.stats.translationPeeks[qId].targets[target] = 
                (this.logs.stats.translationPeeks[qId].targets[target] || 0) + 1;
        }
        else if (TELEMETRY_COLD_ANSWER_EVENTS.indexOf(event.eventType) !== -1) {
            this.logs.stats.quizAttempts++;
            const tId = this.resolveTopicId(p);
            if (p.is_correct) {
                this.logs.stats.quizCorrect++;
                this.logs.stats.topicSuccesses[tId] = (this.logs.stats.topicSuccesses[tId] || 0) + 1;
            } else {
                this.logs.stats.topicErrors[tId] = (this.logs.stats.topicErrors[tId] || 0) + 1;
                if (p.trap_id) {
                    this.logs.stats.trapsTriggered[p.trap_id] = (this.logs.stats.trapsTriggered[p.trap_id] || 0) + 1;
                }
            }
        }
        else if (event.eventType === 'statement_quiz_answered') {
            this.logs.stats.inlineAttempts++;
            if (p.is_correct) {
                this.logs.stats.inlineCorrect++;
            }
        }
        else if (event.eventType === 'canvas_decision') {
            this.logs.stats.canvasAttempts++;
            if (!p.is_correct) {
                this.logs.stats.canvasErrors++;
            }
        }
    }

    subscribe(callback) {
        this.listeners.push(callback);
    }

    notifyListeners() {
        for (const cb of this.listeners) {
            try { cb(this.getSummary()); } catch (err) {}
        }
    }

    // Spanish Independence: share of cold answers (quiz_answer + stream_answer) given before any
    // translation_peek was recorded for the same question_id. Peeks are matched per question in
    // chronological order, so peeks on questions never answered in a cold mode cannot reduce the index.
    computeIndependenceFromEvents() {
        const peeksByQuestion = {};
        let coldAnswers = 0;
        let independentColdAnswers = 0;
        let examAnswers = 0;
        let examIndependentAnswers = 0;
        let inExamContext = false;

        for (const ev of this.logs.events) {
            const p = ev.payload || {};
            if (ev.eventType === 'exam_ticket_generated' || ev.eventType === 'simulacro_started') {
                inExamContext = true;
            } else if (
                ev.eventType === 'topic_quiz_started' ||
                ev.eventType === 'stream_mode_started' ||
                ev.eventType === 'mistakes_drill_started' ||
                ev.eventType === 'cifras_blitz_started' ||
                ev.eventType === 'daily_mission_started'
            ) {
                inExamContext = false;
            } else if (ev.eventType === 'translation_peek') {
                if (p.question_id) {
                    peeksByQuestion[p.question_id] = (peeksByQuestion[p.question_id] || 0) + 1;
                }
            } else if (TELEMETRY_COLD_ANSWER_EVENTS.indexOf(ev.eventType) !== -1) {
                const independent = typeof p.used_peek === 'boolean'
                    ? !p.used_peek
                    : !(p.question_id && peeksByQuestion[p.question_id]);
                if (p.question_id) {
                    delete peeksByQuestion[p.question_id];
                }
                coldAnswers++;
                if (independent) independentColdAnswers++;
                // Logs predating payload.mode fall back to the exam-ticket context.
                const isExam = ev.eventType === 'quiz_answer' && (p.mode === 'exam' || (p.mode === undefined && inExamContext));
                if (isExam) {
                    examAnswers++;
                    if (independent) examIndependentAnswers++;
                }
            }
        }

        return {
            coldAnswers,
            independentColdAnswers,
            examAnswers,
            examIndependentAnswers
        };
    }

    getSummary() {
        const stats = this.logs.stats;
        const totalQuiz = stats.quizAttempts;
        const quizAccuracy = totalQuiz > 0 ? Math.round((stats.quizCorrect / totalQuiz) * 100) : 0;
        const independence = this.computeIndependenceFromEvents();
        
        // Count total translation peeks
        let totalPeeks = 0;
        let totalPeekDwellMs = 0;
        const peeksEntries = Object.entries(stats.translationPeeks || {});
        peeksEntries.forEach(([_, data]) => {
            totalPeeks += data.count;
            totalPeekDwellMs += data.totalDwellMs;
        });

        const spanishIndependenceIndex = independence.coldAnswers > 0
            ? Math.round((independence.independentColdAnswers / independence.coldAnswers) * 100)
            : 100;
        const examIndependenceIndex = independence.examAnswers > 0
            ? Math.round((independence.examIndependentAnswers / independence.examAnswers) * 100)
            : 100;

        // Top queried vocabulary words
        const sortedVocab = Object.entries(stats.vocabularyTaps || {})
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10);

        // Top error topics
        const sortedErrors = Object.entries(stats.topicErrors || {})
            .sort((a, b) => b[1] - a[1]);

        return {
            totalEvents: stats.totalEvents,
            sessionDurationSeconds: Math.round((Date.now() - this.sessionStartTime) / 1000),
            quizAttempts: stats.quizAttempts,
            quizCorrect: stats.quizCorrect,
            quizAccuracy: quizAccuracy,
            inlineAttempts: stats.inlineAttempts || 0,
            inlineCorrect: stats.inlineCorrect || 0,
            totalPeeks: totalPeeks,
            avgPeekDwellSeconds: totalPeeks > 0 ? (totalPeekDwellMs / totalPeeks / 1000).toFixed(1) : 0,
            spanishIndependenceIndex: spanishIndependenceIndex,
            examIndependenceIndex: examIndependenceIndex,
            canvasAttempts: stats.canvasAttempts,
            canvasErrors: stats.canvasErrors,
            topQueriedWords: sortedVocab,
            topErrorTopics: sortedErrors,
            trapsTriggered: stats.trapsTriggered || {},
            rawEventsCount: this.logs.events.length
        };
    }

    exportJSON() {
        const exportObj = {
            schemaVersion: this.logs.schemaVersion || TELEMETRY_SCHEMA_VERSION,
            migratedFromVersion: this.logs.migratedFromVersion !== undefined ? this.logs.migratedFromVersion : null,
            dataVersion: (typeof window !== 'undefined' && window.DGT_DATA && window.DGT_DATA.version) || null,
            exportTimestamp: new Date().toISOString(),
            currentSessionId: this.currentSessionId,
            summary: this.getSummary(),
            stats: this.logs.stats,
            events: this.logs.events
        };

        const jsonStr = JSON.stringify(exportObj, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dgt_user_session_logs_${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    reset() {
        localStorage.removeItem(this.storageKey);
        this.logs = {
            schemaVersion: TELEMETRY_SCHEMA_VERSION,
            migratedFromVersion: null,
            sessions: [],
            events: [],
            stats: this.getInitialStats()
        };
        this.sessionStartTime = Date.now();
        this.currentSessionId = 'sess_' + Date.now();
        this.lastActivityTimestamp = Date.now();
        this.saveLogs();
    }
}

// Global singleton instance
window.telemetry = new TelemetryEngine();
