const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbot = document.getElementById('chatbot');
const closeChat = document.getElementById('close-chat');
const chatBody = document.getElementById('chat-body');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// Predefined chatbot messages
const chatbotMessages = [
  { type: "bot", text: "👋 Hi there! Welcome to USA Auto Repair." },
  { type: "bot", text: "I can help you book appointments, get quotes, or answer your questions." },
  {
    type: "options",
    text: "What would you like to do?",
    options: ["📅 Book Appointment", "💲 Get a Quote", "🕒 Hours & Location", "👨‍💻 Talk to a Live Agent"]
  }
];

// Show chatbot
chatbotToggle.addEventListener('click', () => chatbot.style.display = 'flex');

// Close chatbot
closeChat.addEventListener('click', () => chatbot.style.display = 'none');

// Display initial messages
function startChat() {
  chatBody.innerHTML = "";
  chatbotMessages.forEach(msg => displayMessage(msg));
}
startChat();

// Display message function
function displayMessage(msg) {
  const div = document.createElement('div');

  if (msg.type === "bot") {
    div.className = "message bot";
    div.innerText = msg.text;
    chatBody.appendChild(div);
  }

  if (msg.type === "user") {
    div.className = "message user";
    div.innerText = msg.text;
    chatBody.appendChild(div);
  }

  if (msg.type === "options") {
    div.className = "message bot options";
    const text = document.createElement('p');
    text.innerText = msg.text;
    div.appendChild(text);
    msg.options.forEach(option => {
      const btn = document.createElement('button');
      btn.innerText = option;
      btn.onclick = () => handleOption(option);
      div.appendChild(btn);
    });
    chatBody.appendChild(div);
  }

  chatBody.scrollTop = chatBody.scrollHeight;
}

// Handle user input
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
  const text = userInput.value.trim();
  if (text === "") return;

  displayMessage({ type: "user", text });
  userInput.value = "";

  setTimeout(() => botReply(text), 800);
}

// Handle options
function handleOption(option) {
  displayMessage({ type: "user", text: option });

  if (option === "👨‍💻 Talk to a Live Agent") {
    setTimeout(() => {
      displayMessage({ type: "bot", text: "🤝 Sure! I can connect you to one of our team members. Please hold..." });
    }, 600);
  } else if (option === "📅 Book Appointment") {
    displayMessage({ type: "bot", text: "You can book an appointment by calling (215) 278-6300 or using our online form." });
  } else if (option === "💲 Get a Quote") {
    displayMessage({ type: "bot", text: "Please provide your car make, model, and issue so we can prepare a quote." });
  } else if (option === "🕒 Hours & Location") {
    displayMessage({ type: "bot", text: "We’re open Mon–Fri 8AM–6PM. Visit us at 1234 Philly St, Philadelphia, PA." });
  }
}

// Simple bot replies
function botReply(text) {
  const lower = text.toLowerCase();

  if (lower.includes('hello') || lower.includes('hi')) {
    displayMessage({ type: "bot", text: "👋 Hello! How can I assist you today?" });
  } else if (lower.includes('thanks') || lower.includes('thank you')) {
    displayMessage({ type: "bot", text: "😊 You’re welcome!" });
  } else {
    displayMessage({ type: "bot", text: "🤖 I’m not sure I understood that. You can choose an option above." });
  }
}
