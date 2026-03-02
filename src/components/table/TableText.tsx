import React from "react";
import { cn } from "@/lib/utils";

interface TableTextProps {
  text: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

const TableText: React.FC<TableTextProps> = ({ text, onClick, disabled = false, className }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "hover:text-brand line-clamp-2 flex-1 text-left text-[14px] font-medium text-zinc-900 hover:underline disabled:pointer-events-none disabled:text-zinc-900 sm:text-base dark:text-zinc-100 dark:disabled:text-zinc-100",
        className,
      )}
    >
      {text ?? "-"}
    </button>
  );
};

export default TableText;
