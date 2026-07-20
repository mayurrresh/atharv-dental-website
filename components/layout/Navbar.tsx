import Link from "next/link";
import { Phone, CalendarDays } from "lucide-react";

import { Button } from "@/components/ui/button";
import { navigation } from "@/constants/navigation";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
      <div className="container-width flex h-20 items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex flex-col">
          <span className="text-2xl font-extrabold tracking-wide text-blue-700">
            ATHARV
          </span>

          <span className="text-xs text-slate-500">
            Dentofacial Aesthetic Laser Clinic
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="outline">
            <Phone className="mr-2 h-4 w-4" />
            Call Now
          </Button>

          <Button>
            <CalendarDays className="mr-2 h-4 w-4" />
            Book Appointment
          </Button>
        </div>

        {/* Mobile Placeholder */}
        <div className="lg:hidden">
          <Button variant="outline" size="icon">
            ☰
          </Button>
        </div>
      </div>
    </header>
  );
}