import { defineField, defineType } from "sanity";

export default defineType({
  name: "project",
  title: "Projects",
  type: "document",
  fields: [
    // =========================
    // CORE INFO
    // =========================
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      description:
        "One-line summary (e.g. 'Real-time robot monitoring dashboard built with ROS2 & WebSockets')",
      validation: (Rule) => Rule.max(160),
    }),

    // =========================
    // IMAGES
    // =========================
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "gallery",
      title: "Project Gallery",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
        },
      ],
      description: "Screenshots, dashboards, architecture diagrams",
    }),

    // =========================
    // CATEGORY (ROBOTICS WEB FOCUSED)
    // =========================
    defineField({
      name: "category",
      title: "Project Category",
      type: "string",
      options: {
        list: [
          { title: "Robotics Web Dashboard", value: "robotics-web" },
          { title: "System / Backend Service", value: "system-backend" },
          { title: "Full-Stack Application", value: "fullstack" },
          { title: "ROS Integration", value: "ros-integration" },
          { title: "API / Microservice", value: "api" },
          { title: "DevOps / Infrastructure", value: "devops" },
          { title: "Open Source", value: "open-source" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),

    // =========================
    // TECH STACK
    // =========================
    defineField({
      name: "technologies",
      title: "Technologies Used",
      type: "array",
      of: [{ type: "reference", to: [{ type: "skill" }] }],
      description: "React, Node.js, ROS2, Go, MongoDB, Redis, WebSockets etc.",
      validation: (Rule) => Rule.max(10),
    }),

    // =========================
    // DETAILED CONTENT
    // =========================
    defineField({
      name: "description",
      title: "Project Description",
      type: "array",
      of: [{ type: "block" }],
      description:
        "Explain what the system does, why it exists, and the problem it solves",
    }),

    defineField({
      name: "systemArchitecture",
      title: "System Architecture",
      type: "array",
      of: [{ type: "block" }],
      description:
        "Describe frontend, backend, ROS nodes, communication (WebSocket, Zenoh, REST)",
    }),

    defineField({
      name: "keyFeatures",
      title: "Key Features",
      type: "array",
      of: [{ type: "string" }],
      description: "Bullet-point features shown on project page",
    }),

    defineField({
      name: "yourRole",
      title: "Your Role",
      type: "string",
      description: "E.g. 'Designed full-stack system & ROS-web integration'",
    }),

    // =========================
    // ROBOTICS-SPECIFIC (OPTIONAL)
    // =========================
    defineField({
      name: "rosDetails",
      title: "ROS / Robotics Integration",
      type: "object",
      fields: [
        defineField({
          name: "used",
          title: "Uses ROS?",
          type: "boolean",
          initialValue: false,
        }),
        defineField({
          name: "version",
          title: "ROS Version",
          type: "string",
          description: "ROS2 Humble, Foxy, etc.",
        }),
        defineField({
          name: "communication",
          title: "Communication",
          type: "array",
          of: [{ type: "string" }],
          description: "Zenoh, DDS, WebSocket bridge, REST, MQTT",
        }),
      ],
    }),

    // =========================
    // LINKS (GITHUB FOCUSED)
    // =========================
    defineField({
      name: "github",
      title: "GitHub Repository",
      type: "url",
      description: "https://github.com/Shankar-WebDev/...",
    }),

    defineField({
      name: "liveUrl",
      title: "Live / Demo URL",
      type: "url",
    }),

    // =========================
    // META
    // =========================
    defineField({
      name: "featured",
      title: "Featured Project",
      type: "boolean",
      initialValue: false,
      description: "Show on homepage / top section",
    }),

    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 0,
      validation: (Rule) => Rule.min(0).max(99),
    }),
  ],

  // =========================
  // PREVIEW
  // =========================
  preview: {
    select: {
      title: "title",
      media: "coverImage",
      category: "category",
      featured: "featured",
    },
    prepare({ title, media, category, featured }) {
      return {
        title: featured ? `⭐ ${title}` : title,
        subtitle: category,
        media,
      };
    },
  },

  // =========================
  // SORTING
  // =========================
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
    {
      title: "Featured First",
      name: "featuredFirst",
      by: [
        { field: "featured", direction: "desc" },
        { field: "order", direction: "asc" },
      ],
    },
  ],
});
