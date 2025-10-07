import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './EditRecipe.css'

export default function EditRecipe() {
  const [recipeData, setRecipeData] = useState({  title: '',
  ingredients: '',
  instructions: '',
  time: '',
  category: '',
  file: null})
  const navigate = useNavigate()
 const{id}=useParams()

    useEffect(()=>{
        const getData=async()=>{
            await axios.get(`http://localhost:5000/recipe/${id}`)
            .then(response=>{
                let res=response.data
                setRecipeData({
                    title:res.title,
                    ingredients:res.ingredients.join(","),
                    instructions:res.instructions,
                    time:res.time
                })
            })
        }
        getData()
    },[])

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
    formData.append("category",recipeData.category)

    if (Array.isArray(recipeData.ingredients)) {
      recipeData.ingredients.forEach((ing, index) => {
        formData.append(`ingredients[${index}]`, ing)
      })
    }

    try {
      const res = await axios.put(`http://localhost:5000/recipe/${id}`, formData, {
        headers: {
         
          authorization: 'bearer ' + localStorage.getItem("token")
        }
      })
      console.log("Recipe added:", res.data)
      navigate("/myRecipe")
    } catch (err) {
      console.error(" Recipe Add Error:", err.response?.data || err.message)
    }
  }

  return (
    <div className="container">
      <form className='form' onSubmit={onHandleSubmit}>
        <div className="form-control">
          <label>Title</label>
          <input type="text" className='input' name="title" onChange={onHandleChange} value={recipeData.title} />
        </div>
        <div className="form-control">
          <label>Time</label>
          <input type="text" className='input' name="time" onChange={onHandleChange} value={recipeData.time}  />
        </div>
        <div className="form-control">
          <label>Ingredients</label>
          <textarea className='input-textarea' name="ingredients" onChange={onHandleChange} value={recipeData.ingredients} ></textarea>
        </div>
        <div className="form-control">
          <label>Instructions</label>
          <textarea className='input-textarea' name="instructions" onChange={onHandleChange} value={recipeData.instructions} ></textarea>
        </div>
        <div className='category'>
                  <label>Category</label>
  <select
    name="category"
    value={recipeData.category || ''}
  onChange={(e) => onHandleChange(e)}  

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
        <button type='submit'>Edit Recipe</button>
      </form>
    </div>
  )
}
