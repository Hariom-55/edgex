import { useState } from 'react';
import { CENTRE_OPTIONS, COURSE_OPTIONS } from '../data/siteContent';
import Icon from './Icon';

const INITIAL_VALUES = {
  fullName: '',
  phone: '',
  email: '',
  course: '',
  centre: '',
  questions: '',
};

export default function ContactForm({ preselectedCourse = '' }) {
  const [formData, setFormData] = useState({
    ...INITIAL_VALUES,
    course: preselectedCourse || '',
  });
  const [errors, setErrors] = useState({});
  const [submittedNote, setSubmittedNote] = useState('');

  const validate = (values) => {
    const nextErrors = {};
    const trimmedName = values.fullName.trim();
    const trimmedPhone = values.phone.trim();
    const trimmedEmail = values.email.trim();

    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!trimmedPhone) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (!/^[+]?[\d\s()-]{8,16}$/.test(trimmedPhone)) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
    if (submittedNote) {
      setSubmittedNote('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedNote('');
      return;
    }

    // Ready for future API integration (e.g., POST /api/enquiries with formData)
    setErrors({});
    setSubmittedNote(
      'Thank you for your enquiry! This is a demo form — in production, your enquiry will be submitted to EdgeX Learning.'
    );
    setFormData(INITIAL_VALUES);
  };

  const baseInputClasses =
    'w-full px-4 py-3.5 rounded-xl border border-gray-200 text-sm bg-soft-white focus:border-royal focus:outline-none transition';

  return (
    <form className="space-y-4" onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-fullName" className="sr-only">
            Full Name
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Full Name"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-fullName' : undefined}
            className={baseInputClasses}
          />
          {errors.fullName && (
            <p id="error-fullName" className="text-xs mt-1.5" style={{ color: '#991b1b' }}>
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="sr-only">
            Phone Number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'error-phone' : undefined}
            className={baseInputClasses}
          />
          {errors.phone && (
            <p id="error-phone" className="text-xs mt-1.5" style={{ color: '#991b1b' }}>
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-email" className="sr-only">
          Email Address
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email Address"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'error-email' : undefined}
          className={baseInputClasses}
        />
        {errors.email && (
          <p id="error-email" className="text-xs mt-1.5" style={{ color: '#991b1b' }}>
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-course" className="sr-only">
          Select Course of Interest
        </label>
        <select
          id="contact-course"
          name="course"
          value={formData.course}
          onChange={handleChange}
          className={`${baseInputClasses} ${
            formData.course ? 'text-charcoal' : 'text-gray-400'
          }`}
        >
          <option value="">Select Course of Interest</option>
          {COURSE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-centre" className="sr-only">
          Preferred Centre
        </label>
        <select
          id="contact-centre"
          name="centre"
          value={formData.centre}
          onChange={handleChange}
          className={`${baseInputClasses} ${
            formData.centre ? 'text-charcoal' : 'text-gray-400'
          }`}
        >
          <option value="">Preferred Centre</option>
          {CENTRE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-questions" className="sr-only">
          Any specific questions
        </label>
        <textarea
          id="contact-questions"
          name="questions"
          value={formData.questions}
          onChange={handleChange}
          placeholder="Any specific questions?"
          rows={3}
          className={`${baseInputClasses} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-royal text-white font-semibold text-sm py-4 rounded-xl border-none cursor-pointer transition hover:bg-blue-700 font-heading inline-flex items-center justify-center gap-2"
      >
        <span>Submit Enquiry</span>
        <Icon name="arrowRight" size={16} strokeWidth={2} />
      </button>

      {submittedNote && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl p-4 border border-gray-200 bg-soft-white flex items-start gap-2.5 text-xs text-navy leading-relaxed"
        >
          <Icon name="checkCircle" size={16} className="text-royal flex-shrink-0 mt-0.5" />
          <span>{submittedNote}</span>
        </div>
      )}
    </form>
  );
}
