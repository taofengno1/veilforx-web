import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "veilforx-web",
		compatibilityDate: "2026-12-01",
		workersDev: false,
		previewUrls: false,
		assets: {
			htmlHandling: "drop-trailing-slash",
			notFoundHandling: "404-page",
		},
		domains: [
			"veilforx.xyz",
			"www.veilforx.xyz",
		],
	},
});
