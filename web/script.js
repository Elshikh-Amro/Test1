const answerInput = document.getElementById('answer');
const checkButton = document.getElementById('checkButton');
const restartButton = document.getElementById('restartButton');
const hintButton = document.getElementById('hintButton');
const nextButton = document.getElementById('nextButton');
const feedback = document.getElementById('feedback');
const progress = document.getElementById('progress');
const badge = document.getElementById('badge');
const hint = document.getElementById('hint');
const challengeBox = document.querySelector('.challenge-box .code');
const story = document.querySelector('.story');

const exercises = [
  {
    title: 'Count stars 1 to 5',
    story: 'You are a space explorer. Output star counts from 1..5 as a comma-separated list.',
    code: 'for (let i = 1; i <= 5; i++) { stars.push(i); }\nexpected output: 1,2,3,4,5',
    expected: '1,2,3,4,5',
    hint: 'Use a for loop from i=1 to i<=5 and push i each time.'
  },
  {
    title: 'Collect gems 2 to 6',
    story: 'Collect gem values from 2..6 and return them as a comma-separated list.',
    code: 'for (let i = 2; i <= 6; i++) { gems.push(i); }\nexpected output: 2,3,4,5,6',
    expected: '2,3,4,5,6',
    hint: 'Use i starting at 2 and count up to 6 inclusive.'
  },
  {
    title: 'Count steps by 2',
    story: 'You walk in steps of 2. Output 2,4,6,8 as comma-separated values.',
    code: 'for (let i = 2; i <= 8; i += 2) { steps.push(i); }\nexpected output: 2,4,6,8',
    expected: '2,4,6,8',
    hint: 'Increase i by 2 each time in the for loop.'
  }
];

let currentIndex = 0;
let attempts = 0;
let successes = 0;

function normalizeAnswer(value) {
  return value.trim().replace(/\s+/g, '');
}

function setChallenge(index) {
  const exercise = exercises[index];
  challengeBox.textContent = exercise.code;
  story.textContent = exercise.story;
  answerInput.value = '';
  hint.textContent = exercise.hint;
  hint.classList.add('hidden');
  badge.classList.add('hidden');
  feedback.textContent = `Challenge ${index + 1}: ${exercise.title}`;
  feedback.style.color = '#111827';
  updateProgress();
}

function updateProgress() {
  progress.textContent = `Challenge ${currentIndex + 1} / ${exercises.length} · Attempts: ${attempts} | Successes: ${successes}`;
}

function checkAnswer() {
  const answer = normalizeAnswer(answerInput.value);
  if (!answer) {
    feedback.textContent = 'Please type the output before checking.';
    feedback.style.color = '#b91c1c';
    return;
  }

  const expected = exercises[currentIndex].expected;
  attempts += 1;
  if (answer === expected) {
    successes += 1;
    feedback.textContent = '✅ Correct! You solved this challenge.';
    feedback.style.color = '#065f46';
    badge.textContent = '🏅 Great job! You completed this challenge.';
    badge.classList.remove('hidden');
  } else {
    feedback.textContent = '❌ Try again: check your loop output sequence and commas.';
    feedback.style.color = '#b91c1c';
    badge.classList.add('hidden');
  }
  updateProgress();
}

function restart() {
  attempts = 0;
  successes = 0;
  setChallenge(currentIndex);
}

function showHint() {
  hint.classList.remove('hidden');
}

function nextChallenge() {
  currentIndex = (currentIndex + 1) % exercises.length;
  setChallenge(currentIndex);
}

checkButton.addEventListener('click', checkAnswer);
restartButton.addEventListener('click', restart);
hintButton.addEventListener('click', showHint);
nextButton.addEventListener('click', nextChallenge);

setChallenge(currentIndex);
