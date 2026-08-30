# IntelliMail AI — Smart AI-Powered Email Management Platform

**IntelliMail AI** is a full-stack, security-first AI email management application that connects to Google Gmail via OAuth 2.0 and leverages Google Gemini AI to instantly summarize long email threads, generate context-aware draft replies in customizable tones, perform advanced Gmail searches, and track audit history—all within a modern interface.

---

## 1. Problem Statement

Modern professionals and organizations receive hundreds of emails daily, leading to information overload, delayed responses, and cognitive fatigue. Reading long multi-participant email threads and drafting appropriate professional replies consumes hours of valuable work time.

**IntelliMail AI** solves this problem by integrating AI directly into the email workflow:
- **Instant Summarization**: Converts verbose email threads into structured executive overviews, key discussion points, action items, and deadlines.
- **Context-Aware AI Replies**: Auto-drafts smart responses in tones ranging from *Professional* to *Concise*, allowing users to review, edit, and send with one click.
- **Zero-Trust Security**: Uses Google OAuth 2.0 authorization exclusively—never asking for or storing user Gmail passwords.

---

## 2. Key Features

### Core Email Features
- **Google OAuth 2.0 Authentication**: Secure login using Google identity standards.
- **Gmail Inbox Integration**: Fetch, display, and normalize email messages and complete threads.
- **Advanced Gmail Operator Search**: Search emails using native operators like `from:`, `subject:`, `is:unread`, `is:starred`, `has:attachment`, and date ranges.
- **Email Management Controls**: Mark messages read/unread, star/unstar, archive, and delete.
- **Email Composition**: Dedicated composer with support for `To`, `CC`, `BCC`, `Subject`, and validation rules.
- **Chronological Thread Reader**: Expandable/collapsible thread viewer for multi-message conversations.

### Gemini AI Features
- **AI Email Summarization**: Generates short summaries, key points, action items, and deadlines.
- **AI Smart Reply Generator**: Drafts context-aware responses according to chosen tone (*Professional*, *Friendly*, *Formal*, *Concise*) and custom instructions.
- **Draft Rewriting & Polishing**: Re-refines user draft text on demand.
- **Explain Email & Action Items**: Extracts explicit tasks and clarifies complex context.
- **Human-in-the-Loop Guard**: AI will **NEVER** send emails automatically; every message requires explicit user review and action.

### UX & Security Features
- **Audit Activity Log**: Tracks user actions (email read, summarized, draft generated, sent, archived, deleted).
- **Out-of-the-Box Demo Mode**: Test the full platform instantly without requiring immediate Google Cloud API credentials.
- **AES-256 Encryption at Rest**: Encrypts OAuth access and refresh tokens stored in MongoDB.
- **Modern Responsive Design**: Built with Tailwind CSS, HSL color tokens, dark mode, glassmorphism, and loading skeletons.

---

## 3. Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | Next.js (React, TypeScript) |
| **Styling** | Tailwind CSS, Lucide Icons, Glassmorphism CSS |
| **State Management** | Zustand |
| **Backend Framework** | Node.js, Express, TypeScript |
| **Database** | MongoDB with Mongoose |
| **Authentication** | Google OAuth 2.0, JSON Web Tokens (JWT) |
| **Gmail Integration** | `googleapis` (Gmail API v1) |
| **AI Integration** | `@google/generative-ai` (Google Gemini API) |
| **Security & Utilities** | Helmet, CORS, Rate Limiter, Crypto AES-256 |

---

## 4. Project Structure

