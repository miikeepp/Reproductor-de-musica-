import React, { useEffect, useRef, useState } from 'react';
import { DoublyLinkedList } from './DoublyLinkedList';
import { Song } from './song';
import fondogif from './images/fondo.gif'; // <-- Importa la imagen aquí

const playlist = new DoublyLinkedList();
playlist.addAtEnd(new Song('Snoop Dogg - Smoke Weed Everyday ', 'Desconocido', encodeURI('/music/Snoop Dogg - Smoke Weed Everyday .mp3')));
playlist.addAtEnd(new Song('Gorillaz - 19-2000', 'Desconocido', encodeURI('/music/Gorillaz - 19-2000.mp3')));
playlist.addAtEnd(new Song('Gorillaz - Cracker Island', 'Desconocido', encodeURI('/music/Gorillaz - Cracker Island.mp3')));
playlist.addAtEnd(new Song('Gorillaz - El mañana', 'Desconocido', encodeURI('/music/Gorillaz - El mañana.mp3')));


export default function App() {
  const [song, setSong] = useState<Song | null>(playlist.getCurrentSong());
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) return;
    if (song) {
      audioRef.current.src = song.url;
      if (isPlaying) {
        const p = audioRef.current.play();
        if (p && typeof p.then === 'function') p.catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    } else {
      audioRef.current.src = '';
      setIsPlaying(false);
    }
  }, [song]);

  const playPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  };

  const next = () => {
    playlist.nextSong();
    setSong(playlist.getCurrentSong());
    setIsPlaying(false);
  };

  const prev = () => {
    playlist.prevSong();
    setSong(playlist.getCurrentSong());
    setIsPlaying(false);
  };

  const del = () => {
    playlist.deleteCurrent();
    setSong(playlist.getCurrentSong());
    setIsPlaying(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const newSong = new Song(file.name, "Usuario", url);
      playlist.addAtEnd(newSong);
      setSong(newSong);
      setIsPlaying(false);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100vw',
        height: '100vh',
        backgroundImage: `url(${fondogif})`, // <-- Aquí usamos la imagen importada
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        color: 'white',
        padding: '20px',
        boxSizing: 'border-box',
        flexDirection: 'column',
      }}
    >
      <h1 style={{ marginBottom: '30px', fontSize: '2.5rem' }}>MIKESONG</h1>

      {song ? (
        <div
          style={{
            background: 'rgba(0, 0, 0, 0.6)',
            padding: '30px',
            borderRadius: '16px',
            minWidth: '300px',
            maxWidth: '600px',
            width: '100%',
            textAlign: 'center',
          }}
        >
          <p>Canción actual: {song.toString()}</p>
          <audio ref={audioRef} onEnded={next} />

          {/* Botones de control */}
          <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <button onClick={prev}>⏮️</button>
            <button onClick={playPause}>{isPlaying ? '⏸️' : '▶️'}</button>
            <button onClick={del}>❌</button>
            <button onClick={next}>⏭️</button>
          </div>

          {/* Input para subir canción desde la computadora */}
          <div style={{ marginTop: '20px' }}>
            <h3>Agregar canción desde tu computadora</h3>
            <input type="file" accept=".mp3" onChange={handleFileChange} />
          </div>

          {/* Lista de reproducción */}
          <div style={{ marginTop: '20px' }}>
            <h3>Lista de Reproducción</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {playlist.toArray().map((s, i) => (
                <li key={i} style={{ marginBottom: '5px' }}>
                  {i + 1}. {s.toString()}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <p>No hay canciones en la lista</p>
      )}
    </div>
  );
}
