"use client";

import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface Skill {
  name: string | null;
  category: string | null;
  proficiency: string | null;
  percentage: number | null;
  yearsOfExperience: number | null;
  color: string | null;
}

interface SkillsChartProps {
  skills: Skill[];
}

/**
 * Category labels & ordering tuned for
 * Robotics Web & System Engineer
 * * ✅ UPDATED: Keys now match Sanity data exactly.
 */
const CATEGORY_META: Record<
  string,
  { label: string; order: number }
> = {
  robotics: { label: "Robotics & ROS", order: 1 },
  "ai-automation": { label: "AI & Automation", order: 2 }, // Added this
  backend: { label: "Backend & Systems", order: 3 },
  frontend: { label: "Web Frontend", order: 4 },
  mobile: { label: "Mobile Development", order: 5 },
  database: { label: "Databases", order: 6 },
  devops: { label: "DevOps & Cloud", order: 7 }, // Renamed from 'containers-networking'
  design: { label: "Design & UX", order: 8 },
  tools: { label: "Tools & Testing", order: 9 },
  "soft-skills": { label: "Leadership & Soft Skills", order: 10 },
  other: { label: "Other", order: 99 },
};

export function SkillsChart({ skills }: SkillsChartProps) {
  if (!skills || skills.length === 0) return null;

  // Group skills by category
  const groupedSkills = new Map<string, Skill[]>();

  for (const skill of skills) {
    // If the category from Sanity exists in our META map, use it. Otherwise 'other'.
    const categoryKey = skill.category && CATEGORY_META[skill.category] 
      ? skill.category 
      : "other";
      
    groupedSkills.set(categoryKey, [
      ...(groupedSkills.get(categoryKey) ?? []),
      skill,
    ]);
  }

  // Sort categories by engineering importance
  const sortedCategories = Array.from(groupedSkills.entries()).sort(
    ([a], [b]) =>
      (CATEGORY_META[a]?.order ?? 50) -
      (CATEGORY_META[b]?.order ?? 50)
  );

/* ... existing imports and types ... */

return (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    {sortedCategories.map(([category, categorySkills]) => {
      if (!categorySkills.length) return null;

      const displayLabel = CATEGORY_META[category]?.label ?? "Other";

      const chartData = categorySkills.map((skill) => ({
        name: skill.name ?? "Unknown",
        proficiency: skill.percentage ?? 0,
        fill: skill.color ?? "hsl(var(--primary))",
      }));

      const chartConfig = {
        proficiency: {
          label: "Proficiency",
          color: "hsl(var(--primary))",
        },
      } satisfies ChartConfig;

      // Adjust height: Higher multiplier for better spacing
      const chartHeight = Math.max(160, categorySkills.length * 40);

      return (
        <div
          key={category}
          className="rounded-xl border bg-card overflow-hidden transition-all hover:shadow-lg hover:border-primary/50 flex flex-col"
        >
          {/* Header */}
          <div className="border-b bg-muted/50 px-4 py-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{displayLabel}</h3>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                {categorySkills.length}
              </span>
            </div>
          </div>

          {/* Chart Container */}
          <div className="p-4 flex-1 flex items-center">
            <ChartContainer
              id={`skills-${category}`}
              config={chartConfig}
              className="w-full"
              style={{ height: chartHeight }}
            >
              <BarChart
                data={chartData}
                layout="vertical"
                margin={{ left: -10, right: 40, top: 10, bottom: 10 }} // Adjusted margins
              >
                {/* FIXED: Force domain to 100 so bars are scaled equally */}
                <XAxis type="number" hide domain={[0, 100]} />
                
                <YAxis
                  dataKey="name"
                  type="category"
                  width={110} // Increased width for longer skill names
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                  className="text-xs font-medium fill-muted-foreground"
                />
                
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="line" />}
                />
                
                <Bar
                  dataKey="proficiency"
                  radius={[0, 4, 4, 0]}
                  barSize={24} // Slightly thicker bars for better visibility
                >
                  <LabelList
                    dataKey="proficiency"
                    position="right"
                    offset={12}
                    className="fill-foreground text-[11px] font-bold"
                    formatter={(v: number) => `${v}%`}
                  />
                </Bar>
              </BarChart>
            </ChartContainer>
          </div>
        </div>
      );
    })}
  </div>
);
}