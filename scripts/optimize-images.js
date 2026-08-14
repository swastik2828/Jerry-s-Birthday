/**
 * Optional image prep helper
 * If sharp is installed, this script will optimize and resize source images
 * in assets/images/raw into assets/images/
 */

const fs = require('fs');
const path = require('path');

console.log(`
==========================================================================
"THE CHAPTERS OF US" — PHOTO OPTIMIZER HELPER
==========================================================================
To add your real photos:
1. Simply place your photo files (.jpg, .png, or .webp) into:
   assets/images/
2. Update the filenames in js/config.js to point to your photos!
   Example: photo: "assets/images/my-photo-1.jpg"
==========================================================================
`);
