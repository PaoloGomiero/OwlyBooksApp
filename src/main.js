import './style.css';
import { fetchBooksByCategory, fetchBookDetails } from './api/bookService.js';

const searchBtn = document.querySelector('#searchBtn');
const categoryInput = document.querySelector('#categoryInput');
const resultsContainer = document.querySelector('#results');

let clearBtn = null;

// Trigger search on Enter
categoryInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    searchBtn.click();
  }
});

searchBtn.addEventListener('click', async () => {
  const category = categoryInput.value.trim();
  if (!category) return;

  resultsContainer.innerHTML = '<p>Loading...</p>';

  try {
    const books = await fetchBooksByCategory(category);
    renderList(books);
    showClearButton();
  } catch (error) {
    resultsContainer.innerHTML = '<p>Error.</p>';
  }
});

function renderList(books) {
  resultsContainer.innerHTML = '';

  if (!books || books.length === 0) {
    resultsContainer.innerHTML = '<p>No book found</p>';
    return;
  }

  const ul = document.createElement('ul');

  books.forEach(book => {
    const li = document.createElement('li');
    li.classList.add('book-item');
    li.textContent = book.title;

    li.addEventListener('click', async () => {
      resultsContainer.innerHTML = `
        <div class="loader">
          <div class="spinner"></div>
        </div>
      `;

      try {
        const detailsFromApi = await fetchBookDetails(book.key);

        const details = {
          title: detailsFromApi.title || book.title || 'No title',
          author: book.author || 'Unknown',
          year: book.year || 'N/A',
          description: detailsFromApi.description || 'No description available'
        };

        renderDetails(details);
      } catch (error) {
        resultsContainer.innerHTML = '<p>Error loading details.</p>';
      }
    });

    ul.appendChild(li);
  });

  resultsContainer.appendChild(ul);
}

function renderDetails(details) {
  resultsContainer.innerHTML = `
    <div class="fade-in">
      <h2>${details.title}</h2>
      <p><strong>Author:</strong> ${details.author}</p>
      <p><strong>Year:</strong> ${details.year}</p>
      <p><strong>Description:</strong> ${details.description}</p>
      <button id="backBtn">Back</button>
    </div>
  `;

  document.querySelector('#backBtn').addEventListener('click', () => {
    resultsContainer.innerHTML = '';
  });
}

function showClearButton() {
  if (clearBtn) return;

  clearBtn = document.createElement('button');
  clearBtn.textContent = 'Clear search';
  clearBtn.style.marginLeft = '10px';

  clearBtn.addEventListener('click', () => {
    categoryInput.value = '';
    resultsContainer.innerHTML = '';
  });

  searchBtn.insertAdjacentElement('afterend', clearBtn);
}
