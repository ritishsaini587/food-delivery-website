// Keeps search, category filtering and sorting in one easy-to-test function.
export function filterAndSortFood(foodList, category, searchText, sortOrder) {
  const search = searchText.trim().toLowerCase()

  const result = foodList.filter((food) => {
    const matchesCategory = category === 'All' || category === food.category
    const matchesSearch = food.name.toLowerCase().includes(search)
    return matchesCategory && matchesSearch
  })

  if (sortOrder === 'low-high') {
    result.sort((a, b) => a.price - b.price)
  } else if (sortOrder === 'high-low') {
    result.sort((a, b) => b.price - a.price)
  } else if (sortOrder === 'name') {
    result.sort((a, b) => a.name.localeCompare(b.name))
  }

  return result
}
