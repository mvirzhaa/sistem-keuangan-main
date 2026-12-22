import { toast } from "sonner";

/**
 * Helper notifikasi toast global berbasis Sonner
 * untuk menyeragamkan pesan berhasil, gagal, peringatan, dan info di seluruh modul CRUD.
 */
export const notifySuccess = (message: string, description?: string) =>
  toast.success(message, description ? { description } : undefined);

export const notifyError = (message: string, description?: string) =>
  toast.error(message, description ? { description } : undefined);

export const notifyWarning = (message: string, description?: string) =>
  toast.warning(message, description ? { description } : undefined);

export const notifyInfo = (message: string, description?: string) =>
  toast.info(message, description ? { description } : undefined);

export { toast };
