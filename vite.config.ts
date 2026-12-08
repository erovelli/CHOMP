import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Both the GitHub Pages staging site (chomp.erovel.li) and the Harvard SHARE
// production site serve from the domain root, so the base defaults to "/".
// BASE_PATH stays overridable for builds that need to live under a subpath.
const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
    plugins: [react()],
    base,
});
