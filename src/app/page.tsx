"use client";

import { FormEvent, useState } from "react";

type ActionType = "call" | "email" | "info";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  actions?: ActionType[];
};

const suggestedQuestions = [
  "Are you open on Sunday?",
  "Can I make a reservation?",
  "Do you offer delivery?",
  "What payment methods do you accept?",
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hi! I'm Klyro, your Luna Café support assistant. 👋 Ask me anything about our hours, delivery, reservations, payments, or services.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const detectActions = (text: string): ActionType[] => {
    const lower = text.toLowerCase();
    const actions: ActionType[] = [];

    if (
      lower.includes("reservation") ||
      lower.includes("reserve") ||
      lower.includes("book a table")
    ) {
      actions.push("call");
    }

    if (
      lower.includes("contact") ||
      lower.includes("email") ||
      lower.includes("phone")
    ) {
      actions.push("call", "email");
    }

    if (
      lower.includes("delivery") ||
      lower.includes("deliver")
    ) {
      actions.push("info");
    }

    return [...new Set(actions)];
  };

  const sendMessage = async (
    event?: FormEvent,
    suggestedMessage?: string
  ) => {
    event?.preventDefault();

    const message = suggestedMessage ?? input.trim();

    if (!message || loading) return;

    setInput("");

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: message,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Something went wrong.");
      }

      const answer = data.answer;

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: answer,
          actions: detectActions(message),
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "I'm temporarily unable to respond. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const newChat = () => {
    setMessages([
      {
        id: Date.now(),
        role: "assistant",
        content:
          "Welcome back! 👋 I'm Klyro. What would you like to know about Luna Café?",
      },
    ]);

    setInput("");
  };

  const renderAction = (action: ActionType) => {
    if (action === "call") {
      return (
        <a
          key="call"
          href="tel:+923001234567"
          className="rounded-xl bg-[#29202B] px-3 py-2 text-[9px] font-black text-white transition hover:bg-[#403245]"
        >
          📞 Call Business
        </a>
      );
    }

    if (action === "email") {
      return (
        <a
          key="email"
          href="mailto:hello@lunacafe.example"
          className="rounded-xl border border-[#D9CEC4] bg-white px-3 py-2 text-[9px] font-black text-[#5E515A] transition hover:border-[#D98B70] hover:text-[#A65E47]"
        >
          ✉ Email
        </a>
      );
    }

    return (
      <button
        key="info"
        onClick={() =>
          setInput("Tell me more about your delivery service.")
        }
        className="rounded-xl border border-[#D9CEC4] bg-white px-3 py-2 text-[9px] font-black text-[#5E515A] transition hover:border-[#D98B70] hover:text-[#A65E47]"
      >
        🚚 Delivery Info
      </button>
    );
  };

  return (
    <main className="min-h-screen bg-[#F7F1E8] text-[#29202B]">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#D98B70]/10 blur-3xl" />

        <div className="absolute right-[-180px] top-[15%] h-[550px] w-[550px] rounded-full bg-[#A8B89A]/15 blur-3xl" />

        <div className="absolute bottom-[-180px] left-[30%] h-[500px] w-[500px] rounded-full bg-[#E7B8A4]/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* NAVBAR */}
        <header className="flex h-20 items-center justify-between border-b border-[#DED4C8]">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#29202B] text-lg font-black text-[#F7F1E8] shadow-[4px_4px_0_#D98B70]">
              K
            </div>

            <div>
              <h1 className="text-base font-black tracking-tight">
                Klyro
              </h1>

              <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#8D8088]">
                Customer Support
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3">

            <div className="hidden items-center gap-2 rounded-full border border-[#D9D0C6] bg-[#FBF8F3] px-3 py-2 sm:flex">

              <span className="h-2 w-2 animate-pulse rounded-full bg-[#78966F]" />

              <span className="text-[8px] font-black text-[#70646D]">
                SUPPORT ONLINE
              </span>

            </div>

            <button
              onClick={newChat}
              className="rounded-xl border border-[#D9D0C6] bg-[#FBF8F3] px-4 py-2 text-[9px] font-black transition hover:border-[#D98B70]"
            >
              + New Chat
            </button>

          </div>

        </header>

        {/* HERO */}
        <section className="mx-auto max-w-4xl pb-9 pt-12 text-center sm:pt-16">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DCD1C6] bg-[#FBF8F3] px-4 py-2">
            <span className="text-[#A65E47]">✦</span>

            <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[#766A72]">
              AI-powered business support
            </span>
          </div>

          <h2 className="text-5xl font-black tracking-[-0.065em] sm:text-7xl">
            Your business,
            <br />

            <span className="text-[#A65E47]">
              always ready to help.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-[#81757D]">
            Customers ask questions naturally. Klyro gives them fast,
            reliable answers and helpful next steps.
          </p>

        </section>

        {/* APP */}
        <section className="mx-auto grid max-w-6xl gap-6 pb-12 lg:grid-cols-[275px_1fr]">

          {/* SIDEBAR */}
          <aside className="hidden rounded-[28px] border border-[#DDD3C8] bg-[#FBF8F3] p-6 shadow-[0_20px_60px_rgba(60,45,50,0.06)] lg:block">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D98B70] text-xl">
                ☕
              </div>

              <div>
                <p className="text-xs font-black">
                  Luna Café
                </p>

                <p className="text-[9px] text-[#958A90]">
                  Café & Restaurant
                </p>
              </div>

            </div>

            <div className="my-6 h-px bg-[#E6DDD4]" />

            <div className="rounded-2xl bg-[#E8F0E5] p-4">

              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#78966F]" />

                <p className="text-[9px] font-black uppercase tracking-wide text-[#5F7759]">
                  Support Online
                </p>
              </div>

              <p className="mt-2 text-[9px] leading-4 text-[#75866F]">
                Klyro is ready to answer customer questions.
              </p>

            </div>

            <p className="mt-7 text-[9px] font-black uppercase tracking-[0.16em] text-[#A0959B]">
              Quick information
            </p>

            <div className="mt-4 space-y-5">

              <div className="flex gap-3">
                <span>🕘</span>

                <div>
                  <p className="text-[10px] font-bold">
                    Hours
                  </p>

                  <p className="mt-1 text-[9px] leading-4 text-[#8F838A]">
                    Mon–Fri · 9 AM – 9 PM
                    <br />
                    Sat–Sun · 10 AM – 10 PM
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span>🚚</span>

                <div>
                  <p className="text-[10px] font-bold">
                    Delivery
                  </p>

                  <p className="mt-1 text-[9px] text-[#8F838A]">
                    Within 5 km
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span>💳</span>

                <div>
                  <p className="text-[10px] font-bold">
                    Payments
                  </p>

                  <p className="mt-1 text-[9px] text-[#8F838A]">
                    Cash & card
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-8 rounded-2xl bg-[#29202B] p-4 text-white">

              <p className="text-[9px] font-black uppercase tracking-[0.12em]">
                Klyro Advantage
              </p>

              <p className="mt-2 text-[9px] leading-4 text-[#D8CFD8]">
                Answer customers 24/7 while keeping your business
                information under control.
              </p>

            </div>

          </aside>

          {/* CHAT */}
          <div className="overflow-hidden rounded-[30px] border border-[#DDD3C8] bg-[#FBF8F3] shadow-[0_30px_80px_rgba(60,45,50,0.10)]">

            {/* CHAT HEADER */}
            <div className="flex items-center justify-between border-b border-[#E6DDD5] bg-[#FFFDF9] px-5 py-4 sm:px-7">

              <div className="flex items-center gap-3">

                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#29202B] text-sm font-black text-white">

                  K

                  <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-white bg-[#78966F]" />

                </div>

                <div>
                  <p className="text-xs font-black">
                    Klyro Assistant
                  </p>

                  <p className="text-[9px] text-[#978B91]">
                    Luna Café support
                  </p>
                </div>

              </div>

              <div className="rounded-full bg-[#F1ECE5] px-3 py-1.5 text-[8px] font-black text-[#7C7078]">
                {messages.length - 1} MESSAGES
              </div>

            </div>

            {/* MESSAGES */}
            <div className="h-[440px] overflow-y-auto px-5 py-6 sm:px-8">

              <div className="space-y-6">

                {messages.map((message) => {

                  const isUser = message.role === "user";

                  return (
                    <div
                      key={message.id}
                      className={`flex ${
                        isUser
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >

                      <div
                        className={`max-w-[88%] ${
                          isUser ? "items-end" : "items-start"
                        }`}
                      >

                        <div
                          className={`flex gap-3 ${
                            isUser ? "flex-row-reverse" : ""
                          }`}
                        >

                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[8px] font-black ${
                              isUser
                                ? "bg-[#E9B8A8]"
                                : "bg-[#29202B] text-white"
                            }`}
                          >
                            {isUser ? "YOU" : "K"}
                          </div>

                          <div
                            className={`rounded-[20px] px-4 py-3 ${
                              isUser
                                ? "rounded-tr-md bg-[#E9B8A8] text-[#402D2D]"
                                : "rounded-tl-md bg-white text-[#514650] shadow-sm"
                            }`}
                          >
                            <p className="text-xs leading-6">
                              {message.content}
                            </p>
                          </div>

                        </div>

                        {/* SMART ACTIONS */}
                        {!isUser &&
                          message.actions &&
                          message.actions.length > 0 && (

                            <div className="ml-11 mt-3 flex flex-wrap gap-2">
                              {message.actions.map(renderAction)}
                            </div>

                          )}

                      </div>

                    </div>
                  );
                })}

                {/* TYPING */}
                {loading && (
                  <div className="flex gap-3">

                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#29202B] text-[8px] font-black text-white">
                      K
                    </div>

                    <div className="rounded-[20px] rounded-tl-md bg-white px-5 py-4 shadow-sm">

                      <div className="flex gap-1.5">

                        <span className="h-2 w-2 animate-bounce rounded-full bg-[#B29A91]" />

                        <span className="h-2 w-2 animate-bounce rounded-full bg-[#B29A91] [animation-delay:150ms]" />

                        <span className="h-2 w-2 animate-bounce rounded-full bg-[#B29A91] [animation-delay:300ms]" />

                      </div>

                    </div>

                  </div>
                )}

              </div>

            </div>

            {/* SUGGESTIONS */}
            <div className="border-t border-[#E6DDD5] bg-[#FBF8F3] px-5 py-4 sm:px-7">

              <div className="flex items-center justify-between">

                <p className="text-[8px] font-black uppercase tracking-[0.16em] text-[#A0959B]">
                  Suggested questions
                </p>

                <span className="text-[8px] text-[#B0A5AC]">
                  Ask anything
                </span>

              </div>

              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">

                {suggestedQuestions.map((question) => (

                  <button
                    key={question}
                    onClick={() =>
                      sendMessage(undefined, question)
                    }
                    disabled={loading}
                    className="whitespace-nowrap rounded-full border border-[#DDD3C8] bg-white px-3 py-2 text-[9px] font-bold text-[#70636C] transition hover:border-[#D98B70] hover:bg-[#FFF6F1] hover:text-[#A65E47] disabled:opacity-40"
                  >
                    {question}
                  </button>

                ))}

              </div>

            </div>

            {/* INPUT */}
            <form
              onSubmit={sendMessage}
              className="border-t border-[#E6DDD5] bg-[#FFFDF9] p-5 sm:p-6"
            >

              <div className="flex gap-3">

                <input
                  value={input}
                  onChange={(e) =>
                    setInput(e.target.value)
                  }
                  placeholder="Ask Klyro anything..."
                  className="h-12 min-w-0 flex-1 rounded-2xl border border-[#DDD3C8] bg-[#F9F5EF] px-4 text-xs outline-none transition placeholder:text-[#A69BA1] focus:border-[#D98B70] focus:bg-white focus:ring-4 focus:ring-[#D98B70]/10"
                />

                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  className="flex h-12 shrink-0 items-center gap-2 rounded-2xl bg-[#29202B] px-5 text-xs font-black text-white shadow-[4px_4px_0_#D98B70] transition hover:-translate-y-0.5 hover:bg-[#3B2D3D] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
                >
                  <span className="hidden sm:inline">
                    Send
                  </span>

                  <span>→</span>
                </button>

              </div>

              <p className="mt-3 text-center text-[8px] text-[#A69BA1]">
                Klyro uses verified business information to answer.
              </p>

            </form>

          </div>

        </section>

        {/* FEATURE STRIP */}
        <section className="mx-auto max-w-6xl pb-14">

          <div className="grid gap-4 sm:grid-cols-3">

            <div className="rounded-2xl border border-[#DDD3C8] bg-[#FBF8F3] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0DDD5]">
                ⚡
              </div>

              <h3 className="mt-5 text-xs font-black">
                Instant Answers
              </h3>

              <p className="mt-2 text-[10px] leading-5 text-[#8D8188]">
                Give customers quick answers without making them wait.
              </p>
            </div>

            <div className="rounded-2xl border border-[#DDD3C8] bg-[#FBF8F3] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EDE1]">
                🛡️
              </div>

              <h3 className="mt-5 text-xs font-black">
                Reliable Information
              </h3>

              <p className="mt-2 text-[10px] leading-5 text-[#8D8188]">
                Klyro stays within the business information you provide.
              </p>
            </div>

            <div className="rounded-2xl border border-[#DDD3C8] bg-[#FBF8F3] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9E0EB]">
                🤝
              </div>

              <h3 className="mt-5 text-xs font-black">
                Smart Handoff
              </h3>

              <p className="mt-2 text-[10px] leading-5 text-[#8D8188]">
                Customers can instantly call or email when human help is needed.
              </p>
            </div>

          </div>

        </section>

        <footer className="border-t border-[#DED4C8] py-8 text-center">

          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#A0959B]">
            KLYRO
          </p>

          <p className="mt-2 text-[9px] text-[#A69BA1]">
            Intelligent customer support for small businesses
          </p>

        </footer>

      </div>
    </main>
  );
}