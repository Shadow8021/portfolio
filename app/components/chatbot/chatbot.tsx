"use client";

import { useState } from "react";
import { ArrowUp, MessageCircle, Sparkles, X } from "lucide-react";

const suggestions = [
  "Parle-moi de tes projets",
  "Quelles sont tes compétences ?",
  "Comment te contacter ?",
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside
      className="fixed bottom-[max(24px,env(safe-area-inset-bottom))] right-[max(24px,env(safe-area-inset-right))] z-60 font-sans text-(--paper) max-[480px]:bottom-[max(16px,env(safe-area-inset-bottom))] max-[480px]:right-[max(16px,env(safe-area-inset-right))]"
      aria-label="Assistant de présentation"
    >
      {isOpen && (
        <section
          className="absolute bottom-19 right-0 flex w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-[20px_20px_5px_20px] border border-(--line) bg-(--ink) shadow-[0_24px_80px_rgb(0_0_0/0.38)] max-[480px]:bottom-17.5"
          aria-labelledby="chatbot-title"
        >
          <header className="flex items-center gap-3.5 border-b border-(--line) bg-(--surface) px-4.5 py-4.75">
            <div
              className="grid size-10.5 shrink-0 place-items-center rounded-[14px_14px_4px_14px] border border-[color-mix(in_srgb,var(--coral)_55%,transparent)] bg-[color-mix(in_srgb,var(--coral)_13%,var(--surface))] text-(--coral)"
              aria-hidden="true"
            >
              <Sparkles size={17} strokeWidth={1.8} />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[0.57rem] font-bold tracking-[0.13em] text-(--coral)">
                ASSISTANT PORTFOLIO
              </span>
              <h2
                className="my-1 text-base font-semibold tracking-[-0.035em]"
                id="chatbot-title"
              >
                Un mot sur Martial ?
              </h2>
              <p className="m-0 flex items-center gap-1.5 text-[0.68rem] text-(--muted)">
                <span
                  className="size-1.75 rounded-full bg-(--coral)"
                  aria-hidden="true"
                />
                Assistant bientôt disponible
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

          <div className="px-4.5 pb-4 pt-4.75">
            <div className="w-[94%] rounded-[3px_15px_15px_15px] border border-(--line) bg-(--surface) px-3.5 pb-3 pt-3.25">
              <span className="text-[0.57rem] font-bold tracking-[0.13em] text-(--coral)">
                MARTIAL · PORTFOLIO
              </span>
              <p className="my-2 text-[0.82rem] leading-[1.6]">
                Bonjour ! Je suis développeur full-stack à Brazzaville. Que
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
                <span
                  className="rounded-[2px_12px_12px_12px] border border-(--line) bg-transparent px-2.75 py-2 text-[0.7rem] text-(--paper)"
                  key={suggestion}
                >
                  {suggestion}
                  <span className="ml-2.25 text-(--coral)" aria-hidden="true">
                    ↗
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-2.25 px-4.5 pb-3.5">
            <label className="sr-only" htmlFor="chatbot-message">
              Votre message
            </label>
            <input
              className="min-w-0 flex-1 rounded-[3px_12px_12px_12px] border border-(--line) bg-(--surface) px-3.25 py-3 text-[0.76rem] text-(--paper) outline-none placeholder:text-(--muted)"
              id="chatbot-message"
              type="text"
              placeholder="L’assistant sera bientôt disponible…"
              disabled
            />
            <button
              className="grid w-10.5 shrink-0 place-items-center rounded-[3px_12px_12px_12px] border-0 bg-(--coral) text-(--button-text) opacity-50"
              type="button"
              aria-label="Envoi disponible prochainement"
              disabled
            >
              <ArrowUp size={17} />
            </button>
          </div>
        </section>
      )}

      <button
        className={`relative grid size-11.5 place-items-center rounded-full border border-[color-mix(in_srgb,var(--coral)_75%,transparent)] bg-(--coral) text-(--button-text) shadow-[0_8px_28px_rgb(0_0_0/0.28)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.75 hover:bg-(--gold-soft) hover:shadow-[0_12px_34px_rgb(0_0_0/0.34)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--coral) motion-reduce:transition-none ${isOpen ? "border-(--line) bg-(--surface) text-(--paper) hover:bg-(--surface)" : ""}`}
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
