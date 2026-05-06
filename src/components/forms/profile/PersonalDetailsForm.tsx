"use client";

import { GradientButton } from "@/components/ui";
import { UserProfileData } from "@/types/user-type/userProfileType";
import { Edit } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userProfileSchema, UserProfileFormValues } from "@/lib/validations";
import { Form, FormField } from "@/components/ui/form";
import { FormInput, FormSelect } from "../formField";
import { educationLevelsArray, getAcademicDegreeCode } from "@/constants";
import { formatOrcidId } from "@/lib/utils";

import { useUpdateProfile } from "@/lib/api/hooks/useUser";
import { message } from "antd";
import { useTranslation } from "@/contexts/TranslationContext";

interface PersonalDetailsFormProps {
  userData: UserProfileData;
}

export function PersonalDetailsForm({ userData }: PersonalDetailsFormProps) {
  const updateProfile = useUpdateProfile();
  const { t, locale } = useTranslation();

  const parts = (userData.full_name || "").split(" ");
  const lastName = parts[0] || "";
  const firstName = parts[1] || "";
  const patronymic = parts.slice(2).join(" ") || "";

  const form = useForm<UserProfileFormValues>({
    resolver: zodResolver(userProfileSchema),
    defaultValues: {
      full_name: userData.full_name || "",
      phone: userData.phone || "",
      email: userData.email || "",
      science_id: userData.science_id || "",
      academic_degree: getAcademicDegreeCode(userData.academic_degree || ""),
      academic_title: userData.academic_title || "",
      city: userData.city || "",
      first_name: firstName,
      last_name: lastName,
      patronymic: patronymic,
      orcid_id: userData.orcid_id ? formatOrcidId(userData.orcid_id) : "",
    },
  });

  const onSubmit = async (values: UserProfileFormValues) => {
    try {
      const cleanedOrcidId = values.orcid_id ? values.orcid_id.replace(/-/g, "") : "";

      const updateData = {
        academic_degree: getAcademicDegreeCode(values.academic_degree || "") || null,
        academic_title: values.academic_title || null,
        email: values.email || null,
        orcid_id: cleanedOrcidId || null,
      };

      await updateProfile.mutateAsync(updateData);
      message.success(t("profile.personalInfo.updateSuccess"));
      form.reset(values);
    } catch (error) {
      console.error("Profile update error:", error);
      message.error(t("profile.personalInfo.updateError"));
    }
  };

  const onError = (errors: any) => {
    console.error("❌ Form validation errors:", errors);
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit, onError)} className="w-full" noValidate>
          <div className="space-y-4">
            {/* Name Section as Cards */}
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
              {[
                {
                  name: "last_name",
                  label: t("profile.personalInfo.lastName"),
                  placeholder: "JO'RAYEV",
                },
                {
                  name: "first_name",
                  label: t("profile.personalInfo.firstName"),
                  placeholder: "FAYZULLO",
                },
                {
                  name: "patronymic",
                  label: t("profile.personalInfo.patronymic"),
                  placeholder: "OTABEK O'G'LI",
                },
              ].map((fieldData) => (
                <FormField
                  key={fieldData.name}
                  control={form.control}
                  name={fieldData.name as any}
                  render={({ field }) => <FormInput label={fieldData.label} {...field} />}
                  disabled
                />
              ))}
            </div>

            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
              <FormField
                control={form.control}
                name="science_id"
                render={({ field }) => (
                  <FormInput
                    label={t("profile.scienceId")}
                    placeholder="Science ID"
                    disabled
                    {...field}
                  />
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormInput
                    label={t("profile.phoneNumber")}
                    placeholder="+998..."
                    disabled
                    {...field}
                  />
                )}
              />
              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormInput
                    label={t("profile.personalInfo.city")}
                    placeholder="Toshkent shahri"
                    disabled
                    {...field}
                  />
                )}
              />

              <FormField
                control={form.control}
                name="academic_degree"
                render={({ field }) => (
                  <FormSelect
                    label={t("profile.personalInfo.academicDegree")}
                    placeholder={t("profile.personalInfo.selectAcademicDegree")}
                    options={educationLevelsArray.map((level) => ({
                      value: level.code,
                      label: (level.label as Record<string, string>)[locale] || level.label.uz,
                    }))}
                    {...field}
                  />
                )}
              />
              <FormField
                control={form.control}
                name="orcid_id"
                render={({ field }) => (
                  <FormInput
                    label={t("profile.personalInfo.orcidId")}
                    placeholder="0000-0000-0000-0000"
                    {...field}
                    onChange={(value) => {
                      field.onChange(formatOrcidId(String(value)));
                    }}
                    disabled
                  />
                )}
              />
              <FormField
                control={form.control}
                name="academic_title"
                render={({ field }) => (
                  <FormInput
                    label={t("profile.personalInfo.academicTitle")}
                    placeholder="PhD"
                    {...field}
                  />
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormInput
                    label={t("profile.email")}
                    placeholder="email@example.com"
                    {...field}
                  />
                )}
              />
            </div>
          </div>
          <div className="flex justify-start pt-6">
            <GradientButton
              variant="outline"
              type="submit"
              isLoading={updateProfile.isPending}
              disabled={!form.formState.isDirty || updateProfile.isPending}
            >
              <span>{t("common.save")}</span>
              <Edit className="ml-auto h-5 w-5" />
            </GradientButton>
          </div>
        </form>
      </Form>
    </>
  );
}
