const screens = ["start-screen", "settings-screen", "lore-screen", "game-screen"];
function showScreen(id) {
  screens.forEach(s => document.getElementById(s).classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

document.getElementById("btn-play").addEventListener("click", () => { resetGame(); showScreen("game-screen"); });
document.getElementById("btn-settings").addEventListener("click", () => showScreen("settings-screen"));
document.getElementById("btn-lore").addEventListener("click", () => showScreen("lore-screen"));
document.getElementById("btn-back-settings").addEventListener("click", () => showScreen("start-screen"));
document.getElementById("btn-back-lore").addEventListener("click", () => showScreen("start-screen"));


const opponentImage = document.getElementById("opponent-image");
const opponentQuote = document.getElementById("opponent-quote");
const resultBanner = document.getElementById("result-banner");
const playerScoreText = document.getElementById("player-score-text");
const aiScoreText = document.getElementById("ai-score-text");
const difficultySelect = document.getElementById("difficulty");
const stanceSelect = document.getElementById("stance");
const appContainer = document.getElementById("app-container");
const hypeBar = document.getElementById("hype-bar");
const hypeLabel = document.getElementById("hype-label");
const panicBtn = document.getElementById("panic-btn");

let playerScore = 0;
let opponentScore = 0;
let playerWinStreak = 0;
let crowdHype = 50;
let matchOver = false;
let glowTimer = null;

const satanQuotes = {
  win: [
    "WAHAHA! My Dynamite Kick is too fast for your eyes!",
    "Read my autobiography! I saved the universe from worse than you!",
    "Behold the power of a true World Champion!"
  ],
  lose: [
    "IT'S A TRICK! Smoke and mirrors!",
    "My stomach! A sudden cramp! I need to see the tournament doctor!",
    "The floor was too slippery! This match is officially contested!"
  ],
  draw: [
    "I was just testing your defense! You're lucky I'm merciful!",
    "Hah! Next you'll say: 'I almost had him!'",
    "My hand slipped while I was thinking about my next statue!"
  ],
  panic: [
    "WHERE IS THE REFEREE?! THIS IS ILLEGAL!",
    "BUU! BUU WHERE ARE YOU?! DO SOMETHING!"
  ]
};

function resetGame() {
  playerScore = 0; 
  opponentScore = 0; 
  playerWinStreak = 0;
  crowdHype = 50;
  matchOver = false;
  
  updateHypeMeter();
  playerScoreText.textContent = "Player: 0";
  aiScoreText.textContent = "Satan: 0";
  resultBanner.textContent = "MAKE YOUR CHOICE";
  resultBanner.style.backgroundColor = "#333";
  opponentImage.src = "goat.jpg";
  opponentImage.style.boxShadow = "8px 8px 0px rgba(0,0,0,0.2)";
  panicBtn.style.display = "none";
  resetQuoteStyle();
}

panicBtn.addEventListener("mouseover", function() {
  const container = document.getElementById("opponent-area");
  const maxX = container.clientWidth - panicBtn.clientWidth - 20;
  const maxY = container.clientHeight - panicBtn.clientHeight - 20;
  
  panicBtn.style.left = Math.floor(Math.random() * maxX) + "px";
  panicBtn.style.top = Math.floor(Math.random() * maxY) + "px";
});

document.querySelectorAll(".choice-btn").forEach(button => {
  button.addEventListener("click", function() {
    if (matchOver) return;
    const playerChoice = this.dataset.choice;
    const difficulty = difficultySelect.value;
    const stance = stanceSelect.value;
    
    let aiChoice;
    if (difficulty === "impossible") {
      const counters = { "sten": "påse", "sax": "sten", "påse": "sax" };
      aiChoice = counters[playerChoice];
    } else {
      aiChoice = ["sten", "sax", "påse"][Math.floor(Math.random() * 3)];
    }
    
    processResult(playerChoice, aiChoice, stance, difficulty);
  });
});

function resetQuoteStyle() {
  opponentQuote.style.fontSize = "1.5rem";
  opponentQuote.style.color = "#cc0000";
  opponentQuote.style.textTransform = "none";
}

function processResult(player, ai, stance, difficulty) {
  if (glowTimer) clearTimeout(glowTimer);

  if (ai === "sten") opponentImage.src = "rock.png";
  else if (ai === "sax") opponentImage.src = "scissor.png";
  else opponentImage.src = "mr satan.webp";

  appContainer.classList.remove("shake");
  void appContainer.offsetWidth; 

  resetQuoteStyle();

  if (player === ai) {
    playerWinStreak = 0;
    resultBanner.textContent = "A DRAW!";
    resultBanner.style.backgroundColor = "#ff8c00";
    opponentImage.style.boxShadow = "0 0 30px #ff8c00"; 
    opponentQuote.textContent = satanQuotes.draw[Math.floor(Math.random() * satanQuotes.draw.length)];
  
  } else if ((player === "sten" && ai === "sax") || (player === "sax" && ai === "påse") || (player === "påse" && ai === "sten")) {
    playerScore++;
    playerWinStreak++;
    crowdHype -= 15; 
    
    resultBanner.textContent = "YOU WON?!";
    resultBanner.style.backgroundColor = "#228b22";
    opponentImage.style.boxShadow = "0 0 30px #228b22"; 
    appContainer.classList.add("shake"); 
    
    if (playerWinStreak >= 3) {
      opponentQuote.textContent = satanQuotes.panic[Math.floor(Math.random() * satanQuotes.panic.length)];
      panicBtn.style.display = "block"; 
    } else {
      opponentQuote.textContent = (stance === "joestar") ? "NIGERUNDAYOOO! I'm out of here!" : satanQuotes.lose[Math.floor(Math.random() * satanQuotes.lose.length)];
    }

  } else {
    opponentScore++;
    playerWinStreak = 0;
    crowdHype += 20; 
    panicBtn.style.display = "none";
    
    resultBanner.textContent = "THE CHAMP WINS!";
    resultBanner.style.backgroundColor = "#cc0000";
    opponentImage.style.boxShadow = "0 0 40px #ffff00"; // Super Saiyan Glow
    
    opponentQuote.textContent = (difficulty === "impossible") 
      ? "Dynamite Vision! I saw that coming in the manga!" 
      : satanQuotes.win[Math.floor(Math.random() * satanQuotes.win.length)];
  }

  if (stance === "political") {
    opponentQuote.style.fontSize = "2rem"; 
    opponentQuote.style.color = "#000080";
    opponentQuote.style.textTransform = "uppercase";
  }

  updateHypeMeter();
  playerScoreText.textContent = `Player: ${playerScore}`;
  aiScoreText.textContent = `Satan: ${opponentScore}`;

  glowTimer = setTimeout(() => {
    opponentImage.style.boxShadow = "8px 8px 0px rgba(0,0,0,0.2)";
    opponentImage.src = "goat.jpg";
    resetQuoteStyle();
    opponentQuote.textContent = '"Don\'t keep the Champion waiting!"';
    resultBanner.textContent = "MAKE YOUR CHOICE";
    resultBanner.style.backgroundColor = "#333";
  }, 2000);
}



function openChapter(chapterNum) {
  // 1. Hide all chapters
  const allChapters = document.querySelectorAll('.lore-chapter');
  allChapters.forEach(chap => chap.classList.remove('active'));

  // 2. Show the specific chapter that was clicked
  if (allChapters[chapterNum - 1]) {
    allChapters[chapterNum - 1].classList.add('active');
  }

  // 3. Update the button colors
  const allButtons = document.querySelectorAll('.chapter-btn');
  allButtons.forEach(btn => btn.classList.remove('active'));
  
  if (allButtons[chapterNum - 1]) {
    allButtons[chapterNum - 1].classList.add('active');
  }

  // 4. Safely scroll back to the top
  const loreContainer = document.getElementById('lore-content');
  if (loreContainer) {
    loreContainer.scrollTop = 0;
  }
}

function updateHypeMeter() {
  if(crowdHype > 100) crowdHype = 100;
  if(crowdHype < 0) crowdHype = 0;
  
  hypeBar.style.width = crowdHype + "%";
  
  if(crowdHype >= 80) {
    hypeLabel.textContent = "CROWD IS GOING WILD!";
    hypeBar.style.background = "linear-gradient(90deg, #ff0000, #ff00ff)";
  } else if (crowdHype <= 20) {
    hypeLabel.textContent = "AWKWARD SILENCE...";
    hypeBar.style.background = "linear-gradient(90deg, #555, #888)";
  } else {
    hypeLabel.textContent = "CROWD HYPE";
    hypeBar.style.background = "linear-gradient(90deg, #ff0000, #ffff00)";
  }
}