import { defineField, defineType } from "sanity";

export default defineType({
  name: "experience",
  title: "Work Experience",
  type: "document",
  fields: [
    // =========================
    // COMPANY & ROLE
    // =========================
    defineField({
      name: "company",
      title: "Company Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "position",
      title: "Role / Position",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "employmentType",
      title: "Employment Type",
      type: "string",
      options: {
        list: [
          { title: "Full-time", value: "full-time" },
          { title: "Part-time", value: "part-time" },
          { title: "Contract", value: "contract" },
          { title: "Freelance", value: "freelance" },
          { title: "Internship", value: "internship" },
        ],
      },
    }),

    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: "City, Country or Remote",
    }),

    // =========================
    // DATES
    // =========================
    defineField({
      name: "startDate",
      title: "Start Date",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "endDate",
      title: "End Date",
      type: "date",
      description: "Leave empty if currently working",
    }),

    defineField({
      name: "current",
      title: "Currently Working Here",
      type: "boolean",
      initialValue: false,
    }),

    // =========================
    // CONTENT
    // =========================
    defineField({
      name: "summary",
      title: "Role Summary",
      type: "text",
      rows: 3,
      description:
        "1–2 line overview (used in timeline view)",
    }),

    defineField({
      name: "responsibilities",
      title: "Key Responsibilities",
      type: "array",
      of: [{ type: "string" }],
      description: "Bullet points",
    }),

    defineField({
      name: "achievements",
      title: "Key Achievements",
      type: "array",
      of: [{ type: "string" }],
      description: "Measurable impact",
    }),

    defineField({
      name: "description",
      title: "Detailed Description",
      type: "array",
      of: [{ type: "block" }],
      description:
        "Explain system design, backend, web dashboards, and robotics integration",
    }),

    // =========================
    // TECH STACK
    // =========================
    defineField({
      name: "technologies",
      title: "Technologies Used",
      type: "array",
      of: [{ type: "reference", to: [{ type: "skill" }] }],
      description: "ROS2, Node.js, Go, React, WebSockets, Docker, etc.",
    }),

    // =========================
    // COMPANY INFO
    // =========================
    defineField({
      name: "companyLogo",
      title: "Company Logo",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
        }),
      ],
    }),

    defineField({
      name: "companyWebsite",
      title: "Company Website",
      type: "url",
    }),

    // =========================
    // ORDERING
    // =========================
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 0,
      description: "Lower number = higher priority",
    }),
  ],

  // =========================
  // STUDIO PREVIEW
  // =========================
  preview: {
    select: {
      title: "position",
      subtitle: "company",
      media: "companyLogo",
      current: "current",
    },
    prepare({ title, subtitle, media, current }) {
      return {
        title: current ? `${title} (Current)` : title,
        subtitle,
        media,
      };
    },
  },

  // =========================
  // SORTING
  // =========================
  orderings: [
    {
      title: "Newest First",
      name: "dateDesc",
      by: [{ field: "startDate", direction: "desc" }],
    },
    {
      title: "Custom Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
});
