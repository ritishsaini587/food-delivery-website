import test from 'node:test'
import assert from 'node:assert/strict'
import { filterAndSortFood } from '../src/utils/foodHelpers.js'

const foods = [
  { _id: '1', name: 'Veg Burger', category: 'Burger', price: 120 },
  { _id: '2', name: 'Cheese Pizza', category: 'Pizza', price: 250 },
  { _id: '3', name: 'Paneer Burger', category: 'Burger', price: 180 },
]

test('filters food by category', () => {
  const result = filterAndSortFood(foods, 'Burger', '', 'default')
  assert.deepEqual(result.map((food) => food.name), ['Veg Burger', 'Paneer Burger'])
})

test('search ignores letter case and extra spaces', () => {
  const result = filterAndSortFood(foods, 'All', '  PIZZA ', 'default')
  assert.deepEqual(result.map((food) => food.name), ['Cheese Pizza'])
})

test('sorts food by price from low to high', () => {
  const result = filterAndSortFood(foods, 'All', '', 'low-high')
  assert.deepEqual(result.map((food) => food.price), [120, 180, 250])
})

test('returns an empty list when no item matches', () => {
  assert.equal(filterAndSortFood(foods, 'All', 'sushi', 'default').length, 0)
})
