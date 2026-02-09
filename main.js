const searchBtn = document.querySelector(".search-btn");
const searchInput = document.querySelector(".search-box input");

searchBtn.addEventListener("click", () => {
    if (searchInput.value.trim() === "") {
        searchInput.focus();
    } else {
        alert("Searching for: " + searchInput.value);
    }
});
