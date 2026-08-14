import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data will be considered stale after 5 minutes
      staleTime: 5 * 60 * 1000,
      // Cache will be garbage collected after 30 minutes
      gcTime: 30 * 60 * 1000,
      /**
       * Bitta urinish. Ko'rishlar soni backendda `GET /articles/detail/:id` va
       * `GET /journal/detail/:id` chaqirilganda oshadi, shuning uchun uch marta
       * qayta urinish bitta tashrifni to'rttagacha ko'paytirib yuborardi.
       */
      retry: 1,
      /**
       * Oynaga qaytish ko'rish emas. Bu `true` bo'lganda foydalanuvchi boshqa
       * tabga o'tib qaytgan har safar detail so'rovi qaytadan yuborilar va
       * hisoblagich oshib ketardi — ochiq qoldirilgan tab kun bo'yi ko'rish
       * yozib turardi.
       */
      refetchOnWindowFocus: false,
    },
    mutations: {
      // Retry mutations once
      retry: 1,
    },
  },
});

export default queryClient;
