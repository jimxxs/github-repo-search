import React, { useState } from 'react';
import './App.css';

/**
 * Main App component for GitHub Repository Search
 * Handles search functionality, pagination, and error states
 */
function App() {
  // State management using React hooks
  const [query, setQuery] = useState('');           // Search input value
  const [repos, setRepos] = useState([]);           // Array of repository results
  const [loading, setLoading] = useState(false);    // Loading state for API calls
  const [error, setError] = useState('');           // Error message display
  const [page, setPage] = useState(1);              // Current page number
  const [totalCount, setTotalCount] = useState(0);  // Total repositories found

  /**
   * Fetches repositories from GitHub API
   * @param {string} searchQuery - The search term
   * @param {number} pageNum - Page number for pagination (default: 1)
   */
  const searchRepos = async (searchQuery, pageNum = 1) => {
    // Validate input - don't search if query is empty
    if (!searchQuery.trim()) return;
    
    // Set loading state and clear previous errors
    setLoading(true);
    setError('');
    
    try {
      // Make API call to GitHub Search API
      // encodeURIComponent ensures special characters are properly encoded
      const response = await fetch(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(searchQuery)}&page=${pageNum}&per_page=10`
      );
      
      // Check if API request was successful
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }
      
      // Parse JSON response
      const data = await response.json();
      
      // Update state with results
      setRepos(data.items || []);           // Repository array
      setTotalCount(data.total_count || 0); // Total count for pagination
    } catch (err) {
      // Handle errors (network issues, API limits, etc.)
      setError(err.message);
      setRepos([]);  // Clear previous results on error
    } finally {
      // Always stop loading regardless of success/failure
      setLoading(false);
    }
  };

  /**
   * Handles form submission for search
   * @param {Event} e - Form submit event
   */
  const handleSearch = (e) => {
    e.preventDefault();  // Prevent page reload
    setPage(1);          // Reset to first page for new search
    searchRepos(query, 1);
  };

  /**
   * Handles pagination navigation
   * @param {number} newPage - Target page number
   */
  const handlePageChange = (newPage) => {
    setPage(newPage);
    searchRepos(query, newPage);  // Fetch results for new page
  };

  // Calculate total pages for pagination (10 results per page)
  const totalPages = Math.ceil(totalCount / 10);

  // Helper function to get language color
  const getLanguageColor = (language) => {
    const colors = {
      JavaScript: '#f1e05a',
      Python: '#3572A5',
      Java: '#b07219',
      TypeScript: '#2b7489',
      C: '#555555',
      'C++': '#f34b7d',
      'C#': '#239120',
      PHP: '#4F5D95',
      Ruby: '#701516',
      Go: '#00ADD8',
      Rust: '#dea584',
      Swift: '#ffac45',
      Kotlin: '#F18E33',
      Dart: '#00B4AB'
    };
    return colors[language] || '#586069';
  };

  return (
    <div className="app">
      {/* Header section */}
      <header>
        <h1>GitHub Repository Search</h1>
      </header>
      
      {/* Search container */}
      <div className="search-container">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search repositories..."
            className="search-input"
          />
          <button type="submit" disabled={loading} className="btn btn-primary">
            {loading ? (
              <>
                <span>Searching...</span>
              </>
            ) : (
              <>
                <span></span>
                <span>Search</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Error message display */}
      {error && (
        <div className="error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="loading">
          Searching repositories...
        </div>
      )}

      {/* Results section */}
      {repos.length > 0 && (
        <div className="results">
          {/* Results header */}
          <div className="results-header">
            <p className="results-count">
              {totalCount.toLocaleString()} repository results
            </p>
          </div>
          
          {/* Repository list */}
          <div className="repo-list">
            {repos.map((repo) => (
              <div key={repo.id} className="repo-item">
                <div className="repo-header">
                  <h3 className="repo-title">
                    <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                      {repo.full_name}
                    </a>
                  </h3>
                  <span className="repo-visibility">
                    {repo.private ? 'Private' : 'Public'}
                  </span>
                </div>
                
                {repo.description && (
                  <p className="repo-description">{repo.description}</p>
                )}
                
                <div className="repo-meta">
                  {repo.language && (
                    <div className="repo-stat">
                      <span 
                        className="language-color" 
                        style={{ backgroundColor: getLanguageColor(repo.language) }}
                      ></span>
                      <span>{repo.language}</span>
                    </div>
                  )}
                  <div className="repo-stat">
                    <span>⭐</span>
                    <span>{repo.stargazers_count.toLocaleString()}</span>
                  </div>
                  <div className="repo-stat">
                    <span>🍴</span>
                    <span>{repo.forks_count.toLocaleString()}</span>
                  </div>
                  {repo.license && (
                    <div className="repo-stat">
                      <span>⚖️</span>
                      <span>{repo.license.name}</span>
                    </div>
                  )}
                  <div className="repo-stat">
                    <span>📅</span>
                    <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination controls */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
                className="btn btn-secondary"
              >
                ← Previous
              </button>
              <span className="pagination-info">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(page + 1)}
                disabled={page === totalPages}
                className="btn btn-secondary"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Empty state when no results and not loading */}
      {!loading && repos.length === 0 && query && !error && (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3>No repositories found</h3>
          <p>Try adjusting your search terms or check for typos.</p>
        </div>
      )}
    </div>
  );
}

// Export component for use in index.js
export default App;