

// 🔊 Speak function
function speak(text){
  let speech = new SpeechSynthesisUtterance();
  speech.text = text;
  speech.lang = "en-US";
  window.speechSynthesis.speak(speech);
}

// 🎤 Start listening
function start(){

  let recognition = new webkitSpeechRecognition();
  recognition.lang = "en-US";

  recognition.onresult = function(event){

    let command = event.results[0][0].transcript;
    document.getElementById("text").innerHTML = command;

    command = command.toLowerCase();

    // 👋 Greetings
    if(command.includes("hello") || command.includes("hi")){
      speak("Hello, I am MJ assistant");
    }

    // ▶ YouTube
    else if(command.includes("open youtube")){
      speak("Opening YouTube");
      window.open("https://youtube.com");
    }

    // 🔍 Google
    else if(command.includes("open google")){
      speak("Opening Google");
      window.open("https://google.com");
    }

    // 🕒 Time
    else if(command.includes("time")){
      let time = new Date().toLocaleTimeString();
      speak("Current time is " + time);
    }

    // 📘 Facebook
    else if(command.includes("open facebook")){
      speak("Opening Facebook");
      window.open("https://facebook.com");
    }

    // 🎵 Music
    else if(command.includes("play music")){
      speak("Playing music on YouTube");
      window.open("https://youtube.com/results?search_query=music");
    }

    // 🤷 Unknown command
    else{
      speak("Sorry, I did not understand that");
    }

  }

  recognition.start();
}

