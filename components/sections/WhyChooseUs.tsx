import FeatureCard from "@/components/cards/FeatureCard";
import SectionHeader from "@/components/common/SectionHeader";

import { features } from "@/constants/features";

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="bg-white py-24"
    >
      <div className="container-width">

        <SectionHeader
          badge="Why Choose Us"
          title="Why Patients Trust"
          highlight="Atharv Dental Clinic"
          description="Combining advanced technology, experienced doctors, and patient-focused care to deliver exceptional dental and aesthetic treatments."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
            />
          ))}
        </div>

      </div>
    </section>
  );
}