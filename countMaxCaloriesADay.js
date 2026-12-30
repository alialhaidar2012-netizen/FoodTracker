export function getEatenCaloriesOfToday(currentEntry){
  const today = toLocalDayKey(Date.now()); //e.g. 2026-12-30
  
  const raw = localStorage.getItem("allCalories"); 
  const data = JSON.parse(raw || "{}");
  const lastSavedDay = data.day;
  
  if(!data || lastSavedDay !== today){ //if you use FoodTracker the first time or you open it the first time today   
    localStorage.setItem("allCalories", "{
      day: "JSON.stringify(today)",
      calories: "0",
       protein: "0",
       carbohydrates: "0",
       sugar: "0",
       fat: "0",
       dietary_fibre: "0"
    }");
    add(currentEntry);
  }else{
    add(currentEntry);
  }
}
function add(currentEntry){
  let data = localStorage.getItem("allCalories");

  let newCalories = Number(currentEntry.calories) + Number(data.calories);
  let newProtein = Number(currentEntry.protein) + Number(data.protein); 
  let newCarbohydrates = Number(currentEntry.carbohydrates) + Number(data.carbohydrates);
  let newSugar = Number(currentEntry.sugar) + Number(data.sugar);
  let newFat = Number(currentEntry.fat) + Number(data.fat);
  let newDietaryFibre = Number(currentEntry.dietary_fibre) + Number(data.dietary_fibre);
}
