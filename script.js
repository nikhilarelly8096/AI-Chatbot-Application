// Get HTML elements
const chatBox = document.getElementById("chatBox");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const welcome = document.getElementById("welcome");

const newChatBtn = document.getElementById("newChatBtn");
const clearBtn = document.getElementById("clearBtn");
const themeBtn = document.getElementById("themeBtn");
const historyList = document.getElementById("historyList");
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

// Load saved data
function loadChats() {
    try {
        return JSON.parse(localStorage.getItem("aiChats")) || [];
    } catch {
        return [];
    }
}

let conversations = loadChats();
let currentChatId = conversations[0]?.id || null;
let isTyping = false;

// Save conversations
function saveChats() {
    localStorage.setItem(
        "aiChats",
        JSON.stringify(conversations)
    );
}

// Get current conversation
function getCurrentChat() {
    return conversations.find(
        chat => chat.id === currentChatId
    );
}

// Create a new conversation
function createNewChat() {

    const newChat = {
        id: Date.now(),
        title: "New Chat",
        messages: []
    };

    conversations.unshift(newChat);
    currentChatId = newChat.id;

    saveChats();
    renderChat();
    renderHistory();

    userInput.focus();
}

// Add message to screen
function addMessage(text, sender) {

    const message = document.createElement("div");
    message.className = 'message   $ {sender}';

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = sender === "user" ? "👤" : "🤖";

    const content = document.createElement("div");
    content.className = "message-content";

    // textContent prevents HTML injection
    content.textContent = text;

    message.appendChild(avatar);
    message.appendChild(content);

    chatBox.appendChild(message);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Render current conversation
function renderChat() {

    chatBox.innerHTML = "";

    const chat = getCurrentChat();

    if (!chat || chat.messages.length === 0) {

        const welcomeMessage = document.createElement("div");
        welcomeMessage.className = "welcome-message";

        const heading = document.createElement("h1");
        heading.textContent = "👋 Hello! How can I help you?";

        const paragraph = document.createElement("p");
        paragraph.textContent = "Ask me anything to get started.";

        welcomeMessage.append(heading, paragraph);
        chatBox.appendChild(welcomeMessage);

        return;
    }

    chat.messages.forEach(message => {
        addMessage(message.text, message.sender);
    });
}

// Render chat history
function renderHistory() {

    historyList.innerHTML = "";

    conversations.forEach(chat => {

        const button = document.createElement("button");

        button.className = "history-item";
        button.textContent = chat.title;

        if (chat.id === currentChatId) {
            button.style.background = "#4f46e5";
        }

        button.addEventListener("click", () => {

            if (isTyping) return;

            currentChatId = chat.id;

            renderChat();
            renderHistory();

            sidebar.classList.remove("active");
        });

        historyList.appendChild(button);
    });
}

// Show typing indicator
function showTyping() {

    const typing = document.createElement("div");

    typing.className = "typing";
    typing.id = "typingIndicator";
    typing.textContent = "🤖 AI is typing...";

    chatBox.appendChild(typing);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Remove typing indicator
function removeTyping() {

    const typing = document.getElementById(
        "typingIndicator"
    );

    if (typing) {
        typing.remove();
    }
}

// Generate demo chatbot response
function getBotResponse(message) {

    const text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        return "Hello! Welcome to AI Chat Assistant. How can I help you?";
    }

    if (text.includes("your name")) {
        return "I am your AI Chatbot Assistant.";
    }

    if (text.includes("python")) {
        return "Python is a popular programming language used in AI, Data Science, Automation and Web Development.";
    }

    if (text.includes("javascript")) {
        return "JavaScript is a programming language used to make websites interactive.";
    }

    if (text.includes("html")) {
        return "HTML stands for HyperText Markup Language. It provides the structure of a webpage.";
    }

    if (text.includes("css")) {
        return "CSS stands for Cascading Style Sheets. It is used to style webpages.";
    }

    if (text.includes("project")) {
        return "You can build projects like Portfolio Websites, AI Chatbots, Weather Apps and Data Dashboards.";
    }

    if (text.includes("thank")) {
        return "You're welcome! Happy to help.";
    }

    if (text.includes("help")) {
        return "Sure! Ask me about HTML, CSS, JavaScript, Python or frontend projects.";
    }

    return "That's an interesting question! I am currently using demo responses. You can connect a real AI API to get intelligent answers.";
}

// Send message
async function sendMessage(text) {

    if (isTyping || !text.trim()) return;

    if (!currentChatId) {
        createNewChat();
    }

    const chat = getCurrentChat();

    if (!chat) return;

    const message = text.trim();

    chat.messages.push({
        sender: "user",
        text: message
    });

    // Set conversation title
    if (chat.messages.length === 1) {
        chat.title = message.slice(0, 25);
    }

    saveChats();
    renderChat();
    renderHistory();

    userInput.value = "";
    userInput.disabled = true;
    sendBtn.disabled = true;
    isTyping = true;

    showTyping();

    // Simulate chatbot thinking
    await new Promise(resolve =>
        setTimeout(resolve, 1000)
    );

    const reply = getBotResponse(message);

    removeTyping();

    chat.messages.push({
        sender: "bot",
        text: reply
    });

    saveChats();

    renderChat();
    renderHistory();

    userInput.disabled = false;
    sendBtn.disabled = false;
    isTyping = false;

    userInput.focus();
}

// Submit form
chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    sendMessage(userInput.value);

});

// New chat button
newChatBtn.addEventListener("click", () => {

    if (isTyping) return;

    createNewChat();

const voiceBtn = document.getElementById("voiceBtn");

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    voiceBtn.addEventListener("click", () => {

        recognition.start();

    });

    recognition.onstart = () => {

        voiceBtn.classList.add("listening");
        voiceBtn.textContent = "🔴";

    };

    recognition.onresult = (event) => {

        const transcript =
            event.results[0][0].transcript;

        userInput.value = transcript;

    };

    recognition.onend = () => {

        voiceBtn.classList.remove("listening");
        voiceBtn.textContent = "🎤";

    };

    recognition.onerror = (event) => {

        console.log("Voice error:", event.error);

    };

} else {

    voiceBtn.disabled = true;
    voiceBtn.textContent = "Not supported";

}

});

// Clear current chat
clearBtn.addEventListener("click", () => {

    if (isTyping) return;

    const chat = getCurrentChat();

    if (!chat) return;
    chat.messages = [];
    chat.title = "New Chat";

    saveChats();
    renderChat();
    renderHistory();

});

// Dark mode
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeBtn.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

    localStorage.setItem("darkMode", isDark);

});

// Load theme
if (localStorage.getItem("darkMode") === "true") {

    document.body.classList.add("dark");
    themeBtn.textContent = "☀️ Light Mode";

}

// Mobile sidebar
menuBtn.addEventListener("click", () => {

    sidebar.classList.toggle("active");

});

// Initial application setup
if (!currentChatId) {
    createNewChat();
} else {
    renderChat();
    renderHistory();
}