'use client'

import { useState } from 'react'
import { 
  Sparkles, 
  ArrowLeft, 
  User, 
  Calendar, 
  Clock, 
  MapPin, 
  Eye, 
  Brain, 
  Hand, 
  Star,
  GraduationCap,
  Stethoscope,
  Briefcase,
  Plane,
  Home as HomeIcon,
  TrendingUp,
  Save,
  Download
} from 'lucide-react'
import Link from 'next/link'

interface UserProfile {
  name: string
  dateOfBirth: string
  timeOfBirth: string
  placeOfBirth: string
  profession: string
  gender: string
}

interface AstroAnalysis {
  sunSign: string
  moonSign: string
  ascendant: string
  nakshatra: string
  personality: string
  career: string
  health: string
  relationships: string
  finance: string
  education: string
  family: string
  travel: string
  remedies: string[]
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    dateOfBirth: '',
    timeOfBirth: '',
    placeOfBirth: '',
    profession: '',
    gender: ''
  })

  const [analysis, setAnalysis] = useState<AstroAnalysis | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const professions = [
    { value: 'student', label: 'Student', icon: <GraduationCap className="w-5 h-5" /> },
    { value: 'doctor', label: 'Doctor', icon: <Stethoscope className="w-5 h-5" /> },
    { value: 'engineer', label: 'Engineer', icon: <Briefcase className="w-5 h-5" /> },
    { value: 'pilot', label: 'Pilot', icon: <Plane className="w-5 h-5" /> },
    { value: 'householder', label: 'Householder', icon: <HomeIcon className="w-5 h-5" /> },
    { value: 'businessman', label: 'Businessman', icon: <TrendingUp className="w-5 h-5" /> }
  ]

  const generateAstroAnalysis = async () => {
    setIsAnalyzing(true)
    
    // Simulate analysis processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const sunSigns = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']
    const moonSigns = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']
    const nakshatras = ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati']
    
    const newAnalysis: AstroAnalysis = {
      sunSign: sunSigns[Math.floor(Math.random() * sunSigns.length)],
      moonSign: moonSigns[Math.floor(Math.random() * moonSigns.length)],
      ascendant: sunSigns[Math.floor(Math.random() * sunSigns.length)],
      nakshatra: nakshatras[Math.floor(Math.random() * nakshatras.length)],
      personality: "You are a natural leader with strong intuitive abilities. Your personality combines analytical thinking with creative expression. You have excellent communication skills and are very adaptable to different situations.",
      career: "Your career path is blessed by Mercury and Jupiter. You excel in roles that require communication, analysis, and leadership. Consider fields in education, consulting, technology, or creative arts. Your natural charisma will help you succeed in any chosen field.",
      health: "Your health is governed by Mars and the Sun. Focus on cardiovascular health and maintain regular exercise routines. Practice meditation for mental well-being. Avoid excessive stress and maintain a balanced diet.",
      relationships: "Venus in your chart indicates strong romantic inclinations and deep emotional capacity. You seek meaningful connections and are very loyal in relationships. Your ideal partner should be intellectually stimulating and emotionally supportive.",
      finance: "Jupiter's influence suggests excellent financial growth potential. You have natural money management skills and good investment instincts. Consider diversifying your investments across different sectors for optimal growth.",
      education: "Mercury's strong position indicates excellent learning abilities and intellectual curiosity. You excel in subjects requiring analytical thinking and creative problem-solving. Consider pursuing advanced studies in your field of interest.",
      family: "Your family life is blessed by the Moon. You have strong maternal instincts and create harmonious home environments. Family relationships will bring you great joy and emotional fulfillment throughout your life.",
      travel: "Jupiter's influence suggests beneficial travel opportunities, especially for educational or spiritual purposes. Foreign lands will bring you success and personal growth. Consider international opportunities in your career.",
      remedies: [
        "Wear a yellow sapphire (Pukhraj) for Jupiter's blessings",
        "Chant 'Om Brihaspataye Namah' daily",
        "Donate yellow items on Thursdays",
        "Fast on Thursdays and eat only yellow foods",
        "Visit temples regularly for spiritual growth",
        "Practice meditation and yoga daily",
        "Wear white clothes on Mondays",
        "Donate white items to the needy"
      ]
    }
    
    setAnalysis(newAnalysis)
    setIsAnalyzing(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (profile.name && profile.dateOfBirth && profile.timeOfBirth && profile.placeOfBirth) {
      generateAstroAnalysis()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="fixed top-0 w-full z-50 glass-effect border-b border-purple-500/20">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2 hover:text-purple-400 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            
            <div className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-purple-400 animate-twinkle" />
              <span className="text-xl font-bold glow-text">Cosmic Profile</span>
            </div>

            <Link href="/chat" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors">
              Start Chat
            </Link>
          </div>
        </div>
      </div>

      <div className="pt-24 pb-20 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Profile Form */}
          <div className="cosmic-card p-8">
            <h2 className="text-3xl font-bold mb-6 glow-text">Your Birth Details</h2>
            <p className="text-gray-300 mb-8">
              Enter your accurate birth details to receive personalized cosmic guidance
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  className="w-full bg-white/10 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={profile.dateOfBirth}
                    onChange={(e) => setProfile({...profile, dateOfBirth: e.target.value})}
                    className="w-full bg-white/10 border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Time of Birth
                  </label>
                  <input
                    type="time"
                    value={profile.timeOfBirth}
                    onChange={(e) => setProfile({...profile, timeOfBirth: e.target.value})}
                    className="w-full bg-white/10 border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Place of Birth
                </label>
                <input
                  type="text"
                  value={profile.placeOfBirth}
                  onChange={(e) => setProfile({...profile, placeOfBirth: e.target.value})}
                  className="w-full bg-white/10 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                  placeholder="City, State, Country"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Gender
                  </label>
                  <select
                    value={profile.gender}
                    onChange={(e) => setProfile({...profile, gender: e.target.value})}
                    className="w-full bg-white/10 border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Profession
                  </label>
                  <select
                    value={profile.profession}
                    onChange={(e) => setProfile({...profile, profession: e.target.value})}
                    className="w-full bg-white/10 border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                    required
                  >
                    <option value="">Select Profession</option>
                    {professions.map((prof) => (
                      <option key={prof.value} value={prof.value}>{prof.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isAnalyzing}
                className="w-full mystic-button text-lg disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Analyzing Your Destiny...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <Star className="w-5 h-5 mr-2" />
                    Generate Cosmic Analysis
                  </div>
                )}
              </button>
            </form>
          </div>

          {/* Analysis Results */}
          <div className="space-y-6">
            {analysis ? (
              <div className="cosmic-card p-8">
                <h2 className="text-3xl font-bold mb-6 glow-text">Your Cosmic Profile</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <div className="bg-purple-600/20 rounded-lg p-4 text-center">
                    <h3 className="font-semibold text-purple-300">Sun Sign</h3>
                    <p className="text-2xl font-bold text-white">{analysis.sunSign}</p>
                  </div>
                  <div className="bg-pink-600/20 rounded-lg p-4 text-center">
                    <h3 className="font-semibold text-pink-300">Moon Sign</h3>
                    <p className="text-2xl font-bold text-white">{analysis.moonSign}</p>
                  </div>
                  <div className="bg-blue-600/20 rounded-lg p-4 text-center">
                    <h3 className="font-semibold text-blue-300">Nakshatra</h3>
                    <p className="text-lg font-bold text-white">{analysis.nakshatra}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <User className="w-5 h-5 mr-2" />
                      Personality Analysis
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.personality}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Briefcase className="w-5 h-5 mr-2" />
                      Career Guidance
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.career}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Brain className="w-5 h-5 mr-2" />
                      Health & Wellness
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.health}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Sparkles className="w-5 h-5 mr-2" />
                      Relationships
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.relationships}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2" />
                      Financial Outlook
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.finance}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Remedies & Solutions</h3>
                    <ul className="space-y-2">
                      {analysis.remedies.map((remedy, index) => (
                        <li key={index} className="flex items-start space-x-2 text-gray-300">
                          <span className="text-purple-400 mt-1">•</span>
                          <span>{remedy}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex space-x-4">
                  <button className="mystic-button">
                    <Save className="w-4 h-4 mr-2" />
                    Save Analysis
                  </button>
                  <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </button>
                </div>
              </div>
            ) : (
              <div className="cosmic-card p-8 text-center">
                <Star className="w-16 h-16 mx-auto mb-4 text-purple-400" />
                <h3 className="text-2xl font-bold text-white mb-4">Ready for Your Analysis</h3>
                <p className="text-gray-300">
                  Enter your birth details on the left to receive your personalized cosmic guidance and remedies.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
