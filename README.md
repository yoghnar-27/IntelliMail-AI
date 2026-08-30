# IntelliMail AI — Smart AI-Powered Email Management Platform

## 1. Project Name

**IntelliMail AI**

---

## 2. Problem Statement

Modern professionals and organizations receive hundreds of emails daily, leading to information overload, delayed responses, and cognitive fatigue. Reading long multi-participant email threads and drafting appropriate professional replies consumes hours of valuable work time.

**IntelliMail AI** solves this problem by integrating AI directly into the email workflow:
- **Instant Thread Summarization**: Converts verbose email threads into structured executive overviews, key discussion points, action items, and deadlines.
- **Context-Aware AI Replies**: Auto-drafts smart responses in tones ranging from *Professional* to *Concise*, allowing users to review, edit, and send with one click.
- **Zero-Trust Security**: Uses Google OAuth 2.0 authorization exclusively—never asking for or storing user Gmail passwords.

---

## 3. Features

### Core Email Management Features
- **Google OAuth 2.0 Authentication**: Secure Google login and token authorization.
- **Gmail Inbox Integration**: Fetch, display, and normalize email messages and complete threads.
- **Advanced Gmail Operator Search**: Search emails using native operators like `from:`, `subject:`, `is:unread`, `is:starred`, `has:attachment`, and date ranges.
- **Email Operations**: Mark messages read/unread, star/unstar, archive, and delete.
- **Email Composer**: Dedicated composer supporting `To`, `CC`, `BCC`, `Subject`, `Body`, and recipient email address validation.
- **Chronological Thread Reader**: Expandable/collapsible thread viewer for multi-message conversations.

### Gemini AI Features
- **AI Email Summarization**: Generates short summaries, key points, action items, and deadlines.
- **AI Smart Reply Generator**: Drafts context-aware responses according to chosen tone (*Professional*, *Friendly*, *Formal*, *Concise*) and custom instructions.
- **Draft Rewriting & Polishing**: Re-refines user draft text on demand.
- **Explain Email & Action Items**: Extracts explicit tasks and clarifies complex email context.
- **Human-in-the-Loop Guard**: AI will **NEVER** send emails automatically; every message requires explicit user review and action.

### Activity History & Security Features
- **Audit Activity Log**: Tracks user actions (email read, summarized, draft generated, sent, archived, deleted).
- **Out-of-the-Box Demo Mode**: Test the full platform instantly without requiring immediate Google Cloud API credentials.
- **AES-256 Encryption at Rest**: Encrypts OAuth access and refresh tokens stored in MongoDB.
- **Modern Responsive UX**: Built with Tailwind CSS, HSL color tokens, dark mode, glassmorphism, and loading skeletons.

---

## 4. Technology Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS, Lucide Icons
- **State Management**: Zustand
- **Backend**: Node.js, Express, TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: Google OAuth 2.0, JSON Web Tokens (JWT), Cookie Parser
- **Gmail Integration**: `googleapis` (Gmail API v1)
- **AI Integration**: `@google/generative-ai` (Google Gemini API)
- **HTTP Client**: Axios
- **Validation**: Zod
- **Security**: Helmet, CORS, Express Rate Limit, Crypto (AES-256-CBC)

---

## 5. Screenshots

### 1. Product Landing Page
![Product Landing Page](https://raw.githubusercontent.com/yoghnar-27/IntelliMail-AI/main/docs/screenshots/landing.png)
*Modern landing page showcasing features, security guarantees, and login CTAs.*

### 2. Google OAuth Login & Quick Demo Access
![Login Screen](https://raw.githubusercontent.com/yoghnar-27/IntelliMail-AI/main/docs/screenshots/login.png)
*Authentication screen featuring Google OAuth and Instant Demo Mode.*

### 3. Email Client Dashboard & Inbox View
![Dashboard Screen](https://raw.githubusercontent.com/yoghnar-27/IntelliMail-AI/main/docs/screenshots/dashboard.png)
*Split-pane dashboard with unread badges, filter tabs, and fast navigation.*

### 4. Email Thread Reader & AI Summarizer
![Email Reader Screen](https://raw.githubusercontent.com/yoghnar-27/IntelliMail-AI/main/docs/screenshots/reader.png)
*Chronological thread reader displaying Gemini AI summaries, action items, and deadlines.*

### 5. AI Smart Reply Composer with Tone Selector
![AI Reply Composer](https://raw.githubusercontent.com/yoghnar-27/IntelliMail-AI/main/docs/screenshots/reply.png)
*AI Reply Generator featuring tone selection, custom instruction prompt, editable draft, and safety confirmation guard.*

### 6. New Email Composition Modal
![Email Composer](https://raw.githubusercontent.com/yoghnar-27/IntelliMail-AI/main/docs/screenshots/compose.png)
*Dedicated composer for drafting and sending emails via Gmail API.*

### 7. Advanced Gmail Search Console
![Search Console](https://raw.githubusercontent.com/yoghnar-27/IntelliMail-AI/main/docs/screenshots/search.png)
*Search console with interactive operator chips (`from:`, `subject:`, `is:unread`, `has:attachment`).*

### 8. Audit Activity History
![Activity Log](https://raw.githubusercontent.com/yoghnar-27/IntelliMail-AI/main/docs/screenshots/activity.png)
*Audit trail logging all user and AI operations.*

### 9. Account Settings & Connected Gmail Status
![Settings Page](https://raw.githubusercontent.com/yoghnar-27/IntelliMail-AI/main/docs/screenshots/settings.png)
*Connected Gmail account status, disconnect controls, and AI tone preferences.*

---

## 6. Live Demo

- **Frontend Application URL**: [https://intellimail-ai.vercel.app](https://intellimail-ai.vercel.app) *(or your Vercel deployment link)*
- **Local Interactive Demo**: Run locally on [http://localhost:3000](http://localhost:3000)

---

## 7. Backend

- **Backend API URL**: [https://intellimail-backend.onrender.com/api](https://intellimail-backend.onrender.com/api) *(or your backend deployment link)*
- **Health Check Endpoint**: `GET /api/health`

---

## 8. Setup Instructions

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **MongoDB**: Local MongoDB server on port `27017` or MongoDB Atlas connection URI.

### 1. Clone the Repository
```bash
git clone https://github.com/yoghnar-27/IntelliMail-AI.git
cd IntelliMail-AI
```

### 2. Install Dependencies
Install dependencies for root, server, and client:
```bash
npm run install:all
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory:
```bash
cp .env.example .env
```
Fill in your `MONGODB_URI`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `GEMINI_API_KEY`.

### 4. Run Development Servers
Start both backend (Express on port 5000) and frontend (Next.js on port 3000) simultaneously with a single command from the root directory:

```bash
npm run dev
```

Open your browser and navigate to **[http://localhost:3000](http://localhost:3000)**.

---

## 9. Environment Variables

> [!IMPORTANT]
> Never commit `.env` files, API keys, passwords, OAuth client secrets, access tokens, or database credentials to GitHub.

Required environment variable names:

```env
# Server Configuration
PORT=
NODE_ENV=
CLIENT_URL=
SERVER_URL=

# Authentication & Security
JWT_SECRET=
SESSION_SECRET=
TOKEN_ENCRYPTION_KEY=

# Google OAuth 2.0 Credentials
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=

# Google Gemini AI Credentials
GEMINI_API_KEY=

# Database Connection
MONGODB_URI=
```
