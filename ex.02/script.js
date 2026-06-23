const artistas = ["Inês Brasil", "Gretchen", "andressa urach", 
    "valesca popozuda", "mc mirella","anitta", "pablo vittar", "ludmilla", "lexa"];

for (let i = 0; i < artistas.length; i++) {
    document.getElementById("lista1").innerHTML += "<li>" + artistas[1] + "</li>" +
    artistas[i] + "</li>";
}

let i = 0;
while (i <artistas.length){
    document.getElementById("lista2").innerHTML += "<li>" + artistas[1] + "</li>" +
    artistas[i] + "</li>";
    i++;
}

let j = 0;

do {
    document.getElementById("lista3").innerHTML += "<li>" + artistas[j] + "</li>" +
    artistas[i] + "</li>";
    j++;
}while (j < artistas.length);

artistas.forEach(function (artistas) {
    document.getElementById("lista4").innerHTML += "<li>" + artista + "</li>";
});