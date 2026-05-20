import './index.css'

const RepoCard = ({repo}) => {
  return (
    <div className="repo-card">
      <h3>{repo.name}</h3>

      <p>{repo.description}</p>

      <p>⭐ {repo.stargazers_count}</p>

      <p>{repo.language}</p>

      <a
        href={repo.html_url}
        target="_blank"
        rel="noreferrer"
      >
        View Repository
      </a>
    </div>
  )
}

export default RepoCard