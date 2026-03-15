import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    details: '+91 9247764856',
    link: 'tel:+919247764856',
  },
  {
    icon: Mail,
    title: 'Email',
    details: 'mallikarjun@siritech.co.in',
    link: 'mailto:mallikarjun@siritech.co.in',
  },
  {
    icon: MapPin,
    title: 'Address',
    details: 'H. No: 30-265/21/31/G7, Sai Kalyan Apartment, RKH Colony, ECIL Post, Hyderabad - 500062',
    link: null,
  },
  {
    icon: Clock,
    title: 'Business Hours',
    details: 'Monday - Saturday: 9:00 AM - 6:00 PM',
    link: null,
  },
]

function Contact() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white">
        <div className="container-custom py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block bg-primary-50 text-primary-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              Contact Us
            </span>
            <h1 className="heading-primary text-balance mb-6">
              Let's Discuss Your Requirements
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Get in touch with our team to discuss your telecom and security needs. 
              We're here to help you find the perfect solution.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>
              <div className="space-y-6 mb-10">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="h-5 w-5 text-primary-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{info.title}</h3>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-gray-600 hover:text-primary-500 transition-colors text-sm font-medium flex items-center gap-2"
                        >
                          {info.details}
                          {info.title === 'Email' && <ExternalLink className="h-4 w-4" />}
                        </a>
                      ) : (
                        <p className="text-gray-600 text-sm">{info.details}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Contact Person */}
              <div className="p-6 bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl border border-primary-200">
                <h3 className="font-semibold text-gray-900 mb-2">Contact Person</h3>
                <p className="text-lg font-bold text-primary-600 mb-1">MALLIKARJUNA C</p>
                <p className="text-gray-600 text-sm">Managing Partner, SIRI TECH</p>
                <p className="text-gray-500 text-xs mt-3">
                  Founded in 2020 with over a decade of experience in Power Electronics and Telecommunication sectors.
                </p>
              </div>
            </div>

            {/* Information Section */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 md:p-10 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Reach Out to SIRI TECH?</h2>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'Expert Consultation',
                    description: 'Get professional advice on your cellular infrastructure needs from experienced engineers.',
                  },
                  {
                    title: 'Quick Response',
                    description: 'We respond to inquiries promptly and provide detailed project timelines and quotations.',
                  },
                  {
                    title: 'PAN India Coverage',
                    description: 'With presence across India, we can support your projects wherever you need us.',
                  },
                  {
                    title: 'Proven Expertise',
                    description: 'Trusted by major telecom operators for RF surveys, BTS installation, and drive testing.',
                  },
                  {
                    title: 'Flexible Engagement',
                    description: 'Whether you need a single service or end-to-end solutions, we customize our approach.',
                  },
                ].map((item, index) => (
                  <div key={index} className="pb-4 border-b border-gray-200 last:border-0">
                    <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                <p className="text-primary-900 text-sm">
                  <strong>Ready to discuss your project?</strong> Contact us today via email or phone to schedule a consultation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Coverage Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeading
            label="Our Reach"
            title="Service Coverage Across India"
            description="SIRI TECH provides cellular services across PAN India with teams positioned for quick deployment."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { region: 'North India', cities: 'Delhi, Punjab, Himachal Pradesh, Haryana' },
              { region: 'South India', cities: 'Telangana, Andhra Pradesh, Karnataka, Tamil Nadu' },
              { region: 'East India', cities: 'West Bengal, Odisha, Jharkhand, Bihar' },
              { region: 'West India', cities: 'Maharashtra, Gujarat, Rajasthan, Goa' },
            ].map((coverage, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 mb-2">{coverage.region}</h3>
                <p className="text-gray-600 text-sm">{coverage.cities}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 bg-white rounded-2xl shadow-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.3835!2d78.5537!3d17.4735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI4JzI0LjYiTiA3OMKwMzMnMTMuMyJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SIRI TECH Office Location"
              className="w-full"
            />
          </div>
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-2">
              <strong>Registered Office:</strong> H. No: 30-265/21/31/G7, Sai Kalyan Apartment, 
              RKH Colony, ECIL Post, Hyderabad - 500062, India
            </p>
            <p className="text-gray-500 text-sm">
              Email: <a href="mailto:mallikarjun@siritech.co.in" className="text-primary-500 hover:underline">mallikarjun@siritech.co.in</a> | 
              Phone: <a href="tel:+919247764856" className="text-primary-500 hover:underline">+91 9247764856</a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
