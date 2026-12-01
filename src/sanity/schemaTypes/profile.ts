import { defineField, defineType } from "sanity";

export const profile = defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  fields: [
    defineField({ name: "displayName", title: "Display name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "fullName", title: "Full name", type: "string" }),
    defineField({ name: "headline", title: "Professional headline", type: "string" }),
    defineField({ name: "shortBio", title: "Short bio", type: "text", rows: 4 }),
    defineField({
      name: "portrait",
      title: "Portrait",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({ name: "email", title: "Public email", type: "string" }),
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({ name: "whatsapp", title: "WhatsApp number", type: "string" }),
    defineField({
      name: "socialLinks",
      title: "Social links",
      type: "array",
      of: [
        {
          type: "object",
          name: "socialLink",
          fields: [
            defineField({ name: "label", title: "Platform (for example Facebook)", type: "string" }),
            defineField({ name: "url", title: "Full link", type: "url" }),
          ],
          preview: { select: { title: "label", subtitle: "url" } },
        },
      ],
    }),
  ],
  preview: { select: { title: "displayName", subtitle: "headline", media: "portrait" } },
});