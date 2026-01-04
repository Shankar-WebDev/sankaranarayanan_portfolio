import { defineField, defineType } from "sanity";

export default defineType({
  name: "skill",
  title: "Skills",
  type: "document",

  fields: [
    // =========================
    // SKILL NAME
    // =========================
    defineField({
      name: "name",
      title: "Skill Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    // =========================
    // CATEGORY
    // =========================
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Backend", value: "backend" },
          { title: "Frontend", value: "frontend" },
          { title: "Robotics / ROS", value: "robotics" },
          { title: "DevOps", value: "devops" },
          { title: "Database", value: "database" },
          { title: "Mobile", value: "mobile" },
          { title: "Design", value: "design" },
          { title: "AI", value: "ai-automation" },
          { title: "Tools", value: "tools" },
          { title: "Soft-skills", value: "soft-skills" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),

    // =========================
    // CATEGORY ORDER  👈 ADD THIS
    // =========================
    defineField({
      name: "categoryOrder",
      title: "Category Order",
      type: "number",
      description: "Controls category priority in UI (lower = higher priority)",
      validation: (Rule) => Rule.required().min(1).max(99),
    }),

    // =========================
    // PROFICIENCY
    // =========================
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
      title: "Brand Color",
      type: "string",
    }),
  ],
});
