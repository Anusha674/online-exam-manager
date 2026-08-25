// LocalStorage Helper Utility for Exam Engine Persistence
const KEYS = {
  HISTORY: 'online_exam_history_v1',
  CUSTOM_EXAMS: 'online_exam_custom_exams_v1',
  THEME: 'online_exam_theme_v1',
  AUDIO: 'online_exam_audio_v1',
  LEADERBOARD: 'online_exam_leaderboard_v1',
  STUDY_NOTES: 'online_exam_notes_v1'
};

export const Storage = {
  getHistory() {
    try {
      const data = localStorage.getItem(KEYS.HISTORY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Failed to load history', e);
      return [];
    }
  },

  saveAttempt(attemptRecord) {
    try {
      const history = this.getHistory();
      history.unshift({
        id: 'attempt_' + Date.now(),
        timestamp: new Date().toISOString(),
        formattedDate: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        ...attemptRecord
      });
      localStorage.setItem(KEYS.HISTORY, JSON.stringify(history));
      this.updateLeaderboard(attemptRecord);
      return true;
    } catch (e) {
      console.error('Failed to save attempt', e);
      return false;
    }
  },

  clearHistory() {
    localStorage.removeItem(KEYS.HISTORY);
  },

  getCustomExams() {
    try {
      const data = localStorage.getItem(KEYS.CUSTOM_EXAMS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  saveCustomExam(examObj) {
    try {
      const exams = this.getCustomExams();
      exams.unshift(examObj);
      localStorage.setItem(KEYS.CUSTOM_EXAMS, JSON.stringify(exams));
      return true;
    } catch (e) {
      return false;
    }
  },

  getTheme() {
    return localStorage.getItem(KEYS.THEME) || 'light';
  },

  setTheme(theme) {
    localStorage.setItem(KEYS.THEME, theme);
  },

  getAudioEnabled() {
    return localStorage.getItem(KEYS.AUDIO) !== 'false';
  },

  setAudioEnabled(enabled) {
    localStorage.setItem(KEYS.AUDIO, enabled ? 'true' : 'false');
  },

  getStudyNotes() {
    try {
      const data = localStorage.getItem(KEYS.STUDY_NOTES);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  },

  saveStudyNote(questionKey, noteText) {
    try {
      const notes = this.getStudyNotes();
      notes[questionKey] = noteText;
      localStorage.setItem(KEYS.STUDY_NOTES, JSON.stringify(notes));
    } catch (e) {
      console.error(e);
    }
  },

  getLeaderboard() {
    try {
      const data = localStorage.getItem(KEYS.LEADERBOARD);
      if (data) return JSON.parse(data);
    } catch (e) {}

    return [
      { name: 'Alex Johnson', examTitle: 'JavaScript ES6+ & React Mastery', score: 8, total: 8, percentage: 100, date: '2026-08-20' },
      { name: 'Sophia Chen', examTitle: 'Frontend Web Development Fundamentals', score: 8, total: 8, percentage: 100, date: '2026-08-21' },
      { name: 'David Kumar', examTitle: 'Python & Data Science Essentials', score: 7, total: 7, percentage: 100, date: '2026-08-22' },
      { name: 'Emma Wilson', examTitle: 'AI & Machine Learning Fundamentals', score: 5, total: 6, percentage: 83, date: '2026-08-22' },
      { name: 'Ryan Patel', examTitle: 'General Aptitude & Logical Reasoning', score: 5, total: 6, percentage: 83, date: '2026-08-23' }
    ];
  },

  updateLeaderboard(attemptRecord) {
    try {
      let leaderboard = this.getLeaderboard();
      leaderboard.push({
        name: attemptRecord.userName || 'Student User',
        examTitle: attemptRecord.examTitle,
        score: attemptRecord.score,
        total: attemptRecord.totalQuestions,
        percentage: attemptRecord.percentage,
        date: new Date().toISOString().split('T')[0]
      });
      leaderboard.sort((a, b) => b.percentage - a.percentage);
      leaderboard = leaderboard.slice(0, 15);
      localStorage.setItem(KEYS.LEADERBOARD, JSON.stringify(leaderboard));
    } catch (e) {
      console.error(e);
    }
  }
};
