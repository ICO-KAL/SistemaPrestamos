import { useState } from 'react'
import '../tailwingcss/index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">
        <h1 className="text-4xl font-bold text-blue-600">
          Tailwind CSS funciona
        </h1>

        <p className="mt-4 text-gray-600">
          Proyecto de React con Vite y Tailwind CSS
        </p>

        <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Continuar
        </button>
      </div>
    </main>
  )
}

export default App
