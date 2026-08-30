# Complete Specification

## 1. Project Overview & Tech Stack

### Project Overview

Build a full-stack AI-powered email management application called
**IntelliMail AI** that allows users to securely connect their Gmail
account through Google OAuth, view and manage their emails, search
email threads, and use AI to summarize emails and generate replies.

The application must never request or store a user's Gmail password.
All Gmail access must use Google's OAuth 2.0 authorization flow.

The platform should provide a modern email dashboard where users can
read email threads, perform basic email management operations, ask AI
to summarize long messages, generate context-aware replies, edit the
generated reply, and send the final email through the Gmail API.

The system must maintain an activity history for important actions
such as email summaries, reply generation, email sending, and email
management operations.

### Tech Stack

- Frontend: Next.js, React, Tailwind CSS, TypeScript
- State Management: Zustand
- UI Icons: lucide-react
- Backend: Node.js, Express, TypeScript
- Database: MongoDB with Mongoose
- Authentication: Google OAuth 2.0
- Gmail Integration: Gmail API
- AI Integration: Google Gemini API
- HTTP Client: Axios
- Validation: Zod or express-validator
- Security: Helmet, CORS, rate limiting
- Deployment: Replit during development, with GitHub-based deployment
  options for final submission
- Environment Variables: .env configuration
- Optional real-time layer: Socket.IO


## 2. Authentication & Security

### Google OAuth Authentication

The application must implement secure Google OAuth 2.0 authentication.

The authentication flow must be:

User
  ↓
Connect Gmail
  ↓
Google Login
  ↓
Google Consent Screen
  ↓
OAuth Authorization Code
  ↓
Backend Callback
  ↓
Encrypted Access/Refresh Tokens
  ↓
Gmail API
  ↓
Application Dashboard

The application must never ask the user for their Gmail password.

### Authentication Requirements

The system must support:

- Google OAuth login
- Google OAuth callback handling
- Secure session handling
- Protected application routes
- Logout
- Current-user endpoint
- Persistent authentication state
- Authentication error handling
- OAuth token refresh
- Expired-token detection

The backend must store only the minimum required OAuth information.

Access tokens and refresh tokens must never be exposed to the frontend.

Sensitive credentials must be stored using environment variables and
must never be committed to GitHub.


## 3. Gmail Integration

The Gmail integration must provide a common service layer for Gmail API
operations.

### Required Gmail Features

The application must support:

- Fetch inbox emails
- Fetch individual email
- Fetch email thread
- Search emails
- Mark email as read
- Mark email as unread
- Star email
- Unstar email
- Archive email
- Delete email
- Reply to email
- Compose new email
- Send email
- Refresh inbox
- Pagination

### Gmail Data

The application should normalize Gmail API responses into a simplified
internal email structure containing:

- messageId
- threadId
- sender
- recipients
- subject
- preview
- body
- timestamp
- labels
- isRead
- isStarred
- attachments metadata where available

The frontend must not directly call Gmail APIs.

All Gmail API operations must go through the backend.


## 4. AI Email Features

### AI Email Summarization

When the user opens an email, they can select:

**Summarize Email**

The backend sends the relevant email content to Gemini.

The AI should return:

- Short summary
- Main points
- Important requests
- Action items
- Dates/deadlines if present

The summary must be displayed clearly in the email interface.

The application should avoid sending unnecessary email metadata to
the AI provider.

### AI Reply Generation

The user can select:

**Generate Reply**

The backend sends relevant email context to Gemini.

The AI generates a context-aware draft reply.

The generated response must be displayed inside an editable composer.

The user must be able to:

- Edit the reply
- Regenerate the reply
- Change tone
- Cancel generation
- Send the final reply

The AI-generated reply must NEVER be sent automatically.

The user must explicitly review and send it.

### Tone Selection

The reply generator should support:

- Professional
- Friendly
- Formal
- Concise

Optional custom instructions may also be provided.

Example:

"Write a short professional reply confirming the meeting."


## 5. Email Dashboard

### Inbox

The dashboard must contain:

- Application sidebar
- Inbox
- Search bar
- Email list
- Email preview
- Unread indicators
- Star indicators
- Pagination/loading
- Refresh control
- User profile
- Settings
- AI assistant actions

### Email List

Each email row should display:

- Sender
- Subject
- Preview
- Timestamp
- Read/unread state
- Star state
- Important labels where available

