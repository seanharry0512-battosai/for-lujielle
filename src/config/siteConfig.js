// ✎ EDIT EVERYTHING ABOUT HER HERE. You never need to touch the components to change content.
// Photos go in public/images/, music goes in public/audio/.
// Write paths starting with "/" inside asset(...), like asset("/images/her-photo.jpg").

// Makes image/audio paths work on your computer AND on GitHub Pages.
const asset = (path) => (path ? import.meta.env.BASE_URL + path.replace(/^\//, "") : "");

const siteConfig = {
  name: "Lujielle",
    // ===== LOGIN: change the name and password here, and only here =====
  login: {
    name: "lujielle", // case-sensitive
    password: "prettyluj@20th", // case-sensitive
    title: "Unlock Your Surprise",
    subtitle: "Type your name and password to open it.",
    buttonLabel: "Unlock ♡",
    errorMessage: "Oops! That's not quite right. Try again! ♡",
  },
    secret: {
    heading: "You found me! ♡",
    message:
      "If you found this little surprise, then here's another reminder that you're someone worth appreciating. I'm genuinely glad I got the chance to know you, and I hope you never forget how wonderful you are. Keep being you, Lujielle. ♡",
    footer: "A little message hidden just for you.",
  },

  closing: {
    heading: "That's all for you, Lujielle. ♡",
    message:
      "I may not have been able to give you everything in person, but I hope this little corner of the internet reminds you how special your day is. Happy Birthday once again, Lujielle. ♡",
  },
  // ===================================================================

  welcome: {
    picture: asset("/images/her-photo.jpg"),
    greeting:
      "Happy Birthday, Lujielle! I hope today brings you as much happiness as you deserve. I made this little surprise for you, and I hope it makes your day a little more special.",
    buttonLabel: "Open Your Surprise ♡",
  },

  home: {
    subtitle: "A little something for someone I'm genuinely glad to have met.",
    footer: "Made with a little bit of code and a lot of thought, just for you.",
  },

    flower: {
    name: "White Roses & Pink Tulips",
    image: asset("/images/flower.jpg"),
    message:
      "I may not be able to hand you a bouquet today, but I still wanted you to receive flowers on your special day. So here's a little digital bouquet, chosen with you in mind. I hope it brings even a small smile to your face, just like the thought of you does to mine. ",
  },

   gallery: {
    title: "YOUR LITTLE GALLERY",
    intro:
      "A little collection of my favorite pictures of you. Each one has something that makes me smile, and I just wanted to keep these moments in one place. I hope you don't mind me sharing a few of the pictures I find lovely.",
    closing:
      "And that's a little collection of the pictures I love seeing. I hope you never forget how lovely you are, both in these pictures and beyond them. Keep being you, Lujielle.",
    // One line per photo: the file in public/images/ and its caption (use "" for no caption).
    photos: [
      { src: asset("/images/photo1.jpg"), caption: "Tita Vibes" },
       { src: asset("/images/photo2.jpg"), caption: " Cute" },
      { src: asset("/images/photo3.jpg"), caption: "" },
      { src: asset("/images/photo4.jpg"), caption: "" },
      { src: asset("/images/photo5.jpg"), caption: "" },
    ],
  },

  song: {
    title: "Statue",
    artist: "Lil Eddie",
    artwork: asset("/images/album.jpg"),
    audioFile: asset("/audio/song.mp3"), // use "" if you have no file yet
    beforePlaying:
      "Just a little snippet of a song I wanted to dedicate to you. I hope you like it.",
    // Each item in this list is its own paragraph.
    explanation: [
      "I chose this song because it reminds me of how I see you. One of the first things that comes to mind whenever I think of you is how beautiful you are. Not just because of how you look, but because there's something about you that naturally catches my attention. Sometimes, I honestly find myself admiring you without even realizing it.",
      "I guess that's one of the reasons this song makes me think of you. It captures that feeling of being amazed by someone's beauty, and that's exactly how I see you. So whenever you listen to this song, I hope you remember that someone genuinely admires you more than words can explain.",
    ],
  },

  letter: {
    title: "Happy Birthday, Lujielle",
    paragraphs: [
      "Dear Lujielle,",
      "working on it",
    
    ],
    closing: "Happy birthday.",
    signature: "Harry",
  },
};

export default siteConfig;