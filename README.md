# Real-Time Chat App (Django Channels)

A beautiful, responsive real-time chat web application built using **Django**, **Django Channels**, and **WebSockets**.

![Chat App Demo](https://via.placeholder.com/800x400.png?text=Real-Time+Chat+App+Preview) <!-- Replace with actual screenshot -->

## ✨ Features

- 💬 **Real-time Messaging:** Messages appear instantly across all connected clients without refreshing the page.
- 📎 **File & Image Sharing:** Send images (rendered inline) and documents (downloadable links) up to 2MB using Base64 WebSockets.
- 🔌 **WebSocket Integration:** Uses Django Channels to handle asynchronous, bi-directional communication.
- 🔔 **User Presence:** System broadcasts notifications when users join or leave the chat.
- 🎨 **Modern UI:** Clean, responsive interface with message bubbles (Apple/WhatsApp style) using vanilla HTML/CSS/JS.
- ⏬ **Auto-scrolling:** Chat log automatically scrolls to the newest message.

## 🛠️ Technology Stack

- **Backend:** Django 5+, Python 3.x
- **WebSockets:** Django Channels, Daphne (ASGI server)
- **Frontend:** Vanilla HTML5, CSS3, JavaScript (No external libraries)
- **Database:** SQLite (Used for default Django dependencies only; chat history is kept in memory)

## 💻 Prerequisites

Ensure you have the following installed on your local machine:
- [Python 3.8+](https://www.python.org/downloads/)
- `pip` (Python package installer)

## ⚙️ Setup & Installation

Follow these steps to get the project running on your local machine.

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/django-realtime-chat.git
   cd django-realtime-chat
   ```

2. **Create a virtual environment (Recommended)**
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install django channels daphne
   ```

4. **Run database migrations**
   *(Note: The chat app itself runs in memory, but this sets up Django's built-in session/auth tables)*
   ```bash
   python manage.py migrate
   ```

5. **Start the ASGI development server**
   ```bash
   python manage.py runserver
   ```

6. **Open the application**
   Open your preferred web browser and navigate to:
   👉 `http://127.0.0.1:8000/`

## 🧪 How to Test Locally

To see the real-time WebSocket communication in action:

1. Open `http://127.0.0.1:8000/` in **Tab A** and enter the name "Alice".
2. Open `http://127.0.0.1:8000/` in **Tab B** (or an Incognito window) and enter the name "Bob".
3. Send a message from Bob. You will instantly see it appear on Alice's screen.
4. Click the 📎 (paperclip) icon and select an image file to share it instantly.
5. Close Bob's tab. Alice will instantly receive a system message stating: *"Bob left the chat"*.

## 📂 Project Structure

```text
chat_project/
├── manage.py
├── chat_project/          # Django Project Configuration
│   ├── asgi.py            # ASGI setup for Channels
│   ├── settings.py        # Project settings (Installed apps, memory layer)
│   ├── urls.py
│   └── wsgi.py
└── chat/                  # Main Chat Application
    ├── consumers.py       # WebSocket Consumer Logic (connect, receive, disconnect)
    ├── routing.py         # WebSocket URL Routing
    ├── views.py           # Standard HTTP view for index page
    ├── templates/chat/
    │   └── index.html     # Chat UI Markup
    └── static/chat/
        ├── style.css      # Custom UI Styling
        └── script.js      # WebSocket Client Logic
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! 
Feel free to check out the [issues page](https://github.com/yourusername/django-realtime-chat/issues) if you have any ideas.

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
