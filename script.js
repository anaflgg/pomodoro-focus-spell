const timerDisplay = document.getElementById('timer-display');

const sessionLabel = document.getElementById('session-label');

const progressFill = document.getElementById('progress-fill');

const sessionCount = document.getElementById('session-count');

const btnStart = document.getElementById('btn-start');
const btnPause = document.getElementById('btn-pause');
const btnReset = document.getElementById('btn-reset');

const btnSpellModal = document.getElementById('btn-spell-modal');

const modalOverlay = document.getElementById('modal-overlay');
const btnModalClose = document.getElementById('modal-close');
const modalSpellsList = document.getElementById('modal-spells-list');

const desktopSpellsList = document.getElementById('desktop-spells-list');

const toast = document.getElementById('toast');

let isFocus = true;
let isRunning = false;
let intervalId = null;
let timeLeft = 25 * 60;
let totalTime = 25 * 60;
let completedSessions = 0;

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function startTimer() {
    if (isRunning) return;
    isRunning = true;
    
    intervalId = setInterval(function(){
        timeLeft--;

        timerDisplay.textContent = formatTime(timeLeft);

        const pct = (timeLeft / totalTime) * 100;
        progressFill.style.width = pct + '%';

        if (timeLeft <= 0) {
            clearInterval(intervalId);
            isRunning = false;

            if (isFocus) {
                completedSessions++;
                sessionCount.textContent = `Sessões completas: ${completedSessions} 🧙`;
                isFocus = false;
                timeLeft = 5 * 60;
                totalTime = 5 * 60;
                sessionLabel.textContent = 'Pausa Mágica';
            } else {
                isFocus = true;
                timeLeft = 25 * 60;
                totalTime = 25 * 60;
                sessionLabel.textContent = 'Sessão de Foco';
            }

            startTimer();
        }
    }, 1000);
}

function pauseTimer() {
    if (!isRunning) return;
    clearInterval(intervalId);
    isRunning = false;
}

function resetTimer() {
    clearInterval(intervalId);
    isRunning = false;
    isFocus = true;
    timeLeft = 25 * 60;
    totalTime = 25 * 60;
    timerDisplay.textContent = formatTime(timeLeft);
    sessionLabel.textContent = 'Sessão de Foco';
    progressFill.style.width = '100%';
}

btnStart.addEventListener('click', startTimer);
btnPause.addEventListener('click', pauseTimer);
btnReset.addEventListener('click', resetTimer);

function openModal() {
    modalOverlay.classList.add('open');
}

function closeModal() {
    modalOverlay.classList.remove('open');
}

btnSpellModal.addEventListener('click', openModal);
btnModalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', function(event){
    if (event.target === modalOverlay) {
        closeModal();
    }
})

const SPELLS = [
    { id: 'classic',
      icon: '📜',
      name: 'Clássico',
      focus: 25,
      pause: 5, 
      desc: 'O feitiço tradicional dos magos'
    },

    { id: 'quick',
      icon: '⚡',
      name: 'Rápido',
      focus: 15,
      pause: 5,
      desc: 'Para conjurações rápidas e eficazes'
    },

    { id: 'long',
      icon: '🔮',
      name: 'Longo',
      focus: 30,
      pause: 10,
      desc: 'Rituais poderosos exigem mais tempo'
    }
];

let activeSpell = SPELLS[0];

function makeSpellCard(spell) {
    const div = document.createElement('div');
    div.className = 'spell-card'
    div.dataset.id = spell.id;

    if (spell.id === activeSpell.id) {
        div.classList.add('active');
    }

    div.innerHTML = `
        <span class="spell-icon">${spell.icon}</span>
        <h3>${spell.name}</h3>
        <p class="spell-time">${spell.focus} min de foco · ${spell.pause} min de pausa</p>
        <p class="spell-desc">${spell.desc}</p>
    `;

    div.addEventListener('click', function() {
        selectSpell(spell);
    });

    return div;
}

function selectSpell(spell) {
    activeSpell = spell;

    clearInterval(intervalId);
    isRunning = false;
    isFocus = true;
    timeLeft = spell.focus * 60
    totalTime = spell.focus * 60

    timerDisplay.textContent = formatTime(timeLeft);
    sessionLabel.textContent = 'Sessão de Foco'
    progressFill.style.width = '100%';

    document.querySelectorAll('.spell-card').forEach(function(card) {
        card.classList.toggle('active', card.dataset.id === spell.id);
    });

    closeModal();
}

function renderSpells() {
    SPELLS.forEach(function(spell) {
        modalSpellsList.appendChild(makeSpellCard(spell));
        desktopSpellsList.appendChild(makeSpellCard(spell));
    });
}

renderSpells();