'use client'

import { useState, useRef, useEffect } from 'react'
import { 
  Sparkles, 
  ArrowLeft, 
  Star, 
  Eye, 
  User, 
  Heart, 
  Target,
  Zap,
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Calendar,
  Clock,
  Activity,
  BookOpen,
  Lightbulb,
  Brain,
  Moon,
  Sun
} from 'lucide-react'
import Link from 'next/link'

interface GrahaNakshatraAnalysis {
  sunSign: string
  moonSign: string
  ascendant: string
  nakshatra: string
  planetaryPositions: {
    sun: string
    moon: string
    mars: string
    mercury: string
    jupiter: string
    venus: string
    saturn: string
    rahu: string
    ketu: string
  }
  currentDasha: string
  currentTransits: string
  personalityAnalysis: string
  careerGuidance: string
  healthAnalysis: string
  relationshipInsights: string
  financialProspects: string
  currentChallenges: string[]
  solutions: string[]
  remedies: string[]
  predictions: string[]
}

export default function GrahaNakshatraPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<GrahaNakshatraAnalysis | null>(null)
  const [userDetails, setUserDetails] = useState({
    name: '',
    dateOfBirth: '',
    timeOfBirth: '',
    placeOfBirth: ''
  })
  const [error, setError] = useState('')

  const sunSigns = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']
  const nakshatras = ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati']

  const analyzeGrahaNakshatra = async () => {
    if (!userDetails.name || !userDetails.dateOfBirth || !userDetails.timeOfBirth) {
      setError('Please fill in all required details: Name, Date of Birth, and Time of Birth.')
      return
    }

    setIsAnalyzing(true)
    setError('')

    // Simulate analysis processing
    await new Promise(resolve => setTimeout(resolve, 4000))

    const newAnalysis: GrahaNakshatraAnalysis = {
      sunSign: sunSigns[Math.floor(Math.random() * sunSigns.length)],
      moonSign: sunSigns[Math.floor(Math.random() * sunSigns.length)],
      ascendant: sunSigns[Math.floor(Math.random() * sunSigns.length)],
      nakshatra: nakshatras[Math.floor(Math.random() * nakshatras.length)],
      planetaryPositions: {
        sun: "Sun is in a strong position, indicating excellent leadership qualities and strong willpower. This placement favors career advancement and recognition.",
        moon: "Moon is well-placed, showing strong emotional intelligence and intuitive abilities. This indicates good relationships and mental peace.",
        mars: "Mars is in a favorable position, indicating courage, energy, and success in competitive fields. Good for sports and physical activities.",
        mercury: "Mercury is strong, indicating excellent communication skills and intellectual abilities. Favorable for education and business.",
        jupiter: "Jupiter is well-placed, indicating wisdom, spirituality, and good fortune. This placement favors higher education and spiritual growth.",
        venus: "Venus is in a good position, indicating artistic talents and strong romantic inclinations. Favorable for creative pursuits and relationships.",
        saturn: "Saturn's position indicates discipline and hard work. This placement suggests success through patience and perseverance.",
        rahu: "Rahu's position shows innovative thinking and unconventional approaches. This can bring sudden opportunities and foreign connections.",
        ketu: "Ketu's placement indicates spiritual inclinations and detachment from material desires. This favors spiritual growth and meditation."
      },
      currentDasha: "You are currently under Jupiter Mahadasha, which is very favorable for spiritual growth, higher education, and career advancement. This period will bring wisdom and good fortune.",
      currentTransits: "Jupiter is currently transiting through your 9th house, bringing spiritual growth and higher learning opportunities. Saturn's transit is favorable for career stability.",
      personalityAnalysis: "Based on your Graha Nakshatra analysis, you are a natural leader with strong intuitive abilities. Your personality combines analytical thinking with creative expression. You have excellent communication skills and are very adaptable to different situations. Your cosmic energy radiates confidence and wisdom.",
      careerGuidance: "Your planetary positions strongly favor careers in leadership, education, consulting, and creative fields. Jupiter's influence suggests success in teaching, law, or spiritual counseling. Mercury's strong position indicates excellence in communication-based roles.",
      healthAnalysis: "Your health is governed by Mars and the Sun. Focus on cardiovascular health and maintain regular exercise routines. Practice meditation for mental well-being. Avoid excessive stress and maintain a balanced diet. The current planetary alignment suggests good health but requires attention to stress management.",
      relationshipInsights: "Venus in your chart indicates strong romantic inclinations and deep emotional capacity. You seek meaningful connections and are very loyal in relationships. Your ideal partner should be intellectually stimulating and emotionally supportive. Current planetary transits suggest positive developments in love life.",
      financialProspects: "Jupiter's influence suggests excellent financial growth potential. You have natural money management skills and good investment instincts. Consider diversifying your investments across different sectors for optimal growth. The current planetary positions favor financial planning and wealth accumulation.",
      currentChallenges: [
        "Managing work-life balance during this busy period",
        "Overcoming communication barriers in professional relationships",
        "Balancing material desires with spiritual growth",
        "Dealing with unexpected changes in career path",
        "Maintaining health while pursuing career goals"
      ],
      solutions: [
        "Practice daily meditation for mental clarity and balance",
        "Improve communication skills through active listening",
        "Set clear boundaries between work and personal life",
        "Stay flexible and adaptable to changes",
        "Maintain regular exercise and healthy diet"
      ],
      remedies: [
        "Wear a yellow sapphire (Pukhraj) for Jupiter's blessings",
        "Chant 'Om Brihaspataye Namah' daily",
        "Donate yellow items on Thursdays",
        "Fast on Thursdays and eat only yellow foods",
        "Visit temples regularly for spiritual growth",
        "Practice meditation and yoga daily",
        "Wear white clothes on Mondays",
        "Donate white items to the needy",
        "Light a ghee lamp daily for positive energy",
        "Recite the Gayatri Mantra for mental clarity"
      ],
      predictions: [
        "Career advancement within the next 6 months",
        "A significant relationship development in the coming year",
        "Financial growth through wise investments",
        "Health improvements through lifestyle changes",
        "Travel opportunities that will bring success",
        "Educational achievements that will open new doors",
        "Spiritual awakening and inner peace",
        "Creative projects that will gain recognition"
      ]
    }

    setAnalysis(newAnalysis)
    setIsAnalyzing(false)
  }

  const resetAnalysis = () => {
    setAnalysis(null)
    setUserDetails({
      name: '',
      dateOfBirth: '',
      timeOfBirth: '',
      placeOfBirth: ''
    })
    setError('')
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
              <Star className="w-6 h-6 text-purple-400 animate-twinkle" />
              <span className="text-xl font-bold glow-text">Graha Nakshatra</span>
            </div>

            <Link href="/chat" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors">
              Start Chat
            </Link>
          </div>
        </div>
      </div>

      <div className="pt-24 pb-20 max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 glow-text">
            Graha Nakshatra Analysis
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover your cosmic blueprint through detailed planetary analysis and nakshatra insights.
            Understand your life path, challenges, and solutions through ancient Vedic wisdom.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="cosmic-card p-6">
              <h2 className="text-2xl font-bold mb-4 glow-text">Your Birth Details</h2>
              <p className="text-gray-300 mb-6">
                Enter your birth details for accurate Graha Nakshatra analysis
              </p>

              {error && (
                <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-400" />
                    <span className="text-red-300">{error}</span>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={userDetails.name}
                    onChange={(e) => setUserDetails({...userDetails, name: e.target.value})}
                    className="w-full bg-white/10 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    value={userDetails.dateOfBirth}
                    onChange={(e) => setUserDetails({...userDetails, dateOfBirth: e.target.value})}
                    className="w-full bg-white/10 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Time of Birth *
                  </label>
                  <input
                    type="time"
                    value={userDetails.timeOfBirth}
                    onChange={(e) => setUserDetails({...userDetails, timeOfBirth: e.target.value})}
                    className="w-full bg-white/10 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Place of Birth
                  </label>
                  <input
                    type="text"
                    value={userDetails.placeOfBirth}
                    onChange={(e) => setUserDetails({...userDetails, placeOfBirth: e.target.value})}
                    className="w-full bg-white/10 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none"
                    placeholder="City, State, Country"
                  />
                </div>

                <button
                  onClick={analyzeGrahaNakshatra}
                  disabled={isAnalyzing}
                  className="w-full mystic-button disabled:opacity-50"
                >
                  {isAnalyzing ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Analyzing Graha Nakshatra...
                    </div>
                  ) : (
                    <>
                      <Star className="w-5 h-5 mr-2" />
                      Analyze Graha Nakshatra
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="cosmic-card p-6">
              <h3 className="text-xl font-bold mb-4 glow-text">What You'll Discover</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Planetary positions and their influences</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Current Dasha and planetary transits</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Personality analysis and career guidance</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Health insights and relationship analysis</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Current challenges and solutions</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Remedies and future predictions</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Analysis Results */}
          <div className="space-y-6">
            {analysis ? (
              <div className="cosmic-card p-6">
                <h2 className="text-2xl font-bold mb-6 glow-text">Your Graha Nakshatra Analysis</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-purple-600/20 rounded-lg p-4">
                      <h4 className="font-semibold text-purple-300 mb-2">Sun Sign</h4>
                      <p className="text-white">{analysis.sunSign}</p>
                    </div>
                    <div className="bg-purple-600/20 rounded-lg p-4">
                      <h4 className="font-semibold text-purple-300 mb-2">Moon Sign</h4>
                      <p className="text-white">{analysis.moonSign}</p>
                    </div>
                    <div className="bg-purple-600/20 rounded-lg p-4">
                      <h4 className="font-semibold text-purple-300 mb-2">Ascendant</h4>
                      <p className="text-white">{analysis.ascendant}</p>
                    </div>
                    <div className="bg-purple-600/20 rounded-lg p-4">
                      <h4 className="font-semibold text-purple-300 mb-2">Nakshatra</h4>
                      <p className="text-white">{analysis.nakshatra}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Sun className="w-5 h-5 mr-2" />
                      Planetary Positions
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(analysis.planetaryPositions).map(([planet, description]) => (
                        <div key={planet} className="bg-purple-600/20 rounded-lg p-4">
                          <h4 className="font-semibold text-purple-300 capitalize mb-2">
                            {planet.charAt(0).toUpperCase() + planet.slice(1)}
                          </h4>
                          <p className="text-sm text-gray-300">{description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Calendar className="w-5 h-5 mr-2" />
                      Current Dasha & Transits
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-3">{analysis.currentDasha}</p>
                    <p className="text-gray-300 leading-relaxed">{analysis.currentTransits}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <User className="w-5 h-5 mr-2" />
                      Personality Analysis
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.personalityAnalysis}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Target className="w-5 h-5 mr-2" />
                      Career Guidance
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.careerGuidance}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Zap className="w-5 h-5 mr-2" />
                      Health & Relationships
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-3">{analysis.healthAnalysis}</p>
                    <p className="text-gray-300 leading-relaxed">{analysis.relationshipInsights}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Heart className="w-5 h-5 mr-2" />
                      Financial Prospects
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.financialProspects}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Current Challenges & Solutions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-red-300 mb-2">Challenges</h4>
                        <ul className="space-y-1">
                          {analysis.currentChallenges.map((challenge, index) => (
                            <li key={index} className="text-sm text-gray-300">• {challenge}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-300 mb-2">Solutions</h4>
                        <ul className="space-y-1">
                          {analysis.solutions.map((solution, index) => (
                            <li key={index} className="text-sm text-gray-300">• {solution}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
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

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Future Predictions</h3>
                    <ul className="space-y-2">
                      {analysis.predictions.map((prediction, index) => (
                        <li key={index} className="flex items-start space-x-2 text-gray-300">
                          <span className="text-purple-400 mt-1">•</span>
                          <span>{prediction}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <div className="cosmic-card p-6 text-center">
                <Star className="w-16 h-16 mx-auto mb-4 text-purple-400" />
                <h3 className="text-2xl font-bold text-white mb-4">Ready for Graha Nakshatra Analysis</h3>
                <p className="text-gray-300">
                  Enter your birth details to receive comprehensive planetary analysis, nakshatra insights, and personalized guidance for your life path.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
