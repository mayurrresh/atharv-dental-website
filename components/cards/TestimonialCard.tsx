import { Star } from "lucide-react";
import { Testimonial } from "@/types/testimonial";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export default function TestimonialCard({
  testimonial,
}: TestimonialCardProps) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="mb-6 flex gap-1">
        {[...Array(testimonial.rating)].map((_, index) => (
          <Star
            key={index}
            className="h-5 w-5 fill-yellow-400 text-yellow-400"
          />
        ))}
      </div>

      <p className="leading-7 text-slate-600">
        "{testimonial.review}"
      </p>

      <div className="mt-8 border-t pt-4">
        <h3 className="font-semibold text-slate-900">
          {testimonial.name}
        </h3>

        <p className="text-sm text-slate-500">
          Verified Google Review
        </p>
      </div>
    </div>
  );
}