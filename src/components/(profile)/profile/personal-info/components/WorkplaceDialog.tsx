"use client";

import { useEffect, useRef, useState } from "react";
import { Search, Loader2 } from "lucide-react";
import type { InputRef } from "antd";
import { Input, message } from "antd";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { GradientButton } from "@/components/ui";
import { useCreateOrganizationQuery, useOrganizationQuery } from "@/lib/api/hooks/useOrganization";
import { useUserProfile } from "@/lib/api/hooks/useUser";
import { useTranslation } from "@/contexts/TranslationContext";
import { Organization } from "@/types";

import { OrganizationItem } from "./OrganizationItem";

const SCROLL_THRESHOLD = 50;

interface WorkplaceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialPosition?: string;
  initialOrgId?: number | null;
  initialOrgName?: string;
}

export function WorkplaceDialog({
  open,
  onOpenChange,
  initialPosition = "",
  initialOrgId = null,
  initialOrgName = "",
}: WorkplaceDialogProps) {
  const { t } = useTranslation();
  const [search, setSearch] = useState(initialOrgName);
  const [position, setPosition] = useState(initialPosition);
  const [selectedOrgId, setSelectedOrgId] = useState<number | null>(initialOrgId);
  const positionRef = useRef<InputRef>(null);

  useEffect(() => {
    if (open) {
      setSearch(initialOrgName);
      setPosition(initialPosition);
      setSelectedOrgId(initialOrgId);
    }
  }, [open, initialOrgId, initialOrgName, initialPosition]);

  const { refetch: refetchUser } = useUserProfile();
  const {
    resData: organizations,
    isLoading,
    setName,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useOrganizationQuery();
  const createMutation = useCreateOrganizationQuery();

  useEffect(() => {
    const timer = setTimeout(() => setName(search), 500);
    return () => clearTimeout(timer);
  }, [search, setName]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    const nearBottom = scrollHeight - scrollTop <= clientHeight + SCROLL_THRESHOLD;
    if (nearBottom && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const handleSave = async () => {
    if (!selectedOrgId || !position) return;
    try {
      await createMutation.mutateAsync({
        organization_id: selectedOrgId,
        position_name: position,
      });
      message.success(t("profile.workplace.saveSuccess"));
      onOpenChange(false);
      refetchUser();
    } catch {
      message.error(t("profile.workplace.saveError"));
    }
  };

  const canSave = !!selectedOrgId && !!position;
  const showEmpty = organizations.length === 0 && !isLoading;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-none! p-8 sm:max-w-2xl">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-2xl font-bold text-[#1E293B]">
            {t("profile.workplace.modalTitle")}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="relative">
            <span className="absolute top-1/2 left-4 -translate-y-1/2 text-zinc-400">
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Search className="h-5 w-5" />
              )}
            </span>
            <Input
              placeholder={t("profile.workplace.searchPlaceholder")}
              className="h-14 rounded-none! border-zinc-200 pl-12 text-lg"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setSelectedOrgId(null);
              }}
            />
          </div>

          <div
            onScroll={handleScroll}
            className="custom-scrollbar max-h-[350px] space-y-1 overflow-y-auto pr-2"
          >
            {organizations.map((org: Organization) => (
              <OrganizationItem
                key={org.id}
                name={org.name}
                address={org.address}
                isSelected={selectedOrgId === org.id}
                onSelect={() => {
                  setSelectedOrgId(org.id);
                  setSearch(org.name);
                  setTimeout(() => positionRef.current?.focus(), 0);
                }}
              />
            ))}
            {isFetchingNextPage && (
              <div className="flex items-center justify-center p-4">
                <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
              </div>
            )}
            {showEmpty && (
              <div className="py-8 text-center text-zinc-500">
                {t("profile.workplace.noOrganizations")}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-[15px] font-medium text-zinc-600">
              {t("profile.workplace.positionLabel")} <span className="text-red-500">*</span>
            </label>
            <Input
              ref={positionRef}
              placeholder={t("profile.workplace.positionPlaceholder")}
              className="h-14 rounded-none! border-zinc-200 text-lg"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter className="mt-8">
          <GradientButton
            onClick={handleSave}
            disabled={!canSave}
            isLoading={createMutation.isPending}
          >
            {t("common.save")}
          </GradientButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
