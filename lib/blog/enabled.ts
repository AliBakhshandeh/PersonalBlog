/**
 * Check if the blog feature is enabled via environment variable
 * Default to true for backward compatibility during development
 */
export function isBlogEnabled(): boolean {
  const enabled = process.env.NEXT_PUBLIC_BLOG_ENABLED;
  
  // If explicitly set to 'false', disable the blog
  if (enabled === 'false') {
    return false;
  }
  
  // Default to true (enabled)
  return true;
}
