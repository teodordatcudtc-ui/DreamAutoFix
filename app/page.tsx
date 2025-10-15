'use client'

import { useState, useRef, useEffect } from 'react'
import AnimatedCounter from '@/components/AnimatedCounter'
import { 
  Wrench, 
  Car, 
  Shield, 
  Clock, 
  Star, 
  Users, 
  Award, 
  Phone, 
  MapPin,
  CheckCircle,
  Settings,
  Zap,
  Heart
} from 'lucide-react'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const stats = [
    { number: 15, label: 'Ani de experiență' },
    { number: 500, label: 'Clienți mulțumiți' },
    { number: 1000, label: 'Mașini reparate' },
    { number: 24, label: 'Servicii disponibile' }
  ]

  const services = [
    {
      title: 'Service Auto Complet',
      description: 'Service complet pentru toate mărcile de mașini cu echipamente moderne și tehnicieni specializați.',
      icon: <Wrench className="w-12 h-12 text-red-600" />
    },
    {
      title: 'Diagnostic Computerizat',
      description: 'Diagnostic avansat cu echipamente de ultimă generație pentru identificarea precisă a problemelor.',
      icon: <Settings className="w-12 h-12 text-red-600" />
    },
    {
      title: 'Înlocuire Piese',
      description: 'Înlocuire piese originale și aftermarket cu garanție pentru toate tipurile de vehicule.',
      icon: <Zap className="w-12 h-12 text-red-600" />
    },
    {
      title: 'ITP & RAR',
      description: 'Servicii complete pentru obținerea ITP-ului și înregistrarea RAR cu documentația necesară.',
      icon: <Shield className="w-12 h-12 text-red-600" />
    }
  ]

  const features = [
    {
      title: 'Echipamente Moderne',
      description: 'Utilizăm doar echipamente de ultimă generație pentru diagnosticare și reparații precise.',
      icon: <Settings className="w-8 h-8" />
    },
    {
      title: 'Tehnicieni Certificați',
      description: 'Echipa noastră este formată din mecanicieni specializați și certificați profesional.',
      icon: <Award className="w-8 h-8" />
    },
    {
      title: 'Piese Originale',
      description: 'Folosim exclusiv piese originale și de calitate superioară pentru toate reparațiile.',
      icon: <Shield className="w-8 h-8" />
    },
    {
      title: 'Garanție Extinsă',
      description: 'Oferim garanție de 12 luni pentru toate reparațiile efectuate în service-ul nostru.',
      icon: <CheckCircle className="w-8 h-8" />
    },
    {
      title: 'Program Flexibil',
      description: 'Lucrăm în program extins pentru a vă servi când aveți nevoie de noi.',
      icon: <Clock className="w-8 h-8" />
    },
    {
      title: 'Prețuri Competitive',
      description: 'Oferim servicii de calitate la prețuri corecte și transparente.',
      icon: <Heart className="w-8 h-8" />
    }
  ]

  const testimonials = [
    {
      name: 'Mihai Popescu',
      role: 'Proprietar BMW X5',
      content: 'Serviciul excelent! Am adus mașina cu o problemă complexă și au rezolvat-o rapid și profesional. Recomand cu încredere!',
      rating: 5
    },
    {
      name: 'Ana Ionescu',
      role: 'Proprietar Audi A4',
      content: 'Echipa foarte profesionistă și prețuri corecte. Mașina mea funcționează perfect după service. Mulțumesc!',
      rating: 5
    },
    {
      name: 'Cristian Dumitrescu',
      role: 'Proprietar Mercedes C-Class',
      content: 'Cel mai bun service din București! Tehnicieni pricepuți, echipamente moderne și servicii complete. 10/10!',
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-red-900 to-black text-white overflow-hidden"
      >
        {/* Background Animation */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-64 h-64 bg-red-600 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-red-700 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
        </div>

        <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            Dream Auto
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-red-100 animate-fade-in-up animation-delay-200">
            Service auto de încredere cu 15 ani de experiență
          </p>
          <p className="text-lg md:text-xl mb-12 text-red-200 max-w-3xl mx-auto animate-fade-in-up animation-delay-400">
            Oferim servicii complete de reparații auto, diagnostic computerizat și mentenanță preventivă 
            pentru toate mărcile de mașini cu garanție și prețuri competitive.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
            <button className="bg-white text-red-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-red-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Programează o vizită
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-red-900 transition-all duration-300 transform hover:scale-105">
              Află mai multe
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
            De ce să alegi Dream Auto?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-red-600 mb-2">
                  <AnimatedCounter end={stat.number} />
                  {stat.label.includes('Ani') && '+'}
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
            Serviciile noastre
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 text-center"
              >
                <div className="flex justify-center mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
            Avantajele noastre
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4">
                    <div className="text-red-600">{feature.icon}</div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
            Ce spun clienții noștri
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-gray-800">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parallax Section */}
      <section className="relative py-20 bg-gradient-to-br from-red-600 to-red-800 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486754735734-325b5831c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center bg-no-repeat opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-red-600/80 via-red-700/60 to-red-800/80"></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Experiență și Încredere
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-red-100 max-w-3xl mx-auto">
            De peste 15 ani, Dream Auto Fix este sinonim cu calitate, profesionalism și încredere în domeniul service-ului auto.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">15+</div>
              <div className="text-red-200">Ani experiență</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="text-red-200">Clienți mulțumiți</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">1000+</div>
              <div className="text-red-200">Mașini reparate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
            De ce Dream Auto?
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Experiență și Profesionalism
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Cu peste 15 ani de experiență în domeniul auto, echipa noastră de specialiști 
                oferă servicii de cea mai înaltă calitate. Fiecare mecanic este certificat 
                profesional și se specializează în diverse mărci de mașini.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-red-600 mr-3" />
                  <span className="text-gray-700">Echipamente moderne de diagnosticare</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-red-600 mr-3" />
                  <span className="text-gray-700">Piese originale și de calitate</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-red-600 mr-3" />
                  <span className="text-gray-700">Garanție extinsă pentru toate reparațiile</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-red-600 mr-3" />
                  <span className="text-gray-700">Prețuri transparente și competitive</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-red-500 to-red-700 rounded-2xl p-8 text-white">
                <h4 className="text-2xl font-bold mb-4">Servicii Complete</h4>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <Car className="w-5 h-5 mr-3" />
                    Reparații motor și transmisie
                  </li>
                  <li className="flex items-center">
                    <Settings className="w-5 h-5 mr-3" />
                    Diagnostic computerizat
                  </li>
                  <li className="flex items-center">
                    <Wrench className="w-5 h-5 mr-3" />
                    Service frâne și suspensie
                  </li>
                  <li className="flex items-center">
                    <Zap className="w-5 h-5 mr-3" />
                    Reparații electrice
                  </li>
                  <li className="flex items-center">
                    <Shield className="w-5 h-5 mr-3" />
                    ITP și înregistrări RAR
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">
            Gata să îți repari mașina?
          </h2>
          <p className="text-xl mb-8 text-red-100">
            Contactează-ne astăzi pentru o programare sau pentru mai multe informații despre serviciile noastre.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:0727034384"
              className="bg-white text-red-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-red-50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
            >
              <Phone className="w-5 h-5" />
              <span>Sună acum</span>
            </a>
            <a 
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-red-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
            >
              <MapPin className="w-5 h-5" />
              <span>Vezi locația</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}