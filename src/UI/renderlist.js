export function renderList(books) {
  const container = document.querySelector('#results');

  // If no results
  if (!books || books.length === 0) {
    container.innerHTML = `<p>No results found.</p>`;
    return;
  }

  container.innerHTML = `
    <ul>
      ${books
        .map(
          (book) => `
        <li class="book-item" data-key="${book.key}">
          ${book.title}
        </li>
      `
        )
        .join('')}
    </ul>
  `;
}
