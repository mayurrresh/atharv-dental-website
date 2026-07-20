import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact } from "@/constants/contact";

export default function Contact() {
  return (
    <section id="contact" className="bg-slate-50 py-24">
      <div className="container-width">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-blue-700">
            Contact Us
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
            Book Your
            <span className="block text-blue-600">
              Appointment Today
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Have questions or want to schedule a consultation? We'd love to
            hear from you.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left */}
          <div className="space-y-6">
            <div className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm">
              <Phone className="mt-1 h-6 w-6 text-blue-600" />
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-slate-600">{contact.phone}</p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm">
              <Mail className="mt-1 h-6 w-6 text-blue-600" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-slate-600">{contact.email}</p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm">
              <MapPin className="mt-1 h-6 w-6 text-blue-600" />
              <div>
                <h3 className="font-semibold">Address</h3>
                <p className="text-slate-600">{contact.address}</p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm">
              <Clock className="mt-1 h-6 w-6 text-blue-600" />
              <div>
                <h3 className="font-semibold">Working Hours</h3>

                {contact.timings.map((time) => (
                  <p key={time} className="text-slate-600">
                    {time}
                  </p>
                ))}
              </div>
            </div>

            <Button size="lg" className="w-full">
              Book Appointment
            </Button>
          </div>

          {/* Right */}
          <div className="overflow-hidden rounded-3xl shadow-lg">
            <iframe
              src={contact.mapEmbed}
              width="100%"
              height="550"
              loading="lazy"
              allowFullScreen
              className="border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}