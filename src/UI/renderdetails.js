export function renderDetails(book) {
  const container = document.querySelector('#results');
  container.innerHTML = `
    <h2>${book.title}</h2>
    <p>${book.description ? book.description.value || book.description : 'Unavailable description'}</p>
    <button id="backBtn">Back</button>
  `;
}
