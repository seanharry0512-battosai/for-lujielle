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
      "Happy Birthday, Lujielle! I hope today brings you as much happiness as you deserve. I made this little surprise for you, and I hope it makes your day a little more special.",
    buttonLabel: "Open Your Surprise ♡",
  },

  home: {
    subtitle: "A little something for someone I'm genuinely glad to have met.",
    footer: "Made with a little bit of code and a lot of thought, just for you.",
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
      "Write your real message here. Say what you admire about her, a memory you share, and what you wish for her this year.",
      "Each paragraph in this list appears one after another.",
    ],
    closing: "Happy birthday. With all my heart,",
    signature: "Your name",
  },
};

export default siteConfig;