Users must be able to select an email and open the complete thread.

### Email Reader

The reader should display:

- Sender information
- Recipient information
- Subject
- Timestamp
- Message body
- Thread messages
- Attachments metadata
- Reply button
- AI Summary button
- AI Generate Reply button
- Email management actions


## 6. Email Thread View

Emails belonging to the same Gmail thread must be grouped together.

The thread interface should display messages chronologically.

Each message should support:

- Expand/collapse
- Sender details
- Timestamp
- Message body
- Reply action

AI summarization should be able to summarize the complete thread
rather than only a single message when appropriate.


## 7. Search

The application must provide email search.

Users should be able to search by:

- Sender
- Recipient
- Subject
- Keywords
- Gmail search operators

Example searches:

from:john@example.com
subject:meeting
is:unread
has:attachment
after:2026/08/01

The backend should pass supported Gmail search queries to the Gmail API.

Search results must be paginated.


## 8. Basic Email Management

The following operations must be supported:

### Read / Unread

Users can mark emails as read or unread.

### Star

Users can star or unstar emails.

### Archive

Users can archive emails.

### Delete

Users can delete emails.

Every operation must provide:

- Loading state
- Success feedback
- Error feedback


## 9. Email Composer

The application must contain a dedicated email composer.

Fields:

- To
- CC
- BCC
- Subject
- Message

Actions:

- Send
- Save draft
- Cancel

Validation must verify:

- Valid recipient email addresses
- Required recipient
- Subject/message constraints where applicable

The backend must send the email through Gmail API.

The application must display clear success or failure feedback.


## 10. AI Reply Composer

The AI reply composer should contain:

- Original email/thread context
- Tone selector
- Generate button
- Generated response
- Editable text area
- Regenerate button
- Send button
- Cancel button

The user must always remain in control of the final message.

No AI-generated message may be sent without explicit user action.


## 11. Activity History

The application must maintain an activity history.

Activities may include:

- Gmail connected
- Gmail disconnected
- Email opened
- Email summarized
- Reply generated
- Reply regenerated
- Email sent
- Email archived
- Email deleted
- Email marked read/unread
- Email starred/unstarred
- Search performed

Each activity should contain:

- userId
- action
- emailId where applicable
- timestamp
- metadata where applicable
- success/failure status

Users should be able to view their recent activity.


## 12. Database Architecture

### Users Collection

Stores:

- _id
- googleId
- name
- email
- profileImage
- createdAt
- lastLogin

Passwords must not be stored because Google OAuth is used.

### GmailConnections Collection

Stores:

- _id
- userId
- googleAccountId
- email
- encryptedAccessToken
- encryptedRefreshToken
- scopes
- expiresAt
- isConnected
- createdAt
- updatedAt

OAuth credentials must be encrypted at rest.

### EmailCache Collection

Optional cache containing:

- userId
- messageId
- threadId
- subject
- sender
- preview
- timestamp
- labels
- cachedAt

The cache must not be treated as the authoritative Gmail mailbox.

### AIInteractions Collection

Stores:

- userId
- emailId
- threadId
- action
- prompt metadata
- generated result
- tone
- timestamp

Sensitive email content should only be stored where necessary.

### ActivityLog Collection

Stores:

- userId
- action
- resourceId
- status
- metadata
- timestamp


## 13. Backend Architecture

The backend must follow a layered architecture.

### Routes

Routes handle:

- HTTP endpoints
- Authentication middleware
- Validation
- Request routing

### Controllers

Controllers should:

- Parse requests
- Call services
- Return responses

Controllers must NOT directly access MongoDB or Gmail APIs.

### Services

Services contain business logic.

Required services:

- authService
- gmailService
- emailService
- aiService
- activityService
- userService

### Integrations

External providers must be wrapped behind integration services.

Required:

- gmailIntegration
- geminiIntegration

This prevents provider-specific logic from spreading throughout
controllers and frontend code.


## 14. API Endpoints

### Health

GET /api/health

Returns application and dependency health status.


### Authentication

GET /api/auth/google

Start Google OAuth flow.

GET /api/auth/google/callback

Handle Google OAuth callback.

GET /api/auth/me

Return authenticated user.

POST /api/auth/logout

Logout the current user.


### Gmail

GET /api/gmail/status

Return Gmail connection status.

POST /api/gmail/disconnect

