import { trucks } from "../trucks.js";
import { searchResults } from "./search.js";

const header = document.getElementById("header");
const categorySort = document.getElementById("categorySort");
const truckWrapper = document.getElementById("truckWrapper");
const favoritesP = document.getElementById("favoritesP");
const showedTrucks = document.getElementById("showedTrucks");

header.style.display = "flex";
header.style.alignItems = "center";
header.style.justifyContent = "space-between";

truckWrapper.style.display = "flex";
truckWrapper.style.flexWrap = "wrap";

export let totalFavorites = 0;
export const renderTrucks = ()=>{
    const favorites = JSON.parse(localStorage.getItem("favorites"));
    const selectedSort = categorySort.value;
    let sortedTrucks = searchResults;

    if (selectedSort === "rating"){
        sortedTrucks = sortedTrucks.sort((a, b) => b.rating - a.rating);
    }else{
        sortedTrucks = sortedTrucks.sort((a, b) => a.name.localeCompare(b.name));
    }

    truckWrapper.innerHTML = "";
    sortedTrucks.forEach((truck, i) => {
        const container = document.createElement("div");
        const truckContainer = document.createElement("div");
        const truckEmoji = document.createElement("h1");
        const truckFavorite = document.createElement("button")
        const truckName = document.createElement("h4");
        const truckInfo = document.createElement("p")

        const noSpaces = truck.name.replaceAll(" ", "");
        const noPeriods = noSpaces.replaceAll(".", "");
        container.id = noPeriods; 

        container.style.padding = "0.5%";
        container.style.width = "10%";
        container.style.height = "3%";

        container.style.margin = "0.5%";
        container.style.border = "1px solid black";

        truckEmoji.innerText = truck.emoji;
        truckName.innerText = truck.name;
        truckInfo.innerText = truck.cuisine + " • "
             + "$".repeat(truck.price) + "\n⭐ " + truck.rating;

        truckFavorite.innerText = (favorites.includes(truck.name)) ? "♥" : "♡"
        truckFavorite.id = "favorite";
        truckFavorite.addEventListener("click", ()=> toggleFavorited(truck.name));

        truckContainer.appendChild(truckEmoji);
        truckContainer.appendChild(truckFavorite);

        container.appendChild(truckContainer);
        container.appendChild(truckEmoji);
        container.appendChild(truckName);
        container.appendChild(truckInfo);
        truckWrapper.appendChild(container);
    })
    
    totalFavorites = favorites.length;
    showedTrucks.innerText = `Showing ${sortedTrucks.length} of ${trucks.length}`; 
    favoritesP.innerText = "Favorites: " + totalFavorites;
}

const toggleFavorited = (truckName)=>{
    const noSpaces = truckName.replaceAll(" ", "");
    const noPeriods = noSpaces.replaceAll(".", "");
    
    const favorites = JSON.parse(localStorage.getItem("favorites"));
    const container = document.querySelector(`#${noPeriods}`);
    const favoriteButton = container.querySelector('#favorite');

    if (favorites.includes(truckName)){
        favorites.splice(favorites.indexOf(truckName), 1);
        totalFavorites--;
    }else{
        favorites.push(truckName);
        totalFavorites++;
    }

    favoritesP.innerText = "Favorites: " + totalFavorites;
    favoriteButton.innerText = (favorites.includes(truckName)) ? "♥" : "♡"
    localStorage.setItem("favorites", JSON.stringify(favorites));
}
categorySort.addEventListener("change", renderTrucks);