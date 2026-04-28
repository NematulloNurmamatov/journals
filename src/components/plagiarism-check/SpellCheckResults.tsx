import React from "react";
import { FileText } from "lucide-react";
import { SpellCheckResult } from "@/types/article-type/userApplicationType";
import { fullDateTimeFormat } from "@/utils";
import { cn } from "@/lib/utils";

interface SpellCheckResultsProps {
  spellCheckResults?: SpellCheckResult[];
}

function ResultFileLink({ fileName, fileUrl }: { fileName: string; fileUrl: string }) {
  return (
    <a
      href={fileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "border-border bg-muted/30 flex items-center gap-2 rounded-lg border p-4 text-sm font-medium",
        "text-blue hover:bg-muted transition-colors hover:underline",
      )}
    >
      <FileText className="h-5 w-5 shrink-0" aria-hidden />
      <span className="break-all">{fileName}</span>
    </a>
  );
}

const SpellCheckResults: React.FC<SpellCheckResultsProps> = ({ spellCheckResults = [] }) => {
  if (!spellCheckResults.length) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-foreground mb-4 text-xl font-bold">Imlo tekshiruvi natijalari</h2>
      <div className="space-y-4">
        {spellCheckResults.map((result, index) => {
          const resultFileName = result.result_file
            ? result.result_file.split("/").pop() || "Natija fayli"
            : "Natija fayli";

          return (
            <div key={result.id ?? index} className="space-y-3">
              <div className="border-border bg-card rounded-lg border p-4">
                <div className="mb-3">
                  <p className="text-muted-foreground mb-1 text-sm">Tekshirilgan vaqt:</p>
                  <p className="text-foreground text-base font-medium">
                    {result.result_time ? fullDateTimeFormat(result.result_time) : "—"}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {result.result_file ? (
                    <ResultFileLink fileName={resultFileName} fileUrl={result.result_file} />
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SpellCheckResults;
