async function loadPuzzles() {
  const list = document.querySelector("#puzzle-list");
  const error = document.querySelector("#error");

  try {
    const response = await fetch("./puzzles.json");
    if (!response.ok) throw new Error(`Could not load puzzles (${response.status})`);

    const puzzles = await response.json();

    for (const puzzle of puzzles) {
      const item = document.createElement("li");
      item.classList.add('item-card');
      const img = document.createElement('img');
      img.src = ${puzzle.Image};
      img.classList.add('item-image');
      item.append(img);
      
      #item.textContent = `${puzzle.Title} — ${puzzle.ISBN} (${puzzle.Publisher})`;
      list.append(item);
    }
  } catch (err) {
    error.textContent = "Could not load the puzzle list.";
    console.error(err);
  }
}

loadPuzzles();
