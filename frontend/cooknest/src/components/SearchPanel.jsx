import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from './Modal'
import InputForm from './InputForm'
import './SearchPanel.css'
import './InputForm.css'
import RecipeItem from './RecipeItem'
import { BsSearchHeart } from "react-icons/bs"

const categories = [
  'All Recipes', 'Desserts', 'Non-Veg', 'Veg', 'Snacks', 'Festival-Recipe', 'Drinks'
]

export default function SearchPanel({ externalRecipes = null }) {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)

  const [selectedCategory, setSelectedCategory] = useState('All Recipes')
  const [searchTerm, setSearchTerm] = useState('')
  const [recipes, setRecipes] = useState(externalRecipes ?? [])

  const addRecipe = () => {
    const token = localStorage.getItem("token")
    if (token) navigate("/addRecipe")
    else setIsOpen(true)
  }

const fetchRecipes = async (category, search) => {
  const res = await axios.get('http://localhost:5000/recipe', {
    params: {
      category: category !== 'All Recipes' ? category : '',
      search: search
    }
  })
  setRecipes(res.data)
}
useEffect(() => {
  if (externalRecipes && externalRecipes.length > 0) {
 
    let filtered = externalRecipes;

    if (selectedCategory !== 'All Recipes') {
      filtered = filtered.filter(recipe => recipe.category === selectedCategory);
    }

    if (searchTerm.trim()) {
      filtered = filtered.filter(recipe =>
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setRecipes(filtered);
  } else {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/recipe', {
          params: {
            category: selectedCategory !== 'All Recipes' ? selectedCategory : '',
            search: searchTerm
          }
        });
        setRecipes(res.data);
      } catch (err) {
        console.error("Recipe fetch error:", err);
        setRecipes([]); 
      }
    };

    fetchData();
  }
}, [externalRecipes, selectedCategory, searchTerm]);


  return (
    <div className="search-panel-container">
      <div className="header-section-row">
        <button className="share-button" onClick={addRecipe}>Share Your Recipe</button>
      </div>

      <div className="search-input-container">
        <input
          type="text"
          placeholder="Search recipes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-box"
        />
        <BsSearchHeart className="search-icon" onClick={fetchRecipes} />
      </div>

      <div className="category-buttons">
        {categories.map((category, index) => (
          <button
            key={index}
            className={`category-button ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {isOpen && (
        <Modal closeModal={() => setIsOpen(false)}>
          <InputForm setIsOpen={() => setIsOpen(false)} />
        </Modal>
      )}

      <div className="search-recipe-results">
        <RecipeItem recipes={recipes} />
      </div>
    </div>
  )
}
