import { renderTrucks } from "./truck.js";
import { trucks } from "../trucks.js";

export let searchResults = trucks;
const truckAttributes = ["name", "cuisine", "neighborhood"];
const search = document.getElementById("search");

function convertString(str){
  return str.toLowerCase().replaceAll(" ", "");
}

search.addEventListener("input", () =>{
  const searchValue = convertString(search.value);
  searchResults = trucks.filter(truck => {
    return convertString(truck.name).includes(searchValue);
  })

  truckAttributes.forEach(category => {
    if (searchResults.length === 0){
        searchResults = trucks.filter(truck => {
            return convertString(truck[category]).includes(searchValue);
        });
    }else{
        return;
    }
  });
  renderTrucks();
})