import { useState, useRef } from 'react'
import Webcam from 'react-webcam'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Camera, Search, Loader2 } from 'lucide-react'

const FindPokemon = () => {
  const webcamRef = useRef(null)
  const [isScanning, setIsScanning] = useState(false)
  const navigate = useNavigate()

  const sendToGemini = async () => {
    const imageSrc = webcamRef.current.getScreenshot()
    if (!imageSrc) {
        toast.error("Could not capture image. Please try again.")
        return
    }

    setIsScanning(true)
    const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY)
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' })

    const parts = [
      {
        text: 'Which pokemon is this, single word answer (lowercase), if its not a pokemon return 0. return only the name or 0.',
      },
      {
        inlineData: {
          mimeType: 'image/jpeg',
          data: imageSrc.split(',')[1],
        },
      },
    ]

    try {
      const result = await model.generateContent({
        contents: [{ role: 'user', parts }],
      })
      const response = await result.response
      const text = response.text().trim().toLowerCase()
      
      if (text !== '0' && text.length > 1) {
        navigate('/pokemon/' + text)
      } else {
        toast.info('No Pokemon found or recognized')
      }
    } catch (error) {
      console.error('Error sending to Gemini:', error)
      toast.error('Error processing image. Is your API Key valid?')
    } finally {
        setIsScanning(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto text-center space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-gray-800 font-serif">PokéScanner</h1>
        <p className="text-gray-500">Point your camera at a Pokémon to identify it!</p>
      </div>

      <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-black aspect-video flex items-center justify-center border-4 border-gray-200">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          className="w-full h-full object-cover"
          videoConstraints={{ facingMode: "environment" }}
        />
        
        {/* Overlay UI */}
        <div className="absolute inset-0 border-2 border-white/30 m-8 rounded-2xl pointer-events-none">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-red-500 -mt-1 -ml-1 rounded-tl-lg"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-red-500 -mt-1 -mr-1 rounded-tr-lg"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-red-500 -mb-1 -ml-1 rounded-bl-lg"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-red-500 -mb-1 -mr-1 rounded-br-lg"></div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={sendToGemini}
          disabled={isScanning}
          className="flex items-center gap-3 px-8 py-4 bg-red-500 text-white rounded-full font-bold text-lg shadow-lg hover:bg-red-600 hover:scale-105 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isScanning ? (
            <>
              <Loader2 className="animate-spin" /> Scanning...
            </>
          ) : (
            <>
              <Camera /> Scan Pokémon
            </>
          )}
        </button>
      </div>
      
      <p className="text-xs text-gray-400">
        Powered by Gemini AI
      </p>
    </div>
  )
}

export default FindPokemon
