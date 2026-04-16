import { FILE_URL } from "@/constants/envUrl";

export const buildFileUrl = (path?: string | null) => {
  if (!path) return "";
  if (/^(https?:\/\/|blob:)/i.test(path)) return path;
  return FILE_URL ? `${FILE_URL}${path.startsWith("/") ? "" : "/"}${path}` : path;
};
