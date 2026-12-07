import "./Contato.css"
import { useState } from "react"
import { Header } from "../componentes/Header"
import { Footer } from "../componentes/Footer"

const infos = [
  { rotulo: "Endereço", valor: "Rua dos Campeões, 100 — São Paulo" },
  { rotulo: "Telefone", valor: "(11) 99999-0000" },
  { rotulo: "Horário", valor: "Seg a Sáb, 6h às 22h" },
]

export default function Contato() {
  const [form, setForm] = useState({ nome: "", email: "", modalidade: "Boxe", mensagem: "" })

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    console.log(form) // aqui você envia para sua API
    alert("Mensagem enviada!")
    setForm({ nome: "", email: "", modalidade: "Boxe", mensagem: "" })
  }

  return (
    <>
      <Header />
      <main className="pagina">
        <span className="eyebrow">Fale com a gente</span>
        <h1 className="titulo">Contato</h1>

        <div className="contato-grid">
          <div className="contato-info">
            <p className="contato-intro">Agende sua aula experimental gratuita.</p>
            {infos.map((i) => (
              <div className="contato-item" key={i.rotulo}>
                <span className="contato-rotulo">{i.rotulo}</span>
                <span className="contato-valor">{i.valor}</span>
              </div>
            ))}
          </div>

          <form className="form" onSubmit={handleSubmit}>
            <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} required />
            <input name="email" type="email" placeholder="E-mail" value={form.email} onChange={handleChange} required />
            <select name="modalidade" value={form.modalidade} onChange={handleChange}>
              <option>Boxe</option>
              <option>Muay Thai</option>
              <option>Jiu-Jitsu</option>
              <option>MMA</option>
            </select>
            <textarea name="mensagem" placeholder="Mensagem" rows="5" value={form.mensagem} onChange={handleChange} />
            <button type="submit" className="btn btn-primario btn-full">Enviar</button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}