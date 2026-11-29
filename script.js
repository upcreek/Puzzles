async function loadPuzzles() {
  const list = document.querySelector("#puzzle-list");
  const error = document.querySelector("#error");

  try {
    const response = await fetch("./puzzles.json");
    if (!response.ok) throw new Error(`Could not load puzzles (${response.status})`);

    const puzzles = await response.json();

    for (const puzzle of puzzles) {
      const li = document.createElement('li');
      li.classList.add('item-card');
      const link = document.createElement('a');
      link.href = `./${puzzle.Image}`;
      const img = document.createElement('img');
      img.src = `./${puzzle.Image}`;
      img.alt = `${puzzle.Title}`;
      img.classList.add('item-image');
      link.appendChild(img);
      
      const contentDiv = document.createElement('div');
      contentDiv.classList.add('item-content');
      
      const h3 = document.createElement('h3');
      h3.classList.add('item-title');
      h3.textContent = `${puzzle.Title}`;
      
      const ul = document.createElement('ul');
      ul.classList.add('item-bullets');
      
      const bulletTexts = [
        `ISBN - ${puzzle.ISBN}`,
        `Publisher - ${puzzle.Publisher}`,
        `Description - ${puzzle.Description}`,
        `Dimensions - ${puzzle.Dimensions}`,
        `Artist - ${puzzle.Artist}`,
        `Pieces - ${puzzle.Pieces}`
      ];
      
      bulletTexts.forEach(text => {
        const bulletLi = document.createElement('li');
        bulletLi.textContent = text;
        ul.appendChild(bulletLi);
      });
      
      contentDiv.append(h3, ul);
      li.append(link, contentDiv);

      list.append(li);
    }
  } catch (err) {
    error.textContent = "Could not load the puzzle list.";
    console.error(err);
  }
}

loadPuzzles();
