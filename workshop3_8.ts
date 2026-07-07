
enum BookGenre {
  Action = "Action",
  Comedy = "Comedy",
  Drama = "Drama",
  SciFi = "SciFi"
}

interface Book {
  title: string;
  author: string;
  genre: BookGenre; 
}

type LibraryInventory = Book[];


let printSciFiBooks = (inventory: LibraryInventory): void => {
  console.log("========== รายชื่อหนังสือแนว Sci-Fi ==========");
  
  let foundCount: number = 0;

  for (let book of inventory) {

    if (book.genre === BookGenre.SciFi) {
      foundCount = foundCount + 1;
      console.log("%d. หนังสือ: %s | ผู้แต่ง: %s", foundCount, book.title, book.author);
    }
  }

  if (foundCount === 0) {
    console.log("ไม่พบหนังสือแนว Sci-Fi ในคลัง");
  }
  console.log("============================================");
};

let myLibrary: LibraryInventory = [
  { title: "Dune", author: "Frank Herbert", genre: BookGenre.SciFi },
  { title: "The Hobbit", author: "J.R.R. Tolkien", genre: BookGenre.Action }, // สมมติประเภท
  { title: "Foundation", author: "Isaac Asimov", genre: BookGenre.SciFi },
  { title: "Detective Conan", author: "Gosho Aoyama", genre: BookGenre.Comedy }
];


printSciFiBooks(myLibrary);