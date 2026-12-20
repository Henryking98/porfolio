import { defineArrayMember, defineField, defineType } from "sanity";

export const workPage = defineType({
  name: "workPage",
  title: "Work Page",
  type: "document",
  fields: [
    defineField({
      name: "intro",
      title: "Introduction",
      type: "object",
      fields: [
        defineField({
          name: "heading",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "supportingText",
          type: "text",
          rows: 3,
        }),
      ],
    }),
    defineField({
      name: "projects",
      title: "Projects",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "project" }],
        }),
      ],
      description: "Select and order the projects shown on the Work page.",
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "closing",
      title: "Closing section",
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
          rows: 4,
        }),
        defineField({
          name: "cta",
          title: "Optional CTA",
          type: "object",
          fields: [
            defineField({ name: "heading", type: "string" }),
            defineField({ name: "description", type: "text", rows: 3 }),
            defineField({ name: "text", title: "CTA text", type: "string" }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Work Page" };
    },
  },
});
