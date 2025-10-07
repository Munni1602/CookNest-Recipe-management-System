import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import './RecipeDetail.css';

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/recipe/${id}`)
   	.then((res) => { console.log(res.data); setRecipe(res.data); })
      .catch((err) => console.log(err));
  }, [id]);

  if (!recipe) return <p>Loading...</p>;

  return (
    <div className="recipe-detail">
      <h2>{recipe.title}</h2>
      <img src={`http://localhost:5000/images/${recipe.coverImage}`} alt={recipe.title} style={{ width: '100%', maxWidth: '300px', height: '60%' }} />
         <p><strong>Time:</strong> {recipe.time}</p>
 <h4> 📄Ingredients</h4>
<ul className="ingredients-list">
  {recipe.ingredients[0].split("\n").map((item, index) => (
    <li key={index}> {item.trim()}</li>
  ))}
</ul>


      <h4>👨‍🍳 Instructions</h4>
      <ol className="instructions-list">
        {recipe.instructions
          .split('\n')
          .filter(step => step.trim() !== '')
          .map((step, index) => (
            <li key={index}>{step.trim()}</li>
          ))}
      </ol>
   
    </div>
  );
};

export default RecipeDetail;
