function sendMessage() {
  let input = document.getElementById("user-input");
  let message = input.value;

  if (message === "") return;

  let chatBox = document.getElementById("chat-box");

  // User message
  let userDiv = document.createElement("div");
  userDiv.className = "user-message";
  userDiv.textContent = message;
  chatBox.appendChild(userDiv);

  // Bot reply (temporary)
  let botDiv = document.createElement("div");
  botDiv.className = "bot-message";
  botDiv.textContent = "Typing... ✨";
  chatBox.appendChild(botDiv);

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  // Fake delay
  setTimeout(() => {
    botDiv.textContent = "I’m here to help you 💖";
  }, 1000);
}