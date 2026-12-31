export default function SectionHeader({ eyebrow, gold = false, title, subtitle, center = false }) {
  return (
    <div className={`section-header ${center ? 'section-header--center' : ''}`}>
      {eyebrow && (
        <span className={`eyebrow ${gold ? 'eyebrow--gold' : ''}`}>{eyebrow}</span>
      )}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
