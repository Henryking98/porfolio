import { defineQuery } from "next-sanity";

const PROJECT_CARD_FIELDS = `
  _id,
  _type,
  title,
  "slug": slug.current,
  tagline,
  description,
  thumbnail,
  websiteUrl,
  repositoryUrl,
  roles,
  technologies,
  cardPosition
`;

const PROJECT_DETAIL_FIELDS = `
  ${PROJECT_CARD_FIELDS},
  caseStudySections[]{_key, heading, body},
  gallery[]{_key, image, alt, aspect, withBg}
`;

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "homePage" && _id == "homePage"][0]{
    _id,
    hero{
      heading,
      introduction,
      highlights[]{_key, heading, description},
      availabilityText
    },
    about{
      heading,
      biographyParagraphs,
      supportingDescriptions
    },
    workHighlights{
      heading,
      introduction,
      featuredProjects[]{
        _key,
        descriptionOverride,
        "project": project->{
          ${PROJECT_CARD_FIELDS}
        }
      }
    },
    techStack{
      heading,
      description,
      categories[]{_key, name, description, technologies}
    },
    testimonials{
      heading,
      description,
      entries[]{_key, name, role, company, quote, image}
    },
    contact{
      heading,
      paragraph,
      ctaText
    }
  }
`);

export const WORK_PAGE_QUERY = defineQuery(`
  *[_type == "workPage" && _id == "workPage"][0]{
    _id,
    intro{
      heading,
      supportingText
    },
    "projects": projects[]->{
      ${PROJECT_DETAIL_FIELDS}
    },
    closing{
      heading,
      description,
      cta{
        heading,
        description,
        text
      }
    }
  }
`);

export const PROJECT_BY_SLUG_QUERY = defineQuery(`
  *[_type == "project" && slug.current == $slug][0]{
    ${PROJECT_DETAIL_FIELDS}
  }
`);

export const PROJECT_LIST_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)]
    | order(title asc){
      ${PROJECT_DETAIL_FIELDS}
    }
`);
