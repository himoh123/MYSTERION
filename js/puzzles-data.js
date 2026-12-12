
// =========================================
// MYSTERION — PUZZLES DATABASE
// File: js/puzzles-data.js
// =========================================

window.puzzlesData = {

    // PUZZLE 001 — THE SILENT LETTER

    "silent-letter": {
        id: "silent-letter",
        number: "001",
        title: "THE SILENT LETTER",
        category: "Cryptography",
        difficulty: "Easy",
        xp: 100,
        estimatedTime: "5–10 MIN",

        subtitle:
            "Every message hides something. Every symbol has a purpose.",

        story: `
An unknown letter has been discovered inside the MYSTERION archive.

The letter contains a strange sequence of characters.
The sender left no name, no date, and no explanation.

A short note was attached:

"Three steps separate you from the truth."

Your task is to decode the message.
        `,

        heroImage: "../images/puzzles/silent-letter/silent-hero.jpg",

        evidence: [
            {
                title: "EVIDENCE 001 — THE LETTER",
                text: `
A sealed envelope was discovered on the archive desk.

Inside it, a handwritten message was found.
The message contains no ordinary words.
                `,
                image: "../images/puzzles/silent-letter/silent-letter.jpg",
                caption: "THE SEALED LETTER"
            },

            {
                title: "EVIDENCE 002 — THE CODE",
                text: `
Encrypted message:

RSHQ WKH DUFKLYH

A handwritten note underneath says:

"Three steps separate you from the truth."
                `,
                image: "../images/puzzles/silent-letter/silent-cipher.jpg",
                caption: "ENCRYPTED MESSAGE"
            }
        ],

        question:
            "Decode the message. What does the encrypted text say?",

        answer: "OPEN THE ARCHIVE",

        hints: [
            "The message uses a Caesar cipher.",
            "Move every letter three positions backward in the alphabet."
        ]
    },


    // PUZZLE 002 — ROOM THIRTEEN

    "room-thirteen": {
        id: "room-thirteen",
        number: "002",
        title: "ROOM THIRTEEN",
        category: "Logic",
        difficulty: "Easy",
        xp: 100,
        estimatedTime: "5–10 MIN",

        subtitle:
            "A locked room. A strange sequence. One number stands between you and the exit.",

        story: `
You have entered an abandoned building.

At the end of a narrow hallway, there is a locked door marked with the number 13.

A small metal plate beside the door contains a sequence of numbers.

There is no keyhole.
There is only a keypad.

Find the missing number to unlock the door.
        `,

        heroImage: "../images/puzzles/room-thirteen/room13-hero.jpg",

        evidence: [
            {
                title: "EVIDENCE 001 — THE DOOR",
                text: `
The door is marked:

ROOM 13

A digital keypad is installed beside it.
                `,
                image: "../images/puzzles/room-thirteen/room13-door.jpg",
                caption: "THE LOCKED DOOR"
            },

            {
                title: "EVIDENCE 002 — THE SEQUENCE",
                text: `
The metal plate contains:

2 — 3 — 5 — 8 — ?

The final number is missing.
                `,
                image: "../images/puzzles/room-thirteen/room13-room.jpg",
                caption: "THE NUMBER SEQUENCE"
            }
        ],

        question: "What number completes the sequence?",

        answer: "13",

        hints: [
            "Look at the difference between each pair of numbers.",
            "The differences increase by one each time: 1, 2, 3, then 4."
        ]
    },


    // PUZZLE 003 — THE MISSING PHOTOGRAPH

    "missing-photograph": {
        id: "missing-photograph",
        number: "003",
        title: "THE MISSING PHOTOGRAPH",
        category: "Hidden Evidence",
        difficulty: "Medium",
        xp: 200,
        estimatedTime: "10–15 MIN",

        subtitle:
            "Four photographs were taken. Only three remain. Find what disappeared.",

        story: `
An old photographer's studio was discovered abandoned.

The owner disappeared without leaving a message.

Inside a locked drawer, investigators found a note:

"One picture was never meant to be seen."

Three photographs were recovered.
However, the inventory records indicate that four photographs once existed.

Examine the evidence and identify the missing subject.
        `,

        heroImage: "../images/puzzles/missing-photograph/missing-hero.jpg",

        evidence: [
            {
                title: "EVIDENCE 001 — THE PHOTOGRAPHS",
                text: `
The recovered photographs show:

1. An empty railway station.
2. A woman standing beside a window.
3. An old clock showing 11:45.

The fourth photograph is missing.
                `,
                image: "../images/puzzles/missing-photograph/missing-photo.jpg",
                caption: "RECOVERED PHOTOGRAPHS"
            },

            {
                title: "EVIDENCE 002 — THE INVENTORY",
                text: `
The photographer's notebook contains this entry:

PHOTOGRAPH 01 — STATION
PHOTOGRAPH 02 — WOMAN
PHOTOGRAPH 03 — CLOCK
PHOTOGRAPH 04 — MIRROR

The last photograph is not in the drawer.
                `,
                image: "../images/puzzles/missing-photograph/missing-evidence.jpg",
                caption: "THE STUDIO INVENTORY"
            }
        ],

        question:
            "According to the inventory, what is the subject of the missing photograph?",

        answer: "MIRROR",

        hints: [
            "The notebook contains information that the photographs do not.",
            "Read the fourth inventory entry."
        ]
    },


    // PUZZLE 004 — THE LAST WITNESS

    "last-witness": {
        id: "last-witness",
        number: "004",
        title: "THE LAST WITNESS",
        category: "Detective",
        difficulty: "Medium",
        xp: 200,
        estimatedTime: "10–15 MIN",

        subtitle:
            "Three witnesses. Three statements. Only one person is telling the truth.",

        story: `
A valuable object disappeared from a private study.

Three people were present in the building that evening.

Each person gave a statement to the investigator.

The investigator discovered that exactly ONE statement is true.

Your task is to identify the only truthful witness.
        `,

        heroImage: "../images/puzzles/last-witness/witness-hero.jpg",

        evidence: [
            {
                title: "EVIDENCE 001 — THE STATEMENTS",
                text: `
WITNESS A:
"B took the object."

WITNESS B:
"I did not take the object."

WITNESS C:
"A is lying."

Only ONE of these three statements is true.
                `,
                image: "../images/puzzles/last-witness/witness-room.jpg",
                caption: "THE INTERROGATION ROOM"
            },

            {
                title: "EVIDENCE 002 — INVESTIGATION RECORD",
                text: `
The investigator confirmed:

- There was only one person responsible.
- Exactly one witness statement is true.
- The guilty person is one of the three witnesses.

Analyze all three statements carefully.
                `,
                image: "../images/puzzles/last-witness/witness-records.jpg",
                caption: "WITNESS RECORDS"
            }
        ],

        question: "Who is the guilty witness?",

        answer: "B",

        hints: [
            "Test each possible guilty person and count how many statements become true.",
            "If C is guilty, A's statement is true, B's statement is true, and C's statement is false. Try another possibility."
        ]
    },


    // PUZZLE 005 — THE FORGOTTEN PASSWORD

    "forgotten-password": {
        id: "forgotten-password",
        number: "005",
        title: "THE FORGOTTEN PASSWORD",
        category: "Cryptography",
        difficulty: "Hard",
        xp: 350,
        estimatedTime: "15–20 MIN",

        subtitle:
            "A forgotten password. A hidden digital key. Decode the final access phrase.",

        story: `
An old computer was recovered from an abandoned office.

The system is locked.
The password hint is stored in a text file.

The file contains a sequence of hexadecimal values.

A note beside the computer reads:

"Computers speak in numbers, but the answer is a word."

Decode the sequence to recover the password.
        `,

        heroImage: "../images/puzzles/forgotten-password/password-hero.jpg",

        evidence: [
            {
                title: "EVIDENCE 001 — THE COMPUTER",
                text: `
The recovered computer displays:

ACCESS DENIED

PASSWORD REQUIRED

A text file named KEY.txt was found on the desktop.
                `,
                image: "../images/puzzles/forgotten-password/password-screen.jpg",
                caption: "LOCKED COMPUTER"
            },

            {
                title: "EVIDENCE 002 — THE HEX KEY",
                text: `
The text file contains:

53 45 43 52 45 54

The note underneath says:

"Read these values as hexadecimal ASCII."
                `,
                image: "../images/puzzles/forgotten-password/password-lock.jpg",
                caption: "THE ENCRYPTED KEY"
            }
        ],

        question:
            "Decode the hexadecimal ASCII values. What is the password?",

        answer: "SECRET",

        hints: [
            "Each pair of hexadecimal digits represents one ASCII character.",
            "Convert each hexadecimal value into its ASCII character."
        ]
    },


    // PUZZLE 006 — THE BLACK CHAMBER

    "black-chamber": {
        id: "black-chamber",
        number: "006",
        title: "THE BLACK CHAMBER",
        category: "Escape Challenge",
        difficulty: "Expert",
        xp: 500,
        estimatedTime: "20–30 MIN",

        subtitle:
            "Six symbols. One hidden order. Escape before the chamber seals forever.",

        story: `
You wake up inside a dark underground chamber.

There is no visible exit.

A metal panel is installed in the center of the room.
It contains four empty positions.

Around the chamber, four symbols are engraved into the walls.

A message appears on the panel:

"Knowledge opens the door.
Order reveals the way."

Find the correct sequence to escape.
        `,

        heroImage: "../images/puzzles/black-chamber/chamber-hero.jpg",

        evidence: [
            {
                title: "EVIDENCE 001 — THE CHAMBER",
                text: `
The chamber contains four symbols:

SUN
MOON
STAR
KEY

Each symbol represents a number.
                `,
                image: "../images/puzzles/black-chamber/chamber-door.jpg",
                caption: "THE BLACK CHAMBER"
            },

            {
                title: "EVIDENCE 002 — THE WALL MESSAGE",
                text: `
An inscription reads:

"The day begins with light.
The night follows the day.
The stars appear after darkness.
The key comes last."

Arrange the four symbols according to the message.
                `,
                image: "../images/puzzles/black-chamber/chamber-lock.jpg",
                caption: "THE CHAMBER INSCRIPTION"
            }
        ],

        question:
            "Enter the four symbols in the correct order, separated by spaces.",

        answer: "SUN MOON STAR KEY",

        hints: [
            "The inscription describes a sequence.",
            "Follow the exact order in which the four symbols are mentioned."
        ]
    }

};
