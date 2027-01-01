import {maxCalories} from './calculateMaxCalories.js';

export function getDay(currentEntry){
  const millisecond = new Date(timestamp);
  const second = millisecond / 1000;
  const minute = second/60;
  const hour = minute/60;
  const day = hour/60;

  getEatenCaloriesOfToday(currentEntry);
}

function getEatenCaloriesOfToday(currentEntry){  
  const raw = localStorage.getItem("allCalories"); 
  const data = JSON.parse(raw || "{}");
  const lastSavedDay = data.day;
  
  if(!data || lastSavedDay !== today){ //if you use FoodTracker the first time or you open it the first time today   
    localStorage.setItem("allCalories", JSON.stringify({
      day: JSON.stringify(today),
      calories: "0",
       protein: "0",
       carbohydrates: "0",
       sugar: "0",
       fat: "0",
       dietary_fibre: "0"
    }));
    addAndSave(currentEntry, today);
  }else{
    addAndSave(currentEntry, lastSavedDay);
  }
}
function addAndSave(currentEntry, day){
  const logger = document.getElementById("loggerOfAllCalories");
  let data = localStorage.getItem("allCalories");

  let newCalories = Number(currentEntry.calories) + Number(data.calories); //add it to the old sum
  let newProtein = Number(currentEntry.protein) + Number(data.protein); 
  let newCarbohydrates = Number(currentEntry.carbohydrates) + Number(data.carbohydrates);
  let newSugar = Number(currentEntry.sugar) + Number(data.sugar);
  let newFat = Number(currentEntry.fat) + Number(data.fat);
  let newDietaryFibre = Number(currentEntry.dietary_fibre) + Number(data.dietary_fibre);

  logger.innerHTML = ˋ                                 //show it to the user
  Kalorien: ${newCalories} von maximal ${maxCalories} Kalorien täglich
  Proteine: ${newProtein}
  Kohlenhydrate: ${newCarbohydrates}
  Zucker: ${newSugar}
  Fett: ${newFat}
  Ballaststoffe: ${newDietaryFibre}
  ˋ;

  localStorage.setItem("allCalories", JSON.stringify({
    day: JSON.stringify(day),
    calories: JSON.stringify(newCalories),
    protein: JSON.stringify(newProtein),
    carbohydrates: JSON.stringify(newCarbohydrates),
    sugar: JSON.stringify(newSugar),
    fat: JSON.stringify(newFat),
    dietary_fibre: JSON.stringify(newDietaryFibre)
  }));
}
