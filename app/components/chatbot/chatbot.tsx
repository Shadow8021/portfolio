"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUp, MessageCircle, X } from "lucide-react";
import Image from "next/image";
const suggestions = [
  "Parle-moi de tes projets",
  "Quelles sont tes compétences ?",
  "Comment te contacter ?",
];

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = async (message: string): Promise<void> => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage || isLoading) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: trimmedMessage,
    };
    const history = messages;

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmedMessage, history }),
      });
      const payload: unknown = await response.json();

      if (
        !response.ok ||
        typeof payload !== "object" ||
        payload === null ||
        !("message" in payload) ||
        typeof payload.message !== "string"
      ) {
        const apiError =
          typeof payload === "object" &&
          payload !== null &&
          "error" in payload &&
          typeof payload.error === "string"
            ? payload.error
            : "Une erreur est survenue.";
        throw new Error(apiError);
      }

      const assistantMessage = payload.message;
      setMessages((current) => [
        ...current,
        { role: "assistant", content: assistantMessage },
      ]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Impossible d’envoyer votre message.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    void sendMessage(input);
  };

  return (
    <aside
      className=" fixed bottom-[max(24px,env(safe-area-inset-bottom))] right-[max(24px,env(safe-area-inset-right))] z-60 font-sans text-(--paper) max-[480px]:bottom-[max(16px,env(safe-area-inset-bottom))] max-[480px]:right-[max(16px,env(safe-area-inset-right))] "
      aria-label="Assistant de présentation"
    >
      {isOpen && (
        <section
          className="mx-auto absolute bottom-14 right-1 md:right-0 flex w-[min(370px,calc(100vw-32px))] flex-col overflow-hidden rounded-[20px] border border-(--line) bg-(--ink) shadow-[0_24px_80px_rgb(0_0_0/0.38)] max-[480px]:bottom-17.5"
          aria-labelledby="chatbot-title"
        >
          <header className="flex items-center gap-3.5 border-b border-(--line) bg-(--surface) px-3.5 py-2.75">
            <div
              className="grid size-10.5 shrink-0 place-items-center rounded-[30px] "
              aria-hidden="true"
            >
              <Image src={"/logo.png"} alt="logo" height={30} width={30} />
            </div>
            <div className="min-w-0 flex-1">
              <h2
                className="my-1 text-base font-semibold tracking-[-0.035em]"
                id="chatbot-title"
              >
                Assistant IA — Martial
              </h2>
              <p className="m-0 flex items-center gap-1.5 text-[0.68rem] text-(--muted)">
                <span
                  className="size-1.75 rounded-full bg-green-500"
                  aria-hidden="true"
                />
                En ligne
              </p>
            </div>
            <button
              className="grid size-7.5 shrink-0 place-items-center rounded-full border border-(--line) bg-transparent text-(--muted) hover:border-(--coral) hover:text-(--paper) focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--coral)"
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fermer le panneau de discussion"
            >
              <X size={17} />
            </button>
          </header>

          <div
            className="max-h-[min(430px,calc(100vh-230px))] overflow-y-auto px-4.5 pb-4 pt-4.75"
            aria-live="polite"
          >
            <div className="w-[94%] rounded-[3px_15px_15px_15px] border border-(--line) bg-(--surface) px-3.5 pb-3 pt-3.25">
              <p className="my-2 text-[0.82rem] leading-[1.6]">
                Bonjour ! Je suis l&apos;assistant IA de Martial. Posez-moi vos
                questions sur son profil, ses compétences ou ses services. Que
                souhaitez-vous découvrir ?
              </p>
            </div>
            <div
              className="mt-4.25 flex flex-col items-start gap-2"
              aria-label="Exemples de questions"
            >
              <p className="mb-0 mt-0 text-[0.65rem] font-medium text-(--muted)">
                Vous pourriez demander…
              </p>
              {suggestions.map((suggestion) => (
                <button
                  className="cursor-pointer rounded-[2px_12px_12px_12px] border border-(--line) bg-transparent px-2.75 py-2 text-left text-[0.7rem] text-(--paper) hover:border-(--coral)"
                  key={suggestion}
                  type="button"
                  onClick={() => void sendMessage(suggestion)}
                  disabled={isLoading}
                >
                  {suggestion}
                  <span className="ml-2.25 text-(--coral)" aria-hidden="true">
                    ↗
                  </span>
                </button>
              ))}
            </div>
            {messages.map((message, index) => (
              <div
                className={`mt-4 w-[94%] rounded-[3px_15px_15px_15px] border border-(--line) px-3.5 py-3 text-[0.82rem] leading-[1.6] ${
                  message.role === "user"
                    ? "ml-auto bg-(--coral) text-(--button-text)"
                    : "bg-(--surface)"
                }`}
                key={`${message.role}-${index}`}
              >
                {message.content}
              </div>
            ))}
            {isLoading && (
              <p className="mt-4 text-[0.72rem] text-(--muted)">
                L’assistant rédige une réponse…
              </p>
            )}
            {error && (
              <p className="mt-4 text-[0.72rem] text-red-400" role="alert">
                {error}
              </p>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            className="flex gap-2.25 px-4.5 pb-3.5"
            onSubmit={handleSubmit}
          >
            <label className="sr-only" htmlFor="chatbot-message">
              Votre message
            </label>
            <input
              className="min-w-0 flex-1 rounded-[3px_12px_12px_12px] border border-(--line) bg-(--surface) px-3.25 py-3 text-[0.76rem] text-(--paper) outline-none placeholder:text-(--muted)"
              id="chatbot-message"
              type="text"
              placeholder="Posez votre question ..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={1000}
              disabled={isLoading}
            />
            <button
              className="grid w-10.5 shrink-0 place-items-center rounded-[3px_12px_12px_12px] border-0 bg-(--coral) text-(--button-text) disabled:cursor-not-allowed disabled:opacity-50"
              type="submit"
              aria-label="Envoyer le message"
              disabled={isLoading || !input.trim()}
            >
              <ArrowUp size={17} />
            </button>
          </form>
        </section>
      )}

      <button
        className={`cursor-pointer relative grid size-11.5 place-items-center rounded-full border border-[color-mix(in_srgb,var(--coral)_75%,transparent)] bg-(--coral) text-(--button-text) shadow-[0_8px_28px_rgb(0_0_0/0.28)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.75 hover:bg-(--gold-soft) hover:shadow-[0_12px_34px_rgb(0_0_0/0.34)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--coral) motion-reduce:transition-none ${isOpen ? "border-(--line) bg-(--surface) text-(--paper) hover:bg-(--surface)" : ""}`}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Fermer l’assistant" : "Ouvrir l’assistant"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={21} /> : <MessageCircle size={21} />}
        {!isOpen && (
          <span
            className="absolute right-px top-px size-3 rounded-full border-2 border-(--ink) bg-(--coral)"
            aria-hidden="true"
          />
        )}
      </button>
    </aside>
  );
}
