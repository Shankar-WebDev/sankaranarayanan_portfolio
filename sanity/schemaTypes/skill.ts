import { defineField, defineType } from "sanity";

export default defineType({
  name: "skill",
  title: "Skills",
  type: "document",
  // Optional: Default sorting by Category Order, then Proficiency
  orderings: [
    {
      title: "Category Order",
      name: "categoryOrderAsc",
      by: [
        { field: "categoryOrder", direction: "asc" },
        { field: "percentage", direction: "desc" },
      ],
    },
  ],

  fields: [
    defineField({
      name: "name",
      title: "Skill Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Backend", value: "backend" },
          { title: "Frontend", value: "frontend" },
          { title: "Robotics / ROS", value: "robotics" },
          { title: "Mobile", value: "mobile" },
          { title: "Database", value: "database" },
          { title: "DevOps", value: "devops" },
          { title: "AI & Automation", value: "ai-automation" }, // ✅ This fixes your specific issue
          { title: "Design", value: "design" },
          { title: "Tools", value: "tools" },
          { title: "Soft Skills", value: "soft-skills" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "categoryOrder",
      title: "Category Order",
      type: "number",
      description:
        "1=Backend,2=Frontend, 3=Robotics, 4=Mobile, 5=Database, 6=DevOps, 7=AI, 8=Design, 9=Tools, 10=Soft Skills",
      validation: (Rule) => Rule.required().min(1).max(20),
    }),

    defineField({
      name: "proficiency",
      title: "Proficiency Level",
      type: "string",
      options: {
        list: [
          { title: "Beginner", value: "beginner" },
          { title: "Intermediate", value: "intermediate" },
          { title: "Advanced", value: "advanced" },
          { title: "Expert", value: "expert" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "percentage",
      title: "Proficiency Percentage",
      type: "number",
      validation: (Rule) => Rule.min(0).max(100),
    }),

    defineField({
      name: "yearsOfExperience",
      title: "Years of Experience",
      type: "number",
      validation: (Rule) => Rule.min(0).max(20),
    }),

    defineField({
      name: "color",
      title: "Brand Color (Hex)",
      type: "string",
      description: "Example: #61DAFB",
      // ✅ ADDED REQUIRED: Prevents skills from breaking if they lack a color
      validation: (Rule) =>
        Rule.required().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, {
          name: "hex", // Optional: Checks if it is a valid hex code
          invert: false,
        }),
    }),
  ],
});
