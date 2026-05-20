import './index.css'

const UserCard = ({userData}) => {
  return (
    <div className="user-card">
      <img
        src={userData.avatar_url}
        alt={userData.login}
        className="avatar"
      />

      <h2>{userData.name}</h2>

      <p>@{userData.login}</p>

      <p>{userData.bio}</p>

      <p>📍 {userData.location}</p>

      <div className="stats">
        <p>Followers: {userData.followers}</p>
        <p>Following: {userData.following}</p>
        <p>Repos: {userData.public_repos}</p>
      </div>

      <a
        href={userData.html_url}
        target="_blank"
        rel="noreferrer"
      >
        View Profile
      </a>
    </div>
  )
}

export default UserCard