const express = require("express");
const { getRecipes,getRecipe,addRecipe,editRecipe,deleteRecipe,upload} = require("../controller/recipe");
const verifyToken = require("../middleware/auth");
const router = express.Router();


router.get("/",getRecipes) //GET all RECIPES
router.get("/:id",getRecipe)  //GET recipe by id
router.post("/",verifyToken,upload.single('file'),addRecipe) //add recipe
router.put("/:id",upload.single('file'),editRecipe) //edit recipe
router.delete("/:id",deleteRecipe) //delete recipe

module.exports= router;
