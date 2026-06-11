export function renderList(books, container, onSelect) {
  container.innerHTML = "";

  books.forEach(book => {
    const card = document.createElement("div");
    card.className = "book-card";

    card.innerHTML = `
      <h3>${book.title}</h3>
    `;

    card.addEventListener("click", () => onSelect(book.key));

    container.appendChild(card);
  });
}

