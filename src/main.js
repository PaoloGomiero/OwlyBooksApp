import "./style.css";
import { fetchBooksByCategory, getBookDetails } from "./api/bookService.js";
import { renderList } from "./UI/renderlist.js";
import { renderDetails } from "./UI/renderdetails.js";

const input = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const resultsContainer = document.getElementById("results");
const detailsContainer = document.getElementById("details");
const controlsContainer = document.getElementById("controls");
const loader = document.getElementById("loader");

function showLoader() {
  loader.style.display = "block";
}

function hideLoader() {
  loader.style.display = "none";
}

function clearResults() {
  resultsContainer.innerHTML = "";
  detailsContainer.innerHTML = "";
  controlsContainer.innerHTML = "";
}

function createClearButton() {
  const clearButton = document.createElement("button");
  clearButton.id = "clearButton";
  clearButton.textContent = "Clear Search";
  clearButton.addEventListener("click", () => {
    input.value = "";
    clearResults();
  });
  return clearButton;
}

function createBackButton() {
  const backButton = document.createElement("button");
  backButton.id = "backButton";
  backButton.textContent = "Back";
  backButton.addEventListener("click", () => {
    detailsContainer.innerHTML = "";
    resultsContainer.style.display = "block"; // TORNA ALLA LISTA
  });
  return backButton;
}

async function handleSearch() {
  const query = input.value.trim();
  if (!query) return;

  clearResults();
  showLoader();

  try {
    const books = await fetchBooksByCategory(query);
    hideLoader();

    if (!books || books.length === 0) {
      resultsContainer.innerHTML = "<p>No results found.</p>";
      return;
    }

    resultsContainer.style.display = "block";
    renderList(books, resultsContainer, handleDetails);

    controlsContainer.appendChild(createClearButton());
  } catch (error) {
    hideLoader();
    resultsContainer.innerHTML = "<p>Error loading results.</p>";
  }
}

async function handleDetails(workKey) {
  // NON cancelliamo la lista → la nascondiamo
  resultsContainer.style.display = "none";
  detailsContainer.innerHTML = "";
  controlsContainer.innerHTML = "";
  showLoader();

  try {
    const details = await getBookDetails(workKey);
    hideLoader();

    renderDetails(details, detailsContainer);

    controlsContainer.appendChild(createBackButton());
    controlsContainer.appendChild(createClearButton());
  } catch (error) {
    hideLoader();
    detailsContainer.innerHTML = "<p>Error loading details.</p>";
  }
}

searchButton.addEventListener("click", handleSearch);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSearch();
});
