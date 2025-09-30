 const quotes = [
      {
        text: "The best way to get started is to quit talking and begin doing.",
        author: "Walt Disney",
        meaning: "Action is more important than just planning or talking about your goals."
      },
      {
        text: "Don't let yesterday take up too much of today.",
        author: "Will Rogers",
        meaning: "Focus on the present and future rather than dwelling on the past."
      },
      {
        text: "It's not whether you get knocked down, it's whether you get up.",
        author: "Vince Lombardi",
        meaning: "Resilience and perseverance matter more than temporary setbacks."
      },
      {
        text: "If you are working on something exciting, it will keep you motivated.",
        author: "Walt Disney",
        meaning: "Passion for your work is a powerful driver of motivation."
      },
      {
        text: "Success is not in what you have, but who you are.",
        author: "Bo Bennett",
        meaning: "True success is about personal growth and character, not material possessions."
      },
      {
        text: "Hard times create strong men.",
        author: "G. Michael Hopf",
        meaning: "Adversity builds resilience and strength of character."
      },
      {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan",
        meaning: "Set ambitious goals and don't be afraid of potential failures along the way."
      },
      {
        text: "Do what you can with all you have, wherever you are.",
        author: "Theodore Roosevelt",
        meaning: "Make the most of your current circumstances and resources."
      },
      {
        text: "Success is not for the lazy.",
        author: "Napoleon Hill",
        meaning: "Achieving success requires consistent effort and hard work."
      },
      {
        text: "Opportunities don't happen, you create them.",
        author: "Chris Grosser",
        meaning: "Be proactive in seeking and creating opportunities rather than waiting for them."
      },
      {
        text: "Push yourself, no one else is going to do it for you.",
        author: "Unknown",
        meaning: "Take responsibility for your own progress and motivation."
      },
      {
        text: "Great things never come from comfort zones.",
        author: "Roy T. Bennett",
        meaning: "Growth and achievement require stepping outside your comfort zone."
      },
      {
        text: "Success doesn't just find you, you have to go out and get it.",
        author: "Unknown",
        meaning: "Be proactive in pursuing your goals rather than waiting for success to come to you."
      },
      {
        text: "Don't stop when you're tired, stop when you're done.",
        author: "Unknown",
        meaning: "Persevere until you've completed your task, not just when you feel like stopping."
      },
      {
        text: "Wake up with determination, go to bed with satisfaction.",
        author: "George Lorimer",
        meaning: "Start your day with purpose and end it with a sense of accomplishment."
      },
      {
        text: "Little things make big days.",
        author: "Unknown",
        meaning: "Small, consistent actions lead to significant achievements over time."
      },
      {
        text: "It's going to be hard, but hard does not mean impossible.",
        author: "Unknown",
        meaning: "Difficulty doesn't equate to impossibility; persistence can overcome challenges."
      },
      {
        text: "Don't wait for opportunity, create it.",
        author: "George Bernard Shaw",
        meaning: "Take initiative to create your own opportunities rather than waiting passively."
      },
      {
        text: "Sometimes later becomes never. Do it now.",
        author: "Unknown",
        meaning: "Procrastination can lead to missed opportunities; act in the present."
      },
      {
        text: "Stay positive, work hard, make it happen.",
        author: "Unknown",
        meaning: "Combine optimism with diligent effort to achieve your goals."
      }
    ];

    const backgrounds = [
      "linear-gradient(135deg, #ff7e5f, #feb47b)",
      "linear-gradient(135deg, #6a11cb, #2575fc)",
      "linear-gradient(135deg, #ff9966, #ff5e62)",
      "linear-gradient(135deg, #00b09b, #96c93d)",
      "linear-gradient(135deg, #ff512f, #dd2476)",
      "linear-gradient(135deg, #2193b0, #6dd5ed)",
      "linear-gradient(135deg, #cc2b5e, #753a88)",
      "linear-gradient(135deg, #42275a, #734b6d)",
      "linear-gradient(135deg, #bdc3c7, #2c3e50)",
      "linear-gradient(135deg, #ff9a9e, #fad0c4)",
      "linear-gradient(135deg, #a18cd1, #fbc2eb)",
      "linear-gradient(135deg, #f6d365, #fda085)",
      "linear-gradient(135deg, #84fab0, #8fd3f4)",
      "linear-gradient(135deg, #cfd9df, #e2ebf0)",
      "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
      "linear-gradient(135deg, #ffecd2, #fcb69f)",
      "linear-gradient(135deg, #d4fc79, #96e6a1)",
      "linear-gradient(135deg, #667eea, #764ba2)",
      "linear-gradient(135deg, #ff6a00, #ee0979)",
      "linear-gradient(135deg, #36d1dc, #5b86e5)"
    ];

    let counter = 5;
    let interval = null;
    let index = 0;
    let isRunning = false;

    const counterBox = document.getElementById("counter");
    const quoteText = document.getElementById("quoteText");
    const quoteAuthor = document.getElementById("quoteAuthor");
    const quoteMeaning = document.getElementById("quoteMeaning");
    const startBtn = document.getElementById("startBtn");
    const stopBtn = document.getElementById("stopBtn");
    const flipBtn = document.getElementById("flipBtn");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const quoteCard = document.getElementById("quoteCard");
    const progressBar = document.getElementById("progressBar");
    const currentQuote = document.getElementById("currentQuote");
    const totalQuotes = document.getElementById("totalQuotes");

    totalQuotes.textContent = quotes.length;

    function updateQuoteAndBackground() {
      document.body.style.background = backgrounds[index % backgrounds.length];
      quoteText.textContent = quotes[index].text;
      quoteAuthor.textContent = `- ${quotes[index].author}`;
      quoteMeaning.textContent = quotes[index].meaning;
      currentQuote.textContent = index + 1;
      

      progressBar.style.width = '100%';
    }

    function startTimer() {
      if (isRunning) return;
      
      isRunning = true;
      updateQuoteAndBackground();
      counter = 5;
      counterBox.textContent = counter;
      progressBar.style.width = '100%';

      interval = setInterval(() => {
        counter--;
        counterBox.textContent = counter;

        const progressPercentage = (counter / 5) * 100;
        progressBar.style.width = `${progressPercentage}%`;
        
        if (counter === 0) {
          index = (index + 1) % quotes.length;
          updateQuoteAndBackground();
          counter = 5;
          counterBox.textContent = counter;
        }
      }, 1000);
    }

    function stopTimer() {
      clearInterval(interval);
      isRunning = false;
    }

    function flipCard() {
      quoteCard.classList.toggle('flipped');
    }

    function nextQuote() {
      stopTimer();
      index = (index + 1) % quotes.length;
      updateQuoteAndBackground();
      counter = 5;
      counterBox.textContent = counter;
      progressBar.style.width = '100%';
    }

    function prevQuote() {
      stopTimer();
      index = (index - 1 + quotes.length) % quotes.length;
      updateQuoteAndBackground();
      counter = 5;
      counterBox.textContent = counter;
      progressBar.style.width = '100%';
    }


    updateQuoteAndBackground();


    startBtn.addEventListener("click", startTimer);
    stopBtn.addEventListener("click", stopTimer);
    flipBtn.addEventListener("click", flipCard);
    prevBtn.addEventListener("click", prevQuote);
    nextBtn.addEventListener("click", nextQuote);