Disconnect Gmail account.

GET /api/gmail/messages

Fetch inbox messages.

GET /api/gmail/messages/:id

Fetch individual email.

GET /api/gmail/threads/:id

Fetch complete email thread.

GET /api/gmail/search

Search Gmail messages.

POST /api/gmail/messages/:id/read

Mark email as read.

POST /api/gmail/messages/:id/unread

Mark email as unread.

POST /api/gmail/messages/:id/star

Star email.

POST /api/gmail/messages/:id/unstar

Unstar email.

POST /api/gmail/messages/:id/archive

Archive email.

DELETE /api/gmail/messages/:id

Delete email.

POST /api/gmail/send

Send email.

POST /api/gmail/reply

Reply to an email.


### AI

POST /api/ai/summarize

Generate an AI summary.

POST /api/ai/reply

Generate an AI reply.

POST /api/ai/rewrite

Rewrite an existing draft.

POST /api/ai/explain

Explain the meaning/context of an email.

POST /api/ai/action-items

Extract action items and deadlines.


### Activity

GET /api/activity

Fetch user activity history.


## 15. Frontend Pages

### /

Landing page containing:

- Product introduction
- Main features
- AI email assistant showcase
- Security explanation
- Gmail OAuth CTA
- Responsive layout

### /login

Google authentication page.

### /dashboard

Main email dashboard.

Contains:

- Sidebar
- Inbox
- Search
- Email list
- User profile
- AI actions

### /email/[threadId]

Email thread reader.

Contains:

- Thread messages
- Email metadata
- AI summary
- AI reply
- Reply composer
- Email management controls

### /compose

New email composer.

### /search

Email search interface.

### /activity

Activity history.

### /settings

Settings page containing:

- Connected Gmail account
- Disconnect Gmail
- Profile
- AI preferences
- Security information
- Theme settings


## 16. Frontend Components

The frontend should contain reusable components such as:

- AppShell
- Sidebar
- TopBar
- EmailList
- EmailRow
- EmailReader
- EmailThread
- EmailHeader
- SearchBar
- EmailComposer
- AIReplyComposer
- AISummaryCard
- ToneSelector
- LoadingSkeleton
- ErrorState
- EmptyState
- NotificationToast
- ProtectedRoute
- UserProfile
- ActivityTimeline


## 17. State Management

Zustand should manage application state.

Required stores:

### authStore

Stores:

- authenticated user
- authentication state
- loading state
- logout action

### emailStore

Stores:

- inbox
- selected thread
- search results
- pagination
- loading state

### aiStore

Stores:

- summary state
- reply generation state
- generated reply
- selected tone
- AI errors

The application must avoid storing OAuth access tokens in browser
localStorage.


## 18. AI Architecture

Gemini should be the primary AI provider.

The AI service must expose separate functions:

- summarizeEmail()
- generateReply()
- rewriteEmail()
- explainEmail()
- extractActionItems()

The backend should validate AI output before returning it to the
frontend.

AI failures must return controlled errors instead of crashing the
application.

The system should support a deterministic fallback for development
when the Gemini API key is unavailable.

Example fallback:

Input:
"Meeting tomorrow at 10 AM. Please confirm."

Output:
Summary:
"Sender is requesting confirmation for a meeting tomorrow at 10 AM."

Suggested reply:
"Thank you for the message. I confirm that I will attend the meeting
tomorrow at 10 AM."


## 19. Optional Bonus Features

After all core features work, implement bonus features in this order:

### Priority 1

- AI email classification
- Important email detection
- Action-item extraction
- Deadline extraction
- Explain This Email
- AI rewrite

### Priority 2

- AI subject generation
- Smart inbox prioritization
- Custom AI instructions
- Email templates
- Bulk email actions

### Priority 3

- Daily email summary
- Calendar integration
- Email analytics
- Multiple Gmail accounts
- Outlook integration
- Voice-to-email


## 20. Error Handling

The application must handle:

- Gmail OAuth failure
- Expired OAuth token
- Gmail API failure
- Gmail rate limits
- AI API failure
- Network failure
- Invalid email address
- Unauthorized requests
- Missing email
- Invalid thread
- Database failure

Errors must be presented in a user-friendly way.

Example:

Gmail connection expired.

Please reconnect your Gmail account to continue.


The backend should never expose:

- OAuth client secrets
- Access tokens
- Refresh tokens
- API keys
- Database credentials


