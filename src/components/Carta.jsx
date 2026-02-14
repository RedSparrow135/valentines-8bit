import { useState, useRef } from "react"
import "../styles/carta.css"

import cartaCerrada from "../assets/carta-cerrada.png"
import cartaSinBroche from "../assets/carta-sinbroche.png"
import cartaAbierta from "../assets/carta-abierto.png"
import cartaConPergamino from "../assets/carta-conpergamino.png"
import broche from "../assets/broche.png"
import pergaminoImg from "../assets/pergamino.png"

import musicaNupcial from "../assets/musica-nupcial.mp3"
import FinalPropuesta from "./FinalPropuesta"

export default function Carta() {
  const [fase, setFase] = useState(0)
  const [scaleSi, setScaleSi] = useState(1)

  const zonaPergaminoRef = useRef(null)
  const noRef = useRef(null)
  const audioRef = useRef(null)

  const avanzar = () => {
    if (fase === 3) {
      setTimeout(() => setFase(4), 1000)
    } else if (fase < 4) {
      setFase(f => f + 1)
    }
  }

  const presionarNo = () => {
    const zona = zonaPergaminoRef.current
    const btn = noRef.current
    if (!zona || !btn) return

    const maxX = zona.clientWidth - btn.clientWidth
    const maxY = zona.clientHeight - btn.clientHeight

    const x = Math.random() * maxX
    const y = Math.random() * maxY

    btn.style.left = `${x}px`
    btn.style.top = `${y}px`

    setScaleSi(s => s + 0.06)
  }

  const presionarSi = () => {
    audioRef.current.volume = 0.9
    audioRef.current.play()

    setFase(5)
    setTimeout(() => setFase(6), 1200)
  }

  if (fase === 6) return <FinalPropuesta />

  return (
    <div className="pantalla">
      <div className={`carta-wrapper ${fase === 5 ? "fade-out" : ""}`}>
        <p className="hint">
          {fase < 3 ? "Ábreme 💌" : "Saca la carta 📜"}
        </p>

        <div className="card-area" onClick={avanzar}>
          <img
            className="card-img"
            src={
              fase === 0
                ? cartaCerrada
                : fase === 1
                ? cartaSinBroche
                : fase === 2
                ? cartaAbierta
                : cartaConPergamino
            }
          />
         
        </div>

        {fase === 4 && (
          <div className="pergamino-overlay">
            <img src={pergaminoImg} className="pergamino-bg" />

            <div className="contenido-pergamino">
              <p className="texto">
                Desde que llegaste a mi vida,  
                todo tiene más sentido 💗  
                <br /><br />
                Cada momento contigo es especial,  
                cada sonrisa tuya es mi lugar favorito.  
                <br /><br />
                ¿Quieres ser mi San Valentín? 💕
              </p>

              <div className="zona-botones" ref={zonaPergaminoRef}>
                <button
                  className="btn si"
                  style={{ transform: `scale(${scaleSi})` }}
                  onClick={presionarSi}
                >
                  SÍ 💖
                </button>

                <button
                  ref={noRef}
                  className="btn no"
                  onMouseEnter={presionarNo}
                  onClick={presionarNo}
                >
                  NO 🙈
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <audio ref={audioRef} src={musicaNupcial} />
    </div>
  )
}