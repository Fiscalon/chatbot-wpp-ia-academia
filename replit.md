# WhatsApp Fitness Bot

An AI-powered WhatsApp bot that acts as a personal fitness assistant using Google Gemini AI.

## Architecture

- **`script.py`** — Flask backend (Python) running on port 5000. Handles incoming webhook calls from the WhatsApp bot, manages user session state in `db.json`, and queries the Gemini AI API.
- **`bot.js`** — Node.js WhatsApp client using `whatsapp-web.js`. Connects to WhatsApp Web via Puppeteer/Chromium, listens for messages, and forwards them to the Flask webhook.
- **`db.json`** — Simple JSON file used as a lightweight database to track per-user conversation state.

## Workflows

- **Start application** — Runs `python script.py` on port 5000 (webview). This is the Flask backend.
- **WhatsApp Bot** — Runs `node bot.js` (console). This is the WhatsApp client that generates a QR code for login.

## Setup

1. Set the `GEMINI_API_KEY` secret with your Google Gemini API key (get one at https://aistudio.google.com/app/apikey).
2. Start both workflows.
3. Scan the QR code shown in the "WhatsApp Bot" console to authenticate.

## How It Works

1. User sends a WhatsApp message.
2. `bot.js` receives it and POSTs to `http://127.0.0.1:5000/webhook`.
3. `script.py` processes the message based on user state stored in `db.json`.
4. If AI is needed, Gemini is called with a fitness-specific prompt.
5. The response is sent back to the user via WhatsApp.

## Bot Menu (in Portuguese)

- `menu` — Show the main menu
- `1` — Explain an exercise (with correct technique)
- `2` — Suggest an exercise substitution
- `3` — Suggest stretching routines
- `4` — Suggest strengthening exercises
- `0` — Cancel current operation

## Dependencies

### Python
- `flask` — Web framework for the webhook server
- `google-genai` — Google Gemini AI SDK

### Node.js
- `whatsapp-web.js` — WhatsApp Web API client
- `qrcode-terminal` — Display QR code in terminal
- `axios` — HTTP client for webhook calls

### System
- `chromium` — Browser required by Puppeteer for WhatsApp Web automation

## Environment Variables

- `GEMINI_API_KEY` (secret) — Google Gemini API key

## Deployment

Configured as a VM deployment (always-running) that starts both Flask and the Node.js bot:
```
bash -c "python script.py & node bot.js"
```
