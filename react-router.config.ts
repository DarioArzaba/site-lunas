import type { Config } from "@react-router/dev/config";

export default {
	// The site has no loaders or actions, so every page is prerendered to
	// static HTML at build time and served as free static assets (no Worker).
	ssr: false,
	prerender: ["/", "/order-confirmation"],
} satisfies Config;
