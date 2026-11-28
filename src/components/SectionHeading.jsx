export default function SectionHeading({ label, children, as: Title = 'h2' }) {
  return <header className="section-heading">
    <p className="eyebrow">{label}</p>
    <Title id="room-title" tabIndex={-1}>{children}</Title>
  </header>
}
