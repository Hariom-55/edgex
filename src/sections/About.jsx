import { GENERAL_ASSETS } from '../assets';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { VISION_MISSION } from '../data/siteContent';

export default function About() {
  return (
    <section id="about" className="bg-soft-white py-20 md:py-28 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <SectionHeading
            label="About EdgeX Learning"
            title="Building Capable Professionals,"
            editorialText="Not Just Exam Candidates"
            className="mb-1"
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mt-12">
          {/* Narrative */}
          <Reveal>
            <p className="text-charcoal text-base md:text-lg leading-relaxed mb-5 opacity-75">
              EdgeX Learning was founded by{' '}
              <strong className="text-navy font-semibold">CA/CS Nihal Bhatt</strong> to bring
              together a cohesive team of qualified, highly experienced educators and industry
              professionals under one focused academic umbrella.
            </p>
            <p className="text-charcoal text-base leading-relaxed mb-8 opacity-65">
              With centres in Borivali and Andheri East, EdgeX connects theoretical learning with
              practical industry understanding — actively supporting both the academic and personal
              growth of every student through structured mentorship and intimate batch sizes.
            </p>

            {/* Vision & Mission */}
            <div className="space-y-4">
              {VISION_MISSION.map((item) => (
                <div
                  key={item.key}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-xl ${item.badgeClass} flex-shrink-0 flex items-center justify-center`}
                    >
                      <Icon name={item.icon} size={20} className={item.iconClass} />
                    </div>
                    <div>
                      <h4 className="text-navy font-bold text-base mb-1 font-heading">
                        {item.title}
                      </h4>
                      <p className="text-charcoal opacity-65 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Founder Card */}
          <Reveal className="flex justify-center" style={{ transitionDelay: '0.15s' }}>
            <div className="bg-navy rounded-3xl p-8 max-w-sm w-full relative pattern-dots overflow-hidden">
              <div
                style={{
                  position: 'absolute',
                  top: '-30px',
                  right: '-30px',
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: 'rgba(60,80,125,0.12)',
                }}
                aria-hidden="true"
              />
              <div
                className="img-placeholder-dark rounded-2xl mb-6 relative z-10 overflow-hidden"
                style={{ width: '100%', height: '280px' }}
              >
                <img
                  src={GENERAL_ASSETS.founderNihalBhattPortrait}
                  alt="Portrait placeholder for CA/CS Nihal Bhatt, Founder of EdgeX Learning"
                  className="w-full h-full object-contain block"
                  style={{ objectFit: 'contain' }}
                />
              </div>

              <div className="gold-line mb-4 relative z-10" />
              <h3 className="text-white text-xl font-bold mb-1 relative z-10 font-heading">
                CA/CS Nihal Bhatt
              </h3>
              <p className="text-gold text-sm font-medium mb-3 relative z-10">
                Founder, EdgeX Learning
              </p>
              <p className="text-blue-200 opacity-45 text-sm leading-relaxed relative z-10">
                Chartered Accountant and Company Secretary with a vision to bring experienced
                educators and industry professionals together under one structured academic
                platform.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
