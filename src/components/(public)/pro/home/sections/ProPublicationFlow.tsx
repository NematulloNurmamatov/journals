"use client";

import React from "react";
import { Calendar, Check, CircleDot, FileText, UploadCloud } from "lucide-react";
import { cn } from "@/utils";
import { useTranslation } from "@/contexts/TranslationContext";
import { SubmitArticleButton } from "@/components/shared";

const STEP_COUNT = 5;
const POINT_COUNT = 3;
const CHIP_COUNT = 2;

/**
 * "Maqola qanday nashr etiladi?" — the five stages of the pipeline as tabs, with a mock of
 * the author cabinet beside them.
 *
 * The copy is editorial, not API data: it lives in `pro.flow.*` in the three locale files,
 * so the journal can reword a stage without touching this component. The cabinet panel on
 * the right is an illustration of the real submission tracker — it deliberately shows no
 * invented manuscript numbers or dates.
 */
export function ProPublicationFlow() {
  const { t } = useTranslation();
  const [activeStep, setActiveStep] = React.useState(0);

  const steps = Array.from({ length: STEP_COUNT }, (_, index) => ({
    tab: t(`pro.flow.steps.${index}.tab`),
    title: t(`pro.flow.steps.${index}.title`),
    description: t(`pro.flow.steps.${index}.description`),
    owner: t(`pro.flow.steps.${index}.owner`),
    points: Array.from({ length: POINT_COUNT }, (_, point) =>
      t(`pro.flow.steps.${index}.points.${point}`),
    ),
    chips: Array.from({ length: CHIP_COUNT }, (_, chip) =>
      t(`pro.flow.steps.${index}.chips.${chip}`),
    ),
  }));

  const step = steps[activeStep];
  const progress = Math.round(((activeStep + 1) / STEP_COUNT) * 100);

  return (
    <section className="bg-pro-layer py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-ibm-sans-condensed text-pro-action text-2xl font-semibold lg:text-3xl">
              {t("pro.flow.title")}
            </h2>
            <p className="font-ibm-sans mt-3 text-sm leading-relaxed text-zinc-600">
              {t("pro.flow.subtitle")}
            </p>
          </div>

          <div className="shrink-0">
            <SubmitArticleButton />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((item, index) => (
            <button
              key={item.tab}
              type="button"
              onClick={() => setActiveStep(index)}
              className={cn(
                "font-ibm-sans flex items-center gap-2 rounded-lg px-4 py-3 text-left text-sm transition-colors",
                index === activeStep
                  ? "bg-pro-action font-semibold text-white"
                  : "bg-pro-bg text-zinc-600 hover:text-zinc-900",
              )}
            >
              <span
                className={cn("text-xs", index === activeStep ? "text-white/60" : "text-zinc-400")}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.tab}
            </button>
          ))}
        </div>

        <div className="bg-pro-bg mt-6 rounded-xl p-6 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <span className="font-ibm-sans inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 text-xs font-medium tracking-wide text-zinc-600 uppercase">
                <UploadCloud size={14} />
                {t("pro.flow.stageLabel")} {String(activeStep + 1).padStart(2, "0")}
              </span>

              <h3 className="font-ibm-sans-condensed text-pro-action mt-4 text-xl font-semibold lg:text-2xl">
                {step.title}
              </h3>

              <p className="font-ibm-sans mt-3 text-sm leading-relaxed text-zinc-600">
                {step.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {step.points.map((point) => (
                  <li
                    key={point}
                    className="font-ibm-sans flex items-start gap-2 text-sm text-zinc-700"
                  >
                    <Check size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {step.chips.map((chip, index) => (
                  <span
                    key={chip}
                    className="font-ibm-sans flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 text-xs text-zinc-600"
                  >
                    {index === 0 ? <Calendar size={13} /> : <FileText size={13} />}
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-pro-layer rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3 border-b border-zinc-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="flex gap-1">
                    {Array.from({ length: 3 }).map((_, dot) => (
                      <span key={dot} className="h-1.5 w-1.5 rounded-full bg-zinc-300" />
                    ))}
                  </span>
                  <p className="font-ibm-sans text-sm text-zinc-600">{t("pro.flow.cabinet")}</p>
                </div>
                <span className="font-ibm-sans bg-pro-action rounded-md px-2.5 py-1 text-xs text-white">
                  {step.tab}
                </span>
              </div>

              <div className="pt-4">
                <div className="flex items-center justify-between">
                  <p className="font-ibm-sans text-pro-action text-sm font-semibold">
                    {t("pro.flow.overall")}
                  </p>
                  <p className="font-ibm-sans text-pro-action text-sm font-semibold">
                    {progress} %
                  </p>
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-zinc-200">
                  <div
                    className="bg-pro-action h-full rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <ul className="mt-5 space-y-4">
                {steps.map((item, index) => {
                  const isDone = index < activeStep;
                  const isCurrent = index === activeStep;

                  return (
                    <li key={item.tab} className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        {isDone ? (
                          <Check size={16} className="text-pro-action mt-0.5 shrink-0" />
                        ) : isCurrent ? (
                          <CircleDot size={16} className="text-pro-action mt-0.5 shrink-0" />
                        ) : (
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-zinc-300" />
                        )}

                        <div>
                          <p
                            className={cn(
                              "font-ibm-sans text-sm",
                              isCurrent ? "text-pro-action font-semibold" : "text-zinc-700",
                            )}
                          >
                            {item.tab}
                          </p>
                          <p className="font-ibm-sans text-xs text-zinc-500">{item.owner}</p>
                        </div>
                      </div>

                      <div className="text-right">
                        <p
                          className={cn(
                            "font-ibm-sans text-xs font-semibold",
                            isCurrent ? "text-pro-action" : "text-zinc-500",
                          )}
                        >
                          {isDone
                            ? t("pro.flow.statusDone")
                            : isCurrent
                              ? t("pro.flow.statusInProgress")
                              : t("pro.flow.statusWaiting")}
                        </p>
                        <p className="font-ibm-sans text-xs text-zinc-400">—</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
