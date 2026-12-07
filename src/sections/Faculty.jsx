import FacultyCard from '../components/FacultyCard';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { FACULTY_MEMBERS } from '../data/faculty';

export default function Faculty() {
  return (
    <section id="faculty" className="gradient-hero pattern-grid py-20 md:py-28 px-6 md:px-8">
      <div className="max-w-7xl mx-auto relative z-10">
        <Reveal className="mb-14">
          <SectionHeading
            align="center"
            theme="dark"
            label="Our Faculty"
            title="Learn From"
            editorialText="Industry Experts"
            subtitle="Decades of combined experience in accounting, taxation, corporate law, audit, and finance."
          />
        </Reveal>

        <Reveal className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {FACULTY_MEMBERS.map((member) => (
            <FacultyCard key={member.name} member={member} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
