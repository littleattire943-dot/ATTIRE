import { createClient } from "@/lib/supabase/client";
import { BUCKET } from "@/lib/utils";

const toBlob = (canvas: HTMLCanvasElement, type: string) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.82));

// Shrinks phone photos in the browser (max 1600px) before upload, then stores them.
export async function uploadImage(file: File, folder: "products" | "categories" | "banners" | "blogs") {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, (folder === "banners" ? 1920 : 1600) / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  let blob = await toBlob(canvas, "image/webp");
  if (blob?.type !== "image/webp") {
    // Some browsers cannot write WebP. Use JPEG with a white background instead.
    ctx.globalCompositeOperation = "destination-over";
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    blob = await toBlob(canvas, "image/jpeg");
  }
  if (!blob) throw new Error("Could not process this image.");

  const ext = blob.type === "image/webp" ? "webp" : "jpg";
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await createClient().storage.from(BUCKET)
    .upload(path, blob, { contentType: blob.type, cacheControl: "31536000" });
  if (error) throw new Error(error.message);
  return path;
}
