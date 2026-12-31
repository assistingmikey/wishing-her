/* ============================================================
   PERSONALIZE YOUR GIFT HERE  ✦
   Change these few lines, save, refresh — that's it.
   ============================================================ */

window.LOVE_CONFIG = {
  /* YOUR FIREWORK SOUNDS. Put your files in assets/sounds/ with these names.
     boom = played at every burst. launch = played as a rocket goes up (optional;
     use [] for none). List several files to have them picked at random. */
  sounds: {
    boom: ["assets/sounds/boom.mp3"],
    launch: ["assets/sounds/launch.mp3"],
    volume: 0.8,
  },

  /* Who this little website is for. Appears in the header, tab title,
     and the letter's greeting ("My dearest love,"). */
  to: "NEELM",

  /* Your name. It appears under "Forever yours," in the letter.
     Leave it empty ("") and it will read "with all my heart" instead. */
  from: "",

  /* The year on the page. "auto" picks the upcoming New Year
     (December 2026 → 2027, January 2027 → 2027). */
  year: "2027",

  /* ------------------------------------------------------------
     CHAPTER TWO · OUR PHOTO ALBUM
     Your album holds up to 10 photos, one page each (cover, ten
     photos and a closing page). Each line below is one photo:

       { src: "assets/album/01.jpg", caption: "where it all began", date: "The first hello" },

     • src     – path to your photo. A 4:3 landscape looks best
                 (~1200×900 px, under ~500 KB keeps it quick).
     • caption – the handwritten line under the photo (optional).
     • date    – a tiny label above the caption (optional).
     • alt     – what the photo shows, for screen readers (optional).

     Two easy ways to add your ten photos:
       1. Replace the files assets/album/01.jpg … 10.jpg with your own
          (keep the same names). Nothing else to change.
       2. Or put your photos in assets/ (any names) and edit the list
          below. Add a line to add a photo, delete a line to remove one.
     ------------------------------------------------------------ */
  album: {
    coverKicker: "Our Album",
    coverTitle: "Niluuu✨",
    coverSubtitle: "a little book of favourite days",
    closingTitle: "…and the best is yet to come.",
    closingText: "Every picture with you is my favourite one.",
    photos: [
      { src: "assets/album/1.jpg", caption: "Us, being us" },
      { src: "assets/album/2.jpg", caption: "My favourite shoulder to lean on" },
      { src: "assets/album/3.jpg", caption: "Just Niluuu" },
      { src: "assets/album/4.jpg", caption: "Those eyes" },
      { src: "assets/album/5.jpg", caption: "Flower girl" },
    ],
  },

  /* OPTIONAL — rewrite the words without touching the HTML.
     Delete a line (or leave it out) to use the original wording. */
  // heroMessage: "May the year ahead be as gentle, bright, and beautiful as you are to me. Here’s to us — to every little adventure, and to a thousand more sunsets together.",
  // photoNote: "Of all the moments I’m thankful for, every single one has you in it. Here’s to more laughter, more adventures, and a whole new year of us.",
};
