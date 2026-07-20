import { LucideIcon } from "lucide-react";

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type FeatureCardProps = {
  feature: Feature;
};

export default function FeatureCard({ feature }: FeatureCardProps) {
  const Icon = feature.icon;

  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 transition-colors group-hover:bg-blue-600">
        <Icon className="h-8 w-8 text-blue-600 transition-colors group-hover:text-white" />
      </div>

      <h3 className="mb-4 text-xl font-semibold text-slate-900">
        {feature.title}
      </h3>

      <p className="leading-7 text-slate-600">
        {feature.description}
      </p>
    </div>
  );
}