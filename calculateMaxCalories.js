const button = document.getElementById("showCalculater")
  button.addEventListener("click", =>{
    const unseenObjects = document.querySelectorAll(".unactive");
    unseenObjects.classList.toggle(unactive); //change the class so that it is seen, because in CSS("display: block") 
  });

const nodeList = document.getElementById("div").querySelectorAll("input"); //nodeList is similar to a Array but you can't use e.g. .push or .find
const age = nodeList[0];
const weight = nodeList[1];
const length = nodeList[2];
const selectedGender = nodeList.querySelector('input[name="geschlecht"]:checked');
const selectedPAL = nodeList.querySelector('input[name="PAL"]:checked');

export function calculateMaxCalories{
  
}
