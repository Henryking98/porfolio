import { defineArrayMember, defineField, defineType } from "sanity";

export const homePage = defineType({
  name: "homePage",
  title: "Homepage",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      type: "object",
      fields: [
        defineField({
          name: "heading",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "introduction",
          type: "text",
          rows: 4,
        }),
        defineField({
          name: "highlights",
          type: "array",
          of: [defineArrayMember({ type: "heroHighlight" })],
          description: "Short highlights displayed beneath the introduction.",
        }),
        defineField({
          name: "availabilityText",
          title: "Availability or status",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "about",
      type: "object",
      fields: [
        defineField({
          name: "heading",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "biographyParagraphs",
          title: "Biography paragraphs",
          type: "array",
          of: [defineArrayMember({ type: "text", rows: 4 })],
          description: "Paragraphs are displayed in array order.",
        }),
        defineField({
          name: "supportingDescriptions",
          type: "array",
          of: [defineArrayMember({ type: "text", rows: 3 })],
          description: "Optional supporting copy, displayed in array order.",
        }),
      ],
    }),
    defineField({
      name: "workHighlights",
      title: "Work Highlights",
      type: "object",
      fields: [
        defineField({
          name: "heading",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "introduction",
          type: "text",
          rows: 3,
        }),
        defineField({
          name: "featuredProjects",
          type: "array",
          of: [defineArrayMember({ type: "featuredProject" })],
          description: "Select and order project records for the homepage.",
        }),
      ],
    }),
    defineField({
      name: "techStack",
      title: "Tech Stack",
      type: "object",
      fields: [
        defineField({
          name: "heading",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "description",
          type: "text",
          rows: 3,
        }),
        defineField({
          name: "categories",
          type: "array",
          of: [defineArrayMember({ type: "technologyCategory" })],
          description: "Categories and technologies are displayed in array order.",
        }),
      ],
    }),
    defineField({
      name: "testimonials",
      type: "object",
      fields: [
        defineField({
          name: "heading",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "description",
          type: "text",
          rows: 3,
        }),
        defineField({
          name: "entries",
          type: "array",
          of: [defineArrayMember({ type: "testimonial" })],
          description: "Testimonials are displayed in array order.",
        }),
      ],
    }),
    defineField({
      name: "contact",
      type: "object",
      fields: [
        defineField({
          name: "heading",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "paragraph",
          title: "Supporting paragraph",
          type: "text",
          rows: 3,
        }),
        defineField({
          name: "ctaText",
          title: "CTA text",
          type: "string",
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Homepage" };
    },
  },
});
