// The list is made at build time (next.config.ts). Vercel's server functions
// cannot read the public folder while the site is running.
export const hasImage = (file: string) => (process.env.PUBLIC_IMAGES ?? "").split(",").includes(file);
