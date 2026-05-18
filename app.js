const notesContainer = document.getElementById("notes");

function saveNotes(){

    const notes = [];

    document.querySelectorAll(".note textarea").forEach(note=>{
        notes.push(note.value);
    });

    localStorage.setItem("notes", JSON.stringify(notes));
}

function createNote(text = ""){

    const note = document.createElement("div");

    note.classList.add("note");

    note.innerHTML = `
        <button class="delete-btn">×</button>
        <textarea placeholder="Write note...">${text}</textarea>
    `;

    const textarea = note.querySelector("textarea");

    const deleteBtn = note.querySelector(".delete-btn");

    textarea.addEventListener("input", saveNotes);

    deleteBtn.addEventListener("click", ()=>{

        note.remove();

        saveNotes();
    });

    notesContainer.appendChild(note);
}

function addNote(){

    createNote();

    saveNotes();
}

function loadNotes(){

    const savedNotes =
        JSON.parse(localStorage.getItem("notes")) || [];

    savedNotes.forEach(text=>{

        createNote(text);
    });
}

loadNotes();