"use client";

import { useState } from "react";
import { ArrowUp, MessageCircle, Sparkles, X } from "lucide-react";

const suggestions = [
  "Parle-moi de tes projets",
  "Quelles sont tes compétences ?",
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside
      className="fixed bottom-[max(24px,env(safe-area-inset-bottom))] right-[max(24px,env(safe-area-inset-right))] z-[60] font-sans text-[var(--paper)] max-[480px]:bottom-[max(16px,env(safe-area-inset-bottom))] max-[480px]:right-[max(16px,env(safe-area-inset-right))]"
      aria-label="Assistant de présentation"
    >
      {isOpen && (
        <section
          className="absolute bottom-[76px] right-0 flex w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-[20px_20px_5px_20px] border border-[var(--line)] bg-[var(--ink)] shadow-[0_24px_80px_rgb(0_0_0_/_0.38)] max-[480px]:bottom-[70px]"
          aria-labelledby="chatbot-title"
          aria-describedby="chatbot-description"
        >
          <header className="flex items-center gap-[13px] border-b border-[var(--line)] bg-[var(--surface)] px-[18px] py-[19px]">
            <div
              className="grid size-[42px] shrink-0 place-items-center rounded-[14px_14px_4px_14px] border border-[color-mix(in_srgb,var(--coral)_55%,transparent)] bg-[color-mix(in_srgb,var(--coral)_13%,var(--surface))] text-[var(--coral)]"
              aria-hidden="true"
            >
              <Sparkles size={17} strokeWidth={1.8} />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[0.57rem] font-bold tracking-[0.13em] text-[var(--coral)]">
                ASSISTANT PORTFOLIO
              </span>
              <h2
                className="my-1 text-base font-semibold tracking-[-0.035em]"
                id="chatbot-title"
              >
                Un mot sur Martial ?
              </h2>
              <p
                className="m-0 flex items-center gap-1.5 text-[0.68rem] text-[var(--muted)]"
                id="chatbot-description"
              >
                <span className="size-[7px] rounded-full bg-[#78ad47]" /> En
                ligne · Réponse en un clin d’œil
              </p>
            </div>
            <button
              className="grid size-[30px] shrink-0 place-items-center rounded-full border border-[var(--line)] bg-transparent text-[var(--muted)] hover:border-[var(--coral)] hover:text-[var(--paper)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--coral)]"
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fermer le panneau de discussion"
            >
              <X size={17} />
            </button>
          </header>

          <div
            className="px-[18px] pb-4 pt-[19px]"
            aria-label="Aperçu de la conversation"
          >
            <p className="mb-[15px] mt-0 text-center text-[0.57rem] font-bold tracking-[0.13em] text-[var(--muted)]">
              AUJOURD’HUI
            </p>
            <div className="w-[91%] rounded-[3px_15px_15px_15px] border border-[var(--line)] bg-[var(--surface)] px-[14px] pb-[10px] pt-[13px]">
              <span className="text-[0.57rem] font-bold tracking-[0.13em] text-[var(--coral)]">
                MARTIAL · PORTFOLIO
              </span>
              <p className="my-2 text-[0.82rem] leading-[1.6]">
                Bonjour ! Je suis développeur full-stack à Brazzaville. Que
                souhaitez-vous découvrir ?
              </p>
              <time className="text-[0.62rem] text-[var(--muted)]">
                À l’instant
              </time>
            </div>
            <div
              className="mt-[14px] flex flex-col items-start gap-[7px]"
              aria-label="Exemples de questions"
            >
              {suggestions.map((suggestion) => (
                <button
                  className="rounded-[2px_12px_12px_12px] border border-[var(--line)] bg-transparent px-[11px] py-2 text-[0.7rem] text-[var(--paper)]"
                  type="button"
                  key={suggestion}
                >
                  {suggestion}{" "}
                  <span
                    className="ml-[9px] text-[var(--coral)]"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </button>
              ))}
            </div>
          </div>

          <form
            className="flex gap-[9px] px-[18px] pb-[14px]"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="sr-only" htmlFor="chatbot-message">
              Votre message
            </label>
            <input
              className="min-w-0 flex-1 rounded-[3px_12px_12px_12px] border border-[var(--line)] bg-[var(--surface)] px-[13px] py-3 text-[0.76rem] text-[var(--paper)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--coral)]"
              id="chatbot-message"
              type="text"
              placeholder="Écrivez votre message…"
              autoComplete="off"
            />
            <button
              className="grid w-[42px] shrink-0 place-items-center rounded-[3px_12px_12px_12px] border-0 bg-[var(--coral)] text-[var(--button-text)] disabled:opacity-60"
              type="submit"
              aria-label="Envoyer le message"
              disabled
            >
              <ArrowUp size={17} />
            </button>
          </form>
          <p className="m-0 px-[18px] pb-[15px] text-center text-[0.5rem] font-bold tracking-[0.13em] text-[var(--muted)]">
            APERÇU VISUEL · ASSISTANT BIENTÔT DISPONIBLE
          </p>
        </section>
      )}

      <button
        className={`relative grid size-[58px] place-items-center rounded-full border border-[color-mix(in_srgb,var(--coral)_75%,transparent)] bg-[var(--coral)] text-[var(--button-text)] shadow-[0_8px_28px_rgb(0_0_0_/_0.28)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-[3px] hover:bg-[var(--gold-soft)] hover:shadow-[0_12px_34px_rgb(0_0_0_/_0.34)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--coral)] motion-reduce:transition-none ${isOpen ? "border-[var(--line)] bg-[var(--surface)] text-[var(--paper)] hover:bg-[var(--surface)]" : ""}`}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Fermer l’assistant" : "Ouvrir l’assistant"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={21} /> : <MessageCircle size={21} />}
        {!isOpen && (
          <span
            className="absolute right-px top-px size-3 rounded-full border-2 border-[var(--ink)] bg-[#78ad47]"
            aria-hidden="true"
          />
        )}
      </button>
    </aside>
  );
}
