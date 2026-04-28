"use client";

import React from "react";
import { QRCode } from "antd";
import Image from "next/image";
import { Download } from "lucide-react";
import { GradientButton } from "@/components/ui";
import paymeLogo from "@/assets/image/img/slib.svg";
import publicLogo from "@/assets/image/img/slib.svg";
import { TicketData } from "@/types/article-type/userApplicationType";

interface PaymentReceiptProps {
  ticketData?: TicketData;
  journalName?: string;
  onDownload?: () => void;
}

const PaymentReceipt: React.FC<PaymentReceiptProps> = ({ ticketData, journalName, onDownload }) => {
  const receiptId = ticketData?.invoice_id || "";
  const fullName = ticketData?.user_full_name || "";
  const articleName = ticketData?.article_name || "";
  const paymentDate = ticketData?.invoice_date || "";
  const paidAmount = ticketData?.invoice_amount || "";
  const publisher = ticketData?.publisher_name || "";
  const issn = ticketData?.issn || "";
  const qrData = ticketData?.qr_data || "";
  const publisherYear = ticketData?.publisher_year || "";

  const handleDownload = () => {
    if (onDownload) {
      onDownload();
    } else if (qrData) {
      const link = document.createElement("a");
      link.href = qrData;
      link.setAttribute("download", qrData.split("/").pop() || "receipt.pdf");
      link.setAttribute("target", "_blank");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <>
      <div className="border-gray relative mx-auto w-full max-w-[600px] border bg-white p-6">
        <div className="relative mb-4 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:gap-6">
          {qrData && (
            <div className="absolute top-0 left-0 z-10 sm:top-[-10px] sm:left-[-10px]">
              <div className="hidden sm:block">
                <QRCode value={qrData} size={100} />
              </div>
              <div className="block sm:hidden">
                <QRCode value={qrData} size={80} />
              </div>
            </div>
          )}

          <div className="flex-1 pt-0 text-center sm:pt-0">
            <div className="mb-3 flex flex-col items-center justify-center sm:mb-4">
              <Image
                src={publicLogo}
                alt="SLIB.UZ"
                className="mb-2 w-12 sm:w-16 md:w-[70px]"
                width={100}
                height={100}
              />
            </div>
            <h2 className="text-dark-gray-2 mb-2 px-2 text-lg font-semibold uppercase sm:text-xl md:text-2xl">
              {journalName}
            </h2>
            <p className="mb-1 px-2 text-sm font-normal text-black sm:text-base">
              Publisher: {publisher}
            </p>
            <p className="text-gray px-2 text-xs sm:text-sm">
              {publisherYear} <span className="mx-1 sm:mx-2">|</span> {issn && `ISSN: ${issn}`}
            </p>
            <div className="my-4 sm:my-6">
              <h3 className="text-blue-light-9 mb-4 text-sm font-semibold sm:mb-6 sm:text-base">
                Payment for article
              </h3>
            </div>
          </div>
        </div>

        <div className="">
          <div className="grid grid-cols-1 gap-4 sm:gap-0 md:grid-cols-2">
            <div>
              <p className="mb-1 text-xs font-medium text-gray-600">Receipt ID:</p>
              <p className="text-dark-gray-2 text-sm font-semibold wrap-break-word sm:text-base">
                {receiptId}
              </p>
            </div>
            <div>
              <p className="mb-1 text-start text-xs font-medium text-gray-600 md:text-end">
                Payment date:
              </p>
              <p className="text-dark-gray-2 text-start text-sm font-semibold sm:text-base md:text-end">
                {paymentDate}
              </p>
            </div>
          </div>

          <div className="my-4 sm:my-6">
            <p className="mb-2 text-xs font-medium text-gray-600">Payment info:</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-0 md:grid-cols-2">
            <div>
              <p className="mb-1 text-xs text-gray-500">Full name:</p>
              <p className="text-dark-gray-2 text-sm font-semibold wrap-break-word sm:text-base">
                {fullName}
              </p>
            </div>
            <div>
              <p className="mb-1 text-start text-xs font-medium text-gray-600 md:text-end">
                Paid amount:
              </p>
              <p className="text-dark-gray-2 text-start text-sm font-bold sm:text-base md:text-end md:text-base">
                {paidAmount} UZS
              </p>
            </div>
          </div>
        </div>

        <div className="my-4 sm:my-6">
          <p className="mb-1 text-xs text-gray-500">Article name:</p>
          <p className="text-dark-gray-2 text-sm font-semibold wrap-break-word sm:text-base">
            {articleName}
          </p>
        </div>

        <div className="border-blue mx-auto mb-4 max-w-full rounded-2xl border-2 sm:max-w-[300px]">
          <div className="flex flex-col items-center justify-center rounded-2xl p-4 sm:pb-4">
            <Image
              src={paymeLogo}
              alt="Payme"
              className="w-12 sm:w-14 md:w-16"
              width={100}
              height={100}
            />
            <p className="text-blue mt-2 text-sm font-semibold sm:text-base">Operation completed</p>
          </div>
        </div>
      </div>
      <div className="mb-4 flex justify-center px-4 sm:mb-6">
        <GradientButton
          type="button"
          onClick={handleDownload}
          leftIcon={<Download className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />}
          className="w-full justify-center text-sm sm:w-auto sm:text-base"
        >
          Yuklab olish
        </GradientButton>
      </div>
    </>
  );
};

export default PaymentReceipt;
