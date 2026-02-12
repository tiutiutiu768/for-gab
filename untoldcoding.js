const text =
  "Here a letter for the cutest guy,       In all honesty I have nothing to say, Im not romantic either HAAHAHAHAHAHHAHA, lets just rewind yea?              Im actually just a half dead person that somewhat got to life through grade 10, but  even as Im writing… Im now 2/3 dead, thanks to you.    I really wanted to heal myself, sometimes I want to have this kind of specific peace you know. The kind of peace where I could finally breathe even in my lowest. Thank you for being there with me, as you already know Im a very avoidant person nor would I tell my traumatic shits showing vulnerability. I know that I cant tell you, show you, love you as much as I want too, simply because its hard for me to do so, but just remember that even when its hard to love you, or when its easy, or when you feel insecure, or you tease me ( yes I’m annoyed ) I’ll still love you in the same constant manner, even if Ill hate you over an argument, there would always be Kris somewhere loving you even if I don’t show or say it properly. I guess this letter is evidence?"
const paragraph = text.split("");

let i = 0;

function dashOut(arr) {
  if (i < arr.length) {
    console.log(arr[i]);
    document.querySelector(".textCont").textContent += arr[i];

    i++;
    console.log("The i count: " + i);
    setTimeout(function () {
      dashOut(arr);
    }, interval(arr[i]));
  }
}

function interval(letter) {
  console.log(letter);
  if (letter == ";" || letter == "." || letter == ",") {
    return Math.floor(Math.random() * 500 + 500);
  } else {
    return Math.floor(Math.random() * 130 + 5);
  }
}

function startFromBegin() {
  i = 0;
  dashOut(paragraph);
}

startFromBegin();