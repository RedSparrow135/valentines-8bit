import { useState, useRef, useEffect } from "react"
import "../styles/finalPropuesta.css"

import mymelody from "../assets/mymelody.png"
import kuromiBoda from "../assets/kuromi-boda.png"
import musica from "../assets/musica-nupcial.mp3"

export default function FinalPropuesta() {
  const [fase, setFase] = useState(0)
  const [hearts, setHearts] = useState([])
  const audioRef = useRef(null)

  useEffect(() => {
    if (fase === 0) {
      const timer = setTimeout(() => setFase(1), 3000)
      return () => clearTimeout(timer)
    }
  }, [fase])

  const aceptar = () => {
    audioRef.current.volume = 0.9
    audioRef.current.play()
    setFase(2)
    lanzarCorazones()
  }

  const lanzarCorazones = () => {
    const nuevos = Array.from({ length: 20 }).map((_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      duration: 3 + Math.random() * 2
    }))
    setHearts(prev => [...prev, ...nuevos])
  }

  return (
    <div className="final-wrapper">

      {fase < 2 ? (
        <div className="final-card">

          {fase === 0 && (
            <p className="mensaje-suave">
              Sabía que me elegirías jsjsjs 💕  
              <br /><br />
              Desde que llegaste a mi vida,  
              todo es más bonito contigo.
            </p>
          )}

          {fase === 1 && (
            <>
              <h2 className="pregunta">
                Entonces dime…  
                <br />
                ¿quieres casarte conmigo? 💍
              </h2>

              <div className="melody-container">
                <img src={mymelody} className="mymelody" alt="My Melody" />
                <span className="ring">💍</span>
              </div>

              <div className="final-buttons">
                <button className="btn pink" onClick={aceptar}>
                  Acepto 💖
                </button>
                <button className="btn red" onClick={aceptar}>
                  SÍÍÍ ACEPTÓOO 💘
                </button>
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="celebration-card">

          {/* BOTÓN PARA LLUVIA */}
          <button className="heart-btn" onClick={lanzarCorazones}>
            💖 Lanzar amor 💖
          </button>

          {/* LLUVIA DE CORAZONES */}
          <div className="heart-rain">
            {hearts.map(h => (
              <span
                key={h.id}
                className="heart"
                style={{
                  left: `${h.left}%`,
                  animationDuration: `${h.duration}s`
                }}
              >
                💖
              </span>
            ))}
          </div>

          <img src={kuromiBoda} className="kuromi happy" alt="Kuromi boda" />

          <p className="final-text">
            Ahora sí… oficialmente 💍  
            <br /><br />
            Prometo amarte, cuidarte  
            y elegirte todos los días  
            por siempre 💕
          </p>
        </div>
      )}

      <audio ref={audioRef} src={musica} />
    </div>
  )
}