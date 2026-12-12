import { Rocket, Users, Eye } from "lucide-react";

const stats = [
  {
    value: "2.5K+",
    label: "Projects Shared",
    icon: Rocket,
  },
  {
    value: "10K+",
    label: "Active Creators",
    icon: Users,
  },
  {
    value: "50K+",
    label: "Monthly Visitors",
    icon: Eye,
  },
];

const StatsCard = () => {
  return (
    <section
      aria-label="Community statistics"
      className="mx-auto w-full max-w-3xl px-6 pb-16"
    >
      <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map(({ value, label, icon: Icon }) => (
          <div
            key={label}
            className="group flex flex-col items-center justify-center gap-2 px-6 py-5 sm:py-2"
          >
            {/* Icon and Value */}
            <div className="flex items-center justify-center gap-2.5">
              <Icon
                className="size-5 text-brand-light transition-colors group-hover:text-foreground"
                aria-hidden="true"
              />

              <span className="text-3xl font-bold tracking-tight text-foreground tabular-nums sm:text-4xl">
                {value}
              </span>
            </div>

            {/* Label */}
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsCard;
