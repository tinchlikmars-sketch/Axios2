
let contacts = [
    { id: 1, name: "Dr. Orlando", surname: "Friesen-Fritsch" },
    { id: 2, name: "Luke", surname: "Rutherford" },
    { id: 3, name: "Delbert", surname: "Smitham-Heller" },
    { id: 4, name: "Nancy", surname: "Bartell" },
    { id: 5, name: "Alexis", surname: "Crona" },
    { id: 6, name: "Johanna", surname: "Deckow" }
];

const listWrapper = document.getElementById('contactList');


function render() {
    listWrapper.innerHTML = '';
    
    contacts.forEach(user => {
        listWrapper.innerHTML += `
            <div class="card">
                <div class="info">
                    <h3>${user.name}</h3>
                    <p>${user.surname}</p>
                </div>
                <div class="actions">
                    <button class="btn edit-btn" onclick="editContact(${user.id})">Edit</button>
                    <button class="btn delete-btn" onclick="deleteContact(${user.id})">Delete</button>
                </div>
            </div>
        `;
    });
}


function addContact() {
    const nameInput = document.getElementById('nameInp');
    const surnInput = document.getElementById('surnameInp');

    if (nameInput.value.trim() && surnInput.value.trim()) {
        const newContact = {
            id: Date.now(),
            name: nameInput.value,
            surname: surnInput.value
        };
        contacts.unshift(newContact);
        nameInput.value = '';
        surnInput.value = '';
        render();
    }
}


function deleteContact(id) {
    contacts = contacts.filter(u => u.id !== id);
    render();
}


function editContact(id) {
    const user = contacts.find(u => u.id === id);
    
    const newName = prompt("Yangi ismni kiriting:", user.name);
    const newSurname = prompt("Yangi familiyani kiriting:", user.surname);

    if (newName !== null && newSurname !== null) {
        user.name = newName || user.name;
        user.surname = newSurname || user.surname;
        render();
    }
}


render();