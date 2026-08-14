"use client";

import React, { useState, useEffect, useRef } from "react";
import { useSearchAuthor } from "@/lib/api";
import { Input, Button, message } from "antd";
import { formatScienceId } from "@/utils";
import Image from "next/image";
import { SearchAuthorResponseType } from "@/types";
import { addAuthor, removeAuthor } from "@/redux";
import { getSelectedAuthors, useAppDispatch, useAppSelector } from "@/redux";
import { AuthorOrganizationModal } from "@/components";
import { useTranslation } from "@/contexts/TranslationContext";
import avatar from "@/assets/image/icon/avatar.svg";
import plusIcon from "@/assets/image/icon/addedIcon.svg";

interface AddedAuthorFieldProps {
  value?: Array<{
    id: number;
    full_name: string;
    science_id: string;
    organization?: { id: number; name: string };
    position_name?: string;
    affiliation_id?: number;
  }>;
  onChange?: (
    authors: Array<{
      id: number;
      full_name: string;
      science_id: string;
      organization?: { id: number; name: string };
      position_name?: string;
      affiliation_id?: number;
    }>,
  ) => void;
  mainAuthorId?: number;
  mainAuthorScienceId?: string;
}

const AddedAuthorField: React.FC<AddedAuthorFieldProps> = ({
  onChange,
  mainAuthorId,
  mainAuthorScienceId,
}) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { mutate: searchUserMutate, isPending } = useSearchAuthor();
  const [searchValue, setSearchValue] = useState("");
  const addedAuthors = useAppSelector(getSelectedAuthors());
  const [showOrgModal, setShowOrgModal] = useState(false);
  const [pendingAuthor, setPendingAuthor] = useState<{
    id: number;
    full_name: string;
    science_id: string;
  } | null>(null);
  const prevAddedAuthorsIdsRef = useRef<string>(
    JSON.stringify(addedAuthors.map((a) => a.id).sort()),
  );

  useEffect(() => {
    const currentAuthorIds = JSON.stringify(addedAuthors.map((a) => a.id).sort());
    const authorsListChanged = prevAddedAuthorsIdsRef.current !== currentAuthorIds;

    if (authorsListChanged && onChange) {
      prevAddedAuthorsIdsRef.current = currentAuthorIds;
      onChange(addedAuthors);
    }
  }, [addedAuthors]);

  const isValidScienceId = (value: string): boolean => {
    const regex = /^[A-Z]{3}-\d{4}-\d{4}$/;
    return regex.test(value);
  };

  const normalizeScienceId = (value?: string | null) => value?.toLowerCase().trim() ?? "";

  const isAuthorAlreadyAdded = (scienceId: string): boolean => {
    const normalizedId = normalizeScienceId(scienceId);
    return addedAuthors.some((author) => normalizeScienceId(author.science_id) === normalizedId);
  };

  const handleSearch = () => {
    const trimmedValue = searchValue.trim();

    if (!trimmedValue) {
      message.warning(t("articleCreate.enterScienceId"));
      return;
    }

    if (!isValidScienceId(trimmedValue)) {
      message.error(t("articleCreate.scienceIdError"));
      return;
    }

    if (normalizeScienceId(trimmedValue) === normalizeScienceId(mainAuthorScienceId)) {
      message.warning(t("articleCreate.isThisYourId"));
      return;
    }

    if (isAuthorAlreadyAdded(trimmedValue)) {
      message.warning(t("articleCreate.authorAlreadyAdded"));
      return;
    }

    searchUserMutate(trimmedValue, {
      onSuccess: (data: SearchAuthorResponseType) => {
        if (data?.data) {
          if (mainAuthorId && data.data.id === mainAuthorId) {
            message.warning(t("articleCreate.isThisYourId"));
            setSearchValue("");
            return;
          }

          const authorData = {
            id: data.data.id,
            full_name: data.data.full_name,
            science_id: data.data.science_id,
          };

          const hasOrganization = data.data.job?.organization_id;
          const hasPosition = data.data.job?.position_name;

          if (hasOrganization && hasPosition && data.data.job && data.data.job.organization_id) {
            dispatch(
              addAuthor({
                ...authorData,
                organization: {
                  id: data.data.job.organization_id,
                  name: data.data.job?.organization_name || "",
                },
                position_name: data.data.job.position_name || "",
                organization_entered_manually: false,
              }),
            );
            setSearchValue("");
            message.success(t("articleCreate.authorAddedSuccessfully"));
          } else {
            dispatch(addAuthor(authorData));
            setPendingAuthor(authorData);
            setSearchValue("");
            setShowOrgModal(true);
          }
        } else {
          message.error(t("articleCreate.authorNotFound"));
        }
      },
      onError: () => {
        message.error(t("articleCreate.authorNotFoundRetry"));
      },
    });
  };

  const handleRemoveAuthor = (authorId: number, authorName: string) => {
    dispatch(removeAuthor(authorId));
    message.info(`${t("articleCreate.authorDeleted")}: ${authorName}`);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatScienceId(e.target.value);
    setSearchValue(formatted);
  };

  const handleModalComplete = () => {
    setShowOrgModal(false);
    setPendingAuthor(null);
  };

  const handleModalCancel = () => {
    setShowOrgModal(false);
    if (pendingAuthor) {
      dispatch(removeAuthor(pendingAuthor.id));
    }
    setPendingAuthor(null);
  };

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center gap-2">
        <Input
          value={searchValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyPress}
          placeholder={t("articleCreate.enterScienceId")}
          className="border-input max-w-[440px] px-[14px] py-3 text-base"
          style={{
            borderRadius: "1px",
            fontSize: "16px",
            height: "48px",
            width: "100%",
          }}
          size="large"
          maxLength={14}
          disabled={isPending}
          status={searchValue && !isValidScienceId(searchValue) ? "error" : ""}
        />
        <Button
          type="primary"
          onClick={handleSearch}
          loading={isPending}
          size="large"
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
          style={{
            height: "48px",
            width: "48px",
          }}
          disabled={!searchValue.trim() || !isValidScienceId(searchValue) || isPending}
        >
          <Image src={plusIcon} alt="plus" width={24} height={24} />
        </Button>
      </div>

      {searchValue && !isValidScienceId(searchValue) && (
        <div className="text-gray-foreground text-xs">{t("articleCreate.scienceIdFormat")}</div>
      )}
      {addedAuthors.length > 0 ? (
        <div className="space-y-2">
          <div className="text-sm font-medium text-gray-700">{t("articleCreate.addedAuthors")}</div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {addedAuthors.map((author) => (
              <div
                key={author.id}
                className="rounded-md border border-gray-300 bg-white p-4 transition-all hover:border-blue-400 hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <Image src={avatar} alt="avatar" width={48} height={48} />
                    <div className="min-w-0 flex-1">
                      <div
                        className="truncate text-sm font-semibold text-black"
                        title={author.full_name}
                      >
                        {author.full_name}
                      </div>
                      <div className="text-foreground text-sm font-normal">
                        {t("applicant.scienceId")}{" "}
                        <span className="font-medium text-black">{author.science_id}</span>
                      </div>
                      {author.organization && (
                        <div className="text-foreground mt-1 truncate text-sm font-normal">
                          {author.organization.name}
                        </div>
                      )}
                      {author.position_name && (
                        <div className="mt-0.5 text-sm font-normal text-blue-600">
                          {author.position_name}
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveAuthor(author.id, author.full_name)}
                    className="text-destructive cursor-pointer text-sm font-medium underline"
                    aria-label={`Delete author ${author.full_name}`}
                  >
                    {t("common.delete")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {pendingAuthor && (
        <AuthorOrganizationModal
          open={showOrgModal}
          onCancel={handleModalCancel}
          authorId={pendingAuthor.id}
          authorName={pendingAuthor.full_name}
          authorScienceId={pendingAuthor.science_id}
          onComplete={handleModalComplete}
        />
      )}
    </div>
  );
};

export default AddedAuthorField;
