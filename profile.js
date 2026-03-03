import { getCurrentUser, getUsers, saveUsers, removeCurrentUser } from './storage.js';

const currentUser = getCurrentUser();

// Ha nincs bejelentkezett felhasználó, vagy nem user
if(!currentUser || currentUser.role !== "user"){
  alert("You must be logged in as user!");
  window.location.href = "login.html";
}

// Profil táblázat renderelése
function renderProfile(){
  const table = document.getElementById("profileTable");
  table.innerHTML = `
    <tr><th>Field</th><th>Value</th></tr>
    <tr><td>Username</td><td>${currentUser.username}</td></tr>
    <tr><td>Email</td><td>${currentUser.email}</td></tr>
    <tr><td>Birthdate</td><td>${currentUser.birthdate}</td></tr>
  `;
}

renderProfile();

// Edit profile
document.getElementById("editBtn").addEventListener("click", ()=>{
  const users = getUsers();
  const user = users.find(u => u.id === currentUser.id);

  const newUsername = prompt("New username:", user.username) || user.username;
  const newEmail = prompt("New email:", user.email) || user.email;

  if(newUsername.length === 0 || newUsername.length > 30){
    alert("Username must be 1-30 characters!");
    return;
  }
  if(!newEmail.includes("@")){
    alert("Email must contain '@'!");
    return;
  }

  user.username = newUsername;
  user.email = newEmail;
  saveUsers(users);
  localStorage.setItem("currentUser", JSON.stringify(user));
  renderProfile();
  alert("Profile updated!");
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", ()=>{
  removeCurrentUser();
  window.location.href = "login.html";
});

// Új gombok létrehozása profil oldalon
// Add Book gomb
const addBookBtn = document.createElement("button");
addBookBtn.textContent = "Add New Book";
addBookBtn.addEventListener("click", () => {
  window.location.href = "addbook.html";
});
document.body.appendChild(addBookBtn);

// View All Books gomb
const viewBooksBtn = document.createElement("button");
viewBooksBtn.textContent = "View All Books";
viewBooksBtn.addEventListener("click", () => {
  window.location.href = "books.html";
});
document.body.appendChild(viewBooksBtn);