import { defineArrayMember, defineField, defineType } from "sanity";

export const technologyCategory = defineType({
  name: "technologyCategory",
  title: "Technology category",
  type: "object",
  fields: [
    defineField({
      name: "name",
      title: "Category name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "technologies",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "Technology names displayed in this category, in order.",
      validation: (rule) => rule.unique(),
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "description",
    },
  },
});
