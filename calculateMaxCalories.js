const button = document.getElementById("showCalculator");
  button.addEventListener("click", ()=>{
    const calculator = document.getElementById("calculator");
    calculator.classList.toggle("unactive"); //change the class so that it is seen, because in CSS("display: block") 
  });

const calculateBtn = document.getElementById("calculate");
  calculateBtn.addEventListener("click", ()=>{
    calculateMaxCalories();
  });

export let maxCalories = 0;
const logger = document.getElementById("loggerOfAllCalories");
//const raw = localStorage.getItem("allCalories");
//const allCalories = JSON.parse(raw || "{}");

export function calculateMaxCalories(){
  const calculator = document.getElementById("calculator");
  const selectedGender = calculator.querySelector('input[name="geschlecht"]:checked')?.id;
  const age = document.getElementById("age").value;
  const weight = document.getElementById("weight").value;
  const length = document.getElementById("length").value;
  const selectedPAL = calculator.querySelector('input[name="PAL"]:checked')?.value;
  const isSportSelected = calculator.querySelector('input[name="sport"]:checked');
  
  if(selectedGender === "mann"){
    const basalMetabolism = 10*Number(weight)+6.25*Number(length)-5*Number(age)+5; //formula of Mifflin-St-Jeor
    maxCalories = isSportSelected !== null ? basalMetabolism*(Number(selectedPAL)+0.3) : basalMetabolism*Number(selectedPAL);
    localStorage.setItem("maxCalories", JSON.stringify(maxCalories));
    //logger.innerHTML = `Du hast von maximal ${maxCalories} bereits ${allCalories.calories} verzehrt`;
  }else if(selectedGender === "frau"){
    const basalMetabolism = 10*Number(weight)+6.25*Number(length)-5*Number(age)-161; 
    maxCalories = isSportSelected !== null ? basalMetabolism*(Number(selectedPAL)+0.3) : basalMetabolism*Number(selectedPAL);
    localStorage.setItem("maxCalories", JSON.stringify(maxCalories));
    //logger.innerHTML = `Du hast von maximal ${maxCalories} bereits ${allCalories.calories}`;
  }
}
