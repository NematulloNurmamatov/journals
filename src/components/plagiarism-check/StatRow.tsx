import React from "react";
import { cn } from "@/lib/utils";

interface StatRowProps {
  label: string;
  value: React.ReactNode;
  isOdd: boolean;
  isLast?: boolean;
}

const StatRow: React.FC<StatRowProps> = ({ label, value, isOdd, isLast = false }) => {
  return (
    <>
      <div
        className={cn(
          "flex items-center justify-between px-4 py-3",
          isOdd ? "bg-muted/50" : "bg-card",
        )}
      >
        <span className="text-muted-foreground text-sm font-medium">{label}</span>
        <div className="text-right">{value}</div>
      </div>
      {!isLast && <div className="border-border border-b" />}
    </>
  );
};

export default StatRow;
