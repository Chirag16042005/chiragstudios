// script.js — unified site + chatbot logic
document.addEventListener("DOMContentLoaded", () => {
  /* ==========================
     Navbar / Mobile Menu / Cursor / Splash
  ========================== */
  const navbar = document.querySelector(".navbar");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const closeMenu = document.getElementById("close-menu");
  const splashScreen = document.getElementById("splash-screen");
  const cursor = document.querySelector(".cursor-sphere");

  console.log("script.js loaded");

  let splashHidden = false;
  let lastScrollY = 0;

  // Splash
  const showNavbar = () => {
    if (!navbar) return;
    navbar.style.opacity = "1";
    navbar.style.pointerEvents = "auto";
  };
function hideSplash() {
  if (!splashScreen) return;

  splashScreen.classList.add("hide");  // Start the curtain animation
  document.body.classList.remove("loading");

  setTimeout(() => {
    splashScreen.style.display = "none";
    splashHidden = true;
    showNavbar();                      // your existing function
  }, 1400);  // match CSS transition duration
}
// Eyes Follow Cursor effect
document.addEventListener("mousemove", (event) => {
  const eyes = document.querySelectorAll(".pupil");

  eyes.forEach((pupil) => {
    const rect = pupil.parentElement.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    const angle = Math.atan2(y, x);
    const moveX = Math.cos(angle) * 14;
    const moveY = Math.sin(angle) * 14;

    pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
});

  if (navbar) { navbar.style.opacity = "0"; navbar.style.pointerEvents = "none"; }
/* Multilingual Splash Logic */
const splashText = document.getElementById("splash-text");

const greetings = [
  "Hello",       // English
  "नमस्ते",     // Hindi 
  "வணக்கம்",    // Tamil
  "నమస్తే",     // Telugu
  "Hola",       // Spanish
  "Bonjour",    // French
  "안녕하세요"    // Korean

];

let greetIndex = 0;

function changeGreeting() {
  if (!splashText) return;

  splashText.classList.remove("show");

  setTimeout(() => {
    splashText.textContent = greetings[greetIndex];
    splashText.classList.add("show");
    greetIndex++;
  }, 10);

  if (greetIndex >= greetings.length) {
    setTimeout(hideSplash, 20);
    clearInterval(greetingInterval);
  }
}

if (splashScreen && splashText) {
  changeGreeting();
  const greetingInterval = setInterval(changeGreeting, 351);
} else {
  splashHidden = true;
  showNavbar();
}


  // Navbar Scroll
  if (navbar) {
    window.addEventListener("scroll", () => {
      if (!splashHidden) return;
      const currentY = window.scrollY;
      navbar.classList.toggle("shrink", currentY > 150);
      navbar.classList.toggle("hide", currentY > lastScrollY && currentY > 400);
      lastScrollY = currentY;
    });
  }

  // Mobile Menu
  function openMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add("active");
    document.body.style.overflow = "hidden";
  }
  function closeMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      if (mobileMenu) openMobileMenu();
      else document.querySelector(".nav-links")?.classList.toggle("active");
    });
  }
  if (closeMenu) closeMenu.addEventListener("click", closeMobileMenu);
  if (mobileMenu)
    mobileMenu.addEventListener("click", (e) => e.target === mobileMenu && closeMobileMenu());
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeMobileMenu());

  // Accordion toggles
  document.querySelectorAll(".service-header").forEach(h =>
    h.addEventListener("click", () => h.parentElement.classList.toggle("active"))
  );
  document.querySelectorAll(".faq-question").forEach(btn =>
    btn.addEventListener("click", () => btn.parentElement.classList.toggle("active"))
  );

  // Cursor
if (cursor) {
  let x = 0, y = 0, targetX = 0, targetY = 0;
  document.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    cursor.style.opacity = "1";
  });

  document.addEventListener("mousemove", (e) => {
  cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  cursor.style.opacity = "1";
  
});

}

/* latest work carousel */
/* latest work carousel */
const track = document.getElementById("latestTrack");
const nextBtn = document.getElementById("latestNext");
const prevBtn = document.getElementById("latestPrev");