## 21. Loading States

Every asynchronous operation must have a loading state.

Examples:

- Loading inbox
- Loading email
- Searching
- Generating summary
- Generating reply
- Sending email
- Archiving
- Deleting
- Connecting Gmail

Skeleton loaders should be used for the inbox and email reader where
appropriate.


## 22. Security Requirements

The application must:

- Use Google OAuth 2.0
- Never request Gmail passwords
- Store OAuth secrets only on the backend
- Encrypt OAuth tokens at rest
- Use environment variables
- Use HTTPS in production
- Configure CORS correctly
- Use Helmet
- Apply rate limiting
- Validate all requests
- Sanitize user-generated content
- Never expose API keys in frontend code
- Never commit .env files
- Never log OAuth tokens
- Never store unnecessary email content
- Protect authenticated API routes


## 23. Environment Variables

The application should use:

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=
GEMINI_API_KEY=
MONGODB_URI=
JWT_SECRET=
SESSION_SECRET=
CLIENT_URL=
SERVER_URL=
TOKEN_ENCRYPTION_KEY=

Actual values must never be committed to GitHub.

The README must document variable names only.


## 24. Folder Structure

### Frontend

client/
└── src/
    ├── components/
    │   ├── AppShell/
    │   ├── Sidebar/
    │   ├── EmailList/
    │   ├── EmailRow/
    │   ├── EmailReader/
    │   ├── EmailThread/
    │   ├── SearchBar/
    │   ├── EmailComposer/
    │   ├── AIReplyComposer/
    │   ├── AISummaryCard/
    │   ├── ToneSelector/
    │   ├── LoadingSkeleton/
    │   ├── ErrorState/
    │   └── ProtectedRoute/
    │
    ├── pages/
    │   ├── index.tsx
    │   ├── login.tsx
    │   ├── dashboard.tsx
    │   ├── compose.tsx
    │   ├── search.tsx
    │   ├── activity.tsx
    │   ├── settings.tsx
    │   └── email/
    │       └── [threadId].tsx
    │
    ├── store/
    │   ├── authStore.ts
    │   ├── emailStore.ts
    │   └── aiStore.ts
    │
    ├── services/
    │   └── api.ts
    │
    └── types/
        └── index.ts


### Backend

server/
└── src/
    ├── config/
    │   ├── env.ts
    │   ├── db.ts
    │   └── oauth.ts
    │
    ├── routes/
    │   ├── authRoutes.ts
    │   ├── gmailRoutes.ts
    │   ├── aiRoutes.ts
    │   └── activityRoutes.ts
    │
    ├── controllers/
    │   ├── authController.ts
    │   ├── gmailController.ts
    │   ├── aiController.ts
    │   └── activityController.ts
    │
    ├── services/
    │   ├── authService.ts
    │   ├── gmailService.ts
    │   ├── emailService.ts
    │   ├── aiService.ts
    │   └── activityService.ts
    │
    ├── integrations/
    │   ├── gmailIntegration.ts
    │   └── geminiIntegration.ts
    │
    ├── models/
    │   ├── User.ts
    │   ├── GmailConnection.ts
    │   ├── EmailCache.ts
    │   ├── AIInteraction.ts
    │   └── ActivityLog.ts
    │
    ├── middleware/
    │   ├── auth.ts
    │   ├── errorHandler.ts
    │   ├── rateLimiter.ts
    │   └── validation.ts
    │
    └── utils/
        ├── encryption.ts
        ├── gmailParser.ts
        └── response.ts


## 25. Development Phases

### Phase 1 — Project Setup

Set up:

- Frontend
- Backend
- Database
- Environment configuration
- Basic UI
- GitHub repository
- Application structure

Verify that frontend and backend communicate correctly.


### Phase 2 — Authentication

Implement:

- Google OAuth
- Login
- Callback
- Session handling
- Protected routes
- Logout
- User database


### Phase 3 — Gmail Integration

Implement:

- Gmail connection
- Inbox retrieval
- Email reader
- Thread retrieval
- Search
- Pagination
- Read/unread
- Star
- Archive
- Delete


### Phase 4 — Email Composition

Implement:

- Compose email
- Reply
- CC
- BCC
- Send email
- Validation
- Success/error states


### Phase 5 — AI Features

Implement:

