// ======================================
// login.js - Bejelentkezés kezelése
// ======================================

// Más fájlból importálunk függvényeket:
//
// getUsers() -> visszaadja az összes regisztrált felhasználót (tömb)
// setCurrentUser() -> eltárolja a bejelentkezett felhasználót (pl. localStorage-ban)

import { getUsers, setCurrentUser } from './storage.js';


// Kiválasztjuk a HTML-ben lévő login űrlapot
const form = document.getElementById("loginForm");


// Ellenőrizzük, hogy az űrlap létezik-e az oldalon
// (ha több oldalon használjuk a JS fájlt, ez fontos lehet)
if(form){

  // Figyeljük a form beküldését
  form.addEventListener("submit", function(e){

    // Megakadályozzuk az oldal újratöltését
    // (alapból a form submit reload-ot csinál)
    e.preventDefault();


    // ============================
    // INPUT ADATOK KIOLVASÁSA
    // ============================

    // Lekérjük a beírt felhasználónevet
    // .value -> az input mező tartalma
    // .trim() -> levágja a felesleges szóközöket
    const username = document.getElementById("loginUsername").value.trim();

    // Lekérjük a jelszót
    const password = document.getElementById("loginPassword").value;

    // Konzolra kiírjuk (fejlesztéshez hasznos)
    console.log("Trying to login:", username);


    // ============================
    // FELHASZNÁLÓ KERESÉSE
    // ============================

    // getUsers() -> visszaad egy tömböt a felhasználókról
    // .find() -> megkeresi az első olyan elemet,
    // amelyik megfelel a feltételnek

    const user = getUsers().find(u => 
      u.username === username && u.password === password
    );

    // Mit csinál a find?
    // Végigmegy a tömbön és ellenőrzi:
    // - egyezik a username?
    // - egyezik a password?
    // Ha igen -> visszaadja azt a user objektumot
    // Ha nem talál ilyet -> undefined lesz


    // ============================
    // HIBA ELLENŐRZÉS
    // ============================

    // Ha nincs találat
    if(!user){
      alert("Incorrect username or password!");
      return;  // kilépünk a függvényből
    }


    // ============================
    // SIKERES BEJELENTKEZÉS
    // ============================

    // Eltároljuk a bejelentkezett felhasználót
    setCurrentUser(user);

    console.log("Logged in user:", user);


    // ============================
    // ÁTIRÁNYÍTÁS SZEREPKÖR ALAPJÁN
    // ============================

    // Ha admin
    if(user.role === "admin"){
      window.location.href = "admin.html";
    } 
    // Ha normál felhasználó
    else {
      window.location.href = "profile.html";
    }

  });
}
