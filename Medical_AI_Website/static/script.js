async function askAI() {
    const question = document.getElementById("question").value;
    const responseDiv = document.getElementById("response");

    if (!question.trim()) {
        responseDiv.innerHTML = "⚠️ Please enter a question.";
        return;
    }

    responseDiv.innerHTML = "⏳ AI is thinking...";

    try {
        const res = await fetch("/ask", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question })
        });

        const data = await res.json();

        if (res.ok && data.answer) {
            responseDiv.innerHTML = "💡 <b>Answer:</b><br>" + data.answer;
        } else {
            responseDiv.innerHTML = "❌ " + (data.error || "Unknown server error");
        }

    } catch (error) {
        responseDiv.innerHTML = "❌ Cannot reach server.";
    }
}
