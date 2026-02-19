import { getRequestConfig } from 'next-intl/server';
import { cookies } from 'next/headers';

export const locales = ['uz', 'ru', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'uz';

export default getRequestConfig(async () => {
    const cookieStore = await cookies();
    const localeCookie = cookieStore.get('locale')?.value;
    const locale = locales.includes(localeCookie as Locale) ? localeCookie as Locale : defaultLocale;

    return {
        locale,
        messages: (await import(`./locales/${locale}.json`)).default,
    };
});
