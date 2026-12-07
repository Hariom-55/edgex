import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import TestimonialCard from '../components/TestimonialCard';
import { TESTIMONIALS } from '../data/testimonials';

export default function Testimonials() {
  return (
    <section className="bg-white py-20 md:py-28 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <Reveal className="mb-14">
          <SectionHeading
            align="center"
            label="Student Voices"
            title="What Our Students"
            editorialText="Say About Us"
          />
        </Reveal>

        <Reveal className="testimonial-track">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
