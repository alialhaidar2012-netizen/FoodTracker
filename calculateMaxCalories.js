const button = document.getElementById("showCalculater")
  button.addEventListener("click", =>{
    const unseenObjects = document.querySelectorAll(".unactive");
    unseenObjects.classList.toggle(unactive); //change the class so that it is seen, because in CSS("display: block") 
  });

export let maxCalories = 0;

export function calculateMaxCalories(){
  const nodeList = document.getElementById("div").querySelectorAll("input"); //nodeList is similar to a Array but you can't use e.g. .push or .find
  const selectedGender = nodeList.querySelector('input[name="geschlecht"]:checked')?.id;
  const age = nodeList[0]?.value;
  const weight = nodeList[1]?.value;
  const length = nodeList[2].value;
  const selectedPAL = nodeList.querySelector('input[name="PAL"]:checked')?.id;
  const isSportSelected = nodeList.querySelector('input[name="sport"]:checked');
  
  if(selectedGender === "mann"){
    const basalMetabolism = 10*Number(weight)+6,25*Number(length)−5*Number(age)+5; //formula of Mifflin-St-Jeor
    maxCalories = isSportSelected !== undefinded ? basalMetabolism*(Number(selectedPAL)+0,3)
  }else if(selectedGender === "frau"){
    const basalMetabolism = 10*Number(weight)+6,25*Number(length)−5*Number(age)−161; 
    maxCalories = isSportSelected !== undefinded ? basalMetabolism*(Number(selectedPAL)+0,3) : basalMetabolism*Number(selectedPAL)
  }
  
}
