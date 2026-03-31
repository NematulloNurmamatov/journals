"use client";

import { useMemo, useEffect, useLayoutEffect, useState, useRef, useCallback } from "react";
import { Modal, Button, Spin } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import { renderAsync } from "docx-preview";
import { FILE_URL } from "@/constants";

interface FilePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  file: File | string | null | undefined;
  title?: string;
}

export function getDisplayFileNameFromFileInput(file: File | string): string {
  if (file instanceof File) return file.name;
  const raw = file.trim();
  if (!raw) return "file";
  try {
    if (raw.startsWith("http://") || raw.startsWith("https://")) {
      const u = new URL(raw);
      const last = u.pathname.split("/").filter(Boolean).pop();
      if (last) return decodeURIComponent(last);
    }
  } catch {
    /* ignore */
  }
  const noQuery = raw.split("?")[0].split("#")[0];
  const segment = noQuery.split("/").pop() || noQuery.split("\\").pop();
  return segment ? decodeURIComponent(segment) : "file";
}

function getExtensionLower(displayName: string): string | undefined {
  const base = displayName.split("?")[0].split("#")[0];
  const i = base.lastIndexOf(".");
  if (i === -1) return undefined;
  return base.slice(i + 1).toLowerCase();
}

const MAX_REF_WAIT_MS = 4000;

export const FilePreviewModal = ({
  isOpen,
  onClose,
  file,
  title: titleOverride,
}: FilePreviewModalProps) => {
  const [docxLoading, setDocxLoading] = useState(false);
  const [docxError, setDocxError] = useState<string | null>(null);
  const docxContainerRef = useRef<HTMLDivElement>(null);

  const { displayName, isPDF, blobUrl, fullUrl } = useMemo(() => {
    if (!file) {
      return { displayName: "", isPDF: false, blobUrl: null, fullUrl: "" };
    }

    const isLocal = typeof file === "object" && file instanceof File;
    let blob: string | null = null;
    let full: string;

    if (isLocal) {
      blob = URL.createObjectURL(file);
      full = blob;
    } else {
      if (file.startsWith("http://") || file.startsWith("https://") || file.startsWith("blob:")) {
        full = file;
      } else {
        full = FILE_URL ? `${FILE_URL}${file.startsWith("/") ? "" : "/"}${file}` : file;
      }
    }

    const name = getDisplayFileNameFromFileInput(file);
    const ext = getExtensionLower(name);
    const pdf = ext === "pdf";

    return { displayName: name, isPDF: pdf, blobUrl: blob, fullUrl: full };
  }, [file]);

  const modalTitle = titleOverride?.trim() || displayName || "Fayl";

  useEffect(() => {
    return () => {
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
      }
    };
  }, [blobUrl]);

  const renderDocxToContainer = useCallback(
    async (docData: Blob | ArrayBuffer, container: HTMLDivElement) => {
      setDocxLoading(true);
      setDocxError(null);
      container.innerHTML = "";
      try {
        await renderAsync(docData, container, container, {
          className: "docx-preview",
          ignoreFonts: false,
          ignoreWidth: false,
          ignoreHeight: false,
          breakPages: true,
          renderHeaders: true,
          renderFooters: true,
          renderFootnotes: true,
          renderEndnotes: true,
        });
      } catch (err) {
        console.error("docx-preview error:", err);
        setDocxError("Faylni ko'rsatib bo'lmadi.");
      } finally {
        setDocxLoading(false);
      }
    },
    [],
  );

  useLayoutEffect(() => {
    if (!file || !isOpen || isPDF) {
      setDocxError(null);
      setDocxLoading(false);
      return;
    }

    if (typeof file !== "string" && !(file instanceof File)) return;

    const abort = new AbortController();
    let cancelled = false;
    let waitTimer: ReturnType<typeof setTimeout> | undefined;

    const tryWhenContainerReady = (deadline: number) => {
      if (cancelled) return;

      const container = docxContainerRef.current;
      if (!container) {
        if (Date.now() > deadline) {
          setDocxError("Ko'rinish maydoni tayyor bo'lmadi. Qayta urinib ko'ring.");
          setDocxLoading(false);
          return;
        }
        waitTimer = setTimeout(() => tryWhenContainerReady(deadline), 32);
        return;
      }

      if (file instanceof File) {
        void renderDocxToContainer(file, container);
        return;
      }

      if (!fullUrl) return;

      setDocxLoading(true);
      setDocxError(null);

      fetch(fullUrl, {
        signal: abort.signal,
        credentials: "omit",
        mode: "cors",
      })
        .then((res) => {
          if (!res.ok) throw new Error(String(res.status));
          return res.blob();
        })
        .then((blob) => {
          if (cancelled) return;
          return renderDocxToContainer(blob, container);
        })
        .catch((err) => {
          if (cancelled || (err instanceof DOMException && err.name === "AbortError")) return;
          console.error("FilePreviewModal fetch:", err);
          setDocxError("Faylni yuklab bo'lmadi (tarmoq yoki CORS).");
          setDocxLoading(false);
        });
    };

    tryWhenContainerReady(Date.now() + MAX_REF_WAIT_MS);

    return () => {
      cancelled = true;
      abort.abort();
      if (waitTimer) clearTimeout(waitTimer);
    };
  }, [file, isOpen, isPDF, fullUrl, renderDocxToContainer]);

  const handleDownload = () => {
    if (file instanceof File) {
      const url = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else if (typeof file === "string") {
      const downloadUrl = fullUrl || file;
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    }
  };

  const pdfViewerUrl = useMemo(() => {
    if (!fullUrl || !isPDF) return "";
    const base = fullUrl.split("#")[0];
    return `${base}#toolbar=0`;
  }, [fullUrl, isPDF]);

  if (!file) return null;

  return (
    <Modal
      title={modalTitle}
      open={isOpen}
      onCancel={onClose}
      width="90%"
      style={{ top: 0, maxWidth: "1400px" }}
      styles={{
        body: { height: "calc(100vh - 110px)" },
      }}
      destroyOnHidden
      footer={[
        <Button key="download" type="primary" icon={<DownloadOutlined />} onClick={handleDownload}>
          Yuklab olish
        </Button>,
        <Button key="close" onClick={onClose}>
          Yopish
        </Button>,
      ]}
    >
      {isPDF ? (
        <iframe
          src={pdfViewerUrl}
          width="100%"
          height="100%"
          frameBorder="0"
          style={{ border: "none" }}
          title="PDF Document"
        />
      ) : (
        <div style={{ height: "100%", overflow: "auto", position: "relative" }}>
          <Spin spinning={docxLoading} size="large" style={{ minHeight: 200, width: "100%" }}>
            {docxError && !docxLoading && (
              <div style={{ textAlign: "center", color: "#ff4d4f", padding: 24 }}>{docxError}</div>
            )}
            <div
              ref={docxContainerRef}
              className="docx-preview-wrapper"
              style={{
                minHeight: 200,
                backgroundColor: "#525659",
              }}
            />
          </Spin>
        </div>
      )}
    </Modal>
  );
};
