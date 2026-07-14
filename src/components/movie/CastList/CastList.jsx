export default function CastList({ cast = [] }) {
  if (!cast.length) {
    return null;
  }

  return (
    <div className="cast-list">
      {cast.map((member) => (
        <div key={member.id} className="cast-member">
          <img
            src={
              member.profile_path
                ? `https://image.tmdb.org/t/p/w200${member.profile_path}`
                : '/images/profile-placeholder.png'
            }
            alt={member.name}
          />

          <p>{member.name}</p>

          <p className="character">{member.character}</p>
        </div>
      ))}
    </div>
  );
}
