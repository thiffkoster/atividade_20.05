import { useState } from 'react'

export default function Contador() {
  const [valor, setValor] = useState(0)

  const incrementar = () => setValor((prev) => prev + 1)
  const decrementar = () => setValor((prev) => prev - 1)
  const resetar = () => setValor(0)

  return (
    <div>
      <h2>Contador: {valor}</h2>
      <button onClick={incrementar}>+</button>
      <button onClick={decrementar}>-</button>
      <button onClick={resetar}>Resetar</button>
    </div>
  )
}
