const fs = require('fs');
const path = require('path');

const imgDir = path.join(__dirname, '..', 'assets', 'images');
if (!fs.existsSync(imgDir)) {
  fs.mkdirSync(imgDir, { recursive: true });
}

function createPlaceholderSvg(filename, title, subtitle, color1, color2, iconType = 'camera') {
  let iconSvg = '';
  if (iconType === 'heart') {
    iconSvg = `<path d="M400 460 C400 460 330 380 270 380 C220 380 180 420 180 470 C180 540 250 600 400 700 C550 600 620 540 620 470 C620 420 580 380 530 380 C470 380 400 460 400 460 Z" fill="#ffffff" fill-opacity="0.9" filter="url(#dropGlow)"/>`;
  } else if (iconType === 'star') {
    iconSvg = `<polygon points="400,340 425,415 505,415 440,460 465,535 400,490 335,535 360,460 295,415 375,415" fill="#ffffff" fill-opacity="0.95" filter="url(#dropGlow)"/>`;
  } else if (iconType === 'crown') {
    iconSvg = `<path d="M300 500 L320 400 L370 460 L400 370 L430 460 L480 400 L500 500 Z" fill="#ffffff" fill-opacity="0.9" filter="url(#dropGlow)"/>
    <circle cx="320" cy="390" r="10" fill="#FFE066"/>
    <circle cx="400" cy="360" r="12" fill="#FFE066"/>
    <circle cx="480" cy="390" r="10" fill="#FFE066"/>`;
  } else if (iconType === 'cake') {
    iconSvg = `<g transform="translate(320, 360)">
      <rect x="20" y="70" width="120" height="60" rx="8" fill="#ffffff" fill-opacity="0.95" filter="url(#dropGlow)"/>
      <rect x="40" y="35" width="80" height="35" rx="6" fill="#ffffff" fill-opacity="0.9"/>
      <rect x="75" y="10" width="10" height="25" fill="#FFD166"/>
      <ellipse cx="80" cy="8" rx="6" ry="9" fill="#FF6B6B"/>
      <line x1="30" y1="95" x2="130" y2="95" stroke="#FF6FA0" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  } else if (iconType === 'sparkle') {
    iconSvg = `<g transform="translate(400, 440)" fill="#ffffff" fill-opacity="0.95" filter="url(#dropGlow)">
      <path d="M0 -70 Q0 0 70 0 Q0 0 0 70 Q0 0 -70 0 Q0 0 0 -70 Z"/>
      <circle cx="50" cy="-40" r="8" fill="#FFE066"/>
      <circle cx="-50" cy="40" r="8" fill="#FFE066"/>
    </g>`;
  } else {
    // camera / frame
    iconSvg = `<g transform="translate(330, 370)" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" filter="url(#dropGlow)">
      <rect x="0" y="20" width="140" height="100" rx="18" fill="#ffffff" fill-opacity="0.25"/>
      <path d="M40 20 L52 5 L88 5 L100 20 Z" fill="#ffffff" fill-opacity="0.35"/>
      <circle cx="70" cy="70" r="28" fill="#ffffff" fill-opacity="0.2"/>
      <circle cx="108" cy="42" r="7" fill="#FFE066"/>
    </g>`;
  }

  const svg = `<svg width="800" height="1000" viewBox="0 0 800 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${color1}"/>
      <stop offset="50%" stop-color="${color1}"/>
      <stop offset="100%" stop-color="${color2}"/>
    </linearGradient>
    <radialGradient id="sunGlow" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.45"/>
      <stop offset="60%" stop-color="#ffffff" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.05"/>
    </radialGradient>
    <filter id="dropGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="16" flood-color="#FF4B72" flood-opacity="0.25"/>
    </filter>
  </defs>

  <!-- Bright Radiant Gradient Background -->
  <rect width="800" height="1000" fill="url(#bgGrad)"/>
  <rect width="800" height="1000" fill="url(#sunGlow)"/>

  <!-- Aesthetic Decorative Elements -->
  <circle cx="400" cy="450" r="240" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="10 10"/>
  <circle cx="400" cy="450" r="180" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2"/>
  <circle cx="120" cy="150" r="40" fill="#ffffff" fill-opacity="0.25"/>
  <circle cx="680" cy="220" r="60" fill="#ffffff" fill-opacity="0.2"/>
  <circle cx="700" cy="820" r="50" fill="#ffffff" fill-opacity="0.2"/>
  <circle cx="100" cy="780" r="35" fill="#ffffff" fill-opacity="0.25"/>

  <!-- Center Floating Icon -->
  ${iconSvg}

  <!-- Typography with Deep Chic Contrast -->
  <text x="400" y="600" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="34" font-weight="800" fill="#2E0832" letter-spacing="0.5">
    ${title}
  </text>
  <text x="400" y="645" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="21" font-weight="500" fill="#5E2254" opacity="0.9">
    ${subtitle}
  </text>
  
  <!-- Interactive Badge -->
  <g transform="translate(240, 710)">
    <rect width="320" height="48" rx="24" fill="#ffffff" fill-opacity="0.8" stroke="#FF6B8B" stroke-width="1.5"/>
    <text x="160" y="30" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700" fill="#D81B60" letter-spacing="1.5">
      ✨ TAP / SWIPE MEMORY ✨
    </text>
  </g>
</svg>`;

  fs.writeFileSync(path.join(imgDir, filename), svg, 'utf8');
}

const placeholders = [
  // Chapter 2: Her (Radiant Coral, Rose, Lavender, Peachy Sunsets)
  { file: 'her-01.svg', title: 'Jerry — The Anchor', subtitle: 'Remembering Every Detail', c1: '#FFD6E0', c2: '#FF8FAB', icon: 'sparkle' },
  { file: 'her-02.svg', title: 'Jerry — Quiet Strength', subtitle: 'Unspoken Resilience & Grace', c1: '#FFE5D9', c2: '#FF99C8', icon: 'heart' },
  { file: 'her-03.svg', title: 'Jerry — Pure Patience', subtitle: 'Always Ground Under My Feet', c1: '#E8DFF5', c2: '#C9B1FF', icon: 'crown' },
  { file: 'her-04.svg', title: 'Jerry — The Real Smile', subtitle: 'That Unfiltered Radiant Laugh', c1: '#FCE1E4', c2: '#FF70A6', icon: 'sparkle' },

  // Chapter 3: Us (Playful Lilac, Strawberry, Champagne)
  { file: 'us-01.svg', title: 'Tom & Jerry: Day One', subtitle: 'Childhood Shenanigans & Banter', c1: '#D8F3DC', c2: '#B7E4C7', icon: 'heart' },
  { file: 'us-02.svg', title: 'Tom & Jerry: Unbreakable', subtitle: '11 PM Calls & Late Night Talks', c1: '#FFDEE9', c2: '#B5FFFC', icon: 'sparkle' },
  { file: 'us-03.svg', title: 'Tom & Jerry: Side by Side', subtitle: 'The Greatest Sibling Team', c1: '#E0C3FC', c2: '#8EC5FC', icon: 'crown' },

  // WOW Handoff
  { file: 'wow-hero.svg', title: 'Where Words Become Memories', subtitle: 'The Scrapbook of Us Opens', c1: '#FFD1DC', c2: '#FFB3BA', icon: 'camera' },

  // Chapter 4: Memories (Golden Amber, Rose Quartz, Mint Cream, Peachy Pink)
  { file: 'mem-01.svg', title: 'Memory 01: That Roadtrip', subtitle: 'Lost Navigation, Found the Sunset', c1: '#FFE8D6', c2: '#DDBEA9', icon: 'camera' },
  { file: 'mem-02.svg', title: 'Memory 02: Coffee Talks', subtitle: '1:00 AM Business Dreams on Napkins', c1: '#FDE2E4', c2: '#FFCAD4', icon: 'sparkle' },
  { file: 'mem-03.svg', title: 'Memory 03: The Big Milestone', subtitle: 'Cheering For You Louder Than Anyone', c1: '#E2ECE9', c2: '#BEE1E6', icon: 'crown' },
  { file: 'mem-04.svg', title: 'Memory 04: Rainy Afternoon', subtitle: 'Classic Tom & Jerry Chaos at Home', c1: '#DFE7FD', c2: '#CDDAFD', icon: 'heart' },
  { file: 'mem-05.svg', title: 'Memory 05: The Inside Joke', subtitle: 'The Look Only We Understand', c1: '#FAD2E1', c2: '#E2ECE9', icon: 'sparkle' },
  { file: 'mem-06.svg', title: 'Memory 06: Promises Kept', subtitle: 'Making Wild Dreams Happen', c1: '#FFF1E6', c2: '#EDDCD2', icon: 'star' },
  { file: 'mem-07.svg', title: 'Memory 07: Unscripted Days', subtitle: 'Every Unplanned Adventure', c1: '#D0F4DE', c2: '#A9DEF9', icon: 'camera' },
  { file: 'mem-08.svg', title: 'Memory 08: Golden Hour', subtitle: 'With The Person Who Knows Me Best', c1: '#FFE5EC', c2: '#FFC2D1', icon: 'heart' },

  // Chapter 5: Motherhood
  { file: 'baby-01.svg', title: 'A New World: Motherhood', subtitle: 'Jerry Holding Her Whole Universe', c1: '#FFD6E0', c2: '#FFC8DD', icon: 'heart' },
  { file: 'baby-02.svg', title: 'The Sweetest Next Chapter', subtitle: 'Watching You Love Little Leo', c1: '#E8EAFF', c2: '#C5CAE9', icon: 'star' },

  // Chapter 8: Birthday Climax Hero
  { file: 'hero-final.svg', title: 'Happy Birthday, Jerry!', subtitle: 'Radiant, Loved & Cherished Today', c1: '#FFE600', c2: '#FF5E7E', icon: 'cake' },

  // Easter Egg Bonus
  { file: 'bonus.svg', title: 'The Secret Memory Vault', subtitle: 'You Thought I Forgot This!', c1: '#FFB5A7', c2: '#FCD5CE', icon: 'crown' }
];

placeholders.forEach(p => {
  createPlaceholderSvg(p.file, p.title, p.subtitle, p.c1, p.c2, p.icon);
});

console.log(`Successfully generated ${placeholders.length} bright, radiant placeholder SVG images in ${imgDir}`);

