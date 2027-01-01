import {maxCalories} from './calculateMaxCalories.js';

export function getDay(currentEntry){
  const milliseconds = new Date();
  const year = milliseconds.getFullYear();
  const month = String(milliseconds.getMonth()+1).padStart(2, "0"); //add one because it counts like a array thats why it starts with 0
  const date = String(milliseconds.getDate()).padStart(2, "0"); // padStart makes it get two letters  e.g. 1=> 01

  const fullDate = `${year}-${month}-${date}`; //e.g. 2027-01-01
  getEatenCaloriesOfToday(currentEntry, fullDate);
}

function getEatenCaloriesOfToday(currentEntry, today){  
  const raw = localStorage.getItem("allCalories"); 
  const data = JSON.parse(raw || "{}");
  const lastSavedDay = data.day;
  
  if(!data || lastSavedDay !== today){ //if you use FoodTracker the first time or you open it the first time today   
    localStorage.setItem("allCalories", JSON.stringify({
      day: today,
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
  let data = JSON.parse(localStorage.getItem("allCalories") || "{}");

  let newCalories = Number(currentEntry.calories) + Number(data.calories); //add it to the old sum
  let newProtein = Number(currentEntry.protein) + Number(data.protein); 
  let newCarbohydrates = Number(currentEntry.carbohydrates) + Number(data.carbohydrates);
  let newSugar = Number(currentEntry.sugar) + Number(data.sugar);
  let newFat = Number(currentEntry.fat) + Number(data.fat);
  let newDietaryFibre = Number(currentEntry.dietary_fibre) + Number(data.dietary_fibre); 

  localStorage.setItem("allCalories", JSON.stringify({
    day: day,
    calories: newCalories,
    protein: newProtein,
    carbohydrates: newCarbohydrates,
    sugar: newSugar,
    fat: newFat,
    dietary_fibre: newDietaryFibre
  }));

  logTheCalories(newCalories, newProtein, newCarbohydrates, newSugar, newFat, newDietaryFibre);
}

function logTheCalories(newCalories, newProtein, newCarbohydrates, newSugar, newFat, newDietaryFibre){
logger.innerHTML = `                                
  Kalorien: ${newCalories} von maximal ${maxCalories} Kalorien täglich
  Proteine: ${newProtein}g
  Kohlenhydrate: ${newCarbohydrates}g
  Zucker: ${newSugar}g
  Fett: ${newFat}g
  Ballaststoffe: ${newDietaryFibre}g
  `;
}
