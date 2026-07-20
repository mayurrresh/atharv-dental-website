import SectionHeader from "@/components/common/SectionHeader";
import TestimonialCard from "@/components/cards/TestimonialCard";

import { testimonials } from "@/constants/testimonials";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-slate-50 py-24">
      <div className="container-width">

        <SectionHeader
          badge="Testimonials"
          title="What Our"
          highlight="Patients Say"
          description="We are proud to earn the trust of our patients through quality treatment, compassionate care, and excellent service."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
            />
          ))}
        </div>

      </div>
    </section>
  );
}