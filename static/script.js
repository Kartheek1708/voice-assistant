// Get the microphone button from HTML
const recordBtn = document.getElementById("recordBtn");

// Get the recording status element 
const statusText = document.getElementById("status");

// Get the transcript output element
const transcriptText =document.getElementById("transcript");

// Get the AI answer output element 
const answerText = document.getElementById("answer");

// Get the audio player element
const audioPlayer = document.getElementById("audioPlayer");

// Get the audio player section
const audioSection = document.getElementById("audioSection");

// Check whether JavaScript is connected to HTML
console.log("VoiceAI JavaScript Connected Successfully!");

// Store the microphone recording object
let mediaRecorder;

// Store the recorded audio data
let audioChunks = [];

// Track whether recording is active
let isRecording = false;

// Store the microphone stream
let audioStream;

// Handle microphone button clicks
recordBtn.addEventListener("click", async () => {

    // Check whether recording is active
    if (!isRecording) {

        // Request microphone permission
        audioStream = await navigator.mediaDevices.getUserMedia({
            audio: true
        });

        // Create a MediaRecorder object
        mediaRecorder = new MediaRecorder(audioStream);

        // Clear previous recording data
        audioChunks = [];

        // Collect audio data while recording
        mediaRecorder.ondataavailable = (event) => {
            audioChunks.push(event.data);
        };

        // Handle recording stop event
        mediaRecorder.onstop = async () => {
            console.log("Recording completed!");

            // Convert recorded audio chunks into a Blob
            const audioBlob = new Blob(audioChunks, {
                type: mediaRecorder.mimeType
            });

            console.log("Audio size:", audioBlob.size, "bytes");

            // Create FormData to send audio to the backend
            const formData = new FormData();

            // Attach recorded audio to FormData
            formData.append("audio", audioBlob, "recording.webm");
            // Store the backend response
            let data;
            try {

                // Send recorded audio to the FastAPI backend
                const response = await fetch("/upload-audio", {
                    method: "POST",
                    body: formData
                });

                // Check whether the backend returned an error
                if (!response.ok) {
                    throw new Error("Backend processing failed!");
                }

                // Convert backend response into JSON
                // Get the backend response
                data = await response.json();

                // Display backend response in browser console
                console.log("Backend Response:", data);

                // Display the recognized speech
                transcriptText.textContent = data.transcript;

                // Display the AI-generated answer
                answerText.textContent = data.answer;

                // Set the generated audio file
                audioPlayer.src = "/audio";

                // Show the audio player section
                audioSection.classList.remove("hidden");

                // Load the audio file
                audioPlayer.load();

                // Update status
                statusText.textContent = "AI response is ready!";

            } catch (error) {

                // Display the error in browser console
                console.error("Error:", error);

                // Show error message in the UI
                statusText.textContent = "Something went wrong. Please try again.";

                // Display a clear error message
                answerText.textContent = "Backend server is not responding. Please start the server and try again.";

            }

            // Display the recognized speech
            transcriptText.textContent = data.transcript;

            // Display the AI-generated answer
            answerText.textContent = data.answer;

            // Set the generated audio file
            audioPlayer.src = "/audio";

            // Show the audio player section
            audioSection.classList.remove("hidden");

            // Load the audio file
            audioPlayer.load();

            // Update the recording status
            statusText.textContent = "AI response generated successfully!";

            // Check the uploaded audio file
            console.log("Audio attached:", formData.has("audio"));
            console.log("Audio type:", audioBlob.type);

            statusText.textContent = "Recording completed!";
        };

        // Start recording
        mediaRecorder.start();

        isRecording = true;

        // Update button and status
        recordBtn.textContent = "⏹️";
        statusText.textContent = "Listening... Speak now!";

        // Change microphone button to recording style
        recordBtn.classList.remove("bg-white", "text-purple-600");
        recordBtn.classList.add("bg-red-500", "text-white");

    } else {

        // Stop the recording
        mediaRecorder.stop();

        isRecording = false;

        // Restore microphone button
        recordBtn.textContent = "🎤";
        recordBtn.classList.remove("bg-red-500", "text-white");
        recordBtn.classList.add("bg-white", "text-purple-600");

        // Show processing status
        statusText.textContent = "Processing your audio...";

    }

});