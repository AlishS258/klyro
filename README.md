# Klyro

### AI Customer Support for Small Businesses

Klyro is an AI-powered customer support assistant designed for small businesses. It helps customers get instant answers about services, opening hours, delivery, reservations, payments, and other business information.

Instead of relying on a generic AI chatbot, Klyro answers using **business-specific information** and avoids making up unavailable details.

---

## ✨ Features

* 💬 Natural AI-powered customer conversations
* 🏢 Business-specific knowledge
* 🛡️ Anti-hallucination responses
* ⚡ Fast customer support
* 💡 Suggested questions
* 📞 Smart call-to-business actions
* ✉️ Email support action
* 🚚 Delivery information actions
* 🆕 New chat functionality
* 📱 Responsive web interface
* 🎨 Professional modern UI
* 🔄 Reusable business information structure

---

## 🎯 Problem

Small businesses often receive the same customer questions repeatedly:

* What are your opening hours?
* Do you offer delivery?
* Can I make a reservation?
* Do you accept card payments?
* How can I contact you?

Answering these questions manually takes time and can delay customers.

### Klyro's Solution

Klyro provides an always-available AI support assistant that answers common questions instantly using the business's own information.

If Klyro doesn't have the required information, it **doesn't guess**. Instead, it directs the customer to the business.

---

## 🧠 How It Works

```text
Customer Question
       ↓
    Klyro UI
       ↓
   API Route
       ↓
 Business Information
       ↓
    Gemini AI
       ↓
 Verified Response
       ↓
 Customer
```

---

## 🏪 Demo Business

The current demo uses **Luna Café** as an example business.

The business information includes:

* Opening hours
* Services
* Delivery area
* Reservations
* Food options
* Payment methods
* Contact information

The business data is separated from the AI logic, making Klyro easier to customize for other businesses.

---

## 🛡️ Responsible AI

Klyro is designed to reduce AI hallucinations.

For example, if a customer asks:

> "What is the price of your pizza?"

and no pizza price exists in the business information, Klyro will not invent a price.

Instead, it explains that the information is unavailable and provides a way to contact the business.

---

## 🛠️ Tech Stack

* **Next.js**
* **React**
* **TypeScript**
* **Tailwind CSS**
* **Google Gemini API**
* **Node.js**

---

## 📂 Project Structure

```text
klyro/
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts
│   │   │
│   │   └── page.tsx
│   │
│   └── lib/
│       └── business-data.ts
│
├── .env.local
├── package.json
└── README.md
```

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add your Gemini API key

Create a `.env.local` file:

```env
GEMINI_API_KEY=your_api_key_here
```

### 4. Run the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 🔐 Environment Variables

| Variable         | Description           |
| ---------------- | --------------------- |
| `GEMINI_API_KEY` | Google Gemini API key |

Never commit your `.env.local` file or expose your API key publicly.

---

## 🚀 Future Roadmap

Klyro is designed to grow beyond a simple chatbot.

Potential future features:

* 🏢 Business dashboard
* ✏️ Editable business knowledge
* 📊 Customer conversation analytics
* 👥 Human support handoff
* 📅 Automated appointment booking
* 🧠 RAG-powered business knowledge
* 🤖 Agentic AI workflows
* 🌐 Multi-business support
* 🔌 Website widget for businesses
* 💳 Subscription plans for businesses

---

## 💡 Vision

Klyro aims to become a simple AI support layer that small businesses can add to their websites without needing a dedicated support team.

**One assistant. One knowledge source. Better customer support.**

---

## 👩‍💻 Built By

**Alishba Azhar**

Computer Science & AI Student
Building practical AI applications and exploring Agentic AI.

---

## 📄 License

This project is created for learning, experimentation, and portfolio development.
