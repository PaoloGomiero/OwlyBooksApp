OWLY BOOKS

---Project Structure---

Owly-Books/
│
├── src/
│   ├── api/
│   │   └── bookService.js
│   ├── main.js
│   └── style.css
│
├── tests/
│   ├── bookService.test.js
│   └── bookDetails.test.js
│
├── index.html
├── package.json
└── README.md

This project is a small web application built to explore how to work with external APIs, how to manage asynchronous operations, and how to update the user interface dynamically. The application allows the user to search for books using the Open Library API. When the user enters a keyword and starts the search, the application sends a request to the API, waits for the response, and then displays the results on the page. Each result represents a book, and selecting one of them opens a detail view that retrieves additional information about the selected work.

All API communication is handled through Axios. The search request uses the Open Library Search API, which returns a list of books containing title, author, publication year and cover information when available. The detail view uses the Open Library Works API to retrieve more complete information about a specific book. Since the detail endpoint does not always provide fully consistent data, the interface focuses on the most reliable fields and applies fallback values when necessary.

The interface is intentionally minimal. When the user starts a search, a loading indicator appears to show that the request is in progress. When a book is selected, a small animated loader appears before the details are shown, and the detail view fades in to make the transition smoother. A Clear Search button is added dynamically after the first search to allow the user to reset the interface quickly. The search can also be triggered by pressing the Enter key, which makes the interaction more natural. Accessibility is improved through the use of aria-label attributes and an aria-live region that announces updates to assistive technologies.

The project structure is simple. The main logic is handled in main.js, while the API calls are separated into bookService.js to keep the code organized. The styling is managed through a single CSS file, which also contains the animation for the loader and the fade‑in effect. The application is built with Vite and uses ES modules, and the API layer is tested with Vitest by mocking Axios to avoid real network calls.

API references:
https://openlibrary.org/search.json?q={query} (openlibrary.org in Bing)  
https://openlibrary.org{workKey}.json