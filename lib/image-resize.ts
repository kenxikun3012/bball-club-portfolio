/**
 * Browser-side image preparation for admin uploads.
 *
 * Phone photos are often 5–12 MB, over the 4 MB upload limit (Vercel caps request
 * bodies at about 4.5 MB). Large images are scaled to at most MAX_EDGE pixels on the
 * long side and re-encoded, which keeps them sharp on the site and well under the limit.
 * Anything the browser cannot decode is sent unchanged so the server can reject it
 * with its usual message.
 */

const MAX_EDGE = 2400;
/** Files at or under this size with small dimensions are sent untouched. */
const SEND_AS_IS_BYTES = 1.5 * 1024 * 1024;
const QUALITY = 0.85;

function encode(canvas: HTMLCanvasElement, type: string): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, QUALITY));
}

export async function prepareImageForUpload(file: File): Promise<File> {
  if (typeof createImageBitmap === "undefined") return file;

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    return file; // not a decodable image — let the server explain
  }

  try {
    const longEdge = Math.max(bitmap.width, bitmap.height);
    if (file.size <= SEND_AS_IS_BYTES && longEdge <= MAX_EDGE) return file;

    const scale = Math.min(1, MAX_EDGE / longEdge);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext("2d");
    if (!context) return file;
    context.imageSmoothingQuality = "high";
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    // WebP keeps PNG transparency and is smaller; fall back to JPEG where the
    // browser cannot encode WebP (it then returns a PNG blob instead).
    let blob = await encode(canvas, "image/webp");
    let ext = "webp";
    if (!blob || blob.type !== "image/webp") {
      blob = await encode(canvas, "image/jpeg");
      ext = "jpg";
    }
    if (!blob || blob.size >= file.size) return file;

    const base = file.name.replace(/\.[^.]*$/, "") || "photo";
    return new File([blob], `${base}.${ext}`, { type: blob.type });
  } finally {
    bitmap.close();
  }
}
