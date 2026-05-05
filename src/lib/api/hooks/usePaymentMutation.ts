import { useMutation } from "@tanstack/react-query";
import { paymentService } from "../services/payment.service";
import { PaymentMethodEnum, PublishArticleBody } from "@/types";

export const usePaymentMutation = () => {
  const mutation = useMutation({
    mutationFn: async (
      body: PublishArticleBody & { amount: number; redirect_url: string },
    ) => {
      const accountResponse = await paymentService.getUserAccount();
      const accountId = accountResponse?.data?.id;

      if (!accountId) {
        throw new Error("Account ID not found");
      }

      const invoiceResponse = await paymentService.invoiceCreate({
        account_id: accountId,
        amount: body.amount,
        payment_provider: PaymentMethodEnum.PAYME,
        redirect_url: body.redirect_url,
      });

      if (!invoiceResponse?.success) {
        throw new Error("Invoice creation failed");
      }

      await paymentService.publishArticle(
        {
          application_id: body.application_id,
          article_id: body.article_id,
          journal_id: body.journal_id,
        },
        crypto.randomUUID(),
      );

      return invoiceResponse;
    },
    onSuccess: (data) => {
      if (data.success) {
        window.location.href = data.data.payment_url;
      }
    },
    onError: (error) => {
      console.error("Payment error:", error);
    },
  });

  return {
    ...mutation,
    mutate: mutation.mutateAsync,
  };
};
