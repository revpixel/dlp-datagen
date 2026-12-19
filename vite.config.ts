import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [cloudflare()],
	environments: {
		client: {
			build: {
				// 404.html answers every path with no page or file.
				rollupOptions: { input: { index: "index.html", "404": "404.html" } },
			},
		},
	},
});
