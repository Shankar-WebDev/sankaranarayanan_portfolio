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
 */
const CATEGORY_META: Record<
  string,
  { label: string; order: number }
> = {
  robotics: { label: "Robotics & ROS", order: 1 },
  realtime: { label: "Real-Time & Communication", order: 2 },
  system: { label: "System Engineering", order: 3 },
  backend: { label: "Backend & APIs", order: 4 },
  frontend: { label: "Web Frontend", order: 5 },
  "containers-networking": {
    label: "Containers & Networking",
    order: 6,
  },
  database: { label: "Databases", order: 7 },
  mobile: { label: "Mobile Development", order: 8 },
  tools: { label: "Development Tools", order: 9 },
  other: { label: "Other", order: 99 },
};

export function SkillsChart({ skills }: SkillsChartProps) {
  if (!skills || skills.length === 0) return null;

  // Group skills by category
  const groupedSkills = new Map<string, Skill[]>();

  for (const skill of skills) {
    const category = skill.category ?? "other";
    groupedSkills.set(category, [
      ...(groupedSkills.get(category) ?? []),
      skill,
    ]);
  }

  // Sort categories by engineering importance
  const sortedCategories = Array.from(groupedSkills.entries()).sort(
    ([a], [b]) =>
      (CATEGORY_META[a]?.order ?? 50) -
      (CATEGORY_META[b]?.order ?? 50)
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {sortedCategories.map(([category, categorySkills]) => {
        if (!categorySkills.length) return null;

        const displayLabel =
          CATEGORY_META[category]?.label ?? "Other";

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

        const chartHeight = Math.max(140, categorySkills.length * 32);

        return (
          <div
            key={category}
            className="rounded-xl border bg-card overflow-hidden transition-all hover:shadow-lg hover:border-primary/50"
          >
            {/* Header */}
            <div className="border-b bg-muted/50 px-4 py-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">
                  {displayLabel}
                </h3>
                <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                  {categorySkills.length}
                </span>
              </div>
            </div>

            {/* Chart */}
            <div className="p-4">
              <ChartContainer
                id={`skills-${category}`}
                config={chartConfig}
                style={{ height: chartHeight }}
              >
                <BarChart
                  data={chartData}
                  layout="vertical"
                  margin={{ left: 0, right: 28, top: 5, bottom: 5 }}
                >
                  <XAxis type="number" hide domain={[0, 100]} />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={90}
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    className="text-xs"
                  />
                  <ChartTooltip
                    cursor={false}
                    content={
                      <ChartTooltipContent
                        indicator="line"
                        nameKey="proficiency"
                      />
                    }
                  />
                  <Bar
                    dataKey="proficiency"
                    radius={[0, 6, 6, 0]}
                    barSize={18}
                  >
                    <LabelList
                      dataKey="proficiency"
                      position="right"
                      offset={4}
                      className="fill-foreground text-[10px] font-medium"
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
