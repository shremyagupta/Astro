'use client'

import { useState, useRef, useEffect } from 'react'
import { 
  Send, 
  Sparkles, 
  User, 
  Bot, 
  ArrowLeft,
  Clock,
  Calendar,
  MapPin,
  Eye,
  Brain,
  Hand,
  Star,
  Languages
} from 'lucide-react'
import Link from 'next/link'

interface Message {
  id: string
  type: 'user' | 'bot'
  content: string
  timestamp: Date
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: "नमस्ते! मैं आपका कॉस्मिक गाइड हूं। मैं आपकी मदद कर सकता हूं चेहरा पढ़ने, हथेली पढ़ने, मन पढ़ने और विस्तृत ज्योतिष विश्लेषण में। आज आप क्या जानना चाहते हैं? / Namaste! I am your cosmic guide. I can help you with face reading, palm reading, mind reading, and comprehensive astrological analysis. What would you like to know today?",
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [language, setLanguage] = useState<'hindi' | 'english'>('hindi')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Check for topic parameter from profession cards
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const topic = urlParams.get('topic')
    if (topic) {
      const topicMessage = `I am a ${topic}. Please provide me with specialized guidance for my profession.`
      setInput(topicMessage)
      // Don't call handleSend here as it might cause issues
    }
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateAstroResponse = async (userMessage: string) => {
    setIsTyping(true)
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const responses = {
      // Hindi Responses
      hindi: {
        face: "आपके चेहरे की विशेषताओं के आधार पर, मैं आपकी भौंह रेखा में मजबूत दृढ़ता और आपकी आंख के आकार में रचनात्मकता देख सकता हूं। आपकी नाक अच्छे वित्तीय प्रबंधन कौशल का संकेत देती है। आपकी जबड़े का आकार मजबूत इच्छाशक्ति और नेतृत्व गुणों का सुझाव देता है।",
        palm: "आपकी जीवन रेखा अच्छी जीवन शक्ति और दीर्घायु दिखाती है। हृदय रेखा गहरी भावनात्मक क्षमता और मजबूत संबंधों का संकेत देती है। आपकी मस्तिष्क रेखा उत्कृष्ट विश्लेषणात्मक सोच और समस्या समाधान क्षमताओं को प्रकट करती है।",
        mind: "आपके मानसिक पैटर्न तार्किक सोच के साथ मजबूत सहज प्रकृति दिखाते हैं। आपके पास उत्कृष्ट स्मृति प्रतिधारण और रचनात्मक समस्या समाधान क्षमताएं हैं। आपका अवचेतन मन बहुत सक्रिय है और आध्यात्मिक अंतर्दृष्टि के लिए ग्रहणशील है।",
        career: "आपका करियर पथ बुध और गुरु से प्रभावित है। आप संचार-आधारित भूमिकाओं में उत्कृष्ट प्रदर्शन करते हैं और मजबूत नेतृत्व क्षमता रखते हैं। शिक्षण, परामर्श या रचनात्मक कलाओं जैसे क्षेत्रों पर विचार करें।",
        love: "आपकी कुंडली में शुक्र मजबूत रोमांटिक प्रवृत्तियों का संकेत देता है। आप गहरे भावनात्मक संबंध चाहते हैं और रिश्तों में बहुत वफादार हैं। आपका आदर्श साथी बौद्धिक रूप से उत्तेजक और भावनात्मक रूप से सहायक होना चाहिए।",
        health: "आपका स्वास्थ्य मंगल और सूर्य द्वारा शासित है। हृदय स्वास्थ्य पर ध्यान दें और नियमित व्यायाम बनाए रखें। अत्यधिक तनाव से बचें और मानसिक कल्याण के लिए ध्यान का अभ्यास करें।",
        finance: "गुरु का प्रभाव अच्छे वित्तीय विकास का सुझाव देता है। आपके पास प्राकृतिक धन प्रबंधन कौशल हैं। शिक्षा, रियल एस्टेट, या आध्यात्मिक व्यवसायों में निवेश पर विचार करें।",
        education: "बुध की मजबूत स्थिति उत्कृष्ट सीखने की क्षमताओं का संकेत देती है। आप विश्लेषणात्मक सोच वाले विषयों में उत्कृष्ट प्रदर्शन करते हैं। अपनी रुचि के क्षेत्र में उन्नत अध्ययन पर विचार करें।",
        family: "आपका पारिवारिक जीवन चंद्रमा द्वारा आशीर्वादित है। आपके पास मजबूत मातृ प्रवृत्तियां हैं और सामंजस्यपूर्ण घरेलू वातावरण बनाते हैं। पारिवारिक संबंध आपको बहुत खुशी देंगे।",
        travel: "गुरु का प्रभाव लाभकारी यात्रा के अवसरों का सुझाव देता है। विदेशी भूमि आपको सफलता और आध्यात्मिक विकास लाएगी। शैक्षिक या आध्यात्मिक यात्राओं पर विचार करें।"
      },
      // English Responses
      english: {
        face: "Based on your facial features, I can see strong determination in your brow line and creativity in your eye shape. Your nose indicates good financial management skills. The shape of your jaw suggests strong willpower and leadership qualities.",
        palm: "Your life line shows good vitality and longevity. The heart line indicates deep emotional capacity and strong relationships. Your head line reveals excellent analytical thinking and problem-solving abilities.",
        mind: "Your mental patterns show a strong intuitive nature combined with logical thinking. You have excellent memory retention and creative problem-solving abilities. Your subconscious mind is very active and receptive to spiritual insights.",
        career: "Your career path is influenced by Mercury and Jupiter. You excel in communication-based roles and have strong leadership potential. Consider fields like teaching, consulting, or creative arts.",
        love: "Venus in your chart indicates strong romantic inclinations. You seek deep emotional connections and are very loyal in relationships. Your ideal partner should be intellectually stimulating and emotionally supportive.",
        health: "Your health is governed by Mars and the Sun. Focus on cardiovascular health and maintain regular exercise. Avoid excessive stress and practice meditation for mental well-being.",
        finance: "Jupiter's influence suggests good financial growth. You have natural money management skills. Consider investments in education, real estate, or spiritual businesses.",
        education: "Mercury's strong position indicates excellent learning abilities. You excel in subjects requiring analytical thinking. Consider advanced studies in your field of interest.",
        family: "Your family life is blessed by the Moon. You have strong maternal instincts and create harmonious home environments. Family relationships will bring you great joy.",
        travel: "Jupiter's influence suggests beneficial travel opportunities. Foreign lands will bring you success and spiritual growth. Consider educational or spiritual journeys."
      }
    }

    const currentResponses = responses[language]
    const keywords = userMessage.toLowerCase()
    let response = ""

    // Hindi keywords
    if (language === 'hindi') {
      if (keywords.includes('चेहरा') || keywords.includes('face') || keywords.includes('मुख')) {
        response = currentResponses.face
      } else if (keywords.includes('हथेली') || keywords.includes('palm') || keywords.includes('हाथ')) {
        response = currentResponses.palm
      } else if (keywords.includes('मन') || keywords.includes('mind') || keywords.includes('दिमाग')) {
        response = currentResponses.mind
      } else if (keywords.includes('करियर') || keywords.includes('career') || keywords.includes('नौकरी') || keywords.includes('काम')) {
        response = currentResponses.career
      } else if (keywords.includes('प्यार') || keywords.includes('love') || keywords.includes('रिश्ता') || keywords.includes('शादी')) {
        response = currentResponses.love
      } else if (keywords.includes('स्वास्थ्य') || keywords.includes('health') || keywords.includes('बीमारी') || keywords.includes('शरीर')) {
        response = currentResponses.health
      } else if (keywords.includes('पैसा') || keywords.includes('money') || keywords.includes('धन') || keywords.includes('वित्त')) {
        response = currentResponses.finance
      } else if (keywords.includes('पढ़ाई') || keywords.includes('study') || keywords.includes('शिक्षा') || keywords.includes('सीखना')) {
        response = currentResponses.education
      } else if (keywords.includes('परिवार') || keywords.includes('family') || keywords.includes('घर') || keywords.includes('माता-पिता')) {
        response = currentResponses.family
      } else if (keywords.includes('यात्रा') || keywords.includes('travel') || keywords.includes('सफर') || keywords.includes('विदेश')) {
        response = currentResponses.travel
      } else {
        response = "मैं आपकी चिंता समझता हूं। मुझे आपको कॉस्मिक मार्गदर्शन प्रदान करने दें। वर्तमान ग्रहीय स्थितियों के आधार पर, यह नई शुरुआत के लिए एक अनुकूल समय है। अपनी अंतर्दृष्टि पर भरोसा रखें और सकारात्मक विचार बनाए रखें। ब्रह्मांड आपके पक्ष में संरेखित हो रहा है। आपके जीवन के किस विशेष पहलू पर आप चाहते हैं कि मैं ध्यान केंद्रित करूं?"
      }
    } else {
      // English keywords
      if (keywords.includes('face') || keywords.includes('facial')) {
        response = currentResponses.face
      } else if (keywords.includes('palm') || keywords.includes('hand')) {
        response = currentResponses.palm
      } else if (keywords.includes('mind') || keywords.includes('mental')) {
        response = currentResponses.mind
      } else if (keywords.includes('career') || keywords.includes('job') || keywords.includes('work')) {
        response = currentResponses.career
      } else if (keywords.includes('love') || keywords.includes('relationship') || keywords.includes('romance')) {
        response = currentResponses.love
      } else if (keywords.includes('health') || keywords.includes('medical') || keywords.includes('body')) {
        response = currentResponses.health
      } else if (keywords.includes('money') || keywords.includes('finance') || keywords.includes('wealth')) {
        response = currentResponses.finance
      } else if (keywords.includes('study') || keywords.includes('education') || keywords.includes('learning')) {
        response = currentResponses.education
      } else if (keywords.includes('family') || keywords.includes('home') || keywords.includes('parents')) {
        response = currentResponses.family
      } else if (keywords.includes('travel') || keywords.includes('journey') || keywords.includes('foreign')) {
        response = currentResponses.travel
      } else {
        response = "I understand your concern. Let me provide you with cosmic guidance. Based on the current planetary positions, this is a favorable time for new beginnings. Trust your intuition and maintain positive thoughts. The universe is aligning in your favor. What specific aspect of your life would you like me to focus on?"
      }
    }

    return response
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')

    const botResponse = await generateAstroResponse(input)
    
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: 'bot',
      content: botResponse,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, botMessage])
    setIsTyping(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const quickQuestions = language === 'hindi' ? [
    "मेरे करियर के बारे में बताएं",
    "मेरे प्यार के बारे में क्या?",
    "मेरा स्वास्थ्य कैसा है?",
    "वित्तीय मार्गदर्शन कृपया",
    "चेहरा पढ़ने का विश्लेषण",
    "हथेली पढ़ने की अंतर्दृष्टि"
  ] : [
    "Tell me about my career prospects",
    "What about my love life?",
    "How is my health?",
    "Financial guidance please",
    "Face reading analysis",
    "Palm reading insights"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="fixed top-0 w-full z-50 glass-effect border-b border-purple-500/20">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2 hover:text-purple-400 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            
            <div className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-amber-400 animate-twinkle" />
              <span className="text-xl font-bold glow-text">Cosmic Chat</span>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Languages className="w-4 h-4 text-amber-400" />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as 'hindi' | 'english')}
                  className="bg-white/10 border border-purple-500/30 rounded px-2 py-1 text-white text-sm focus:outline-none focus:border-purple-400"
                >
                  <option value="hindi">हिंदी</option>
                  <option value="english">English</option>
                </select>
              </div>
              <Link href="/profile" className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-colors">
                My Profile
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="pt-24 pb-32 max-w-4xl mx-auto px-4">
        <div className="cosmic-card h-[600px] flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-3 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    message.type === 'user' 
                      ? 'bg-purple-600' 
                      : 'bg-gradient-to-r from-purple-500 to-pink-500'
                  }`}>
                    {message.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  
                  <div className={`rounded-lg p-4 ${
                    message.type === 'user'
                      ? 'bg-amber-600 text-white'
                      : 'bg-white/10 text-gray-100'
                  }`}>
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    <p className="text-xs opacity-70 mt-2">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          <div className="p-4 border-t border-amber-500/20">
            <div className="flex flex-wrap gap-2 mb-4">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInput(question)}
                  className="bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 text-sm px-3 py-1 rounded-full border border-amber-500/30 transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-amber-500/20">
            <div className="flex space-x-3">
                              <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={language === 'hindi' ? "अपने भाग्य के बारे में कुछ भी पूछें..." : "Ask me anything about your destiny..."}
                  className="flex-1 bg-white/10 border border-amber-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-amber-500"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-600 text-white px-4 py-3 rounded-lg transition-colors"
                >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Features Info */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="cosmic-card p-4 text-center">
            <Eye className="w-8 h-8 mx-auto mb-2 text-blue-400" />
            <h3 className="font-semibold text-white">Face Reading</h3>
            <p className="text-sm text-gray-300">Personality & Future</p>
          </div>
          <div className="cosmic-card p-4 text-center">
            <Brain className="w-8 h-8 mx-auto mb-2 text-green-400" />
            <h3 className="font-semibold text-white">Mind Reading</h3>
            <p className="text-sm text-gray-300">Mental Patterns</p>
          </div>
          <div className="cosmic-card p-4 text-center">
            <Hand className="w-8 h-8 mx-auto mb-2 text-orange-400" />
            <h3 className="font-semibold text-white">Palm Reading</h3>
            <p className="text-sm text-gray-300">Life Path & Career</p>
          </div>
          <div className="cosmic-card p-4 text-center">
            <Star className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
            <h3 className="font-semibold text-white">Graha Analysis</h3>
            <p className="text-sm text-gray-300">Planetary Positions</p>
          </div>
        </div>
      </div>
    </div>
  )
}
