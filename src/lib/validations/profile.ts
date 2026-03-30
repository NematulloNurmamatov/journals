import * as z from "zod";

export const userProfileSchema = z.object({
  full_name: z.string().min(1, { message: "F.I.O kiritilishi shart" }),
  phone: z.string().min(1, { message: "Telefon raqam kiritilishi shart" }),
  email: z.string().email({ message: "Elektron pochta noto'g'ri" }).optional().or(z.literal("")),
  science_id: z.string().optional(),
  orcid_id: z.string().optional(),
  academic_degree: z.string().optional(),
  academic_title: z.string().optional(),
  city: z.string().optional(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  patronymic: z.string().optional(),
});

export type UserProfileFormValues = z.infer<typeof userProfileSchema>;
