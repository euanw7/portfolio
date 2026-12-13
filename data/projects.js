/* =====================================================================
   PROJECTS
   Each entry becomes a card in the Projects section; clicking a card
   opens the full details. No build step: save and refresh.

   FIELDS
   ------
   name        Project title.
   type        Short label, e.g. "Web App", "Game", "Dissertation".
   category    Which group the card appears in, in this order:
                 featured  a large card at the top for your main work
                 client    client websites
                 games     video games
                 tools     tools & apps (also used if left out)
               Within a group, cards keep the order they have here.
               Group headings are the group* labels in lang/*.js.
   origin      Optional. The name of another project this one grew out
               of, e.g. origin: "Site Management App". That project is
               then shown as a "Where it started" link on this card
               instead of as a card of its own.
   year        Year or any short label (e.g. "2024–25"), or null.
   accent      "orange" or "blue": the card's ink colour.
   image       Optional screenshot, e.g. "assets/projects/foo.png".
               Shown at the top of the card and in the details view.
               Landscape images around 16:10 fit best (e.g. 1600x1000);
               other shapes are cropped to fit. null for none.
               Paths are case-sensitive on GitHub Pages.
   video       Optional looping clip used instead of the image, e.g.
               "assets/projects/foo.mp4". Plays muted and on repeat
               while on screen, with a pause button. If you also set
               image, it's shown while the video loads and to visitors
               who've turned off animations. Keep clips short and small
               (ideally under 5 MB) and save them as MP4 (H.264).
   status      Optional. Set to "comingSoon" to show a Coming Soon
               banner instead of the project's image or video.
   imageAlt    Optional. Describes the image or video for screen
               readers. Defaults to "Screenshot of <name>" (or
               "Video of <name>").
   duotone     Optional. true prints the image or video in the accent
               ink (riso style) instead of full colour.
   summary     One or two sentences shown on the card.
   description Longer text shown in the details view.
   highlights  Bullet points shown in the details view.
   stack       Technologies used.
   links       Optional. Any of:
                 website  the live site, e.g. "https://example.com"
                 demo     a live demo or playable build
                 repo     source code
                 writeup  a blog post or write-up
               Leave out what you don't have. A website (or, failing
               that, a demo) also gets a "Visit site" / "Live demo"
               link right on the card; all links appear in the details.
               e.g. links: { website: "https://example.com", repo: "https://github.com/..." }
   ===================================================================== */

