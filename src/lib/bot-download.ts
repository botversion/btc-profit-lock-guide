/** Serve the exact uploaded bytes on the site origin, with the uploaded filename. */
export function botDownloadResponse(file: Blob, filename: string): Response {
  const safeName = filename.replace(/[\r\n\\/]/g, "_");
  const asciiName = safeName.replace(/[^\x20-\x7E]|["\\]/g, "_");
  const encodedName = encodeURIComponent(safeName).replace(/['()*]/g, (character) =>
    `%${character.charCodeAt(0).toString(16).toUpperCase()}`,
  );
  return new Response(file, {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="${asciiName}"; filename*=UTF-8''${encodedName}`,
      "Content-Length": String(file.size),
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}