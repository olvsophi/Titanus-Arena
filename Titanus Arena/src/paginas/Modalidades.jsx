import { Header } from "../componentes/Header"
import { Footer } from "../componentes/Footer"

const modalidades = [
  { id: "01", nome: "Boxe", desc: "A nobre arte. Velocidade, esquiva e precisão nos punhos.", horario: "Seg/Qua/Sex — 19h" },
  { id: "02", nome: "Muay Thai", desc: "A arte das oito armas: socos, chutes, joelhadas e cotoveladas.", horario: "Ter/Qui — 19h" },
  { id: "03", nome: "Jiu-Jitsu", desc: "Alavancas e técnica vencem a força. Domínio no chão.", horario: "Seg a Sex — 7h e 20h" },
  { id: "04", nome: "MMA", desc: "O combate completo, unindo trocação e luta agarrada.", horario: "Ter/Qui/Sáb — 18h" },
]

export default function Modalidades() {
  return (
    <>
      <Header />
      <main className="pagina">
        <span className="eyebrow">O que ensinamos</span>
        <h1 className="titulo">Modalidades</h1>

        <div className="modalidades-grid">
          {modalidades.map((m) => (
            <article className="modalidade" key={m.id}>
              <span className="modalidade-id">{m.id}</span>
              <h2>{m.nome}</h2>
              <p>{m.desc}</p>
              <span className="modalidade-horario">{m.horario}</span>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}