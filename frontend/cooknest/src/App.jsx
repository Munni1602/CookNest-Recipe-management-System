import React, { Children } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from './pages/Home'
import MainNavigation from './components/MainNavigation'
import SearchPanel from './components/SearchPanel'
import axios from 'axios'
import AddFoodRecipe from './pages/AddFoodRecipe'
import RecipeItem from './components/RecipeItem'
import EditRecipe from './pages/EditRecipe'
import RecipeDetail from './pages/RecipeDetail';

const getAllRecipes = async () => {
  let allRecipes = []
  await axios.get('http://localhost:5000/recipe').then(res => {
    allRecipes = res.data
  })
  return allRecipes
}
const getMyRecipe = async () => {
  let user = JSON.parse(localStorage.getItem("user"))
  let allRecipes = await getAllRecipes()
  return allRecipes.filter(item => item.createdBy === user._id)
}

const getFavRecipes=()=>{
  return JSON.parse(localStorage.getItem("fav"))
}


const router = createBrowserRouter([
  {
    path: '/',
    element: <MainNavigation />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: getAllRecipes,
      },
      {
        path: 'myRecipe',
        element: <Home />,
        loader: getMyRecipe,
      },
      {
        path: 'favRecipe',
        element: <Home />,
        loader: getFavRecipes,
      },
      {
        path: 'recipe/:id', 
        element: <RecipeDetail />,
      },
      {
        path: 'addRecipe',
        element: <AddFoodRecipe />,
      },
      {
        path: 'editRecipe/:id',
        element: <EditRecipe />,
      },
    ],
  }
]);
export default function App() {
  return (
    <>
      <RouterProvider router={router} fallbackElement={<p>Loading...</p>} />

    </>
  )
}