- Email summarization
- AI reply generation
- Tone selection
- Reply editing
- Regeneration
- AI rewrite


### Phase 6 — Activity & UX

Implement:

- Activity history
- Toast notifications
- Loading states
- Empty states
- Error states
- Responsive design
- Settings


### Phase 7 — Bonus AI Features

Implement selected bonus features:

- Explain email
- Action item extraction
- Deadline extraction
- Email classification
- Smart priority detection


### Phase 8 — Testing & Security

Test:

- OAuth
- Gmail API
- AI API
- Database
- Protected routes
- Error handling
- Token expiration
- Invalid requests
- Mobile responsiveness

Verify that no secrets exist in the GitHub repository.


### Phase 9 — Deployment

Deploy the complete application.

Verify:

- Production frontend
- Production backend
- Database
- OAuth redirect URI
- Gemini API
- Environment variables
- Gmail API permissions
- HTTPS
- Production error handling


## 26. UI/UX Requirements

The application should feel like a modern AI-first email client.

Design principles:

- Clean interface
- Minimal visual clutter
- Responsive layout
- Fast navigation
- Clear hierarchy
- Accessible controls
- Dark/light theme
- Consistent spacing
- Clear loading states
- Clear error states

The primary dashboard should prioritize:

1. Inbox
2. Search
3. Email reader
4. AI summary
5. AI reply
6. Compose


## 27. Final Expected Outcome

The completed application must allow a user to:

1. Open the application.
2. Sign in securely using Google.
3. Connect and authorize Gmail.
4. View their inbox.
5. Search emails.
6. Open email threads.
7. Mark emails read/unread.
8. Star emails.
9. Archive or delete emails.
10. Ask AI to summarize an email.
11. Ask AI to generate a reply.
12. Select the desired reply tone.
13. Edit the generated reply.
14. Send the final reply through Gmail.
15. Compose and send new emails.
16. View their activity history.
17. Manage their Gmail connection.
18. Use the deployed application online.

The final application should feel like a modern AI-powered Gmail
assistant rather than a static demonstration UI.

The AI must assist the user rather than act autonomously without
confirmation.


## 28. README Requirements

README.md must contain:

### 1. Project Name

IntelliMail AI

### 2. Problem Statement

Explain the difficulty of managing large volumes of email and how AI
can reduce reading and replying time.

### 3. Features

List all implemented core and bonus features.

### 4. Technology Stack

List:

- Next.js
- React
- Node.js
- Express
- MongoDB
- Gmail API
- Google OAuth
- Gemini API
- Tailwind CSS
- Zustand

### 5. Screenshots

Include screenshots of:

- Landing page
- Login
- Dashboard
- Inbox
- Email reader
- AI summary
- AI reply
- Compose
- Settings

### 6. Live Demo

Provide the deployed application URL.

### 7. Backend

Provide backend API URL if separately deployed.

### 8. Setup Instructions

Explain:

- Clone repository
- Install dependencies
- Configure environment variables
- Configure Google OAuth
- Configure Gemini API
- Configure MongoDB
- Run frontend
- Run backend

### 9. Environment Variables

List variable names without actual secret values.


## 29. GitHub Requirements

Repository:

intellimail-ai/
│
├── client/
├── server/
├── README.md
├── .gitignore
└── package.json

The repository must NOT contain:

- .env
- OAuth secrets
- Gmail access tokens
- Gmail refresh tokens
- Gemini API keys
- Database passwords
- JWT secrets


## 30. Verification Checklist

Before final submission verify:

- [ ] Google OAuth works
- [ ] Gmail connection works
- [ ] Inbox loads
- [ ] Email reader works
- [ ] Threads work
- [ ] Search works
- [ ] Read/unread works
- [ ] Star works
- [ ] Archive works
- [ ] Delete works
- [ ] Compose works
- [ ] Send works
- [ ] Reply works
- [ ] AI summary works
- [ ] AI reply works
- [ ] Reply can be edited
- [ ] Tone selection works
- [ ] Activity history works
- [ ] Error handling works
- [ ] Loading states work
- [ ] Protected routes work
- [ ] Database works
- [ ] Secrets are protected
- [ ] GitHub repository is clean
- [ ] README is complete
- [ ] Frontend is deployed
- [ ] Backend is deployed if separate
- [ ] Gmail OAuth production redirect works
- [ ] Application works outside localhost
- [ ] Project can be explained confidently