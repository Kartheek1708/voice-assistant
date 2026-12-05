# 🎙️ AI Voice Assistant

An AI-powered Voice Assistant that allows users to interact with an AI model using their voice. It converts speech into text, generates intelligent responses using Groq LLM, and converts the AI response back into speech.

## 🚀 Features

- 🎤 **Voice Input:** Record audio directly through the browser microphone.
- 📝 **Speech-to-Text:** Convert voice recordings into text using SpeechRecognition.
- 🤖 **AI Response Generation:** Generate intelligent responses using Groq LLM.
- 🔊 **Text-to-Speech:** Convert AI-generated responses into audio using gTTS.
- ▶️ **Audio Playback:** Listen to AI responses directly in the browser.
- 🌐 **Web Interface:** Interactive frontend built with HTML, JavaScript, and Tailwind CSS.

## 🛠️ Technologies Used

### Frontend
- HTML
- JavaScript
- Tailwind CSS

### Backend
- Python
- FastAPI
- Uvicorn

### AI & Audio Processing
- Groq API
- SpeechRecognition
- Pydub
- gTTS
- FFmpeg

## 📂 Project Structure

```text
voice-assistant/
│
├── app/
│   └── main.py
│
├── data/
│
├── static/
│   ├── index.html
│   └── script.js
│
├── .env
├── .gitignore
├── requirements.txt
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/voice-assistant.git
```

### 2. Navigate to the Project Directory

```bash
cd voice-assistant
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate the Virtual Environment

**Windows:**

```bash
venv\Scripts\activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Configure Environment Variables

Create a `.env` file in the root directory and add your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key
```

### 7. Install FFmpeg

Install FFmpeg separately and add it to your system PATH. It is required by Pydub for audio conversion.

## ▶️ Run the Application

Start the FastAPI server:

```bash
python -m uvicorn app.main:app --reload
```

Open your browser and visit:

```text
http://127.0.0.1:8000/
```

Allow microphone access and start talking to your AI Voice Assistant!

## 🔄 How It Works

1. User records audio using the browser microphone.
2. Frontend sends the recorded audio to the FastAPI backend.
3. Pydub converts the uploaded audio into WAV format.
4. SpeechRecognition converts speech into text.
5. The transcribed text is sent to the Groq LLM.
6. Groq generates an AI response.
7. gTTS converts the response into speech.
8. The generated audio is returned and played in the browser.

## 🔐 Environment Variables

The Groq API key is stored securely in the `.env` file.

**Never upload your `.env` file or API key to GitHub.**

## 🔮 Future Improvements

- Conversation history
- Support for multiple languages
- Improved speech recognition
- More natural voice responses
- Cloud deployment