import React, { useEffect, useState } from 'react'
import './List.css'
import { currency } from '../../assets/assets'
import { toast } from 'react-toastify';
import { getFoodList, removeFoodItem } from '../../utils/foodStore';

const List = () => {

  const [list, setList] = useState([]);

  const fetchList = () => {
    setList(getFoodList());
  }

  const removeFood = (foodId) => {
    removeFoodItem(foodId);
    fetchList();
    toast.success("Item removed");
  }

  useEffect(() => {
    fetchList();
  }, [])

  return (
    <div className='list add flex-col'>
      <p>All Foods List</p>
      <div className='list-table'>
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {list.length === 0 && <p>No items yet. Add one from the "Add Items" page.</p>}
        {list.map((item, index) => {
          return (
            <div key={index} className='list-table-format'>
              <img src={item.image} alt="" />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>{currency}{item.price}</p>
              <p className='cursor' onClick={() => removeFood(item._id)}>x</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default List
