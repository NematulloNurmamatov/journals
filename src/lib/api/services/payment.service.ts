import { apiClient } from "../client";
import {
  BillingInvoiceCreateBody,
  BillingInvoiceCreateResponse,
  PublishArticleBody,
  UserAccountResponse,
} from "@/types";

const rawBaseUri = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");
const BILLING_BASE_URI = rawBaseUri.includes("/billing/api/v1")
  ? rawBaseUri
  : `${rawBaseUri}/billing/api/v1`;

const urls = {
  invoiceCreate: `${BILLING_BASE_URI}/invoice/create`,
  userAccount: `${BILLING_BASE_URI}/users/account`,
  publishArticle: `${BILLING_BASE_URI}/payments/publish-article`,
};

export const paymentService = {
  getUserAccount: async (): Promise<UserAccountResponse> => {
    const response = await apiClient.get<UserAccountResponse>(urls.userAccount);
    return response.data;
  },

  invoiceCreate: async (
    body: BillingInvoiceCreateBody,
  ): Promise<BillingInvoiceCreateResponse> => {
    const response = await apiClient.post<BillingInvoiceCreateResponse>(
      urls.invoiceCreate,
      body,
    );
    return response.data;
  },

  publishArticle: async (body: PublishArticleBody, idempotencyKey: string) => {
    const response = await apiClient.post(urls.publishArticle, body, {
      headers: {
        "Idempotency-Key": idempotencyKey,
      },
    });
    return response.data;
  },
};
