// src/Menu.tsx
export default function Menu() {
  return (
    <div className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-purple-900 via-black to-gray-900">
      <nav className="bg-white/10 backdrop-blur-md rounded-2xl shadow-lg px-8 py-6 flex flex-col gap-4 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">🎵 Maicksong Menu</h1>
        
        <button className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold transition">
          ▶️ Reproducir
        </button>

        <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition">
          📂 Agregar Canción
        </button>

        <button className="px-4 py-2 rounded-lg bg-pink-600 hover:bg-pink-700 text-white font-semibold transition">
          🎶 Ver Playlist
        </button>
      </nav>
    </div>
  )
}
