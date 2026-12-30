export function getEatenCaloriesOfToday(currentEntry){
  const today = toLocalDayKey(Date.now()); //e.g. 2026-12-30
  
  const raw = localStorage.getItem("allCalories"); 
  const data = JSON.parse(raw);
  const lastSavedDay = data.day;
  
  if(lastSavedDay !== today || !lastSavedDay){ //if you use FoodTracker the first time or you open it the first time today   
    localStorage.removeItem("lastSavedDay");
    localStorage.setItem("allCalories", "{
      day: "JSON.stringify(today)",
      calories: "0",
       protein: "0",
       carbohydrates: "0",
       sugar: "0",
       fat: "0",
       dietary-fibre: "0"
    }");
    add(currentEntry);
  }

function add(currentEntry){
  
  
}
