// ==============================
// IMPORTOK
// ==============================

import { getBooks } from './bookStorage.js';
import { getCurrentUser } from './storage.js';


// ==============================
// ADATOK LEKÉRÉSE
// ==============================

const books = getBooks();
const currentUser = getCurrentUser();
const container = document.getElementById("bookList");


// ==============================
// RENDER FUNKCIÓ
// ==============================

function renderBooks() {

  // Ha nincs könyv
  if (!books || books.length === 0) {
    container.innerHTML = "<p>No books uploaded yet.</p>";
    return;
  }

  // Konténer törlése újrarenderelés előtt
  container.innerHTML = "";

  // Könyvek bejárása
  books.forEach(book => {

    // ==============================
    // KÁRTYA LÉTREHOZÁSA
    // ==============================

    const card = document.createElement("div");
    card.classList.add("book-card");

    // Csillag rating létrehozása
    const stars = "★".repeat(book.rating || 0);

    // Kártya tartalom
    card.innerHTML = `
      <h3>${book.title}</h3>
      
      <p class="rating">${stars}</p>
      
      <p class="description">${book.description}</p>

      ${book.image 
        ? `<img src="${book.image}" alt="Book image">` 
        : ""
      }

      <p class="meta">
        <em>Uploaded by: ${book.username} on ${book.createdAt}</em>
      </p>
    `;

    // ==============================
    // EDIT GOMB (CSAK SAJÁT KÖNYVNÉL)
    // ==============================

    if (currentUser && currentUser.id === book.userId) {

      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";

      editBtn.addEventListener("click", () => {
        localStorage.setItem("editBookId", book.id);
        window.location.href = "editbook.html";
      });

      card.appendChild(editBtn);
    }

    // Kártya hozzáadása a gridhez
    container.appendChild(card);

  });
}


// ==============================
// FUTTATÁS
// ==============================

renderBooks();