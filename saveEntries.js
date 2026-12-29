export function save(currentEntry){
  const calories = JSON.parse("currentEntry" || "[]");

  calories.push({
    calories,
    createdAt: Date.now()
  });
  localStorage.setItem("entry", JSON.stringify(calories));
}
