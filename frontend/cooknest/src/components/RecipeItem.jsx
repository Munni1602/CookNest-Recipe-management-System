import React, { useEffect, useState } from 'react';
import { BsFillStopwatchFill } from "react-icons/bs";
import { FaHeart } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';
import "./RecipeItem.css";

export default function RecipeItem({ recipes }) {
  const [allRecipes, setAllRecipes] = useState([]);
  const [isFavRecipe, setIsFavRecipe] = useState(false);
  const navigate = useNavigate();
  const path = window.location.pathname;

  const user = JSON.parse(localStorage.getItem("user"));
useEffect(() => {
  if (path === "/myRecipe") {
    if (user) {
      const userRecipes = recipes.filter(recipe => recipe.createdBy === user._id);
      setAllRecipes(userRecipes);
    } else {
      setAllRecipes([]);
    }
  } else if (path === "/favRecipe") {
    if (user) {
      const favKey = `fav_${user._id}`;
      const favItems = JSON.parse(localStorage.getItem(favKey)) ?? [];
      setAllRecipes(favItems);
    } else {
      setAllRecipes([]);
    }
  } else {
    // Home page / default page => सगळ्यांना दिसणार
    setAllRecipes(recipes);
  }
}, [recipes, path, isFavRecipe]);


  const onDelete = async (id) => {
    await axios.delete(`http://localhost:5000/recipe/${id}`);
    setAllRecipes(prev => prev.filter(recipe => recipe._id !== id));

    const favKey = `fav_${user._id}`;
    let favItems = JSON.parse(localStorage.getItem(favKey)) ?? [];
    favItems = favItems.filter(recipe => recipe._id !== id);
    localStorage.setItem(favKey, JSON.stringify(favItems));
  };

  const favRecipe = (item) => {
    const favKey = `fav_${user._id}`;
    let favItems = JSON.parse(localStorage.getItem(favKey)) ?? [];

    const alreadyLiked = favItems.some(recipe => recipe._id === item._id);
    if (alreadyLiked) {
      favItems = favItems.filter(recipe => recipe._id !== item._id);
    } else {
      favItems.push(item);
    }

    localStorage.setItem(favKey, JSON.stringify(favItems));
    setIsFavRecipe(prev => !prev);
  };

  return (
    <div className="card-container">
      {allRecipes.length === 0 ? (
        <p>No recipes found.</p>
      ) : (
        allRecipes.map((item, index) => {
          const favKey = `fav_${user?._id}`;
          const favItems = JSON.parse(localStorage.getItem(favKey)) ?? [];
          const isFav = favItems.some(recipe => recipe._id === item._id);

          return (
            <div key={index} className="card" onClick={() => navigate(`/recipe/${item._id}`)}>
              <img src={`http://localhost:5000/images/${item.coverImage}`} width='120px' height='100px' alt="cover" />
              <div className="card-body">
                <div className="title">{item.title}</div>
                <div className="icons">
                  <div className="timer" onClick={(e) => e.stopPropagation()}>
                    <BsFillStopwatchFill /> {item.time}
                  </div>

                  {path !== "/myRecipe" ? (
                    <FaHeart
                      onClick={(e) => {
                        e.stopPropagation();
                        favRecipe(item);
                      }}
                      style={{ color: isFav ? "red" : "" }}
                    />
                  ) : (
                    <div className="action">
                      <Link to={`/editRecipe/${item._id}`} className="editIcon" onClick={(e) => e.stopPropagation()}>
                        <FaEdit />
                      </Link>
                      <MdDelete
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(item._id);
                        }}
                        className="deleteIcon"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}