if (track && nextBtn && prevBtn) {

  let index = 0;
  const slides = document.querySelectorAll(".latest-slide");
  const wrapper = document.querySelector(".latest-wrapper");

  function updateCarousel() {
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  // Desktop Buttons
  nextBtn.addEventListener("click", () => {
    if (index < slides.length - 1) {
      index++;
    }
    updateCarousel();
  });

  prevBtn.addEventListener("click", () => {
    if (index > 0) {
      index--;
    }
    updateCarousel();
  });

  /* ===== Mobile Swipe Support ===== */

  let startX = 0;

  wrapper.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });

  wrapper.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;

    if (diff > 50 && index < slides.length - 1) {
      index++;
    } 
    else if (diff < -50 && index > 0) {
      index--;
    }

    updateCarousel();
  });

}



  /* ==========================
     Chirag Studios AI Chatbot
  ========================== */
  const chatbotToggle = document.getElementById("chatbot-toggle");
  const chatbotWidget = document.getElementById("chatbot-widget");
  const chatbotClose = document.getElementById("chatbot-close");
  const sendBtn = document.getElementById("chatbot-send");
  const input = document.getElementById("chatbot-input");
  const body = document.getElementById("chatbot-body");

  function getGreeting() {
    const greetings = [
      "Hey 👋 How can I help today?",
      "Hello there! 😊 What brings you here?",
      "Hi! Want to explore something cool?"
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  if (chatbotToggle && chatbotWidget && chatbotClose) {
    chatbotToggle.addEventListener("click", () => {
      chatbotWidget.classList.add("active");
      appendMessage(getGreeting(), "bot");
    });
    chatbotClose.addEventListener("click", () => chatbotWidget.classList.remove("active"));
  }

  function appendMessage(text, sender) {
    const msg = document.createElement("div");
    msg.classList.add("message", sender);
    msg.textContent = text;
    body.appendChild(msg);
    scrollToBottom();
  }

  function scrollToBottom() {
    setTimeout(() => {
      body.scrollTo({ top: body.scrollHeight, behavior: "smooth" });
    }, 100);
  }

  function removeSuggestions() {
    document.querySelectorAll(".chat-suggestions").forEach(el => el.remove());
  }

  function showSuggestions(options = []) {
    removeSuggestions();
    if (!Array.isArray(options) || options.length === 0) return;

    const suggestionBox = document.createElement("div");
    suggestionBox.classList.add("chat-suggestions");

    options.forEach(opt => {
      const btn = document.createElement("button");
      btn.classList.add("chat-suggestion");
      btn.textContent = opt;
      btn.onclick = () => {
        appendMessage(opt, "user");
        removeSuggestions();
        processSuggestion(opt);
      };
      suggestionBox.appendChild(btn);
    });

    body.appendChild(suggestionBox);
    scrollToBottom();
  }

  function processSuggestion(text) {
    input.value = text;
    sendMessage();
  }

  function navigateTo(url, delay = 800) {
    setTimeout(() => {
      if (url.endsWith(".pdf")) window.open(url, "_blank");
      else window.location.href = url;
    }, delay);
  }

  let userName = "";
  let pendingNavigation = null;
  let collecting = false;
  let step = 0;
  let userData = { name: "", email: "", message: "" };

  async function sendMessage() {
    const userText = input.value.trim();
    if (!userText) return;

    appendMessage(userText, "user");
    input.value = "";

    appendMessage("...", "bot");
    await new Promise(r => setTimeout(r, 500));

    const reply = await getLocalReply(userText);
    body.lastChild.textContent = reply;
    scrollToBottom();
  }

/* ---------- Smart AI Logic ---------- */
async function getLocalReply(text) {
  const msg = text.toLowerCase();

  // === Detect user's name ===
  const nameMatch = text.match(/(?:my name is|i am|i'm|this is|it's|it is|from)\s+([a-zA-Z]+)/i);
  if (nameMatch) {
    const name = nameMatch[1].charAt(0).toUpperCase() + nameMatch[1].slice(1);
    localStorage.setItem("userName", name);
    userName = name;
    showSuggestions(["View Projects 🚀", "Explore Services 💡", "Contact Us 📩"]);
    return `Nice to meet you, ${name}! 👋 How can I help you today?`;
  }

  const savedName = localStorage.getItem("userName");
  if (savedName) userName = savedName;

/* ---------- SMART DIRECT NAVIGATION (explicit "open" or "go to" commands) ---------- */
if (
  msg.includes("open contact") || msg.includes("contact page") || msg.includes("go to contact")
) {
  navigateTo("contact.html"); // your contact page path
  return "Opening the Contact page 📩";
}

if (
  msg.includes("open services") || msg.includes("services page") || msg.includes("go to services") ||
  msg.includes("open studio") || msg.includes("studio page") || msg.includes("go to studio")
) {
  navigateTo("studio.html"); // your studio/services page path
  return "Heading to the Studio page 💡";
}

if (
  msg.includes("open projects") || msg.includes("projects page") || msg.includes("go to projects")
) {
  navigateTo("projects.html");
  return "Opening the Projects page 🚀";
}

if (
  msg.includes("open home") || msg.includes("go home") || msg.includes("main page") || msg.includes("homepage")
) {
  navigateTo("index.html");
  return "Taking you back to the Home page 🏠";
}


if (
  msg.includes("open cv") || msg.includes("open resume") 
) {
  navigateTo("assets/cv/CHIRAG_RAI_CV.pdf");
  return "Opening your CV/Resume 🧾";
}

  /* ---------- NAVIGATION INTENTS ---------- */
  
  const navs = {
    project: { path: "projects.html", pageName: "Projects" },
    service: { path: "studio.html", pageName: "Services" },
    about: { path: "studio.html", pageName: "About" },
    home: { path: "index.html", pageName: "Home" },
    resume: { path: "assets/cv/CHIRAG_RAI_CV.pdf", pageName: "Resume" },
  };

  const directNav = /(open|go to|take me|show|navigate)/i;

  if (msg.includes("project") || msg.includes("portfolio")) {
    const target = navs.project;
    pendingNavigation = target;
    showSuggestions(["Yes 🚀", "No, tell me more"]);
    return `We’ve worked on branding and web projects you’ll love 🚀. Shall I take you there?`;
  }

  if (msg.includes("service")) {
    const target = navs.service;
    pendingNavigation = target;
    showSuggestions(["Yes 💡", "No, later"]);
    return `We craft brand identities, websites, and experiences that make an impact 💡. Want to visit our Services page?`;
  }

  if (msg.includes("resume") || msg.includes("cv")) {
    const target = navs.resume;
    pendingNavigation = target;
    showSuggestions(["Yes 🧾", "No"]);
    return `That’s your professional résumé 🧾. Would you like to open it?`;
  }

  if (msg.includes("about") || msg.includes("chirag studios")) {
    const target = navs.about;
    pendingNavigation = target;
    showSuggestions(["Yes ✨", "No, thanks"]);
    return `We’re a creative studio blending design, strategy, and technology ✨. Want to learn more on our About page?`;
  }

  if (msg.includes("home") || msg.includes("main")) {
    const target = navs.home;
    pendingNavigation = target;
    showSuggestions(["Yes 🏠", "No"]);
    return `That’s where it all begins 🏠. Do you want to go home?`;
  }

  // --- Contact Page Navigation ---
if (msg.includes("open contact") || msg.includes("contact page") || msg.includes("go to contact")) {
  navigateTo("contact.html"); // or your actual contact page path
  return "Opening the Contact page 📩";
}

/* ---------- CONTACT FLOW ---------- */
  if (!collecting && /(contact|hire|want|service|animation|3d|editing|graphics|enquiry|work with)/i.test(msg)) {
    collecting = true;
    step = 1;
    removeSuggestions();
    return "Sure! Let’s get in touch. What’s your name? 😊";
  }

  if (collecting && step === 1) {
    userData.name = text.trim();
    step = 2;
    return `Nice to meet you, ${userData.name}! What’s your email address? 📧`;
  }

  if (collecting && step === 2) {
    if (!text.includes("@") || !text.includes(".")) {
      return "Hmm, that doesn’t look like a valid email. Could you type it again? ✉️";
    }
    userData.email = text.trim();
    step = 3;
    return "Got it! What message would you like to send? 💬";
  }

  if (collecting && step === 3) {
    userData.message = text.trim();
    collecting = false;
    step = 0;

    appendMessage("Sending your message... ⏳", "bot");
    await sendEmailToChiragStudios(userData);

    const name = userData.name;
    userData = { name: "", email: "", message: "" };
    showSuggestions(["View Projects 🚀", "Explore Services 💡"]);
    return `All set, ${name}! ✨ We've sent your details to Chirag Studios, you'll get a confirmation email shortly.`;
  }
  /* ---------- CONFIRMATION HANDLING ---------- */
  if (pendingNavigation && /(yes|sure|ok|okay|yep|please)/i.test(msg)) {
    const { path, pageName } = pendingNavigation;
    pendingNavigation = null;
    navigateTo(path);
    return `Opening the ${pageName} page 🚀`;
  }

  if (pendingNavigation && /(no|not now|later|cancel)/i.test(msg)) {
    pendingNavigation = null;
    showSuggestions(["View Projects 🚀", "Explore Services 💡", "Contact Us 📩"]);
    return "Alright 👍 I’ll stay right here if you need me.";
  }

  /* ---------- OTHER RESPONSES ---------- */
if (!collecting && step === 0 && !/(thank|bye|goodbye|later|cancel)/i.test(text)) {
  showSuggestions(["View Projects 🚀", "Explore Services 💡", "Contact Us 📩", "About Chirag Studios ✨"]);
  return userName
    ? `Hey ${userName}! 👋 Need help exploring Chirag Studios?`
    : "Hey 👋 I’m your Chirag Studios Assistant. Want help exploring something?";
}


  if (msg.includes("price") || msg.includes("plan") || msg.includes("cost"))
    return "Our pricing depends on your project scope — reach out for a tailored quote 💼.";

  if (msg.includes("thank"))
    return userName ? `You’re welcome, ${userName}! ✨` : "You’re welcome! ✨";

  if (/(bye|goodbye|see you|take care)/i.test(msg))
    return userName
      ? `See you soon, ${userName}! 👋 Stay creative.`
      : "Goodbye 👋 Stay creative!";

  return userName
    ? `Hmm 🤔 I’m not sure what you mean, ${userName}. Try asking about our services or projects.`
    : "Hmm 🤔 I’m not sure what you mean. Try asking about our services or projects.";
}

async function sendEmailToChiragStudios(userData) {
    const MAIL_URL = "https://script.google.com/macros/s/AKfycbyki_wtixL3JFMsJeFs0BHYyZ7Ft1uKQyMlVdY1vr-Zjj-dxFBhJLZ9nEjf_cCt5ouHYg/exec";
    try {
      await fetch(MAIL_URL, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams({
          name: userData.name,
          email: userData.email,
          message: userData.message
        })
      });
      console.log("✅ Email sent:", userData);
    } catch (err) {
      console.error("❌ Email failed:", err);
    }
  }

  if (input && sendBtn) {
    sendBtn.addEventListener("click", sendMessage);
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") sendMessage();
    });
  }

  console.log("✅ Chatbot initialized");
}); // 👈 this closes document.addEventListener("DOMContentLoaded", ...)
// === Chatbot teaser bubble ===
const teaser = document.getElementById("chatbot-teaser");
const chatbotToggleBtn = document.getElementById("chatbot-toggle");

