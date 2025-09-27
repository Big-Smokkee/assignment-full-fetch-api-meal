async function food() {
  // use updated country when fetching
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`
  );
  let obj = await response.json();
    let foods = obj.meals;
    // console.log(foods)
if (!foods) {
  container.innerHTML = `<h3>No meals found for "${country}"</h3>`;
  return;
}


  // clear old results
  container.innerHTML = "";

  for (let food of foods) {
    let div = document.createElement("div");
    let h2 = document.createElement("h2");
    let img = document.createElement("img");


    if (food.strMealThumb) {
      img.src = food.strMealThumb;
    }
    if (food.strMeal) {
      h2.textContent = food.strMeal;
    }

    div.appendChild(img);
    div.appendChild(h2);
    container.appendChild(div);
  }
}

let country = "";
let container = document.getElementById("mealscontainer");
let input = document.getElementById("search");
let button = document.getElementById("btn");

button.addEventListener("click", () => {
  country = input.value.trim();
  if (country) {
    food();
  }
});

document.addEventListener("keypress", (e) => {
  country = input.value.trim();
  if (e.key === "Enter" && country) {
    food();
  }
});