from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from transformers import pipeline
import random

app = FastAPI()

# ✅ CORS (important for Next.js connection)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # dev ke liye
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

classifier = pipeline(
    "text-classification",
    model="j-hartmann/emotion-english-distilroberta-base",
    return_all_scores=True,
    device=-1   # 🔥 force CPU (no GPU install)
)
# 🎯 Smart response generator
def generate_response(text, emotions):
    text_lower = text.lower()

    # extract label
    if isinstance(emotions, dict):
        label = emotions.get("label")
    elif isinstance(emotions, list) and len(emotions) > 0:
        top = max(emotions, key=lambda x: x['score'])
        label = top.get("label")
    else:
        return "Samajhne me thodi dikkat ho rahi hai...", None

    # 🔥 KEYWORD override (important)
    if any(word in text_lower for word in ["stress", "anxious", "tired", "overwhelmed"]):
        return (
            "Lag raha hai stress zyada hai... chalo ek breathing exercise try karte hain?",
            "breathing"
        )

    # fallback emotion logic
    if label in ["sadness", "fear"]:
        return (
            "Lag raha hai thoda heavy feel ho raha hai... breathing try karein?",
            "breathing"
        )

    elif label == "anger":
        return (
            "Lagta hai thoda frustration hai... grounding exercise try karein?",
            "grounding"
        )

    elif label == "joy":
        return (
            "Nice! Gratitude journaling try karna chahoge?",
            "journaling"
        )

    else:
        return (
            "Main sun raha hoon... aur batao kya chal raha hai?",
            None
        )
# 💬 Chat endpoint
@app.post("/chat")
def chat(entry: dict):
    try:
        text = entry.get("text", "")

        if not text.strip():
            return {
                "reply": "Kuch likhoge tabhi main help kar paunga 🙂",
                "suggestion": None,
                "emotions": []
            }

        # 🧠 Emotion detection (safe)
        result = classifier(text)

# ✅ safe extraction
        if isinstance(result, list) and len(result) > 0:
            emotions = result[0] if isinstance(result[0], list) else result
        else:
            emotions = []

        emotions = result[0] if isinstance(result, list) else result

        # 🎯 Generate reply
        reply, suggestion = generate_response(text, emotions)

        return {
            "user_input": text,
            "reply": reply,
            "suggestion": suggestion,
            "emotions": emotions
        }

    except Exception as e:
        print("ERROR:", e)  # 👈 terminal me exact error dikhega

        return {
            "reply": "Oops... kuch technical issue aa gaya 😅 please dubara try karo",
            "suggestion": None,
            "error": str(e)
        }