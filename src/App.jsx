import {useState} from 'react'

import SearchBar from './components/SearchBar'
import UserCard from './components/UserCard'
import RepoList from './components/RepoList'

import './App.css'

const App = () => {
  const [username, setUsername] = useState('')
  const [userData, setUserData] = useState(null)
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchGitHubData = async () => {
    if (username.trim() === '') {
      setError('Please enter a username')
      return
    }

    setLoading(true)
    setError('')
    setUserData(null)

    try {
      const userResponse = await fetch(
        `https://api.github.com/users/${username}`,
      )

      if (userResponse.status === 404) {
        throw new Error('User not found')
      }

      if (userResponse.status === 403) {
        throw new Error('API rate limit exceeded')
      }

      const user = await userResponse.json()

      const repoResponse = await fetch(
        `https://api.github.com/users/${username}/repos`,
      )

      const repoData = await repoResponse.json()

      const sortedRepos = repoData
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 5)

      setUserData(user)
      setRepos(sortedRepos)
    } catch (err) {
      setError(err.message || 'Something went wrong')
    }

    setLoading(false)
  }

  return (
    <div className="app-container">

      <div className="top-section">
        <h1 className="main-heading">
          GitHub User Search Dashboard
        </h1>

        <p className="sub-heading">
          Search GitHub profiles and top repositories
        </p>
      </div>

      <div className="search-wrapper">
        <SearchBar
          username={username}
          setUsername={setUsername}
          onSearch={fetchGitHubData}
        />
      </div>

      {loading && (
        <p className="status">
          Loading...
        </p>
      )}

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      {userData && (
        <>
          <UserCard userData={userData} />
          <RepoList repos={repos} />
        </>
      )}

    </div>
  )
}

export default App