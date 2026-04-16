// ==========================================
// ABKAR AI CHATBOT - ENGLISH VERSION
// ==========================================

let chatBox;
let userInput;

window.onload = function() {
    chatBox = document.getElementById('chat-box');
    userInput = document.getElementById('user-input');
    
    if (userInput) {
        userInput.focus();
        userInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') sendMessage();
        });
    }
    
    console.log('Chatbot ready!');
};

function addMessage(sender, text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    if (sender === 'bot') {
        messageDiv.innerHTML = `<strong>Bot:</strong> ${text}`;
    } else {
        messageDiv.innerHTML = `<strong>You:</strong> ${text}`;
    }
    
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
    if (!userInput) return;
    
    const text = userInput.value.trim();
    
    if (text === '') {
        alert('Please type a message first!');
        return;
    }
    
    addMessage('user', text);
    userInput.value = '';
    
    setTimeout(() => {
        const reply = generateReply(text);
        addMessage('bot', reply);
    }, 1000);
}

function generateReply(question) {
    const q = question.toLowerCase();
    
    if (q.includes('hello') || q.includes('hi')) {
        return 'Hello! Nice to meet you. How can I assist you?';
    }
    else if (q.includes('name') || q.includes('who are you')) {
        return 'I am an AI Chatbot created by Abkar App. Ready to help you!';
    }
    else if (q.includes('price') || q.includes('how much') || q.includes('cost')) {
        return 'Chatbot development starts from $50. Want a free consultation?';
    }
    else if (q.includes('service') || q.includes('what do you do')) {
        return 'I offer AI chatbot, content generator, web design, and SaaS development.';
    }
    else if (q.includes('thank')) {
        return 'You\'re welcome! Happy to help. Anything else?';
    }
    else {
        return 'Interesting! Can you explain more? I\'m still learning.';
    }
}