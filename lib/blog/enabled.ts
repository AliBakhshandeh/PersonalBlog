export function isBlogEnabled() {
  return process.env.NEXT_PUBLIC_BLOG_ENABLED !== "false";
}
