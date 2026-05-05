import { apiClient } from "../client";
import {
  BillingInvoiceCreateBody,
  BillingInvoiceCreateResponse,
  PublishArticleBody,
  UserAccountResponse,
} from "@/types";

function getBillingBaseUri(): string {
  const dedicated = (process.env.NEXT_PUBLIC_BILLING_URL || "").replace(/\/+$/, "");
  if (dedicated) return dedicated;

  const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");
  // Strip /api suffix so billing mounts at the root: https://host/billing/api/v1
  const rootUrl = apiUrl.replace(/\/api\/?$/, "");
  return rootUrl.includes("/billing/api/v1") ? rootUrl : `${rootUrl}/billing/api/v1`;
}

const urls = {
  invoiceCreate: () => `${getBillingBaseUri()}/invoice/create`,
  userAccount: () => `${getBillingBaseUri()}/users/account`,
  publishArticle: () => `${getBillingBaseUri()}/payments/publish-article`,
};

export const paymentService = {
  getUserAccount: async (): Promise<UserAccountResponse> => {
    const response = await apiClient.get<UserAccountResponse>(urls.userAccount());
    return response.data;
  },

  invoiceCreate: async (body: BillingInvoiceCreateBody): Promise<BillingInvoiceCreateResponse> => {
    const response = await apiClient.post<BillingInvoiceCreateResponse>(urls.invoiceCreate(), body);
    return response.data;
  },

  publishArticle: async (body: PublishArticleBody, idempotencyKey: string) => {
    const response = await apiClient.post(urls.publishArticle(), body, {
      headers: {
        "Idempotency-Key": idempotencyKey,
      },
    });
    return response.data;
  },
};
