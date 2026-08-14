/**
 * ==========================================================================
 * "THE CHAPTERS OF US" — BIRTHDAY CONFIGURATION
 * Single source of truth for all content, photo paths, and personalization.
 * 
 * Sibling Duo: Jerry (Sister) & Tom (Brother)
 * Date: August 18 (08-18)
 * ==========================================================================
 */

const birthdayConfig = {
  meta: {
    recipientName: "Jerry",        // Your sister's name / nickname
    senderName: "Tom",             // Your name / nickname
    birthdayDate: "08-18",         // MM-DD format (August 18)
    babyName: "Purvik",               // Baby's name (if applicable, or "your little one")
    secretCode: "JERRY"            // Secret keyboard / modal trigger
  },

  music: {
    enabled: true,
    src: "assets/audio/theme.mp3",
    defaultOn: true               
  },

  chapters: {
    // --- COLD OPEN ---
    coldOpen: {
      lines: [
        "Before you scroll —",
        "this isn't just a birthday card.",
        "it's chapter eight of our story."
      ],
      earlyLine: "Something magical is waiting for August 18th. But you can peek now if curiosity is winning! ✨",
      postLine: "Your birthday is technically over, but our story is just getting started. 💖",
      tapPrompt: "(tap the glowing gift to unseal)"
    },

    // --- CHAPTER 1: THE REVEAL ---
    reveal: {
      intro: "This world has your name on it.",
      emphasis: "Literally.",
      headline: "{{recipientName}}",
      subtext: "You didn't get a link by accident. Tom made this entire experience just for you.",
      auraPrompt: "✨ Tap Jerry's Sparkle Aura ✨",
      compliments: [
        "Radiant energy ✨",
        "Mastermind sister 👑",
        "Unstoppable heart 💖",
        "Always 1 of 1 🌸"
      ]
    },

    // --- CHAPTER 2: HER (Flippable Polaroids with Sibling Secrets) ---
    her: {
      tag: "Chapter 02 — Her",
      subtitle: "Tap any Polaroid to flip & read Tom's secret note 💌",
      statements: [
        {
          index: "01",
          quality: "The Memory Keeper",
          text: "You've always been the one who remembers every small detail, favorite orders, and dates without writing a single thing down.",
          photo: "assets/images/jerry1.jpg",
          alt: "Jerry remembering every detail",
          secretNote: "Tom's Note: Honestly, my entire brain relies on you remembering where things are. You have a superhuman radar.",
          sticker: "🧠✨",
          hearts: 24
        },
        {
          index: "02",
          quality: "The Quiet Fortress",
          text: "You carry ten times more weight than you ever admit, and you almost never say out loud when something is actually hard.",
          photo: "assets/images/jerry2.jpg",
          alt: "Jerry's unspoken resilience",
          secretNote: "Tom's Note: You don't always have to be the strong one around me. I've always got your back, no matter what.",
          sticker: "🛡️💖",
          hearts: 38
        },
        {
          index: "03",
          quality: "The Safe Harbor",
          text: "You have never once made me feel foolish for asking something twice or reaching out when I needed ground under my feet.",
          photo: "assets/images/jerry3.jpg",
          alt: "Jerry's quiet patience",
          secretNote: "Tom's Note: You're the first person I text when life gets confusing. Thank you for never judging.",
          sticker: "⚓🌸",
          hearts: 52
        },
        {
          index: "04",
          quality: "The Room Brightener",
          text: "You have this unfiltered, contagious laugh that completely disarms any room, and you bring sunshine just by walking in.",
          photo: "assets/images/jerry4.jpg",
          alt: "Jerry's radiant smile",
          secretNote: "Tom's Note: When you laugh at my dumb jokes, that's when I know it's a good day.",
          sticker: "👑☀️",
          hearts: 89
        }
      ]
    },

    // --- CHAPTER 3: US (Tom & Jerry Duo Dynamics) ---
    us: {
      tag: "Chapter 03 — Us",
      fragments: [
        "You're my sister. That part was decided before either of us had a say.",
        "Being my best friend — that part you chose. Every single day, you keep choosing it.",
        "The 11pm Chats about absolutely nothing.",
        "The arguments that lasted an hour and were forgotten in two minutes.",
        "The plans we've made for a business that doesn't exist yet but somehow already feels real because we've talked about it so many times.",
        "The version of me that only you get to see."
      ],
      finalLine: "I don't think there's one word for what you are to me.",
      insideJokePrompt: "⚡ Tap for the Tom & Jerry reality check",
      insideJokeText: "Proof: You always ask me to comeover but when I refuse you get upset but when suddenly I appear in front of you, there is no reaction at all as already you have the believe that I can't let you upset",
      photos: [
        "assets/images/us-01.svg",
        "assets/images/us-02.svg"
      ],
      dynamics: [
        {
          title: "The Sibling Frequency",
          options: [
            { label: "Silly Banter 🤪", desc: "Constant roasts, sharing reels at 2 AM, arguing over who eats the last slice." },
            { label: "Deep Talk 🌙", desc: "11 PM philosophy, solving life's problems over tea, dreaming big." },
            { label: "Unstoppable Team 🏆", desc: "When we combine brainpower, nobody in the family stands a chance." }
          ]
        }
      ]
    },

    // --- THE WOW MOMENT (Ch.3 to Ch.4 Handoff Photo) ---
    wowHandoff: {
      photo: "assets/images/wow-hero.svg",
      caption: "Where every word becomes a cherished memory."
    },

    // --- CHAPTER 4: THE MEMORIES (Horizontal Scrapbook & Sticker Studio) ---
    memories: {
      tag: "Chapter 04 — The Memories",
      subtitle: "Swipe along the timeline & tap photos to zoom & react! ✨",
      stickers: ["💖", "👑", "✨", "☕", "🌸", "😂", "🍕", "🌟"],
      items: [
        {
          photo: "assets/images/taratarini.jpg",
          caption: "Our Visit to Tara Tarini Temple for the first time With each other",
          date: "A Classic Sunset",
          remember: true,
          badge: "Adventure #1"
        },
        {
          photo: "assets/images/Brainstorming.png",
          caption: "1:00 AM brainstorms: designing future business logos on napkins and believing every word.",
          date: "Late Nights",
          remember: false,
          badge: "Dream Big"
        },
        {
          photo: "assets/images/haldi.jpg",
          caption: "Your Haldi ceremony where I ended up arriving the last",
          date: "Secret Language",
          remember: true,
          badge: "Angry Mode on "
        },
        {
          photo: "assets/images/marriage.jpg",
          caption: "The day of your marriage which was filled with tension, happiness and sadness",
          date: "Big Milestones",
          remember: true,
          badge: "Proud Brother"
        },
        {
          photo: "assets/images/puri.jpg",
          caption: "Our Visit to Puri Konark temple right after your marriage. ",
          date: "Home Memories",
          remember: true,
          badge: "Adventure #2"
        },
        {
          photo: "assets/images/promise.png",
          caption: "When we promised we'd make all these wild dreams happen side by side.",
          date: "Promises Kept",
          remember: false,
          badge: "Pinky Promise"
        },
        {
          photo: "assets/images/Simanchalam.jpeg",
          caption: "Our Trip to Simanchalam temple",
          date: "Unscripted",
          remember: true,
          badge: "Spontaneous"
        },
        {
          photo: "assets/images/beach.jpg",
          caption: "Golden hour memories with the person who knows me better than anyone in the world.",
          date: "Forever Duo",
          remember: false,
          badge: "Golden Hour"
        }
      ]
    },

    // --- CHAPTER 5: HER NEW CHAPTER (Motherhood & Starlight Blessing Jar) ---
    newChapter: {
      tag: "Chapter 05 — A New World",
      title: "The Greatest Chapter: Motherhood 🌸",
      lines: [
        "And then, right in the middle of everything else — you became someone's whole universe.",
        "I watched you become a mother, and it didn't take away a single piece of who you are to me. It just gave me one more reason to be in awe of you.",
        "{{babyName}}, you have no idea yet how lucky you are to have her. I do."
      ],
      bridge: "Which is why what I want to say next matters more this year than it ever has.",
      photos: [
        "assets/images/purvik.png"
      ],
      blessings: [
        {
          title: "Endless Joy",
          icon: "🌟",
          text: "May Purvik inherit that bright, room-filling laughter of yours that lights up the world."
        },
        {
          title: "Brave Heart",
          icon: "💖",
          text: "May you both always know you have a protector and forever teammate in Uncle Tom."
        },
        {
          title: "Sweetest Peace",
          icon: "🌸",
          text: "May every busy morning turn into gentle, tender moments you will cherish for a lifetime."
        },
        {
          title: "Unconditional Love",
          icon: "👑",
          text: "You are doing an extraordinary job. Never doubt for a second how amazing of a mom you are."
        }
      ]
    },

    // --- CHAPTER 6: THE LETTER (Wax Seal Envelope & Intimate Reading) ---
    letter: {
      tag: "Chapter 06 — The Letter",
      envelopePrompt: "💌 Tap the Wax Seal to Open Tom's Letter",
      salutation: "Dear Jerry,",
      paragraphs: [
        {
          text: "I don't think I say this out loud enough, mainly because we're Tom & Jerry and our default setting is poking fun at each other. But if there is one person in this world whose presence has shaped who I am, it's you.",
          pauseAfter: false
        },
        {
          text: "Growing up together, you were always the brave one. You took the first steps into the unknown so I'd know it was safe to follow. You covered for me, listened to my half-baked ideas, and never made me feel small for failing.",
          pauseAfter: true
        },
        {
          text: "Seeing you step into this next season of your life — watching you nurture, love, and build a world for your little family — has been the greatest privilege. You are doing it with the same grace and quiet strength you've always had.",
          pauseAfter: false
        },
        {
          text: "No matter how old we get, no matter how busy life becomes, remember this: you will always have me in your corner. I'm your brother, your partner-in-crime, and your forever best friend.",
          pauseAfter: true
        },
        {
          text: "Thank you for being my anchor, Jerry. I am so ridiculously proud of you today and every day.",
          pauseAfter: false
        }
      ],
      signoff: "Always with you,\nTom",
      hugButtonText: "🤗 Send Tom a Big Virtual Hug"
    },

    // --- CHAPTER 7: OUR FUTURE (Interactive Sister Bucket List & Suggest Adventure) ---
    future: {
      tag: "Chapter 07 — What's Next",
      title: "Our Unwritten Bucket List ✈️",
      subtitle: "Tap items to check them off, or add our next dream below!",
      items: [
        { text: "Actually launch that business instead of just debating it at 1:00 AM.", category: "Business 💡", checked: false },
        { text: "Take that spontaneous trip we keep talking about .", category: "Travel ✈️", checked: false },
        { text: "Watch {{babyName}} figure out who Tom & Jerry are and join the madness.", category: "Family 🍼", checked: false },
        { text: "Invent whatever the next completely absurd inside joke is going to be.", category: "Laughter 🤣", checked: false },
        { text: "Eat way too much dessert and blame each other for ordering it.", category: "Food 🍰", checked: false },
        { text: "Build whatever chapter comes next, side by side.", category: "Forever 💖", checked: false }
      ],
      addPrompt: "✨ Add Our Next Adventure to the List",
      wheelIdeas: [
        "Late-night boba tea run 🧋",
        "Spontaneous weekend road trip 🚗",
        "A 3-hour movie marathon with unlimited popcorn 🍿",
        "A photo-shoot day where Tom takes 500 photos of Jerry & Purvik 📸",
        "Cooking a fancy dinner recipe and creating total kitchen chaos 👩‍🍳"
      ],
      bridge: "The story isn't finished. Which, actually, is the whole point of today."
    },

    // --- CHAPTER 8: THE BIRTHDAY REVEAL (Interactive Cake & Balloon Pop) ---
    birthdayReveal: {
      tag: "Chapter 08 — The Celebration",
      headline: "Happy Birthday, {{recipientName}}! 🎂",
      subtext: "Eight chapters. However many more you want to write. Tom will be right here cheering for all of them.",
      heroPhoto: "assets/images/tom.jpg",
      cakePrompt: "Make a wish & tap the candles to blow them out! 🕯️✨",
      balloons: [
        { color: "#FF6B8B", compliment: "👑 Queen Jerry — The absolute best sister!" },
        { color: "#FFD166", compliment: "💖 Contagious smile that brings sunshine!" },
        { color: "#B794F6", compliment: "🌟 Super Mom to little Purvik & anchor to Tom!" },
        { color: "#4FD1C5", compliment: "🍰 Unlimited dessert on Tom tonight!" },
        { color: "#FF9F1C", compliment: "🌸 Forever 1 of 1 in the whole universe!" }
      ],
      replayPrompt: "✨ Burst Birthday Confetti ✨"
    },

    // --- CLOSING SCENE ---
    closing: {
      lines: [
        "This isn't where our story ends.",
        "It's just where the website runs out of room.",
        "Happy birthday, Jerry. I love you to the moon and back."
      ],
      signature: "— Tom",
      secretLine: "Secret Note from Tom: You really are the best sister in the entire universe. Today, tomorrow, and always. See you soon ....."
    }
  },

  // --- EASTER EGGS ---
  easterEggs: {
    keyboardTrigger: {
      word: "JERRY",
      title: "Tom & Jerry Secret Vault Unlocked! 🧀",
      message: "You found the secret key! Jerry wins as always, but Tom still gets the last laugh. You're the best sister ever!"
    },
    hiddenPhoto: {
      revealsIndexInMemories: 2,
      bonusPhoto: "assets/images/bonus.svg",
      caption: "You didn't think I forgot about this legendary photo, did you?"
    }
  }
};

// Export to window
if (typeof window !== 'undefined') {
  window.birthdayConfig = birthdayConfig;
}
