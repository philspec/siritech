import { 
  Radio, 
  Antenna,
  Gauge,
  Activity,
  Wrench,
  CheckCircle,
  ArrowRight
} from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'

const cellularServices = [
  {
    icon: Radio,
    title: 'RF Survey (RFI/RFE1)',
    description: 'Comprehensive radio site surveys to verify site specifics, space availability, equipment positioning, power availability (MCBs), and media availability in accordance with proposed network design.',
  },
  {
    icon: Antenna,
    title: 'BTS Installation & Commissioning',
    description: 'End-to-end BTS and Microwave antenna installation including site survey, equipment setup, antenna mounting, RF cable routing, grounding, power testing, and integration with Base Station Controllers.',
  },
  {
    icon: Gauge,
    title: 'EMF Survey',
    description: 'Electromotive Force (EMF) calculation and broadband EMF surveys to ensure electromagnetic safety compliance and regulatory standards.',
  },
  {
    icon: Activity,
    title: 'Drive Test (SCVT/SCFT)',
    description: 'Single Cell Functional Tests and drive tests for newly installed or upgraded base transceiver stations to verify hardware/software functionality and signal coverage.',
  },
]

const serviceComponents = [
  {
    icon: Radio,
    title: 'Site Acquisition & Civil Works',
    description: 'Identification of suitable locations, securing permits, constructing foundations, towers, and rooftop mounts.',
  },
  {
    icon: Antenna,
    title: 'Antenna & Feeder Installation',
    description: 'Mounting of RRUs and antennas, connecting with fiber/power cables (feeders) for optimal signal transmission.',
  },
  {
    icon: Wrench,
    title: 'Indoor Equipment Setup',
    description: 'Installation and configuration of BTS, Base Transceiver Stations, rectifiers, batteries, and network integration.',
  },
  {
    icon: Activity,
    title: 'Commissioning & Integration',
    description: 'Configuration, testing, and integration of new sites into existing operator networks for live operation.',
  },
]

function Services() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white">
        <div className="container-custom py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block bg-primary-50 text-primary-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              Our Services
            </span>
            <h1 className="heading-primary text-balance mb-6">
              Cellular Infrastructure Services
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Comprehensive cellular network services including RF surveys, BTS installation, 
              microwave setup, EMF analysis, and drive testing for optimal network performance.
            </p>
          </div>
        </div>
      </section>

      {/* Cellular Services Overview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="Core Services"
                title="Cellular Network Services"
                centered={false}
              />
              <p className="text-gray-600 leading-relaxed mb-8">
                SIRI TECH provides specialized cellular infrastructure services designed to ensure optimal 
                network performance and compliance with industry standards. From initial site surveys to 
                final commissioning and testing, we deliver comprehensive solutions for telecom operators.
              </p>
              <div className="space-y-4">
                {cellularServices.map((service, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <service.icon className="h-6 w-6 text-primary-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{service.title}</h4>
                      <p className="text-sm text-gray-600">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/content-1-edCI6xW8rW6UCANbCsjB3gzBs6aZaP.png"
                alt="Telecom Infrastructure"
                className="rounded-2xl shadow-xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Installation Components */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeading
            label="Key Components"
            title="Telecom Installation Components"
            description="Complete solutions covering all aspects of cellular infrastructure deployment."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceComponents.map((component, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-secondary-50 rounded-lg flex items-center justify-center mb-4">
                  <component.icon className="h-6 w-6 text-secondary-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{component.title}</h3>
                <p className="text-gray-600 text-sm">{component.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Compliance Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="lg:sticky lg:top-24">
              <SectionHeading
                label="Excellence"
                title="Safety & Compliance Standards"
                centered={false}
              />
              <p className="text-gray-600 leading-relaxed mb-6">
                We adhere to the highest safety standards and regulatory requirements throughout all our 
                cellular installation and commissioning projects to ensure reliable, safe network operations.
              </p>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/content-5-J6KOSYVgyRRA5VcA35AoRz7pGePNPs.png"
                alt="Safety Standards"
                className="rounded-2xl shadow-lg w-full object-cover"
              />
            </div>
            <div className="space-y-4">
              {[
                { title: 'PPE Compliance', description: 'Full personal protective equipment requirements for all field personnel' },
                { title: 'Site Safety', description: 'Comprehensive site barricading and safety protocols' },
                { title: 'RF Safety', description: 'Electromagnetic field compliance and RF safety standards' },
                { title: 'Quality Assurance', description: 'Rigorous testing and commissioning procedures' },
                { title: 'Regulatory Compliance', description: 'Full adherence to telecom authority regulations' },
                { title: 'Documentation', description: 'Complete project documentation and handover records' },
              ].map((item, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="h-5 w-5 text-primary-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="section-padding bg-primary-500">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
                Why Choose SIRI TECH for Cellular Services?
              </h2>
              <p className="text-primary-100 leading-relaxed mb-8">
                Our team brings deep expertise in cellular infrastructure deployment with a focus on 
                quality, safety, and timely delivery. We work with leading telecom operators across India.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Experienced cellular infrastructure engineers',
                  'PAN India service coverage and expertise',
                  '24/7 technical support available',
                  'Compliance with all regulatory standards',
                  'Quick turnaround on surveys and testing',
                  'Proven track record with major operators',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary-400 flex-shrink-0" />
                    <span className="text-primary-50">{item}</span>
                  </li>
                ))}
              </ul>
              <Button to="/contact" variant="secondary" size="lg">
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/content-2-pi5xHMM8OFTwIAedABi9LLyZ4DosxO.png"
                alt="Cellular Services"
                className="rounded-2xl shadow-2xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="heading-secondary mb-4 text-balance">
            Ready for Your Cellular Deployment?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Our experienced team is ready to assist with your RF surveys, BTS installation, EMF analysis, and drive testing needs.
          </p>
          <Button to="/contact" size="lg">
            Get in Touch
          </Button>
        </div>
      </section>
    </>
  )
}

export default Services
