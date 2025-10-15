'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Users, 
  Award, 
  Shield, 
  Heart, 
  Target, 
  Lightbulb,
  CheckCircle,
  Phone,
  MapPin
} from 'lucide-react'
import Image from 'next/image'

export default function DesprePage() {
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const team = [
    {
      name: 'Mihai Popescu',
      role: 'Manager General',
      experience: '15 ani experiență',
      specialty: 'Reparații motor și transmisie',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Alexandru Ionescu',
      role: 'Mecanic Senior',
      experience: '12 ani experiență',
      specialty: 'Diagnosticare electronică',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    }
  ]

  const values = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Calitate',
      description: 'Ne angajăm să oferim servicii de cea mai înaltă calitate, folosind doar piese originale și echipamente moderne.'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Încredere',
      description: 'Construim relații de încredere cu clienții noștri prin transparență, onestitate și comunicare clară.'
    }
  ]

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative py-20 bg-gradient-to-br from-gray-900 via-red-900 to-black overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486754735734-325b5831c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center bg-no-repeat opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/30 via-transparent to-red-900/30"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white">
              Despre Noi
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Peste 10 ani de experiență în service auto profesional
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Povestea <span className="text-red-600">Dream Auto Fix</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              De la o viziune simplă la un service auto de renume în București
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">2014</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Începutul</h3>
                    <p className="text-gray-600">O viziune simplă și o pasiune pentru calitate</p>
                  </div>
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Dream Auto Fix a fost înființată în 2014 cu o viziune simplă: să oferim 
                  servicii auto de calitate superioară la prețuri corecte. Ce a început ca o 
                  afacere de familie a crescut într-un service auto modern și profesional.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1486754735734-325b5831c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Dream Auto Fix Team"
                  width={600}
                  height={400}
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-600/30 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Echipa <span className="text-red-600">Dream Auto Fix</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              O echipă de specialiști dedicați, cu experiență vastă în domeniul auto
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center border border-gray-100"
              >
                <div className="relative mb-6">
                  <div className="relative">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={150}
                      height={150}
                      className="w-32 h-32 rounded-full mx-auto object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-t from-red-600/20 to-transparent"></div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
                  {member.name}
                </h3>
                <p className="text-red-600 font-semibold mb-3 text-lg">
                  {member.role}
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-1 inline-block">
                    {member.experience}
                  </p>
                  <p className="text-sm text-gray-500 italic">
                    {member.specialty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Valorile <span className="text-red-600">Noastre</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Principiile care ne ghidează în fiecare zi și în fiecare serviciu oferit
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center border border-gray-100"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    {value.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-red-600 transition-colors">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-red-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Vrei să lucrezi cu noi?
            </h2>
            <p className="text-xl text-red-100 max-w-2xl mx-auto">
              Contactează-ne pentru a programa o vizită sau pentru mai multe informații despre serviciile noastre.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:0727034384"
                className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Sună Acum</span>
              </a>
              <a
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-red-600 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <MapPin className="w-5 h-5" />
                <span>Vezi Locația</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}