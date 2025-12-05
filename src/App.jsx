import { useState } from 'react'

import './App.css'
import useFetch from '../hooks/useFeach';
import Header from '../components/Header';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment } from '../redux/counterSlice';

function App() {
  const api = useFetch("https://zartek-task.vercel.app/api/resto-cafe");
  const categories = api?.data?.[0]?.table_menu_list || [];
  console.log(categories);

  const [activeTab, setActiveTab] = useState(0);

  const dishes = categories[activeTab]?.category_dishes || [];

const qty = useSelector((state) => state.counter.items);
  const dispatch = useDispatch()
  




  return (
    <>
      <Header qty={qty} />
      <div>
        <div className="flex p-5  overflow-x-auto gap-6 px-4 border-b py-3 bg-white sticky top-14 z-2">
          {categories.map((cat, index) => (
            <button key={index} onClick={() => setActiveTab(index)} className={`pb-2 text-sm font-medium p-3  ${activeTab === index ? "border-b-2 border-red-600 text-red-600" : "text-gray-600 " }`} >{cat.menu_category} </button>
          ))}
        </div>
        {dishes.map((item) => (
          <div key={item.dish_id} className="flex justify-between items-start border-b py-4 p-10" >

            <div className="w-3/4 pr-4">
              <h5 className="text-lg font-semibold">{item.dish_name}</h5>

              <div className="flex justify-between text-sm text-gray-600 mt-1">
                <span>SAR {item.dish_price}</span>
                <span>{item.dish_calories} calories</span>
              </div>

              <p className="text-sm text-gray-500 mt-2">
                {item.dish_description}
              </p>
              {item.dish_Availability
                == true ? <div>
                <div className="flex items-center bg-green-600 text-white rounded w-40 mt-3">
                  <button onClick={() => dispatch(decrement(item.dish_id))} className="flex-1 py-1">-</button>

                  <span className="flex-1 text-center">{qty[item.dish_id] || 0}</span>

                  <button onClick={() => dispatch(increment(item.dish_id))} className="flex-1 py-1">+</button>
                </div>


              </div> :
                <h1 className='text-red-600'>Not Available</h1>}
              {item.addonCat && item.addonCat.length > 0
                && <p className="text-red-500 text-sm mt-2">
                  Customizations Available
                </p>}

            </div>
            <div className="w-1/4 flex justify-end">
              <img src={item.dish_image} alt={item.dish_name} className="w-24 h-24 object-cover rounded" />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
