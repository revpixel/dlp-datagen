// Worker: serves the JSON API. Static assets (the web UI and its 404 page) are served
// by Cloudflare before the Worker runs, except for /api/* (see cloudflare.config.ts).
import { handleApi } from "./api.ts";

export interface Env {
	ASSETS: Fetcher;
}

export default {
	async fetch(request, env) {
		// Any other path that reached the Worker has no matching asset: 404.html, with a 404 status.
		if (!new URL(request.url).pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
		return handleApi(request);
	},
} satisfies ExportedHandler<Env>;
