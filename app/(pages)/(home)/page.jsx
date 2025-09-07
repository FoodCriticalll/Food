"use client";

import { fetchRecipes } from "@/app/redux/features/recipeSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function RecipesPage() {
  const dispatch = useDispatch();
  const {
    items: recipes,
    status,
    error,
  } = useSelector((state) => state.recipes);

  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  if (status === "loading") return <p>Loading...</p>;
  if (status === "failed") return <p>Error: {error}</p>;

  return (
    <div>
      {recipes.map((recipe) => (
        <div key={recipe.id} className="border p-4 mb-4">
          <h2>{recipe.title}</h2>
          <p>{recipe.description}</p>
          <p>Category: {recipe.category?.name}</p>
          <p>Cuisine: {recipe.cuisine?.name}</p>
          <p>
            Varieties:{" "}
            {recipe.recipeVarieties.map((rv) => rv.variety.name).join(", ")}
          </p>
          {recipe.images.length > 0 &&
            recipe.images.map((img, idx) => (
              <img key={idx} src={img} alt={recipe.title} className="w-32" />
            ))}
          {recipe.videoUrl && (
            <iframe
              src={recipe.videoUrl}
              title={recipe.title}
              width="320"
              height="180"
            />
          )}
        </div>
      ))}
    </div>
  );
}
