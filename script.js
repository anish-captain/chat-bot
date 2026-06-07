const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");
const clearBtn = document.getElementById("clearBtn");

async function sendMessage() {
    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    userInput.value = "";

    sendBtn.disabled = true;

    const userMessage = document.createElement("div");

    userMessage.classList.add("message");
    userMessage.classList.add("user");

    userMessage.textContent = message;

    chatBox.appendChild(userMessage);

    const typingMessage = document.createElement("div");

    typingMessage.classList.add("message");
    typingMessage.classList.add("bot");

    typingMessage.textContent = "AI is typing...";

    chatBox.appendChild(typingMessage);

    chatBox.scrollTop = chatBox.scrollHeight;
    
try {
    const response = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            message: message,
        }),
    });

    const data = await response.json();

    typingMessage.remove();

    const botMessage = document.createElement("div");

    botMessage.classList.add("message");
    botMessage.classList.add("bot");

    botMessage.textContent = data.reply;

    chatBox.appendChild(botMessage);

    sendBtn.disabled = false;

    chatBox.scrollTop = chatBox.scrollHeight;
} catch (error) {
    console.error(error);

    typingMessage.remove();

    const errorMessage = document.createElement("div");

    errorMessage.classList.add("message");
    errorMessage.classList.add("bot");

    errorMessage.textContent =
        "Sorry, the AI is currently unavailable. Please try again.";

    chatBox.appendChild(errorMessage);

    sendBtn.disabled = false;

    chatBox.scrollTop = chatBox.scrollHeight;
}
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

clearBtn.addEventListener("click", async function() {

    await fetch("http://localhost:3000/clear", {
        method: "POST"
    });

    chatBox.innerHTML = `
        <div class="message bot">
            Hello Anish! 👋 I am Wolf.
        </div>
    `;
});