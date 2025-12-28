// Beschreibung, wie ein Objekt aussehen soll
// Vorlage
// Schablone
// Ab hier ist es eine Instanz
class Contact extends Person {
    phone;
    // Ist eine Funktion
    // Mit this greifen wir auf den aktuellen Objekt 
    // zu, der gerade durchläuft.
    // cnstructor erwartet drei Argumente und leitet, dann weiter an Mutter
    constructor(firstName/*fn*/, lastName/*ln*/, phone) {
        // super() ist Pflicht, wenn man extends nutzt
        // Die Mutter übergibt firstName und lastName 
        // an dieser Kindclass
        // 👉 Das Kind übergibt Daten an die Mutter, indem es sie als 
        // Argumente an super() weiterreicht.
        // super() gibt nichts zurück – es initialisiert das gleiche Objekt eine Ebene höher.
        // Alles landet in EINEM Objekt
        super(firstName, lastName);
        this.phone = phone;
        console.log("Hallo")
    }

/*     👉 Methoden haben Zugriff nur auf
	•	ihre Parameter
	•	this.-Properties der Instanz
	•	Variablen aus dem Scope (z. B. globale oder importierte)

    Alles andere ❌ */
    call() {
        window.location.href = `tel: ${this.phone}`;
    }
    // Man greift auf das aktuelle Objekt zu
    printFullName(){
        console.log(`${this.firstName} ${this.lastName}`)
    }
}

/* 👉 In einem Spiel hast du viele Klassen,
👉 Superclasses sind nur Basisklassen, von denen andere erben. */

// Gleiche Variablen?, dann zusammensetzten mit einer Class und 
// Kinderclass, damit der Code kürzer bleibt.

/* Ist super() vergleichbar mit einem Template, bei 
dem der grundlegende HTML-Code in einer eigenen 
Funktion gekapselt ist und diese Funktion zuerst 
aufgerufen wird, bevor zusätzlicher Code 
ergänzt wird? */

// Mutterklasse gibt Eigenschaften & Methoden weiter (Person)
// Kinderklasse erbt und erweitert sie (Contact)

// Zuerst wird Mutter, dann Kind aufgerufen.

/* 👉 Wenn jemand beim Erstellen der Kindklasse drei Argumente 
übergibt, muss der Konstruktor der Kindklasse diese drei Parameter annehmen,
damit sie verarbeitet oder weitergereicht werden können. */

// Wir entnehmen von der Mutter die Argumente, wodurch wir mehrere 
// class haben und eine bessere Übersicht entsteht innerhalb des 
// Quellcodes

/* ➡️ Reihenfolge:
	1.	Contact wird erstellt
	2.	super() ruft den Konstruktor von Person
	3.	danach läuft der Rest von Contact */

/*     Wenn man die Kindklasse aufruft (new Contact(...)),
wird zuerst der Konstruktor der Mutterklasse über super(...) ausgeführt.
Die benötigten Basisdaten werden von der Kindklasse an die Mutterklasse übergeben.
Danach läuft der restliche Code der Kindklasse,
die auf den von der Mutterklasse initialisierten Daten aufbaut und das Ergebnis liefert. */

// Kind gibt Daten hoch →
// Mutter initialisiert →
// Kind erweitert

