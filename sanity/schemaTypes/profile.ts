import { defineField, defineType } from "sanity";

export default defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  fields: [
    // =========================
    // BASIC INFORMATION
    // =========================
    defineField({
      name: "firstName",
      title: "First Name",
      type: "string",
      initialValue: "Sankaranarayanan",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "lastName",
      title: "Last Name",
      type: "string",
    }),

    // =========================
    // PROFESSIONAL HEADLINE
    // =========================
    defineField({
      name: "headline",
      title: "Professional Headline",
      type: "string",
      initialValue:
        "Robotics Web & System Engineer | Full-Stack Developer | Real-Time Systems",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "headlineStaticText",
      title: "Headline Static Text",
      type: "string",
      initialValue: "I build",
      description: "Static text before animated words",
    }),

    defineField({
      name: "headlineAnimatedWords",
      title: "Animated Headline Words",
      type: "array",
      of: [{ type: "string" }],
      initialValue: [
        "Robotics Web Dashboards",
        "ROS-Integrated Web Apps",
        "Real-Time Control Systems",
        "Full-Stack Applications",
        "System Interfaces for Robots",
      ],
      validation: (Rule) => Rule.min(3).max(8),
    }),

    defineField({
      name: "headlineAnimationDuration",
      title: "Headline Animation Duration (ms)",
      type: "number",
      initialValue: 3000,
      validation: (Rule) => Rule.min(1000).max(8000),
    }),

    // =========================
    // BIO SECTION
    // =========================
    defineField({
      name: "shortBio",
      title: "Short Bio",
      type: "text",
      rows: 3,
      initialValue:
        "Robotics Web & System Engineer with 2+ years of experience building real-time web interfaces and backend systems for robotic platforms. Specialized in full-stack development, ROS-integrated applications, and scalable system architectures.",
      validation: (Rule) => Rule.required().max(300),
    }),

    defineField({
      name: "fullBio",
      title: "Full Bio",
      type: "array",
      of: [{ type: "block" }],
      description:
        "Detailed About Me section – explain projects, system design, and robotics-web integration",
    }),

    // =========================
    // PROFILE IMAGE
    // =========================
    defineField({
      name: "profileImage",
      title: "Profile Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          initialValue: "Sankaranarayanan – Robotics Web & System Engineer",
        }),
      ],
    }),

    // =========================
    // CONTACT DETAILS
    // =========================
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (Rule) => Rule.required().email(),
    }),

    defineField({
      name: "phone",
      title: "Phone Number",
      type: "string",
    }),

    defineField({
      name: "location",
      title: "Location",
      type: "string",
      initialValue: "India · Open to Remote",
    }),

    defineField({
      name: "availability",
      title: "Availability Status",
      type: "string",
      initialValue: "open",
      options: {
        list: [
          { title: "Available for Hire", value: "available" },
          { title: "Open to Opportunities", value: "open" },
          { title: "Not Looking", value: "unavailable" },
        ],
      },
    }),

    // =========================
    // SOCIAL LINKS
    // =========================
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "object",
      fields: [
        defineField({ name: "github", title: "GitHub", type: "url" }),
        defineField({ name: "linkedin", title: "LinkedIn", type: "url" }),
        defineField({
          name: "website",
          title: "Portfolio Website",
          type: "url",
        }),
      ],
    }),

    // =========================
    // EXPERIENCE
    // =========================
    defineField({
      name: "yearsOfExperience",
      title: "Years of Experience",
      type: "number",
      initialValue: 2,
      validation: (Rule) => Rule.min(0).max(20),
    }),

    // =========================
    // PROFILE STATS
    // =========================
    defineField({
      name: "stats",
      title: "Key Highlights",
      type: "array",
      description: "Displayed on About or Hero section",
      of: [
        defineField({
          name: "stat",
          title: "Stat",
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "value",
              title: "Value",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "label",
              subtitle: "value",
            },
          },
        }),
      ],
      initialValue: [
        { label: "Years of Experience", value: "2+" },
        { label: "Robotics Web Systems", value: "Multiple" },
        { label: "Full-Stack Projects", value: "10+" },
        { label: "Real-Time Systems", value: "Production Ready" },
      ],
    }),
  ],

  // =========================
  // STUDIO PREVIEW
  // =========================
  preview: {
    select: {
      title: "firstName",
      subtitle: "headline",
      media: "profileImage",
    },
  },
});
