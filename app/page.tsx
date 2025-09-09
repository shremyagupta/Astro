'use client'

import { useState, useEffect } from 'react'
import { 
  Sparkles, 
  Eye, 
  Brain, 
  Hand, 
  Star, 
  MessageCircle, 
  User, 
  Calendar,
  Clock,
  MapPin,
  BookOpen,
  Briefcase,
  GraduationCap,
  Stethoscope,
  Plane,
  Home as HomeIcon,
  TrendingUp
} from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const [activeSection, setActiveSection] = useState('home')
  
  // Update active section based on current path
  useEffect(() => {
    const path = window.location.pathname
    if (path === '/') {
      setActiveSection('home')
    } else {
      setActiveSection(path.substring(1))
    }
    
    // Debug: Log to console
    console.log('Page loaded, path:', path)
  }, [])
  
  // Debug: Add click handlers
  const handleLinkClick = (href: string) => {
    console.log('Link clicked:', href)
  }

  const features = [
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Free Chat Consultation",
      description: "Get instant guidance for any life issue through our AI-powered chat system",
      color: "from-amber-500 to-orange-500",
      link: "/chat"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Face Reading",
      description: "Discover your personality and future through facial features analysis",
      color: "from-blue-500 to-cyan-500",
      link: "/face-reading"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Mind Reading",
      description: "Understand your mental patterns and subconscious influences",
      color: "from-green-500 to-emerald-500",
      link: "/mind-reading"
    },
    {
      icon: <Hand className="w-8 h-8" />,
      title: "Palm Reading",
      description: "Read your life path, relationships, and career through palm lines",
      color: "from-orange-500 to-red-500",
      link: "/palm-reading"
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Graha & Nakshatra Analysis",
      description: "Deep dive into planetary positions and star constellations",
      color: "from-yellow-500 to-amber-500",
      link: "/graha-nakshatra"
    }
  ]

  const professions = [
    { 
      icon: <GraduationCap className="w-6 h-6" />, 
      name: "Students", 
      color: "bg-blue-500",
      link: "/chat?topic=students"
    },
    { 
      icon: <Stethoscope className="w-6 h-6" />, 
      name: "Doctors", 
      color: "bg-green-500",
      link: "/chat?topic=doctors"
    },
    { 
      icon: <Briefcase className="w-6 h-6" />, 
      name: "Engineers", 
      color: "bg-purple-500",
      link: "/chat?topic=engineers"
    },
    { 
      icon: <Plane className="w-6 h-6" />, 
      name: "Pilots", 
      color: "bg-red-500",
      link: "/chat?topic=pilots"
    },
    { 
      icon: <HomeIcon className="w-6 h-6" />, 
      name: "Householders", 
      color: "bg-orange-500",
      link: "/chat?topic=householders"
    },
    { 
      icon: <TrendingUp className="w-6 h-6" />, 
      name: "Businessmen", 
      color: "bg-yellow-500",
      link: "/chat?topic=businessmen"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-effect border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-8 h-8 text-amber-400 animate-twinkle" />
              <span className="text-2xl font-bold glow-text">Cosmic Guidance</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['home', 'features', 'chat', 'profile', 'face-reading'].map((item) => (
                <Link
                  key={item}
                  href={item === 'home' ? '/' : `/${item}`}
                  onClick={() => handleLinkClick(item === 'home' ? '/' : `/${item}`)}
                  className={`capitalize hover:text-amber-400 transition-colors ${
                    activeSection === item ? 'text-amber-400' : 'text-gray-300'
                  }`}
                >
                  {item}
                </Link>
              ))}
            </div>

            <Link 
              href="/chat" 
              className="mystic-button"
              onClick={() => handleLinkClick('/chat')}
            >
              Start Reading
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="glow-text">Discover Your</span>
              <br />
              <span className="text-white">Cosmic Destiny</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Unlock the secrets of your future through ancient wisdom and modern technology. 
              Get personalized guidance for every aspect of your life.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/chat" className="mystic-button text-lg">
                <MessageCircle className="w-5 h-5 mr-2" />
                Start Free Chat
              </Link>
              <Link href="/profile" className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300">
                <User className="w-5 h-5 mr-2 inline" />
                Create Profile
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 glow-text">
              Mystical Services
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Experience the power of ancient wisdom combined with modern technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link
                key={feature.title}
                href={feature.link}
                className={`cosmic-card p-8 hover:transform hover:scale-105 transition-all duration-300 block`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                <div className="mt-4 text-amber-400 text-sm font-medium">
                  Click to try →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Professions Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 glow-text">
              Specialized Guidance
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Tailored astrological insights for every profession and life stage
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {professions.map((profession, index) => (
              <Link
                key={profession.name}
                href={profession.link}
                className="cosmic-card p-6 text-center hover:transform hover:scale-105 transition-all duration-300 block"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-12 h-12 ${profession.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  {profession.icon}
                </div>
                <h3 className="font-semibold text-white">{profession.name}</h3>
                <div className="mt-2 text-amber-400 text-xs">
                  Get Guidance →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="cosmic-card p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 glow-text">
              Ready to Discover Your Destiny?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands who have found clarity and guidance through our mystical services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/chat" className="mystic-button text-lg">
                <MessageCircle className="w-5 h-5 mr-2" />
                Start Your Journey
              </Link>
              <Link href="/profile" className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300">
                <User className="w-5 h-5 mr-2 inline" />
                Create Your Profile
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-amber-500/20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="w-6 h-6 text-amber-400" />
            <span className="text-xl font-bold glow-text">Cosmic Guidance</span>
          </div>
          <p className="text-gray-400">
            © 2024 Cosmic Guidance. All rights reserved. Ancient wisdom meets modern technology.
          </p>
        </div>
      </footer>
    </div>
  )
}
