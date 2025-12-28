class Person {
    firstName;
    lastName;

    constructor(firstName, lastName) {
        this.firstName /*firstName;(Oben)*/  = firstName;// fn
        this.lastName /*lastName;(Oben)*/  = lastName;// ln
    }
}

// Mutter gibt nichts ans Kind
// Kind ruft Mutter mit super(...) auf

// Mutter hat die Daten, die die Kinderelemente brauchen
// Kinder hat die spezielle Daten, die die Mutter unbedingt 
// nicht braucht, da die Daten zu individuell sind.

// Die Kindklasse erbt Methoden über die Prototyp-Kette
// und übernimmt Properties, die im Konstruktor der Elternklasse gesetzt werden.