const BAJADA = 'Chromatic Museum'

function Logo() {
  return (
    <div className="marca">
      <h1 className="logo">
        Chro<i>m</i>us
      </h1>
      <p className="bajada" role="img" aria-label={BAJADA}>
        {BAJADA.split('').map((letra, indice) => (
          <span key={indice}>{letra}</span>
        ))}
      </p>
    </div>
  )
}

export default Logo