const addBtn = document.getElementById("add-note");
const titleInput = document.getElementById("note-title");
const contentInput = document.getElementById("note-content");
const categoryInput = document.getElementById("note-category");
const notesContainer = document.getElementById("notes-container");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
  notesContainer.innerHTML = "";

  // pinned first
  const sortedNotes = [...notes].sort((a, b) => b.pinned - a.pinned);

  sortedNotes.forEach((note, index) => {
    const noteEl = document.createElement("div");
    noteEl.className = "note";

    let contentHTML = "";

    if (note.category === "todo") {
      contentHTML = note.content.map((item, i) => `
        <div class="todo-item">
          <input type="checkbox" ${item.done ? "checked" : ""} 
            onchange="toggleTodo(${index}, ${i})">
          <span style="text-decoration:${item.done ? "line-through" : "none"}">
            ${item.text}
          </span>
        </div>
      `).join("");
    } else {
      contentHTML = `<p>${note.content}</p>`;
    }

    noteEl.innerHTML = `
      <h3>${note.title}</h3>
      <div>${contentHTML}</div>
      <div class="actions">
        <button class="pin" onclick="togglePin(${index})">📌</button>
        <button class="edit" onclick="editNote(${index})">✏️</button>
        <button class="delete" onclick="deleteNote(${index})">🗑️</button>
      </div>
    `;

    notesContainer.appendChild(noteEl);
  });
}

function addNote() {
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();
  const category = categoryInput.value;

  if (!title || !content) return alert("Isi judul dan konten!");

  let noteContent = content;
  if (category === "todo") {
    noteContent = content.split("\n").map(line => ({ text: line, done: false }));
  }

  notes.push({ title, content: noteContent, category, pinned: false });
  saveNotes();
  renderNotes();

  titleInput.value = "";
  contentInput.value = "";
}

function togglePin(index) {
  notes[index].pinned = !notes[index].pinned;
  saveNotes();
  renderNotes();
}

function deleteNote(index) {
  if (confirm("Yakin mau hapus catatan ini?")) {
    notes.splice(index, 1);
    saveNotes();
    renderNotes();
  }
}

function editNote(index) {
  const note = notes[index];
  titleInput.value = note.title;

  if (note.category === "todo") {
    contentInput.value = note.content.map(item => item.text).join("\n");
    categoryInput.value = "todo";
  } else {
    contentInput.value = note.content;
    categoryInput.value = "note";
  }

  deleteNote(index); // hapus dulu, nanti tambah ulang
}

function toggleTodo(noteIndex, todoIndex) {
  notes[noteIndex].content[todoIndex].done = !notes[noteIndex].content[todoIndex].done;
  saveNotes();
  renderNotes();
}

addBtn.addEventListener("click", addNote);

// init
renderNotes();
