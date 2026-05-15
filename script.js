const form = document.getElementById('form');
const search = document.getElementById('search');
const result = document.getElementById('result');
const more = document.getElementById('more');

const apiURL = 'https://api.lyrics.ovh';

// Search by song or artist
async function searchSongs(term) {
  try {
    const res = await fetch(`${apiURL}/suggest/${term}`);
    if (!res.ok) throw new Error('Search failed');
    const data = await res.json();

    showData(data);
  } catch (err) {
    result.innerHTML = `<p class="error">Something went wrong: ${err.message}</p>`;
    more.innerHTML = '';
  }
}

// Show song and artist in DOM
function showData(data) {
  if (data.data.length === 0) {
    result.innerHTML = '<p>No results found. Please try another search.</p>';
    more.innerHTML = '';
    return;
  }

  result.innerHTML = `
    <ul class="songs">
      ${data.data.map(
        song => `<li>
          <span><strong>${song.artist.name}</strong> - ${song.title}</span>
          <button class="btn" data-artist="${song.artist.name}" data-songtitle="${song.title}">Get Lyrics</button>
        </li>`
      ).join('')}
    </ul>
  `;

  if (data.prev || data.next) {
    more.innerHTML = `
      ${data.prev ? `<button class="btn" onclick="getMoreSongs('${data.prev}')">Prev</button>` : ''}
      ${data.next ? `<button class="btn" onclick="getMoreSongs('${data.next}')">Next</button>` : ''}
    `;
  } else {
    more.innerHTML = '';
  }
}

// Get prev and next songs
async function getMoreSongs(url) {
  try {
    // Note: Use of cors-anywhere might be restricted or require a header/session.
    const res = await fetch(`https://cors-anywhere.herokuapp.com/${url}`);
    if (!res.ok) throw new Error('Failed to fetch more songs');
    const data = await res.json();

    showData(data);
  } catch (err) {
    result.innerHTML = `<p class="error">Something went wrong: ${err.message}</p>`;
    more.innerHTML = '';
  }
}

// Get lyrics for song
async function getLyrics(artist, songTitle) {
  try {
    const res = await fetch(`${apiURL}/v1/${artist}/${songTitle}`);
    const data = await res.json();

    if (!data.lyrics) {
      result.innerHTML = `
        <h2><strong>${artist}</strong> - ${songTitle}</h2>
        <p>No lyrics found for this song.</p>
      `;
    } else {
      const lyrics = data.lyrics.replace(/(\r\n|\r|\n)/g, '<br>');
      result.innerHTML = `
        <h2><strong>${artist}</strong> - ${songTitle}</h2>
        <span>${lyrics}</span>
      `;
    }

    more.innerHTML = '';
  } catch (err) {
    result.innerHTML = `<p class="error">Something went wrong: ${err.message}</p>`;
    more.innerHTML = '';
  }
}

// Event listeners
form.addEventListener('submit', e => {
  e.preventDefault();

  const searchTerm = search.value.trim();
  if (!searchTerm) {
    alert('Please type in a search term');
  } else {
    searchSongs(searchTerm);
  }
});

// Get lyrics button click
result.addEventListener('click', e => {
  const clickedEl = e.target;

  if (clickedEl.tagName === 'BUTTON') {
    const artist = clickedEl.getAttribute('data-artist');
    const songTitle = clickedEl.getAttribute('data-songtitle');

    getLyrics(artist, songTitle);
  }
});
