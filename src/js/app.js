import { EXAMS_DATABASE } from './questionsData.js';
import { Storage } from './storage.js';
import { ExamEngine } from './examEngine.js';

// Web Audio API Synthesizer for UI sound FX
class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = Storage.getAudioEnabled();
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  }

  playClick() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(200, this.ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  playVictory() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime + idx * 0.1);
      gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + idx * 0.1 + 0.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + idx * 0.1);
      osc.stop(this.ctx.currentTime + idx * 0.1 + 0.2);
    });
  }
}

class App {
  constructor() {
    this.activeSection = 'home';
    this.activeEngine = null;
    this.selectedExamData = null;
    this.candidateName = 'Student User';
    this.lastResult = null;
    this.sound = new SoundFX();
    
    this.initElements();
    this.initEvents();
    this.initTheme();
    this.renderExamList();
    this.renderHistoryTable();
    this.renderLeaderboard();
    this.initAdminForm();
  }

  initElements() {
    this.navItems = document.querySelectorAll('.nav-item');
    this.sections = document.querySelectorAll('.page-section');
    this.themeToggleBtn = document.getElementById('themeToggleBtn');
    this.audioToggleBtn = document.getElementById('audioToggleBtn');
    this.navUserName = document.getElementById('navUserName');

    this.heroExploreBtn = document.getElementById('heroExploreBtn');
    this.heroDemoBtn = document.getElementById('heroDemoBtn');

    this.examSearchInput = document.getElementById('examSearchInput');
    this.categoryFilter = document.getElementById('categoryFilter');
    this.difficultyFilter = document.getElementById('difficultyFilter');
    this.examCardsGrid = document.getElementById('examCardsGrid');

    this.startExamModal = document.getElementById('startExamModal');
    this.modalExamTitle = document.getElementById('modalExamTitle');
    this.modalExamMeta = document.getElementById('modalExamMeta');
    this.candidateNameInput = document.getElementById('candidateNameInput');
    this.shuffleQuestionsToggle = document.getElementById('shuffleQuestionsToggle');
    this.confirmStartBtn = document.getElementById('confirmStartBtn');
    this.cancelStartBtn = document.getElementById('cancelStartBtn');
    this.closeStartModalBtn = document.getElementById('closeStartModalBtn');

    this.activeExamCategory = document.getElementById('activeExamCategory');
    this.activeExamTitle = document.getElementById('activeExamTitle');
    this.timerCountdown = document.getElementById('timerCountdown');
    this.timerCard = document.getElementById('timerCard');
    this.submitExamTopBtn = document.getElementById('submitExamTopBtn');
    this.questionNumBadge = document.getElementById('questionNumBadge');
    this.markReviewBtn = document.getElementById('markReviewBtn');
    this.clearAnswerBtn = document.getElementById('clearAnswerBtn');
    this.questionTextBox = document.getElementById('questionTextBox');
    this.optionsContainer = document.getElementById('optionsContainer');
    this.prevQuestionBtn = document.getElementById('prevQuestionBtn');
    this.nextQuestionBtn = document.getElementById('nextQuestionBtn');
    this.paletteGrid = document.getElementById('paletteGrid');
    this.sumAnsweredCount = document.getElementById('sumAnsweredCount');
    this.sumUnansweredCount = document.getElementById('sumUnansweredCount');
    this.sumMarkedCount = document.getElementById('sumMarkedCount');

    this.submitConfirmModal = document.getElementById('submitConfirmModal');
    this.closeSubmitModalBtn = document.getElementById('closeSubmitModalBtn');
    this.cancelSubmitBtn = document.getElementById('cancelSubmitBtn');
    this.finalSubmitBtn = document.getElementById('finalSubmitBtn');
    this.confirmAnswered = document.getElementById('confirmAnswered');
    this.confirmUnanswered = document.getElementById('confirmUnanswered');
    this.confirmMarked = document.getElementById('confirmMarked');

    this.resultHeroCard = document.getElementById('resultHeroCard');
    this.resultBadgeIcon = document.getElementById('resultBadgeIcon');
    this.resultStatusHeading = document.getElementById('resultStatusHeading');
    this.resultStatusSub = document.getElementById('resultStatusSub');
    this.circleProgress = document.getElementById('circleProgress');
    this.scorePercentVal = document.getElementById('scorePercentVal');
    this.scoreFractionVal = document.getElementById('scoreFractionVal');
    this.resCandidateName = document.getElementById('resCandidateName');
    this.resExamTitle = document.getElementById('resExamTitle');
    this.resTimeSpent = document.getElementById('resTimeSpent');
    this.resPassingReq = document.getElementById('resPassingReq');
    this.resCorrectCount = document.getElementById('resCorrectCount');
    this.resWrongCount = document.getElementById('resWrongCount');
    this.resSkippedCount = document.getElementById('resSkippedCount');
    this.resAccuracyRate = document.getElementById('resAccuracyRate');
    this.reviewQuestionsList = document.getElementById('reviewQuestionsList');
    this.downloadCertBtn = document.getElementById('downloadCertBtn');
    this.retakeExamBtn = document.getElementById('retakeExamBtn');
    this.backToExamsBtn = document.getElementById('backToExamsBtn');

    // Certificate Modal
    this.certificateModal = document.getElementById('certificateModal');
    this.closeCertModalBtn = document.getElementById('closeCertModalBtn');
    this.dismissCertBtn = document.getElementById('dismissCertBtn');
    this.printCertBtn = document.getElementById('printCertBtn');
    this.certCandidateName = document.getElementById('certCandidateName');
    this.certExamTitle = document.getElementById('certExamTitle');
    this.certScoreVal = document.getElementById('certScoreVal');
    this.certDateVal = document.getElementById('certDateVal');
    this.certCodeVal = document.getElementById('certCodeVal');

    this.historyTableBody = document.getElementById('historyTableBody');
    this.emptyHistoryState = document.getElementById('emptyHistoryState');
    this.clearHistoryBtn = document.getElementById('clearHistoryBtn');

    this.leaderboardPodium = document.getElementById('leaderboardPodium');
    this.leaderboardTableBody = document.getElementById('leaderboardTableBody');

    this.adminExamForm = document.getElementById('adminExamForm');
    this.questionsBuilderContainer = document.getElementById('questionsBuilderContainer');
    this.addQuestionFormBtn = document.getElementById('addQuestionFormBtn');
  }

