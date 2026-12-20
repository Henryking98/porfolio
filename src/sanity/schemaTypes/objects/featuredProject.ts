import { defineField, defineType } from "sanity";

export const featuredProject = defineType({
  name: "featuredProject",
  title: "Featured project",
  type: "object",
  fields: [
    defineField({
      name: "project",
      type: "reference",
      to: [{ type: "project" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "descriptionOverride",
      title: "Homepage description",
      type: "text",
      rows: 3,
      description: "Optional copy used for this project on the homepage only.",
    }),
  ],
  preview: {
    select: {
      title: "project.title",
      media: "project.thumbnail",
    },
    prepare({ title, media }) {
      return {
        title: title || "Unselected project",
        media,
      };
    },
  },
});
