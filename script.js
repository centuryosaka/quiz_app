'use strict';

// ===== クイズデータ =====
const QUESTIONS = [
  {
    text: '日本で一番長い川はどれでしょう？',
    choices: ['利根川', '信濃川', '木曽川', '淀川'],
    correct: 1,
    explanation: '正解は「信濃川」です。全長約367kmで、日本最長の川です。'
  },
  {
    text: '世界で最も多くの国と国境を接している国はどこでしょう？',
    choices: ['ロシア', 'ブラジル', '中国', 'ドイツ'],
    correct: 0,
    explanation: '正解は「ロシア」です。14か国と国境を接しており、世界最多です。'
  },
  {
    text: '光が真空中を1秒間に進む距離として最も近いものはどれでしょう？',
    choices: ['約3万km', '約30万km', '約300万km', '約3000万km'],
    correct: 1,
    explanation: '正解は「約30万km」です。光速は秒速約299,792kmで、一般に約30万km/sと表現されます。'
  },
  {
    text: '俳句の季語で「春」の季節を表すものはどれでしょう？',
    choices: ['紅葉（もみじ）', '向日葵（ひまわり）', '霞（かすみ）', '木枯らし'],
    correct: 2,
    explanation: '正解は「霞（かすみ）」です。霞は春の景物として用いられる春の季語です。紅葉・木枯らしは秋〜冬、向日葵は夏の季語です。'
  },
  {
    text: '国際連合（UN）の本部が置かれている都市はどこでしょう？',
    choices: ['ジュネーブ', 'パリ', 'ワシントンD.C.', 'ニューヨーク'],
    correct: 3,
    explanation: '正解は「ニューヨーク」です。国連本部はアメリカ・ニューヨークのマンハッタン島に位置します。'
  },
  {
    text: '日本の都道府県は全部でいくつあるでしょう？',
    choices: ['43', '45', '47', '49'],
    correct: 2,
    explanation: '正解は「47」です。1都（東京）・1道（北海道）・2府（大阪・京都）・43県の合計47都道府県があります。'
  },
  {
    text: '富士山の標高として正しいものはどれでしょう？',
    choices: ['3,567m', '3,776m', '3,990m', '4,101m'],
    correct: 1,
    explanation: '正解は「3,776m」です。富士山は日本最高峰で、標高3,776mです。'
  },
  {
    text: 'シェイクスピアが書いた四大悲劇に含まれないものはどれでしょう？',
    choices: ['ハムレット', 'マクベス', 'ロミオとジュリエット', 'オセロ'],
    correct: 2,
    explanation: '正解は「ロミオとジュリエット」です。四大悲劇はハムレット・マクベス・オセロ・リア王です。ロミオとジュリエットも悲劇ですが、四大悲劇には含まれません。'
  },
  {
    text: '人体の中で最も大きい臓器はどれでしょう？',
    choices: ['肝臓', '肺', '皮膚', '小腸'],
    correct: 2,
    explanation: '正解は「皮膚」です。皮膚は体表面積約1.6㎡・重さ約3〜4kgで、人体最大の臓器です。'
  },
  {
    text: '元素記号「Au」が表す元素はどれでしょう？',
    choices: ['銀', '銅', '金', '鉄'],
    correct: 2,
    explanation: '正解は「金」です。AuはラテンScrumの「Aurum（アウルム）」に由来します。銀はAg、銅はCu、鉄はFeです。'
  }
];

// ===== 状態 =====
let currentIndex = 0;
let score = 0;
let answers = []; // { chosen: number, correct: boolean }
let answered = false;

// ===== DOM 参照 =====
const screens = {
  start:  document.getElementById('screen-start'),
  quiz:   document.getElementById('screen-quiz'),
  result: document.getElementById('screen-result')
};

