const Recipes=require("../models/recipe")
const multer  = require('multer')

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/images')
  },
  filename: function (req, file, cb) {
    const filename= Date.now() + '-' + file.fieldname
    cb(null,filename)
  }
})

const upload = multer({ storage: storage })




const getRecipes = async (req, res) => {
  try {
    const { category, search } = req.query;

    let query = {};

    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    if (category && category !== '') {
      query.category = category;
    }

    const recipes = await Recipes.find(query);
    res.json(recipes);
    
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const recipe = await Recipes.findById(id);

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    res.status(200).json(recipe);
  } catch (err) {
    console.error("Error in getRecipe:", err);
    res.status(500).json({ message: "Server error" });
  }
};

const addRecipe = async (req, res) => {
    console.log(" req.user:",! req.user)
    const { title, ingredients, instructions, time, category  } = req.body;

    if (!title || !ingredients || !instructions || !time ||category ) {

       res.json({ message: "All fields are required" });
    }
   console.log("User ID:", req.user.id);
    const newRecipe = await Recipes.create({
      title,
      ingredients,
      instructions,
         category,
         
      time,coverImage:req.file?.filename,
      createdBy: req.user.id
    });
       return res.json(newRecipe);
  }
  
  

const editRecipe=async(req,res)=>{
   const{title,ingredients,instructions,time, category}=req.body
    let recipe=await Recipes.findById(req.params.id)
    try {
        if(recipe){
          let coverImage=req.file?.filename ?req.file?.filename: recipe.coverImage
        await Recipes.findByIdAndUpdate(req.params.id,{...req.body,coverImage},{new:true})
        res.json({title,ingredients,instructions,time,category})
    }
    } catch (error) {
        return res.status(404).json({message:"error"})
    }
}

const deleteRecipe = async (req, res) => {
  try {
    await Recipes.deleteOne({_id:req.params.id})
    res.json({status:"ok"})
  } catch (err) {
    return res.status(400).json({message:"error"})
  }
}


module.exports={getRecipes,getRecipe,addRecipe,editRecipe,deleteRecipe,upload}