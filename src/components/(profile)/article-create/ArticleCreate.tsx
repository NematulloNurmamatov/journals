"use client";

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import {
    // useArticleCreate,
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


interface ArticleCreateProps {
    id: number;
}

const ArticleCreate = ({ id }: ArticleCreateProps) => {
    // const { mutate: createArticle } = useArticleCreate();
    const { data: requirementsData } = useJournalRequirements(id);
    const { data: languagesData, isLoading: isLanguagesLoading } = useLanguages();
    const { data: studyFieldsData, isLoading: isStudyFieldsLoading } = useStudyFields(id);
    const { data: mainAuthor } = useUserProfile();
    const { data: mainAuthorData } = useMainAuthor(
        mainAuthor?.data?.science_id || ''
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

    const onSubmit = (data: z.infer<typeof schema>) => {
        console.log(data);
    };

    const handleFormError = () => {
        console.log('error');
    };

    return (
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
                </form>
            </Form>
        </div>
    );
};

export default ArticleCreate;