const elProgressBar   = document.getElementById('progress-bar');
const elQuestionCount = document.getElementById('question-count');
const elQuestionText  = document.getElementById('question-text');
const elChoices       = document.getElementById('choices');
const elFeedback      = document.getElementById('feedback');
const elFeedbackIcon  = document.getElementById('feedback-icon');
const elFeedbackText  = document.getElementById('feedback-text');
const elBtnNext       = document.getElementById('btn-next');
const elScoreValue    = document.getElementById('score-value');
const elScoreMessage  = document.getElementById('score-message');
const elResultList    = document.getElementById('result-list');

// ===== 画面切り替え =====
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
}

// ===== クイズ開始 =====
function startQuiz() {
  currentIndex = 0;
  score = 0;
  answers = [];
  showScreen('quiz');
  renderQuestion();
}

// ===== 問題を描画 =====
function renderQuestion() {
  answered = false;
  const q = QUESTIONS[currentIndex];
  const total = QUESTIONS.length;

  elProgressBar.style.width = `${(currentIndex / total) * 100}%`;
  elQuestionCount.textContent = `問題 ${currentIndex + 1} / ${total}`;
  elQuestionText.textContent = q.text;

  elChoices.innerHTML = '';
  q.choices.forEach((text, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = text;
    btn.addEventListener('click', () => selectAnswer(i));
    elChoices.appendChild(btn);
  });

  elFeedback.className = 'feedback hidden';
  elBtnNext.classList.add('hidden');
  elBtnNext.textContent = currentIndex < total - 1 ? '次の問題へ' : '結果を見る';
}

// ===== 回答選択 =====
function selectAnswer(chosenIndex) {
  if (answered) return;
  answered = true;

  const q = QUESTIONS[currentIndex];
  const isCorrect = chosenIndex === q.correct;
  if (isCorrect) score++;
  answers.push({ chosen: chosenIndex, correct: isCorrect });

  const choiceBtns = elChoices.querySelectorAll('.choice-btn');
  choiceBtns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add('show-answer');
    if (i === chosenIndex && !isCorrect) btn.classList.add('incorrect');
  });

  if (isCorrect) {
    elFeedback.className = 'feedback correct-fb';
    elFeedbackIcon.textContent = '⭕';
    elFeedbackText.textContent = '正解！　' + q.explanation;
  } else {
    elFeedback.className = 'feedback incorrect-fb';
    elFeedbackIcon.textContent = '❌';
    elFeedbackText.textContent = '不正解…　' + q.explanation;
  }

  elBtnNext.classList.remove('hidden');
}

// ===== 次の問題 or 結果へ =====
function nextStep() {
  currentIndex++;
  if (currentIndex < QUESTIONS.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

// ===== 結果画面 =====
function showResult() {
  elProgressBar.style.width = '100%';
  const total = QUESTIONS.length;

  elScoreValue.textContent = `${total}問中 ${score}問正解`;
  elScoreMessage.textContent = getScoreMessage(score, total);

  elResultList.innerHTML = '';
  QUESTIONS.forEach((q, i) => {
    const item = document.createElement('div');
    const ok = answers[i].correct;
    item.className = `result-item ${ok ? 'ok' : 'ng'}`;
    item.innerHTML = `
      <span class="result-icon">${ok ? '⭕' : '❌'}</span>
      <span class="result-q">Q${i + 1}. ${q.text}</span>
    `;
    elResultList.appendChild(item);
  });

  showScreen('result');
}

function getScoreMessage(score, total) {
  const ratio = score / total;
  if (ratio === 1)   return '満点！素晴らしい！';
  if (ratio >= 0.8)  return 'とても優秀です！';
  if (ratio >= 0.6)  return 'まずまずの成績です。';
  if (ratio >= 0.4)  return 'もう少し頑張りましょう。';
  return 'また挑戦してみよう！';
}

// ===== イベント登録 =====
document.getElementById('btn-start').addEventListener('click', startQuiz);
elBtnNext.addEventListener('click', nextStep);
document.getElementById('btn-retry').addEventListener('click', startQuiz);
