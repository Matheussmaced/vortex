"use client";

import { useState } from "react";
import { PAID_MONTHS_PER_YEAR, PLANS } from "@/lib/plans";
import { setPlan, usePlan } from "@/lib/store";

const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function Plans() {
  const current = usePlan();
  const [yearly, setYearly] = useState(false);
  const chosen = PLANS.find((p) => p.id === current);

  return (
    <div className="mx-auto max-w-[62rem] px-4 pt-6 md:px-7">
      <div className="text-center">
        <h1 className="font-heading text-2xl font-bold md:text-3xl">Escolha o seu plano</h1>
        <p className="mt-1 text-xs text-muted">Cancele quando quiser. Valores de exemplo.</p>
        <div className="mt-4 inline-flex gap-1 rounded-full bg-surface p-1">
          {[false, true].map((option) => (
            <button
              key={String(option)}
              onClick={() => setYearly(option)}
              aria-pressed={yearly === option}
              className={`chip ${yearly === option ? "bg-accent text-black" : ""}`}
            >
              {option ? `Anual · ${12 - PAID_MONTHS_PER_YEAR} meses grátis` : "Mensal"}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-6 grid gap-5 md:grid-cols-3 md:gap-4">
        {PLANS.map((plan) => {
          const active = plan.id === current;
          return (
            <li
              key={plan.id}
              className={`relative flex flex-col rounded-xl border bg-surface p-5 transition-transform focus-within:scale-[1.03] ${plan.highlight ? "border-accent" : "border-white/10"}`}
            >
              {plan.highlight && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 text-[0.65rem] font-bold text-black">
                  Mais popular
                </span>
              )}
              <h2 className="font-heading text-lg font-bold">{plan.name}</h2>
              <p className="mt-2">
                <span className="font-heading text-3xl font-extrabold">
                  {money(yearly ? plan.price * PAID_MONTHS_PER_YEAR : plan.price)}
                </span>
                <span className="text-xs text-muted">{yearly ? " /ano" : " /mês"}</span>
              </p>
              <ul className="my-4 space-y-1.5 text-xs">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span className="text-ok">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setPlan(plan.id)}
                data-autofocus={plan.highlight || undefined}
                className={`btn mt-auto ${active ? "bg-ok text-black" : plan.highlight ? "bg-accent text-black" : "bg-white/10"}`}
              >
                {active ? "✓ Seu plano" : `Assinar ${plan.name}`}
              </button>
            </li>
          );
        })}
      </ul>

      <p role="status" className="mt-4 text-center text-xs text-muted">
        {chosen ? `Plano ${chosen.name} selecionado. Assinatura simulada: nada foi cobrado.` : ""}
      </p>
    </div>
  );
}
