import { LucideIcon } from "lucide-react";

type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type ServiceCardProps = {
  service: Service;
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <div className="group rounded-3xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 transition-colors group-hover:bg-blue-600">
        <Icon className="h-8 w-8 text-blue-600 transition-colors group-hover:text-white" />
      </div>

      <h3 className="mb-4 text-2xl font-semibold text-slate-900">
        {service.title}
      </h3>

      <p className="leading-7 text-slate-600">
        {service.description}
      </p>
    </div>
  );
}