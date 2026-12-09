export interface Project {
  slug: string; // used in the URL: /projects/<slug>
  title: string;
  description: string; // short summary for cards
  tags: string[];
  repoUrl?: string; // GitHub repo
  liveUrl?: string; // Netlify (or other) deployed site
  image?: string; // path inside /public, e.g. "/projects/my-app.png"
  featured?: boolean;

  // Optional details for the project's own page. Sections only show if filled in.
  overview?: string; // longer explanation: what it is and why you built it
  features?: string[]; // bullet list of what it can do
  challenges?: string; // what was hard / what you learned
  tryIt?: string[]; // short tips for visitors who open the live demo
  gallery?: { src: string; caption: string }[]; // extra screenshots inside /public
}

export const projects: Project[] = [
  {
    slug: "midi-sequencer",
    title: "MIDI Sequencer",
    description:
      "A lightweight, browser-based MIDI sequencer and editor with 8 tracks, a piano roll, mixer, playlist and MIDI keyboard recording.",
    tags: ["TypeScript", "TSX", "JSON", "CSS", "MIDI"],
    liveUrl: "https://midisequencer.netlify.app",
    image: "/projects/midi-sequencer.png.png",
    // repoUrl: "https://github.com/Felipe-Gabi/<repo-name>",
    featured: true,
    overview:
      "MIDI Sequencer is a lightweight web-based MIDI sequencer and editor with 8 tracks and a free, open-source General MIDI sound source. It is aimed at composers and students who want easy access to MIDI editing, without the overwhelming need to pick plugins or own a powerful computer. You can start composing a full song right in the browser and export it as a MIDI file. I built it with the help of Claude AI.",
    features: [
      "8 tracks: 7 instrument tracks and 1 drum track, each with its own General MIDI instrument",
      "Piano roll with Draw, Paint, Delete, Select, Mute and Slice tools, plus snap-to-grid and zoom",
      "Writing helpers: Scale highlighting, one-click Chord stamping, Ghost notes from other tracks and a velocity lane",
      "Quick fixes such as Quick quantize, Legato, Randomize velocity and Humanize",
      "Patterns and a Playlist to arrange patterns into a full song, with PAT and SONG playback modes",
      "Mixer with volume, pan, mute and solo per channel, plus a master control",
      "Record from a MIDI keyboard with count-in, metronome and latency calibration",
      "Import and export standard MIDI files, plus drag and drop for MIDI and project files",
      "Autosave in the browser and downloadable project files, with undo and redo",
      "Keyboard shortcuts, several themes, and a UI in English, Portuguese, Spanish and Japanese",
    ],
    tryIt: [
      "Use Chrome, Edge or Firefox. Other browsers may not play sound or connect a MIDI keyboard.",
      "Click once on the page. Browsers only allow sound after a click, and the instrument sounds (about 40 MB) load in the background.",
      "Pick a track, press P for the Draw tool, click the grid to place notes, then press Space to listen.",
      "No MIDI keyboard needed. Draw with the mouse or click the piano keys on the left.",
      "Your work autosaves in your browser. Use File > Save project file to keep a copy.",
    ],
    gallery: [
      {
        src: "/projects/midi-sequencer-theme-dark.png",
        caption: "LCD inspired theme (English)",
      },
      {
        src: "/projects/midi-sequencer-theme-light.png",
        caption: "2000's inspired theme (English)",
      },
      {
        src: "/projects/midi-sequencer-japanese.png",
        caption: "Moder night theme with the interface in Japanese",
      },
    ],
    challenges:
      "Getting the sound to work was the first big hurdle. The other was learning how to translate what I wanted into clear instructions for the AI, and making sure the project grew in small steps so I could keep testing it as it evolved.",
  },
];
