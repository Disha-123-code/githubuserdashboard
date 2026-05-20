import RepoCard from '../RepoCard'
import './index.css'

const RepoList = ({repos}) => {
  return (
    <div className="repo-section">
      <h2>Top Repositories</h2>

      <div className="repo-list">
        {repos.map(repo => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>
    </div>
  )
}

export default RepoList