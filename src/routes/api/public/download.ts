import { createFileRoute } from "@tanstack/react-router";
import { botDownloadResponse } from "@/lib/bot-download";
import { isBotUserAgent, readVisitorId, referrerHost, shortUserAgent, visitorCookie } from "@/lib/tracking";

const FALLBACK_PATH = "/downloads/BTCBot.mq5";
const FALLBACK_NAME = "BTCBot.mq5";

// Public: only the admin-selected current bot is downloadable, never arbitrary storage paths.
export const Route = createFileRoute("/api/public/download")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        let fileName = FALLBACK_NAME;
        let fileId: string | null = null;
        let response: Response;

        const { data: file, error: fileError } = await supabaseAdmin
          .from("bot_files")
          .select("id, file_name, storage_path")
          .eq("is_current", true)
          .maybeSingle();
        if (fileError) {
          console.error("current bot lookup failed", fileError.message);
          return new Response("The bot download is temporarily unavailable. Please try again.", { status: 503, headers: { "Cache-Control": "no-store" } });
        }
        if (file) {
          const { data: contents, error: storageError } = await supabaseAdmin.storage
            .from("bot-files")
            .download(file.storage_path);
          if (storageError || !contents) {
            console.error("current bot download failed", storageError?.message);
            return new Response("The bot download is temporarily unavailable. Please try again.", { status: 503, headers: { "Cache-Control": "no-store" } });
          }
          fileName = file.file_name;
          fileId = file.id;
          response = botDownloadResponse(contents, fileName);
        } else {
          // Keep the original fallback only when no bot has been published yet.
          const fallback = await fetch(new URL(FALLBACK_PATH, request.url));
          if (!fallback.ok) return new Response("No bot file is available yet.", { status: 404 });
          response = botDownloadResponse(await fallback.blob(), fileName);
        }

        const existing = readVisitorId(request.headers.get("cookie"));
        const visitorId = existing ?? crypto.randomUUID();
        const ua = request.headers.get("user-agent");
        const { error } = await supabaseAdmin.from("download_events").insert({
          visitor_id: visitorId,
          file_id: fileId,
          file_name: fileName,
          referrer: referrerHost(request.headers.get("referer"), new URL(request.url).host),
          country: (request.headers.get("cf-ipcountry") ?? "").slice(0, 2),
          user_agent: shortUserAgent(ua),
          is_bot: isBotUserAgent(ua),
        });
        if (error) console.error("download insert failed", error.message);

        if (!existing) response.headers.set("Set-Cookie", visitorCookie(visitorId));
        return response;
      },
    },
  },
});
