// ✎ EDIT EVERYTHING ABOUT HER HERE. You never need to touch the components to change content.
// Photos go in public/images/, music goes in public/audio/.
// Write paths starting with "/" inside asset(...), like asset("/images/her-photo.jpg").

// Makes image/audio paths work on your computer AND on GitHub Pages.
const asset = (path) => (path ? import.meta.env.BASE_URL + path.replace(/^\//, "") : "");

const siteConfig = {
  name: "Lujielle",

  welcome: {
    picture: asset("/images/her-photo.jpg"),
    greeting:
      "Today is a little more special because it’s your day. I made something small for you. I hope you like it.",
    buttonLabel: "Open Your Surprise ♡",
  },

  home: {
    subtitle: "A small corner of the internet, just for you.",
  },

  flower: {
    name: "Red Roses",
    image: asset("/images/flower.jpg"),
    message:
      "Just like these roses, you make my life brighter, softer, and more beautiful.",
  },

  gallery: [
    { src: asset("/images/photo1.jpg"), caption: "You, laughing" },
    { src: asset("/images/photo2.jpg"), caption: "Golden hour" },
    { src: asset("/images/photo3.jpg"), caption: "My favorite day" },
  ],

  song: {
    title: "Your Song Title",
    artist: "Artist Name",
    artwork: asset("/images/album.jpg"),
    audioFile: asset("/audio/song.mp3"), // use "" if you have no file yet
    explanation:
      "I chose this song because it reminds me of you. Replace this with your own reason.",
  },

  letter: {
    title: "Happy Birthday, Lujielle",
    paragraphs: [
      "Dear Lujielle,",
      "Write your real message here. Say what you admire about her, a memory you share, and what you wish for her this year.",
      "Each paragraph in this list appears one after another.",
    ],
    closing: "Happy birthday. With all my heart,",
    signature: "Your name",
  },
};

export default siteConfig;