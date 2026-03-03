// ======================================
// register.js - Regisztráció kezelése
// ======================================

// Más fájlból importálunk függvényeket:
//
// getUsers() -> visszaadja az összes eltárolt felhasználót (tömbként)
// saveUsers() -> elmenti a módosított felhasználó tömböt

import { getUsers, saveUsers } from './storage.js';


// Kiválasztjuk a regisztrációs űrlapot
const form = document.getElementById("registerForm");


// Ellenőrizzük, hogy létezik-e az űrlap az oldalon
if(form){

  // Figyeljük a form beküldését
  form.addEventListener("submit", function(e){

    // Megakadályozzuk az oldal újratöltését
    e.preventDefault();


    // =====================================
    // INPUT MEZŐK ÉRTÉKEINEK KIOLVASÁSA
    // =====================================

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const birthdate = document.getElementById("birthdate").value;

    // Lekérjük a jelenlegi felhasználókat
    const users = getUsers();


    // =====================================
    // VALIDÁCIÓK (ELLENŐRZÉSEK)
    // =====================================

    // 1️⃣ Username hossz ellenőrzése
    if(username.length === 0 || username.length > 30){
      alert("Username must be 1-30 characters!");
      return;
    }

    // 2️⃣ Email ellenőrzés (egyszerű)
    if(!email.includes("@")){
      alert("Email must contain '@'!");
      return;
    }

    // 3️⃣ Jelszó erősség ellenőrzése REGEX-szel

    // A regex jelentése:
    // ^               -> elejétől vizsgál
    // (?=.*[a-z])     -> legyen benne legalább 1 kisbetű
    // (?=.*[A-Z])     -> legyen benne legalább 1 nagybetű
    // (?=.*\d)        -> legyen benne legalább 1 szám
    // (?=.*[\W_])     -> legyen benne legalább 1 speciális karakter
    // .{8,}           -> legalább 8 karakter hosszú legyen
    // $               -> a végéig vizsgál

    const pwRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    // .test() -> igaz/hamis értéket ad vissza
    if(!pwRegex.test(password)){
      alert("Password must be at least 8 chars and include uppercase, lowercase, number, special char!");
      return;
    }


    // =====================================
    // ÉLETKOR SZÁMÍTÁS
    // =====================================

    // A születési dátumból Date objektumot készítünk
    const birthDateObj = new Date(birthdate);

    // Mai dátum
    const today = new Date();

    // Alap életkor számítás
    let age = today.getFullYear() - birthDateObj.getFullYear();

    // Ha még nem volt idén születésnapja,
    // akkor levonunk 1 évet
    if(
      today.getMonth() < birthDateObj.getMonth() || 
      (
        today.getMonth() === birthDateObj.getMonth() &&
        today.getDate() < birthDateObj.getDate()
      )
    ){
      age--;
    }

    // Minimum életkor ellenőrzés
    if(age < 14){
      alert("You must be at least 14 years old!");
      return;
    }


    // =====================================
    // ADMIN NÉV VÉDELEM
    // =====================================

    if(username.toLowerCase() === "admin"){
      alert("Cannot register as admin!");
      return;
    }


    // =====================================
    // FELHASZNÁLÓNÉV DUPLIKÁCIÓ ELLENŐRZÉS
    // =====================================

    // some() -> visszaad true-t,
    // ha van legalább egy elem,
    // ami megfelel a feltételnek
    if(users.some(u => u.username === username)){
      alert("Username already exists!");
      return;
    }


    // =====================================
    // ÚJ FELHASZNÁLÓ OBJEKTUM LÉTREHOZÁSA
    // =====================================

    const newUser = {

      // ID generálás:
      // Ha van már user:
      //   az utolsó ID + 1
      // Ha nincs:
      //   2 (feltételezve, hogy az 1-es az admin)

      id: users.length ? users[users.length-1].id + 1 : 2,

      username,
      email,
      password,
      birthdate,

      role: "user"   // alapértelmezett szerepkör
    };


    // =====================================
    // MENTÉS
    // =====================================

    users.push(newUser);   // hozzáadjuk a tömbhöz
    saveUsers(users);      // elmentjük localStorage-ba


    // Konzol debug
    console.log("New user registered:", newUser);
    console.table(users);


    // Sikeres regisztráció
    alert("Registration successful! You can now login.");

    // Átirányítás login oldalra
    window.location.href = "login.html";

  });
}
