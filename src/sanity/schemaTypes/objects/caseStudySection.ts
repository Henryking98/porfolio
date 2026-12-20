import { defineField, defineType } from "sanity";

export const caseStudySection = defineType({
  name: "caseStudySection",
  title: "Case-study section",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      type: "text",
      rows: 5,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "heading",
      subtitle: "body",
    },
  },
});
