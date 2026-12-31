const button = document.getElementById("showCalculater")
  button.addEventListener("click", =>{
    const unseenObjects = document.querySelectorAll(".unactive");
    unseenObjects.classList.toggle(unactive); //change the class so that it is seen, because in CSS("display: block") 
  });

export function calculateMaxCalories{
  const nodeList = document.getElementById("div").querySelectorAll("input"); //nodeList is similar to a Array but you can't use e.g. .push or .find
  const selectedGender = nodeList.querySelector('input[name="geschlecht"]:checked');
  const age = nodeList[0];
  const weight = nodeList[1];
  const length = nodeList[2];
  const selectedPAL = nodeList.querySelector('input[name="PAL"]:checked');
  const isSportSelected = nodeList.querySelector('input[name="sport"]:checked');
  
  if(selectedGender === "mann"){
    const basalMetabolism = 10*Number(weight)+6,25*Number(length)−5*Number(age)+5; //formula of Mifflin-St-Jeor
    const maxCalories = isSportSelected !== undefinded ? basalMetabolism*(Number(selectedPAL)?.id +0,3)
  }else if(selectedGender === "frau"){
    const basalMetabolism = 10*Number(weight)+6,25*Number(length)−5*Number(age)−161; 
  }
  
}
