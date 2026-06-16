import { apiClient } from "./apiClient";

export type UploadFileOptions = {
  path: string;
  file: File | Blob;
};

/** Extrai o path interno do Storage a partir da URL pública do Firebase */
export function getStoragePathFromUrl(fileUrl: string): string {
  const url = new URL(fileUrl);

  if (url.hostname.includes("firebasestorage.googleapis.com")) {
    const match = url.pathname.match(/\/o\/(.+)$/);
    if (!match?.[1]) {
      throw new Error("Path não encontrado na URL do Firebase Storage.");
    }
    return decodeURIComponent(match[1]);
  }

  if (url.hostname.includes("storage.googleapis.com")) {
    const parts = url.pathname.split("/").filter(Boolean);
    const bucketIndex = parts.findIndex(
      (part) =>
        part.includes(".appspot.com") || part.includes("firebasestorage.app"),
    );

    if (bucketIndex >= 0 && parts[bucketIndex + 1]) {
      return parts.slice(bucketIndex + 1).join("/");
    }
  }

  throw new Error("Formato de URL do Firebase Storage não reconhecido.");
}

export async function uploadFile({
  path,
  file,
}: UploadFileOptions): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("path", path.replace(/^\/+/, ""));

  const { data } = await apiClient.post<{ url: string }>(
    "/storage/upload",
    formData,
    {
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 120_000,
    },
  );

  return data.url;
}

export async function deleteFileByUrl(fileUrl: string): Promise<void> {
  await apiClient.delete("/storage", { data: { url: fileUrl } });
}

export async function deleteFileByPath(path: string): Promise<void> {
  await apiClient.delete("/storage", {
    data: { path: path.replace(/^\/+/, "") },
  });
}

export const firebaseService = {
  uploadFile,
  deleteFileByUrl,
  deleteFileByPath,
  getStoragePathFromUrl,
};

export default firebaseService;
