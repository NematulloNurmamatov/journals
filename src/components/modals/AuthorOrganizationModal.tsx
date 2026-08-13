"use client";

import React, { useState, useEffect, useRef, useCallback, UIEvent, ChangeEvent } from "react";
import { useTranslation } from "@/contexts/TranslationContext";
import { Modal, Input, Button, Spin, message, Alert } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import trueIcon from "@/assets/image/icon/true.svg";
import searchIcon from "@/assets/image/icon/search-normal.svg";
import { useOrganizationQuery } from "@/lib/api";
import { useAppDispatch } from "@/redux";
import { updateAuthorOrganization } from "@/redux";
import { useAuthorAffiliationMutate } from "@/lib/api";
import Image from "next/image";

interface AuthorOrganizationModalProps {
  open: boolean;
  onCancel: () => void;
  authorId: number;
  authorName: string;
  authorScienceId: string;
  onComplete: () => void;
}

const AuthorOrganizationModal: React.FC<AuthorOrganizationModalProps> = ({
  open,
  onCancel,
  authorId,
  authorName,
  authorScienceId,
  onComplete,
}) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { mutate: createAuthorAffiliationMutate, isPending: isSaving } =
    useAuthorAffiliationMutate();
  const {
    resData: organizations,
    setName,
    isLoading: isLoadingOrganizations,
    isFetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useOrganizationQuery();

  const [selectedOrganizationId, setSelectedOrganizationId] = useState<number | null>(null);
  const [positionName, setPositionName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const listContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setSelectedOrganizationId(null);
      setPositionName("");
      setSearchTerm("");
    }
  }, [open]);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    setName(value);
  };

  const handleScroll = useCallback(
    (e: UIEvent<HTMLDivElement>) => {
      const target = e.currentTarget;
      const bottom = target.scrollHeight - target.scrollTop <= target.clientHeight + 50;

      if (bottom && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    [hasNextPage, isFetchingNextPage, fetchNextPage],
  );

  const handleSave = () => {
    if (!selectedOrganizationId) {
      message.warning(t("components.workplaceModal.selectOrganization"));
      return;
    }

    if (!positionName.trim()) {
      message.warning(t("components.workplaceModal.enterPosition"));
      return;
    }

    const selectedOrg = organizations.find((org) => org.id === selectedOrganizationId);

    if (selectedOrg) {
      createAuthorAffiliationMutate(
        {
          author_id: authorId,
          organization_id: selectedOrg.id,
          position_name: positionName.trim(),
        },
        {
          onSuccess: (response) => {
            dispatch(
              updateAuthorOrganization({
                authorId,
                organization: {
                  id: selectedOrg.id,
                  name: selectedOrg.name,
                },
                position_name: positionName.trim(),
                affiliation_id: response?.data?.id,
              }),
            );
            message.success(t("components.workplaceModal.createdSuccess"));
            onComplete();
          },
          onError: (error) => {
            console.error("Error creating author affiliation:", error);
            message.error(t("components.workplaceModal.createError"));
          },
        },
      );
    }
  };

  const handleClose = () => {
    onCancel();
    setSelectedOrganizationId(null);
    setPositionName("");
    setSearchTerm("");
  };

  const isDataLoading = isLoadingOrganizations || isFetching;

  return (
    <Modal
      title={t("components.workplaceModal.titleAuthor")}
      open={open}
      onCancel={handleClose}
      width={600}
      footer={null}
      closeIcon={<span className="text-2xl text-gray-600 hover:text-gray-800">×</span>}
    >
      <div className="mb-6">
        <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-300">
            <span className="text-xl text-gray-500">👤</span>
          </div>
          <div>
            <div className="text-base font-semibold text-gray-900">{authorName}</div>
            <div className="text-sm text-gray-600">Science ID: {authorScienceId}</div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <Input
          placeholder={t("components.workplaceModal.searchOrganization")}
          value={searchTerm}
          onChange={handleSearch}
          prefix={<Image src={searchIcon} alt="search" width={20} height={20} />}
          suffix={
            isDataLoading ? (
              <Spin indicator={<LoadingOutlined style={{ fontSize: 16 }} spin />} />
            ) : null
          }
          size="large"
          className="rounded-lg"
          disabled={isSaving}
        />

        <div
          ref={listContainerRef}
          onScroll={handleScroll}
          className="mt-3 max-h-70 overflow-y-auto rounded-lg border border-gray-200"
        >
          {isLoadingOrganizations ? (
            <div className="flex items-center justify-center py-8">
              <Spin indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} />
            </div>
          ) : organizations.length === 0 ? (
            <div className="py-6 text-center text-gray-500">
              {t("components.workplaceModal.organizationsNotFound")}
            </div>
          ) : (
            <>
              <div className="space-y-0">
                {organizations.map((org) => (
                  <div
                    key={org.id}
                    onClick={() => !isSaving && setSelectedOrganizationId(org.id)}
                    className={`cursor-pointer transition-colors hover:bg-gray-50 ${
                      selectedOrganizationId === org.id ? "bg-blue-50" : ""
                    } ${isSaving ? "cursor-not-allowed opacity-50" : ""}`}
                    style={{
                      border: "none",
                      padding: "14px 16px",
                    }}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="text-sm text-gray-800 uppercase">{org.name}</span>
                      {selectedOrganizationId === org.id && (
                        <Image src={trueIcon} alt="selected" className="h-5 w-5" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {isFetchingNextPage && (
                <div className="flex items-center justify-center py-4">
                  <Spin indicator={<LoadingOutlined style={{ fontSize: 20 }} spin />} />
                  <span className="ml-2 text-sm text-gray-500">Yuklanmoqda...</span>
                </div>
              )}
              {!hasNextPage && organizations.length > 10 && (
                <div className="py-3 text-center text-xs text-gray-400">
                  {t("components.workplaceModal.allLoaded")}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <div className="mb-6">
        <label className="mb-2 block text-sm font-medium text-gray-900">Lavozim</label>
        <Input
          placeholder={t("components.workplaceModal.enterPosition")}
          value={positionName}
          onChange={(e) => setPositionName(e.target.value)}
          size="large"
          className="rounded-lg"
          disabled={isSaving}
          maxLength={100}
        />
      </div>

      <Alert
        description={
          <div className="text-sm">
            Agar sizning o&apos;qish joyingiz yoki tashkilotingiz ro&apos;yxatda topilmasa, iltimos,
            tashkilotingiz STIR raqami va to&apos;liq nomini Telegram
            <a
              href="https://t.me/slib_support_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue font-medium underline hover:underline"
            >
              (@slib_support_bot)
            </a>{" "}
            orqali adminga yuboring.
          </div>
        }
        type="info"
        showIcon
        className="mb-6"
      />

      <Button
        type="primary"
        onClick={handleSave}
        disabled={!selectedOrganizationId || !positionName.trim() || isSaving}
        loading={isSaving}
        className="mt-2 h-12 w-full rounded-lg bg-blue-600 text-base font-medium hover:bg-blue-700"
        size="large"
      >
        {isSaving ? t("components.workplaceModal.saving") : t("common.save")}
      </Button>
    </Modal>
  );
};

export default AuthorOrganizationModal;
