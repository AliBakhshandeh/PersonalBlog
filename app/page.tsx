import type { Metadata } from "next";
import Image from "next/image";
import { CaseStudySlider } from "@/components/CaseStudySlider";
import { DottedTitle } from "@/components/DottedTitle";
import { DynamicParticlePortrait } from "@/components/DynamicParticlePortrait";
import { ExperienceList } from "@/components/ExperienceList";
import { LandingBlogSection } from "@/components/blog/LandingBlogSection";
import { ProjectGrid } from "@/components/ProjectGrid";
import { RecommendationSlider } from "@/components/RecommendationSlider";
import { SiteHeader } from "@/components/SiteHeader";
import { SkillGrid } from "@/components/SkillGrid";
import { StackList } from "@/components/StackList";
import { profile } from "@/lib/profile";
import { siteDescription, siteTitle } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${profile.name} Portfolio`,
    description: profile.summary,
    mainEntity: {
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.profileTitle,
      email: profile.email,
      telephone: profile.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tehran",
        addressCountry: "IR",
      },
      url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
      image: "/images/profile-red.png",
      sameAs: [
        "https://www.linkedin.com/in/ali-bakhshandeh-ardestani/",
        "https://github.com/",
      ],
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Progressive Web Apps",
        "Design Systems",
        "Web Vitals",
        "Node.js",
        "NestJS",
        "MongoDB",
        "MySQL",
      ],
      hasOccupation: {
        "@type": "Occupation",
        name: "Senior Front-end Engineer",
        skills: profile.stack.join(", "),
      },
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: profile.nav.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.label,
        item: item.href,
      })),
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader />

      <section id="top" className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">{profile.location} / {profile.role}</p>
          <DottedTitle as="h1">Ali Bakhshandeh Ardestani</DottedTitle>
          <p className="lede">{profile.headline}</p>
          <div className={cn("hero-actions", "flex-wrap")}>
            <a className="primary-action" href={profile.cta.href} download={profile.cta.download}>
              {profile.cta.label}
              <profile.cta.icon size={18} aria-hidden="true" />
            </a>
            <a className="secondary-action" href="#contact">
              Contact me
            </a>
          </div>
          <div className={cn("stats-grid", "grid")}>
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <DynamicParticlePortrait src={profile.sourceImage} />
      </section>

      <section id="profile" className="section profile-section">
        <div className="profile-panel">
          <p className="eyebrow">Profile</p>
          <div className="profile-portrait-frame">
            <Image
              className="profile-portrait"
              src={profile.profileImage.src}
              alt={profile.profileImage.alt}
              width={640}
              height={640}
              sizes="(max-width: 980px) 100vw, 42vw"
              priority={false}
            />
          </div>
        </div>
        <div className="profile-text">
          <DottedTitle as="h2">{profile.profileTitle}</DottedTitle>
          <p>{profile.summary}</p>
        </div>
      </section>

      <section id="capabilities" className="section">
        <div className={cn("section-heading", "section-heading-stacked")}>
          <p className="eyebrow">Capabilities</p>
          <DottedTitle as="h2">What I bring to a front-end team</DottedTitle>
        </div>
        <SkillGrid />
        <StackList />
      </section>

      <section id="experience" className="section timeline-section">
        <div className={cn("section-heading", "section-heading-stacked")}>
          <p className="eyebrow">Experience</p>
          <DottedTitle as="h2">A showcase of my professional journey, skills, and achievements.</DottedTitle>
        </div>
        <ExperienceList />
      </section>

      <section id="projects" className="section">
        <div className={cn("section-heading", "section-heading-stacked")}>
          <p className="eyebrow">Projects</p>
          <DottedTitle as="h2">A portfolio of successful collaborations, consulting engagements, and freelance achievements.</DottedTitle>
        </div>
        <ProjectGrid />
      </section>

      <section id="case-studies" className="section media-section" aria-label="Case studies">
        <div className={cn("section-heading", "section-heading-stacked")}>
          <p className="eyebrow">Case Studies</p>
          <DottedTitle as="h2">Real projects, real challenges, and real impact.</DottedTitle>
        </div>
        <CaseStudySlider />
      </section>

      <section id="recommendations" className="section recommendations-section">
        <div>
          <p className="eyebrow">Recommendations</p>
          <DottedTitle as="h2">LinkedIn recommendations from people I worked with.</DottedTitle>
        </div>
        <RecommendationSlider />
      </section>

      <LandingBlogSection />

      <section id="contact" className="section contact-section">
        <div className={cn("section-heading", "section-heading-stacked")}>
          <p className="eyebrow">Contact</p>
          <DottedTitle as="h2">Let’s build something that feels as good as it works.</DottedTitle>
        </div>
        <div className="principles-section">
          <div className="code-window" aria-label="Front-end engineer type sample">
            {profile.codeSample.map((line) => (
              <code key={line.text}>
                {"href" in line && line.href ? (
                  <a
                    href={line.href}
                    target={"external" in line && line.external ? "_blank" : undefined}
                    rel={"external" in line && line.external ? "noreferrer" : undefined}
                  >
                    {line.text}
                  </a>
                ) : (
                  line.text
                )}
              </code>
            ))}
          </div>
          <div className="principles-list">
            {profile.principles.map((item) => (
              <p key={item}>{item}</p>
            ))}
            <div className="footer-links">
              {profile.links.map((link) => (
                <a key={link.label} href={link.href}>
                  <link.icon size={18} aria-hidden="true" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
