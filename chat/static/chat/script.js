let chatSocket = null;
let currentUsername = '';

const usernameModal = document.querySelector('#username-modal');
const usernameInput = document.querySelector('#username-input');
const usernameSubmit = document.querySelector('#username-submit');
const usernameDisplay = document.querySelector('#username-display');

const chatLog = document.querySelector('#chat-log');
const messageInput = document.querySelector('#chat-message-input');
const messageSubmit = document.querySelector('#chat-message-submit');
const fileInput = document.querySelector('#chat-file-input');

// Handle Username submission
usernameSubmit.onclick = function(e) {
    const username = usernameInput.value.trim();
    if (username) {
        currentUsername = username;
        usernameModal.style.display = 'none';
        usernameDisplay.textContent = username;
        connectWebSocket();
    }
};

usernameInput.onkeyup = function(e) {
    if (e.keyCode === 13) {  // enter, return
        usernameSubmit.click();
    }
};

function connectWebSocket() {
    const wsScheme = window.location.protocol === "https:" ? "wss" : "ws";
    chatSocket = new WebSocket(
        wsScheme + '://' + window.location.host + '/ws/chat/'
    );

    chatSocket.onopen = function(e) {
        // Send join message
        chatSocket.send(JSON.stringify({
            'type': 'join',
            'username': currentUsername,
            'message': ''
        }));
    };

    chatSocket.onmessage = function(e) {
        const data = JSON.parse(e.data);
        appendMessage(data.username, data.message, data.type, data.file_data, data.file_name, data.file_type);
    };

    chatSocket.onclose = function(e) {
        console.error('Chat socket closed unexpectedly');
    };
}

function appendMessage(username, message, msgType, fileData=null, fileName=null, fileType=null) {
    const messageElement = document.createElement('div');
    
    if (msgType === 'system') {
        messageElement.className = 'message system-message';
        messageElement.textContent = message;
    } else {
        const isSelf = username === currentUsername;
        messageElement.className = isSelf ? 'message message-sent' : 'message message-received';
        
        const header = document.createElement('div');
        header.className = 'message-header';
        header.textContent = isSelf ? 'You' : username;
        
        const content = document.createElement('div');
        
        if (message) {
            const textContent = document.createElement('div');
            textContent.textContent = message;
            content.appendChild(textContent);
        }
        
        // Handle file attachment
        if (fileData) {
            if (fileType && fileType.startsWith('image/')) {
                const img = document.createElement('img');
                img.src = fileData;
                img.className = 'message-image';
                content.appendChild(img);
            } else {
                const link = document.createElement('a');
                link.href = fileData;
                link.download = fileName || 'attachment';
                link.textContent = '📎 ' + (fileName || 'Download File');
                link.className = 'message-file-link';
                content.appendChild(link);
            }
        }
        
        messageElement.appendChild(header);
        messageElement.appendChild(content);
    }
    
    chatLog.appendChild(messageElement);
    
    // Auto-scroll
    chatLog.scrollTop = chatLog.scrollHeight;
}

messageSubmit.onclick = function(e) {
    const message = messageInput.value.trim();
    if (message && chatSocket) {
        chatSocket.send(JSON.stringify({
            'type': 'chat_message',
            'message': message,
            'username': currentUsername
        }));
        messageInput.value = '';
    }
};

messageInput.onkeyup = function(e) {
    if (e.keyCode === 13) {  // enter, return
        messageSubmit.click();
    }
};

// Handle file sending
fileInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Optional: limit file size (e.g. 2MB) to prevent Channels/WebSocket frame size issues
    if (file.size > 2 * 1024 * 1024) {
        alert("File is too large. Limit is 2MB.");
        fileInput.value = '';
        return;
    }

    const reader = new FileReader();
    reader.onload = function(event) {
        const fileData = event.target.result; // Base64 Data URL string
        
        if (chatSocket) {
            chatSocket.send(JSON.stringify({
                'type': 'chat_message',
                'message': '', // Optional: you could allow sending a message along with a file
                'username': currentUsername,
                'file_data': fileData,
                'file_name': file.name,
                'file_type': file.type
            }));
        }
        
        // Clear input so same file can be selected again
        fileInput.value = '';
    };
    reader.readAsDataURL(file);
});
