import { defineField, defineType } from "sanity";

export const galleryItem = defineType({
  name: "galleryItem",
  title: "Gallery item",
  type: "document",
  fields: [
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "alt",
      title: "Alt text (describe the photo)",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "caption", title: "Caption", type: "string" }),
    defineField({ name: "eventDate", title: "Date", type: "date" }),
  ],
  orderings: [
    { title: "Newest first", name: "dateDesc", by: [{ field: "eventDate", direction: "desc" }] },
  ],
  preview: { select: { title: "caption", subtitle: "eventDate", media: "image" } },
});