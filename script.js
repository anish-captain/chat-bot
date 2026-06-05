const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");

async function sendMessage() {
    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    const userMessage = document.createElement("div");

    userMessage.classList.add("message");
    userMessage.classList.add("user");

    userMessage.textContent = message;

    chatBox.appendChild(userMessage);
    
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

    const botMessage = document.createElement("div");

    botMessage.classList.add("message");
    botMessage.classList.add("bot");

    botMessage.textContent = data.reply;

    chatBox.appendChild(botMessage);

    chatBox.scrollTop = chatBox.scrollHeight;
} catch (error) {
    console.error(error);
}
    userInput.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});