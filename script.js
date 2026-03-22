(function (){
    var names = ["Bill", "John", "Jen", "Jason", "Paul", "Frank", "Steven", "Larry", "Paula", "Laura", "Jim"];

    for (var i = 0; i < names.length; i++) {

  
  if (names[i].charAt(0) === "J" || names[i].charAt(0) === "j") {
    byeSpeaker.speak(names[i]);
  } 
  else {
    helloSpeaker.speak(names[i]);
  }
    }

    console.log("Additional selection: counting vowels in names");

    for (var i = 0; i < names.length; i++) {
        var name = names[i].toLowerCase();
        var vowelCount = 0;
        
        for (var j = 0; j < name.length; j++) {
            if (name.charAt(j) === 'a' || name.charAt(j) === 'e' || name.charAt(j) === 'i' || name.charAt(j) === 'o' || name.charAt(j) === 'u') {
                vowelCount++;
            }
        }

            if (vowelCount >= 2) {
            console.log(name + " has many vowels");
            } 
            else {
            console.log(name + " has few vowels");
            }


    }
})();