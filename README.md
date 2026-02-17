# Cognizant AI — CognizantGPT 1.0

An AI-powered chat application built with React + Vite, integrated with the OpenAI API (GPT-4o mini).

---

## Live Demo

[View Live App](https://ai-chat-dqe6nk4yc-ks-projects-d782a4b0.vercel.app/) 

---

## Features

Core requirements:
- Prompt input with a submit button
- Fetches responses from OpenAI API (GPT-4o mini)
- Displays results dynamically in the chat window
- Error handling with inline error messages
- Loading state with animated typing indicator

Bonus:
- Chat history saved and displayed throughout the session
- Clear button to reset the conversation

Additional:
- Light / dark theme toggle with localStorage persistence
- Responsive design for mobile and desktop
- Basic markdown rendering (bold, inline code, code blocks)

---

## Tech Stack

- React 18
- Vite 5
- OpenAI Node SDK v4
- Custom CSS — no UI libraries
- Fonts: Playfair Display + IBM Plex Mono

---

## Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/ai-chat-app.git
cd ai-chat-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure your API key
```bash
cp .env.example .env
```

Open `.env` and add your OpenAI API key:
```env
VITE_OPENAI_API_KEY=sk-proj-your-actual-key-here
```

### 4. Start the dev server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_OPENAI_API_KEY` | Yes | Your OpenAI API key from platform.openai.com |

---

## Usage

- Type a message and press **Enter** to send
- **Shift+Enter** for multi-line prompts
- **Clear** button to reset the conversation
- Toggle **light/dark theme** in the top-right corner