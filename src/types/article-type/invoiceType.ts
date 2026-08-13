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
