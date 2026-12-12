import React, { useContext, useMemo, useState } from 'react'
import './FoodDisplay.css'
import FoodItem from '../FoodItem/FoodItem'
import { StoreContext } from '../../Context/StoreContext'
import { filterAndSortFood } from '../../utils/foodHelpers'

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext)
  const [searchText, setSearchText] = useState('')
  const [sortOrder, setSortOrder] = useState('default')

  // useMemo recalculates the list only when its inputs change.
  const visibleFoods = useMemo(() => {
    return filterAndSortFood(food_list, category, searchText, sortOrder)
  }, [food_list, category, searchText, sortOrder])

  return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>

      <div className='food-tools'>
        <input
          type='search'
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder='Search food by name...'
          aria-label='Search food by name'
        />
        <select
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
          aria-label='Sort food'
        >
          <option value='default'>Default order</option>
          <option value='low-high'>Price: Low to High</option>
          <option value='high-low'>Price: High to Low</option>
          <option value='name'>Name: A to Z</option>
        </select>
      </div>

      <p className='food-result-count'>{visibleFoods.length} food item(s) found</p>

      <div className='food-display-list'>
        {visibleFoods.map((item) => (
          <FoodItem
            key={item._id}
            image={item.image}
            name={item.name}
            desc={item.description}
            price={item.price}
            id={item._id}
          />
        ))}
      </div>

      {visibleFoods.length === 0 && (
        <p className='food-empty'>No food found. Try another search or category.</p>
      )}
    </div>
  )
}

export default FoodDisplay
