// Más fájlokból importálunk függvényeket.
// getCurrentUser -> lekéri a jelenleg bejelentkezett felhasználót
// addBook -> elment egy új könyvet a tárolóba (pl. localStorage)
import { getCurrentUser } from './storage.js';
import { addBook } from './bookStorage.js';


// Lekérjük a jelenlegi felhasználót
const currentUser = getCurrentUser();

// Ha NINCS bejelentkezett felhasználó (null vagy undefined),
// akkor figyelmeztetünk és átdobjuk a login oldalra
if (!currentUser) {
  alert("You must be logged in!");        // felugró üzenet
  window.location.href = "login.html";    // átirányítás
}


// Kiválasztjuk a HTML-ben lévő űrlapot az ID alapján
// és figyeljük, mikor történik "submit" (beküldés)
document.getElementById("bookForm").addEventListener("submit", function (e) {

  e.preventDefault(); 
  // Ez megakadályozza, hogy az oldal automatikusan újratöltődjön
  // (alapból a form submit újratöltené az oldalt)

  // Lekérjük az input mezők értékeit
  // .value -> az input mezőbe beírt szöveg
  // .trim() -> levágja az elejéről és végéről a felesleges szóközöket
  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const rating = document.getElementById("rating").value;

  // A kép input mezőt külön eltároljuk
  const imageInput = document.getElementById("image");

  // Kezdetben nincs kép, ezért üres stringet adunk meg
  let imageData = "";

  // Ha a felhasználó kiválasztott képet
  if (imageInput.files.length > 0) {

    // Létrehozunk egy FileReader objektumot
    // Ez képes fájlokat beolvasni
    const reader = new FileReader();

    // Amikor a fájl beolvasása befejeződik,
    // ez a függvény fog lefutni
    reader.onload = function () {

      // A reader.result tartalmazza a képet Base64 formátumban
      imageData = reader.result;

      // Meghívjuk a saveBook függvényt a kép adataival együtt
      saveBook(title, description, rating, imageData);
    };

    // Elindítjuk a fájl beolvasását
    // DataURL formátumban (Base64)
    reader.readAsDataURL(imageInput.files[0]);

  } else {
    // Ha nincs kiválasztva kép,
    // akkor is elmentjük a könyvet, csak üres képpel
    saveBook(title, description, rating, imageData);
  }

});


// Ez a függvény menti el ténylegesen a könyvet
function saveBook(title, description, rating, image) {

  // Újra lekérjük az aktuális felhasználót
  // (biztonsági okból, hogy biztos legyen)
  const currentUser = getCurrentUser();

  // Létrehozunk egy új könyv objektumot
  const newBook = {

    id: Date.now(),  
    // Date.now() -> az aktuális idő ezredmásodpercben
    // Ez egyedi azonosítót ad (mert mindig más szám)

    title: title,              // könyv címe
    description: description,  // könyv leírása
    rating: rating,            // értékelés
    image: image,              // kép (Base64 formátumban)

    userId: currentUser.id,           
    // Annak a felhasználónak az ID-ja, aki feltöltötte

    username: currentUser.username,    
    // A feltöltő neve

    createdAt: new Date().toLocaleString()  
    // Az aktuális dátum és idő (olvasható formában)
  };

  // Meghívjuk az addBook függvényt,
  // ami elmenti a könyvet a tárolóba
  addBook(newBook);

  // Sikeres mentés után üzenet
  alert("Book uploaded!");

  // Átirányítás a könyvek oldalra
  window.location.href = "books.html";
}
