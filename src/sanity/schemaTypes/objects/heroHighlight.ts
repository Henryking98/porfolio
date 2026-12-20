import { defineField, defineType } from "sanity";

export const heroHighlight = defineType({
  name: "heroHighlight",
  title: "Hero highlight",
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
      rows: 2,
    }),
  ],
});
