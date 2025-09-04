'use client'

import { useState, useRef, useEffect } from 'react'
import { 
  Sparkles, 
  ArrowLeft, 
  Camera, 
  Eye, 
  User, 
  Brain, 
  Heart, 
  Target,
  Zap,
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Languages
} from 'lucide-react'
import Link from 'next/link'

interface FaceAnalysis {
  faceDetected: boolean
  personality: string
  career: string
  health: string
  relationships: string
  fortune: string
  facialFeatures: {
    forehead: string
    eyes: string
    nose: string
    lips: string
    chin: string
    cheeks: string
  }
  predictions: string[]
  remedies: string[]
}

export default function FaceReadingPage() {
  const [isScanning, setIsScanning] = useState(false)
  const [analysis, setAnalysis] = useState<FaceAnalysis | null>(null)
  const [error, setError] = useState('')
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [language, setLanguage] = useState<'hindi' | 'english'>('hindi')
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'user',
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

  const analyzeFace = async () => {
    if (!capturedImage) return
    
    setIsScanning(true)
    setError('')
    
    // Simulate face analysis processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const newAnalysis: FaceAnalysis = {
      faceDetected: true,
      personality: "You possess a strong and determined personality. Your facial features indicate natural leadership qualities combined with deep emotional sensitivity. You are highly intuitive and have excellent communication skills. Your analytical mind is balanced with creative thinking, making you adaptable to various situations.",
      career: "Your facial structure suggests success in leadership roles. Your strong jawline indicates determination and persistence. Consider careers in management, consulting, education, or creative fields. Your natural charisma will help you excel in client-facing roles. The current planetary alignment favors career advancement.",
      health: "Your facial features indicate good overall health. Your clear complexion suggests a balanced lifestyle. Focus on maintaining cardiovascular health and stress management. Your eyes show good vitality, but be mindful of eye strain. Practice regular exercise and meditation for optimal well-being.",
      relationships: "Your facial features reveal deep emotional capacity and strong romantic inclinations. You seek meaningful connections and are very loyal in relationships. Your expressive eyes indicate good communication skills in relationships. You have a natural ability to understand and empathize with others.",
      fortune: "Your facial features suggest good financial prospects. Your well-defined features indicate strong decision-making abilities. The current planetary positions favor wealth accumulation. Focus on long-term investments and avoid impulsive financial decisions.",
      facialFeatures: {
        forehead: "Your broad forehead indicates excellent intellectual capacity and strong analytical thinking. You have natural problem-solving abilities and creative intelligence. This feature suggests success in academic and professional pursuits.",
        eyes: "Your eyes reveal deep emotional sensitivity and strong intuition. They indicate excellent observational skills and the ability to read people well. Your eye shape suggests creativity and artistic talents.",
        nose: "Your nose shape indicates good financial management skills and practical thinking. It suggests strong decision-making abilities and a balanced approach to life. This feature favors business and financial success.",
        lips: "Your lip shape indicates excellent communication skills and natural charisma. You have the ability to express yourself clearly and influence others positively. This feature suggests success in public speaking and leadership roles.",
        chin: "Your strong chin indicates determination, persistence, and strong willpower. You have the ability to overcome challenges and achieve your goals. This feature suggests strong leadership qualities.",
        cheeks: "Your cheek structure indicates good health and vitality. It suggests a balanced approach to life and strong social skills. This feature indicates good relationships and social success."
      },
      predictions: [
        "Career advancement within the next 6 months",
        "A significant relationship development in the coming year",
        "Financial growth through wise investments",
        "Health improvements through lifestyle changes",
        "Travel opportunities that will bring success",
        "Educational achievements that will open new doors"
      ],
      remedies: [
        "Practice daily meditation for mental clarity",
        "Wear a yellow sapphire for Jupiter's blessings",
        "Light a ghee lamp daily for positive energy",
        "Chant 'Om Namah Shivaya' for inner peace",
        "Donate yellow items on Thursdays",
        "Practice yoga for physical and mental well-being",
        "Visit temples regularly for spiritual growth",
        "Recite the Gayatri Mantra for wisdom"
      ]
    }
    
    setAnalysis(newAnalysis)
    setIsScanning(false)
  }

  const resetAnalysis = () => {
    setAnalysis(null)
    setCapturedImage(null)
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
              <Eye className="w-6 h-6 text-purple-400 animate-twinkle" />
              <span className="text-xl font-bold glow-text">Face Reading</span>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Languages className="w-4 h-4 text-purple-400" />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as 'hindi' | 'english')}
                  className="bg-white/10 border border-purple-500/30 rounded px-2 py-1 text-white text-sm focus:outline-none focus:border-purple-400"
                >
                  <option value="hindi">हिंदी</option>
                  <option value="english">English</option>
                </select>
              </div>
              <Link href="/chat" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors">
                Start Chat
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-24 pb-20 max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 glow-text">
            Mystical Face Reading
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover your destiny through the ancient art of face reading. 
            Your facial features reveal your personality, career, relationships, and future.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Camera Section */}
          <div className="space-y-6">
            <div className="cosmic-card p-6">
              <h2 className="text-2xl font-bold mb-4 glow-text">Face Scanner</h2>
              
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
                        <div className="w-48 h-48 border-2 border-purple-400 rounded-lg"></div>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={captureImage}
                    className="w-full mystic-button"
                  >
                    <Camera className="w-5 h-5 mr-2" />
                    Capture Face
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative bg-black rounded-lg overflow-hidden">
                    <img
                      src={capturedImage}
                      alt="Captured face"
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button
                      onClick={analyzeFace}
                      disabled={isScanning}
                      className="flex-1 mystic-button disabled:opacity-50"
                    >
                      {isScanning ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Analyzing Face...
                        </div>
                      ) : (
                        <>
                          <Eye className="w-5 h-5 mr-2" />
                          Analyze Face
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
                <h2 className="text-2xl font-bold mb-6 glow-text">Your Face Reading Analysis</h2>
                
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
                      <Target className="w-5 h-5 mr-2" />
                      Career Guidance
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.career}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Heart className="w-5 h-5 mr-2" />
                      Relationships
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.relationships}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                      <Zap className="w-5 h-5 mr-2" />
                      Fortune & Health
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-3">{analysis.fortune}</p>
                    <p className="text-gray-300 leading-relaxed">{analysis.health}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Facial Features Analysis</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(analysis.facialFeatures).map(([feature, description]) => (
                        <div key={feature} className="bg-purple-600/20 rounded-lg p-4">
                          <h4 className="font-semibold text-purple-300 capitalize mb-2">
                            {feature.replace(/([A-Z])/g, ' $1').trim()}
                          </h4>
                          <p className="text-sm text-gray-300">{description}</p>
                        </div>
                      ))}
                    </div>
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
                <Eye className="w-16 h-16 mx-auto mb-4 text-purple-400" />
                <h3 className="text-2xl font-bold text-white mb-4">Ready for Face Reading</h3>
                <p className="text-gray-300">
                  Position your face in the camera frame and capture your image to receive detailed facial analysis and predictions.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
