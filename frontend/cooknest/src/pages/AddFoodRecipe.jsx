import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AddFoodRecipe.css';



export default function AddFoodRecipe() {
  const [recipeData, setRecipeData] = useState({})
  const navigate = useNavigate()

  const [form, setForm] = useState({
  title: '',
  ingredients: [],
  instructions: '',
  time: '',
  category: '', 

});

  const onHandleChange = (e) => {
    const { name, value, files } = e.target
    const val = name === "ingredients"
      ? value.split(",")
      : name === "file"
      ? files[0]
      : value

    setRecipeData((prev) => ({ ...prev, [name]: val }))
  }

  const onHandleSubmit = async (e) => {
    e.preventDefault()


    const formData = new FormData()
    formData.append("title", recipeData.title)
    formData.append("time", recipeData.time)
    formData.append("instructions", recipeData.instructions)
    formData.append("file", recipeData.file)
    formData.append('category', form.category);

    if (Array.isArray(recipeData.ingredients)) {
      recipeData.ingredients.forEach((ing, index) => {
        formData.append(`ingredients[${index}]`, ing)
      })
    }

    try {
      const res = await axios.post("http://localhost:5000/recipe", formData, {
        headers: {
        
          authorization: 'bearer ' + localStorage.getItem("token")
        }
      })
      console.log("Recipe added:", res.data)
      navigate("/")
    } catch (err) {
      console.error(" Recipe Add Error:", err.response?.data || err.message)
    }
  }

  return (
    <div className="container">
      <form className='form' onSubmit={onHandleSubmit}>
        <div className="form-control">
          <label>Title</label>
          <input type="text" className='input' name="title" onChange={onHandleChange} />
        </div>
        <div className="form-control">
          <label>Time</label>
          <input type="text" className='input' name="time" onChange={onHandleChange} />
        </div>
        <div className="form-control">
          <label>Ingredients</label>
          <textarea className='input-textarea' name="ingredients" onChange={onHandleChange}></textarea>
        </div>
        <div className="form-control">
          <label>Instructions</label>
          <textarea className='input-textarea' name="instructions" onChange={onHandleChange}></textarea>
        </div>
        <div className='categories'>
           <label>Category</label>
          <select
  name="category"
  value={form.category}
  onChange={(e) => setForm({ ...form, category: e.target.value })}
>
  <option value="">Select Category</option>
  <option value="Veg">Veg</option>
  <option value="Non-Veg">Non-Veg</option>
  <option value="Desserts">Desserts</option>
  <option value="Snacks">Snacks</option>
  <option value="Festival-Recipe">Festival-Recipe</option>
  <option value="Drinks">Drinks</option>
</select>

          </div>
        <div className="form-control">
          <label>Recipe Image</label>
          <input type="file" className='input' name="file" onChange={onHandleChange} />
        </div>
        <button type='submit'>Add Recipe</button>
      </form>
    </div>
  )
}
