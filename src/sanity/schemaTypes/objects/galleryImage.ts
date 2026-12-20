import { defineField, defineType } from "sanity";

export const galleryImage = defineType({
  name: "galleryImage",
  title: "Gallery image",
  type: "object",
  fields: [
    defineField({
      name: "image",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "alt",
      title: "Alternative text",
      type: "string",
      description: "Describe the image for visitors using assistive technology.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "aspect",
      title: "Aspect ratio",
      type: "string",
      options: {
        list: [
          { title: "Portrait", value: "portrait" },
          { title: "Landscape", value: "landscape" },
          { title: "Square", value: "square" },
          { title: "Tall", value: "tall" },
          { title: "Wide", value: "wide" },
        ],
        layout: "radio",
      },
      initialValue: "landscape",
    }),
    defineField({
      name: "withBg",
      title: "Show image background",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: "alt",
      media: "image",
    },
  },
});
