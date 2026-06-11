export function renderDetails(details, container) {
  container.innerHTML = `
    <h2>${details.title}</h2>
    <p><strong>Author:</strong> ${details.author}</p>
    <p><strong>Year:</strong> ${details.year}</p>
    <p><strong>Description:</strong> ${details.description}</p>
  `;
}
