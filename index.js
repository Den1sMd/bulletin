const student = require("./student.json")

const compres = JSON.stringify(student);

const nomenmaj = student.nom.toUpperCase();


console.log(`${student.prenom}, ${nomenmaj}`)
console.log(`${student.dob}`)
//console.log(notes("histoire"));
//console.log(notes("mathématiques"));
//console.log(notes("anglais"));
//console.log(notes("francais"));
//console.log(notes("arts"));
//console.log(notes("musique"));
//console.log(notes("physique"));
//console.log(notes("sport"));


for (let index = 0; index < Object.keys(student.notes).length; index++) {
    console.log(Object.keys(student.notes)[index]);
    console.log(Object.values(student.notes)[index]);
}


function notes(matiere) {
    
    console.log(capitalizeFirstLetter(matiere));
    switch (matiere) {
        case "histoire":
            for (let index = 0; index < student.notes.histoire.length; index++) {
                console.log(student.notes.histoire[index]);
            }
            break;

        case "mathématiques":
            for (let index = 0; index < student.notes.mathématiques.length; index++) {
                console.log(student.notes.mathématiques[index]);
            }
            break;

        case "anglais":
            for (let index = 0; index < student.notes.anglais.length; index++) {
                console.log(student.notes.anglais[index]);
            }
            break;

        case "francais":
            for (let index = 0; index < student.notes.francais.length; index++) {
                console.log(student.notes.francais[index]);
            }
            break;

        case "arts":
            for (let index = 0; index < student.notes.arts.length; index++) {
                console.log(student.notes.arts[index]);
            }
            break;

        case "musique":
            for (let index = 0; index < student.notes.musique.length; index++) {
                console.log(student.notes.musique[index]);
            }
            break;

        case "physique":
            for (let index = 0; index < student.notes.physique.length; index++) {
                console.log(student.notes.physique[index]);
            }
            break;

        case "sport":
            for (let index = 0; index < student.notes.sport.length; index++) {
                console.log(student.notes.sport[index]);
            }
            break;

        default:
            console.log("aucune matiére existante a ce que tu a mit.");
            break;
    }
}
