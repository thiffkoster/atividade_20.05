import { useState } from 'react'

export default function AlternadorCor() {
  const [ativo, setAtivo] = useState(true)

  const estilo = {
    width: '200px',
    height: '200px',
    backgroundColor: ativo ? 'blue' : 'red',
    cursor: 'pointer',
  }

  return (
    <div
      style={estilo}
      onClick={() => setAtivo((valorAtual) => !valorAtual)}
    />
  )
}
