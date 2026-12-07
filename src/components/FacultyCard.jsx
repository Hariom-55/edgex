export default function FacultyCard({ member }) {
  const { name, subject, designation, image, imageAlt, isFounder } = member;

  return (
    <article
      className="rounded-2xl p-5 md:p-6 text-center card-lift"
      style={
        isFounder
          ? {
              background: 'rgba(224,197,143,0.08)',
              border: '1px solid rgba(224,197,143,0.2)',
            }
          : {
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(4px)',
            }
      }
    >
      <div
        className="rounded-full mx-auto mb-4 overflow-hidden flex items-center justify-center"
        style={{
          width: '88px',
          height: '88px',
          border: isFounder
            ? '2px solid rgba(224,197,143,0.35)'
            : '2px solid rgba(224,197,143,0.2)',
        }}
      >
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-contain block"
          style={{ objectFit: 'contain' }}
        />
      </div>

      <h4 className="text-white font-bold text-sm mb-1 font-heading">{name}</h4>
      <p className="text-gold text-xs font-medium mb-1.5">{subject}</p>
      <p className="text-blue-200 opacity-35 text-xs">{designation}</p>
    </article>
  );
}
