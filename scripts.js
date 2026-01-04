const recipeList = document.getElementById("recipeList");

function addRecipe() {
  const title = document.getElementById("title").value;
  const ingredients = document.getElementById("ingredients").value;
  const steps = document.getElementById("steps").value;

  if (!title || !ingredients || !steps) {
    alert("Please fill all fields");
    return;
  }

  const recipeCard = document.createElement("div");
  recipeCard.className = "recipe-card";

  recipeCard.innerHTML = `
    <h3>${title}</h3>
    <p><strong>Ingredients:</strong></p>
    <ul>
      ${ingredients.split(",").map(item => `<li>${item}</li>`).join("")}
    </ul>
    <p><strong>Steps:</strong></p>
    <p>${steps}</p>
  `;

  recipeList.appendChild(recipeCard);

  document.getElementById("title").value = "";
  document.getElementById("ingredients").value = "";
  document.getElementById("steps").value = "";
}
