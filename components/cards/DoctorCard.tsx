import Image from "next/image";
import { BadgeCheck, User } from "lucide-react";

type Doctor = {
  name: string;
  designation: string;
  experience: string;
  image: string;
  description: string;
};

type DoctorCardProps = {
  doctor: Doctor;
};

export default function DoctorCard({ doctor }: DoctorCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="relative flex h-96 w-full items-center justify-center bg-slate-100">
        {doctor.image ? (
          <Image
            src={doctor.image}
            alt={doctor.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-100">
              <User className="h-12 w-12 text-blue-600" />
            </div>

            <h4 className="mt-5 text-lg font-semibold text-slate-800">
              Doctor Photo
            </h4>

            <p className="mt-1 text-sm text-slate-500">
              To be provided by the clinic
            </p>
          </div>
        )}
      </div>

      <div className="p-8">
        <h3 className="text-2xl font-bold text-slate-900">
          {doctor.name}
        </h3>

        <p className="mt-2 font-medium text-blue-600">
          {doctor.designation}
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700">
          <BadgeCheck className="h-4 w-4" />
          {doctor.experience}
        </div>

        <p className="mt-6 leading-7 text-slate-600">
          {doctor.description}
        </p>
      </div>
    </div>
  );
}