'use client'

import { useState, useRef, useEffect } from 'react'
import { 
  Sparkles, 
  ArrowLeft, 
  Brain, 
  Eye, 
  User, 
  Heart, 
  Target,
  Zap,
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Play,
  Pause,
  Volume2,
  Lightbulb,
  Focus,
  BookOpen,
  Activity
} from 'lucide-react'
import Link from 'next/link'

interface MindAnalysis {
  mentalPatterns: string
  subconsciousInfluences: string
  cognitiveStrengths: string
  emotionalIntelligence: string
  mentalHealth: string
  spiritualAwakening: string
  mentalBlocks: string[]
  solutions: string[]
  meditationGuidance: string
  affirmations: string[]
}

export default function MindReadingPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<MindAnalysis | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [isMeditating, setIsMeditating] = useState(false)
  const [meditationTime, setMeditationTime] = useState(0)
  const [selectedFocus, setSelectedFocus] = useState('')

  const meditationSteps = [
    "Close your eyes and take a deep breath",
    "Focus on your breathing pattern",
    "Let your thoughts flow naturally",
    "Observe your mental patterns",
    "Connect with your inner wisdom",
    "Open your eyes when ready"
  ]

  const focusAreas = [
    { id: 'career', name: 'Career & Success', icon: <Target className="w-6 h-6" /> },
    { id: 'relationships', name: 'Love & Relationships', icon: <Heart className="w-6 h-6" /> },
    { id: 'health', name: 'Health & Wellness', icon: <Zap className="w-6 h-6" /> },
    { id: 'spirituality', name: 'Spiritual Growth', icon: <Sparkles className="w-6 h-6" /> },
    { id: 'creativity', name: 'Creativity & Innovation', icon: <Lightbulb className="w-6 h-6" /> },
    { id: 'learning', name: 'Learning & Education', icon: <Brain className="w-6 h-6" /> }
  ]

  const startMeditation = () => {
    setIsMeditating(true)
    setMeditationTime(0)
  }

  const stopMeditation = () => {
    setIsMeditating(false)
    setCurrentStep(0)
  }

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isMeditating) {
      interval = setInterval(() => {
        setMeditationTime(prev => prev + 1)
        if (meditationTime % 10 === 0 && currentStep < meditationSteps.length - 1) {
          setCurrentStep(prev => prev + 1)
        }
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isMeditating, meditationTime, currentStep])

  const analyzeMind = async () => {
    if (!selectedFocus) return
    
    setIsAnalyzing(true)
    
    // Simulate mind analysis processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const newAnalysis: MindAnalysis = {
      mentalPatterns: "Your mind operates in a highly analytical yet creative pattern. You have excellent problem-solving abilities combined with intuitive thinking. Your mental processes are well-balanced between logical reasoning and emotional intelligence. You possess strong visualization skills and can easily connect abstract concepts.",
      subconsciousInfluences: "Your subconscious mind is very active and receptive to spiritual insights. Past experiences have shaped your current thinking patterns positively. You have strong intuitive abilities that guide your decision-making. Your subconscious is working towards your highest good and spiritual growth.",
      cognitiveStrengths: "Your cognitive strengths include excellent memory retention, creative problem-solving, and analytical thinking. You have a natural ability to see patterns and connections that others might miss. Your mind is highly adaptable and can process complex information efficiently. You excel in both logical and creative tasks.",
      emotionalIntelligence: "Your emotional intelligence is well-developed. You have strong empathy and can easily understand others' perspectives. Your emotional awareness helps you make balanced decisions. You have good self-regulation skills and can maintain emotional stability in challenging situations.",
      mentalHealth: "Your mental health is in good condition with strong resilience. You have healthy coping mechanisms and positive thinking patterns. Focus on maintaining work-life balance and stress management. Regular meditation and mindfulness practices will enhance your mental well-being.",
      spiritualAwakening: "You are experiencing a spiritual awakening that is opening your mind to higher consciousness. Your intuition is becoming stronger and you're more connected to your inner wisdom. This is a favorable time for spiritual practices and self-discovery.",
      mentalBlocks: [
        "Overthinking in decision-making situations",
        "Perfectionism that can slow progress",
        "Fear of failure in new ventures",
        "Difficulty in letting go of past experiences",
        "Analysis paralysis in complex situations"
      ],
      solutions: [
        "Practice mindfulness meditation daily",
        "Use breathing exercises for stress relief",
        "Engage in creative activities regularly",
        "Practice positive affirmations",
        "Seek balance between logic and intuition",
        "Connect with nature for mental clarity",
        "Journal your thoughts and feelings",
        "Practice gratitude and positive thinking"
      ],
      meditationGuidance: "Your mind responds well to guided meditation and visualization techniques. Focus on your breath and allow thoughts to flow naturally without judgment. Your meditation practice will strengthen your intuitive abilities and mental clarity. Regular practice will help you access deeper levels of consciousness.",
      affirmations: [
        "I am capable of achieving great things",
        "My mind is clear and focused",
        "I trust my intuition and inner wisdom",
        "I am open to new possibilities and growth",
        "My thoughts create my reality",
        "I am in control of my mental state",
        "I attract positive energy and opportunities",
        "My mind is a powerful tool for success"
      ]
    }
    
    setAnalysis(newAnalysis)
    setIsAnalyzing(false)
  }

  const resetAnalysis = () => {
    setAnalysis(null)
    setSelectedFocus('')
    setCurrentStep(0)
    setIsMeditating(false)
    setMeditationTime(0)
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
              <Brain className="w-6 h-6 text-purple-400 animate-twinkle" />
              <span className="text-xl font-bold glow-text">Mind Reading</span>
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
            Mystical Mind Reading
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore the depths of your consciousness and unlock the secrets of your mind. 
            Discover your mental patterns, subconscious influences, and spiritual potential.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Interactive Section */}
          <div className="space-y-6">
            {/* Focus Selection */}
            <div className="cosmic-card p-6">
              <h2 className="text-2xl font-bold mb-4 glow-text">Choose Your Focus Area</h2>
              <p className="text-gray-300 mb-6">
                Select the area of your life you want to explore through mind reading
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {focusAreas.map((area) => (
                  <button
                    key={area.id}
                    onClick={() => setSelectedFocus(area.id)}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                      selectedFocus === area.id
                        ? 'border-purple-400 bg-purple-600/20'
                        : 'border-purple-500/30 bg-white/5 hover:border-purple-400/50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="text-purple-400">{area.icon}</div>
                      <span className="font-medium text-white">{area.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Meditation Section */}
            <div className="cosmic-card p-6">
              <h2 className="text-2xl font-bold mb-4 glow-text">Mind Meditation</h2>
              
              {!isMeditating ? (
                <div className="space-y-4">
                  <p className="text-gray-300">
                    Begin a guided meditation to explore your mental patterns and subconscious mind
                  </p>
                  <button
                    onClick={startMeditation}
                    className="w-full mystic-button"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Start Meditation
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-400 mb-2">
                      {Math.floor(meditationTime / 60)}:{(meditationTime % 60).toString().padStart(2, '0')}
                    </div>
                    <p className="text-gray-300 mb-4">
                      {meditationSteps[currentStep]}
                    </p>
                    <div className="flex justify-center space-x-4">
                      <button
                        onClick={stopMeditation}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        <Pause className="w-4 h-4 mr-2" />
                        Stop
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Analysis Button */}
            {selectedFocus && (
              <div className="cosmic-card p-6">
                <button
                  onClick={analyzeMind}
                  disabled={isAnalyzing}
                  className="w-full mystic-button disabled:opacity-50"
                >
                  {isAnalyzing ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Reading Your Mind...
                    </div>
                  ) : (
                    <>
                      <Brain className="w-5 h-5 mr-2" />
                      Analyze Mind Patterns
                    </>
                  )}
                </button>
                
                {analysis && (
                  <button
                    onClick={resetAnalysis}
                    className="w-full mt-3 bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300"
                  >
                    <RotateCcw className="w-5 h-5 mr-2 inline" />
                    Start New Analysis
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Analysis Results */}
          <div className="space-y-6">
            {analysis ? (
              <div className="cosmic-card p-6">
                <h2 className="text-2xl font-bold mb-6 glow-text">Your Mind Reading Analysis</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Brain className="w-5 h-5 mr-2" />
                      Mental Patterns
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.mentalPatterns}</p>
                  </div>

                                     <div>
                     <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                       <Activity className="w-5 h-5 mr-2" />
                       Subconscious Influences
                     </h3>
                     <p className="text-gray-300 leading-relaxed">{analysis.subconsciousInfluences}</p>
                   </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Target className="w-5 h-5 mr-2" />
                      Cognitive Strengths
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.cognitiveStrengths}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Heart className="w-5 h-5 mr-2" />
                      Emotional Intelligence
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.emotionalIntelligence}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Zap className="w-5 h-5 mr-2" />
                      Mental Health & Spiritual Awakening
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-3">{analysis.mentalHealth}</p>
                    <p className="text-gray-300 leading-relaxed">{analysis.spiritualAwakening}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Mental Blocks & Solutions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="font-semibold text-red-300 mb-2">Mental Blocks:</h4>
                        <ul className="space-y-1">
                          {analysis.mentalBlocks.map((block, index) => (
                            <li key={index} className="text-sm text-gray-300 flex items-start space-x-2">
                              <span className="text-red-400 mt-1">•</span>
                              <span>{block}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-300 mb-2">Solutions:</h4>
                        <ul className="space-y-1">
                          {analysis.solutions.map((solution, index) => (
                            <li key={index} className="text-sm text-gray-300 flex items-start space-x-2">
                              <span className="text-green-400 mt-1">•</span>
                              <span>{solution}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                                     <div>
                     <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                       <BookOpen className="w-5 h-5 mr-2" />
                       Meditation Guidance
                     </h3>
                     <p className="text-gray-300 leading-relaxed">{analysis.meditationGuidance}</p>
                   </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Daily Affirmations</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {analysis.affirmations.map((affirmation, index) => (
                        <div key={index} className="bg-purple-600/20 rounded-lg p-3">
                          <p className="text-sm text-purple-300 italic">"{affirmation}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="cosmic-card p-6 text-center">
                <Brain className="w-16 h-16 mx-auto mb-4 text-purple-400" />
                <h3 className="text-2xl font-bold text-white mb-4">Ready for Mind Reading</h3>
                <p className="text-gray-300">
                  Select your focus area and begin meditation to explore your mental patterns and receive detailed analysis.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
