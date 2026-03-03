// =====================================
// admin.js - ES6 modul
// =====================================

// Más fájlokból importálunk függvényeket:
//
// getUsers() -> visszaadja az összes felhasználót (tömbként)
// saveUsers() -> elmenti a felhasználó tömböt
// getCurrentUser() -> visszaadja a bejelentkezett felhasználót
// removeCurrentUser() -> kijelentkezteti a felhasználót

import { getUsers, saveUsers, getCurrentUser, removeCurrentUser } from './storage.js';


// =====================================
// AKTUÁLIS USER ELLENŐRZÉSE
// =====================================

// Lekérjük a jelenleg bejelentkezett felhasználót
const currentUser = getCurrentUser();

// Ha:
// 1️⃣ nincs bejelentkezve senki
// VAGY
// 2️⃣ a bejelentkezett user nem admin
if(!currentUser || currentUser.role !== "admin"){
  alert("You must be admin!");           // figyelmeztetés
  window.location.href = "login.html";   // átirányítás login oldalra
}


// =====================================
// TÁBLÁZAT RENDERELÉSE
// =====================================

function renderAdminTable(){

  // Kiválasztjuk a HTML táblázatot
  const table = document.getElementById("adminTable");

  // Lekérjük az összes felhasználót
  const users = getUsers(); 

  // Beállítjuk a táblázat fejlécét
  table.innerHTML = `
    <tr>
      <th>ID</th>
      <th>Username</th>
      <th>Email</th>
      <th>Role</th>
      <th>Actions</th>
    </tr>
  `;

  // Végigmegyünk az összes felhasználón
  users.forEach(user => {

    // Minden userhez hozzáfűzünk egy új sort
    table.innerHTML += `
      <tr>
        <td>${user.id}</td>
        <td>${user.username}</td>
        <td>${user.email}</td>
        <td>${user.role}</td>
        <td>

          <!-- Edit gomb -->
          <button onclick="editUser(${user.id})">Edit</button>

          <!-- Delete gomb csak akkor jelenik meg,
               ha nem admin -->
          ${user.role !== "admin" 
              ? `<button onclick="deleteUser(${user.id})">Delete</button>` 
              : ''}

        </td>
      </tr>
    `;
  });
}

// Oldal betöltésekor lefuttatjuk
renderAdminTable();


// =====================================
// FELHASZNÁLÓ SZERKESZTÉSE
// =====================================

// A window-hoz rendeljük, hogy HTML-ből is elérhető legyen
window.editUser = function(id){

  // Lekérjük a felhasználókat
  const users = getUsers();

  // Megkeressük azt a felhasználót, akinek az id-ja megegyezik
  const user = users.find(u => u.id === id);

  // Ha nem található, kilépünk
  if(!user) return;

  // prompt() -> felugró ablak bemeneti mezővel
  // Ha a felhasználó nem ír be semmit,
  // akkor maradjon a régi érték (|| user.username)

  const newUsername = prompt("New username:", user.username) || user.username;
  const newEmail = prompt("New email:", user.email) || user.email;
  const newRole = prompt("New role (admin/user):", user.role) || user.role;


  // =============================
  // VALIDÁCIÓK (ellenőrzések)
  // =============================

  // Ha valaki "admin"-ra akarja változtatni a nevét,
  // de nem ő az első admin (id !== 1)
  if(newUsername.toLowerCase() === "admin" && user.id !== 1){
    alert("Cannot change username to admin!");
    return; // kilépünk
  }

  // Egyszerű email ellenőrzés
  if(!newEmail.includes("@")){
    alert("Email must contain '@'!");
    return;
  }


  // =============================
  // ADATOK FRISSÍTÉSE
  // =============================

  user.username = newUsername;
  user.email = newEmail;
  user.role = newRole;

  // Elmentjük a módosított tömböt
  saveUsers(users);

  // Újrarajzoljuk a táblázatot
  renderAdminTable();
}



// =====================================
// FELHASZNÁLÓ TÖRLÉSE
// =====================================

window.deleteUser = function(id){

  // Az első admin (id = 1) nem törölhető
  if(id === 1){
    alert("Cannot delete main admin!");
    return;
  }

  // confirm() -> megerősítő ablak (OK / Cancel)
  if(!confirm("Delete this user?")) return;

  // filter():
  // új tömböt készít,
  // amiben csak azok maradnak,
  // akiknek az id-ja NEM egyenlő a törlendő id-val
  const users = getUsers().filter(u => u.id !== id);

  // Elmentjük az új tömböt
  saveUsers(users);

  // Frissítjük a táblázatot
  renderAdminTable();
}



// =====================================
// LOGOUT GOMB
// =====================================

document.getElementById("logoutBtn").addEventListener("click", ()=>{

  // Töröljük az aktuális bejelentkezett usert
  removeCurrentUser();

  // Visszairányítjuk login oldalra
  window.location.href = "login.html";
});
