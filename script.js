const moodButtons = document.querySelectorAll(".mood-btn");
const moodTitle = document.getElementById("moodTitle");
const moodQuote = document.getElementById("moodQuote");
const displayBox = document.getElementById("displayBox");

const customQuoteInput = document.getElementById("customQuoteInput");
const moodSelect = document.getElementById("moodSelect");
const saveQuoteBtn = document.getElementById("saveQuoteBtn");
const resetBtn = document.getElementById("resetBtn");

const moodData = {
  happy: {
    bg: "#8ad5f5",
    quotes: ["Keep smiling, it makes people wonder what you're up to."]
  },
  sad: {
    bg: "#bdb620",
    quotes: ["It's okay to feel not okay."]
  },
  angry: {
    bg: "#f5151579",
    quotes: ["Take a deep breath and let it go."]
  },
  tired: {
    bg: "#e5e5e5",
    quotes: ["Rest if you must, but don’t quit."]
  },
  excited: {
    bg: "#8265d0",
    quotes: ["Let your excitement be louder than your fears."]
  }
};

function getCustomQuotes() {
  return JSON.parse(localStorage.getItem("customQuotes")) || {};
}

saveQuoteBtn.addEventListener("click", () => {
  const quoteText = customQuoteInput.value.trim();
  const mood = moodSelect.value;

  if (!quoteText) {
    alert("Please write a quote before saving!");
    return;
  }

  const savedQuotes = getCustomQuotes();

  if (!savedQuotes[mood]) savedQuotes[mood] = [];

  if (savedQuotes[mood].includes(quoteText)) {
    alert("This quote is already saved for this mood 🙂");
    return;
  }

  savedQuotes[mood].push(quoteText);
  localStorage.setItem("customQuotes", JSON.stringify(savedQuotes));

  customQuoteInput.value = "";
  alert("Quote saved successfully! 🎉");
});

function getRandomQuote(mood) {
  const savedQuotes = getCustomQuotes();
  const customQuotesForMood = savedQuotes[mood] || [];

  const allQuotes = [...moodData[mood].quotes, ...customQuotesForMood];

  return allQuotes[Math.floor(Math.random() * allQuotes.length)];
}

function setMood(mood) {
  if (!moodData[mood]) return;

  displayBox.classList.add("hide");

  setTimeout(() => {
    document.body.style.background = moodData[mood].bg;
    moodTitle.textContent = `You are feeling ${mood.toUpperCase()} 💫`;
    moodQuote.textContent = `"${getRandomQuote(mood)}"`;

    localStorage.setItem("lastMood", mood);

    displayBox.classList.remove("hide");
  }, 250);
}

moodButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mood = btn.dataset.mood;
    setMood(mood);
  });
});

resetBtn.addEventListener("click", () => {
  localStorage.removeItem("lastMood");
  document.body.style.background = "#ffffff";
  moodTitle.textContent = "Select your mood";
  moodQuote.textContent = "Your motivational quote will appear here ✨";
});

window.addEventListener("load", () => {
  const lastMood = localStorage.getItem("lastMood");
  if (lastMood) setMood(lastMood);
});
