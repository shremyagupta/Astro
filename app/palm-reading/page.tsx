'use client'

import { useState, useRef, useEffect } from 'react'
import { 
  Sparkles, 
  ArrowLeft, 
  Hand, 
  Eye, 
  User, 
  Heart, 
  Target,
  Zap,
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Camera,
  Clock,
  Star,
  Activity,
  BookOpen,
  Lightbulb,
  Brain
} from 'lucide-react'
import Link from 'next/link'

interface PalmAnalysis {
  lifeLine: string
  heartLine: string
  headLine: string
  fateLine: string
  sunLine: string
  marriageLine: string
  childrenLines: string
  careerPath: string
  healthIndicators: string
  personalityTraits: string
  lifePredictions: string[]
  remedies: string[]
  palmShape: string
  fingerAnalysis: string
}

export default function PalmReadingPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<PalmAnalysis | null>(null)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [selectedHand, setSelectedHand] = useState('')
  const [error, setError] = useState('')
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const handOptions = [
    { id: 'left', name: 'Left Hand', description: 'Past life and inherited traits' },
    { id: 'right', name: 'Right Hand', description: 'Present life and future potential' }
  ]

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment',
          width: { ideal: 640 },
          height: { ideal: 480 }
        } 
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
      }
    } catch (err) {
      setError('Camera access denied. Please allow camera permissions.')
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
  }

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      const context = canvas.getContext('2d')
      
      if (context) {
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        context.drawImage(video, 0, 0)
        
        const imageData = canvas.toDataURL('image/jpeg')
        setCapturedImage(imageData)
        stopCamera()
      }
    }
  }

  const analyzePalm = async () => {
    if (!capturedImage || !selectedHand) {
      setError('Please select a hand and capture your palm image first.')
      return
    }
    
    setIsAnalyzing(true)
    setError('')
    
    // Simulate palm analysis processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const newAnalysis: PalmAnalysis = {
      lifeLine: "Your life line is long and well-defined, indicating excellent vitality and longevity. It shows a strong connection to family and indicates good health throughout your life. The line curves beautifully around your thumb, suggesting a balanced approach to life and strong survival instincts.",
      heartLine: "Your heart line is deep and clear, revealing strong emotional capacity and deep romantic inclinations. It indicates excellent communication skills in relationships and a natural ability to understand others' feelings. The line shows you are very loyal and committed in love.",
      headLine: "Your head line is well-developed and shows excellent intellectual abilities. It indicates strong analytical thinking and problem-solving skills. The line reveals creativity combined with logical reasoning, making you excellent at both artistic and scientific pursuits.",
      fateLine: "Your fate line is clear and straight, indicating a well-defined career path and strong sense of purpose. It shows that you will achieve success through hard work and determination. The line suggests good opportunities for advancement in your chosen field.",
      sunLine: "Your sun line is prominent, indicating strong creative talents and artistic abilities. It suggests success in creative fields and the ability to inspire others. This line also indicates good fortune and recognition for your achievements.",
      marriageLine: "Your marriage line shows one strong relationship in your life. It indicates a deep, meaningful partnership that will bring you great happiness. The line suggests good timing for marriage and a harmonious relationship.",
      childrenLines: "You have clear children lines indicating the potential for children. The lines suggest healthy, happy children who will bring you great joy. You have strong maternal/paternal instincts and will be an excellent parent.",
      careerPath: "Your palm indicates success in leadership roles and management positions. Your strong decision-making abilities and natural charisma will help you excel in any career. Consider fields in business, education, or creative arts.",
      healthIndicators: "Your palm shows good overall health with strong vitality. Focus on maintaining cardiovascular health and stress management. Your life line indicates good longevity and resilience to health challenges.",
      personalityTraits: "You are naturally intuitive and have excellent people skills. Your analytical mind is balanced with emotional intelligence, making you adaptable to different situations. You have strong leadership qualities and are very determined.",
      lifePredictions: [
        "Career advancement within the next 2 years",
        "A significant relationship development in the coming year",
        "Financial growth through wise investments",
        "Health improvements through lifestyle changes",
        "Travel opportunities that will bring success",
        "Educational achievements that will open new doors",
        "Creative projects that will gain recognition",
        "Family developments that will bring joy"
      ],
      remedies: [
        "Wear a red coral for Mars blessings",
        "Light a red lamp on Tuesdays",
        "Chant 'Om Mangalam Namah' daily",
        "Donate red items to the needy",
        "Practice meditation for mental clarity",
        "Visit temples regularly for spiritual growth",
        "Wear copper ring for health benefits",
        "Recite the Gayatri Mantra for wisdom"
      ],
      palmShape: "You have an Earth palm shape, indicating practicality, reliability, and strong work ethic. You are grounded and have excellent common sense. Your palm shape suggests success in business and financial matters.",
      fingerAnalysis: "Your fingers are well-proportioned, indicating balanced personality traits. Your thumb shows strong willpower and determination. Your index finger indicates natural leadership abilities, while your middle finger shows responsibility and wisdom."
    }
    
    setAnalysis(newAnalysis)
    setIsAnalyzing(false)
  }

  const resetAnalysis = () => {
    setAnalysis(null)
    setCapturedImage(null)
    setSelectedHand('')
    setError('')
    startCamera()
  }

  useEffect(() => {
    startCamera()
    return () => stopCamera()
  }, [])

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
              <Hand className="w-6 h-6 text-purple-400 animate-twinkle" />
              <span className="text-xl font-bold glow-text">Palm Reading</span>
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
            Mystical Palm Reading
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover your destiny through the ancient art of palmistry. 
            Your palm lines reveal your life path, relationships, career, and future.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Interactive Section */}
          <div className="space-y-6">
            {/* Hand Selection */}
            <div className="cosmic-card p-6">
              <h2 className="text-2xl font-bold mb-4 glow-text">Choose Your Hand</h2>
              <p className="text-gray-300 mb-6">
                Select which hand you want to analyze for palm reading
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {handOptions.map((hand) => (
                  <button
                    key={hand.id}
                    onClick={() => setSelectedHand(hand.id)}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                      selectedHand === hand.id
                        ? 'border-purple-400 bg-purple-600/20'
                        : 'border-purple-500/30 bg-white/5 hover:border-purple-400/50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Hand className="w-6 h-6 text-purple-400" />
                      <div>
                        <div className="font-medium text-white">{hand.name}</div>
                        <div className="text-sm text-gray-400">{hand.description}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Camera Section */}
            <div className="cosmic-card p-6">
              <h2 className="text-2xl font-bold mb-4 glow-text">Palm Scanner</h2>
              
              {error && (
                <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-400" />
                    <span className="text-red-300">{error}</span>
                  </div>
                </div>
              )}

              {!capturedImage ? (
                <div className="space-y-4">
                  <div className="relative bg-black rounded-lg overflow-hidden">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="border-2 border-purple-400 rounded-lg p-2">
                        <div className="w-48 h-48 border-2 border-purple-400 rounded-lg flex items-center justify-center">
                          <Hand className="w-16 h-16 text-purple-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={captureImage}
                    className="w-full mystic-button"
                  >
                    <Camera className="w-5 h-5 mr-2" />
                    Capture Palm
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative bg-black rounded-lg overflow-hidden">
                    <img
                      src={capturedImage}
                      alt="Captured palm"
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button
                      onClick={analyzePalm}
                      disabled={isAnalyzing || !selectedHand}
                      className="flex-1 mystic-button disabled:opacity-50"
                    >
                      {isAnalyzing ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Reading Your Palm...
                        </div>
                      ) : (
                        <>
                          <Hand className="w-5 h-5 mr-2" />
                          Analyze Palm Lines
                        </>
                      )}
                    </button>
                    
                    <button
                      onClick={resetAnalysis}
                      className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <canvas ref={canvasRef} className="hidden" />
          </div>

          {/* Analysis Results */}
          <div className="space-y-6">
            {analysis ? (
              <div className="cosmic-card p-6">
                <h2 className="text-2xl font-bold mb-6 glow-text">Your Palm Reading Analysis</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Clock className="w-5 h-5 mr-2" />
                      Life Line
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.lifeLine}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Heart className="w-5 h-5 mr-2" />
                      Heart Line
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.heartLine}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Brain className="w-5 h-5 mr-2" />
                      Head Line
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.headLine}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Target className="w-5 h-5 mr-2" />
                      Fate Line
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.fateLine}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Star className="w-5 h-5 mr-2" />
                      Sun Line
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.sunLine}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Heart className="w-5 h-5 mr-2" />
                      Marriage & Children Lines
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-3">{analysis.marriageLine}</p>
                    <p className="text-gray-300 leading-relaxed">{analysis.childrenLines}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Target className="w-5 h-5 mr-2" />
                      Career Path
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.careerPath}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Zap className="w-5 h-5 mr-2" />
                      Health & Personality
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-3">{analysis.healthIndicators}</p>
                    <p className="text-gray-300 leading-relaxed">{analysis.personalityTraits}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Palm Shape & Finger Analysis</h3>
                    <p className="text-gray-300 leading-relaxed mb-3">{analysis.palmShape}</p>
                    <p className="text-gray-300 leading-relaxed">{analysis.fingerAnalysis}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Life Predictions</h3>
                    <ul className="space-y-2">
                      {analysis.lifePredictions.map((prediction, index) => (
                        <li key={index} className="flex items-start space-x-2 text-gray-300">
                          <span className="text-purple-400 mt-1">•</span>
                          <span>{prediction}</span>
                        </li>
                      ))}
                    </ul>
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
              </div>
            ) : (
              <div className="cosmic-card p-6 text-center">
                <Hand className="w-16 h-16 mx-auto mb-4 text-purple-400" />
                <h3 className="text-2xl font-bold text-white mb-4">Ready for Palm Reading</h3>
                <p className="text-gray-300">
                  Select your hand and capture your palm image to receive detailed palmistry analysis and predictions.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
