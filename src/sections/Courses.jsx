import CourseCard from '../components/CourseCard';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { COURSES } from '../data/courses';
import { scrollToSection } from '../utils/scroll';

export default function Courses({ onSelectCourse }) {
  return (
    <section id="courses" className="bg-white py-20 md:py-28 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <Reveal className="mb-14">
          <SectionHeading
            align="center"
            label="Our Programmes"
            title={
              <>
                Professional Courses &amp;
                <br />
                Academic Pathways
              </>
            }
            subtitle="Structured coaching with experienced faculty for India's most demanding professional qualifications."
          />
        </Reveal>

        <Reveal className="course-scroll">
          {COURSES.map((course) => (
            <CourseCard key={course.id} course={course} onSelectCourse={onSelectCourse} />
          ))}
        </Reveal>

        <Reveal className="text-center mt-12">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#contact');
            }}
            className="btn-primary"
          >
            <span>View All Course Details</span>
            <Icon name="arrowRight" size={16} strokeWidth={2} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
