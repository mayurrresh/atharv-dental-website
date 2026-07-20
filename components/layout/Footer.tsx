import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import {
  quickLinks,
  footerServices,
  socialLinks,
} from "@/constants/footer";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="container-width py-20">

        <div className="grid gap-12 lg:grid-cols-4">

          {/* Clinic */}
          <div>

            <h2 className="text-3xl font-bold text-white">
              ATHARV
            </h2>

            <p className="mt-4 leading-7">
              Atharv Dentofacial Aesthetic Laser Clinic
              providing trusted dental, cosmetic and
              laser care with modern technology.
            </p>

            <div className="mt-8 flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;

                return (
                  <Link
                    key={index}
                    href={social.href}
                    className="rounded-full bg-slate-800 p-3 transition hover:bg-blue-600"
                  >
                    <Icon size={18} />
                  </Link>
                );
              })}
            </div>

          </div>

          {/* Links */}
          <div>

            <h3 className="text-xl font-semibold text-white">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-3">

              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-blue-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}

            </ul>

          </div>

          {/* Services */}
          <div>

            <h3 className="text-xl font-semibold text-white">
              Services
            </h3>

            <ul className="mt-6 space-y-3">

              {footerServices.map((service) => (
                <li key={service}>
                  {service}
                </li>
              ))}

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-xl font-semibold text-white">
              Contact
            </h3>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">
                <Phone className="text-blue-500" />
                <span>+91 XXXXX XXXXX</span>
              </div>

              <div className="flex gap-3">
                <Mail className="text-blue-500" />
                <span>clinic@email.com</span>
              </div>

              <div className="flex gap-3">
                <MapPin className="text-blue-500" />
                <span>
                  Chhatrapati Sambhajinagar,
                  Maharashtra
                </span>
              </div>

            </div>

          </div>

        </div>

        <div className="mt-16 border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} Atharv Dentofacial Aesthetic Laser Clinic.
          All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}