```
intellimail-ai/
├── package.json               # Root monorepo configuration
├── .gitignore                 # Excludes secrets & build artifacts
├── .env.example               # Environment variables template
├── README.md                  # Comprehensive project documentation
├── spec.md                    # Project specification source of truth
│
├── server/                    # Node.js Express Backend
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── config/            # env.ts, db.ts, oauth.ts
│       ├── controllers/       # auth, gmail, ai, activity controllers
│       ├── integrations/      # gmailIntegration.ts, geminiIntegration.ts
│       ├── middleware/        # auth, errorHandler, rateLimiter, validation
│       ├── models/            # User, GmailConnection, EmailCache, AIInteraction, ActivityLog
│       ├── routes/            # authRoutes, gmailRoutes, aiRoutes, activityRoutes
│       ├── services/          # authService, gmailService, emailService, aiService, activityService
│       └── utils/             # encryption, gmailParser, response
│
└── client/                    # Next.js Frontend Application
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.js
    └── src/
        ├── components/        # AppShell, Sidebar, TopBar, EmailList, EmailReader, EmailThread, 
        │                      # EmailComposer, AIReplyComposer, AISummaryCard, ToneSelector,
        │                      # LoadingSkeleton, ErrorState, EmptyState, NotificationToast,
        │                      # ProtectedRoute, UserProfile, ActivityTimeline
        ├── pages/             # index.tsx (Landing), login.tsx, dashboard.tsx, compose.tsx,
        │                      # search.tsx, activity.tsx, settings.tsx, email/[threadId].tsx
        ├── services/          # api.ts (Axios HTTP client)
        ├── store/             # authStore, emailStore, aiStore (Zustand)
        ├── styles/            # globals.css
        └── types/             # TypeScript interfaces
```

---

## 5. Environment Variables Reference

Create a `.env` file in the root or `server/` directory using `.env.example`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
SERVER_URL=http://localhost:5000

# Security Keys
JWT_SECRET=your_jwt_secret_key_32chars
SESSION_SECRET=your_session_secret_key
TOKEN_ENCRYPTION_KEY=0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef

# Google OAuth 2.0 Credentials
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret
GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback

# Google Gemini AI API Key
GEMINI_API_KEY=your-gemini-api-key

# Database Connection
MONGODB_URI=mongodb://127.0.0.1:27017/intellimail
```

> [!CAUTION]
> Never commit `.env` files or actual client secrets to version control.

---

## 6. Local Setup & Execution Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **MongoDB** (Optional): Local MongoDB server running on port `27017` or MongoDB Atlas URI. (If offline, application automatically enters in-memory fallback mode).

### Step 1: Clone the Repository
```bash
git clone https://github.com/your-username/intellimail-ai.git
cd intellimail-ai
```

### Step 2: Install Dependencies
Install dependencies for root, server, and client:
```bash
npm run install:all
```
*Or install individually:*
```bash
cd server && npm install
cd ../client && npm install
```

### Step 3: Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

### Step 4: Run Development Servers
Start both backend (Express on port 5000) and frontend (Next.js on port 3000) simultaneously with a single command from the root directory:

```bash
npm run dev
```

Alternatively, you can run them individually in separate terminal windows:
- **Backend Only**: `npm run dev:server`
- **Frontend Only**: `npm run dev:client`

Open your browser and navigate to **[http://localhost:3000](http://localhost:3000)**.

---

## 7. Google OAuth & Gemini Setup (Optional for Production)

1. **Google OAuth 2.0 Credentials**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/).
   - Create a project and configure OAuth Consent Screen.
   - Add Authorized Redirect URI: `http://localhost:5000/api/auth/google/callback`.
   - Copy Client ID and Client Secret into `.env`.

2. **Google Gemini API Key**:
   - Visit [Google AI Studio](https://aistudio.google.com/).
   - Generate an API Key and set `GEMINI_API_KEY` in `.env`.

---

## 8. Verification & Testing Checklist

- [x] **Google OAuth Authentication**: OAuth redirection, session cookies, and logout.
- [x] **Interactive Demo Mode**: Out-of-the-box preview mailbox for immediate testing.
- [x] **Gmail API Management**: Messages, threads, search, mark read/unread, star, archive, delete.
- [x] **Email Composition & Sending**: Sending via Gmail API with validation.
- [x] **Gemini AI Summarization**: Short summary, key points, action items, deadlines.
- [x] **AI Reply Generator**: Customizable tones, draft editing, explicit send confirmation guard.
- [x] **Activity History**: Live audit trail logging.
- [x] **Security**: AES-256 token encryption, CORS, Helmet headers, Rate limiting.

---

## 9. License

This project is open-source under the [ISC License](LICENSE).
