export function getEatenCaloriesOfToday(){
  const today = toLocalDayKey(Date.now()); //e.g. 2026-12-30
  
  const raw = localStorage.getItem("allCalories"); 
  
  const data = JSON.parse(raw);
  const lastSavedDay = data.day;
  
  if(lastSavedDay === today || !lastSavedDay){ //if you use FoodTracker the first time or you open it the first time today 
    
  }else{
    localStorage.removeItem("lastSavedDay");
    localStorage.setItem("allCalories", "{
       day: "JSON.stringify(today)",
       eatenCalories: "0"
    }");
  }
}
