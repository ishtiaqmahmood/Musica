# Musica - Lyrics Search App

Musica is a sleek, responsive web application that allows users to search for song lyrics by artist or song title. It leverages the [lyrics.ovh API](https://lyricsovh.docs.apiary.io/) to provide a seamless search experience with pagination support.

## 🚀 Features

- **Search by Artist or Song:** Quickly find any song you're looking for.
- **Get Lyrics:** View lyrics directly within the app.
- **Pagination:** Easily navigate through multiple search results.
- **Responsive Design:** Optimized for both desktop and mobile devices.
- **User-Friendly Interface:** Clean and intuitive UI with smooth transitions.

## 🛠️ Technologies Used

- **HTML5 & CSS3:** Semantic markup and modern styling with Flexbox and Media Queries.
- **JavaScript (ES6+):** Asynchronous API calls using `fetch` and `async/await`, and dynamic DOM manipulation.
- **Lyrics.ovh API:** The primary data source for song suggestions and lyrics.

## 📦 Getting Started

To get a local copy up and running, follow these simple steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/musica.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd musica
   ```
3. **Open `index.html` in your browser:**
   You can simply double-click the `index.html` file or use a local server like "Live Server" in VS Code.

## 📖 Usage

1. Enter an artist name or a song title in the search bar.
2. Click the "Search" button.
3. Browse the results and click the "Get Lyrics" button next to a song to view its lyrics.
4. Use the "Prev" and "Next" buttons at the bottom to navigate through more results.

## 🔗 API Reference

This project uses the following endpoints from the [lyrics.ovh](https://lyricsovh.docs.apiary.io/) API:

- **Search Suggestions:** `https://api.lyrics.ovh/suggest/:term`
- **Get Lyrics:** `https://api.lyrics.ovh/v1/:artist/:title`

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information. (Note: Add a LICENSE file if needed)

---

Developed with ❤️ by [Your Name]
