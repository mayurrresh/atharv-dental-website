import { doctors } from "@/constants/doctors";

import DoctorCard from "@/components/cards/DoctorCard";
import SectionHeader from "@/components/common/SectionHeader";

export default function Doctors() {
  return (
    <section
      id="doctors"
      className="bg-white py-24"
    >
      <div className="container-width">

        <SectionHeader
          badge="Meet Our Doctors"
          title="Caring Hands,"
          highlight="Trusted Professionals"
          description="Our experienced team is committed to delivering exceptional dental and aesthetic care with compassion, precision, and the latest technology."
        />

        <div className="grid gap-10 md:grid-cols-2">
          {doctors.map((doctor) => (
            <DoctorCard
              key={doctor.name}
              doctor={doctor}
            />
          ))}
        </div>

      </div>
    </section>
  );
}