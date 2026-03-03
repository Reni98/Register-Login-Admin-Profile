// ===============================
// Könyvek lekérése a localStorage-ból
// ===============================

export function getBooks(){

  // A localStorage csak SZÖVEGET tud tárolni!
  // Ezért amikor eltároltuk a könyveket,
  // egy JSON szöveggé alakítottuk őket.

  const booksFromStorage = localStorage.getItem("books");

  // localStorage.getItem("books")
  // → visszaadja a "books" kulcshoz tartozó adatot
  // → de ez mindig STRING (szöveg) vagy null

  // JSON.parse()
  // → a JSON formátumú SZÖVEGET visszaalakítja
  //    JavaScript objektummá vagy tömbbé

  // Ha nincs még semmi eltárolva (null),
  // akkor a JSON.parse(null) hibát okozna.
  // Ezért használjuk a || [] operátort.

  return JSON.parse(booksFromStorage) || [];

  // Ha van eltárolt adat:
  // → visszakapjuk tömbként

  // Ha nincs eltárolt adat:
  // → null lenne
  // → ezért a || [] miatt egy üres tömböt adunk vissza
}



// ===============================
// Könyvek mentése a localStorage-ba
// ===============================

export function saveBooks(books){

  // A books egy JavaScript TÖMB (array),
  // ami objektumokat tartalmaz.

  // A localStorage NEM tud objektumot vagy tömböt tárolni!
  // Csak szöveget.

  // JSON.stringify()
  // → JavaScript objektumot vagy tömböt
  //   átalakít JSON formátumú SZÖVEGGÉ

  const booksString = JSON.stringify(books);

  // Ez például ilyen lesz:
  // [
  //   {
  //     "id": 123456,
  //     "title": "Harry Potter",
  //     "rating": "5"
  //   }
  // ]

  localStorage.setItem("books", booksString);

  // localStorage.setItem(kulcs, érték)
  // → eltárolja az adatot a böngészőben
  // → a "books" kulcs alatt
}



// ===============================
// Új könyv hozzáadása
// ===============================

export function addBook(book){

  // 1️⃣ Lekérjük az eddig eltárolt könyveket
  const books = getBooks();
  // Ez mindig egy TÖMB lesz (még ha üres is)

  // 2️⃣ Adunk az új könyvnek egy egyedi ID-t
  book.id = Date.now();
  // Date.now() → az aktuális idő ezredmásodpercben
  // Ez jó megoldás egyedi azonosítónak

  // 3️⃣ Hozzáadjuk az új könyvet a tömbhöz
  books.push(book);

  // 4️⃣ Elmentjük az egész frissített tömböt
  saveBooks(books);

  // Fontos!
  // Nem csak az új könyvet mentjük,
  // hanem az ÖSSZES könyvet újra eltároljuk.
}
