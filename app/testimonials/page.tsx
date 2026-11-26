import { PageHero } from "@/components/shared/PageHero";
import { testimonialRating, testimonials } from "@/data/home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Patient Testimonials",
  description:
    "Written feedback published on the AB Skin Clinic website about consultations with Dr. S. Madhuri in Hyderabad.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="What people say"
        text="Please take a look below at some of the recent testimonials we have received from our patients. We welcome patient feedback to let us know how we can improve."
      />
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <p className="inline-flex items-baseline gap-3 rounded-full border border-line bg-sand px-5 py-3">
          <span className="font-serif text-4xl leading-none text-teal">{testimonialRating.score}</span>
          <span className="text-sm font-semibold text-teal-dark">{testimonialRating.label}</span>
        </p>
      </div>
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:px-6 md:grid-cols-2">
        {testimonials.map((item) => (
          <blockquote key={item.name} className="rounded-[1.75rem] border border-line bg-sand p-6">
            <p className="font-serif text-4xl leading-none text-teal">“</p>
            <p className="leading-7">{item.text}</p>
            <footer className="mt-4 font-semibold text-teal-dark">{item.name}</footer>
          </blockquote>
        ))}
      </div>
    </>
  );
}
