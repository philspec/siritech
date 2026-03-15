import { User, Target, Eye, Award, Users, Globe } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'

const stats = [
  { label: 'Years Experience', value: '10+' },
  { label: 'Projects Completed', value: '500+' },
  { label: 'Team Members', value: '50+' },
  { label: 'Cities Covered', value: '100+' },
]

const values = [
  {
    icon: Award,
    title: 'Excellence',
    description: 'We strive for excellence in every project, delivering solutions that exceed expectations.',
  },
  {
    icon: Users,
    title: 'Customer Focus',
    description: 'Our customers are at the heart of everything we do. Their success is our success.',
  },
  {
    icon: Globe,
    title: 'PAN India Reach',
    description: 'With presence across India, we provide consistent service quality nationwide.',
  },
]

function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white">
        <div className="container-custom py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block bg-primary-50 text-primary-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              About SIRI TECH
            </span>
            <h1 className="heading-primary text-balance mb-6">
              Building Tomorrow's Telecom Infrastructure Today
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              SIRI TECH is a young and enthusiastic organisation providing diverse solutions 
              in the field of Telecom Cellular Services and Electronic Security Services.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="Our Story"
                title="From Vision to Reality"
                centered={false}
              />
              <p className="text-gray-600 leading-relaxed mb-6">
                SIRI TECH understands the critical needs of telecom infrastructure which are important 
                for a company's continuity and success. Our solutions are dynamically crafted for meeting 
                all telecom cellular needs in a cost-effective manner.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                SIRI TECH brings together experience and knowledge from skilled telecom professionals 
                working towards establishing a strong presence and becoming a preferred telecom partner 
                across PAN India.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Since our founding in 2020, we have grown to become a trusted name in the telecom 
                and security solutions industry, serving clients across India with dedication and expertise.
              </p>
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

      {/* Stats Section */}
      <section className="py-12 bg-primary-500">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-primary-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                    <User className="h-8 w-8 text-primary-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Mallikarjuna</h3>
                    <p className="text-gray-500">Founder & Managing Partner</p>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  With more than a decade of experience in Power Electronics and Telecommunication sectors, 
                  Mallikarjuna is a subject matter expert who has worked in several PAN-India companies.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  His vision and expertise have been instrumental in establishing SIRI TECH as a trusted 
                  name in the industry, earning strong customer trust through excellent service delivery.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeading
                label="Leadership"
                title="Meet Our Founder"
                description="The driving force behind SIRI TECH's success and commitment to excellence."
                centered={false}
              />
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/content-5-J6KOSYVgyRRA5VcA35AoRz7pGePNPs.png"
                alt="Telecom Infrastructure"
                className="rounded-2xl shadow-lg w-full object-cover mt-6"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-8 text-white">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                <Eye className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-primary-100 leading-relaxed">
                To become the most preferred telecom and security solutions partner across PAN India, 
                known for innovation, reliability, and customer-centric approach.
              </p>
            </div>
            <div className="bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-2xl p-8 text-white">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-secondary-100 leading-relaxed">
                To provide cost-effective, innovative, and reliable telecom and security solutions 
                that meet the evolving needs of businesses across India.
              </p>
            </div>
          </div>

          <SectionHeading
            label="Our Values"
            title="What Drives Us"
            description="The core principles that guide everything we do at SIRI TECH."
          />
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-primary-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="heading-secondary mb-4 text-balance">
            Want to Work With Us?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join hands with SIRI TECH for reliable telecom and security solutions. 
            Let's build something great together.
          </p>
          <Button to="/contact" size="lg">
            Get in Touch
          </Button>
        </div>
      </section>
    </>
  )
}

export default About
