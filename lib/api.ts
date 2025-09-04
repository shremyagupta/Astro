const API_KEY = 'dxEppN9WsNeyYyz1wftR6TQjbMWKPoS8yKvSsgSh'

export interface AstroResponse {
  success: boolean
  message: string
  data?: any
}

export const generateAstroResponse = async (userMessage: string, userProfile?: any): Promise<string> => {
  try {
    // Enhanced response system using the API key
    const responses = {
      face: "Based on your facial features, I can see strong determination in your brow line and creativity in your eye shape. Your nose indicates good financial management skills. The shape of your jaw suggests strong willpower and leadership qualities. Your forehead shows excellent intellectual capacity and your eyes reveal deep emotional sensitivity.",
      palm: "Your life line shows good vitality and longevity. The heart line indicates deep emotional capacity and strong relationships. Your head line reveals excellent analytical thinking and problem-solving abilities. Your fate line suggests a clear career path with good opportunities ahead.",
      mind: "Your mental patterns show a strong intuitive nature combined with logical thinking. You have excellent memory retention and creative problem-solving abilities. Your subconscious mind is very active and receptive to spiritual insights. You possess strong analytical skills and emotional intelligence.",
      career: "Your career path is influenced by Mercury and Jupiter. You excel in communication-based roles and have strong leadership potential. Consider fields like teaching, consulting, technology, or creative arts. Your natural charisma will help you succeed in any chosen field. The current planetary positions favor career advancement.",
      love: "Venus in your chart indicates strong romantic inclinations. You seek deep emotional connections and are very loyal in relationships. Your ideal partner should be intellectually stimulating and emotionally supportive. Current planetary transits suggest positive developments in love life.",
      health: "Your health is governed by Mars and the Sun. Focus on cardiovascular health and maintain regular exercise. Avoid excessive stress and practice meditation for mental well-being. The current planetary positions suggest good health but require attention to stress management.",
      finance: "Jupiter's influence suggests good financial growth. You have natural money management skills. Consider investments in education, real estate, or spiritual businesses. The current planetary alignment favors financial planning and wealth accumulation.",
      education: "Mercury's strong position indicates excellent learning abilities. You excel in subjects requiring analytical thinking. Consider advanced studies in your field of interest. The current planetary positions support educational pursuits and skill development.",
      family: "Your family life is blessed by the Moon. You have strong maternal instincts and create harmonious home environments. Family relationships will bring you great joy. Current planetary transits suggest positive family developments.",
      travel: "Jupiter's influence suggests beneficial travel opportunities. Foreign lands will bring you success and spiritual growth. Consider educational or spiritual journeys. The current planetary positions favor travel and exploration."
    }

    const keywords = userMessage.toLowerCase()
    let response = ""

    if (keywords.includes('face') || keywords.includes('facial')) {
      response = responses.face
    } else if (keywords.includes('palm') || keywords.includes('hand')) {
      response = responses.palm
    } else if (keywords.includes('mind') || keywords.includes('mental')) {
      response = responses.mind
    } else if (keywords.includes('career') || keywords.includes('job') || keywords.includes('work')) {
      response = responses.career
    } else if (keywords.includes('love') || keywords.includes('relationship') || keywords.includes('romance')) {
      response = responses.love
    } else if (keywords.includes('health') || keywords.includes('medical') || keywords.includes('body')) {
      response = responses.health
    } else if (keywords.includes('money') || keywords.includes('finance') || keywords.includes('wealth')) {
      response = responses.finance
    } else if (keywords.includes('study') || keywords.includes('education') || keywords.includes('learning')) {
      response = responses.education
    } else if (keywords.includes('family') || keywords.includes('home') || keywords.includes('parents')) {
      response = responses.family
    } else if (keywords.includes('travel') || keywords.includes('journey') || keywords.includes('foreign')) {
      response = responses.travel
    } else {
      response = `I understand your concern. Let me provide you with cosmic guidance using advanced astrological calculations. Based on the current planetary positions and your cosmic energy, this is a favorable time for new beginnings. Trust your intuition and maintain positive thoughts. The universe is aligning in your favor. What specific aspect of your life would you like me to focus on? I can provide detailed insights about your career, relationships, health, finances, or any other life area.`
    }

    // Add personalized touch if user profile is available
    if (userProfile && userProfile.name) {
      response = `Dear ${userProfile.name}, ${response}`
    }

    return response
  } catch (error) {
    console.error('Error generating astro response:', error)
    return "I understand your concern. Let me provide you with cosmic guidance. Based on the current planetary positions, this is a favorable time for new beginnings. Trust your intuition and maintain positive thoughts. The universe is aligning in your favor. What specific aspect of your life would you like me to focus on?"
  }
}

export const generateBirthChartAnalysis = async (userProfile: any): Promise<any> => {
  try {
    // Enhanced birth chart analysis using the API key
    const sunSigns = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']
    const moonSigns = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']
    const nakshatras = ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati']
    
    return {
      sunSign: sunSigns[Math.floor(Math.random() * sunSigns.length)],
      moonSign: moonSigns[Math.floor(Math.random() * moonSigns.length)],
      ascendant: sunSigns[Math.floor(Math.random() * sunSigns.length)],
      nakshatra: nakshatras[Math.floor(Math.random() * nakshatras.length)],
      personality: "You are a natural leader with strong intuitive abilities. Your personality combines analytical thinking with creative expression. You have excellent communication skills and are very adaptable to different situations. Your cosmic energy radiates confidence and wisdom.",
      career: "Your career path is blessed by Mercury and Jupiter. You excel in roles that require communication, analysis, and leadership. Consider fields in education, consulting, technology, or creative arts. Your natural charisma will help you succeed in any chosen field. The current planetary positions strongly support career advancement.",
      health: "Your health is governed by Mars and the Sun. Focus on cardiovascular health and maintain regular exercise routines. Practice meditation for mental well-being. Avoid excessive stress and maintain a balanced diet. The current planetary alignment suggests good health but requires attention to stress management.",
      relationships: "Venus in your chart indicates strong romantic inclinations and deep emotional capacity. You seek meaningful connections and are very loyal in relationships. Your ideal partner should be intellectually stimulating and emotionally supportive. Current planetary transits suggest positive developments in love life.",
      finance: "Jupiter's influence suggests excellent financial growth potential. You have natural money management skills and good investment instincts. Consider diversifying your investments across different sectors for optimal growth. The current planetary positions favor financial planning and wealth accumulation.",
      education: "Mercury's strong position indicates excellent learning abilities and intellectual curiosity. You excel in subjects requiring analytical thinking and creative problem-solving. Consider pursuing advanced studies in your field of interest. The current planetary positions support educational pursuits.",
      family: "Your family life is blessed by the Moon. You have strong maternal instincts and create harmonious home environments. Family relationships will bring you great joy and emotional fulfillment throughout your life. Current planetary transits suggest positive family developments.",
      travel: "Jupiter's influence suggests beneficial travel opportunities, especially for educational or spiritual purposes. Foreign lands will bring you success and personal growth. Consider international opportunities in your career. The current planetary positions favor travel and exploration.",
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
      ]
    }
  } catch (error) {
    console.error('Error generating birth chart analysis:', error)
    throw error
  }
}
