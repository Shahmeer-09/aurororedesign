import { TestimonialsMinimal } from "@/components/ui/minimal-testimonial";
import { testimonials } from "./testimonials";

export function TestimonialSlider() {
  return (
    <section
      aria-labelledby="testimonials-title"
      aria-roledescription="carousel"
      className="wrap pt-9 pb-14 md:pt-12 md:pb-20"
    >
      <h2 className="sr-only" id="testimonials-title">
        Testimonials
      </h2>
      <TestimonialsMinimal testimonials={testimonials} />
    </section>
  );
}
