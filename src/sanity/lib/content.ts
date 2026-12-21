import { projects as fallbackProjects, type Project } from "@/lib/projects";
import type { ActiveProject } from "@/stores/workStore";
import type {
  HOME_PAGE_QUERY_RESULT,
  PROJECT_BY_SLUG_QUERY_RESULT,
} from "../types";
import { urlFor } from "./image";
import {
  HOME_PAGE_QUERY,
  PROJECT_BY_SLUG_QUERY,
  PROJECT_LIST_QUERY,
  WORK_PAGE_QUERY,
} from "./queries";
import { sanityFetch } from "./live";

type HomePageResult = NonNullable<HOME_PAGE_QUERY_RESULT>;
type ProjectResult = NonNullable<PROJECT_BY_SLUG_QUERY_RESULT>;
type FeaturedProjectResult = NonNullable<
  NonNullable<HomePageResult["workHighlights"]>["featuredProjects"]
>[number];
type HomeProjectResult = NonNullable<FeaturedProjectResult["project"]>;
type ImageValue = NonNullable<ProjectResult["thumbnail"]>;

export type ContentProject = Project & {
  repositoryUrl?: string;
};

export type HomePageContent = {
  hero: {
    heading: string;
    introduction: string;
    highlights: Array<{ heading: string; description: string }>;
    availabilityText: string;
  };
  about: {
    heading: string;
    biographyParagraphs: string[];
    supportingDescriptions: string[];
  };
  workHighlights: {
    heading: string;
    introduction: string;
    featuredProjects: ActiveProject[];
  };
  techStack: {
    heading: string;
    description: string;
    categories: Array<{
      name: string;
      description: string;
      technologies: string[];
    }>;
  };
  testimonials: {
    heading: string;
    description: string;
    entries: Array<{
      name: string;
      role: string;
      company: string;
      quote: string;
      image?: string;
    }>;
  };
  contact: {
    heading: string;
    paragraph: string;
    ctaText: string;
  };
};

export type WorkPageContent = {
  intro: {
    heading: string;
    supportingText: string;
  };
  projects: ContentProject[];
  closing: {
    heading: string;
    description: string;
    cta?: {
      heading?: string;
      description?: string;
      text?: string;
    };
  };
};

function imageUrl(
  image: ImageValue | null | undefined,
  width: number,
): string | undefined {
  if (!image?.asset) return undefined;

  return urlFor(image).width(width).auto("format").url();
}

function getLegacyProject(slug: string): Project | undefined {
  return fallbackProjects.find((project) => project.id === slug);
}

function mapProject(project: ProjectResult): ContentProject {
  const legacyProject = getLegacyProject(project.slug);

  return {
    id: project.slug,
    title: project.title,
    description: project.description ?? "",
    image:
      imageUrl(project.thumbnail, 1600) ??
      legacyProject?.image ??
      "",
    href: `/work/${project.slug}`,
    pos: project.cardPosition ?? legacyProject?.pos ?? "center",
    tagline: project.tagline ?? "",
    websiteUrl: project.websiteUrl ?? undefined,
    repositoryUrl: project.repositoryUrl ?? undefined,
    role: project.roles ?? [],
    techStack: project.technologies ?? [],
    sections: (project.caseStudySections ?? []).map((section) => ({
      id: section._key,
      label: section.heading,
      content: section.body,
    })),
    gallery: (project.gallery ?? []).flatMap((image) => {
      const src = imageUrl(image.image, 1800);
      if (!src) return [];

      return [
        {
          src,
          alt: image.alt,
          withBg: image.withBg ?? false,
          aspect: image.aspect ?? "landscape",
        },
      ];
    }),
  };
}

function mapHomeProject(
  project: HomeProjectResult,
  descriptionOverride: string | null,
): ActiveProject {
  const legacyProject = getLegacyProject(project.slug);

  return {
    id: project.slug,
    title: project.title,
    role: project.roles?.join(", ") ?? "",
    description:
      (descriptionOverride?.trim() ? descriptionOverride : undefined) ??
      (project.description?.trim() ? project.description : undefined) ??
      legacyProject?.description ??
      "",
    image:
      imageUrl(project.thumbnail, 1400) ??
      legacyProject?.image ??
      "",
    href: `/work/${project.slug}`,
    tech: project.technologies ?? [],
  };
}

export async function getHomePageContent(): Promise<HomePageContent | null> {
  const { data } = await sanityFetch({
    query: HOME_PAGE_QUERY,
    stega: false,
  });
  if (!data) return null;

  return {
    hero: {
      heading: data.hero?.heading ?? "",
      introduction: data.hero?.introduction ?? "",
      highlights: (data.hero?.highlights ?? []).map((highlight) => ({
        heading: highlight.heading,
        description: highlight.description ?? "",
      })),
      availabilityText: data.hero?.availabilityText ?? "",
    },
    about: {
      heading: data.about?.heading ?? "",
      biographyParagraphs: data.about?.biographyParagraphs ?? [],
      supportingDescriptions: data.about?.supportingDescriptions ?? [],
    },
    workHighlights: {
      heading: data.workHighlights?.heading ?? "",
      introduction: data.workHighlights?.introduction ?? "",
      featuredProjects: (data.workHighlights?.featuredProjects ?? []).flatMap(
        (featuredProject) =>
          featuredProject.project
            ? [
                mapHomeProject(
                  featuredProject.project,
                  featuredProject.descriptionOverride,
                ),
              ]
            : [],
      ),
    },
    techStack: {
      heading: data.techStack?.heading ?? "",
      description: data.techStack?.description ?? "",
      categories: (data.techStack?.categories ?? []).map((category) => ({
        name: category.name,
        description: category.description ?? "",
        technologies: category.technologies ?? [],
      })),
    },
    testimonials: {
      heading: data.testimonials?.heading ?? "",
      description: data.testimonials?.description ?? "",
      entries: (data.testimonials?.entries ?? []).map((entry) => ({
        name: entry.name,
        role: entry.role ?? "",
        company: entry.company ?? "",
        quote: entry.quote,
        image: imageUrl(entry.image, 448),
      })),
    },
    contact: {
      heading: data.contact?.heading ?? "",
      paragraph: data.contact?.paragraph ?? "",
      ctaText: data.contact?.ctaText ?? "",
    },
  };
}

export async function getWorkPageContent(): Promise<WorkPageContent | null> {
  const { data } = await sanityFetch({
    query: WORK_PAGE_QUERY,
    stega: false,
  });
  if (!data) return null;

  return {
    intro: {
      heading: data.intro?.heading ?? "",
      supportingText: data.intro?.supportingText ?? "",
    },
    projects: (data.projects ?? []).flatMap((project) =>
      project ? [mapProject(project)] : [],
    ),
    closing: {
      heading: data.closing?.heading ?? "",
      description: data.closing?.description ?? "",
      cta: data.closing?.cta
        ? {
            heading: data.closing.cta.heading ?? undefined,
            description: data.closing.cta.description ?? undefined,
            text: data.closing.cta.text ?? undefined,
          }
        : undefined,
    },
  };
}

export async function getProjectBySlug(
  slug: string,
): Promise<ContentProject | null> {
  const { data } = await sanityFetch({
    query: PROJECT_BY_SLUG_QUERY,
    params: { slug },
    stega: false,
  });

  if (data) return mapProject(data);

  return getLegacyProject(slug) ?? null;
}

export async function getProjects(): Promise<ContentProject[]> {
  const { data } = await sanityFetch({
    query: PROJECT_LIST_QUERY,
    stega: false,
  });

  if (data.length === 0) return fallbackProjects;

  return data.map(mapProject);
}
