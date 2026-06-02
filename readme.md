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

This project is a small web application built to explore how to work with external APIs, how to manage asynchronous operations, and how to update the user interface dynamically. The application allows the user to search for books by category using the Open Library API. When the user enters a keyword and starts the search, the application sends a request to the API, waits for the response, and then displays the results on the page. Each result represents a book, and selecting one of them opens a simple detail view.

The project uses two different approaches for the API calls. Axios is used for the initial search request, while the native fetch function is used for retrieving the details of a selected book. This mixed approach is intentional, as it demonstrates how both methods work and how they can coexist in the same codebase. The detail endpoint of Open Library does not always provide complete information, so the detail view focuses on the title and description, which are the most reliable fields.

The interface is minimal. When the user starts a search, a short loading message appears to indicate that the request is in progress. When a book is selected, a small animated loader appears before the details are shown. The detail view fades in to make the transition smoother. A “Clear search” button is added dynamically after the first search to allow the user to reset the interface quickly. The search can also be triggered by pressing the Enter key, which makes the interaction more natural.

The project structure is simple. The main logic is handled in main.js, while the API calls are separated into bookService.js to keep the code organized. The styling is managed through a single CSS file, which also contains the animation for the loader and the fade‑in effect. 
API references: 
-https://openlibrary.org/subjects/{category}.json
-https://openlibrary.org{workKey}.json