if (teaser && chatbotToggleBtn) {
  // Show teaser 3 seconds after page load
  setTimeout(() => teaser.classList.add("show"), 3000);

  // Hide when chatbot opens
  chatbotToggleBtn.addEventListener("click", () => teaser.classList.remove("show"));
}
// === Popup ===
const popup = document.getElementById("latestPopup");
const closeBtn = document.getElementById("popupClose");
const video = document.getElementById("latestVideo"); 
// Show popup 10s after page load or splash end // 
setTimeout(() => { popup.style.display = "flex"; 
requestAnimationFrame(() => popup.classList.add("show"));
document.body.style.overflow = "hidden"; }, 6000);


// Close Logic
function closePopup() {
  popup.style.opacity = "0";
  setTimeout(() => {
    popup.style.display = "none";
    document.body.style.overflow = "auto";
  }, 400);
}



document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".testimonial-slide");
  const leftBox = document.querySelector(".testimonial-left");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  const images = [
    "assets/Rio/rio_boom/front.png",
    "assets/Rio/Rio_bub/front.png",
    "assets/Tilt/front.png",
    "assets/Parrotai/brand_logo_ident/front.png",
    "assets/Parrotai/brand_logo_ident/front.png",
    "assets/SuitePedia/translogo-1.jpg",
    "assets/buzz/buzzora.png",
    "assets/buzz/buzzora.png"
  ];

  let index = 0;

  function showSlide(i) {
    slides.forEach((slide, n) => {
      slide.classList.toggle("active", n === i);
    });
    leftBox.style.backgroundImage = `url(${images[i]})`;
  }

  prevBtn.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  });

  nextBtn.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    showSlide(index);
  });

  showSlide(0);
});


document.querySelectorAll(".menu__item").forEach((item) => {
  const link = item.dataset.link || "#";
  item.querySelectorAll(".quote-btn").forEach((btn) => btn.href = link);
});
