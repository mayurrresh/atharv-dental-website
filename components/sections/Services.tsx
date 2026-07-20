import SectionHeader from "@/components/common/SectionHeader";
import ServiceCard from "@/components/cards/ServiceCard";

import { services } from "@/constants/services";

export default function Services() {
  return (
    <section
      id="services"
      className="bg-slate-50 py-24"
    >
      <div className="container-width">

        <SectionHeader
          badge="Our Services"
          title="Comprehensive Care"
          highlight="For Every Smile"
          description="We offer a complete range of dental, cosmetic and laser treatments using advanced technology and a patient-first approach."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              service={service}
            />
          ))}
        </div>

      </div>
    </section>
  );
}