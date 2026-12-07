import { Header } from "../componentes/Header"
import { Footer } from "../componentes/Footer"

const lutadores = [
  { iniciais: "RL", nome: "Rafael 'Trovão' Lima", modalidade: "Boxe", info: "18-2-0" },
  { iniciais: "CD", nome: "Camila Duarte", modalidade: "Jiu-Jitsu", info: "Faixa preta 3º grau" },
  { iniciais: "DS", nome: "Diego 'Tigre' Santos", modalidade: "Muay Thai", info: "32-5-1" },
  { iniciais: "BC", nome: "Bruna Costa", modalidade: "MMA", info: "14-3-0" },
]

export default function Lutadores() {
  return (
    <>
      <Header />
      <main className="pagina">
        <span className="eyebrow">Nossa equipe</span>
        <h1 className="titulo">Lutadores</h1>

        <div className="lutadores-grid">
          {lutadores.map((l) => (
            <article className="card-lutador" key={l.nome}>
              <div className="foto">{l.iniciais}</div>
              <h3>{l.nome}</h3>
              <span className="modalidade-tag">{l.modalidade}</span>
              <p>{l.info}</p>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}