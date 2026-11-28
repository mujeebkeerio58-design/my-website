<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>10 quistions & answers</title>
</head>
<body>
    <h1>10 quistions & answers</h1>let questions = [
    { q: "1. Pakistan ka Capital kya hai?", a: "Islamabad" },
    { q: "2. Pakistan ka National Game kya hai?", a: "Hockey" },
    { q: "3. HTML ka full form kya hai?", a: "HyperText Markup Language" },
    { q: "4. 2 + 2 kitne hote hain?", a: "4" },
    { q: "5. Duniya ka sab se bara Samandar konsa hai?", a: "Pacific Ocean" },
    { q: "6. Computer ka dimagh kise kehte hain?", a: "CPU ko" },
    { q: "7. Quran Pak ki pehli Surah konsi hai?", a: "Surah Al-Fatiha" },
    { q: "8. Pakistan kab azaad hua?", a: "14 August 1947" },
    { q: "9. Google ke malik ka naam kya hai?", a: "Sundar Pichai (CEO)" },
    { q: "10. Pani ka formula kya hai?", a: "H2O" }
];

let box = document.getElementById("box");

questions.forEach(function(item){
    box.innerHTML += "<h3>" + item.q + "</h3>" + "<p><b>Jawab:</b> " + item.a + "</p><hr>";
});
    <div id="box"></div>

    <script src="app.js"></script>
    
</body>
</html>
