"use client";

interface OrganizationItemProps {
  name: string;
  address?: string;
  isSelected: boolean;
  onSelect: () => void;
}

export function OrganizationItem({ name, address, isSelected, onSelect }: OrganizationItemProps) {
  return (
    <div
      onClick={onSelect}
      className={`cursor-pointer border p-4 text-[15px] font-medium transition-colors ${
        isSelected
          ? "border-blue-200 bg-blue-50 text-blue-700"
          : "border-transparent text-zinc-700 hover:bg-zinc-50"
      }`}
    >
      <div className="uppercase">{name}</div>
      {address && <div className="mt-1 text-xs font-normal text-zinc-400">{address}</div>}
    </div>
  );
}
