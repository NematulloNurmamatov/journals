"use client";

import { GradientButton } from '@/components/ui';
import { UserProfileData } from '@/types/user-type/userProfileType';
import { Edit } from 'lucide-react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userProfileSchema, UserProfileFormValues } from "@/lib/validations";
import { Form, FormField } from "@/components/ui/form";
import { FormInput, FormDate } from "../formField";

interface PersonalDetailsFormProps {
    userData: UserProfileData;
}

export function PersonalDetailsForm({ userData }: PersonalDetailsFormProps) {
    const form = useForm<UserProfileFormValues>({
        resolver: zodResolver(userProfileSchema),
        defaultValues: {
            full_name: userData.full_name || '',
            phone: userData.phone || '',
            email: userData.email || '',
            science_id: userData.science_id || '',
            orcid_id: userData.orcid_id || '',
            academic_degree: userData.academic_degree || '',
            academic_title: userData.academic_title || '',
            birth_date: "", 
        },
    });

    const onSubmit = (data: UserProfileFormValues) => {
        console.log("Form data:", data);
    };

    const onError = (errors: any) => {
        console.error('❌ Form validation errors:', errors)
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit, onError)}
                className="w-full"
                noValidate
            >
                <div className='space-y-2.5'>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5'>
                        <FormField
                            control={form.control}
                            name="full_name"
                            render={({ field }) => (
                                <FormInput
                                    label="FIO"
                                    placeholder="FIO kiriting"
                                    {...field}
                                />
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="birth_date"
                            render={({ field }) => (
                                <FormDate
                                    label="Tug'ilgan sana"
                                    placeholder="DD.MM.YYYY"
                                    value={field.value}
                                    onChange={(date) => field.onChange(date ? date.toISOString() : undefined)}
                                />
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                                <FormInput
                                    label="Telefon raqam"
                                    placeholder="+998..."
                                    {...field}
                                />
                            )}
                        />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        <FormField
                            control={form.control}
                            name="science_id"
                            render={({ field }) => (
                                <FormInput
                                    label="Science ID"
                                    placeholder="Science ID"
                                    {...field}
                                />
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="orcid_id"
                            render={({ field }) => (
                                <FormInput
                                    label="ORCID ID"
                                    placeholder="ORCID ID"
                                    {...field}
                                />
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormInput
                                    label="Elektron manzilingiz"
                                    placeholder="email@example.com"
                                    {...field}
                                />
                            )}
                        />

                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2  gap-2.5'>
                        <FormField
                            control={form.control}
                            name="academic_title"
                            render={({ field }) => (
                                <FormInput
                                    label="Ilmiy unvon"
                                    placeholder="PhD"
                                    {...field}
                                />
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="academic_degree"
                            render={({ field }) => (
                                <FormInput
                                    label="Ta'lim darajangiz"
                                    placeholder="Magistr"
                                    {...field}
                                />
                            )}
                        />
                    </div>
                </div>
                <div className="pt-4 flex justify-start">
                    <GradientButton
                        variant='outline'
                        type="submit"
                    >
                        <span>Saqlash</span>
                        <Edit className="w-5 h-5 ml-auto" />
                    </GradientButton>
                </div>
            </form>
        </Form>
    );
}
