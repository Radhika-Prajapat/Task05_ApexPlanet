let notes =
JSON.parse(localStorage.getItem("notes")) || [];

let editIndex = -1;

showNotes();

// function addNote(){

//     let title =
//     document.getElementById("noteTitle").value;

//     let text =
//     document.getElementById("noteText").value;

//     if(title.trim()=="" || text.trim()==""){
//         alert("Enter Note");
//         return;
//     }

//     notes.push({
//         title,
//         text
//     });

//     localStorage.setItem(
//         "notes",
//         JSON.stringify(notes)
//     );

//     showNotes();

//     document.getElementById(
//         "noteTitle"
//     ).value="";

//     document.getElementById(
//         "noteText"
//     ).value="";
// }

function showNotes(){

    let notes =
    JSON.parse(localStorage.getItem("notes")) || [];

    let box =
    document.getElementById("notesList");

    box.innerHTML = "";

    notes.forEach((item,index)=>{

        box.innerHTML += `
        <div class="note-card">

            <h3>${item.title}</h3>

            <p>${item.text}</p>

            <button onclick="editNote(${index})">
                ✏ Edit
            </button>

            <button onclick="deleteNote(${index})">
                🗑 Delete
            </button>

        </div>
        `;
    });
}
function saveNote(){

    let title =
    document.getElementById("noteTitle").value;

    let text =
    document.getElementById("noteText").value;

    if(title.trim()=="" || text.trim()==""){
        alert("Enter Note");
        return;
    }

    let notes =
    JSON.parse(localStorage.getItem("notes")) || [];

    if(editIndex == -1){

        notes.push({
            title,
            text
        });

    }
    else{

        notes[editIndex].title = title;
        notes[editIndex].text = text;

        editIndex = -1;
    }

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    document.getElementById("noteTitle").value="";
    document.getElementById("noteText").value="";

    showNotes();
}

function editNote(index){

    let notes =
    JSON.parse(localStorage.getItem("notes")) || [];

    document.getElementById("noteTitle").value =
    notes[index].title;

    document.getElementById("noteText").value =
    notes[index].text;

    editIndex = index;
}

function deleteNote(index){

    let notes =
    JSON.parse(localStorage.getItem("notes")) || [];

    notes.splice(index,1);

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    showNotes();
}