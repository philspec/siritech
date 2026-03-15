function SectionHeading({ label, title, description, centered = true }) {
  return (
    <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''} mb-12`}>
      {label && (
        <span className="inline-block text-primary-500 font-semibold text-sm tracking-wide uppercase mb-3">
          {label}
        </span>
      )}
      <h2 className="heading-secondary text-balance mb-4">{title}</h2>
      {description && (
        <p className="text-gray-600 leading-relaxed">{description}</p>
      )}
    </div>
  )
}

export default SectionHeading
