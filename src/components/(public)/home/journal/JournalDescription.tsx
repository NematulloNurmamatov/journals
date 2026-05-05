"use client";

import { useTranslation } from "@/contexts/TranslationContext";
import Image from "next/image";
import quoto from "@/assets/image/icon/quoto.png";
import { JournalDetail } from "@/types";
import { getLocalizedContent } from "@/utils/formatters";
import { useState, useRef, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { Modal } from "antd";

interface JournalDescriptionProps {
  journal?: JournalDetail;
}

export function JournalDescription({ journal }: JournalDescriptionProps) {
  const { t, locale } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const descriptionRef = useRef<HTMLDivElement>(null);

  const description = getLocalizedContent(
    journal?.description,
    locale,
    t("journal.description.p1"),
  );
  const name = getLocalizedContent(journal?.name, locale, t("journal.description.title"));

  useEffect(() => {
    const checkOverflow = () => {
      const element = descriptionRef.current;
      if (element) {
        // Add a tolerance of 5px to avoid showing the button for tiny differences
        // that don't actually result in hidden lines.
        const hasOverflow = element.scrollHeight > element.clientHeight + 5;
        setIsOverflowing(hasOverflow);
      }
    };

    checkOverflow();
    const timers = [
      setTimeout(checkOverflow, 100),
      setTimeout(checkOverflow, 500),
      setTimeout(checkOverflow, 1000),
    ];

    window.addEventListener("resize", checkOverflow);
    return () => {
      window.removeEventListener("resize", checkOverflow);
      timers.forEach(clearTimeout);
    };
  }, [description]);

  return (
    <section className="relative lg:ml-5 lg:skew-x-6">
      <div className="bg-brand-foreground relative">
        <Image src={quoto} alt="logo" className="absolute top-2 left-7" priority />

        <div className="px-8 py-10 pt-20! md:px-12.5 md:py-13.75 lg:-skew-x-6">
          <div className="space-y-2.5">
            <h2 className="font-ibm-sans text-xl font-normal text-black md:text-2xl">{name}</h2>
            <div className="relative">
              <div
                ref={descriptionRef}
                className="font-ibm-sans journal-description-content wrap-break-words line-clamp-10 space-y-4 overflow-hidden text-base font-normal text-black/70"
                dangerouslySetInnerHTML={{ __html: description }}
              />
              {isOverflowing && (
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="font-ibm-sans text-brand hover:text-brand/80 group mt-3 flex cursor-pointer items-center gap-1.5 text-sm font-medium transition-all"
                >
                  {t("common.readMore")}
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <Modal
        title={
          <div className="flex items-center gap-2 pr-8">
            <div className="bg-brand h-6 w-1 rounded-full" />
            <span className="font-ibm-sans text-xl font-medium text-black">{name}</span>
          </div>
        }
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        width={800}
        centered
        className="journal-description-modal"
        styles={{
          mask: {
            backdropFilter: "blur(4px)",
          },
          body: {
            padding: "12px 0",
          },
        }}
      >
        <div
          className="font-ibm-sans journal-description-content wrap-break-words scrollbar-thin scrollbar-thumb-brand/20 scrollbar-track-transparent max-h-[70vh] space-y-4 overflow-y-auto pr-2 text-base font-normal text-black/80"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </Modal>
    </section>
  );
}
