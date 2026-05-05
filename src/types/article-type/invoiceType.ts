export interface InvoiceCreateBody {
  application_id: number;
  article_id: number;
  callback_url: string;
  payment_category: string;
  payment_provider: string;
}

export interface InvoiceCreateData {
  payment_url: string;
  callback_url: string;
}

export interface InvoiceCreateResponse {
  status: number;
  code?: unknown;
  _code?: unknown;
  message?: unknown;
  data: InvoiceCreateData;
}

export function extractInvoicePaymentUrl(
  data: InvoiceCreateData | Record<string, unknown> | null | undefined,
): string | undefined {
  if (!data || typeof data !== "object") return undefined;
  const paymentUrl = (data as InvoiceCreateData).payment_url;
  if (typeof paymentUrl === "string" && /^https?:\/\//.test(paymentUrl)) {
    return paymentUrl;
  }
  for (const [key, value] of Object.entries(data)) {
    if (key === "callback_url") continue;
    if (typeof value === "string" && /^https?:\/\//.test(value)) {
      return value;
    }
  }
  return undefined;
}

// Billing API types
export enum PaymentMethodEnum {
  PAYME = "PAYME",
  CLICK = "CLICK",
  CASH = "CASH",
}

export interface BillingInvoiceCreateBody {
  account_id: number;
  amount: number;
  payment_provider: PaymentMethodEnum;
  redirect_url: string;
}

export interface BillingInvoiceCreateData {
  payment_url: string;
  redirect_url: string;
}

export interface BillingInvoiceCreateResponse {
  status: number;
  success: boolean;
  data: BillingInvoiceCreateData;
}

export interface UserAccountData {
  id: number;
  type: number;
  amount: number;
}

export interface UserAccountResponse {
  status: number;
  success: boolean;
  data: UserAccountData;
}

export interface PublishArticleBody {
  application_id: number;
  article_id: number;
  journal_id: number;
}
