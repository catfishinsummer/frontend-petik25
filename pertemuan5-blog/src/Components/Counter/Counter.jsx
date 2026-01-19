import React, { useState } from 'react'

const Counter = () => {
    const [angka, setAngka] = useState(0)
  return (
    <div>
        <p>{angka}</p>
      <button onClick={() => setAngka(angka - 1)}>Kurang</button>
      <button onClick={() => setAngka(angka + 1)}>Tambah</button>
    </div>
  )
}

export default Counter
