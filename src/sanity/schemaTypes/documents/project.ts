import { defineArrayMember, defineField, defineType } from "sanity";
import { apiVersion } from "../../env";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      description: "The project URL segment. Existing portfolio slugs can be entered manually.",
      validation: (rule) =>
        rule.required().custom(async (slug, context) => {
          if (!slug?.current) return true;

          const documentId = context.document?._id?.replace(/^drafts\./, "");
          const excludeIds = documentId
            ? [documentId, `drafts.${documentId}`]
            : [];
          const duplicateCount = await context
            .getClient({ apiVersion })
            .fetch<number>(
              `count(*[_type == "project" && slug.current == $slug && !(_id in $excludeIds)])`,
              { slug: slug.current, excludeIds },
            );

          return (
            duplicateCount === 0 || "This project slug is already in use."
          );
        }),
    }),
    defineField({
      name: "tagline",
      type: "string",
      description: "A short supporting line for the project detail page.",
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 4,
      description: "Project summary used on project cards unless overridden.",
    }),
    defineField({
      name: "thumbnail",
      type: "image",
      options: { hotspot: true },
      description: "Optional project card and homepage sidebar image.",
    }),
    defineField({
      name: "websiteUrl",
      title: "Live website URL",
      type: "url",
      validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "repositoryUrl",
      title: "GitHub or repository URL",
      type: "url",
      validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "roles",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "Optional roles or contributions for this project.",
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "technologies",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "Optional technology names, in display order.",
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "caseStudySections",
      title: "Case-study sections",
      type: "array",
      of: [defineArrayMember({ type: "caseStudySection" })],
      description: "Optional sections displayed in the detail page breakdown.",
    }),
    defineField({
      name: "gallery",
      type: "array",
      of: [defineArrayMember({ type: "galleryImage" })],
      description: "Optional ordered project images.",
    }),
    defineField({
      name: "cardPosition",
      title: "Card position",
      type: "string",
      options: {
        list: [
          { title: "Left", value: "left" },
          { title: "Right", value: "right" },
          { title: "Center", value: "center" },
        ],
        layout: "radio",
      },
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "slug.current",
      media: "thumbnail",
    },
  },
});
