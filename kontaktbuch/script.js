let contacts = [ // JSON = JavaScript Object Notation
    new Contact("Jesica", "Moldovan"),
    new Friend("Erika", "Mustermann")
];

function addContact(firstName, lastName, phone) {
    // Neues Objekt wird erstellt( durch myContact)
    // Die keys werden festgesetzt und Variablen werden 
    // entsprechend festgesetzt.
    // new Contact();
    // {
    //    firstName : undefined,
    //    lastNamen: undefined
    // }
    let myContact = new Contact(firstName, lastName, phone);
    // Wir erhalten ein Objekt mit den entsprechenden Daten drine.
    // Wird in einem Array als Objekt hinzugefügt/gepusht
    // Und dort innerhalb eines Objektes können wir auch
    // auf die Funktionen/Methoden zugreifen
    contacts.push(myContact);
}

addContact('Junus', 'Ergin', '390349304');
addContact('Manuel', 'Thaler', '3902349304');
addContact('Linus', 'Kauer', '309223243');

// Wenn wir es gepusht haben, können wir auf das Objekt 
// zugreifen, wie es normalerweise löuft. Zum Beispiel 

// Nein, die Variable c selbst sieht man nicht
// Die Information wird einfach. nur nach hinten
// gepusht, die in c enthalten
let c = new Contact("Anna", "Müller", "1234");
contacts.push(c);
