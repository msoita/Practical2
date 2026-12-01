import {renderTrucks} from "./page/truck.js";
if (!localStorage.getItem("favorites")){
  localStorage.setItem("favorites", "[]");
}
renderTrucks();