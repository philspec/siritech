import { Link } from 'react-router-dom'
import { 
  Radio, 
  Antenna,
  Gauge,
  Activity,
  CheckCircle,
  ArrowRight,
  Phone
} from 'lucide-react'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import ServiceCard from '../components/ui/ServiceCard'

const services = [
  {
    icon: Radio,
    title: 'RF Survey',
    description: 'RFI/RFE1/RF Survey - Verify site specifics, space availability, equipment positioning, power, and media availability in accordance with network design.',
  },
  {
    icon: Antenna,
    title: 'BTS & Microwave Installation',
    description: 'BTS and Microwave Installation & Commissioning - Complete site survey, equipment installation, antenna mounting, and system configuration.',
  },
  {
    icon: Gauge,
    title: 'EMF Survey',
    description: 'Electromotive Force (EMF) Survey - Calculation and broadband EMF assessment to ensure compliance with electromagnetic safety standards.',
  },
  {
    icon: Activity,
    title: 'Drive Test',
    description: 'SCVT/SCFT Drive Test - Comprehensive functionality testing for newly installed or upgraded BTS and 5G sites.',
  },
]

const partners = [
  { name: 'Quess', logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/partners-1-t57jHBiNC3dpKOpnxbUprkgr4QcL6I.png' },
  { name: 'Vedang', logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/partners-2-wsxZ75TdEyC26gMaLjFDzpZ6KpqtJl.png' },
  { name: 'Prose Technologies', logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/partners-3-29INbgY3Dym8I2QPtEavkiF05sZstm.png' },
  { name: 'Bharat ICT', logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/partners-4-VdYJbEVV4BJ2CJO6my0F166qRLB8Z7.png' },
  { name: 'RV Solutions', logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/partners-5-YxFXLgRZJLxWgcD1gbTPPByzZW683O.png' },
  { name: 'BSNL', logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/partners-6-Dm0gmc8Bg4VMOCb2iDfSLbQV0NApic.png' },
  { name: 'Vodafone Idea', logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/partners-7-uVVmc9D26xXgQZpOcZHvXbEcdonj98.png' },
  { name: 'Bharti Airtel', logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/partners-8-Q6Xt4vAnN5U5EjgyBmmBDUzuAqlWpw.png' },
]

const whyChooseUs = [
  'Over a decade of industry experience',
  'PAN India service coverage',
  'Skilled telecom professionals',
  'Cost-effective solutions',
  'Strong customer trust',
  '24/7 Technical support',
]

function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container-custom py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <span className="inline-block bg-primary-50 text-primary-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                Trusted Telecom Partner
              </span>
              <h1 className="heading-primary text-balance mb-6">
                Cellular Infrastructure & Telecom{' '}
                <span className="text-primary-500">Solutions</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                SIRI TECH specializes in Cellular Services including RF Surveys, BTS Installation, Microwave Setup, EMF Analysis, and Drive Testing. 
                We understand the critical needs of telecom infrastructure for your company's continuity and success.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button to="/services" size="lg">
                  Explore Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button to="/contact" variant="outline" size="lg">
                  Contact Us
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/content-2-pi5xHMM8OFTwIAedABi9LLyZ4DosxO.png"
                alt="Telecom Infrastructure"
                className="rounded-2xl shadow-2xl w-full object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Est. 2020</p>
                    <p className="text-sm text-gray-500">PAN India Coverage</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Summary Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/content-3-fSJ8QUR008znky4itPTKaBCAWZ5weP.png"
                alt="Telecom Engineers at Work"
                className="rounded-2xl shadow-xl w-full object-cover"
              />
            </div>
            <div>
              <SectionHeading
                label="About Us"
                title="Young, Enthusiastic & Experienced"
                centered={false}
              />
              <p className="text-gray-600 leading-relaxed mb-6">
                SIRI TECH understands the critical needs of telecom infrastructure which are important for a company's 
                continuity and success. Our solutions are dynamically crafted for meeting all telecom cellular needs 
                in a cost-effective manner.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Founded in 2020 by Mallikarjuna, who brings more than a decade of experience in Power Electronics 
                and Telecommunication sectors, SIRI TECH is working towards establishing a strong presence and 
                becoming a preferred telecom partner across PAN India.
              </p>
              <Button to="/about">
                Learn More About Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeading
            label="Our Services"
            title="Cellular Network Services"
            description="Specialized cellular infrastructure services including RF surveys, installation, testing, and optimization."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
          <div className="text-center mt-10">
            <Button to="/services" variant="outline">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="Why Choose Us"
                title="Your Trusted Telecom Partner"
                centered={false}
              />
              <p className="text-gray-600 leading-relaxed mb-8">
                SIRI TECH brings together experience and knowledge from skilled telecom professionals 
                working towards establishing a strong presence and becoming a preferred telecom partner across PAN India.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {whyChooseUs.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary-500 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/content-6-lRqH79ly1HsR4SEmMmqJrtPyaEiVxt.png"
                alt="Telecom Technician"
                className="rounded-xl shadow-lg w-full object-cover h-64"
              />
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/content-4-iKXWDmLEedteJKtPgifKCjLodMCtXx.png"
                alt="Antenna Equipment"
                className="rounded-xl shadow-lg w-full object-cover h-64 mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeading
            label="Our Partners"
            title="Trusted by Industry Leaders"
            description="We collaborate with leading telecom and technology companies to deliver excellence."
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 flex items-center justify-center h-24 shadow-sm hover:shadow-md transition-shadow"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-12 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-500">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">
            Ready to Deploy Your Cellular Infrastructure?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Get in touch with us today to discuss your cellular network requirements. 
            Our team is ready to provide comprehensive solutions for your deployment.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="secondary" size="lg">
              Get a Free Quote
            </Button>
            <a
              href="tel:+919247764856"
              className="inline-flex items-center gap-2 bg-white/10 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-white/20 transition-colors"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

export default LandingPage
