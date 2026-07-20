import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Phone, CalendarDays, Star, ShieldCheck } from "lucide-react";
import heroClinic from "@/images/hero-clinic.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-cyan-50"
    >
      {/* Background Decorations */}
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-blue-100 blur-3xl opacity-60" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-cyan-100 blur-3xl opacity-60" />

      <div className="container-width relative grid min-h-screen items-center gap-16 py-20 lg:grid-cols-2">

        {/* Left Content */}
        <div className="space-y-8">

          {/* Badge */}
          <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            ✨ Trusted Dental & Aesthetic Care Since 2013
          </div>

          {/* Heading */}
          <div className="space-y-5">
            <h1 className="text-5xl font-extrabold leading-tight text-slate-900 lg:text-7xl">
              Advanced
              <span className="block text-blue-700">
                Dental,
              </span>
              Laser & Skin Care
              <span className="block">
                You Can Trust.
              </span>
            </h1>

            <p className="max-w-xl text-lg leading-8 text-slate-600">
              Atharv Dentofacial Aesthetic Laser Clinic provides advanced
              dental, cosmetic, laser and skin treatments in
              Chhatrapati Sambhajinagar with compassionate care,
              experienced doctors and modern technology.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="h-14 rounded-xl px-8">
              <CalendarDays className="mr-2 h-5 w-5" />
              Book Appointment
            </Button>

            <Button variant="outline" size="lg" className="h-14 rounded-xl px-8">
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </Button>
          </div>

          {/* Trust Cards */}
          <div className="grid grid-cols-1 gap-4 pt-6 sm:grid-cols-3">

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <ShieldCheck className="mb-3 text-blue-600" />
              <h3 className="font-bold">Since 2013</h3>
              <p className="text-sm text-slate-500">
                Trusted Dental Care
              </p>
            </div>

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <Star className="mb-3 text-yellow-500 fill-yellow-500" />
              <h3 className="font-bold">5★ Reviews</h3>
              <p className="text-sm text-slate-500">
                Happy Patients
              </p>
            </div>

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <ShieldCheck className="mb-3 text-cyan-600" />
              <h3 className="font-bold">Advanced Care</h3>
              <p className="text-sm text-slate-500">
                Modern Equipment
              </p>
            </div>

          </div>
        </div>

        {/* Right Side */}
        <div className="relative h-[600px] w-[500px] overflow-hidden rounded-[40px] shadow-2xl">
  <Image
  src={heroClinic}
  alt="Atharv Dentofacial Aesthetic Laser Clinic"
  fill
  priority
  className="object-cover"
/>

  {/* Optional overlay */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
</div>

      </div>
    </section>
  );
}