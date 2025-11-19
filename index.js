const dbURL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
const form = document.querySelector("form");
const result = document.getElementById("result");
const search = document.getElementById("search");

let meals = [];

const cleanText = (text) => {
  const steps = text
    .split(/\r?\n/)
    .map((line) => line.replace(/^\d+\.\t?/, "").trim());

  const html = `<ol>${steps.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  return html;
};

async function fetchMeals(param) {
  await fetch(dbURL + param)
    .then((res) => res.json())
    .then((data) => {
      meals = data.meals;
    })
    .catch((err) => console.log(err));
  console.log(meals);
}

const mealsDisplay = async (param) => {
  await fetchMeals(param);
  if (meals === null) {
    result.innerHTML = "<h2>Aucun résultat</h2>";
  } else {
    // meals.length = 12;
    result.innerHTML = meals
      .map((meal) => {
        let ingredients = [];

        for (i = 1; i < 21; i++) {
          if (meal[`strIngredient${i}`]) {
            let ingredient = meal[`strIngredient${i}`];
            let measure = meal[`strMeasure${i}`];
            ingredients.push(`<li>${ingredient} - ${measure}</li>`);
          }
        }

        return `
          <li class="card">
            <h2>${meal.strMeal}</h2>
            <p>${meal.strArea}</p>
            <div class="description">
              <div>
                <img src="${meal.strMealThumb}" alt="photo ${meal.strMeal}"/>
              </div>
              <div class="text ingredient-list">
                <ul>
                  ${ingredients.join("")}
                </ul>
              </div>
              <div class="text">
                <p>${cleanText(meal.strInstructions)}</p>  
              </div>
            </div>
            <button class="more">See More</button>
            <button class="less">See Less</button>
          </li>
      `;
      })
      .join("");
  }
};

// search.addEventListener("input", (e) => {
//   fetchMeals(e.target.value);
// });

mealsDisplay("");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  mealsDisplay(search.value);
});

// ///////////////////////////////////////////////////////////

result.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li || !result.contains(li)) return;

  if (e.target.classList.contains("more")) {
    li.classList.add("zoom");
  } else if (e.target.classList.contains("less")) {
    li.classList.remove("zoom");
  }
});
