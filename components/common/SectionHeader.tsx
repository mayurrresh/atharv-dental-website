type SectionHeaderProps = {
  badge: string;
  title: string;
  highlight?: string;
  description: string;
};

export default function SectionHeader({
  badge,
  title,
  highlight,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-16 max-w-3xl text-center">
      <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-blue-700">
        {badge}
      </span>

      <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
        {title}

        {highlight && (
          <span className="block text-blue-600">
            {highlight}
          </span>
        )}
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">
        {description}
      </p>
    </div>
  );
}