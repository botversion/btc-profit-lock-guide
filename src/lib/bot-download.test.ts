import { Blob as NativeBlob } from "node:buffer";
import { afterAll, describe, expect, it, vi } from "vitest";
import { botDownloadResponse } from "./bot-download";

// jsdom's Blob is not compatible with Node's native Fetch Response.
vi.stubGlobal("Blob", NativeBlob);
afterAll(() => vi.unstubAllGlobals());

describe("Uploaded bot download", () => {
  it("delivers the uploaded file bytes directly without a redirect", async () => {
    const bytes = new Uint8Array([0, 1, 127, 255]);
    const response = botDownloadResponse(new Blob([bytes]), "Xauscalp V3.mq5");
    expect(response.status).toBe(200);
    expect(response.headers.get("Location")).toBeNull();
    expect(new Uint8Array(await response.arrayBuffer())).toEqual(bytes);
    expect(response.headers.get("Content-Type")).toBe("application/octet-stream");
    expect(response.headers.get("Content-Length")).toBe("4");
  });

  it("uses the uploaded filename instead of the placeholder filename", () => {
    const response = botDownloadResponse(new Blob(["bot"]), "Xauscalp V3.mq5");
    expect(response.headers.get("Content-Disposition")).toBe(
      'attachment; filename="Xauscalp V3.mq5"; filename*=UTF-8\'\'Xauscalp%20V3.mq5',
    );
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });
});