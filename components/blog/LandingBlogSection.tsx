import Link from "next/link";
import { DottedTitle } from "@/components/DottedTitle";
import { LandingBlogSlider } from "@/components/blog/LandingBlogSlider";
import { getPinnedLandingPosts } from "@/services/blog";
import { isBlogEnabled } from "@/lib/blog/enabled";

export async function LandingBlogSection() {
  if (!isBlogEnabled()) {
    return null;
  }

  const posts = await getPinnedLandingPosts();

  return (
    <section id="blog-preview" className="section landing-blog-section" dir="ltr">
      <div className="section-heading section-heading-stacked">
        <p className="eyebrow">Blog</p>
        <DottedTitle as="h2">Selected writing on front-end craft</DottedTitle>
      </div>
      <LandingBlogSlider posts={posts} />
      <Link className="secondary-action landing-blog-link" href="/blog">
        View all posts
      </Link>
    </section>
  );
}
