"use client";

import { useEffect, useState } from "react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import {
    useArticleCreate,
    useJournalRequirements,
    useLanguages,
    useStudyFields,
    useUserProfile,
    useMainAuthor
} from "@/lib/api";
import { articleCreateFormSchema } from "@/lib/validations";
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { message } from "antd";
import {
    FormInput,
    FormMultiSelect,
    FormSelect,
    FormTag,
    FormReferences,
    FormTextarea
} from "@/components/forms";
import { AuthorWorkplaceSection } from "@/components/profile/AuthorWorkplaceSection";
import AddedAuthorField from "@/components/(profile)/article-create/AddedAuthorField";
import { FileUpload } from "@/components/shared";
import { useAppSelector, getSelectedAuthors, useAppDispatch, clearAuthors } from "@/redux";
import { useRouter } from "next/navigation";
import { GradientButton } from "@/components/ui";
import { ArticleSubmissionModal } from "@/components/modals";



interface ArticleCreateProps {
    id: number;
}

const ArticleCreate = ({ id }: ArticleCreateProps) => {
    const router = useRouter();
    const { data: requirementsData } = useJournalRequirements(id);
    const { data: languagesData, isLoading: isLanguagesLoading } = useLanguages();
    const { data: studyFieldsData, isLoading: isStudyFieldsLoading } = useStudyFields(id);
    const { data: mainAuthor } = useUserProfile();
    const { data: mainAuthorData } = useMainAuthor(
        mainAuthor?.data?.science_id || ''
    );
    const addedAuthors = useAppSelector(getSelectedAuthors());
    const { mutate: createArticle, isPending: isCreatingArticle } = useArticleCreate();
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(clearAuthors());
    }, [id]);

    const [isSubmissionModalOpen, setIsSubmissionModalOpen] = useState(false);
    const [isSubmissionSuccess, setIsSubmissionSuccess] = useState(false);
    const [isSubmissionError, setIsSubmissionError] = useState(false);
    const [submissionErrorMessage, setSubmissionErrorMessage] = useState<
        string | undefined
    >(undefined);

    const journalId = id ? Number(id) : 0;
    const isValidJournalId = journalId > 0 && !isNaN(journalId);

    const isExpertConclusionRequired = requirementsData?.data?.some(
        (req) => req.requirement === 'EXPERT_CONCLUSION'
    );

    const schema = articleCreateFormSchema;

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            journalId: id,
            study_fields_ids: [],
            language_id: undefined,
            name: {
                uz: '',
                ru: '',
                en: '',
            },
            tags: [],
            co_authors_count: 0,
            co_authors_ids: [],
            article_author_affiliation_ids: [],
            annotation: {
                uz: '',
                ru: '',
                en: '',
            },
            references: [],
            file: undefined,
            expert_conclusion_file: undefined,
        },
        mode: 'onBlur',
    });

    const onSubmit = async (data: z.infer<typeof schema>) => {
        try {
            if (!mainAuthor?.data?.job?.id) {
                message.error(
                    'Iltimos ish joyingizni qo\'shing'
                );
                return;
            }

            if (!isValidJournalId) {
                message.error(
                    'Journal mavjud emas'
                );
                return;
            }

            if (
                isExpertConclusionRequired &&
                (!data.expert_conclusion_file ||
                    data.expert_conclusion_file.trim() === '')
            ) {
                form.setError('expert_conclusion_file', {
                    type: 'manual',
                    message: 'Ekspert xulosasini yuklash shart'
                });
                return;
            }

            const coAuthorIds = addedAuthors.map((author) => author.id);

            const coAuthorsAffiliationIds = addedAuthors
                .filter(
                    (author) =>
                        author.id &&
                        author.organization_entered_manually === true
                )
                .map((author) => author.affiliation_id as number);

            const allAffiliationIds = coAuthorsAffiliationIds.filter(
                (id) => id !== null && id !== undefined
            ) as number[];

            const submissionPayload = {
                language_id: data.language_id,
                study_fields_ids: data.study_fields_ids,
                name: data.name,
                tags: data.tags,
                co_authors_count: addedAuthors.length + 1,
                co_authors_ids: [
                    mainAuthorData?.data?.id as number,
                    ...coAuthorIds,
                ],
                article_author_affiliation_ids: allAffiliationIds,
                annotation: data.annotation,
                file: data.file,
                expert_conclusion_file:
                    data.expert_conclusion_file &&
                        data.expert_conclusion_file.trim() !== ''
                        ? data.expert_conclusion_file
                        : null,
                doi: null,
                references: data.references.filter(
                    (ref) => ref && ref.trim() !== ''
                ),
            };

            setIsSubmissionModalOpen(true);
            setIsSubmissionSuccess(false);
            setIsSubmissionError(false);
            setSubmissionErrorMessage(undefined);

            // console.log(
            //     'submissionPayload: ',
            //     JSON.stringify(submissionPayload, null, 2)
            // );

            createArticle(
                {
                    body: submissionPayload,
                    journalId: data.journalId,
                },
                {
                    onSuccess: () => {
                        setIsSubmissionSuccess(true);
                        setIsSubmissionError(false);
                    },
                    onError: (error: any) => {
                        setIsSubmissionSuccess(false);
                        setIsSubmissionError(true);
                        setSubmissionErrorMessage(
                            error?.response?.data?.message ||
                            'Maqola topshirishda xatolik yuz berdi'
                        );
                    },
                }
            );
        } catch {
            setIsSubmissionModalOpen(true);
            setIsSubmissionSuccess(false);
            setIsSubmissionError(true);
        }
    };

    const handleFormError = () => {
        message.error('Iltimos barcha majburiy maydonlarni to\'ldiring');
    };

    const handleModalOk = () => {
        setIsSubmissionModalOpen(false);
        if (isSubmissionSuccess) {
            router.push(`/my-applications`);
        }
    };

    const handleModalErrorOk = () => {
        setIsSubmissionModalOpen(false);
        setIsSubmissionError(false);
        setSubmissionErrorMessage(undefined);
    };

    return (
        <>
            <div className="py-5">
                <div className="flex w-full items-start justify-start">
                    <h2 className="text-3xl font-normal text-primary">
                        Maqola topshirish
                    </h2>
                </div>
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit, handleFormError)}
                        className="w-full mt-6"
                        noValidate
                    >
                        <div className="space-y-4 w-full">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full items-start">
                                <FormField
                                    control={form.control}
                                    name="name.uz"
                                    render={({ field }) => (
                                        <FormInput
                                            label="Maqola nomi (uzbek)"
                                            placeholder="Maqola nomi (uzbek)"
                                            value={field.value}
                                            onChange={field.onChange}
                                            required
                                        />
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="name.ru"
                                    render={({ field }) => (
                                        <FormInput
                                            label="Maqola nomi (russian)"
                                            placeholder="Maqola nomi (russian)"
                                            value={field.value}
                                            onChange={field.onChange}
                                            required
                                        />
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="name.en"
                                    render={({ field }) => (
                                        <FormInput
                                            label="Maqola nomi (english)"
                                            placeholder="Maqola nomi (english)"
                                            value={field.value}
                                            onChange={field.onChange}
                                            required
                                        />
                                    )}
                                />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full items-start">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full items-start">
                                    <FormField
                                        control={form.control}
                                        name="language_id"
                                        render={({ field }) => (
                                            <FormSelect
                                                label="Til"
                                                placeholder="Til"
                                                value={field.value}
                                                onChange={field.onChange}
                                                options={languagesData?.data?.map((language) => ({
                                                    label: language?.name?.uz,
                                                    value: language?.id,
                                                })) || []}
                                                loading={isLanguagesLoading}
                                                required
                                                disabled={isLanguagesLoading}
                                            />
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="study_fields_ids"
                                        render={({ field }) => {
                                            const childrenIds = new Set<number | string>();
                                            studyFieldsData?.data?.forEach((studyField) => {
                                                studyField?.children?.forEach((child) => {
                                                    childrenIds.add(child?.id);
                                                });
                                            });

                                            return (
                                                <FormMultiSelect
                                                    label="Fan yo'nalishlari"
                                                    placeholder="Fan yo'nalishlari"
                                                    value={field.value}
                                                    onChange={(selectedIds) => {
                                                        const filteredIds = selectedIds.filter((id) =>
                                                            childrenIds.has(id)
                                                        );
                                                        field.onChange(filteredIds);
                                                    }}
                                                    loading={isStudyFieldsLoading}
                                                    disabled={isStudyFieldsLoading}
                                                    treeData={studyFieldsData?.data?.map((studyField) => ({
                                                        title: studyField?.name?.uz || '',
                                                        value: studyField?.id,
                                                        key: studyField?.id,
                                                        children: studyField?.children?.map((child) => ({
                                                            title: child?.name?.uz || '',
                                                            value: child?.id,
                                                            key: child?.id,
                                                        })),
                                                    })) || []}
                                                    required
                                                />
                                            );
                                        }}
                                    />
                                </div>
                                <FormField
                                    control={form.control}
                                    name="tags"
                                    render={({ field }) => (
                                        <FormTag
                                            label="Kalit so'zlar"
                                            value={field.value}
                                            onChange={field.onChange}
                                            required
                                        />
                                    )}
                                />
                            </div>
                            <div className="w-full">
                                <FormItem>
                                    <FormLabel className="text-base font-normal text-gray-light-6 block mb-2">
                                        Sizning ish yoki o‘qish joyingiz
                                    </FormLabel>
                                    <AuthorWorkplaceSection />
                                </FormItem>
                            </div>
                            <div className="w-full">
                                <FormField
                                    control={form.control}
                                    name="co_authors_ids"
                                    render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormLabel className="text-lg font-medium text-black block mb-2">
                                                Hammuallif qo&apos;shish
                                            </FormLabel>
                                            <FormControl>
                                                <AddedAuthorField
                                                    value={field.value?.map(
                                                        (authorId) => ({
                                                            id: authorId,
                                                            full_name: '',
                                                            science_id: '',
                                                            organization:
                                                                undefined,
                                                            position_name:
                                                                undefined,
                                                        })
                                                    )}
                                                    onChange={(authors) => {
                                                        const authorIds =
                                                            authors.map(
                                                                (author) =>
                                                                    author.id
                                                            );
                                                        field.onChange(
                                                            authorIds
                                                        );
                                                    }}
                                                    mainAuthorId={
                                                        mainAuthorData?.data?.id
                                                    }
                                                    mainAuthorScienceId={
                                                        mainAuthorData?.data
                                                            ?.science_id
                                                    }
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="w-full">
                                <FormField
                                    control={form.control}
                                    name="references"
                                    render={({ field }) => (
                                        <FormReferences
                                            label="Adabiyotlar"
                                            value={field.value}
                                            onChange={field.onChange}
                                            placeholder="Adabiyot manbasini kiriting"
                                            addButtonText="Adabiyot qo'shish"
                                            required
                                        />
                                    )}
                                />
                            </div>
                            <div className="space-y-4">
                                <FormField
                                    control={form.control}
                                    name="annotation.uz"
                                    render={({ field }) => (
                                        <FormTextarea
                                            label="Annotatsiya (uzbek)"
                                            placeholder="Annotatsiya kiriting"
                                            value={field.value}
                                            onChange={field.onChange}
                                            required
                                            rows={4}
                                            maxLength={1500}
                                        />
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="annotation.ru"
                                    render={({ field }) => (
                                        <FormTextarea
                                            label="Annotatsiya (russian)"
                                            placeholder="Annotatsiya kiriting"
                                            value={field.value}
                                            onChange={field.onChange}
                                            required
                                            rows={4}
                                            maxLength={1500}
                                        />
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="annotation.en"
                                    render={({ field }) => (
                                        <FormTextarea
                                            label="Annotatsiya (english)"
                                            placeholder="Annotatsiya kiriting"
                                            value={field.value}
                                            onChange={field.onChange}
                                            required
                                            rows={4}
                                            maxLength={1500}
                                        />
                                    )}
                                />
                            </div>
                            <div className="grid lg:grid-cols-2 gap-6 items-start">
                                <FormField
                                    control={form.control}
                                    name="file"
                                    render={({
                                        field: { onChange, value }
                                    }) => (
                                        <FormItem>
                                            <FormLabel className="text-base font-normal text-black block mb-2">
                                                Maqola fayli
                                                <span className="text-destructive ml-1">
                                                    *
                                                </span>
                                            </FormLabel>
                                            <FormControl>
                                                <FileUpload
                                                    key="content_file"
                                                    value={value as string | null | undefined ?? null}
                                                    onChange={onChange}
                                                    bucket="PRIVATE"
                                                    filename="article"
                                                    helperText="Maqola fayli formati: (.docx 20mb)"
                                                    accept=".docx"
                                                    maxSizeMB={20}
                                                    preferLocalPreview={true}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                {requirementsData?.data?.some(
                                    (req) =>
                                        req.requirement === 'EXPERT_CONCLUSION'
                                ) && (
                                        <FormField
                                            control={form.control}
                                            name="expert_conclusion_file"
                                            render={({
                                                field: { onChange, value },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-base font-normal text-black block mb-2">
                                                        Ekspert xulosasini yuklash
                                                        <span className="text-destructive ml-1">
                                                            *
                                                        </span>
                                                    </FormLabel>
                                                    <FormControl>
                                                        <FileUpload
                                                            key="expert_conclusion_file"
                                                            value={value as File | null | undefined ?? null}
                                                            onChange={onChange}
                                                            bucket="PUBLIC"
                                                            filename="expert-conclusion"
                                                            helperText="Ekspert xulosasini yuklash formati: (.pdf 20mb)"
                                                            accept=".pdf"
                                                            maxSizeMB={20}
                                                            preferLocalPreview={true}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    )}
                            </div>
                        </div>
                        <div className="pt-6">
                            <div className="flex justify-start gap-4">
                                <GradientButton
                                    type="submit"
                                    isLoading={isCreatingArticle}
                                    disabled={isCreatingArticle || !isValidJournalId}
                                    className="bg-primary px-8 py-3 h-auto font-medium rounded-md transition-all duration-200 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isCreatingArticle
                                        ? 'Yuklanmoqda...'
                                        : 'Maqola topshirish'}
                                </GradientButton>
                            </div>
                        </div>
                    </form>
                </Form>
            </div>
            <ArticleSubmissionModal
                open={
                    isCreatingArticle ||
                    isSubmissionModalOpen ||
                    isSubmissionSuccess ||
                    isSubmissionError
                }
                isLoading={
                    isCreatingArticle && !isSubmissionSuccess && !isSubmissionError
                }
                isSuccess={isSubmissionSuccess}
                isError={isSubmissionError}
                errorMessage={submissionErrorMessage}
                onOk={handleModalOk}
                onErrorOk={handleModalErrorOk}
            />
        </>
    );
};

export default ArticleCreate;