// Active Exam Execution Engine with optional question shuffling
export class ExamEngine {
  constructor(examData, userName = 'Student User', shuffleQuestions = false) {
    this.originalExam = examData;
    this.userName = userName;
    this.currentIndex = 0;
    
    // Copy questions list and shuffle if requested
    let qList = [...examData.questions];
    if (shuffleQuestions) {
      qList = this.shuffleArray(qList);
    }
    this.exam = { ...examData, questions: qList };
    
    // User response state
    this.userAnswers = new Array(this.exam.questions.length).fill(null);
    this.questionStatus = new Array(this.exam.questions.length).fill('unanswered');
    
    // Timer state
    this.totalSeconds = this.exam.durationInMinutes * 60;
    this.secondsRemaining = this.totalSeconds;
    this.timerInterval = null;
    this.startTime = Date.now();
    this.endTime = null;
    this.isSubmitted = false;
    
    this.onTick = null;
    this.onAutoSubmit = null;
  }

  shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  startTimer(onTick, onAutoSubmit) {
    this.onTick = onTick;
    this.onAutoSubmit = onAutoSubmit;
    
    if (this.timerInterval) clearInterval(this.timerInterval);

    this.timerInterval = setInterval(() => {
      if (this.secondsRemaining > 0) {
        this.secondsRemaining--;
        if (this.onTick) this.onTick(this.getFormattedTime(), this.secondsRemaining, this.totalSeconds);
      } else {
        this.stopTimer();
        this.isSubmitted = true;
        if (this.onAutoSubmit) this.onAutoSubmit();
      }
    }, 1000);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    this.endTime = Date.now();
  }

  getFormattedTime() {
    const mins = Math.floor(this.secondsRemaining / 60);
    const secs = this.secondsRemaining % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  getCurrentQuestion() {
    return this.exam.questions[this.currentIndex];
  }

  selectAnswer(optionIndex) {
    if (this.isSubmitted) return;
    this.userAnswers[this.currentIndex] = optionIndex;
    if (this.questionStatus[this.currentIndex] !== 'marked') {
      this.questionStatus[this.currentIndex] = 'answered';
    }
  }

  clearAnswer() {
    if (this.isSubmitted) return;
    this.userAnswers[this.currentIndex] = null;
    if (this.questionStatus[this.currentIndex] !== 'marked') {
      this.questionStatus[this.currentIndex] = 'unanswered';
    }
  }

  toggleMarkForReview() {
    if (this.isSubmitted) return;
    if (this.questionStatus[this.currentIndex] === 'marked') {
      this.questionStatus[this.currentIndex] = this.userAnswers[this.currentIndex] !== null ? 'answered' : 'unanswered';
    } else {
      this.questionStatus[this.currentIndex] = 'marked';
    }
  }

  goToQuestion(index) {
    if (index >= 0 && index < this.exam.questions.length) {
      this.currentIndex = index;
    }
  }

  nextQuestion() {
    if (this.currentIndex < this.exam.questions.length - 1) {
      this.currentIndex++;
    }
  }

  prevQuestion() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  getSummaryCounts() {
    let answered = 0;
    let unanswered = 0;
    let marked = 0;

    this.questionStatus.forEach((status, idx) => {
      if (status === 'marked') {
        marked++;
      } else if (this.userAnswers[idx] !== null) {
        answered++;
      } else {
        unanswered++;
      }
    });

    return { answered, unanswered, marked, total: this.exam.questions.length };
  }

  calculateResults() {
    this.stopTimer();
    this.isSubmitted = true;

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;

    const breakdown = this.exam.questions.map((q, idx) => {
      const selected = this.userAnswers[idx];
      const isCorrect = selected === q.correctAnswer;
      
      if (selected === null) {
        skippedCount++;
      } else if (isCorrect) {
        correctCount++;
      } else {
        wrongCount++;
      }

      return {
        questionId: q.id,
        questionText: q.question,
        options: q.options,
        selectedAnswer: selected,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        isCorrect: isCorrect,
        isSkipped: selected === null
      };
    });

    const totalQuestions = this.exam.questions.length;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    const passed = percentage >= this.exam.passingScore;
    
    const timeSpentSeconds = Math.round(( (this.endTime || Date.now()) - this.startTime ) / 1000);
    const spentMins = Math.floor(timeSpentSeconds / 60);
    const spentSecs = timeSpentSeconds % 60;
    const formattedTimeSpent = `${spentMins}m ${spentSecs}s`;

    return {
      userName: this.userName,
      examId: this.exam.id,
      examTitle: this.exam.title,
      category: this.exam.category,
      totalQuestions,
      score: correctCount,
      correctCount,
      wrongCount,
      skippedCount,
      percentage,
      passingScore: this.exam.passingScore,
      passed,
      timeSpentSeconds,
      formattedTimeSpent,
      breakdown
    };
  }
}
