from fastapi import FastAPI, UploadFile, File
from pydantic import BaseModel
import speech_recognition as sr
from pydub import AudioSegment
import tempfile
import os
from groq import Groq
from dotenv import load_dotenv
from gtts import gTTS
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse


# Load environment variables from the .env file
load_dotenv()

# Create a Groq API client using the API key
client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

app = FastAPI()
# Make HTML, JavaScript and other static files accessible
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/")
def home():
    # Open the frontend HTML page in the browser
    return FileResponse("static/index.html")


class UserInput(BaseModel):
    text: str


@app.post("/text")
def receive_text(data: UserInput):
    return {
        "received_text": data.text,
        "message": "Text received successfully!"
    }

def transcribe_audio(file_path):
    audio = AudioSegment.from_file(file_path)

    audio.export("data/converted.wav", format="wav")

    recognizer = sr.Recognizer()

    with sr.AudioFile("data/converted.wav") as source:
        audio_data = recognizer.record(source)

    text = recognizer.recognize_google(audio_data)

    return text


def generate_ai_response(user_text):
    # Send the user's question to the Groq AI model
    chat_completion = client.chat.completions.create(

        # Define the conversation messages
        messages=[
            {
                "role": "system",
                "content": "You are a helpful AI voice assistant. Give simple and clear answer."
            },
            {
                "role": "user",
                "content": user_text
            }
        ],

        # Select the AI model
        model="openai/gpt-oss-20b"
    )    

    # Extract the AI-generated answer from the response
    answer = chat_completion.choices[0].message.content

    # Return the answer
    return answer

def generate_speech(text):

    # Convert the AI-generated text into speech
    speech = gTTS(text=text, lang="en")

    # Save the generated speech as an MP3 file
    speech.save("data/response.mp3")

    return "data/response.mp3"

@app.get("/audio")
def get_audio():
     audio_path = "data/response.mp3"

     # Send the MP3 file to the browser
     return FileResponse(
        path=audio_path,
        media_type="audio/mpeg",
        headers={"Content-Disposition": "inline"}
     )

@app.post("/upload-audio")
async def upload_audio(audio: UploadFile = File(...)):

    suffix = "." + audio.filename.split(".")[-1]

    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as temp_file:

        audio_bytes = await audio.read()

        print("Filename:", audio.filename)
        print("Content Type:", audio.content_type)
        print("File Size:", len(audio_bytes), "bytes")

        temp_file.write(audio_bytes)
        temp_file_path = temp_file.name

    try:
        transcript = transcribe_audio(temp_file_path)
        answer = generate_ai_response(transcript)
        audio_path = generate_speech(answer)

    finally:
        os.remove(temp_file_path)

    return {
        "filename": audio.filename,
        "transcript": transcript,
        "answer": answer,
        "audio_file": audio_path,
        "message": "AI voice response generated successfully!"
    }