window.PROJECTS = [
  {
    name: "Coach Carys Website",
    type: "Website",
    category: "client",
    year: 2026,
    company: "Freelance",
    accent: "orange",
    summary:
      "A one-page site for a personal trainer in Caerphilly, covering training options, client results and how to get started.",
    description:
      "A freelance project for Carys Watkins, a personal trainer and co-owner of PA Fitness in Caerphilly. The bold black, white and pink design is taken from the trainer's and the gym's social media, and the page takes visitors from training options and four steps to get started, through results, the gym and FAQs, to getting in touch.",
    highlights: [
      "Brand look (black, white and hot pink) drawn from the client's socials",
      "Training options, a four-step \"how it works\" and FAQs",
      "Results gallery and a section on the PA Fitness gym",
      "Contact by WhatsApp, email or Instagram",
      "Structured data so search engines can show the trainer and gym",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    // links: {website:"https://coachcarys.co.uk/"},
    image: "assets/projects/coach-carys-website.png",
    status: "comingSoon",
  },
  {
    name: "Caerphilly Community Gym Website",
    type: "Website",
    category: "client",
    year: 2026,
    company: "Freelance",
    accent: "orange",
    summary:
      "A website for Caerphilly Community Gym, presenting its services and how to get in touch.",
    description:
      "A freelance project for Caerphilly Community Gym, currently in progress.",
    highlights: [
      "Modern, responsive design",
      "Clear presentation of the CIC's services",
      "Easy-to-find contact details",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    // links: {website:"https://charity.co.uk/"},
    image: "assets/projects/charity-website.png",
    status: "comingSoon",
  },
  // {
  //   name: "Concrete Barbers Website",
  //   type: "Website",
  //   category: "client",
  //   year: 2026,
  //   company: "Freelance",
  //   accent: "orange",
  //   summary:
  //     "A one-page site for a barber shop in Caerphilly, with prices for each barber, Booksy booking and a gallery of their work.",
  //   description:
  //     "A freelance project for Concrete Barbers in Caerphilly. A one-page site covering the shop, prices for each barber, the team, a gallery of their work, customer reviews and how to find them, with bookings going through the shop's existing Booksy page.",
  //   highlights: [
  //     "Prices for each barber, switchable with tabs",
  //     "Booking links straight to the shop's Booksy page",
  //     "Team, gallery with a lightbox, and customer reviews",
  //     "Embedded map and local-business structured data for search",
  //     "Plain HTML, CSS and JavaScript with no build step",
  //   ],
  //   stack: ["HTML", "CSS", "JavaScript"],
  //   links: {website:"https://euanw7.github.io/concrete-barbers-website/"},
  //   image: "assets/projects/concrete-barbers-website.png",
  // },
  {
    name: "Draig360",
    type: "Web App",
    category: "featured",
    origin: "Site Management App",
    year: 2026,
    company: "Freelance",
    accent: "blue",
    image: null,
    summary:
      "A full-stack web application for construction companies, built to manage jobs, employees and materials.",
    description:
      "A freelance project based on my dissertation, which I continue to develop.",
    highlights: [
      "Live application with multiple customers.",
      "Control over warehouse stock and materials.",
      "End-to-end job lifecycle and quality management.",
      "Employee scheduling, time logging, and job assignment.",
      "Report exports to PDF and Excel.",
      "Customisable dashboards and analytics.",
      "Responsive design for mobile and tablet.",
      "User authentication and role-based access control.",
    ],
    stack: ["React", "Vite", "Node.js", "Express", "MySQL", "Tailwind CSS"],
    links: {website:"https://draig360.co.uk/"},
    image: "assets/projects/draig360-landing-page.png",
  },
  {
    name: "Lunar Lander",
    type: "2D Game",
    category: "games",
    year: 2026,
    company: "Personal",
    accent: "blue",
    image: null,
    summary:
      "A 2D lunar lander game developed in Unity.",
    description:
      "A 2D lunar lander game built in Unity where the player controls a spacecraft and can fly around a 2D environment of planets, moons, and asteroids. ",
    highlights: [
      "Custom-built gravity and physics-based flight mechanics",
      "Fuel management and boost power-ups",
      "Multiple planets, moons, and asteroids that orbit each other"
    ],
    stack: ["C#", "Unity"],
    video: "assets/projects/lunar-lander.mp4",
  },
  {
    name: "NFC Portal Reader",
    type: "Desktop App",
    category: "tools",
    year: 2026,
    company: "Personal",
    accent: "orange",
    image: null,
    summary:
      "A Python app that reads NFC Skylanders figures from a USB Portal of Power, keeps a collection of them, and summons each one as a desktop companion.",
    description:
      "A personal project that talks to the Skylanders Portal of Power directly over USB HID. Place an NFC figure on the portal and the app identifies it, adds it to your collection and dumps its data. A small animated version of the character then climbs out of a portal on your desktop, wanders around and stands on top of your open windows.",
    highlights: [
      "Speaks to the portal's USB protocol directly, on Windows, Linux and WSL",
      "Identifies figures and keeps a collection of every one scanned",
      "Full figure dumps saved as raw binaries and annotated hex, read-only",
      "Animated desktop companions that walk along, ride and fall off open windows",
      "Reconnects automatically if the portal is unplugged"
    ],
    stack: ["Python", "Tkinter", "hidapi"],
    video: "assets/projects/sky_portal.mp4",
  },
  {
    name: "Site Management App",
    type: "Dissertation",
    category: "tools",
    year: 2025,
    accent: "orange",
    image: null,
    summary:
      "A full-stack web app that brought a construction company's scattered tools and manual processes into one platform.",
    description:
      "My dissertation: a custom web application for a local construction company. It consolidated several fragmented tools and manual processes into a centralised, user-friendly platform tailored to how the company works day to day, improving task coordination, data accuracy and overall efficiency.",
    highlights: [
      "End-to-end job lifecycle management",
      "Quality assurance tracking",
      "Employee scheduling and job assignment",
      "Time logging against specific projects",
      "Report exports to PDF and Excel",
    ],
    stack: ["Laravel", "MySQL", "Tailwind CSS"],
    links: {repo:"https://github.com/euanw7/site-manager"},
  },
  {
    name: "Game Compilation",
    type: "2D Games",
    category: "games",
    year: 2025,
    company: "Personal",
    accent: "blue",
    image: null,
    summary:
      "A compilation of 2D games built in Unity.",
    description:
      "A collection of 2D games developed in Unity, showcasing various gameplay mechanics and design principles. Created as a personal project to refresh and expand my skills in game development.",
    highlights: [
      "A menu to select from a variety of 2D games",
      "Games include Pong, Snake, Breakout, and Flappy Bird clones",
      "Each game demonstrates different gameplay mechanics and design principles",
      "Each game has separate highscores and settings",
      "The Flappy Bird clone has a character customiser"
    ],
    stack: ["C#", "Unity"],
    video: "assets/projects/beginner-games.mp4",
  },
  {
    name: "Language Learning App",
    type: "Desktop App",
    category: "tools",
    year: 2025,
    company: "University",
    accent: "orange",
    image: null,
    summary:
      "A desktop application for language learning using a local AI model to generate conversations.",
    description:
      "Built in Python using Tkinter for the GUI and various packages for text to speech and natural language processing.",
    highlights: [
      "A desktop application for language learning",
      "Uses a local AI model to generate conversations",
      "Uses Google Text-to-Speech for audio output",
      "Uses Google Translate for translations.",
      "Supports any language supported by Google Translate",
      "Allows users to keep a dictionary of words and phrases they want to learn",
    ],
    stack: ["Python", "Tkinter"],
    image: "assets/projects/language-learning.png",
  },
  {
    name: "Stealth Side-Scroller",
    type: "2D Game",
    category: "games",
    year: 2025,
    company: "University",
    accent: "blue",
    image: null,
    summary:
      "A 2D stealth-action game where enemy AI patrols, hunts for the player and fights back.",
    description:
      "Built in Unity with C# for a university module in video game development. The game has a custom-designed stealth system and enemy AI that responds dynamically to what the player does, making for engaging, challenging gameplay.",
    highlights: [
      "Custom-designed stealth system",
      "Enemy AI for player detection, patrolling and combat",
      "AI reacts dynamically to the player's actions",
    ],
    stack: ["C#", "Unity"],
    links: {repo:"https://github.com/euanw7/Night-Knight"},
    video: "assets/projects/stealth-side-scroller.mp4",
  },
  {
    name: "Web Chat App",
    type: "Web App",
    category: "tools",
    year: 2024,
    accent: "orange",
    image: null,
    summary:
      "A Laravel app where users post text and images, like and comment on each other's posts, and manage their profiles.",
    description:
      "A simple social chat application built with Laravel, covering the core building blocks of web development: routing, database integration and authentication.",
    highlights: [
      "Posts with text and images",
      "Likes and comments on other users' posts",
      "Profile management",
      "Routing, database integration and authentication",
    ],
    stack: ["PHP", "Laravel"],
    links: {},
  },
];
