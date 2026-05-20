function PerfilCard({ foto, nome, profissao, bio }) {
  return (
    <article className="perfil-card">
      <img
        className="perfil-card__foto"
        src={foto || 'https://via.placeholder.com/150'}
        alt={nome}
      />

      <div className="perfil-card__conteudo">
        <h2 className="perfil-card__nome">{nome}</h2>
        <p className="perfil-card__profissao">{profissao}</p>
        <p className="perfil-card__bio">{bio}</p>
      </div>
    </article>
  )
}

export default PerfilCard
