import React, { useCallback, useEffect, useState } from 'react'
import './LiveRecipes.css'

// This public API is used to show live recipe inspiration.
const API_URL = 'https://dummyjson.com/recipes?limit=6&select=name,image,cuisine,rating'

const LiveRecipes = () => {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadRecipes = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(API_URL)
      if (!response.ok) {
        throw new Error('Unable to load recipes. Please try again.')
      }
      const data = await response.json()
      setRecipes(data.recipes || [])
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadRecipes()
  }, [loadRecipes])

  return (
    <section className='live-recipes'>
      <div className='live-recipes-heading'>
        <div>
          <h2>Fresh Recipe Inspiration</h2>
          <p>Ideas fetched live from a public recipes API.</p>
        </div>
        <button type='button' onClick={loadRecipes} disabled={loading}>
          {loading ? 'Loading...' : 'Refresh'}
        </button>
      </div>

      {loading && <p className='api-message'>Loading recipes...</p>}
      {!loading && error && (
        <div className='api-error' role='alert'>
          <p>{error}</p>
          <button type='button' onClick={loadRecipes}>Try again</button>
        </div>
      )}
      {!loading && !error && recipes.length === 0 && (
        <p className='api-message'>No recipes are available right now.</p>
      )}

      {!loading && !error && recipes.length > 0 && (
        <div className='live-recipes-grid'>
          {recipes.map((recipe) => (
            <article className='live-recipe-card' key={recipe.id}>
              <img src={recipe.image} alt={recipe.name} loading='lazy' />
              <div>
                <h3>{recipe.name}</h3>
                <p>{recipe.cuisine || 'Chef special'} · ⭐ {recipe.rating || 'New'}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default LiveRecipes
