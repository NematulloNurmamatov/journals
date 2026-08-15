"use client";

import { Copy, Globe, Layers, Table, User } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";

const CARD_COUNT = 4;

/**
 * "Jurnal xalqaro nashriyot ekotizimiga bog'langan" — the integration diagram and the four
 * explainer cards under it. Editorial content: everything readable lives in
 * `pro.ecosystem.*` in the locale files.
 *
 * The diagram is positioned absolutely on wide screens and falls back to a plain two-column
 * list of nodes below `sm`, where the connecting lines would be unreadable anyway.
 */
export function ProEcosystem() {
  const { t } = useTranslation();

  const nodes = [
    { key: "orcid", icon: User, label: t("pro.ecosystem.nodes.orcid") },
    { key: "crossref", icon: Globe, label: t("pro.ecosystem.nodes.crossref") },
    { key: "antiplagiat", icon: Copy, label: t("pro.ecosystem.nodes.antiplagiat") },
    { key: "indexing", icon: Table, label: t("pro.ecosystem.nodes.indexing") },
  ];

  const cards = Array.from({ length: CARD_COUNT }, (_, index) => ({
    icon: nodes[index === 0 ? 1 : index === 1 ? 0 : index].icon,
    title: t(`pro.ecosystem.cards.${index}.title`),
    description: t(`pro.ecosystem.cards.${index}.description`),
    chip: t(`pro.ecosystem.cards.${index}.chip`),
  }));

  return (
    <section className="bg-pro-bg py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-ibm-sans-condensed text-pro-action text-2xl font-semibold lg:text-3xl">
            {t("pro.ecosystem.title")}
          </h2>
          <p className="font-ibm-sans mt-3 text-sm leading-relaxed text-zinc-600">
            {t("pro.ecosystem.subtitle")}
          </p>
        </div>

        {/* Wide screens: the real diagram. */}
        <div className="relative mx-auto mt-10 hidden h-72 max-w-3xl sm:block">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 720 288"
            fill="none"
            aria-hidden
          >
            <ellipse
              cx="360"
              cy="144"
              rx="250"
              ry="110"
              stroke="#C7D6EE"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            <line x1="150" y1="144" x2="330" y2="144" stroke="#C7D6EE" strokeWidth="1.5" />
            <line x1="390" y1="144" x2="570" y2="144" stroke="#C7D6EE" strokeWidth="1.5" />
            <line x1="360" y1="60" x2="360" y2="114" stroke="#C7D6EE" strokeWidth="1.5" />
            <line x1="360" y1="174" x2="360" y2="228" stroke="#C7D6EE" strokeWidth="1.5" />
          </svg>

          <DiagramNode
            node={nodes[0]}
            className="absolute top-0 left-1/2 -translate-x-1/2"
            labelPosition="top"
          />
          <DiagramNode
            node={nodes[1]}
            className="absolute top-1/2 left-0 -translate-y-1/2"
            filled
          />
          <DiagramNode node={nodes[2]} className="absolute top-1/2 right-0 -translate-y-1/2" />
          <DiagramNode
            node={nodes[3]}
            className="absolute bottom-0 left-1/2 -translate-x-1/2"
            labelPosition="bottom"
          />

          <span className="bg-pro-layer text-pro-action absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl shadow-md">
            <Layers size={26} />
          </span>
        </div>

        {/* Small screens: nodes as a simple grid. */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:hidden">
          {nodes.map((node) => (
            <div
              key={node.key}
              className="bg-pro-layer flex flex-col items-center gap-2 rounded-xl p-4"
            >
              <node.icon size={20} className="text-pro-action" />
              <span className="font-ibm-sans text-xs font-semibold text-zinc-700">
                {node.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <article
              key={card.title}
              className={`bg-pro-layer flex flex-col gap-3 rounded-xl p-5 ${
                index === 0 ? "border-pro-action border" : "border border-transparent"
              }`}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                  index === 0 ? "bg-pro-action text-white" : "bg-pro-bg text-pro-action"
                }`}
              >
                <card.icon size={18} />
              </span>

              <h3 className="font-ibm-sans text-pro-action text-base font-medium">{card.title}</h3>
              <p className="font-ibm-sans text-sm leading-relaxed text-zinc-600">
                {card.description}
              </p>
              <span className="font-ibm-sans bg-pro-bg mt-auto inline-block w-fit rounded-md px-2.5 py-1 text-xs text-zinc-600">
                {card.chip}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DiagramNode({
  node,
  className,
  filled = false,
  labelPosition = "bottom",
}: {
  node: { icon: typeof Globe; label: string };
  className?: string;
  filled?: boolean;
  labelPosition?: "top" | "bottom";
}) {
  const label = (
    <span className="font-ibm-sans text-xs font-semibold tracking-wide text-zinc-700">
      {node.label}
    </span>
  );

  return (
    <div className={`flex flex-col items-center gap-1.5 ${className ?? ""}`}>
      {labelPosition === "top" && label}
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-lg shadow-sm ${
          filled ? "bg-pro-action text-white" : "bg-pro-layer text-pro-action"
        }`}
      >
        <node.icon size={19} />
      </span>
      {labelPosition === "bottom" && label}
    </div>
  );
}
