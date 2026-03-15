function ServiceCard({ icon: Icon, title, description }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center mb-4">
        <Icon className="h-6 w-6 text-primary-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  )
}

export default ServiceCard
