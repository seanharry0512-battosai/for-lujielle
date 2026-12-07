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
      { src: asset("/images/photo1.jpg"), caption: "" },
       { src: asset("/images/photo2.jpg"), caption: "" },
      { src: asset("/images/photo3.jpg"), caption: "" },
      { src: asset("/images/photo4.jpg"), caption: "" },
      { src: asset("/images/photo5.jpg"), caption: "" },
    ],
  },

  // OLD single-song section. The SONGS screen does not read it any more (Statue is copied into
  // the "songs" list below). Safe to delete later.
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

  // ===== SONGS: the playlist shown on the SONGS screen (three songs, in this order) =====
  // "message" can be one string, or a list of strings where each one is its own paragraph.
  // "intro" (optional) overrides the shared "snippet" line shown above that song's player.
  songs: {
    heading: "SONGS",
    intro: "", // optional line under the heading; leave empty to hide it
    // Shown above the player of EVERY song. A song can use its own "intro" line instead.
    snippet: "Just a little snippet of a song I wanted to dedicate to you. I hope you like it.",
    unavailable: "This song couldn't be loaded right now.",
    tracks: [
      {
        id: "statue",
        title: "Statue",
        artist: "Lil Eddie",
        artwork: asset("/images/album.jpg"),
        audioFile: asset("/audio/song.mp3"),
        message: [
          "I chose this song because it reminds me of how I see you. One of the first things that comes to mind whenever I think of you is how beautiful you are. Not just because of how you look, but because there's something about you that naturally catches my attention. Sometimes, I honestly find myself admiring you without even realizing it.",
          "I guess that's one of the reasons this song makes me think of you. It captures that feeling of being amazed by someone's beauty, and that's exactly how I see you. So whenever you listen to this song, I hope you remember that someone genuinely admires you more than words can explain.",
        ],
      },
      {
        id: "stuck",
        title: "Stuck",
        artist: "LANY",
        artwork: asset("/images/Stuck.jpg"),
        audioFile: asset("/audio/Stuck.mp3"),
        message:
          "I chose this song because it reminds me of how easily you can stay on my mind. There's just something about you that makes me want to know you more and spend more time with you. I guess some people just leave a special kind of impression, and you're one of them. ",
      },
      {
        id: "way-back-into-love",
        title: "Way Back Into Love",
        artist: "Hugh Grant and Haley Bennett",
        artwork: asset("/images/Way-Back-Into-Love.jpg"),
        audioFile: asset("/audio/Way-Back-Into-Love.mp3"),
        message:
          "I chose this song because, somehow, it reminds me of you. Whenever I listen to it, I find myself thinking about you and how much I've come to like you. I guess there's something about the song that captures the feeling of slowly opening yourself up to someone again and finding happiness in getting to know them. I don't know how to explain it exactly, but this song just feels a little more special because you come to mind whenever I hear it. ",
      },
    ],
  },

     letter: {
    title: "Happy Birthday, Lujielle",
    paragraphs: [
      "Dear Luj,",
      "First of all, I hope you have the happiest birthday! I hope this day reminds you of how loved, appreciated, and special you are. You deserve all the good things life has to offer, and I genuinely hope that this new chapter brings you more happiness, peace, success, and beautiful experiences.",
      "I also want to take this opportunity to tell you how happy I am that I got the chance to know you. Even though we're still getting to know each other, I'm glad that our paths crossed. I enjoy our conversations, the little things you share with me, and simply having the opportunity to know more about you. I hope we get to make more memories and share more moments together.",
      "And just in case you need a little reminder, I still like you, Luj. I like you for who you are, and my interest in you is still genuine. I know we don't have to rush anything, and I'm more than happy to take our time and continue getting to know each other. I just want you to know that you're someone I genuinely want to know more about.",
      "I also wish I could give you a gift in person, but honestly, I wasn't sure what you'd like since I'm still getting to know your preferences. I didn't want to just pick something without knowing if you'd actually like it. Hopefully, someday, when I know you even better, I can give you something that you'll genuinely love. For now, I hope this little website can serve as my simple birthday gift to you.",
      "I hope you never forget how wonderful you are. Keep being yourself, keep pursuing the things that make you happy, and never stop believing in yourself. I'll always be rooting for you and wishing you the best.",
      "Once again, happy birthday, Lujielle! I hope you enjoy every little surprise I've prepared for you. You deserve a beautiful day and so much more.",
    ],
    closing: "With all my heart,",
    signature: "Harry",
  },
};

export default siteConfig;
