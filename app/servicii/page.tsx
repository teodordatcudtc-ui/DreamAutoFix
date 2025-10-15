'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Wrench, 
  Settings, 
  Zap, 
  Car, 
  Shield, 
  Clock, 
  CheckCircle,
  ArrowRight,
  Phone,
  Star
} from 'lucide-react'
import Image from 'next/image'

const ServiciiPage = () => {
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [servicesRef, servicesInView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })


  const services = [
    {
      icon: <Wrench className="w-12 h-12" />,
      title: 'Reparații Motor',
      description: 'Reparații complete pentru toate tipurile de motoare, de la reparații simple la reparații complexe.',
      features: [
        'Diagnosticare avansată cu echipamente OBD',
        'Reparații pentru motoare pe benzină și diesel',
        'Înlocuire piese uzate cu piese originale',
        'Testare și calibrare după reparație',
        'Garantie 12 luni pentru toate reparațiile'
      ],
      price: 'De la 200 RON',
      duration: '1-3 zile',
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: <Settings className="w-12 h-12" />,
      title: 'Revizii Tehnice',
      description: 'Revizii periodice complete pentru menținerea performanței și siguranței vehiculului.',
      features: [
        'Verificare completă a sistemelor auto',
        'Schimb ulei și filtre',
        'Verificare frâne și suspensie',
        'Testare baterie și alternator',
        'Verificare sistem de climatizare'
      ],
      price: 'De la 150 RON',
      duration: '2-4 ore',
      image: 'https://images.unsplash.com/photo-1486754735734-325b5831c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: 'Diagnosticare Electronică',
      description: 'Diagnosticare electronică avansată cu echipamente moderne pentru identificarea problemelor.',
      features: [
        'Diagnosticare cu echipamente OBD II',
        'Verificare coduri de eroare',
        'Testare senzori și actuatori',
        'Raport detaliat cu recomandări',
        'Diagnosticare pentru toate mărcile'
      ],
      price: 'De la 80 RON',
      duration: '30-60 min',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: <Car className="w-12 h-12" />,
      title: 'Service Frâne',
      description: 'Servicii complete pentru sistemul de frânare, de la verificare la înlocuire piese.',
      features: [
        'Verificare discuri și plăcuțe de frână',
        'Înlocuire lichid de frână',
        'Verificare sistem ABS',
        'Testare eficiență frânare',
        'Garantie pentru toate piese montate'
      ],
      price: 'De la 120 RON',
      duration: '1-2 ore',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Service Climatizare',
      description: 'Servicii pentru sistemul de climatizare, de la încărcare la reparații complexe.',
      features: [
        'Încărcare freon și verificare presiune',
        'Verificare compresor și condensator',
        'Curățare sistem de climatizare',
        'Testare funcționalitate completă',
        'Garantie pentru serviciile efectuate'
      ],
      price: 'De la 100 RON',
      duration: '1-2 ore',
      image: 'https://images.unsplash.com/photo-1486754735734-325b5831c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: <Clock className="w-12 h-12" />,
      title: 'Service Rapid',
      description: 'Servicii rapide pentru reparații simple și verificări de urgență.',
      features: [
        'Schimb ulei rapid (30 min)',
        'Verificare baterie și încărcare',
        'Reparații minore de urgență',
        'Verificare presiune anvelope',
        'Diagnosticare rapidă probleme'
      ],
      price: 'De la 50 RON',
      duration: '30 min - 1 oră',
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ]

  const additionalServices = [
    'Înlocuire baterie auto',
    'Schimb anvelope și echilibrare',
    'Reparații sistem de direcție',
    'Service transmisie',
    'Reparații sistem de aprindere',
    'Service sistem de evacuare',
    'Reparații caroserie minore',
    'Service sistem de iluminat'
  ]

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center bg-no-repeat opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/30 via-transparent to-primary-900/30"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white">
              Serviciile Noastre
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Oferim o gamă completă de servicii auto profesionale pentru toate nevoile vehiculului tău
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={servicesRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="card-hover bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
              >
                <div className="relative h-48">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute top-4 right-4 text-primary-600 bg-white/90 rounded-lg p-3">
                    {service.icon}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 pr-20">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {service.title}
                    </h3>
                    <div className="flex items-center space-x-4 text-white/90 text-sm">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{service.duration}</span>
                      </span>
                      <span className="font-semibold">{service.price}</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col h-full">
                  <p className="text-gray-600 mb-6">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3 mb-6 flex-grow">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.a
                    href="tel:0727034384"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-all duration-300 flex items-center justify-center space-x-2 w-full mt-auto"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Programează Acum</span>
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Servicii Suplimentare
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferim și alte servicii specializate pentru nevoile specifice ale vehiculului tău
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-50 rounded-lg p-6 text-center hover:bg-primary-50 hover:border-primary-200 border-2 border-transparent transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Wrench className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">
                  {service}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Ai nevoie de un service auto?
            </h2>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Contactează-ne acum pentru o programare sau pentru mai multe informații despre serviciile noastre.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:0727034384"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Sună Acum</span>
              </motion.a>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary-600 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <ArrowRight className="w-5 h-5" />
                <span>Vezi Contact</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ServiciiPage
