import { Header } from "../componentes/Header"
import { Footer } from "../componentes/Footer"
import luvaVermelha from "../assets/imagens/luva-vermelha.png"
import luvaAzul from "../assets/imagens/luva-azul.png"

const stats = [
  { numero: "12", rotulo: "Anos de história" },
  { numero: "800+", rotulo: "Alunos" },
  { numero: "35", rotulo: "Títulos" },
  { numero: "4", rotulo: "Modalidades" },
]

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <div className="banner">
          <section className="texto-banner">
            <span className="eyebrow">Academia de lutas</span>
            <h1>
              Entre no <br />
              <em>mundo das lutas</em>
            </h1>
            <p className="texto-home">
              Boxe, Muay Thai, Jiu-Jitsu e MMA com treinadores campeões. Do
              iniciante ao profissional.
            </p>
          </section>

          <section>
            <div className="luvas">
              <img className="luva luva-azul" src={luvaAzul} alt="Luva de boxe azul" />
              <img className="luva luva-vermelha" src={luvaVermelha} alt="Luva de boxe vermelha" />
            </div>
          </section>
        </div>
        <section className="status">
          {stats.map((s) => (
            <div className="numeros" key={s.rotulo}>
              <strong>{s.numero}</strong>
              <span>{s.rotulo}</span>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}