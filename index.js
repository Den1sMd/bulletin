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