  initTheme() {
    const savedTheme = Storage.getTheme();
    document.documentElement.setAttribute('data-theme', savedTheme);
    this.themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      Storage.setTheme(next);
      this.sound.playClick();
    });

    this.audioToggleBtn.addEventListener('click', () => {
      this.sound.enabled = !this.sound.enabled;
      Storage.setAudioEnabled(this.sound.enabled);
      this.audioToggleBtn.style.opacity = this.sound.enabled ? '1' : '0.4';
      if (this.sound.enabled) this.sound.playClick();
    });
    this.audioToggleBtn.style.opacity = this.sound.enabled ? '1' : '0.4';
  }

  initEvents() {
    this.navItems.forEach(item => {
      item.addEventListener('click', () => {
        this.sound.playClick();
        const target = item.getAttribute('data-target');
        this.navigateToSection(target);
      });
    });

    document.getElementById('brandLogo').addEventListener('click', (e) => {
      e.preventDefault();
      this.navigateToSection('home');
    });

    this.heroExploreBtn.addEventListener('click', () => this.navigateToSection('exams'));
    this.heroDemoBtn.addEventListener('click', () => {
      const demoExam = EXAMS_DATABASE[0];
      this.openStartModal(demoExam);
    });

    document.querySelectorAll('.subject-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        this.sound.playClick();
        const category = chip.getAttribute('data-category');
        this.categoryFilter.value = category;
        this.navigateToSection('exams');
        this.renderExamList();
      });
    });

    document.querySelectorAll('.footer-col a[data-jump]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = link.getAttribute('data-jump');
        this.navigateToSection(target);
      });
    });

    this.examSearchInput.addEventListener('input', () => this.renderExamList());
    this.categoryFilter.addEventListener('change', () => this.renderExamList());
    this.difficultyFilter.addEventListener('change', () => this.renderExamList());

    this.closeStartModalBtn.addEventListener('click', () => this.closeStartModal());
    this.cancelStartBtn.addEventListener('click', () => this.closeStartModal());
    this.confirmStartBtn.addEventListener('click', () => this.startActiveExam());

    this.closeSubmitModalBtn.addEventListener('click', () => this.closeSubmitModal());
    this.cancelSubmitBtn.addEventListener('click', () => this.closeSubmitModal());
    this.finalSubmitBtn.addEventListener('click', () => {
      this.closeSubmitModal();
      this.finalizeExamSubmission();
    });

    this.prevQuestionBtn.addEventListener('click', () => {
      this.sound.playClick();
      if (this.activeEngine) {
        this.activeEngine.prevQuestion();
        this.renderActiveQuestion();
      }
    });

    this.nextQuestionBtn.addEventListener('click', () => {
      this.sound.playClick();
      if (this.activeEngine) {
        this.activeEngine.nextQuestion();
        this.renderActiveQuestion();
      }
    });

    this.clearAnswerBtn.addEventListener('click', () => {
      this.sound.playClick();
      if (this.activeEngine) {
        this.activeEngine.clearAnswer();
        this.renderActiveQuestion();
      }
    });

    this.markReviewBtn.addEventListener('click', () => {
      this.sound.playClick();
      if (this.activeEngine) {
        this.activeEngine.toggleMarkForReview();
        this.renderActiveQuestion();
      }
    });

    this.submitExamTopBtn.addEventListener('click', () => this.openSubmitModal());

    this.downloadCertBtn.addEventListener('click', () => this.openCertificateModal());
    this.closeCertModalBtn.addEventListener('click', () => this.certificateModal.classList.add('hidden'));
    this.dismissCertBtn.addEventListener('click', () => this.certificateModal.classList.add('hidden'));
    this.printCertBtn.addEventListener('click', () => window.print());

    this.retakeExamBtn.addEventListener('click', () => {
      if (this.selectedExamData) {
        this.openStartModal(this.selectedExamData);
      } else {
        this.navigateToSection('exams');
      }
    });
    this.backToExamsBtn.addEventListener('click', () => this.navigateToSection('exams'));

    this.clearHistoryBtn.addEventListener('click', () => {
      if (confirm('Clear exam attempt history?')) {
        Storage.clearHistory();
        this.renderHistoryTable();
      }
    });
  }

  navigateToSection(sectionId) {
    if (this.activeEngine && !this.activeEngine.isSubmitted && sectionId !== 'active-exam') {
      if (!confirm('Leave current exam? Your progress will be submitted.')) {
        return;
      } else {
        this.finalizeExamSubmission();
      }
    }

    this.activeSection = sectionId;
    this.navItems.forEach(item => {
      item.classList.toggle('active', item.getAttribute('data-target') === sectionId);
    });

    this.sections.forEach(sec => {
      sec.classList.toggle('active', sec.id === `sec-${sectionId}`);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (sectionId === 'history') this.renderHistoryTable();
    if (sectionId === 'leaderboard') this.renderLeaderboard();
  }

  getAllExams() {
    const customExams = Storage.getCustomExams();
    return [...EXAMS_DATABASE, ...customExams];
  }

  renderExamList() {
    const query = this.examSearchInput.value.toLowerCase().trim();
    const category = this.categoryFilter.value;
    const difficulty = this.difficultyFilter.value;

    const allExams = this.getAllExams();

    const filtered = allExams.filter(exam => {
      const matchQuery = exam.title.toLowerCase().includes(query) ||
                         exam.subject.toLowerCase().includes(query) ||
                         exam.category.toLowerCase().includes(query);
      const matchCat = category === 'ALL' || exam.category === category;
      const matchDiff = difficulty === 'ALL' || exam.difficulty === difficulty;
      return matchQuery && matchCat && matchDiff;
    });

    this.examCardsGrid.innerHTML = '';

    if (filtered.length === 0) {
      this.examCardsGrid.innerHTML = `
        <div class="empty-state w-full">
          <div class="empty-icon">🔍</div>
          <h3>No Exams Match Filter</h3>
          <p>Try adjusting your search query or filters.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(exam => {
      const card = document.createElement('div');
      card.className = 'exam-card';
      card.innerHTML = `
        <div>
          <div class="exam-card-header">
            <span class="category-tag">${exam.category}</span>
            <span class="difficulty-badge difficulty-${exam.difficulty}">${exam.difficulty}</span>
          </div>
          <h3 class="exam-card-title">${exam.title}</h3>
          <p class="exam-card-desc">${exam.description}</p>
        </div>

        <div>
          <div class="exam-card-meta">
            <div class="meta-item">${exam.durationInMinutes} mins</div>
            <div class="meta-item">${exam.questions.length} Questions</div>
            <div class="meta-item">Pass: ${exam.passingScore}%</div>
          </div>
          <button class="btn btn-primary w-full start-btn-trigger">
            Start Exam
          </button>
        </div>
      `;

      card.querySelector('.start-btn-trigger').addEventListener('click', () => {
        this.sound.playClick();
        this.openStartModal(exam);
      });

      this.examCardsGrid.appendChild(card);
    });
  }

  openStartModal(exam) {
    this.selectedExamData = exam;
    this.modalExamTitle.textContent = exam.title;
    this.modalExamMeta.innerHTML = `
      <div class="meta-item"><strong>Category:</strong> ${exam.category}</div>
      <div class="meta-item"><strong>Duration:</strong> ${exam.durationInMinutes} Minutes</div>
      <div class="meta-item"><strong>Total Questions:</strong> ${exam.questions.length}</div>
      <div class="meta-item"><strong>Passing Score:</strong> ${exam.passingScore}%</div>
    `;
    this.startExamModal.classList.remove('hidden');
  }

  closeStartModal() {
    this.startExamModal.classList.add('hidden');
  }

  startActiveExam() {
    const inputName = this.candidateNameInput.value.trim();
    if (inputName) {
      this.candidateName = inputName;
      this.navUserName.textContent = inputName;
    }

    const shouldShuffle = this.shuffleQuestionsToggle.checked;
    this.closeStartModal();

    this.activeEngine = new ExamEngine(this.selectedExamData, this.candidateName, shouldShuffle);
    
    this.activeExamCategory.textContent = this.selectedExamData.category;
    this.activeExamTitle.textContent = this.selectedExamData.title;

    this.activeEngine.startTimer(
      (formattedTime, secondsLeft) => {
        this.timerCountdown.textContent = formattedTime;
        if (secondsLeft < 120) {
          this.timerCard.classList.add('warning-timer');
        } else {
          this.timerCard.classList.remove('warning-timer');
        }
      },
      () => {
        alert('⏰ Time is up! Exam submitted automatically.');
        this.finalizeExamSubmission();
      }
    );

    this.navigateToSection('active-exam');
    this.renderActiveQuestion();
  }

  renderActiveQuestion() {
    if (!this.activeEngine) return;

    const q = this.activeEngine.getCurrentQuestion();
    const totalQ = this.activeEngine.exam.questions.length;
    const currIdx = this.activeEngine.currentIndex;

    this.questionNumBadge.textContent = `Question ${currIdx + 1} of ${totalQ}`;

    const isMarked = this.activeEngine.questionStatus[currIdx] === 'marked';
    this.markReviewBtn.classList.toggle('btn-warning', isMarked);
    this.markReviewBtn.classList.toggle('btn-outline-warning', !isMarked);

    this.questionTextBox.textContent = q.question;
    this.optionsContainer.innerHTML = '';
    const selectedAnswer = this.activeEngine.userAnswers[currIdx];

    const optionLabels = ['A', 'B', 'C', 'D'];
    q.options.forEach((optText, optIdx) => {
      const optCard = document.createElement('div');
      optCard.className = `option-card ${selectedAnswer === optIdx ? 'selected' : ''}`;
      optCard.innerHTML = `
        <div class="option-indicator">${optionLabels[optIdx]}</div>
        <div class="option-text">${optText}</div>
      `;

      optCard.addEventListener('click', () => {
        this.sound.playClick();
        this.activeEngine.selectAnswer(optIdx);
        this.renderActiveQuestion();
      });

      this.optionsContainer.appendChild(optCard);
    });

    this.prevQuestionBtn.disabled = currIdx === 0;
    this.nextQuestionBtn.disabled = currIdx === totalQ - 1;

    this.renderPaletteGrid();
  }

  renderPaletteGrid() {
    if (!this.activeEngine) return;

    this.paletteGrid.innerHTML = '';
    const totalQ = this.activeEngine.exam.questions.length;
    const currIdx = this.activeEngine.currentIndex;

    for (let i = 0; i < totalQ; i++) {
      const btn = document.createElement('button');
      const status = this.activeEngine.questionStatus[i];
      const isAnswered = this.activeEngine.userAnswers[i] !== null;

      let statusClass = 'status-unanswered';
      if (status === 'marked') {
        statusClass = 'status-marked';
      } else if (isAnswered) {
        statusClass = 'status-answered';
      }

      btn.className = `palette-btn ${statusClass} ${i === currIdx ? 'active' : ''}`;
      btn.textContent = i + 1;

      btn.addEventListener('click', () => {
        this.sound.playClick();
        this.activeEngine.goToQuestion(i);
        this.renderActiveQuestion();
      });

      this.paletteGrid.appendChild(btn);
    }

    const counts = this.activeEngine.getSummaryCounts();
    this.sumAnsweredCount.textContent = counts.answered;
    this.sumUnansweredCount.textContent = counts.unanswered;
    this.sumMarkedCount.textContent = counts.marked;
  }

  openSubmitModal() {
    if (!this.activeEngine) return;
    const counts = this.activeEngine.getSummaryCounts();
    this.confirmAnswered.textContent = counts.answered;
    this.confirmUnanswered.textContent = counts.unanswered;
    this.confirmMarked.textContent = counts.marked;
    this.submitConfirmModal.classList.remove('hidden');
  }

  closeSubmitModal() {
    this.submitConfirmModal.classList.add('hidden');
  }

  finalizeExamSubmission() {
    if (!this.activeEngine) return;

    const results = this.activeEngine.calculateResults();
    this.lastResult = results;
    Storage.saveAttempt(results);

    if (results.passed) this.sound.playVictory();

    this.renderResultsPage(results);
    this.navigateToSection('results');
  }

  renderResultsPage(res) {
    this.resultBadgeIcon.textContent = res.passed ? '🏆' : '📊';
    this.resultStatusHeading.textContent = res.passed ? 'Exam Passed' : 'Exam Completed';
    this.resultStatusSub.textContent = res.passed
      ? `Great job ${res.userName}! You met the passing criteria of ${res.passingScore}%.`
      : `You scored ${res.percentage}%, which is below the target ${res.passingScore}%.`;

    const percent = res.percentage;
    this.scorePercentVal.textContent = `${percent}%`;
    this.scoreFractionVal.textContent = `${res.score} / ${res.totalQuestions}`;

    if (res.passed) {
      this.circleProgress.classList.remove('failed');
      this.circleProgress.style.background = `conic-gradient(var(--status-success) ${percent * 3.6}deg, var(--bg-card-solid) 0deg)`;
      this.downloadCertBtn.classList.remove('hidden');
    } else {
      this.circleProgress.classList.add('failed');
      this.circleProgress.style.background = `conic-gradient(var(--status-danger) ${percent * 3.6}deg, var(--bg-card-solid) 0deg)`;
      this.downloadCertBtn.classList.add('hidden');
    }

    this.resCandidateName.textContent = res.userName;
    this.resExamTitle.textContent = res.examTitle;
    this.resTimeSpent.textContent = res.formattedTimeSpent;
    this.resPassingReq.textContent = `${res.passingScore}%`;

    this.resCorrectCount.textContent = res.correctCount;
    this.resWrongCount.textContent = res.wrongCount;
    this.resSkippedCount.textContent = res.skippedCount;
    
    const accuracy = res.totalQuestions > 0 ? Math.round((res.correctCount / (res.correctCount + res.wrongCount || 1)) * 100) : 0;
    this.resAccuracyRate.textContent = `${accuracy}%`;

    // Study Notes persistence
    const savedNotes = Storage.getStudyNotes();
    this.reviewQuestionsList.innerHTML = '';
    const optionLabels = ['A', 'B', 'C', 'D'];

    res.breakdown.forEach((item, idx) => {
      const card = document.createElement('div');
      let statusClass = 'is-skipped';
      let badgeText = 'Skipped';
      let badgeClass = 'badge-skipped';

      if (!item.isSkipped) {
        if (item.isCorrect) {
          statusClass = 'is-correct';
          badgeText = 'Correct (+1)';
          badgeClass = 'badge-correct';
        } else {
          statusClass = 'is-wrong';
          badgeText = 'Incorrect (0)';
          badgeClass = 'badge-wrong';
        }
      }

      card.className = `review-item-card ${statusClass}`;
      
      let optionsHtml = '';
      item.options.forEach((optText, optIdx) => {
        let optClass = 'rev-option';
        if (optIdx === item.correctAnswer) {
          optClass += ' correct-choice';
        } else if (optIdx === item.selectedAnswer && !item.isCorrect) {
          optClass += ' user-wrong-choice';
        }

        let labelSuffix = '';
        if (optIdx === item.correctAnswer) labelSuffix = ' ✓ (Correct Answer)';
        if (optIdx === item.selectedAnswer && !item.isCorrect) labelSuffix = ' ✗ (Your Answer)';

        optionsHtml += `
          <div class="${optClass}">
            <span><strong>${optionLabels[optIdx]}.</strong> ${optText}</span>
            <span>${labelSuffix}</span>
          </div>
        `;
      });

      const noteKey = `${res.examId}_q_${item.questionId}`;
      const existingNote = savedNotes[noteKey] || '';

      card.innerHTML = `
        <div class="review-item-header">
          <span class="review-q-num">Question ${idx + 1}</span>
          <span class="status-badge-pill ${badgeClass}">${badgeText}</span>
        </div>
        <div class="review-q-text">${item.questionText}</div>
        <div class="review-options-grid">${optionsHtml}</div>
        <div class="explanation-box">
          <strong>Explanation:</strong> ${item.explanation}
        </div>
        <div class="note-box-container">
          <input type="text" class="note-input" placeholder="Add personal study note for this question..." value="${existingNote}">
          <button class="btn btn-secondary btn-sm save-note-btn">Save Note</button>
        </div>
      `;

      const noteInput = card.querySelector('.note-input');
      const saveNoteBtn = card.querySelector('.save-note-btn');

      saveNoteBtn.addEventListener('click', () => {
        Storage.saveStudyNote(noteKey, noteInput.value.trim());
        saveNoteBtn.textContent = 'Saved ✓';
        setTimeout(() => saveNoteBtn.textContent = 'Save Note', 1500);
      });

      this.reviewQuestionsList.appendChild(card);
    });
  }

  openCertificateModal() {
    if (!this.lastResult) return;
    this.certCandidateName.textContent = this.lastResult.userName;
    this.certExamTitle.textContent = this.lastResult.examTitle;
    this.certScoreVal.textContent = `${this.lastResult.percentage}%`;
    this.certDateVal.textContent = new Date().toISOString().split('T')[0];
    this.certCodeVal.textContent = 'APEX-' + Math.floor(100000 + Math.random() * 900000);
    this.certificateModal.classList.remove('hidden');
  }

  renderHistoryTable() {
    const history = Storage.getHistory();
    this.historyTableBody.innerHTML = '';

    if (history.length === 0) {
      this.emptyHistoryState.classList.remove('hidden');
      return;
    }

    this.emptyHistoryState.classList.add('hidden');

    history.forEach(item => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${item.formattedDate}</td>
        <td><strong>${item.examTitle}</strong></td>
        <td><span class="category-tag">${item.category}</span></td>
        <td>${item.score} / ${item.totalQuestions}</td>
        <td><strong>${item.percentage}%</strong></td>
        <td>
          <span class="status-badge-pill ${item.passed ? 'badge-correct' : 'badge-wrong'}">
            ${item.passed ? 'PASSED' : 'FAILED'}
          </span>
        </td>
        <td>${item.formattedTimeSpent}</td>
      `;
      this.historyTableBody.appendChild(tr);
    });
  }

  renderLeaderboard() {
    const leaderboard = Storage.getLeaderboard();
    this.leaderboardPodium.innerHTML = '';
    this.leaderboardTableBody.innerHTML = '';

    const podiumRanks = [
      { rank: 2, class: 'podium-rank-2', crown: '🥈' },
      { rank: 1, class: 'podium-rank-1', crown: '👑' },
      { rank: 3, class: 'podium-rank-3', crown: '🥉' }
    ];

    podiumRanks.forEach(p => {
      const item = leaderboard[p.rank - 1];
      if (item) {
        const podCard = document.createElement('div');
        podCard.className = `podium-card ${p.class}`;
        podCard.innerHTML = `
          <div class="podium-crown">${p.crown}</div>
          <div class="podium-name">${item.name}</div>
          <div class="podium-score">${item.percentage}%</div>
          <div class="stat-label">${item.examTitle}</div>
        `;
        this.leaderboardPodium.appendChild(podCard);
      }
    });

    leaderboard.forEach((item, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>#${index + 1}</strong></td>
        <td><strong>${item.name}</strong></td>
        <td>${item.examTitle}</td>
        <td>${item.score} / ${item.total}</td>
        <td><strong class="text-accent">${item.percentage}%</strong></td>
        <td>${item.date}</td>
      `;
      this.leaderboardTableBody.appendChild(tr);
    });
  }

  initAdminForm() {
    this.questionsCount = 0;
    this.questionsBuilderContainer.innerHTML = '';

    this.addQuestionFormBlock();
    this.addQuestionFormBlock();

    this.addQuestionFormBtn.addEventListener('click', () => {
      this.addQuestionFormBlock();
    });

    this.adminExamForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSaveCustomExam();
    });
  }

  addQuestionFormBlock() {
    this.questionsCount++;
    const qIndex = this.questionsCount;

    const block = document.createElement('div');
    block.className = 'admin-q-block';
    block.setAttribute('data-qnum', qIndex);

    block.innerHTML = `
      <div class="admin-q-header">
        <span class="admin-q-title">Question #${qIndex}</span>
        ${qIndex > 1 ? `<button type="button" class="btn btn-outline-danger btn-sm remove-q-btn">Remove</button>` : ''}
      </div>

      <div class="form-group margin-bottom-sm">
        <label>Question Text *</label>
        <textarea class="form-control q-text-input" rows="2" placeholder="Enter question description..." required></textarea>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Option A *</label>
          <input type="text" class="form-control q-opt-0" placeholder="Option A" required>
        </div>
        <div class="form-group">
          <label>Option B *</label>
          <input type="text" class="form-control q-opt-1" placeholder="Option B" required>
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Option C *</label>
          <input type="text" class="form-control q-opt-2" placeholder="Option C" required>
        </div>
        <div class="form-group">
          <label>Option D *</label>
          <input type="text" class="form-control q-opt-3" placeholder="Option D" required>
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Correct Answer *</label>
          <select class="custom-select form-control q-correct-select">
            <option value="0">Option A</option>
            <option value="1">Option B</option>
            <option value="2">Option C</option>
            <option value="3">Option D</option>
          </select>
        </div>
        <div class="form-group">
          <label>Explanation / Rationale</label>
          <input type="text" class="form-control q-exp-input" placeholder="Explanation for answer...">
        </div>
      </div>
    `;

    const removeBtn = block.querySelector('.remove-q-btn');
    if (removeBtn) {
      removeBtn.addEventListener('click', () => {
        block.remove();
      });
    }

    this.questionsBuilderContainer.appendChild(block);
  }

  handleSaveCustomExam() {
    const title = document.getElementById('adminExamTitle').value.trim();
    const category = document.getElementById('adminCategory').value.trim();
    const subject = document.getElementById('adminSubject').value.trim() || category;
    const difficulty = document.getElementById('adminDifficulty').value;
    const durationInMinutes = parseInt(document.getElementById('adminDuration').value) || 10;

    const qBlocks = this.questionsBuilderContainer.querySelectorAll('.admin-q-block');
    const questions = [];

    qBlocks.forEach((block, idx) => {
      const qText = block.querySelector('.q-text-input').value.trim();
      const opt0 = block.querySelector('.q-opt-0').value.trim();
      const opt1 = block.querySelector('.q-opt-1').value.trim();
      const opt2 = block.querySelector('.q-opt-2').value.trim();
      const opt3 = block.querySelector('.q-opt-3').value.trim();
      const correctIdx = parseInt(block.querySelector('.q-correct-select').value);
      const exp = block.querySelector('.q-exp-input').value.trim() || 'No explanation provided.';

      if (qText && opt0 && opt1 && opt2 && opt3) {
        questions.push({
          id: idx + 1,
          question: qText,
          options: [opt0, opt1, opt2, opt3],
          correctAnswer: correctIdx,
          explanation: exp
        });
      }
    });

    if (questions.length === 0) {
      alert('Please add at least one valid question with 4 options.');
      return;
    }

    const newExam = {
      id: 'custom_' + Date.now(),
      title,
      category,
      subject,
      difficulty,
      durationInMinutes,
      totalQuestions: questions.length,
      passingScore: 70,
      icon: 'file-text',
      description: `Custom created module for ${category}. Contains ${questions.length} questions.`,
      questions
    };

    Storage.saveCustomExam(newExam);
    alert('🎉 Custom Exam Module Created Successfully!');

    this.adminExamForm.reset();
    this.questionsBuilderContainer.innerHTML = '';
    this.questionsCount = 0;
    this.addQuestionFormBlock();
    this.addQuestionFormBlock();

    this.renderExamList();
    this.navigateToSection('exams');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.examPortalApp = new App();
});
