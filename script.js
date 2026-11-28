async function loadBooks() {
  const list = document.querySelector("#book-list");
  const error = document.querySelector("#error");

  try {
    const response = await fetch("./puzzles.json");
    if (!response.ok) throw new Error(`Could not load books (${response.status})`);

    const books = await response.json();

    for (const book of books) {
      const item = document.createElement("li");
      item.textContent = `${book.title} — ${book.author} (${book.year})`;
      list.append(item);
    }
  } catch (err) {
    error.textContent = "Could not load the book list.";
    console.error(err);
  }
}

loadBooks();
