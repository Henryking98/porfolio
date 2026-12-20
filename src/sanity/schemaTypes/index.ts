import { type SchemaTypeDefinition } from "sanity";
import { homePage } from "./documents/homePage";
import { project } from "./documents/project";
import { workPage } from "./documents/workPage";
import { caseStudySection } from "./objects/caseStudySection";
import { featuredProject } from "./objects/featuredProject";
import { galleryImage } from "./objects/galleryImage";
import { heroHighlight } from "./objects/heroHighlight";
import { technologyCategory } from "./objects/technologyCategory";
import { testimonial } from "./objects/testimonial";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    homePage,
    workPage,
    project,
    heroHighlight,
    featuredProject,
    technologyCategory,
    testimonial,
    caseStudySection,
    galleryImage,
  ],
};
