import whisper

print("Loading Whisper model...")

model = whisper.load_model("base")

print("Transcribing meeting audio...")

result = model.transcribe("meeting.mp3")

print("\n--- MEETING TRANSCRIPT ---")
print(result["text"])