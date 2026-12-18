import ContactForm from '../components/ContactForm';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import { CENTRES, QUICK_CONTACT } from '../data/siteContent';

export default function Contact({ preselectedCourse = '' }) {
  return (
    <section id="contact" className="bg-white py-20 md:py-28 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Form */}
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <div className="gold-line" />
              <span className="section-label text-royal">Get in Touch</span>
            </div>
            <h2 className="text-navy text-3xl md:text-4xl font-extrabold mb-3 leading-tight font-heading">
              Start Your <span className="font-editorial italic text-royal">Journey</span>
            </h2>
            <p className="text-charcoal opacity-55 text-sm mb-8">
              Fill in the form and our academic counsellors will reach out within 24 hours.
            </p>

            <ContactForm key={preselectedCourse || 'default'} preselectedCourse={preselectedCourse} />
          </Reveal>

          {/* Contact info */}
          <Reveal style={{ transitionDelay: '0.15s' }}>
            <div className="bg-navy rounded-2xl p-7 md:p-8 pattern-dots mb-6">
              <h3 className="text-white font-bold text-lg mb-6 font-heading">Our Centres</h3>
              <div className="space-y-4">
                {CENTRES.map((centre) => (
                  <div
                    key={centre.name}
                    className="rounded-xl p-4 sm:p-5"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gold flex-shrink-0 flex items-center justify-center">
                        <Icon name="location" size={16} className="text-navy" strokeWidth={2.2} />
                      </div>
                      <div>
                        <p className="text-white font-bold text-sm mb-1 font-heading">
                          {centre.name}
                        </p>
                        <p className="text-blue-200 opacity-45 text-xs leading-relaxed">
                          {centre.address}
                        </p>
                        <p className="text-gold text-xs font-medium mt-2">{centre.phone}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-soft-white rounded-2xl p-6">
              <h4 className="text-navy font-bold text-sm mb-4 font-heading">Quick Contact</h4>
              <div className="space-y-3 text-charcoal text-sm">
                <div className="flex items-center gap-3">
                  <Icon name="mail" size={16} className="text-royal flex-shrink-0" />
                  <span>{QUICK_CONTACT.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="phone" size={16} className="text-royal flex-shrink-0" />
                  <span>{QUICK_CONTACT.phones}</span>
                </div>
                <div className="flex items-center gap-3 opacity-55">
                  <Icon name="clock" size={16} className="text-royal flex-shrink-0" />
                  <span>{QUICK_CONTACT.hours}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
