async function sendMessage() {
    const inputField = document.getElementById("ic");
    const chatBox = document.getElementById("cbx");
    const message = inputField.value.trim();

    if (message === "") return;

    chatBox.innerHTML += `<div class="user-bubble"><b>You:</b> ${message}</div>`;
    inputField.value = "";

    const apiKey = "PUT_YOUR_GROQ_API_KEY_HERE";
    const url = "https://api.groq.com/openai/v1/chat/completions";

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "user",
                        content: message
                    }
                ]
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        const aiReply = data.choices[0].message.content;

        chatBox.innerHTML += `<div class="ai-bubble"><b>AI:</b> ${aiReply}</div>`;
        chatBox.scrollTop = chatBox.scrollHeight;

    } catch (error) {
        console.error(error);
        chatBox.innerHTML += `<div class="ai-bubble"><b>AI:</b> Sorry, something went wrong.</div>`;
    }
}
function handleEnter(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}