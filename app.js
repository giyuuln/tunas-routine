/* Tunas Routine — app logic. Everything is stored in this browser's localStorage. */
"use strict";

/* ================= Icons ================= */
const I = {
  list:'<svg class="ico" viewBox="0 0 24 24"><path d="M4 5.5h2.5V8H4zM9 5.75h11v2H9zM4 10.75h2.5v2.5H4zM9 11h11v2H9zM4 16h2.5v2.5H4zM9 16.25h11v2H9z"/></svg>',
  chart:'<svg class="ico" viewBox="0 0 24 24"><path d="M4 20h16v2H4zM5 12h3v6H5zM10.5 7h3v11h-3zM16 3h3v15h-3z"/></svg>',
  sprout:'<svg class="ico" viewBox="0 0 24 24"><path d="M11 21v-7.1C6.6 13.6 3.5 10.6 3.3 6.2 7.9 6 11.3 8.6 11.9 12.6c.4-4.9 3.7-8.4 8.8-8.6-.1 5.3-3.4 8.9-7.7 9.6V21z"/></svg>',
  spark:'<svg viewBox="0 0 24 24"><path d="M12 1.5c.6 5.4 3.6 9 10.5 10.5-6.9 1.5-9.9 5.1-10.5 10.5-.6-5.4-3.6-9-10.5-10.5C8.4 10.5 11.4 6.9 12 1.5z"/></svg>',
  home:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 3.2 2.5 11.1l1.3 1.5L5 11.6V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1v-8.4l1.2 1 1.3-1.5z"/></svg>',
  sun:'<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M11 1h2v4h-2zM11 19h2v4h-2zM1 11h4v2H1zM19 11h4v2h-4zM4.2 5.6l1.4-1.4 2.8 2.8-1.4 1.4zM15.6 17l1.4-1.4 2.8 2.8-1.4 1.4zM4.2 18.4 7 15.6 8.4 17l-2.8 2.8zM15.6 7 18.4 4.2l1.4 1.4L17 8.4z"/></svg>',
  walk:'<svg class="ico" viewBox="0 0 24 24"><circle cx="13.5" cy="4" r="2.2"/><path d="M10.6 7.4 7 9.2V13h2v-2.5l1.6-.8-1.9 9.8 2 .4 1.2-5.6 2.1 2V22h2v-5.5l-2.4-2.3.7-3.4c1 1.3 2.5 2.2 4.2 2.2v-2c-1.4 0-2.6-.8-3.2-2l-.9-1.7a2.3 2.3 0 0 0-2.8-1.1z"/></svg>',
  dumb:'<svg class="ico" viewBox="0 0 24 24"><path d="M2 10h2V8h2v8H4v-2H2zM18 8h2v2h2v4h-2v2h-2zM7 6h3v12H7zM14 6h3v12h-3zM10 11h4v2h-4z"/></svg>',
  focus:'<svg class="ico" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm1 2v8h14V6zM1 18h22l-1.5 2h-19z"/></svg>',
  feather:'<svg class="ico" viewBox="0 0 24 24"><path d="M20.5 3C12 3.4 5.6 9.3 6 17.2l1.6 1.6c7.6.2 13.2-6.5 12.9-15.8zM4.3 21.2l-1.4-1.4 7.6-7.6 1.4 1.4z"/></svg>',
  moon:'<svg class="ico" viewBox="0 0 24 24"><path d="M20.5 15A8.5 8.5 0 0 1 9 3.5a8.5 8.5 0 1 0 11.5 11.5z"/><circle cx="17" cy="5" r="1.2"/><circle cx="20" cy="9" r=".9"/></svg>',
  cal:'<svg class="ico" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M5 4h2V2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 6v9h14v-9zm2 2h4v4H7z"/></svg>',
  book:'<svg class="ico" viewBox="0 0 24 24"><path d="M4 3h7a2 2 0 0 1 2 2v15a2 2 0 0 0-2-2H4zM20 3h-5a2 2 0 0 0-2 2v15a2 2 0 0 1 2-2h5z"/></svg>',
  heart:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 21 3.5 12.6A5 5 0 0 1 12 6a5 5 0 0 1 8.5 6.6z"/></svg>',
  star:'<svg class="ico" viewBox="0 0 24 24"><path d="m12 2 3 6.3 6.9.9-5 4.8 1.2 6.9L12 17.6l-6.1 3.3L7.1 14l-5-4.8 6.9-.9z"/></svg>',
  check:'<svg viewBox="0 0 24 24"><path d="M9.5 16.2 5.3 12l-1.8 1.8 6 6L21 8.3l-1.8-1.8z"/></svg>',
  flame:'<svg viewBox="0 0 24 24"><path d="M12 1.5c1.2 4.4 5.8 6.2 5.8 12.1a5.8 5.8 0 0 1-11.6 0c0-2.9 1.4-4.7 2.9-5.8.2 2.1 1.1 3.3 2.3 3.8C11 7.9 11.3 4.6 12 1.5z"/></svg>',
  bolt:'<svg viewBox="0 0 24 24"><path d="M13.5 1.5 3.5 14h7l-1 8.5 10-12.5h-7z"/></svg>',
  shield:'<svg viewBox="0 0 24 24"><path d="M12 1.5 3.5 5v6.2c0 5.3 3.6 9.9 8.5 11.3 4.9-1.4 8.5-6 8.5-11.3V5z"/></svg>',
  trophy:'<svg viewBox="0 0 24 24"><path d="M7 3h10v2h4v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 7.4 12H7a4 4 0 0 1-4-4V5h4zm10 4v3a2 2 0 0 0 2-2V7zM5 7v1a2 2 0 0 0 2 2V7z"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4z"/></svg>',
  warn:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 2 1 21h22L12 2zm1 15h-2v-2h2v2zm0-4h-2V9h2v4z"/></svg>',
  bell:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22zm7-6v-5a7 7 0 0 0-5.5-6.84V3a1.5 1.5 0 0 0-3 0v1.16A7 7 0 0 0 5 11v5l-2 2v1h18v-1z"/></svg>',
  file:'<svg class="ico" viewBox="0 0 24 24"><path d="M6 2h8l6 6v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm7 1.5V9h5.5zM8 13h8v2H8zm0 4h8v2H8z"/></svg>',
  cloud:'<svg class="ico" viewBox="0 0 24 24"><path d="M7 19a5 5 0 0 1-.6-9.96A6 6 0 0 1 17.6 10.1 4.5 4.5 0 0 1 17.5 19z"/></svg>',
  rain:'<svg class="ico" viewBox="0 0 24 24"><path d="M7 15a5 5 0 0 1-.6-9.96A6 6 0 0 1 17.6 6.1 4.5 4.5 0 0 1 17.5 15zM8 17l-1.5 4h2L10 17zm4 0-1.5 4h2L14 17zm4 0-1.5 4h2L18 17z"/></svg>',
  info:'<svg class="ico" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-1 8v7h2v-7zm0-4v2h2V6z"/></svg>',
  chest:'<svg class="ico" viewBox="0 0 24 24"><path d="M4 9a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v1H4V9zm0 3h7v2h2v-2h7v8H4v-8z"/></svg>',
  cog:'<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M10.3 2h3.4l.5 2.6a8 8 0 0 1 1.9 1.1l2.5-.9 1.7 3-2 1.7a8 8 0 0 1 0 2.2l2 1.7-1.7 3-2.5-.9a8 8 0 0 1-1.9 1.1l-.5 2.6h-3.4l-.5-2.6a8 8 0 0 1-1.9-1.1l-2.5.9-1.7-3 2-1.7a8 8 0 0 1 0-2.2l-2-1.7 1.7-3 2.5.9a8 8 0 0 1 1.9-1.1zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>',
  share:'<svg viewBox="0 0 24 24"><path d="M18 16a3 3 0 0 0-2.4 1.2l-6.7-3.4a3 3 0 0 0 0-1.6l6.7-3.4A3 3 0 1 0 15 7l-6.7 3.4a3 3 0 1 0 0 3.2L15 17a3 3 0 1 0 3-1z"/></svg>',
  pencil:'<svg viewBox="0 0 24 24"><path d="M3 17.3V21h3.7L17.8 9.9l-3.7-3.7zM20.7 7a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8 3.7 3.7z"/></svg>',
  up:'<svg viewBox="0 0 24 24"><path d="M12 6 5 13l1.4 1.4L11 9.8V20h2V9.8l4.6 4.6L19 13z"/></svg>',
  down:'<svg viewBox="0 0 24 24"><path d="m12 18 7-7-1.4-1.4-4.6 4.6V4h-2v10.2l-4.6-4.6L5 11z"/></svg>',
  dots:'<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
  play:'<svg viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10-6.5a1 1 0 0 0 0-1.7l-10-6.5A1 1 0 0 0 8 5.5z"/></svg>',
  pause:'<svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',
  plus:'<svg viewBox="0 0 24 24"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>',
  sndOn:'<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3zM15.5 8.5a5 5 0 0 1 0 7l-1.4-1.4a3 3 0 0 0 0-4.2zM18.4 5.6a9 9 0 0 1 0 12.8L17 17a7 7 0 0 0 0-9.9z"/></svg>',
  sndOff:'<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3zM15 9.4l1.4-1.4 2.1 2.1 2.1-2.1L22 9.4l-2.1 2.1 2.1 2.1-1.4 1.4-2.1-2.1-2.1 2.1-1.4-1.4 2.1-2.1z"/></svg>',
};
// More icons, from Material Design Icons by Pictogrammers (icons under Apache 2.0, see README). They replace every emoji the app
// used, so pictures look the same on every phone and take the theme colours. Each is one filled path in a 24x24 box.
Object.assign(I, {
  noodles:'<svg class="ico" viewBox="0 0 24 24"><path d="M22 3L10 4.41V6H22V7H10V12H22C22 13.81 21.43 15.46 20.32 16.95S17.77 19.53 16 20.25V22H8V20.25C6.24 19.53 4.79 18.43 3.68 16.95S2 13.81 2 12H5V4L22 2V3M6 4.88V6H7V4.78L6 4.88M6 7V12H7V7H6M9 12V7H8V12H9M9 6V4.55L8 4.64V6H9Z"/></svg>',
  moped:'<svg class="ico" viewBox="0 0 24 24"><path d="M19 15C19.55 15 20 15.45 20 16C20 16.55 19.55 17 19 17S18 16.55 18 16C18 15.45 18.45 15 19 15M19 13C17.34 13 16 14.34 16 16S17.34 19 19 19 22 17.66 22 16 20.66 13 19 13M10 6H5V8H10V6M17 5H14V7H17V9.65L13.5 14H10V9H6C3.79 9 2 10.79 2 13V16H4C4 17.66 5.34 19 7 19S10 17.66 10 16H14.5L19 10.35V7C19 5.9 18.11 5 17 5M7 17C6.45 17 6 16.55 6 16H8C8 16.55 7.55 17 7 17Z"/></svg>',
  bulb:'<svg class="ico" viewBox="0 0 24 24"><path d="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z"/></svg>',
  bag:'<svg class="ico" viewBox="0 0 24 24"><path d="M12,13A5,5 0 0,1 7,8H9A3,3 0 0,0 12,11A3,3 0 0,0 15,8H17A5,5 0 0,1 12,13M12,3A3,3 0 0,1 15,6H9A3,3 0 0,1 12,3M19,6H17A5,5 0 0,0 12,1A5,5 0 0,0 7,6H5C3.89,6 3,6.89 3,8V20A2,2 0 0,0 5,22H19A2,2 0 0,0 21,20V8C21,6.89 20.1,6 19,6Z"/></svg>',
  party:'<svg class="ico" viewBox="0 0 24 24"><path d="M14.53 1.45L13.45 2.53L15.05 4.13C15.27 4.38 15.38 4.67 15.38 5S15.27 5.64 15.05 5.86L11.5 9.47L12.5 10.55L16.13 6.94C16.66 6.35 16.92 5.7 16.92 5C16.92 4.3 16.66 3.64 16.13 3.05L14.53 1.45M10.55 3.47L9.47 4.55L10.08 5.11C10.3 5.33 10.41 5.63 10.41 6S10.3 6.67 10.08 6.89L9.47 7.45L10.55 8.53L11.11 7.92C11.64 7.33 11.91 6.69 11.91 6C11.91 5.28 11.64 4.63 11.11 4.03L10.55 3.47M21 5.06C20.31 5.06 19.67 5.33 19.08 5.86L13.45 11.5L14.53 12.5L20.11 6.94C20.36 6.69 20.66 6.56 21 6.56S21.64 6.69 21.89 6.94L22.5 7.55L23.53 6.47L22.97 5.86C22.38 5.33 21.72 5.06 21 5.06M7 8L2 22L16 17L7 8M19 11.06C18.3 11.06 17.66 11.33 17.06 11.86L15.47 13.45L16.55 14.53L18.14 12.94C18.39 12.69 18.67 12.56 19 12.56C19.33 12.56 19.63 12.69 19.88 12.94L21.5 14.53L22.55 13.5L20.95 11.86C20.36 11.33 19.7 11.06 19 11.06Z"/></svg>',
  pill:'<svg class="ico" viewBox="0 0 24 24"><path d="M4.22,11.29L11.29,4.22C13.64,1.88 17.43,1.88 19.78,4.22C22.12,6.56 22.12,10.36 19.78,12.71L12.71,19.78C10.36,22.12 6.56,22.12 4.22,19.78C1.88,17.43 1.88,13.64 4.22,11.29M5.64,12.71C4.59,13.75 4.24,15.24 4.6,16.57L10.59,10.59L14.83,14.83L18.36,11.29C19.93,9.73 19.93,7.2 18.36,5.64C16.8,4.07 14.27,4.07 12.71,5.64L5.64,12.71Z"/></svg>',
  handheart:'<svg class="ico" viewBox="0 0 24 24"><path d="M20 17Q20.86 17 21.45 17.6T22.03 19L14 22L7 20V11H8.95L16.22 13.69Q17 14 17 14.81 17 15.28 16.66 15.63T15.8 16H13L11.25 15.33L10.92 16.27L13 17H20M16 3.23Q17.06 2 18.7 2 20.06 2 21 3T22 5.3Q22 6.33 21 7.76T19.03 10.15 16 13Q13.92 11.11 12.94 10.15T10.97 7.76 10 5.3Q10 3.94 10.97 3T13.31 2Q14.91 2 16 3.23M.984 11H5V22H.984V11Z"/></svg>',
  box:'<svg class="ico" viewBox="0 0 24 24"><path d="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L10.11,5.22L16,8.61L17.96,7.5L12,4.15M6.04,7.5L12,10.85L13.96,9.75L8.08,6.35L6.04,7.5M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z"/></svg>',
  gym:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 5C10.89 5 10 5.89 10 7S10.89 9 12 9 14 8.11 14 7 13.11 5 12 5M22 1V6H20V4H4V6H2V1H4V3H20V1H22M15 11.26V23H13V18H11V23H9V11.26C6.93 10.17 5.5 8 5.5 5.5L5.5 5H7.5L7.5 5.5C7.5 8 9.5 10 12 10S16.5 8 16.5 5.5L16.5 5H18.5L18.5 5.5C18.5 8 17.07 10.17 15 11.26Z"/></svg>',
  dumbbell:'<svg class="ico" viewBox="0 0 24 24"><path d="M20.57,14.86L22,13.43L20.57,12L17,15.57L8.43,7L12,3.43L10.57,2L9.14,3.43L7.71,2L5.57,4.14L4.14,2.71L2.71,4.14L4.14,5.57L2,7.71L3.43,9.14L2,10.57L3.43,12L7,8.43L15.57,17L12,20.57L13.43,22L14.86,20.57L16.29,22L18.43,19.86L19.86,21.29L21.29,19.86L19.86,18.43L22,16.29L20.57,14.86Z"/></svg>',
  rope:'<svg class="ico" viewBox="0 0 24 24"><path d="M21 4.5V10.5C21 11.2 20.5 11.9 19.8 12V17.3C19.8 18.6 19 21.1 16 21.1H14.5C14.9 20.7 15.3 20.2 15.5 19.6H16C18.1 19.6 18.2 17.7 18.2 17.4V12C17.5 11.9 17 11.3 17 10.5V4.5C17 3.7 17.7 3 18.5 3H19.5C20.3 3 21 3.7 21 4.5M14.8 18.2C14.8 19.7 13.6 21 12 21H8C5 21 4.2 18.5 4.2 17.2V12C3.5 11.9 3 11.2 3 10.5V4.5C3 3.7 3.7 3 4.5 3H5.5C6.3 3 7 3.7 7 4.5V10.5C7 11.2 6.5 11.9 5.8 12V17.3C5.8 17.7 5.9 19.5 8 19.5H9.6C9.4 19.1 9.3 18.7 9.3 18.3V8.3C9.3 6.8 10.5 5.5 12.1 5.5S14.8 6.7 14.8 8.3M13.2 8.2C13.2 7.6 12.7 7 12 7S10.8 7.6 10.8 8.2V18.2C10.8 18.9 11.4 19.4 12 19.4S13.2 18.8 13.2 18.2V8.2Z"/></svg>',
  door:'<svg class="ico" viewBox="0 0 24 24"><path d="M8,3C6.89,3 6,3.89 6,5V21H18V5C18,3.89 17.11,3 16,3H8M8,5H16V19H8V5M13,11V13H15V11H13Z"/></svg>',
  lotion:'<svg class="ico" viewBox="0 0 24 24"><path d="M15.5 6.5C15.5 5.66 17 4 17 4S18.5 5.66 18.5 6.5C18.5 7.33 17.83 8 17 8S15.5 7.33 15.5 6.5M19.5 15C20.88 15 22 13.88 22 12.5C22 10.83 19.5 8 19.5 8S17 10.83 17 12.5C17 13.88 18.12 15 19.5 15M16 12V20C16 21.1 15.1 22 14 22H6C4.9 22 4 21.1 4 20V12C4 9.03 6.16 6.57 9 6.09V4H7V2H13C14.13 2 15.15 2.39 16 3L14.56 4.44C14.1 4.17 13.57 4 13 4H11V6.09C13.84 6.57 16 9.03 16 12M14 12C14 9.79 12.21 8 10 8S6 9.79 6 12V20H14V12Z"/></svg>',
  drop:'<svg class="ico" viewBox="0 0 24 24"><path d="M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z"/></svg>',
  sleep:'<svg class="ico" viewBox="0 0 24 24"><path d="M23,12H17V10L20.39,6H17V4H23V6L19.62,10H23V12M15,16H9V14L12.39,10H9V8H15V10L11.62,14H15V16M7,20H1V18L4.39,14H1V12H7V14L3.62,18H7V20Z"/></svg>',
  arm:'<svg class="ico" viewBox="0 0 24 24"><path d="M3 18.34C3 18.34 4 7.09 7 3L12 4L11 7.09H9V14.25H10C12 11.18 16.14 10.06 18.64 11.18C21.94 12.71 21.64 17.32 18.64 19.36C16.24 21 9 22.43 3 18.34Z"/></svg>',
  apple:'<svg class="ico" viewBox="0 0 24 24"><path d="M20,10C22,13 17,22 15,22C13,22 13,21 12,21C11,21 11,22 9,22C7,22 2,13 4,10C6,7 9,7 11,8V5C5.38,8.07 4.11,3.78 4.11,3.78C4.11,3.78 6.77,0.19 11,5V3H13V8C15,7 18,7 20,10Z"/></svg>',
  tooth:'<svg class="ico" viewBox="0 0 24 24"><path d="M7,2C4,2 2,5 2,8C2,10.11 3,13 4,14C5,15 6,22 8,22C12.54,22 10,15 12,15C14,15 11.46,22 16,22C18,22 19,15 20,14C21,13 22,10.11 22,8C22,5 20,2 17,2C14,2 14,3 12,3C10,3 10,2 7,2M7,4C9,4 10,5 12,5C14,5 15,4 17,4C18.67,4 20,6 20,8C20,9.75 19.14,12.11 18.19,13.06C17.33,13.92 16.06,19.94 15.5,19.94C15.29,19.94 15,18.88 15,17.59C15,15.55 14.43,13 12,13C9.57,13 9,15.55 9,17.59C9,18.88 8.71,19.94 8.5,19.94C7.94,19.94 6.67,13.92 5.81,13.06C4.86,12.11 4,9.75 4,8C4,6 5.33,4 7,4Z"/></svg>',
  monitor:'<svg class="ico" viewBox="0 0 24 24"><path d="M21,16H3V4H21M21,2H3C1.89,2 1,2.89 1,4V16A2,2 0 0,0 3,18H10V20H8V22H16V20H14V18H21A2,2 0 0,0 23,16V4C23,2.89 22.1,2 21,2Z"/></svg>',
  tree:'<svg class="ico" viewBox="0 0 24 24"><path d="M11,21V16.74C10.53,16.91 10.03,17 9.5,17C7,17 5,15 5,12.5C5,11.23 5.5,10.09 6.36,9.27C6.13,8.73 6,8.13 6,7.5C6,5 8,3 10.5,3C12.06,3 13.44,3.8 14.25,5C14.33,5 14.41,5 14.5,5A5.5,5.5 0 0,1 20,10.5A5.5,5.5 0 0,1 14.5,16C14,16 13.5,15.93 13,15.79V21H11Z"/></svg>',
  calm:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 4C13.11 4 14 4.89 14 6S13.11 8 12 8 10 7.11 10 6 10.9 4 12 4M21 16V14C18.76 14 16.84 13.04 15.4 11.32L14.06 9.72C13.68 9.26 13.12 9 12.53 9H11.5C10.89 9 10.33 9.26 9.95 9.72L8.61 11.32C7.16 13.04 5.24 14 3 14V16C5.77 16 8.19 14.83 10 12.75V15L6.12 16.55C5.45 16.82 5 17.5 5 18.21C5 19.2 5.8 20 6.79 20H9V19.5C9 18.12 10.12 17 11.5 17H14.5C14.78 17 15 17.22 15 17.5S14.78 18 14.5 18H11.5C10.67 18 10 18.67 10 19.5V20H17.21C18.2 20 19 19.2 19 18.21C19 17.5 18.55 16.82 17.88 16.55L14 15V12.75C15.81 14.83 18.23 16 21 16Z"/></svg>',
  notebook:'<svg class="ico" viewBox="0 0 24 24"><path d="M3,7V5H5V4C5,2.89 5.9,2 7,2H13V9L15.5,7.5L18,9V2H19C20.05,2 21,2.95 21,4V20C21,21.05 20.05,22 19,22H7C5.95,22 5,21.05 5,20V19H3V17H5V13H3V11H5V7H3M7,11H5V13H7V11M7,7V5H5V7H7M7,19V17H5V19H7Z"/></svg>',
  phoneoff:'<svg class="ico" viewBox="0 0 24 24"><path d="M2.38,1.73L1.11,3L5,6.89V21A2,2 0 0,0 7,23H17A2,2 0 0,0 19,21V20.89L20.84,22.73L22.11,21.46M17,19H7V8.89L17,18.89V19M17,5V13.8L19,15.8V3A2,2 0 0,0 17,1H7C6.28,1 5.6,1.37 5.24,2L8.24,5H17Z"/></svg>',
  books:'<svg class="ico" viewBox="0 0 24 24"><path d="M9 3V18H12V3H9M12 5L16 18L19 17L15 4L12 5M5 5V18H8V5H5M3 19V21H21V19H3Z"/></svg>',
  mosque:'<svg class="ico" viewBox="0 0 24 24"><path d="M7 8H17C17.3 8 17.6 8.1 17.8 8.1C17.9 7.8 18 7.4 18 7.1C18 5.8 17.4 4.6 16.3 3.9L12 1L7.7 3.8C6.7 4.6 6 5.8 6 7.1C6 7.5 6.1 7.8 6.2 8.1C6.4 8.1 6.7 8 7 8M24 7C24 5.9 22 4 22 4S20 5.9 20 7C20 7.7 20.4 8.4 21 8.7V13H19V11C19 9.9 18.1 9 17 9H7C5.9 9 5 9.9 5 11V13H3V8.7C3.6 8.4 4 7.7 4 7C4 5.9 2 4 2 4S0 5.9 0 7C0 7.7 .4 8.4 1 8.7V21H10V17C10 15.9 10.9 15 12 15S14 15.9 14 17V21H23V8.7C23.6 8.4 24 7.7 24 7Z"/></svg>',
  quran:'<svg class="ico" viewBox="0 0 24 24"><path d="M19 2L14 6.5V17.5L19 13V2M6.5 5C4.55 5 2.45 5.4 1 6.5V21.16C1 21.41 1.25 21.66 1.5 21.66C1.6 21.66 1.65 21.59 1.75 21.59C3.1 20.94 5.05 20.5 6.5 20.5C8.45 20.5 10.55 20.9 12 22C13.35 21.15 15.8 20.5 17.5 20.5C19.15 20.5 20.85 20.81 22.25 21.56C22.35 21.61 22.4 21.59 22.5 21.59C22.75 21.59 23 21.34 23 21.09V6.5C22.4 6.05 21.75 5.75 21 5.5V19C19.9 18.65 18.7 18.5 17.5 18.5C15.8 18.5 13.35 19.15 12 20V6.5C10.55 5.4 8.45 5 6.5 5Z"/></svg>',
  school:'<svg class="ico" viewBox="0 0 24 24"><path d="M12,3L1,9L12,15L21,10.09V17H23V9M5,13.18V17.18L12,21L19,17.18V13.18L12,17L5,13.18Z"/></svg>',
  target:'<svg class="ico" viewBox="0 0 24 24"><path d="M11,2V4.07C7.38,4.53 4.53,7.38 4.07,11H2V13H4.07C4.53,16.62 7.38,19.47 11,19.93V22H13V19.93C16.62,19.47 19.47,16.62 19.93,13H22V11H19.93C19.47,7.38 16.62,4.53 13,4.07V2M11,6.08V8H13V6.09C15.5,6.5 17.5,8.5 17.92,11H16V13H17.91C17.5,15.5 15.5,17.5 13,17.92V16H11V17.91C8.5,17.5 6.5,15.5 6.08,13H8V11H6.09C6.5,8.5 8.5,6.5 11,6.08M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11Z"/></svg>',
  lang:'<svg class="ico" viewBox="0 0 24 24"><path d="M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z"/></svg>',
  laptop:'<svg class="ico" viewBox="0 0 24 24"><path d="M4,6H20V16H4M20,18A2,2 0 0,0 22,16V6C22,4.89 21.1,4 20,4H4C2.89,4 2,4.89 2,6V16A2,2 0 0,0 4,18H0V20H24V18H20Z"/></svg>',
  briefcase:'<svg class="ico" viewBox="0 0 24 24"><path d="M10,2H14A2,2 0 0,1 16,4V6H20A2,2 0 0,1 22,8V19A2,2 0 0,1 20,21H4C2.89,21 2,20.1 2,19V8C2,6.89 2.89,6 4,6H8V4C8,2.89 8.89,2 10,2M14,6V4H10V6H14Z"/></svg>',
  palette:'<svg class="ico" viewBox="0 0 24 24"><path d="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z"/></svg>',
  pot:'<svg class="ico" viewBox="0 0 24 24"><path d="M19 19C19 20.11 18.11 21 17 21H7C5.9 21 5 20.11 5 19V12H3V10H21V12H19M8 1.5C6.15 1.5 4.65 3 4.65 4.85C4.65 6.7 6.15 8.2 8 8.2H9.53C9.92 8.2 10.29 8.3 10.61 8.5H12.63C12.05 7.45 10.86 6.75 9.53 6.75H8C7 6.75 6.15 5.77 6.15 4.75C6.15 3.73 7 3 8 3M12.85 2C12.85 3 12 3.85 11 3.85V5.35C12.92 5.35 14.5 6.7 14.89 8.5H16.42C16.12 6.67 14.96 5.15 13.35 4.38C13.97 3.77 14.35 2.93 14.35 2Z"/></svg>',
  broom:'<svg class="ico" viewBox="0 0 24 24"><path d="M19.36,2.72L20.78,4.14L15.06,9.85C16.13,11.39 16.28,13.24 15.38,14.44L9.06,8.12C10.26,7.22 12.11,7.37 13.65,8.44L19.36,2.72M5.93,17.57C3.92,15.56 2.69,13.16 2.35,10.92L7.23,8.83L14.67,16.27L12.58,21.15C10.34,20.81 7.94,19.58 5.93,17.57Z"/></svg>',
  cash:'<svg class="ico" viewBox="0 0 24 24"><path d="M3,6H21V18H3V6M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M7,8A2,2 0 0,1 5,10V14A2,2 0 0,1 7,16H17A2,2 0 0,1 19,14V10A2,2 0 0,1 17,8H7Z"/></svg>',
  people:'<svg class="ico" viewBox="0 0 24 24"><path d="M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z"/></svg>',
  paw:'<svg class="ico" viewBox="0 0 24 24"><path d="M8.35,3C9.53,2.83 10.78,4.12 11.14,5.9C11.5,7.67 10.85,9.25 9.67,9.43C8.5,9.61 7.24,8.32 6.87,6.54C6.5,4.77 7.17,3.19 8.35,3M15.5,3C16.69,3.19 17.35,4.77 17,6.54C16.62,8.32 15.37,9.61 14.19,9.43C13,9.25 12.35,7.67 12.72,5.9C13.08,4.12 14.33,2.83 15.5,3M3,7.6C4.14,7.11 5.69,8 6.5,9.55C7.26,11.13 7,12.79 5.87,13.28C4.74,13.77 3.2,12.89 2.41,11.32C1.62,9.75 1.9,8.08 3,7.6M21,7.6C22.1,8.08 22.38,9.75 21.59,11.32C20.8,12.89 19.26,13.77 18.13,13.28C17,12.79 16.74,11.13 17.5,9.55C18.31,8 19.86,7.11 21,7.6M19.33,18.38C19.37,19.32 18.65,20.36 17.79,20.75C16,21.57 13.88,19.87 11.89,19.87C9.9,19.87 7.76,21.64 6,20.75C5,20.26 4.31,18.96 4.44,17.88C4.62,16.39 6.41,15.59 7.47,14.5C8.88,13.09 9.88,10.44 11.89,10.44C13.89,10.44 14.95,13.05 16.3,14.5C17.41,15.72 19.26,16.75 19.33,18.38Z"/></svg>',
  hands:'<svg class="ico" viewBox="0 0 24 24"><path d="M11 6H14L17.29 2.7A1 1 0 0 1 18.71 2.7L21.29 5.29A1 1 0 0 1 21.29 6.7L19 9H11V11A1 1 0 0 1 10 12A1 1 0 0 1 9 11V8A2 2 0 0 1 11 6M5 11V15L2.71 17.29A1 1 0 0 0 2.71 18.7L5.29 21.29A1 1 0 0 0 6.71 21.29L11 17H15A1 1 0 0 0 16 16V15H17A1 1 0 0 0 18 14V13H19A1 1 0 0 0 20 12V11H13V12A2 2 0 0 1 11 14H9A2 2 0 0 1 7 12V9Z"/></svg>',
  notepen:'<svg class="ico" viewBox="0 0 24 24"><path d="M21 10V9L15 3H5C3.89 3 3 3.89 3 5V19C3 20.11 3.9 21 5 21H11V19.13L19.39 10.74C19.83 10.3 20.39 10.06 21 10M14 4.5L19.5 10H14V4.5M22.85 14.19L21.87 15.17L19.83 13.13L20.81 12.15C21 11.95 21.33 11.95 21.53 12.15L22.85 13.47C23.05 13.67 23.05 14 22.85 14.19M19.13 13.83L21.17 15.87L15.04 22H13V19.96L19.13 13.83Z"/></svg>',
  sunrise:'<svg class="ico" viewBox="0 0 24 24"><path d="M3,12H7A5,5 0 0,1 12,7A5,5 0 0,1 17,12H21A1,1 0 0,1 22,13A1,1 0 0,1 21,14H3A1,1 0 0,1 2,13A1,1 0 0,1 3,12M15,12A3,3 0 0,0 12,9A3,3 0 0,0 9,12H15M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M12.71,16.3L15.82,19.41C16.21,19.8 16.21,20.43 15.82,20.82C15.43,21.21 14.8,21.21 14.41,20.82L12,18.41L9.59,20.82C9.2,21.21 8.57,21.21 8.18,20.82C7.79,20.43 7.79,19.8 8.18,19.41L11.29,16.3C11.5,16.1 11.74,16 12,16C12.26,16 12.5,16.1 12.71,16.3Z"/></svg>',
  run:'<svg class="ico" viewBox="0 0 24 24"><path d="M13.5,5.5C14.59,5.5 15.5,4.58 15.5,3.5C15.5,2.38 14.59,1.5 13.5,1.5C12.39,1.5 11.5,2.38 11.5,3.5C11.5,4.58 12.39,5.5 13.5,5.5M9.89,19.38L10.89,15L13,17V23H15V15.5L12.89,13.5L13.5,10.5C14.79,12 16.79,13 19,13V11C17.09,11 15.5,10 14.69,8.58L13.69,7C13.29,6.38 12.69,6 12,6C11.69,6 11.5,6.08 11.19,6.08L6,8.28V13H8V9.58L9.79,8.88L8.19,17L3.29,16L2.89,18L9.89,19.38Z"/></svg>',
  therm:'<svg class="ico" viewBox="0 0 24 24"><path d="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z"/></svg>',
  backspace:'<svg class="ico" viewBox="0 0 24 24"><path d="M19,15.59L17.59,17L14,13.41L10.41,17L9,15.59L12.59,12L9,8.41L10.41,7L14,10.59L17.59,7L19,8.41L15.41,12L19,15.59M22,3A2,2 0 0,1 24,5V19A2,2 0 0,1 22,21H7C6.31,21 5.77,20.64 5.41,20.11L0,12L5.41,3.88C5.77,3.35 6.31,3 7,3H22M22,5H7L2.28,12L7,19H22V5Z"/></svg>',
  compass:'<svg class="ico" viewBox="0 0 24 24"><path d="M14.19,14.19L6,18L9.81,9.81L18,6M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,10.9A1.1,1.1 0 0,0 10.9,12A1.1,1.1 0 0,0 12,13.1A1.1,1.1 0 0,0 13.1,12A1.1,1.1 0 0,0 12,10.9Z"/></svg>'
});
const ICON_CHOICES = ["sun","walk","book","focus","heart","dumb","moon","cal","star"];
const MASCOT = `<svg viewBox="0 0 120 120">
  <ellipse cx="60" cy="113" rx="30" ry="5" fill="rgba(0,0,0,.12)"/>
  <g class="mbody">
    <ellipse cx="45" cy="104" rx="11" ry="6.5" fill="var(--m-limb)"/>
    <ellipse cx="75" cy="104" rx="11" ry="6.5" fill="var(--m-limb)"/>
    <ellipse class="arm l" cx="17" cy="72" rx="7.5" ry="12" fill="var(--m-limb)"/>
    <ellipse class="arm r" cx="103" cy="72" rx="7.5" ry="12" fill="var(--m-limb)"/>
    <path d="M60 24c26 0 42 18 42 44 0 25-17 39-42 39S18 93 18 68c0-26 16-44 42-44z" fill="var(--m-body)"/>
    <ellipse cx="60" cy="82" rx="25" ry="19" fill="var(--m-belly)"/>
    <ellipse class="bhl" cx="51" cy="75" rx="7" ry="3.5" fill="#fff" opacity=".7" transform="rotate(-20 51 75)"/>
    <g class="tbelly">${[[49, 79], [71, 79], [60, 91]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle cy="-3" r="2.8"/><circle cy="3" r="2.8"/><circle cx="-3" r="2.8"/><circle cx="3" r="2.8"/><circle class="tb-c" r="1.8"/></g>`).join("")}</g>
    <path d="M60 25V13" stroke="var(--m-leaf)" stroke-width="4" stroke-linecap="round"/>
    <path d="M60 15C51 3 39 6 41 15c8 3 14 3 19 0z" fill="var(--m-leaf)"/>
    <path d="M60 15c9-12 21-9 19 0-8 3-14 3-19 0z" fill="var(--m-leaf2)"/>
    <g class="grow"></g>
    <g class="cloud"><ellipse cx="97" cy="22" rx="10" ry="6.5" fill="#fff" stroke="#b9e3f7" stroke-width="1.5"/><ellipse cx="89" cy="25" rx="7" ry="5" fill="#fff" stroke="#b9e3f7" stroke-width="1.5"/><ellipse cx="104" cy="25.5" rx="6" ry="4.5" fill="#fff" stroke="#b9e3f7" stroke-width="1.5"/><rect x="86" y="23" width="22" height="6" fill="#fff"/></g>
    <g class="shades"><path d="M38 37h18a2 2 0 0 1 2 2v2a6 6 0 0 1-6 6h-6a8 8 0 0 1-8-8 2 2 0 0 1 2-2zM64 37h18a2 2 0 0 1 2 2 8 8 0 0 1-8 8h-6a6 6 0 0 1-6-6v-2a2 2 0 0 1 2-2z" fill="#2a2440"/><path d="M58 40h4" stroke="#2a2440" stroke-width="3"/><path d="M42 39l4 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/><path d="M68 39l4 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>
    <g class="flower"><circle cx="60" cy="4" r="4.2" fill="#ff8fbf"/><circle cx="65.5" cy="8" r="4.2" fill="#ff8fbf"/><circle cx="63.4" cy="14.2" r="4.2" fill="#ff8fbf"/><circle cx="56.6" cy="14.2" r="4.2" fill="#ff8fbf"/><circle cx="54.5" cy="8" r="4.2" fill="#ff8fbf"/><circle cx="60" cy="9.6" r="3" fill="#ffd34d"/></g>
    <g class="e-open">
      <g class="look"><g class="pupil">
        <ellipse cx="46" cy="59" rx="6.8" ry="8.2" fill="var(--m-ink)"/><ellipse cx="74" cy="59" rx="6.8" ry="8.2" fill="var(--m-ink)"/>
        <circle cx="48.6" cy="55.6" r="2.9" fill="#fff"/><circle cx="76.6" cy="55.6" r="2.9" fill="#fff"/>
        <circle cx="43.6" cy="62.6" r="1.3" fill="#fff" opacity=".9"/><circle cx="71.6" cy="62.6" r="1.3" fill="#fff" opacity=".9"/>
      </g></g>
    </g>
    <g class="e-happy" fill="none" stroke="var(--m-ink)" stroke-width="4.5" stroke-linecap="round"><path d="M37 61q9-11 18 0"/><path d="M65 61q9-11 18 0"/></g>
    <g class="e-sleep" fill="none" stroke="var(--m-ink)" stroke-width="4" stroke-linecap="round"><path d="M38 60q8 5 16 0"/><path d="M66 60q8 5 16 0"/></g>
    <g class="cheeks"><ellipse cx="34" cy="72" rx="6.5" ry="4" fill="#ff8fb3" opacity=".75"/><ellipse cx="86" cy="72" rx="6.5" ry="4" fill="#ff8fb3" opacity=".75"/></g>
    <g class="hearts" fill="#ff6fa8"><path d="M34 77c-5-3.4-7.2-5.6-7.2-8.2a3.6 3.6 0 0 1 7.2-1.1 3.6 3.6 0 0 1 7.2 1.1c0 2.6-2.2 4.8-7.2 8.2z"/><path d="M86 77c-5-3.4-7.2-5.6-7.2-8.2a3.6 3.6 0 0 1 7.2-1.1 3.6 3.6 0 0 1 7.2 1.1c0 2.6-2.2 4.8-7.2 8.2z"/></g>
    <path class="mo-smile" d="M49 73q5.5 6 11 0q5.5 6 11 0" fill="none" stroke="var(--m-ink)" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="mo-big"><path d="M49 71q11 18 22 0z" fill="#8a2338"/><path d="M54 79q6 5 12 0q-6-4-12 0z" fill="#ff7a8f"/></g>
    <path class="mo-flat" d="M54 76q6 2 12 0" fill="none" stroke="var(--m-ink)" stroke-width="4" stroke-linecap="round"/>
    <path class="mo-hmm" d="M55 75.5q5.5 4.5 11 -1" fill="none" stroke="var(--m-ink)" stroke-width="4" stroke-linecap="round"/>
    <g class="m-worry"><path d="M39 47q8 0 13-6M81 47q-8 0-13-6" fill="none" stroke="var(--m-ink)" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M52 78q4-4 8 0t8 0" fill="none" stroke="var(--m-ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path class="sweat" d="M95 46c3 5 4 8 4 10a4 4 0 0 1-8 0c0-2 1-5 4-10z" fill="var(--sky)" stroke="var(--on-info)" stroke-width="1.2"/></g>
    <g class="m-moon"><path d="M23 13a10 10 0 1 0 9 15 8 8 0 0 1-9-15z" fill="#ffd34d"/><path d="M36 9l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1z" fill="#ffd34d"/></g>
    <g class="m-spark" fill="var(--gold)">${[[11, 40], [109, 46], [104, 96]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M0-7 1.8-1.8 7 0 1.8 1.8 0 7-1.8 1.8-7 0-1.8-1.8z"/></g>`).join("")}</g>
    <text class="zz" x="88" y="34" font-family="Fredoka, sans-serif" font-weight="700" font-size="16" fill="var(--sky)">z</text>
  </g>
</svg>`;

/* ================= Helpers ================= */
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, "0");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const slug = s => String(s ?? "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").slice(0, 40) || "x";
const uid = () => "h" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const pick = a => a[Math.floor(Math.random() * a.length)];
const reduced = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
const clone = o => JSON.parse(JSON.stringify(o));
// Progress fills slide in with transform (never width), so they animate on the compositor.
const fillPct = p => `transform:translateX(${Math.max(0, Math.min(100, +p || 0)) - 100}%)`;
const setFill = (el, p) => { if (el) el.style.transform = `translateX(${Math.max(0, Math.min(100, +p || 0)) - 100}%)`; };
function tm(s, fallback) {
  if (typeof s === "number") return s;
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(s || "").trim());
  return m ? (+m[1]) * 60 + (+m[2]) : fallback;
}
const hhmm = m => `${pad(Math.floor((m % 1440) / 60))}:${pad(m % 60)}`;
const fmtClock = m => { m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60), mm = pad(m % 60); return `${(h % 12) || 12}:${mm} ${h < 12 ? "am" : "pm"}`; };
// "5:00 – 9:00 am", or "10:00 pm – 5:00 am" when the meridiem changes.
const fmtRange = (a, b) => { const x = fmtClock(a), y = fmtClock(b); return x.slice(-2) === y.slice(-2) ? `${x.slice(0, -3)} – ${y}` : `${x} – ${y}`; };

/* ================= Error handling ================= */
const APP_VERSION = "2026.12.04";
const ERR_KEY = "tunas-errors";
let errShownAt = 0; const notices = [];
function logError(where, err) {
  const msg = String((err && (err.message || err.reason)) || err || "unknown").slice(0, 200);
  try { console.error("[Tunas]", where, err); } catch (e) {}
  try { const list = JSON.parse(localStorage.getItem(ERR_KEY) || "[]"); list.unshift({ t: new Date().toISOString(), where: String(where).slice(0, 60), msg, v: APP_VERSION });
    localStorage.setItem(ERR_KEY, JSON.stringify(list.slice(0, 15))); } catch (e) {}
}
// Log the error and tell the user once in a while (not a flood of toasts).
function reportError(where, err, msgKey) {
  logError(where, err);
  if (Date.now() - errShownAt < 4000) return; errShownAt = Date.now();
  try { toast(T(msgKey || "errGeneric"), "x", 5000); } catch (e) {}
}
window.addEventListener("error", e => { if (!e || (e.message && /^Script error/.test(e.message))) return; reportError("window", e.error || e.message); });
window.addEventListener("unhandledrejection", e => reportError("promise", e && e.reason));

// Storage that never throws: returns false (and tells the user why) instead of silently losing data.
function storeGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
function storeDel(key) { try { localStorage.removeItem(key); } catch (e) {} }
function storeSet(key, value) {
  try { localStorage.setItem(key, value); return true; }
  catch (e) {
    const full = e && (e.name === "QuotaExceededError" || e.name === "NS_ERROR_DOM_QUOTA_REACHED" || e.code === 22 || e.code === 1014);
    reportError("storage:" + key, e, full ? "errStorageFull" : "errStorageBlocked"); return false;
  }
}
// Read saved JSON. If it's damaged, keep a copy under a new key so nothing is lost, then start fresh.
function loadJSON(key, check) {
  const raw = storeGet(key); if (raw == null) return { value: null };
  try { const v = JSON.parse(raw); if (check(v)) return { value: v }; throw new Error("unexpected shape"); }
  catch (e) { try { localStorage.setItem(`${key}-corrupt-${Date.now()}`, raw); } catch (_) {} logError("load:" + key, e); notices.push("errCorrupt"); return { value: null, corrupt: true }; }
}
const LIMITS = { routineBytes: 1000000, backupBytes: 4000000, lockedBytes: 6000000, sections: 30, items: 80, exercises: 30, weekly: 30, text: 300, guideSections: 12, guideLines: 20, tips: 50 };

/* ================= Language ================= */
const LANG_KEY = "tunas-lang";
let LANG = "en";
try { LANG = localStorage.getItem(LANG_KEY) || ((navigator.language || "").toLowerCase().startsWith("ms") ? "ms" : "en"); } catch (e) {}
if (!window.TUNAS_I18N[LANG]) LANG = "en";
// Each colour theme has its own Tunas personality: persona lines override the normal text.
function T(key, ...a) {
  const L = window.TUNAS_I18N[LANG] || {}, p = ((L.persona || {})[window.TUNAS_THEME] || {});
  const v = key in p ? p[key] : (L[key] ?? window.TUNAS_I18N.en[key]);
  // A missing word shows nothing rather than "undefined" (it can only happen if a phone holds files from two releases).
  return typeof v === "function" ? v(...a) : v ?? "";
}
const locale = () => T("locale");
function applyStatic() {
  document.documentElement.lang = LANG === "ms" ? "ms" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = T(el.dataset.i18n); });
  $("tabbar").setAttribute("aria-label", T("mainNav")); $("stStreak").setAttribute("aria-label", T("streakTip")); $("stXP").setAttribute("aria-label", T("xpToday")); $("stLv").setAttribute("aria-label", T("levelTip"));
}

/* ================= Colour themes ================= */
const THEME_KEY = "tunas-theme";
const THEMES = [ { id: "pandan", c: "#4aa85c", bar: "#4aa85c" }, { id: "sakura", c: "#ff6fa8", bar: "#ff6fa8" }, { id: "langit", c: "#1cb0f6", bar: "#1cb0f6" }, { id: "ungu", c: "#a46cf0", bar: "#a46cf0" } ];
let THEME = "pandan"; try { THEME = localStorage.getItem(THEME_KEY) || "pandan"; } catch (e) {}
function applyTheme(id, persist) {
  const t = THEMES.find(x => x.id === id) || THEMES[0]; THEME = t.id; window.TUNAS_THEME = t.id;
  if (t.id === "pandan") delete document.documentElement.dataset.accent; else document.documentElement.dataset.accent = t.id;
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", t.bar);
  if (persist) { try { localStorage.setItem(THEME_KEY, t.id); } catch (e) {} }
}
applyTheme(THEME, false);
/* ================= Display comfort: light/dark and text size ================= */
// Kept on this phone only (like the colour theme): appearance follows the phone unless picked here, and text can be made bigger.
// Style: Classic is the original look; Soft (rounder, gentle shadows) and Bold (bigger taps, deeper 3D edges) restyle every colour theme.
// Calm and Festive were replaced by Soft and Bold, so a saved old style maps to its new one.
const LOOK_KEY = "tunas-look", MODES = ["system", "light", "dark"], TEXTS = ["normal", "large"], STYLES = ["classic", "soft", "bold"], OLD_STYLES = { calm: "soft", festive: "bold" };
let LOOK = { mode: "system", text: "normal", style: "classic" };
try { const v = JSON.parse(localStorage.getItem(LOOK_KEY) || "{}") || {}; if (MODES.includes(v.mode)) LOOK.mode = v.mode; if (TEXTS.includes(v.text)) LOOK.text = v.text; const st = OLD_STYLES[v.style] || v.style; if (STYLES.includes(st)) LOOK.style = st; } catch (e) {}
function applyLook(persist) {
  const r = document.documentElement;
  if (LOOK.mode === "system") delete r.dataset.theme; else r.dataset.theme = LOOK.mode;
  if (LOOK.text === "large") r.dataset.text = "large"; else delete r.dataset.text;
  if (LOOK.style === "classic") delete r.dataset.style; else r.dataset.style = LOOK.style;
  if (persist) { try { localStorage.setItem(LOOK_KEY, JSON.stringify(LOOK)); } catch (e) {} }
}
applyLook(false);
const segLook = (key, list, label) => `<div class="seg" role="group" aria-label="${label}">${list.map(v => `<button type="button" data-look="${key}:${v}" aria-pressed="${LOOK[key] === v}">${T("look_" + v)}</button>`).join("")}</div>`;
function setLook(pair) {
  const [k, v] = pair.split(":"); if (!((k === "mode" && MODES.includes(v)) || (k === "text" && TEXTS.includes(v)) || (k === "style" && STYLES.includes(v))) || LOOK[k] === v) return;
  LOOK[k] = v; applyLook(true); sfx("ding");
}
const themePicker = () => `<div class="swatches" role="group" aria-label="${T("theme")}">${THEMES.map(t => `<button type="button" class="swatch" data-theme-pick="${t.id}" aria-pressed="${THEME === t.id}" style="--sw:${t.c}"><i></i><span>${T("themeNames")[t.id]}</span><small>${T("themeTags")[t.id]}</small></button>`).join("")}</div>`;
function pickTheme(id) { applyTheme(id, true); sfx("ding"); jump($("mascot")); say(T("themeHello"), T("themeTagLine", T("themeTags")[THEME]), "cheer", 3500); }

/* ================= Routine config ================= */
const CFG_KEY = "tunas-config", DATA_KEY = "tunas-data-v1", SND_KEY = "tunas-sound";
const defaultRoutine = () => { const r = window.resolveTemplate(window.TUNAS_TEMPLATES.find(t => t.id === "worker").routine, LANG); r.name = LANG === "ms" ? "Kawan" : "Friend"; return r; };
let RAW = loadJSON(CFG_KEY, v => v && Array.isArray(v.blocks) && v.blocks.length).value, RAW_IS_DEFAULT = false;
if (!RAW) { RAW = defaultRoutine(); RAW_IS_DEFAULT = true; }

let CFG, BLOCKS, FOCUS, WORKOUTS, PROG, WEEKLY, TIPS, EXMAP;
function validateRoutine(r) {
  if (!r || typeof r !== "object" || Array.isArray(r)) return T("badFile");
  if (!Array.isArray(r.blocks) || !r.blocks.length) return T("errNoBlocks");
  if (r.blocks.length > LIMITS.sections) return T("errTooBig");
  for (const b of r.blocks) {
    if (!b || typeof b !== "object" || !Array.isArray(b.items)) return T("errNoItems", b && b.title || "?");
    if (b.items.length > LIMITS.items) return T("errTooBig");
  }
  for (const w of Object.values(r.workouts || {})) if (w && Array.isArray(w.exercises) && w.exercises.length > LIMITS.exercises) return T("errTooBig");
  if (Array.isArray(r.weekly) && r.weekly.length > LIMITS.weekly) return T("errTooBig");
  if (r.packs != null && (!Array.isArray(r.packs) || r.packs.length > 60 || !r.packs.every(x => typeof x === "string"))) return T("badFile");
  if (r.day != null && (typeof r.day !== "object" || Array.isArray(r.day))) return T("badFile");
  if (r.fitness != null && (typeof r.fitness !== "object" || Array.isArray(r.fitness))) return T("badFile");
  if (r.skin != null && (typeof r.skin !== "object" || Array.isArray(r.skin))) return T("badFile");
  if (r.away != null && (typeof r.away !== "object" || Array.isArray(r.away))) return T("badFile");
  return guideError(r);
}
// Guide and tips are shown with md(), which escapes first; here we only check shape and size.
function guideError(r) {
  const strs = a => Array.isArray(a) && a.every(x => typeof x === "string");
  if (r.tips != null) { if (!strs(r.tips)) return T("badFile"); if (r.tips.length > LIMITS.tips) return T("errGuideBig"); }
  const g = r.guide; if (g == null) return null;
  if (typeof g !== "object" || Array.isArray(g) || (g.title != null && typeof g.title !== "string")) return T("badFile");
  if (g.sections == null) return null;
  if (!Array.isArray(g.sections)) return T("badFile");
  if (g.sections.length > LIMITS.guideSections) return T("errGuideBig");
  for (const sec of g.sections) {
    if (!sec || typeof sec !== "object" || (sec.title != null && typeof sec.title !== "string") || (sec.lines != null && !strs(sec.lines))) return T("badFile");
    if ((sec.lines || []).length > LIMITS.guideLines) return T("errGuideBig");
  }
  return null;
}
// "Only on these weekdays" (0 = Sunday). Anything invalid or empty means every day.
function weekdays(a) { const d = Array.isArray(a) ? [...new Set(a.map(Number).filter(n => Number.isInteger(n) && n >= 0 && n <= 6))] : []; return d.length && d.length < 7 ? d : null; }
// Cut very long text so one huge field can't break the layout or fill storage.
function clampText(o) {
  if (typeof o === "string") return o.length > LIMITS.text ? o.slice(0, LIMITS.text) : o;
  if (Array.isArray(o)) return o.map(clampText);
  if (o && typeof o === "object") { const out = {}; Object.keys(o).forEach(k => { if (k !== "__proto__" && k !== "constructor") out[k] = clampText(o[k]); }); return out; }
  return o;
}
// Count habits ("8 glasses of water"): a target of 2–99 turns a habit into tap-to-add +1. Anything else is a normal tick.
function goalOf(v) { const n = parseInt(v, 10); return n >= 2 ? Math.min(n, 99) : 0; }
function applyRoutine(r) {
  CFG = r;
  BLOCKS = r.blocks.map(b => {
    const from = tm(b.from, 0); let to = tm(b.to, from + 120); if (to <= from) to += 1440;
    return { id: slug(b.id || b.title), title: b.title || "Section", icon: I[b.icon] ? b.icon : "star", range: b.from && b.to ? fmtRange(from, to) : (b.range || ""), from, to, remind: b.remind ? tm(b.remind, null) : null,
      say: Array.isArray(b.say) ? b.say : null,
      items: (b.items || []).map(i => ({ id: slug(i.id || i.title), t: i.title || "", n: i.note || "", time: i.time || "",
        key: !!i.quest, alt: !!i.everyOtherDay, hide: Array.isArray(i.hideOnDays) && i.hideOnDays.length ? i.hideOnDays.map(Number) : null, dyn: !!i.useFocus, on: weekdays(i.onDays), dt: i.days === "work" || i.days === "off" ? i.days : null, goal: goalOf(i.target),
        exo: typeof i.exercise === "boolean" ? i.exercise : null })) };
  });
  // The routine's own times, so Ramadan mode (see below) can move them and always put them back.
  BLOCKS.forEach((b, k) => { const raw = r.blocks[k]; b.auto = !!(raw.from && raw.to); b.base = { from: b.from, to: b.to, remind: b.remind, range: b.range }; });
  FOCUS = {};
  for (let k = 0; k < 7; k++) { const f = (r.focus || {})[k] || (r.focus || {})[String(k)] || {}; FOCUS[k] = { t: f.title || (LANG === "ms" ? "1 jam: fokus" : "1 hour: focus"), n: f.note || "" }; }
  WORKOUTS = {};
  const woOn = r.showWorkouts !== false;
  if (!woOn) BLOCKS.forEach(b => b.items.forEach(i => { i.hide = null; }));
  Object.entries(woOn ? (r.workouts || {}) : {}).forEach(([day, w]) => {
    if (!w || !Array.isArray(w.exercises) || !w.exercises.length) return;
    const from = w.from != null ? tm(w.from, null) : null; let to = w.to != null ? tm(w.to, null) : null;
    if (from != null && to != null && to <= from) to += 1440;
    WORKOUTS[+day] = { name: w.name || "Workout", when: w.when || "", sets: [1, 2, 3, 4, 5].includes(+w.sets) ? +w.sets : null, from, to, remind: w.remind ? tm(w.remind, null) : (from != null ? from : null),
      after: slug(w.after || BLOCKS[0].id), say: Array.isArray(w.say) ? w.say : null,
      ex: w.exercises.map(e => ({ id: slug(e.id || e.name), name: e.name || "Exercise", reps: e.reps || "8–12", rest: e.rest || "60s", cue: e.cue || "", bw: !!e.bodyweight, unit: e.unit === "sec" ? "sec" : "" })) };
  });
  PROG = r.progression || {};
  WEEKLY = (r.weekly || []).map(w => ({ id: slug(w.id || w.title), t: w.title || "" }));
  TIPS = (r.tips && r.tips.length) ? r.tips : ["**Small steps, every day.**"];
  EXMAP = {}; Object.values(WORKOUTS).forEach(W => W.ex.forEach(ex => { EXMAP[ex.id] ||= ex; }));
}
try { applyRoutine(RAW); }
catch (e) { // A saved routine that can't be shown: keep a copy and fall back to the starter routine.
  logError("applyRoutine", e); const raw = storeGet(CFG_KEY); if (raw) storeSet(`${CFG_KEY}-corrupt-${Date.now()}`, raw);
  notices.push("errCorrupt"); RAW = defaultRoutine(); RAW_IS_DEFAULT = true; applyRoutine(RAW);
}
// Save first, then switch. If saving fails, the old routine stays active and nothing half-changes.
function saveRoutine(r) {
  const prev = RAW;
  try { applyRoutine(r); } catch (e) { reportError("applyRoutine", e, "errSaveRoutine"); applyRoutine(prev); return false; }
  if (!storeSet(CFG_KEY, JSON.stringify(r))) { applyRoutine(prev); return false; }
  RAW = r; RAW_IS_DEFAULT = false; if (typeof clOnSaved === "function") clOnSaved(); return true;
}

/* ================= Game rules ================= */
const XP = { item: 10, key: 20, workout: 50, planB: 30, perfect: 50, quest: 40, pr: 25, weekly: 15, back: 60 };
const COLORS = [["--gold","--gold-d"],["--sky","--sky-d"],["--green","--green-d"],["--orange","--orange-d"],["--pink","--pink-d"]];
const BADGES = [
  { id:"first", ic:"check", n:"1", test:S=>S.ticks>=1 }, { id:"quest", ic:"star", n:"", test:S=>S.quests>=1 }, { id:"perfect", ic:"trophy", n:"", test:S=>S.perfectDays>=1 },
  { id:"streak3", ic:"flame", n:"3", test:S=>S.bestStreak>=3 }, { id:"streak7", ic:"flame", n:"7", test:S=>S.bestStreak>=7 }, { id:"streak30", ic:"flame", n:"30", test:S=>S.bestStreak>=30 },
  { id:"iron", ic:"dumb", n:"", test:S=>S.workouts>=1 }, { id:"fullweek", ic:"cal", n:"", test:S=>S.fullWeeks>=1 }, { id:"w12", ic:"dumb", n:"12", test:S=>S.workouts>=12 },
  { id:"pr1", ic:"bolt", n:"", test:S=>S.prs>=1 }, { id:"pr10", ic:"bolt", n:"10", test:S=>S.prs>=10 }, { id:"habit14", ic:"star", n:"14", test:S=>S.topQuestCount>=14 },
  { id:"perfect7", ic:"trophy", n:"7", test:S=>S.perfectDays>=7 }, { id:"ticks500", ic:"check", n:"500", test:S=>S.ticks>=500 }, { id:"lv5", ic:"shield", n:"5", test:S=>S.level>=5 }, { id:"lv10", ic:"shield", n:"10", test:S=>S.level>=10 },
];
// Progress toward each badge: [have, need]. Locked badges show it so there is always a next goal.
const BADGE_GOAL = { first: S => [S.ticks, 1], quest: S => [S.quests, 1], perfect: S => [S.perfectDays, 1], streak3: S => [S.bestStreak, 3], streak7: S => [S.bestStreak, 7],
  streak30: S => [S.bestStreak, 30], iron: S => [S.workouts, 1], fullweek: S => [S.fullWeeks, 1], w12: S => [S.workouts, 12], pr1: S => [S.prs, 1], pr10: S => [S.prs, 10],
  habit14: S => [S.topQuestCount, 14], perfect7: S => [S.perfectDays, 7], ticks500: S => [S.ticks, 500], lv5: S => [S.level, 5], lv10: S => [S.level, 10] };
// Some badges need workout days or ★ habits. A badge the routine can't earn is left out (and out of the count) until the
// routine has what it needs, so nobody is shown a goal they can never reach. A badge already earned always stays.
const hasWO = () => Object.keys(WORKOUTS).length > 0, hasStar = () => BLOCKS.some(b => b.items.some(i => i.key));
const BADGE_NEEDS = { iron: hasWO, fullweek: hasWO, w12: hasWO, pr1: hasWO, pr10: hasWO, habit14: hasStar, quest: () => hasStar() || hasWO() };
const badgesFor = S => BADGES.filter(b => !BADGE_NEEDS[b.id] || BADGE_NEEDS[b.id]() || b.test(S));
const badgeName = id => (T("badge")[id] || [id, ""])[0], badgeHow = id => (T("badge")[id] || ["", ""])[1];
const titleOf = n => { const t = T("titles"); return t[Math.min(n - 1, t.length - 1)]; };

/* ================= Level rewards ================= */
// Every new level gives a gift to keep: even levels a find that is Rare or better, odd levels a streak shield (or a
// normal find when 2 shields are already held), and every level a restore point (see Find upgrade). Levels 2 to 10 also bring a new title. Gifts are given once per level:
// store.lvup = { top: highest level already rewarded }. Unticking and ticking again can't earn the same level twice.
// Old data without it starts at the current level, so nothing is handed out in a burst.
const lvGift = n => (n % 2 ? "shield" : "find"), lvNewTitle = n => n >= 2 && n <= T("titles").length;
function lvupState() {
  if (!store.lvup || typeof store.lvup !== "object" || Array.isArray(store.lvup)) store.lvup = {};
  const t = Math.floor(+store.lvup.top); if (!(t >= 1)) delete store.lvup.top; else store.lvup.top = Math.min(t, 999);
  return store.lvup;
}
// What the next level brings, for the Progress card: "Next at Level 4: Grinder title + a Rare find".
function lvNextText(level) {
  const n = level + 1, parts = [];
  if (lvNewTitle(n)) parts.push(T("lvGiftTitle", titleOf(n)));
  parts.push(T(lvGift(n) === "find" ? "lvGiftFind" : "lvGiftShield"), T("lvGiftRp"));
  return T("lvNext", n, parts.join(" + "));
}
/* Level roadmap: a page from the level card (Today and Me) with the gifts of the next 5 levels and the XP each one still
   needs. Looks only: it reads the same rules grantLevels uses, gives nothing and saves nothing. Levels already rewarded
   (climbing back after unticking) say so, because gifts are given once per level. */
const ROAD_N = 5, lvStart = n => 125 * n * (n - 1);
function roadGifts(n, outfit) {
  const g = [], add = (c, ico, t, s) => g.push(`<li class="${c}"><span class="rd-ico" aria-hidden="true">${ico}</span><span><b>${t}</b>${s ? `<small>${s}</small>` : ""}</span></li>`);
  if (lvNewTitle(n)) add("rg-title", TITLE_SVG, T("roadTitle", esc(titleOf(n))));
  if (lvGift(n) === "find") add("rg-rare", I.chest, T("roadFind"), outfit ? T("roadOutfit", wearName(outfit.id)) : "");
  else add("rg-shield", SHIELD_ICO, T("shieldName"), T("roadShieldFull", SHIELD_MAX));
  add("rg-rp", RP_ICO, T("rpName", 1));
  const b = BADGES.find(x => x.id === "lv" + n); if (b) add("rg-badge", I.trophy, T("roadBadge", badgeName(b.id)));
  return g.join("");
}
function renderRoadmap(keep) {
  const body = $("shBody"), top = keep ? body.scrollTop : 0, S = nowS || lastS || computeAll(), L = S.L, got = lvupState().top || L.n;
  // The outfit that comes with a first Rare: shown on the first level that gives one, while the player has none yet.
  const owned = wearOwned(), rareWear = WEAR.find(x => x.r === 1 && !wearOpen(x, owned));
  let outfit = rareWear;
  const rows = Array.from({ length: ROAD_N }, (_, i) => { const n = L.n + 1 + i, had = n <= got, first = !i;
    const of = !had && lvGift(n) === "find" ? outfit : null; if (of) outfit = null;
    return `<li class="rd-row${first ? " next" : ""}"><span class="rd-node" aria-hidden="true">${n}</span><div class="card rd-card">
      <p class="rd-h"><b>${T("level", n)}</b><span>${T("roadToGo", lvStart(n) - S.xp)}</span></p>
      ${first ? `<div class="bar" aria-hidden="true"><i style="${fillPct(100 * L.cur / L.span)}"></i></div>` : ""}
      ${had ? `<p class="rd-had">${I.check}<span>${T("roadHad")}</span></p>` : `<ul class="rd-gifts">${roadGifts(n, of)}</ul>`}</div></li>`; }).join("");
  $("shHead").innerHTML = sheetHead("shield", T("roadName"), T("roadSub"), null, "--sky");
  body.innerHTML = `<ol class="road"><li class="rd-row here"><span class="rd-node mascot happy" aria-hidden="true">${mascotSVG()}</span><div class="rd-now"><small>${T("roadHere")}</small>
      <b>${T("level", L.n)} · <span>${esc(titleOf(L.n))}</span></b></div></li>${rows}</ol><p class="shelf-how">${T("roadHow", XP)}</p>`;
  $("shClose").onclick = closeSheet;
  if (keep) body.scrollTop = top;
}
// Gives the gifts for levels above the last rewarded one and returns their cards for the celebration.
function grantLevels(level) {
  const u = lvupState(); if (u.top == null) { u.top = level; save(); return null; }
  if (level <= u.top) return null;
  const today = dkey(routineDate()), cards = [];
  for (let n = u.top + 1; n <= level; n++) {
    if (lvNewTitle(n)) cards.push(titleCard(n));
    if (lvGift(n) === "find") cards.push(findCard(openFind(today, Math.random, 1)));
    else cards.push(rollShield(today, () => 0) ? shieldCard() : findCard(openFind(today)));
  }
  cards.push(rpCard(rpGive(level - u.top)));
  const wc = wearNewCards(); if (wc) cards.push(wc);
  u.top = level; save(); return cards;
}
const TITLE_SVG = `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M15 28 9 44l7-3 4 6 5-15M33 28l6 16-7-3-4 6-5-15" fill="#25aaf0" stroke="#13709f" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="24" cy="20" r="15" fill="#ffcc33" stroke="#c48a00" stroke-width="3"/><path d="M24 11.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" fill="#fff6d6" stroke="#c48a00" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cx="16" cy="13" rx="3.5" ry="2" fill="#fff" opacity=".55" transform="rotate(-35 16 13)"/></svg>`;
const titleCard = n => `<div class="find title-find"><span class="find-art">${TITLE_SVG}</span><span class="find-txt"><small>${T("lvTitleNew")}</small><b>${esc(titleOf(n))}</b><span>${T("lvTitleSub")}</span></span></div>`;

/* ================= Progress storage ================= */
// Streak shield rules (see Streak shields). Set here because loading saved data already checks them.
const SHIELD_MAX = 2, SHIELD_ODDS = 0.25, SHIELD_PITY = 5, SHIELD_MIN_STREAK = 2;
// Workout check-in reasons (see woState). Set here because loading saved data already checks them.
const WO_WHY = ["rain", "late", "tired", "sick"];
// Resting the workout (see checkin.js): sick can always rest it; tired can rest it up to TIRED_RESTS times a week.
const TIRED_RESTS = 2;
// Comeback bonus rules (see Comeback bonus): 2+ quiet days in a row, then tick 3 habits on the first day back.
const BACK_GAP = 2, BACK_TICKS = 3;
// Sunday reflection chips (see Sunday reflection): id and icon. REFL_KEEP is about five years of Sundays.
const REFL = [["sleep", "sleep"], ["plan", "notepen"], ["buddy", "hands"], ["small", "sprout"], ["morning", "sunrise"], ["phone", "phoneoff"], ["move", "run"], ["kind", "heart"]];
const REFL_KEEP = 260;
let store = loadJSON(DATA_KEY, v => v && typeof v === "object" && v.days && typeof v.days === "object").value || { days:{}, weeks:{}, logs:{}, seen:{}, rest:{} };
/* ================= First day ================= */
// store.join = { day: "YYYY-MM-DD", at: minutes since midnight (past 24:00 before 4am) } is saved once, when a new player
// finishes the welcome. Only that day uses it: sections whose time ended before then don't count as missed.
function joinState() { const j = store.join; if (j == null) return;
  if (!j || typeof j !== "object" || !/^\d{4}-\d\d-\d\d$/.test(j.day) || !(+j.at >= 0 && +j.at < 2880)) { delete store.join; return; }
  store.join = { day: j.day, at: Math.round(+j.at) }; }
/* ================= Habit notes ================= */
// A short optional note on a habit ticked today (e.g. "ran 3 km"), written on the habit's page and shown in its 30-day
// stats. Saved as store.notes = { "YYYY-MM-DD": { habitId: "text" } } and carried by backups like the rest of store.
// Notes give no XP. An unticked habit keeps its note, but it only shows while the habit is ticked that day.
const NOTE_MAX = 80;
function notesState() {
  const n = store.notes; if (!n || typeof n !== "object" || Array.isArray(n)) { delete store.notes; return; }
  Object.keys(n).forEach(k => { const v = n[k];
    if (!/^\d{4}-\d\d-\d\d$/.test(k) || !v || typeof v !== "object" || Array.isArray(v)) return void delete n[k];
    Object.keys(v).forEach(id => { const t = typeof v[id] === "string" ? v[id].replace(/\s+/g, " ").trim().slice(0, NOTE_MAX) : "";
      if (t) v[id] = t; else delete v[id]; });
    if (!Object.keys(v).length) delete n[k]; });
}
const noteOf = (k, id) => ((store.notes || {})[k] || {})[id] || "";
function setNote(k, id, text) {
  const t = String(text || "").replace(/\s+/g, " ").trim().slice(0, NOTE_MAX), n = (store.notes ||= {});
  if (t) (n[k] ||= {})[id] = t; else if (n[k]) { delete n[k][id]; if (!Object.keys(n[k]).length) delete n[k]; }
  save();
}
/* ================= Habit pause ================= */
// A habit can be paused (holiday, injury, a busy season) from its page. While paused it leaves the day's list, so it never
// counts against the day, the streak, the ★ habits, the quests or the chest, and it gives no XP. Its medals, ticks and
// notes stay as they are, and it can be resumed any time. A habit already ticked on a paused day stays on that day's list,
// so pausing after ticking never takes XP back. Saved as store.pause = { habitId: [[from, to], ...] }: each pair is a
// pause from day "from" up to (not including) day "to"; the last pair has no "to" while the habit is still paused.
// Keeping the old pairs means the days it was paused stay "not on the list" in its 30-day stats after it's resumed.
const PAUSE_SPANS = 12;
function pauseState() {
  const p = store.pause; if (p == null) return;
  if (!p || typeof p !== "object" || Array.isArray(p)) { delete store.pause; return; }
  const ok = k => typeof k === "string" && /^\d{4}-\d\d-\d\d$/.test(k);
  Object.keys(p).forEach(id => { const v = Array.isArray(p[id]) ? p[id] : [];
    const out = v.filter(x => Array.isArray(x) && ok(x[0]) && (x[1] == null || (ok(x[1]) && x[1] > x[0]))).map(x => (x[1] == null ? [x[0]] : [x[0], x[1]]))
      .sort((a, b) => (a[0] < b[0] ? -1 : 1)).filter((x, n, a) => n === a.length - 1 || x[1] != null).slice(-PAUSE_SPANS);
    if (out.length) p[id] = out; else delete p[id]; });
}
const pauseSpan = (id, k) => ((store.pause || {})[id] || []).some(x => x[0] <= k && (x[1] == null || k < x[1]));
const isPausedNow = id => { const v = (store.pause || {})[id]; return !!(v && v.length && v[v.length - 1][1] == null); };
const pausedSince = id => (isPausedNow(id) ? store.pause[id][store.pause[id].length - 1][0] : null);
// Paused on day d and not ticked that day: off the list.
const pausedOff = (i, d) => { if (!store.pause) return false; const k = dkey(d); return pauseSpan(i.id, k) && !(store.days[k] || {})[i.id]; };
// It starts today when nothing has been ticked yet today, and tomorrow otherwise, so pausing the habits still left at
// night can't turn a half-done day into a perfect day, a cleared quest or a chest.
const dayStarted = k => Object.values(store.days[k] || {}).some(v => v === true);
function pauseFrom() { const d = routineDate(), k = dkey(d); if (!dayStarted(k)) return k; d.setDate(d.getDate() + 1); return dkey(d); }
function pauseHabit(id) {
  if (isPausedNow(id)) return false;
  const k = pauseFrom(), v = ((store.pause ||= {})[id] ||= []);
  const last = v[v.length - 1]; if (last && last[1] === k) last.pop(); else v.push([k]); // paused again on the day it was resumed
  pauseState(); save(); return true;
}
function resumeHabit(id) {
  if (!isPausedNow(id)) return false;
  const k = dkey(routineDate()), v = store.pause[id], last = v[v.length - 1];
  if (last[0] >= k) v.pop(); else last[1] = k; // paused and resumed the same day: as if it never happened
  pauseState(); save(); return true;
}
// Pausing every habit would leave an empty day that can't count, so at least one has to stay going.
const activeHabits = () => BLOCKS.flatMap(b => b.items).filter(i => !isPausedNow(i.id)).length;
// The gentle suggestion: after 30 days with Tunas, a habit that was ticked on under 20% of its days in the last 30 (and was
// on the list at least 10 of them) gets a kind note that pausing is okay. It's only ever a suggestion; nothing pauses on its own.
const PAUSE_HINT_DAYS = 30, PAUSE_HINT_PCT = 20;
const pauseHint = (i, s) => !isPausedNow(i.id) && s.pct != null && s.due >= 10 && s.pct < PAUSE_HINT_PCT
  && dayNum(routineDate()) - dayNum(keyToDate(sinceDay())) >= PAUSE_HINT_DAYS;
/* ================= Ramadan mode ================= */
// Optional and off by default. The player sets the first day, 29 or 30 days, and their own sahur and iftar times
// (nothing is looked up online). On those days the first morning section starts at sahur and the first section from
// 4pm starts at iftar, each with its reminder at that time; the section before each one stretches or shrinks to meet it.
// Only times move: habits, ticks, streak, quests and the chest work as usual, and calendar reminders keep the normal
// times. Turning it off, or the month ending, brings the normal times straight back. Saved as store.ram = { on, start,
// days, sahur, iftar }; backups carry it with the rest of store, and old data without it is simply off.
const RAM = { sahur: [240, 450, "05:00"], iftar: [1020, 1230, "19:15"] }; // earliest, latest, default
function ramState() {
  const r = store.ram && typeof store.ram === "object" && !Array.isArray(store.ram) ? store.ram : (store.ram = {});
  r.on = r.on === true; r.days = +r.days === 29 ? 29 : 30;
  if (typeof r.start !== "string" || !/^\d{4}-\d\d-\d\d$/.test(r.start)) delete r.start;
  ["sahur", "iftar"].forEach(k => { const [lo, hi, def] = RAM[k], m = tm(r[k], null); r[k] = m != null && m >= lo && m <= hi ? hhmm(m) : def; });
  if (r.on && !r.start) r.on = false;
  return r;
}
const ramEnd = r => { const e = keyToDate(r.start); e.setDate(e.getDate() + r.days); return dkey(e); }; // the day after the last
const ramOn = (d = routineDate()) => { const r = ramState(), k = dkey(d); return r.on && k >= r.start && k < ramEnd(r); };
const ramDay = (d = routineDate()) => dayNum(d) - dayNum(keyToDate(ramState().start)) + 1;
const ramDate = k => keyToDate(k).toLocaleDateString(locale(), { day: "numeric", month: "short" });
// Move the start of the first morning section to sahur (S) and of the first section starting 4pm to 9pm to iftar (F),
// in minutes. A section only moves if it would still last 30 minutes; the section that ended where it began, or that
// would overlap it, ends where it now starts.
function ramShift(bs, S, F) {
  const L = bs.filter(b => b.from != null && b.to != null && b.from >= 240 && b.from < 1440).sort((a, b) => a.from - b.from);
  const range = b => { if (b.auto) b.range = fmtRange(b.from, b.to); };
  const move = (b, m) => {
    const old = b.from;
    bs.forEach(p => { if (p === b || p.from == null || p.to == null) return;
      const touch = p.to % 1440 === old % 1440, over = p.from < m && p.to > m; if (!touch && !over) return;
      const to = p.from + (((m - p.from) % 1440) + 1440) % 1440; if (to - p.from < 30) return;
      p.to = to; if (p.remind != null && (p.remind < p.from ? p.remind + 1440 : p.remind) >= to) p.remind = p.from; range(p); });
    b.from = m; b.remind = m; range(b);
  };
  const m1 = L.find(b => b.from < 720 && b.to > S + 30), e1 = L.find(b => b.from >= 960 && b.from < 1260 && b.to > F + 30 && b !== m1);
  if (m1) move(m1, S); if (e1) move(e1, F);
}
// Puts the right times on the sections for today; only does work when Ramadan mode turns on or off or its times change.
function ramSync(d = routineDate()) {
  const r = ramState(), sig = ramOn(d) ? `${r.sahur}|${r.iftar}` : "";
  if (BLOCKS.ramSig === sig) return;
  BLOCKS.forEach(b => Object.assign(b, b.base || {}));
  if (sig) ramShift(BLOCKS, tm(r.sahur, 300), tm(r.iftar, 1155));
  BLOCKS.ramSig = sig;
}
function ramRow() {
  const r = ramState(), d = routineDate();
  return !r.on ? T("ramRowOff") : ramOn(d) ? T("ramRowDay", ramDay(d), r.days) : dkey(d) < r.start ? T("ramRowSoon", ramDate(r.start)) : T("ramRowEnded", ramDate(dkey(new Date(keyToDate(ramEnd(r)).getTime() - 864e5))));
}
function ramHTML() {
  const r = ramState(), d = routineDate(), on = ramOn(d), k = dkey(d);
  const status = !r.on ? "" : on ? T("ramNow", ramDay(d), r.days) : k < r.start ? T("ramSoon", ramDate(r.start)) : T("ramDone", ramDate(dkey(new Date(keyToDate(ramEnd(r)).getTime() - 864e5))));
  const prev = BLOCKS.map(b => ({ ...b, ...(b.base || {}) })); ramShift(prev, tm(r.sahur, 300), tm(r.iftar, 1155));
  const time = (key, label) => `<label class="w-time">${label}<input class="field" type="time" data-ram="${key}" min="${hhmm(RAM[key][0])}" max="${hhmm(RAM[key][1])}" value="${esc(r[key])}"></label>`;
  return `<div class="set-group ram"><span class="ram-art" aria-hidden="true">${RAM_SVG}</span><p>${T("ramHelp")}</p>
    <div class="sw-row inline"><div><b>${T("ramSwitch")}</b><span>${T("ramSwitchHelp")}</span></div><button class="toggle" type="button" role="switch" aria-checked="${r.on}" data-act="ramOn" aria-label="${T("ramSwitch")}"><i></i></button></div>
    ${r.on ? `${status ? `<p class="rt-meta ram-status">${status}</p>` : ""}
      <label class="w-time">${T("ramStart")}<input class="field" type="date" data-ram="start" value="${esc(r.start)}"></label>
      <b class="rt-sub">${T("ramDaysQ")}</b><div class="seg" role="group" aria-label="${T("ramDaysQ")}">${[29, 30].map(n => `<button type="button" data-act="ramDays" data-n="${n}" aria-pressed="${r.days === n}">${T("ramDaysN", n)}</button>`).join("")}</div>
      <div class="w-times">${time("sahur", T("ramSahur"))}${time("iftar", T("ramIftar"))}</div>
      <p class="wo-hint">${T("ramDatesHelp")}</p>
      <b class="rt-sub">${T("ramPreview")}</b><ul class="ram-list">${prev.map(b => `<li><span>${esc(b.title)}</span><b>${esc(b.range)}</b></li>`).join("")}</ul>
      <p class="wo-hint">${T("ramCalNote")}</p>
      <p class="rt-meta ram-finds">${I.chest}<span>${T("ramFindsHelp", FINDS.filter(x => x.ram).map(x => findName(x.id)).join(", "))}</span></p>` : ""}</div>`;
}
function ramSet(change) { change(ramState()); ramState(); if (!save()) return; lastS = null; refresh(true); contextSay(); }
const RAM_SVG = `<svg viewBox="0 0 64 48"><path d="M30 6a18 18 0 1 0 18 24A15 15 0 0 1 30 6z" fill="var(--gold)" stroke="var(--gold-d)" stroke-width="3" stroke-linejoin="round"/><path d="M48 8l1.6 3.4 3.4 1.6-3.4 1.6L48 18l-1.6-3.4-3.4-1.6 3.4-1.6z" fill="var(--gold)"/><path d="M53 24v6M50 27h6" stroke="var(--gold)" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const beforeJoinDay = d => !!store.join && store.join.day === dkey(d);
const beforeJoin = (n, d) => beforeJoinDay(d) && n.to != null && n.to <= store.join.at;
function normStore() { store.days ||= {}; store.weeks ||= {}; store.logs ||= {}; store.seen ||= {}; store.rest ||= {}; store.rem ||= {}; store.counts ||= {}; findsState(); shieldState(); wchestState(); lvupState(); backState(); planState(); woState(); exState(); joinState(); notesState(); pauseState(); ramState(); recsState(); gardenState(); flamesState(); trailState(); goldState(); eveState(); reflState(); lightState(); wkqState(); holdState(); badgeState(); monthState(); if (typeof asstState === "function") asstState(); }
normStore();
// Save online (cloud.js) hears about every save, so a signed-in player's progress is uploaded a few seconds later.
function save() { const ok = storeSet(DATA_KEY, JSON.stringify(store)); if (ok && typeof clOnSaved === "function") clOnSaved(); return ok; }
let soundOn = true; try { soundOn = localStorage.getItem(SND_KEY) !== "off"; } catch (e) {}

/* ================= Dates ================= */
const dkey = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const keyToDate = k => { const [y,m,d] = k.split("-").map(Number); return new Date(y, m-1, d); };
const dayNum = d => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
function wkey(d) { const x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dkey(x); }
function routineDate() { const d = new Date(); if (d.getHours() < 4) d.setDate(d.getDate() - 1); return d; }
function nowMins() { const n = new Date(); return n.getHours()*60 + n.getMinutes() + (n.getHours() < 4 ? 1440 : 0); }
const weekdayName = (k, style) => { const d = new Date(2024, 0, 7 + k); return d.toLocaleDateString(locale(), { weekday: style || "long" }); };
const isAltDay = d => dayNum(d) % 2 === 0;
// Work or class days come from the routine's fixed hours (away.days); without a list it's Monday to Friday.
const WEEKDAYS = [1, 2, 3, 4, 5];
const workDays = () => (CFG && CFG.away ? weekdays(CFG.away.days) || WEEKDAYS : null);
const isWorkDay = d => { const w = workDays(); return !!w && w.includes(d.getDay()); };
const due = (i, d) => !pausedOff(i, d) && !(i.alt && !isAltDay(d)) && !(i.hide && i.hide.includes(d.getDay())) && !(i.on && !i.on.includes(d.getDay()))
  && !(i.dt === "work" && workDays() && !isWorkDay(d)) && !(i.dt === "off" && workDays() && isWorkDay(d));
// A habit is "shown" on a day when it is due and wasn't rested with a reason (see Exercise habits below).
const shown = (i, d) => due(i, d) && !exOff(d, i.id);
const firstName = () => esc(CFG.name || (LANG === "ms" ? "Kawan" : "Friend"));

// The habits a day has under the current routine.
// On the day someone starts, sections (and a workout) that ended before they finished setting up are left out of the
// day's count, so a first day that starts in the evening can still be a good day. Ticking one anyway still counts.
const joinDone = d => (beforeJoinDay(d) ? store.days[dkey(d)] || {} : null);
function liveItems(d) { const out = [], jd = joinDone(d); BLOCKS.forEach(b => { const skip = jd && beforeJoin(b, d); b.items.forEach(i => { if (shown(i,d) && (!skip || jd[i.id])) out.push(i.id); }); });
  const W = WORKOUTS[d.getDay()]; if (W && !(jd && beforeJoin(W, d) && !jd["wo-done"])) out.push("wo-done"); return out; }
function liveKeys(d) { const out = [], jd = joinDone(d); BLOCKS.forEach(b => { const skip = jd && beforeJoin(b, d); b.items.forEach(i => { if (i.key && shown(i,d) && (!skip || jd[i.id])) out.push(i.id); }); });
  const W = WORKOUTS[d.getDay()]; if (W && !(jd && beforeJoin(W, d) && !jd["wo-done"])) out.push("wo-done"); return out; }
// Past days keep the habits they had (see Day plans), plus any habit of today's routine that was ticked on that day later.
// A workout rested for being tired or sick (see checkin.js) leaves that day's list, unless it was ticked anyway.
// So it never counts against the day, the ★ habits, the quests or the chest, and it gives no XP.
function woOff(d) { const k = dkey(d), w = (store.wo || {})[k]; return !!(w && w.rest === 1 && !(store.days[k] || {})["wo-done"]); }
const dropWo = (ids, d) => (woOff(d) ? ids.filter(id => id !== "wo-done") : ids);
// An exercise habit rested for a reason leaves the day's list the same way (see Exercise habits).
const dropEx = (ids, d) => ids.filter(id => !exOff(d, id));
// keepEx keeps rested exercise habits in (for the golden habit, so resting can't move the gold to another habit).
function itemsFor(d, keepEx) { const p = planOf(d), live = liveItems(d), done = store.days[dkey(d)] || {};
  const ids = dropWo(p ? [...p.ids, ...live.filter(id => done[id] && !p.ids.includes(id))] : live, d); return keepEx ? ids : dropEx(ids, d); }
function keyIds(d) { const p = planOf(d), live = liveKeys(d); if (!p) return dropEx(dropWo(live, d), d); const done = store.days[dkey(d)] || {}; return dropEx(dropWo([...p.keys, ...live.filter(id => done[id] && !p.ids.includes(id))], d), d); }
// An exercise habit done as its shorter plan B gives EX_PLANB of its usual XP (like the workout's plan B: 30 of 50).
function baseXP(id, d) { if (id === "wo-done") return woPlanB(d) ? XP.planB : XP.workout; const x = keyIds(d).includes(id) ? XP.key : XP.item; return exPlanB(d, id) ? Math.round(x * EX_PLANB) : x; }
// The golden habit of the day (see Golden habit) gives double. Everything else uses the base XP.
function xpFor(id, d) { const x = baseXP(id, d); return id !== "wo-done" && goldId(d) === id ? x * GOLD_X : x; }
// Workout check-in (see checkin.js). Saved as store.wo = { day: { why: "rain" | "late" | "tired", rain: true/false once the
// weather was checked, b: 1 when plan B was done } }. A workout skipped on a day the rain check confirmed rain doesn't count
// against the day's 80% (like a rest day, but only for the workout, and with no XP). Plan B ticks the workout for XP.planB.
function woState() {
  if (!store.wo || typeof store.wo !== "object" || Array.isArray(store.wo)) store.wo = {};
  const old = new Date(Date.now() - 400 * 864e5).toISOString().slice(0, 10); // runs while loading, before dkey exists
  Object.keys(store.wo).forEach(k => { const w = store.wo[k];
    if (!/^\d{4}-\d\d-\d\d$/.test(k) || k < old || !w || typeof w !== "object" || !WO_WHY.includes(w.why)) return void delete store.wo[k];
    const rest = w.why === "sick" || (w.why === "tired" && w.rest === 1 && w.b !== 1);
    store.wo[k] = { why: w.why, ...(typeof w.rain === "boolean" && w.why === "rain" ? { rain: w.rain } : {}), ...(w.b === 1 && !rest ? { b: 1 } : {}), ...(rest ? { rest: 1 } : {}) }; });
  if (typeof store.wxOn !== "boolean") delete store.wxOn;
  return store.wo;
}
const woOf = d => (store.wo && store.wo[dkey(d)]) || null;
// A rested workout (tired or sick) is excused like confirmed rain: it doesn't count against the day, and gives no XP.
const woRested = d => { const w = woOf(d); return !!(w && w.rest === 1); };
const woExcused = d => { const w = woOf(d); return !!(w && ((w.why === "rain" && w.rain === true) || w.rest === 1)); };
// Tired rests already used in d's week (Monday to Sunday), not counting d itself.
// Shared by the workout and exercise habits, and counted in days: resting the walk and the workout on the same tired day
// uses one tired rest, not two.
const tiredRestsUsed = d => { const wk = wkey(d), k = dkey(d), days = new Set();
  Object.keys(store.wo || {}).forEach(x => { if (x !== k && store.wo[x].why === "tired" && store.wo[x].rest === 1 && wkey(keyToDate(x)) === wk) days.add(x); });
  Object.keys(store.ex || {}).forEach(x => { if (x !== k && wkey(keyToDate(x)) === wk && Object.values(store.ex[x]).some(e => e.why === "tired" && e.rest === 1)) days.add(x); });
  return days.size; };
const woPlanB = d => { const w = woOf(d); return !!(w && w.b === 1); };
/* ================= Exercise habits ================= */
// Habits like "30 min walk" get the same "Can't do it today?" as the workout (see checkin.js): rain, home late, tired or
// sick, each with a plan B or a rest. A habit counts as exercise when its title has an exercise word, or when the
// Exercise box in the editor says so (routine item field exercise: true/false wins over the guess).
const EX_RE = /\b(walk|walking|run|running|jog|jogging|stretch|stretching|exercise|workout|gym|yoga|pilates|cycle|cycling|bike|swim|swimming|hike|hiking|futsal|badminton|football|basketball|jalan|berjalan|lari|berlari|joging|regangan|regang|senaman|bersenam|basikal|berbasikal|renang|berenang|mendaki|bergerak)\b/i;
const EX_PLANB = 0.6;
// The same guess for a routine item as saved (title, target, exercise), used by the editor's Exercise box.
const edIsEx = it => typeof it.exercise === "boolean" ? it.exercise : !it.useFocus && !goalOf(it.target) && EX_RE.test(it.title || "");
const isExercise = i => !!i && !i.dyn && i.id !== "wo-done" && (i.exo != null ? i.exo : !i.goal && EX_RE.test(i.t || ""));
// Saved as store.ex = { day: { habitId: { why, rain?, b?, rest? } } }, the same shape as store.wo. Old data has none.
function exState() {
  if (!store.ex || typeof store.ex !== "object" || Array.isArray(store.ex)) { store.ex = {}; return store.ex; }
  const old = new Date(Date.now() - 400 * 864e5).toISOString().slice(0, 10);
  Object.keys(store.ex).forEach(k => { const day = store.ex[k];
    if (!/^\d{4}-\d\d-\d\d$/.test(k) || k < old || !day || typeof day !== "object" || Array.isArray(day)) return void delete store.ex[k];
    Object.keys(day).forEach(id => { const w = day[id];
      if (!w || typeof w !== "object" || !WO_WHY.includes(w.why)) return void delete day[id];
      const rest = w.why === "sick" || (w.why === "tired" && w.rest === 1 && w.b !== 1);
      day[id] = { why: w.why, ...(typeof w.rain === "boolean" && w.why === "rain" ? { rain: w.rain } : {}), ...(w.b === 1 && !rest ? { b: 1 } : {}), ...(rest ? { rest: 1 } : {}) }; });
    if (!Object.keys(day).length) delete store.ex[k]; });
  return store.ex;
}
const exOf = (d, id) => ((store.ex || {})[dkey(d)] || {})[id] || null;
// Rested (tired or sick) or real rain, and not ticked anyway: off the day's list, no XP, never against the streak.
function exOff(d, id) { const e = exOf(d, id); return !!(e && (e.rest === 1 || (e.why === "rain" && e.rain === true)) && !(store.days[dkey(d)] || {})[id]); }
const exPlanB = (d, id) => { const e = exOf(d, id); return !!(e && e.b === 1); };
// The habits a day is judged by: an excused workout that wasn't done anyway leaves the list.
function ratioIds(d) { const done = store.days[dkey(d)] || {}; return woExcused(d) && !done["wo-done"] ? itemsFor(d).filter(id => id !== "wo-done") : itemsFor(d); }
function ratio(d) { const done = store.days[dkey(d)] || {}, ids = ratioIds(d); return ids.length ? ids.filter(id => done[id]).length / ids.length : 0; }
const REST_PER_MONTH = 2;
const isRest = d => !!store.rest[dkey(d)];
// A day counts for the streak at 80% done, as a rest day, or when a streak shield covered it (see Streak shields).
const dayDone = d => isRest(d) || ratio(d) >= 0.8 || lightDone(d);
const isShielded = d => !!((store.shield || {}).used || {})[dkey(d)];
const dayOK = d => dayDone(d) || isShielded(d);
// Ticks still needed today for it to count toward the streak (0 once it counts), worked out the same way as ratio().
let begunSaid = "";
function streakNeed(d) { if (dayOK(d)) return 0; const done = store.days[dkey(d)] || {}, ids = ratioIds(d);
  const n = Math.max(1, Math.ceil(0.8 * ids.length - 1e-9) - ids.filter(id => done[id]).length);
  // On a light day the ★ habits alone are enough, so the smaller of the two is what's really left.
  return isLight(d) ? Math.max(1, Math.min(n, keyIds(d).filter(id => !done[id]).length)) : n; }
// A day a shield covered before it came back (see Streak shields): counts for the best streak only.
const isKept = d => !!((store.shield || {}).kept || {})[dkey(d)];
function restsInMonth(d) { const p = dkey(d).slice(0, 7); return Object.keys(store.rest).filter(k => store.rest[k] && k.startsWith(p)).length; }

/* ================= Light days ================= */
// Once a week (Monday to Sunday) the player can mark a busy day as light: that day only the ★ habits count for the
// streak (all of them ticked), instead of 80% of the list. Kinder than a rest day, because the day still asks for the
// habits that matter most. XP, stars, quests and medals work exactly as on any other day; only the streak rule changes.
// Saved as store.light = { "YYYY-MM-DD": true }; backups carry it with the rest of store. Old data has none.
const LIGHT_PER_WEEK = 1;
function lightState() {
  const l = store.light; if (l == null) return;
  if (!l || typeof l !== "object" || Array.isArray(l)) { delete store.light; return; }
  Object.keys(l).forEach(k => { if (!/^\d{4}-\d\d-\d\d$/.test(k) || l[k] !== true) delete l[k]; });
}
// A rest day wins over a light day, so a day is never both.
const isLight = d => !!(store.light || {})[dkey(d)] && !isRest(d);
function lightDone(d) { if (!isLight(d)) return false; const keys = keyIds(d), done = store.days[dkey(d)] || {}; return keys.length > 0 && keys.every(id => done[id]); }
// Light days that count (★ all ticked) but wouldn't have at 80%: these get the light look in the week strip and history.
const lightSaved = d => lightDone(d) && ratio(d) < 0.8;
function lightsInWeek(d) { const w = wkey(d); return Object.keys(store.light || {}).filter(k => store.light[k] && !store.rest[k] && wkey(keyToDate(k)) === w).length; }

/* ================= Day plans ================= */
// A past day is judged by the habits it had that day, not by today's routine. Adding habits, removing a pack or starting
// a new routine must never take back a streak, XP, a level or a badge already earned. Each day the app is open, that day's
// habit list is saved as store.plan = { day: "id,*starId,*wo-done" } (* = ★). Days with no saved list (from before this
// update, or days the app wasn't opened) use the current routine, as before. The first time it runs, days that already have ticks are
// saved with the routine as it is now, so what the player sees today is what stays.
const DAY_RE = /^\d{4}-\d\d-\d\d$/, planCache = new Map();
function planState() {
  if (store.plan == null) return; // missing: filled in by recordPlan once the routine is loaded
  if (typeof store.plan !== "object" || Array.isArray(store.plan)) { delete store.plan; return; } // bad value: rebuild it
  // Runs while loading, before DAY_RE exists, so the pattern is written out here.
  Object.keys(store.plan).forEach(k => { if (!/^\d{4}-\d\d-\d\d$/.test(k) || typeof store.plan[k] !== "string") delete store.plan[k]; });
}
function planOf(d) {
  const k = dkey(d), s = store.plan && store.plan[k]; if (typeof s !== "string" || k >= dkey(routineDate())) return null;
  let p = planCache.get(s);
  if (!p) { p = { ids: [], keys: [] }; s.split(",").forEach(x => { if (!x) return; const star = x[0] === "*", id = star ? x.slice(1) : x; p.ids.push(id); if (star) p.keys.push(id); }); planCache.set(s, p); }
  return p;
}
const planSig = d => { const keys = new Set(liveKeys(d)); return liveItems(d).map(id => (keys.has(id) ? "*" + id : id)).join(","); };
// Saves today's habit list (it can still change until the day ends). Returns true when something changed.
function recordPlan() {
  const today = dkey(routineDate()); let changed = false;
  if (!store.plan || typeof store.plan !== "object") { store.plan = {}; changed = true;
    Object.keys(store.days).forEach(k => { if (k < today && DAY_RE.test(k) && Object.values(store.days[k] || {}).some(Boolean)) store.plan[k] = planSig(keyToDate(k)); }); }
  const sig = planSig(routineDate()); if (store.plan[today] !== sig) { store.plan[today] = sig; changed = true; }
  return changed;
}

/* ================= Workout records ================= */
function score(ex, s) { if (!ex || !s) return 0; const kg = parseFloat(s[0]) || 0, r = parseFloat(s[1]) || 0; if (!r) return 0; return ex.bw ? r : (kg > 0 ? kg * (1 + r/30) : r * 0.01); }
function bestOf(ex, sets) { return Math.max(0, ...(sets || []).map(s => score(ex, s))); }
function computePRs() {
  const keys = Object.keys(store.logs).sort(), best = {}, byDay = {}; let total = 0;
  for (const k of keys) { let n = 0; const day = store.logs[k] || {};
    for (const id in day) { const ex = EXMAP[id]; if (!ex) continue; const b = bestOf(ex, day[id]); if (b <= 0) continue;
      if (best[id] != null && b > best[id] + 1e-9) n++; best[id] = Math.max(best[id] || 0, b); }
    byDay[k] = n; total += n; }
  return { byDay, total };
}
function bestBefore(id, today) { const ex = EXMAP[id]; let b = null; for (const k in store.logs) { if (k >= today) continue; const v = bestOf(ex, (store.logs[k] || {})[id]); if (v > 0) b = Math.max(b || 0, v); } return b; }
function programWeek(d) { if (!store.programStart) { store.programStart = wkey(d); save(); } return Math.max(1, Math.floor((dayNum(d) - dayNum(keyToDate(store.programStart))) / 7) + 1); }
function lastLog(exId, today) { const keys = Object.keys(store.logs).filter(k => k < today).sort().reverse(); for (const k of keys) { const s = (store.logs[k] || {})[exId]; if (s && s.some(x => x && (x[0] || x[1]))) return s; } return null; }
function fmtSets(sets, ex) { return sets.filter(s => s && (s[0] || s[1])).map(s => ex.bw ? `${esc(s[1] || "?")}${ex.unit === "sec" ? "s" : ""}` : `${esc(s[0] || "?")}kg×${esc(s[1] || "?")}`).join(", "); }

/* ================= Stats ================= */
function levelOf(xp) { let n = 1; while (125*(n+1)*n <= xp) n++; return { n, cur: xp - 125*n*(n-1), span: 250*n }; }
function dayXP(k, prByDay) {
  const d = keyToDate(k), done = store.days[k] || {}, ids = itemsFor(d), keys = keyIds(d); let xp = 0, c = 0;
  ids.forEach(id => { if (done[id]) { c++; xp += xpFor(id, d); } });
  if (ids.length && c === ids.length) xp += XP.perfect;
  if (keys.length && keys.every(id => done[id])) xp += XP.quest;
  if (backOn(k) && c >= backNeed(d)) xp += XP.back;
  return xp + (prByDay[k] || 0) * XP.pr;
}
function computeAll() {
  const d = routineDate(), today = dkey(d), pr = computePRs();
  const all = new Set([...Object.keys(store.days), ...Object.keys(store.logs)]);
  let xp = 0, perfectDays = 0, workouts = 0, ticks = 0, quests = 0; const count = {}, woWeeks = {};
  // Personal records (see Personal records): the best XP day and the week with the most ticks, plus the bests before today
  // and before this week, so a record can tell when it was just beaten.
  const wk = wkey(d), wTicks = {}; let bestDay = { xp: 0, k: null }, prevDayXP = 0, xpDays = 0;
  all.forEach(k => { const dx = dayXP(k, pr.byDay); xp += dx; const dn = store.days[k] || {}, dd = keyToDate(k), ids = itemsFor(dd), keys = keyIds(dd);
    if (k <= today && dx > bestDay.xp) bestDay = { xp: dx, k }; if (k < today && dx > 0) { xpDays++; prevDayXP = Math.max(prevDayXP, dx); }
    ids.forEach(id => { if (dn[id]) { ticks++; if (k <= today) { const w = wkey(dd); wTicks[w] = (wTicks[w] || 0) + 1; } if (keys.includes(id) && id !== "wo-done") count[id] = (count[id] || 0) + 1; } });
    if (ids.length && ids.every(id => dn[id])) perfectDays++;
    if (keys.length && keys.every(id => dn[id])) quests++;
    if (dn["wo-done"]) { workouts++; const w = wkey(dd); woWeeks[w] = (woWeeks[w] || 0) + 1; } });
  Object.values(store.weeks).forEach(w => Object.values(w || {}).forEach(v => { if (v) { xp += XP.weekly; ticks++; } }));
  let streak = 0; const x = new Date(d); if (!dayOK(x)) x.setDate(x.getDate() - 1);
  while (dayOK(x) && streak < 3650) { streak++; x.setDate(x.getDate() - 1); }
  let bestStreak = 0, run = 0; const dk = [...Object.keys(store.days), ...Object.keys(store.rest)].sort();
  // pastStreak is the longest streak that has already ended; run ends as the streak still going (today not done yet doesn't end it).
  let pastStreak = 0;
  if (dk.length) { const c = keyToDate(dk[0]); let g = 0; while (dkey(c) <= today && g++ < 3650) { if (dayOK(c) || isKept(c)) { run++; bestStreak = Math.max(bestStreak, run); } else if (dkey(c) !== today) { pastStreak = Math.max(pastStreak, run); run = 0; } c.setDate(c.getDate() + 1); } }
  let bestWeek = { n: 0, k: null }, prevWeek = 0, weeksBefore = 0;
  Object.keys(wTicks).sort().forEach(w => { const n = wTicks[w]; if (n > bestWeek.n) bestWeek = { n, k: w }; if (w < wk) { weeksBefore++; prevWeek = Math.max(prevWeek, n); } });
  const perWeek = Object.keys(WORKOUTS).length || 99;
  const L = levelOf(xp), tIds = itemsFor(d), tDone = store.days[today] || {}, tKeys = keyIds(d);
  return { xp, level: L.n, L, ticks, perfectDays, workouts, quests, prs: pr.total, prsToday: pr.byDay[today] || 0,
    topQuestCount: Math.max(0, ...Object.values(count)),
    fullWeeks: Object.values(woWeeks).filter(n => n >= perWeek).length, streak, bestStreak, pastStreak, runNow: run,
    bestDay, prevDayXP, xpDays, bestWeek, prevWeek, weeksBefore, weekNow: wTicks[wk] || 0, todayXP: dayXP(today, pr.byDay),
    doneToday: tIds.filter(id => tDone[id]).length, totalToday: tIds.length,
    questDone: tKeys.filter(id => tDone[id]).length, questTotal: tKeys.length, woToday: !!tDone["wo-done"],
    back: backOn(today), backNeed: backNeed(d), backWon: backOn(today) && tIds.filter(id => tDone[id]).length >= backNeed(d) };
}

/* ================= Path nodes ================= */
function nodesFor(d) {
  ramSync(d);
  const W = WORKOUTS[d.getDay()], out = [];
  const woNode = () => ({ id: "workout", kind: "workout", W, title: W.name, icon: "dumb", range: W.when, from: W.from, to: W.to, say: W.say });
  // A section with nothing to do today (e.g. all its habits are work-day only on a day off) is left off the path.
  BLOCKS.forEach(b => { if (b.items.some(i => due(i, d))) out.push({ id: b.id, kind: "block", b, title: b.title, icon: b.icon, range: b.range, from: b.from, to: b.to, say: b.say });
    if (W && W.after === b.id) out.push(woNode()); });
  if (W && !BLOCKS.some(b => b.id === W.after)) out.push(woNode());
  if (WEEKLY.length) out.push({ id: "weekly", kind: "weekly", title: T("thisWeek"), icon: "cal", range: T("resetsMonday") });
  return out;
}
const inWindow = (n, mins) => n.from != null && n.to != null && mins >= n.from && mins < n.to;
function nodeState(node, d) {
  const today = dkey(d), done = store.days[today] || {};
  if (node.kind === "block") { const ids = node.b.items.filter(i => shown(i,d)); const n = ids.filter(i => done[i.id]).length;
    const rested = node.b.items.filter(i => due(i, d) && exOff(d, i.id)).length; // rested exercise habits (see Exercise habits)
    return { n, total: ids.length, cleared: ids.length > 0 && n === ids.length, rested, xp: ids.filter(i => done[i.id]).reduce((s,i) => s + xpFor(i.id,d), 0) }; }
  if (node.kind === "workout") { const logs = store.logs[today] || {}; const n = node.W.ex.filter(ex => (logs[ex.id] || []).some(s => s && s[1])).length + (done["wo-done"] ? 1 : 0);
    return { n, total: node.W.ex.length + 1, cleared: !!done["wo-done"], xp: done["wo-done"] ? XP.workout : 0 }; }
  const wd = store.weeks[wkey(d)] || {}; const n = WEEKLY.filter(i => wd[i.id]).length;
  return { n, total: WEEKLY.length, cleared: n === WEEKLY.length, xp: n * XP.weekly };
}
const restedNode = (n, d) => n.kind === "workout" ? woExcused(d) && !(store.days[dkey(d)] || {})["wo-done"]
  : n.kind === "block" && !n.b.items.some(i => shown(i, d)); // every habit in it rested today
function pathTarget(d, mins, nodes) {
  const open = n => !nodeState(n, d).cleared && !restedNode(n, d);
  return nodes.find(n => inWindow(n, mins) && open(n)) || nodes.find(n => open(n) && n.kind !== "weekly") || null;
}

/* ================= Sound, haptics, floats, toasts, confetti ================= */
let actx = null;
function audio() { try { actx ||= new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume(); } catch (e) {} return actx; }
function tone(freq, at, dur, vol, type) { const a = audio(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = type || "sine"; o.frequency.value = freq;
  const t = a.currentTime + at; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02); }
function sfx(kind, n) {
  if (!soundOn) return;
  try {
    if (kind === "ding") { tone(988,0,.12,.18,"triangle"); tone(1319,.08,.22,.18,"triangle"); }
    else if (kind === "undo") tone(440,0,.1,.12,"sine");
    else if (kind === "pop") tone(880,0,.08,.14,"triangle");
    else if (kind === "clear") [523,659,784,1047].forEach((f,i) => tone(f,i*.09,.25,.18,"triangle"));
    else if (kind === "level") { [523,659,784,1047,1319].forEach((f,i) => tone(f,i*.1,.32,.2,"triangle")); tone(1568,.55,.5,.15,"sine"); }
    else if (kind === "beep") { tone(880,0,.18,.25,"square"); tone(880,.25,.18,.25,"square"); }
    else if (kind === "pr") { tone(784,0,.12,.18,"triangle"); tone(1175,.1,.3,.18,"triangle"); }
    else if (kind === "star1") tone(1047,0,.16,.16,"triangle");
    else if (kind === "star2") tone(1319,0,.16,.16,"triangle");
    else if (kind === "star3") { tone(1568,0,.2,.17,"triangle"); tone(2093,.07,.28,.12,"sine"); }
    else if (kind === "combo") { const f = 784 * Math.pow(2, Math.min(n || 2, 6) * 2 / 12); tone(f,0,.1,.13,"triangle"); tone(f*1.5,.07,.18,.11,"triangle"); }
    else if (kind === "hop") { tone(523,0,.08,.1,"sine"); tone(784,.07,.12,.1,"sine"); }
  } catch (e) {}
}
function buzz(p) { try { navigator.vibrate && navigator.vibrate(p || 12); } catch (e) {} }
// Large text zooms the body, so screen positions are turned back into the body's own pixels before placing effects on it.
const bodyZoom = () => document.body.currentCSSZoom || 1;
function flyXP(from) {
  const to = $("stXP").getBoundingClientRect(); if (reduced() || !to.width) return;
  const o = document.createElement("div"); o.className = "xpfly"; o.innerHTML = I.bolt;
  const z = bodyZoom(), x0 = (from.right - 40) / z, y0 = (from.top + from.height / 2 - 14) / z, dx = (to.left + 4) / z - x0, dy = (to.top + to.height / 2 - 14) / z - y0;
  o.style.left = x0 + "px"; o.style.top = y0 + "px"; document.body.appendChild(o);
  const dur = 620; xpFlying = Date.now() + dur;
  const a = o.animate([{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: `translate(${dx * .35}px,${dy * .35 - 40}px) scale(1.15)`, opacity: 1, offset: .35 },
    { transform: `translate(${dx}px,${dy}px) scale(.55)`, opacity: .9 }], { duration: dur, easing: "cubic-bezier(.45,0,.6,1)" });
  a.onfinish = () => { o.remove(); buzz(8); };
}
function floatXP(x, y, text) { if (reduced()) return; const f = document.createElement("div"); f.className = "fx"; f.innerHTML = (THEME === "sakura" ? I.heart : THEME === "ungu" ? I.bolt : THEME === "langit" ? "~ " : "") + esc(text);
  const z = bodyZoom(); f.style.left = Math.max(8, Math.min(innerWidth / z - 90, x / z)) + "px"; f.style.top = (y / z - 14) + "px"; document.body.appendChild(f); setTimeout(() => f.remove(), 950); }
// Combo: ticking habits close together shows a small "x2 / x3" pop with a rising note. It is feedback only, no extra XP,
// so tapping fast never earns more than doing the habits. Unticking, Undo or Tick all ends the run.
const COMBO_GAP = 25000; let combo = { n: 0, at: 0 };
function comboReset() { combo = { n: 0, at: 0 }; }
function comboHit(rect) {
  const now = Date.now(); combo = { n: now - combo.at <= COMBO_GAP ? combo.n + 1 : 1, at: now };
  const n = combo.n; if (n < 2) return 0;
  document.querySelectorAll(".combo").forEach(o => o.remove()); // one pop at a time, the newest wins
  const tiers = T("comboTiers"), z = bodyZoom(), c = document.createElement("div");
  c.className = "combo" + (n >= 5 ? " hot" : ""); c.setAttribute("aria-hidden", "true");
  c.innerHTML = `<b>x${n}</b><span>${esc(tiers[Math.min(n, 5) - 2])}</span>`;
  c.style.left = Math.max(8, rect.left / z + 12) + "px"; c.style.top = Math.max(8, rect.top / z - 30) + "px";
  document.body.appendChild(c); setTimeout(() => c.remove(), 1100);
  setTimeout(() => { sfx("combo", n); buzz(n >= 5 ? [12, 30, 12, 30, 18] : [10, 30, 14]); }, 140);
  return n;
}
// While a celebration screen is up (chest, level up, perfect day, recap), toasts wait and show once it closes, so they
// never cover the chest, the gifts or the title. Toasts already on screen when it opens step aside and come back after
// with their full time. Error toasts always show right away.
// News toasts (badges, quests, trail stops, records) show one at a time, so a celebration closing never drops a stack
// of them over Tunas's speech bubble. While more are waiting, the one on screen is a little shorter and shows "+N".
// Errors and toasts with a button (Undo) skip the line and show at once.
const heldToasts = [], waitToasts = [], celeUp = () => !$("cele").hidden; let curToast = null;
const urgentToast = t => t.classList.contains("err") || t.classList.contains("has-act");
function toast(html, icon, ms, action) { const t = document.createElement("div"); t.className = "toast" + (icon === "x" ? " err" : ""); t.innerHTML = `<i>${I[icon || "star"] || icon}</i><span>${html}</span>`;
  if (action) { const b = document.createElement("button"); b.type = "button"; b.className = "toast-act"; b.textContent = action.label;
    b.onclick = () => { t.remove(); action.fn(); }; t.appendChild(b); t.classList.add("has-act"); }
  t.dataset.ms = ms || 2800;
  if (icon !== "x" && celeUp()) heldToasts.push(t); else if (urgentToast(t)) showToast(t); else { waitToasts.push(t); pumpToasts(); }
  return t; }
function showToast(t, ms, done) { clearTimeout(t._out); t.classList.remove("out"); $("toasts").appendChild(t);
  t._out = setTimeout(() => { t.classList.add("out"); if (done) done(); t._out = setTimeout(() => t.remove(), 320); }, ms || +t.dataset.ms); }
// "+N" on the toast on screen: how many more are waiting their turn.
function toastMore() { if (!curToast) return; const n = waitToasts.filter(t => !t.dataset.gone).length; let m = curToast.querySelector(".toast-more");
  if (!n) { if (m) m.remove(); return; }
  if (!m) { m = document.createElement("em"); m.className = "toast-more"; m.setAttribute("aria-hidden", "true"); curToast.appendChild(m); } m.textContent = "+" + n; }
function pumpToasts() {
  if (curToast && curToast.isConnected && !curToast.dataset.gone && !curToast.classList.contains("out")) return toastMore();
  curToast = null; if (celeUp()) return;
  let t; while ((t = waitToasts.shift()) && t.dataset.gone);
  if (!t) return;
  const left = waitToasts.filter(x => !x.dataset.gone).length, ms = +t.dataset.ms;
  curToast = t; const me = t; showToast(t, left ? Math.min(ms, left >= 3 ? 1700 : 2200) : ms, () => { if (curToast === me) { curToast = null; pumpToasts(); } });
  toastMore(); }
function holdToasts() { $("toasts").querySelectorAll(".toast:not(.err):not(.out)").forEach(t => { clearTimeout(t._out); t.remove(); const m = t.querySelector(".toast-more"); if (m) m.remove(); heldToasts.push(t); });
  curToast = null; heldToasts.push(...waitToasts.splice(0)); }
function flushToasts() { const back = heldToasts.splice(0).filter(t => !t.dataset.gone); if (!back.length) return;
  setTimeout(() => { if (celeUp()) { heldToasts.push(...back.filter(t => !t.dataset.gone)); return; }
    back.forEach(t => { if (t.dataset.gone) return; if (urgentToast(t)) showToast(t); else waitToasts.push(t); }); pumpToasts(); }, 250); }
// One Undo toast at a time: a new tick replaces the old offer instead of stacking toasts.
let undoToast = null;
function dropUndo() { if (undoToast) { undoToast.dataset.gone = 1; clearTimeout(undoToast._out); undoToast.remove(); undoToast = null; } }
function offerUndo(html, fn) { dropUndo(); const t = toast(html, "check", 5000, { label: T("undo"), fn: () => { undoToast = null; fn(); } }); undoToast = t; }
function confetti() {
  if (reduced()) return;
  const cv = $("confetti"), ctx = cv.getContext("2d"), dpr = devicePixelRatio || 1; cv.width = innerWidth*dpr; cv.height = innerHeight*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
  const cs = getComputedStyle(document.documentElement), cols = ["--green","--gold","--sky","--orange","--pink"].map(v => cs.getPropertyValue(v).trim());
  const P = Array.from({ length: 160 }, () => ({ x: innerWidth/2 + (Math.random()-.5)*120, y: innerHeight*.42, vx: (Math.random()-.5)*13, vy: -Math.random()*13-4, s: 5+Math.random()*6, r: Math.random()*6, vr: (Math.random()-.5)*.35, c: pick(cols), round: Math.random() < .3 }));
  const t0 = performance.now();
  (function f(t) { const el = t - t0; ctx.clearRect(0,0,innerWidth,innerHeight);
    P.forEach(p => { p.vy += .33; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.max(0, 1 - el/2000); ctx.fillStyle = p.c;
      if (p.round) { ctx.beginPath(); ctx.arc(0,0,p.s/2,0,7); ctx.fill(); } else ctx.fillRect(-p.s/2,-p.s/3,p.s,p.s*.6); ctx.restore(); });
    if (el < 2000) requestAnimationFrame(f); else ctx.clearRect(0,0,innerWidth,innerHeight); })(t0);
}

/* ================= Mascot ================= */
$("mascot").innerHTML = MASCOT;
$("questIco").innerHTML = I.star;
let mascotTimer = null;
function setMood(el, mood) { el.classList.remove("happy","cheer","sleepy","think","worry"); if (mood && mood !== "idle") el.classList.add(mood); }
function jump(el) { if (!el || reduced()) return; el.classList.remove("jump"); void el.offsetWidth; el.classList.add("jump"); setTimeout(() => el.classList.remove("jump"), 600); }
let typeTimer = null, lastSaid = "";
function say(text, sub, mood, ms) {
  const b = $("bubble"), html = text + (sub ? `<small>${sub}</small>` : "");
  if (html !== lastSaid) {
    lastSaid = html; clearInterval(typeTimer);
    const tmp = document.createElement("div"); tmp.innerHTML = text; const plain = tmp.textContent;
    if (reduced() || plain.length < 3) b.innerHTML = html;
    else { // typewriter: main line types out, small line appears at the end
      let i = 0; const step = Math.max(1, Math.ceil(plain.length / 40));
      b.innerHTML = `<span class="tw"></span>`; const tw = b.firstChild;
      typeTimer = setInterval(() => { i += step; tw.textContent = plain.slice(0, i); if (i >= plain.length) { clearInterval(typeTimer); b.innerHTML = html; } }, 22);
    }
    b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
  }
  setMood($("mascot"), mood || "happy"); clearTimeout(mascotTimer); mascotTimer = null;
  if (ms) mascotTimer = setTimeout(() => { mascotTimer = null; contextSay(); }, ms);
}
const itemTitle = (i, d) => (i.dyn ? FOCUS[d.getDay()].t : i.t);
function nextOpen(node, d) {
  const done = store.days[dkey(d)] || {};
  if (node.kind === "block") return node.b.items.find(i => shown(i, d) && !done[i.id]) || null;
  if (node.kind === "workout") { const logs = store.logs[dkey(d)] || {}; return node.W.ex.find(ex => !(logs[ex.id] || []).some(s => s && s[1])) || null; }
  const wd = store.weeks[wkey(d)] || {}; return WEEKLY.find(i => !wd[i.id]) || null;
}
function contextSay() {
  if (mascotTimer) return;
  const d = routineDate(), mins = nowMins(), S = lastS || computeAll(), h = new Date().getHours();
  const nodes = nodesFor(d), timed = nodes.filter(n => n.from != null && n.to != null), now = timed.find(n => inWindow(n, mins));
  const say2 = (p, mood) => say(p[0], p[1] || "", mood);
  // 1. Whole day done
  if (S.totalToday && S.doneToday === S.totalToday) return say2(T("sayPerfect", firstName()), "cheer");
  // 2. Late night: talk about what's actually left tonight
  if (h >= 23 || h < 4) {
    const tonight = now && now.kind === "block" ? now : timed.filter(n => n.kind === "block").slice(-1)[0];
    const st = tonight && nodeState(tonight, d), nx = tonight && nextOpen(tonight, d);
    if (nx) return say2(T("sayLateLeft", st.total - st.n, esc(itemTitle(nx, d))), "sleepy");
    return say2(T("sayLateDone"), "sleepy");
  }
  // 3. Streak at risk in the evening
  if (h >= 21 && S.streak > 0 && S.totalToday && !dayOK(d)) {
    const need = streakNeed(d); return say2(T("sayStreakRisk", need, S.streak), "worry");
  }
  // 4. The section happening right now
  if (now) {
    const st = nodeState(now, d), nx = nextOpen(now, d);
    if (st.cleared) {
      const later = timed.find(n => n.from >= now.to - 1 && n !== now && !nodeState(n, d).cleared) || timed.find(n => n.from > now.from && !nodeState(n, d).cleared);
      return say2(later ? T("sayClearedNext", esc(now.title), esc(later.title), fmtClock(later.from)) : T("sayClearedAll", esc(now.title)), "happy");
    }
    if (now.kind === "workout") {
      if (st.n === 0) { const m = now.say || T("sayWoStart", esc(now.title), esc(nx ? nx.name : "")); return say(esc(m[0]), nx ? T("sayStartWith", esc(nx.name)) : esc(m[1] || ""), "happy"); }
      return say2(nx ? T("sayWoNext", esc(nx.name)) : T("sayWoTick"), "happy");
    }
    if (st.n > 0 && nx) return say(T("sayNext", esc(itemTitle(nx, d))), `${T("of", st.n, st.total)}${nx.time ? " · " + esc(nx.time) : ""}`, "happy");
    const intro = now.say ? esc(now.say[0]) : T("sayStartSec", esc(now.title));
    return say(intro, nx ? `${T("sayStartWith", esc(itemTitle(nx, d)))}${nx.time ? " · " + esc(nx.time) : ""}` : "", "idle");
  }
  // 5. A section that already ended but still has unticked habits
  const missed = timed.filter(n => n.kind !== "weekly" && n.to <= mins && !beforeJoin(n, d) && !nodeState(n, d).cleared).slice(-1)[0];
  if (missed) { const st = nodeState(missed, d); return say2(T("sayMissed", esc(missed.title), st.total - st.n), "think"); }
  // 6. Away (work / class), from the user's routine
  const away = CFG.away;
  if (away && isWorkDay(d) && mins >= tm(away.from, 510) && mins < tm(away.to, 1050)) { const a = away.say || [T("letsGo"), ""]; return say(esc(a[0]), esc(a[1] || ""), "idle"); }
  // 7. What's coming up next
  const up = timed.find(n => n.from > mins && !nodeState(n, d).cleared);
  if (up) { const st = nodeState(up, d); return say2(T("sayUpcoming", esc(up.title), fmtClock(up.from), st.total - st.n), "idle"); }
  return say(T("sayHi", firstName()), T("doneToday", S.doneToday, S.totalToday), "idle");
}

/* ---- Tap Tunas: facts from the user's own routine and progress ---- */
let factIdx = 0, tapTimes = [];
function tunasFacts() {
  const d = routineDate(), S = lastS || computeAll(), out = [], v = tunasVibe(S);
  if (v) out.push(T("vibeSay")[v]);
  out.push(T("factToday", S.doneToday, S.totalToday));
  if (S.streak) out.push(T("factStreak", S.streak, S.bestStreak)); else out.push(T("factNoStreak"));
  const counts = {}, keys = new Set();
  for (let k = 1; k <= 7; k++) { const x = new Date(d); x.setDate(x.getDate() - k); const dn = store.days[dkey(x)] || {};
    BLOCKS.forEach(b => b.items.forEach(i => { if (!shown(i, x)) return; keys.add(i.id); counts[i.id] = (counts[i.id] || 0) + (dn[i.id] ? 1 : 0); })); }
  const all = BLOCKS.flatMap(b => b.items).filter(i => keys.has(i.id));
  if (all.length && Object.keys(store.days).length > 1) {
    const best = all.reduce((p, c) => (counts[c.id] > counts[p.id] ? c : p)); if (counts[best.id] > 0) out.push(T("factBest", esc(itemTitle(best, d)), counts[best.id]));
    const stars = all.filter(i => i.key); const worst = (stars.length ? stars : all).reduce((p, c) => (counts[c.id] < counts[p.id] ? c : p));
    if (counts[worst.id] < 7) out.push(T("factMissed", esc(itemTitle(worst, d)), counts[worst.id]));
  }
  const tw = WORKOUTS[(d.getDay() + 1) % 7]; out.push(tw ? T("factTomorrowWo", esc(tw.name)) : (Object.keys(WORKOUTS).length ? T("factTomorrowRest") : T("factTomorrow", esc((BLOCKS[0] || {}).title || ""))));
  out.push(T("factLevel", S.L.span - S.L.cur, S.level + 1));
  { const g = growStage(), nx = GROW[g + 1]; out.push(nx ? T("factGrow", Math.max(1, nx - S.ticks), T("growName")[g + 1]) : T("factGrowMax")); }
  if (BLOCKS.some(b => b.items.some(i => i.dyn))) out.push(T("factFocus", esc(FOCUS[d.getDay()].t)));
  const r = routineDate(); const left = REST_PER_MONTH - restsInMonth(r); out.push(T("factRest", left));
  return out;
}
function tapTunas() {
  audio(); const now = Date.now(); tapTimes = tapTimes.filter(t => now - t < 1500); tapTimes.push(now);
  if (tapTimes.length >= 4) { tapTimes = []; const g = T("sayTickle"); sfx("level"); buzz([10, 30, 10, 30, 10]); return say(g[0], g[1], "cheer", 2800), jump($("mascot")); }
  const facts = tunasFacts(); const f = facts[factIdx++ % facts.length];
  sfx("ding"); jump($("mascot")); say(f, T("tapAgain"), "happy", 4500);
}

/* ================= Rest timer ================= */
let restT = null, restEnd = 0, restTotal = 0, wake = null;
const fmtTime = ms => { const s = Math.ceil(ms/1000); return `${Math.floor(s/60)}:${pad(s%60)}`; };
async function holdWake() { try { if (!wake && navigator.wakeLock) { wake = await navigator.wakeLock.request("screen"); wake.addEventListener("release", () => { wake = null; }); } } catch (e) {} }
function startRest(sec, label) { restTotal = sec; restEnd = Date.now() + sec*1000; $("restLabel").textContent = T("rest") + " · " + label; $("restbar").hidden = false; audio(); holdWake(); clearInterval(restT); restT = setInterval(tickRest, 250); tickRest(); }
function tickRest() { const left = Math.max(0, restEnd - Date.now()); $("restTime").textContent = left > 0 ? fmtTime(left) : T("restGo"); setFill($("restFill"), 100 * (1 - left/(restTotal*1000)));
  if (left <= 0) { clearInterval(restT); restT = null; sfx("beep"); buzz([200,100,200]); setTimeout(() => { if (!restT) $("restbar").hidden = true; }, 2500); } }
$("restSkip").onclick = () => { clearInterval(restT); restT = null; $("restbar").hidden = true; };
$("restPlus").onclick = () => { if (!restT) return startRest(15, $("restLabel").textContent.split(" · ").slice(1).join(" · ")); restEnd += 15000; restTotal += 15; };

/* ================= Focus timer (25 / 5) ================= */
// For the focus-hour habit: 25 minutes of focus, then a 5 minute break. At zero Tunas ticks the habit.
// It runs on end times, not a counter, so it keeps going while the phone is locked or the app is closed.
const FT_KEY = "tunas-focus-timer", FT_FOCUS = 25 * 60, FT_BREAK = 5 * 60;
// A damaged timer is just dropped: it only holds a few minutes of state, nothing worth keeping.
let ft = (() => { try { const v = JSON.parse(storeGet(FT_KEY)); if (v && typeof v.id === "string" && /^\d{4}-\d\d-\d\d$/.test(v.day) && (v.ph === "focus" || v.ph === "break") && +v.tot > 0 && (+v.end > 0 || +v.left > 0)) return v; } catch (e) {} storeDel(FT_KEY); return null; })(), ftT = null;
const ftBuzz = p => { if (!navigator.userActivation || navigator.userActivation.hasBeenActive) buzz(p); };
const ftSave = () => { if (ft) storeSet(FT_KEY, JSON.stringify(ft)); else storeDel(FT_KEY); };
const ftLeft = () => (ft.end ? Math.max(0, ft.end - Date.now()) : Math.max(0, +ft.left || 0));
const ftOn = id => !!ft && (!id || (ft.ph === "focus" && ft.id === id && ft.day === dkey(routineDate())));
function startFocus(id) {
  if (!habitById(id)) return;
  audio(); ft = { id, day: dkey(routineDate()), ph: "focus", end: Date.now() + FT_FOCUS * 1000, tot: FT_FOCUS }; ftSave();
  sfx("ding"); buzz(12); const m = T("ftSay"); say(m[0], m[1], "cheer", 3500); jump($("mascot"));
  ftRun(); if (sheetId) renderSheet(true);
}
function ftRun() { clearInterval(ftT); ftT = null; if (!ft) { $("focusbar").hidden = true; document.body.classList.remove("ft-on"); return; } ftDraw(); ftT = setInterval(ftTick, 250); ftTick(); }
function ftDraw() {
  const h = habitById(ft.id), title = h ? itemTitle(h.i, keyToDate(ft.day)) : "", brk = ft.ph === "break", paused = !ft.end;
  $("focusbar").innerHTML = `<div class="in"><div class="rt" role="timer" id="ftTime"></div>
    <div class="rl"><b>${brk ? T("ftBreak") : `${T("ftFocus")}${title ? " · " + esc(title) : ""}`}</b><span>${paused ? T("ftPaused") : brk ? T("ftBreakSub") : T("ftFocusSub")}</span><div class="bar"><i id="ftFill"></i></div></div>
    ${brk ? "" : `<button class="ft-ico" type="button" id="ftPause" aria-label="${paused ? T("ftResume") : T("ftPause")}" title="${paused ? T("ftResume") : T("ftPause")}">${paused ? I.play : I.pause}</button>`}
    ${brk ? `<button class="btn ghost small" type="button" id="ftStop">${T("skip")}</button>` : `<button class="ft-ico" type="button" id="ftStop" aria-label="${T("ftStop")}" title="${T("ftStop")}">${I.x}</button>`}</div>`;
  $("focusbar").setAttribute("aria-label", T("ftTimer")); $("focusbar").classList.toggle("brk", brk); $("focusbar").hidden = false; document.body.classList.add("ft-on");
  const pb = $("ftPause"); if (pb) pb.onclick = () => { if (!ft) return; if (ft.end) { ft.left = ftLeft(); delete ft.end; } else { ft.end = Date.now() + ft.left; delete ft.left; } ftSave(); ftDraw(); ftTick(); };
  $("ftStop").onclick = () => { ft = null; ftSave(); ftRun(); if (sheetId) renderSheet(true); };
}
function ftTick() {
  if (!ft) return;
  const left = ftLeft(); $("ftTime").textContent = fmtTime(left); setFill($("ftFill"), 100 * (1 - left / (ft.tot * 1000)));
  if (left > 0) return;
  if (ft.ph === "focus") {
    const h = habitById(ft.id), day = (store.days[ft.day] ||= {}), fresh = h && !day[ft.id];
    if (fresh) { day[ft.id] = true; if (h.i.goal) delete (store.counts[ft.day] || {})[ft.id]; save(); }
    // The break starts when focus ended, so coming back late doesn't add a fresh 5 minutes.
    const ended = ft.end || Date.now(); ft = { id: ft.id, day: ft.day, ph: "break", end: ended + FT_BREAK * 1000, tot: FT_BREAK }; ftSave();
    sfx("level"); ftBuzz([200, 100, 200]); const title = h ? esc(itemTitle(h.i, keyToDate(ft.day))) : "";
    toast(fresh ? T("ftDone", title) : T("ftDoneAlready"), "check", 4500); say(T("ftDoneSay")[0], T("ftDoneSay")[1], "cheer", 4000); jump($("mascot"));
    ftDraw(); if (booted) refresh(true); ftTick(); return;
  }
  clearInterval(ftT); ftT = null; ft = null; ftSave(); sfx("beep"); ftBuzz([200, 100, 200]); toast(T("ftBreakOver"), "star", 3500);
  $("ftTime").textContent = "0:00"; setTimeout(() => { if (!ft) { $("focusbar").hidden = true; document.body.classList.remove("ft-on"); } }, 2500);
  if (sheetId) renderSheet(true);
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && ft) ftTick(); });

/* ================= Rendering: main page ================= */
let lastS = null;
// The stats from the refresh running right now, so a sheet redrawn during it (the streak card after a rest or light day)
// shows the new numbers rather than lastS, which is only updated at the end of refresh.
let nowS = null;
// Top-bar numbers roll up to their new value and bump, so every tick visibly pays out.
let xpFlying = 0;
function setStat(el, icon, value, fmt) {
  const old = el.dataset.v == null ? null : +el.dataset.v; el.dataset.v = value;
  const show = v => { el.innerHTML = icon + fmt(v); };
  if (old == null || value <= old || reduced()) { cancelAnimationFrame(el._raf); clearTimeout(el._wait); show(value); return; }
  const go = () => { const t0 = performance.now(), dur = 450;
    const step = now => { const p = Math.min(1, (now - t0) / dur), v = Math.round(old + (value - old) * (1 - Math.pow(1 - p, 3))); show(v); if (p < 1) el._raf = requestAnimationFrame(step); };
    el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); el._raf = requestAnimationFrame(step); };
  cancelAnimationFrame(el._raf); clearTimeout(el._wait); show(old);
  if (el.id === "stXP" && xpFlying > Date.now()) el._wait = setTimeout(go, xpFlying - Date.now()); else go();
}
function renderTop(S) {
  $("stStreak").className = "stat fire" + (S.streak ? "" : " off"); setStat($("stStreak"), I.flame, S.streak, v => v);
  setStat($("stXP"), I.bolt, S.todayXP, v => v); setStat($("stLv"), I.shield, S.level, v => T("lv", v));

  $("pathEdit").setAttribute("aria-label", T("editRoutine"));
  $("lvName").innerHTML = `${T("level", S.L.n)} · <span>${titleOf(S.L.n)}</span>`;
  setFill($("lvFill"), 100 * S.L.cur / S.L.span); $("lvBar").textContent = T("xpOf", S.L.cur, S.L.span);
  $("lvNext").innerHTML = `${I.chest}<span>${esc(lvNextText(S.L.n))}</span><i class="chev" aria-hidden="true"></i>`;
  // No streak going: instead of a grey "0 days", invite a fresh start and say how many ticks today begin one (streakNeed,
  // the same count the morning recap gives), so the number shrinks as they tick.
  const need = S.streak ? 0 : streakNeed(routineDate()), ps = $("progStreak");
  ps.className = "prog-fl" + (S.streak ? "" : need ? " start" : " off");
  ps.innerHTML = need ? `${I.flame}<b>${T("streakGo")}</b><small>${T("streakGoNeed", need)}</small>` : `${I.flame}<b>${T("streakShort", S.streak)}</b>`;
  ps.setAttribute("aria-label", `${need ? T("streakGoAria", need) : T("streakDays", S.streak)}. ${T("tabProgress")}`);
  $("progLevel").setAttribute("aria-label", `${T("level", S.L.n)}, ${T("xpOf", S.L.cur, S.L.span)}. ${lvNextText(S.L.n)}. ${T("roadName")}`);
}
/* ================= Rotating daily quests ================= */
// The ★ quest stays every day. The other two change each day: a light one (or the workout on workout days) and a big
// one. The pick comes from the date, so it stays the same all day, needs no saved state and is the same after a restore.
// Only quests the routine can actually finish today are picked; anything else falls back to "Complete the whole day".
function dayHash(k, salt) { let h = 2166136261; for (const c of k + "|" + salt) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function dailyQuests(d, S) {
  const k = dkey(d), W = WORKOUTS[d.getDay()], done = store.days[k] || {}, ids = itemsFor(d), total = S.totalToday;
  const secs = nodesFor(d).filter(n => n.kind !== "weekly"), cleared = secs.filter(n => nodeState(n, d).cleared).length;
  // XP goal: half of what a full day can give, rounded to 10, between 30 and 150, so small routines can still win it.
  // It uses base XP, so a golden habit only makes the goal easier, never bigger.
  const maxXP = ids.reduce((s, id) => s + baseXP(id, d), 0) + (ids.length ? XP.perfect : 0) + (keyIds(d).length ? XP.quest : 0);
  const xpGoal = Math.max(30, Math.min(150, Math.round(maxXP / 20) * 10));
  const half = Math.ceil(total / 2), most = Math.ceil(total * 0.8);
  const POOL = {
    xp:   { ok: total > 0, q: () => ({ ico:"flame", t:T("qXPn", xpGoal), n: Math.min(S.todayXP, xpGoal), of: xpGoal, rew: 0 }) },
    sec:  { ok: secs.length >= 2, q: () => ({ ico:"check", t:T("qSec"), n: Math.min(cleared, 1), of: 1, rew: 0 }) },
    half: { ok: total >= 4, q: () => ({ ico:"check", t:T("qHalf"), n: Math.min(S.doneToday, half), of: half, rew: 0 }) },
    day:  { ok: total > 0, q: () => ({ ico:"trophy", t:T("qDay"), n: S.doneToday, of: total, rew: XP.perfect }) },
    sec2: { ok: secs.length >= 3, q: () => ({ ico:"trophy", t:T("qSec2"), n: Math.min(cleared, 2), of: 2, rew: 0 }) },
    most: { ok: total >= 5, q: () => ({ ico:"flame", t:T("qMost"), n: Math.min(S.doneToday, most), of: most, rew: 0 }) } };
  const pickFrom = (ids, salt) => { const ok = ids.filter(id => POOL[id].ok); return ok.length ? ok[dayHash(k, salt) % ok.length] : null; };
  const Wq = W && !woOff(d) ? W : null; // a rested workout swaps its quest for a light one
  const light = Wq ? null : pickFrom(["xp", "sec", "half"], "light"), big = pickFrom(["day", "day", "sec2", "most"], "big") || "day";
  const Q = [{ ico:"star", t:T("qStar"), n:S.questDone, of:S.questTotal, rew:XP.quest }];
  if (Wq) Q.push({ ico:"bolt", t:T("qWorkout", esc(W.name)), n: done["wo-done"] ? 1 : 0, of: 1, rew: XP.workout });
  else if (light) Q.push(POOL[light].q());
  Q.push(POOL[big].q());
  return Q;
}
function renderQuests(S) {
  const Q = dailyQuests(routineDate(), S);
  const QS = Q.filter(q => q.of > 0), wonN = QS.filter(q => q.n >= q.of).length; renderQuests.allWon = QS.length > 0 && wonN === QS.length;
  // A pip pops when its quest was finished while home was out of view.
  const prevOn = renderQuests.on, liveQ = homeVisible() && prevOn && !reduced();
  $("questPips").innerHTML = QS.map((q, i) => { const on = q.n >= q.of; return `<i class="${on ? "on" : ""}${liveQ && on && !prevOn[i] ? " pop" : ""}"></i>`; }).join("");
  if (homeVisible() || !prevOn) renderQuests.on = QS.map(q => q.n >= q.of);
  $("questCount").textContent = T("of", wonN, QS.length); renderQuests.won = wonN; questDot();
  // Comeback bonus row: shown on top, apart from the 3 quests, so it never makes the chest harder to win.
  const bk = S.back ? `<div class="quest back${S.backWon ? " won" : ""}"><div class="q-ico">${I.heart}</div><div class="q-main"><div class="q-t">${T("qBack", S.backNeed)}</div><div class="bar${S.backWon ? " green" : ""}"><i style="${fillPct(100 * Math.min(S.doneToday, S.backNeed) / S.backNeed)}"></i><b>${Math.min(S.doneToday, S.backNeed)} / ${S.backNeed}</b></div></div><span class="q-rew">${S.backWon ? T("done") : "+" + XP.back}</span></div>` : "";
  // Golden habit row: like the comeback row, shown apart from the 3 quests, so it never makes the chest harder.
  const gId = goldId(routineDate()), gIt = gId && BLOCKS.flatMap(b => b.items).find(i => i.id === gId), gOn = !!(gId && (store.days[dkey(routineDate())] || {})[gId]);
  const gd = gIt ? `<div class="quest gold${gOn ? " won" : ""}"><div class="q-ico">${I.spark}</div><div class="q-main"><div class="q-t">${T("qGold", esc(itemTitle(gIt, routineDate())))}</div><div class="q-sub">${T(gOn ? "goldGot" : "goldHow")}</div></div><span class="q-rew">${gOn ? T("done") : "x" + GOLD_X}</span></div>` : "";
  const wq = wkqToday(routineDate()), wn = wq && (wq.won ? wq.of : wq.n);
  const wk = wq ? `<div class="quest wkq${wq.won ? " won" : ""}"><div class="q-ico">${I.party}</div><div class="q-main"><div class="q-t">${T(wq.light ? "qWkqLight" : "qWkq")}</div><div class="bar${wq.won ? " green" : ""}"><i style="${fillPct(100 * wn / wq.of)}"></i><b>${wn} / ${wq.of}</b></div><div class="q-sub">${wq.got ? T("wkqGot", findName(wq.got)) : T("wkqHow")}</div></div><span class="q-rew">${wq.won ? T("done") : I.spark + T("wkqTag")}</span></div>` : "";
  const list = $("quests"); if (!list) return;
  // Open quests first; finished ones move down with a check, so what's left stands out. All done = one calm line on top.
  const order = [...QS.filter(q => q.n < q.of), ...QS.filter(q => q.n >= q.of)];
  list.innerHTML = (renderQuests.allWon ? `<p class="q-alldone">${I.check}<span>${T("qAllDone")}</span></p>` : "") + bk + gd + wk + order.map(q => { const won = q.n >= q.of;
    return `<div class="quest${won ? " won" : ""}"><div class="q-ico">${I[q.ico]}</div><div class="q-main"><div class="q-t">${q.t}</div><div class="bar${won ? " green" : ""}"><i style="${fillPct(100*q.n/q.of)}"></i><b>${q.n} / ${q.of}</b></div></div><span class="q-rew${!won && !q.rew ? " chest" : ""}">${won ? T("done") : q.rew ? "+" + q.rew : I.chest + T("chestTag")}</span></div>`; }).join("") + pityHTML() + `<p class="q-fresh">${T("qFresh")}</p>`;
}
/* ================= Today: game-level strip ================= */
// Each section is a level. Stars show progress in thirds; the little Tunas stands on the level to play next.
// A section cleared with a rested habit in it gets 2 stars: the third star is for doing everything.
const starsFor = st => (st.cleared ? (st.rested ? 2 : 3) : st.n === 0 || !st.total ? 0 : Math.max(1, Math.floor(3 * st.n / st.total)));
const starRow = (k, cls, from) => `<span class="stars${cls ? " " + cls : ""}" aria-hidden="true">${[0, 1, 2].map(i => `<i class="${i < k ? "on" : ""}${from != null && i >= from && i < k ? " pop" : ""}"${from != null && i >= from && i < k ? ` style="--d:${300 + (i - from) * 160}ms"` : ""}>${I.star}</i>`).join("")}</span>`;
function nextTitle(node, d) { const x = nextOpen(node, d); if (!x) return ""; return node.kind === "workout" ? x.name : node.kind === "block" ? itemTitle(x, d) : x.t; }
// What the home strip last showed while visible. Changes made inside a sheet play here once home is back in view.
let shownPath = null;
const homeVisible = () => !sheetId && $("cele").hidden && $("welcome").hidden;
function renderPath(S) {
  const d = routineDate(), mins = nowMins(), nodes = nodesFor(d), target = pathTarget(d, mins, nodes);
  const strip = $("path"), keepX = strip.scrollLeft;
  const cur = { k: {}, cleared: {}, target: target ? target.id : "", day: dkey(d) };
  nodes.forEach(n => { const st = nodeState(n, d); cur.k[n.id] = starsFor(st); cur.cleared[n.id] = st.cleared; });
  const live = homeVisible() && shownPath && shownPath.day === cur.day && !reduced();
  const was = live ? shownPath : null;
  // The section holding today's golden habit (see Golden habit) wears a small gold spark until it's ticked.
  const gId = goldId(d), gNode = gId && !(store.days[dkey(d)] || {})[gId] && !exOff(d, gId) ? (nodes.find(n => n.kind === "block" && n.b.items.some(i => i.id === gId)) || {}).id : null;
  strip.innerHTML = nodes.map(n => {
    const st = nodeState(n, d), isT = n === target, k = starsFor(st), gold = n.id === gNode;
    const rested = restedNode(n, d), cls = st.cleared ? "done" : rested ? "rested" : isT ? "go" : st.n > 0 ? "started" : "";
    const fresh = was && st.cleared && !was.cleared[n.id], from = was ? Math.min(was.k[n.id] || 0, k) : k;
    return `<div class="lvl${st.cleared ? " cleared" : ""}${isT ? " is-target" : ""}${fresh ? " just-cleared" : ""}" style="--from:${from}">
      ${isT ? `<span class="lvl-me mascot happy" aria-hidden="true">${mascotSVG()}</span>` : ""}
      <button class="lvl-node ${cls}" type="button" data-node="${n.id}" aria-label="${esc(n.title)}, ${rested ? T("woRestAria") : T("of", st.n, st.total)}${k ? ", " + T("starsOf", k) : ""}${isT ? ", " + T("upNext") : ""}${gold ? ", " + T("goldNode") : ""}">${st.cleared ? I.check : rested ? I.moon : I[n.icon] || I.star}</button>${gold ? `<span class="lvl-gold" aria-hidden="true">${I.spark}</span>` : ""}
      ${starRow(k, "", from)}<span class="lvl-name" aria-hidden="true">${esc(n.title)}</span></div>`;
  }).join("");
  $("pathTitle").textContent = T("todayIs", d.toLocaleDateString(locale(), { weekday: "long" }));
  const rl = $("ramLine"), rr = ramState(); rl.hidden = !ramOn(d);
  if (!rl.hidden) rl.innerHTML = `${I.moon}<span>${T("ramLine", ramDay(d), fmtClock(tm(rr.sahur, 300)), fmtClock(tm(rr.iftar, 1155)))}</span>`;
  renderLevelDetail(d, mins, target, S || lastS || computeAll());
  // Centre the level to play whenever it changes; otherwise keep where the person scrolled to.
  const t = strip.querySelector(".is-target"), tid = target ? target.id : "";
  strip.scrollLeft = keepX;
  if (t && strip.dataset.placed !== tid) { strip.dataset.placed = tid;
    const sr = strip.getBoundingClientRect(), tr = t.getBoundingClientRect(), left = Math.max(0, keepX + (tr.left - sr.left) - (sr.width - tr.width) / 2);
    if (live) strip.scrollTo({ left, behavior: "smooth" }); else strip.scrollLeft = left; }
  // The token hops from the level it stood on to the next one.
  if (was && was.target && tid && was.target !== tid) {
    const me = t && t.querySelector(".lvl-me"), old = strip.querySelector(`[data-node="${was.target}"]`);
    if (me && old) { const dx = old.closest(".lvl").offsetLeft - t.offsetLeft;
      me.animate([{ transform: `translateX(calc(-50% + ${dx}px))` }, { transform: `translateX(calc(-50% + ${dx / 2}px)) translateY(-30px)`, offset: .5 }, { transform: "translateX(-50%)" }],
        { duration: 650, delay: 700, easing: "cubic-bezier(.4,0,.3,1)", fill: "backwards" });
      setTimeout(() => sfx("hop"), 760); } }
  const gained = was ? nodes.reduce((s, n) => s + Math.max(0, cur.k[n.id] - (was.k[n.id] || 0)), 0) : 0;
  for (let i = 0; i < Math.min(gained, 3); i++) setTimeout(() => sfx("star" + (i + 1)), 300 + i * 160);
  if (homeVisible() || !shownPath || shownPath.day !== cur.day) shownPath = cur;
}
function renderLevelDetail(d, mins, target, S) {
  const el = $("levelDetail");
  if (!target) {
    el.className = "lv-detail all";
    el.innerHTML = `<div class="ld-h"><b>${T("allClear")}</b>${starRow(3, "big")}</div><p>${T("allClearSub", S.todayXP)}</p>`;
    return;
  }
  const st = nodeState(target, d), nx = nextTitle(target, d), live = inWindow(target, mins);
  // Past its window the level still counts, so say so instead of showing a start time that already went by.
  const ended = !live && target.kind !== "weekly" && target.to != null && mins >= target.to;
  const when = target.kind === "weekly" ? esc(target.range) : live && target.to != null ? T("until", fmtClock(target.to)) : ended ? T("endedAt", fmtClock(target.to)) : target.from != null ? T("startsAt", fmtClock(target.from)) : esc(target.range || "");
  el.className = "lv-detail";
  el.innerHTML = `<div class="ld-h"><b>${esc(target.title)}</b><span${ended ? ' class="ended"' : ""}>${T("of", st.n, st.total)}${when ? " · " + when : ""}</span></div>
    ${nx ? `<p>${T("nextIs", esc(nx))}</p>` : ""}
    <button class="btn ld-go" type="button" data-node="${target.id}">${st.n === 0 ? T("start") : T("cont")}</button>
    <button class="linkish ld-quick" type="button" data-node="quick">${I.check}${T("qtLink")}</button>`;
}
/* ================= First-time tips ================= */
// One short tip at a time, shown in place under what it explains. "Got it" hides it for good.
const TIPS_ORDER = [
  { id: "levels", where: () => !sheetId && $("path"), place: el => el.closest(".levels").querySelector(".lv-detail") , before: true },
  { id: "sheet", where: () => sheetId && nodesFor(routineDate()).some(n => n.id === sheetId) && $("shHead").querySelector(".starbar"), place: el => el, after: true },
  { id: "quests", where: () => !sheetId && $("questFold"), place: el => el, after: true }];
function coach() {
  document.querySelectorAll(".coach").forEach(c => { if (!c.isConnected || c.dataset.stale || c.dataset.lang !== LANG) c.remove(); }); // a tip shown before a language switch is redrawn
  if (!$("welcome").hidden || !$("cele").hidden) return;
  store.tips ||= {};
  const tip = TIPS_ORDER.find(t => !store.tips[t.id]); if (!tip) return;
  const anchor = tip.where(); if (!anchor) return;
  if (document.querySelector(`.coach[data-tip="${tip.id}"]`)) return;
  document.querySelectorAll(".coach").forEach(c => c.remove());
  const box = document.createElement("div"); box.className = "coach"; box.dataset.tip = tip.id; box.dataset.lang = LANG; box.setAttribute("role", "note");
  box.innerHTML = `<i aria-hidden="true">${I.star}</i><p>${T("tip_" + tip.id)}</p><button class="btn small" type="button">${T("gotIt")}</button>`;
  box.querySelector("button").onclick = () => { store.tips[tip.id] = 1; save(); box.remove(); coach(); };
  const at = tip.place(anchor); if (tip.before) at.before(box); else at.after(box);
}
function playHome() { if (homeVisible()) { const S = lastS || computeAll(); renderPath(S); renderQuests(S); } }
$("path").addEventListener("click", e => { const b = e.target.closest("[data-node]"); if (b) { audio(); openSheet(b.dataset.node); } });
$("levelDetail").addEventListener("click", e => { const b = e.target.closest("[data-node]"); if (b) { audio(); openSheet(b.dataset.node); } });

function restRow(d) {
  const left = REST_PER_MONTH - restsInMonth(d), on = isRest(d), key = dkey(d);
  if (on) return `<div class="rest-row"><span>${T("restOn")}</span><button class="btn ghost small" type="button" data-restday="${key}" data-v="0">${T("undo")}</button></div>`;
  return lightRow(d) + `<div class="rest-row"><span>${T("restOff", left)}</span>${left > 0 ? `<button class="btn ghost small" type="button" data-restday="${key}" data-v="1">${T("restBtn")}</button>` : ""}</div>`;
}
// The light day offer sits above the rest day one: try the lighter option first. Hidden when the day has no ★ habits,
// since a light day would then have nothing to count.
function lightRow(d) {
  const key = dkey(d), keys = keyIds(d); if (!keys.length && !isLight(d)) return "";
  if (isLight(d)) { const done = store.days[key] || {}, left = keys.filter(id => !done[id]).length;
    return `<div class="rest-row light-row"><span>${lightDone(d) ? T("lightDoneTxt") : T("lightOn", left)}</span><button class="btn ghost small" type="button" data-lightday="${key}" data-v="0">${T("undo")}</button></div>`; }
  const left = LIGHT_PER_WEEK - lightsInWeek(d);
  return `<div class="rest-row light-row"><span>${T(left > 0 ? "lightOff" : "lightUsedTxt")}</span>${left > 0 ? `<button class="btn ghost small" type="button" data-lightday="${key}" data-v="1">${T("lightBtn")}</button>` : ""}</div>`;
}
function setLight(key, v) {
  const d = keyToDate(key), l = (store.light ||= {});
  if (v && !l[key] && lightsInWeek(d) >= LIGHT_PER_WEEK) { toast(T("lightUsed"), "x"); return; }
  if (v) { l[key] = true; delete store.rest[key]; } else delete l[key];
  save(); if (v) { toast(T("lightSaved"), "feather"); const r = T("lightSay"); say(r[0], r[1], "happy", 3000); }
  refresh(true);
}
function setRest(key, v) {
  const d = keyToDate(key);
  if (v && !store.rest[key] && restsInMonth(d) >= REST_PER_MONTH) { toast(T("restUsed"), "x"); return; }
  if (v) store.rest[key] = true; else delete store.rest[key];
  save(); if (v) { toast(T("restSaved"), "moon"); const r = T("restSay"); say(r[0], r[1], "sleepy", 3000); }
  refresh(true);
}
function renderStreak(S) {
  const d = routineDate(); let days = "";
  for (let k = 6; k >= 0; k--) { const x = new Date(d); x.setDate(x.getDate() - k); const r = ratio(x), rst = isRest(x), lit = lightSaved(x), shd = !rst && !lit && r < .8 && isShielded(x);
    days += `<div class="day${k === 0 ? " today" : ""}${rst ? " rest" : lit ? " light" : shd ? " shielded" : r >= .8 ? " full" : r > 0 ? " part" : ""}" title="${rst ? T("lgRest") : lit ? T("lgLight") : shd ? T("lgShield") : Math.round(r*100) + "%"}"><i>${rst ? I.moon : lit ? I.feather : shd ? SHIELD_ICO : I.flame}</i><span>${x.toLocaleDateString(locale(), { weekday: "short" }).slice(0, 2)}</span></div>`; }
  const el = $("streakCard"); if (!el) return;
  el.innerHTML = `<div class="streak-top"><svg class="big-flame${S.streak ? "" : " off"}" viewBox="0 0 24 24"><path d="${I.flame.match(/d="([^"]+)"/)[1]}"/></svg><div><b>${T("streakDays", S.streak)}</b><span>${isLight(d) ? T(S.streak ? "streakKeepLight" : "streakStartLight") : S.streak ? T("streakKeep") : T("streakStart")} · ${T("best", S.bestStreak)}</span></div></div><div class="week">${days}</div>${protectRowHTML(d)}${sinceHTML()}`;
}
// Shields, the light day and rest days live on their own sub-page, one row away from the streak.
function protectRowHTML(d) {
  const tag = isRest(d) ? T("lgRest") : isLight(d) ? T("lgLight") : "";
  return `<div class="protect-row">${navRow({ sub: "protect", ico: "shield", t: T("protectTitle"), c: "info", tag,
    s: T("protectRow", shieldState().held.length, Math.max(0, LIGHT_PER_WEEK - lightsInWeek(d)), Math.max(0, REST_PER_MONTH - restsInMonth(d))) })}</div>`;
}
// Rest and light day taps on the streak card go through the sheet's own click handler (see data-restday below).

let histMonth = (() => { const d = routineDate(); return new Date(d.getFullYear(), d.getMonth(), 1); })();
function renderHistory() {
  if (!$("hist")) return;
  const today = dkey(routineDate()), y = histMonth.getFullYear(), m = histMonth.getMonth();
  const first = new Date(y, m, 1), lead = (first.getDay() + 6) % 7, daysIn = new Date(y, m + 1, 0).getDate();
  let cells = "", full = 0, rests = 0, shields = 0, lights = 0;
  for (let i = 0; i < lead; i++) cells += `<span class="hc empty"></span>`;
  for (let n = 1; n <= daysIn; n++) {
    const dd = new Date(y, m, n), k = dkey(dd), future = k > today, r = future ? 0 : ratio(dd), rst = isRest(dd), lit = !future && lightSaved(dd), shd = !future && !rst && !lit && r < .8 && isShielded(dd);
    if (shd) shields++; if (lit) lights++; if (!future && (r >= .8 || rst || lit)) full++; if (rst) rests++;
    const cls = ["hc", k === today ? "today" : "", future ? "future" : "", rst ? "rest" : lit ? "light" : shd ? "shielded" : r >= 1 ? "perfect" : r >= .8 ? "full" : r > 0 ? "part" : ""].join(" ").trim();
    cells += `<button class="${cls}" type="button" data-day="${k}" ${future ? "disabled" : ""} aria-label="${dd.toLocaleDateString(locale())}${future ? "" : rst ? ", " + T("lgRest") : `, ${Math.round(r*100)}%${lit ? ", " + T("lgLight") : shd ? ", " + T("lgShield") : ""}`}">${n}</button>`;
  }
  const rd = routineDate(), thisMonth = new Date(rd.getFullYear(), rd.getMonth(), 1);
  $("hist").innerHTML = `<div class="h-top"><button class="x" type="button" data-hnav="-1" aria-label="${T("prevMonth")}">‹</button><b>${histMonth.toLocaleDateString(locale(), { month: "long", year: "numeric" })}</b><button class="x" type="button" data-hnav="1" aria-label="${T("nextMonth")}" ${histMonth >= thisMonth ? "disabled" : ""}>›</button></div>
    <div class="h-grid">${T("wk").map(w => `<span class="hw">${w}</span>`).join("")}${cells}</div>
    <div class="h-foot"><span><i class="lg perfect"></i>${T("lgFull")}</span><span><i class="lg full"></i>${T("lgGood")}</span><span><i class="lg part"></i>${T("lgPart")}</span><span><i class="lg rest"></i>${T("lgRest")}</span>${lights ? `<span><i class="lg light"></i>${T("lgLight")}</span>` : ""}${shields ? `<span><i class="lg shielded"></i>${T("lgShield")}</span>` : ""}</div>
    <p class="h-note">${T("histNote", full, rests)}</p>`;
}
$("shBody").addEventListener("click", e => {
  if (!e.target.closest("#hist")) return;
  const nav = e.target.closest("[data-hnav]"); if (nav) { histMonth = new Date(histMonth.getFullYear(), histMonth.getMonth() + (+nav.dataset.hnav), 1); renderHistory(); return; }
  const c = e.target.closest("[data-day]"); if (c && !c.disabled) openSheet("day:" + c.dataset.day);
});
function renderBadges(S) {
  const got = BADGES.filter(b => b.test(S)), vis = badgesFor(S), hid = BADGES.length - vis.length;
  meDot(got.length + Object.keys(findsState().got || {}).length);
  const grid = $("bgrid"); if (!grid) return got;
  const near = b => { const [h, n] = (BADGE_GOAL[b.id] || (() => [0, 1]))(S); return Math.min(1, h / n); };
  const list = vis.map(b => ({ b, i: BADGES.indexOf(b), ok: b.test(S), p: near(b) })).sort((x, y) => (y.ok - x.ok) || (y.p - x.p) || (x.i - y.i));
  grid.innerHTML = list.map(({ b, i, ok }) => { const c = COLORS[i % COLORS.length];
    const [have, need] = (BADGE_GOAL[b.id] || (() => [0, 1]))(S), pct = Math.min(100, 100 * have / need);
    const when = ok && typeof store.seen[b.id] === "string" ? store.seen[b.id] : null, fresh = when === dkey(routineDate()), left = need - Math.min(have, need);
    const prog = ok ? `<div class="bp won">${I.check}<span>${T("earned")}</span></div>${when ? `<time class="b-when" datetime="${when}">${keyToDate(when).toLocaleDateString(locale(), { day: "numeric", month: "short" })}</time>` : ""}`
      : `<div class="bp${pct >= 60 ? " near" : ""}"><span class="bar"><i style="${fillPct(pct)}"></i></span><b>${pct >= 60 ? T("toGo", left) : `${Math.min(have, need)} / ${need}`}</b></div>`;
    const spark = ok ? `<i class="spk s1" aria-hidden="true">${I.spark}</i><i class="spk s2" aria-hidden="true">${I.spark}</i>` : "";
    return `<div class="badge${ok ? " won" : " locked"}" style="--c:var(${c[0]});--cd:var(${c[1]})"><div class="medal-wrap">${spark}<div class="medal"><span>${I[b.ic] || I.star}${b.n ? `<small>${b.n}</small>` : ""}</span></div>${fresh ? `<b class="b-new">${T("newBadge")}</b>` : ""}</div><div class="bn">${badgeName(b.id)}</div><div class="bh">${badgeHow(b.id)}</div>${prog}</div>`; }).join("")
    + (hid ? `<p class="b-more">${T("badgesMore", hid)}</p>` : "");
  return got;
}
// The routine's guide and daily tip live on the Routine page; refresh it if it's open.
function renderGuide() { if (sheetId === "routine") renderSheet(true); }
function guideHTML() {
  const g = CFG.guide, tip = TIPS[dayNum(routineDate()) % TIPS.length];
  return `<div class="set-group"><h3>${esc((g && g.title) || T("guide"))}</h3><div class="tip"><div class="ti">${I.star}</div><p>${md(tip)}</p></div>
    ${g ? `<div class="guide">${(g.sections || []).map(s => `<details><summary>${esc(s.title)}</summary><div class="g">${(s.lines || []).map(l => `<p>${md(l)}</p>`).join("")}</div></details>`).join("")}</div>` : ""}</div>`;
}
function renderProgressSheet(kind, keep) {
  const body = $("shBody"), top = keep ? body.scrollTop : 0, S = nowS || lastS || computeAll();
  if (kind === "history" && subPane === "protect") {
    const d = routineDate();
    $("shHead").innerHTML = subHead("shield", T("protectTitle"), T("tabProgress"));
    body.innerHTML = `<div class="note">${T("protectHelp")}</div><div class="card streak-card protect-card">${shieldRow()}${restRow(d)}</div>`;
  } else if (kind === "history") {
    $("shHead").innerHTML = sheetHead("cal", T("tabProgress"), T("histSub"), null, "--green"); $("shHead").querySelector(".sh-ico").innerHTML = I.chart;
    body.innerHTML = `<div class="card streak-card" id="streakCard"></div><div class="card hist wsum" id="wsum"></div><div class="card hist" id="hist"></div>${recordsHTML(S)}${habitListHTML()}`;
    renderStreak(S); renderWeekSum(); renderHistory();
  } else {
    const n = BADGES.filter(b => b.test(S)).length, total = badgesFor(S).length;
    $("shHead").innerHTML = sheetHead("trophy", T("badges"), T("badgesSub", n, total), { n, total }, "--gold");
    body.innerHTML = `<div class="bgrid" id="bgrid"></div>`; renderBadges(S);
  }
  $("shClose").onclick = closeSheet;
  if (keep) body.scrollTop = top;
}
// The card has two halves: the streak opens Progress, the level opens the Level roadmap.
$("progStreak").onclick = () => { audio(); openSheet("history"); };
$("progLevel").onclick = () => { audio(); openSheet("roadmap"); };

/* ================= Bottom sheet ================= */
let sheetId = null, lastFocus = null, lockedFile = null;
function openSheet(id) {
  // Phone back button closes the sheet instead of leaving the app.
  if (!sheetId && !(history.state && history.state.tunasSheet)) { try { history.pushState({ tunasSheet: 1 }, ""); } catch (e) {} }
  // A day opened from History goes back to History when closed; a locked-backup sheet goes back to Settings.
  const sub = id === "badges" ? "badges" : ""; if (id === "badges") id = "me"; // badges live in the Me tab now, on their own sub-page
  // A page opened from inside another goes back to it: a day from Progress, a locked backup from Settings, packs from
  // Routine, Money, Settings and Routine from Me. Pages can nest (Me > Routine > Packs), so this is a stack.
  const child = !!sheetId && ((sheetId === "history" && id.startsWith("day:")) || (sheetId === "settings" && id.startsWith("lock:"))
    || (sheetId === "routine" && ["packs", "wosetup", "skinsetup"].includes(id)) || (sheetId === "me" && ["money", "settings", "routine", "roadmap"].includes(id)) || (sheetId === "settings" && id === "routine") || id.startsWith("habit:"));
  if (child) sheetStack.push(sheetId); else { sheetStack = []; lastFocus = document.activeElement; }
  // Restoring a backup from the welcome screen opens a sheet on top of it.
  document.body.classList.toggle("sheet-top", !$("welcome").hidden);
  if (id === "quick" && !child) qtAll = false;
  sheetId = id; if (SUB_PAGES.includes(id)) subPane = sub;
  $("scrim").hidden = false; $("sheet").hidden = false; document.body.classList.add("locked");
  renderSheet(false);
  requestAnimationFrame(() => { $("scrim").classList.add("show"); $("sheet").classList.add("show"); const x = $("shClose"); x && x.focus({ preventScroll: true }); });
}
let sheetStack = [];
const parentOf = () => sheetStack.at(-1) || null;
function closeSheet(fromBack) {
  if (!sheetId) return;
  lockedFile = null;
  // A sub-page goes back to its page first, then a page goes back to the page it was opened from.
  if (subPane && SUB_PAGES.includes(sheetId)) { const from = subPane; subPane = "";
    if (fromBack) { try { history.pushState({ tunasSheet: 1 }, ""); } catch (e) {} }
    renderSheet(false); const r = $("shBody").querySelector(`[data-sub="${from}"]`); r && r.focus({ preventScroll: true }); return; }
  if (sheetStack.length) { const p = sheetStack.pop(), from = sheetId;
    if (fromBack) { try { history.pushState({ tunasSheet: 1 }, ""); } catch (e) {} }
    sheetId = p; renderSheet(false); const r = $("shBody").querySelector(`[data-open="${from}"]`) || $("shClose"); r && r.focus({ preventScroll: true }); return; }
  sheetId = null; ED = null; subPane = ""; sheetStack = []; syncTabs();
  if (!fromBack && history.state && history.state.tunasSheet) { try { history.back(); } catch (e) {} }
  $("scrim").classList.remove("show"); $("sheet").classList.remove("show"); if ($("welcome").hidden) document.body.classList.remove("locked");
  setTimeout(() => { if (!sheetId) { $("scrim").hidden = true; $("sheet").hidden = true; document.body.classList.remove("sheet-top"); } }, 320);
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  setTimeout(() => { playHome(); coach(); }, 200);
}
$("scrim").onclick = () => { if (sheetId === "editor") requestCloseEditor(); else closeSheet(); };
document.addEventListener("keydown", e => { if (e.key === "Escape") { if (!$("cele").hidden) return nextCele(); if (sheetId === "editor") requestCloseEditor(); else closeSheet(); } });
window.addEventListener("popstate", () => {
  if (!sheetId) return;
  if (sheetId === "editor" && ED && ED.dirty) { try { history.pushState({ tunasSheet: 1 }, ""); } catch (e) {} requestCloseEditor(); return; }
  if (sheetId === "money" && typeof ST !== "undefined" && ST.step) { try { history.pushState({ tunasSheet: 1 }, ""); } catch (e) {} stClose(); return; } // back from a statement check stays on Money
  if (sheetId === "money" && MN.adding) { try { history.pushState({ tunasSheet: 1 }, ""); } catch (e) {} moneySheetClose(); return; } // back from the add sheet stays on Money
  if (sheetId === "money" && MN.picking) { try { history.pushState({ tunasSheet: 1 }, ""); } catch (e) {} moneyCurClose(); return; } // back from the currency list goes to Money
  closeSheet(true);
});
// Tapping anywhere on a switch row flips its switch, so the target isn't just the small pill.
document.addEventListener("click", e => { const row = e.target.closest(".sw-row"); if (!row || e.target.closest(".toggle, button, a, input, select, textarea")) return; const t = row.querySelector(".toggle"); if (t) t.click(); });
window.addEventListener("beforeunload", e => { if (ED && ED.dirty) { e.preventDefault(); e.returnValue = ""; } });

function taskHTML(i, checked, tag, dayKey) {
  if (dayKey && i.id !== "wo-done" && goldId(keyToDate(dayKey)) === i.id) tag += `<span class="qtag gold">${I.spark}${T("goldTag")}</span>`;
  if (i.goal && dayKey) return countHTML(i, checked, tag, dayKey);
  return `<button class="task" type="button" role="checkbox" aria-checked="${checked}" data-task="${i.id}">
    <span class="ck">${I.check}</span><span class="tt"><b>${esc(i.t)}${tag}</b>${i.n ? `<span>${esc(i.n)}</span>` : ""}${noteLine(i, checked, dayKey)}</span>${i.time ? `<span class="tm">${esc(i.time)}</span>` : ""}</button>`;
}
const noteLine = (i, checked, dayKey) => { const t = checked && dayKey ? noteOf(dayKey, i.id) : ""; return t ? `<span class="tk-note">${I.pencil}${esc(t)}</span>` : ""; };
// How far a count habit got that day. A ticked one (also via Tick all) always shows full.
const countOf = (i, dayKey, done) => done ? i.goal : Math.min(((store.counts[dayKey] || {})[i.id]) || 0, i.goal - 1);
function countHTML(i, checked, tag, dayKey) {
  const n = countOf(i, dayKey, checked), label = `${i.t} · ${T("countOf", n, i.goal)}`;
  return `<div class="cnt-row"><button class="task cnt" type="button" role="checkbox" aria-checked="${checked}" data-task="${i.id}" aria-label="${esc(label)}${checked ? "" : ". " + T("countTap")}">
    <span class="ck">${checked ? I.check : `<span class="ck-plus">${I.plus}</span>`}</span><span class="tt"><b>${esc(i.t)}${tag}</b>${i.n ? `<span>${esc(i.n)}</span>` : ""}${noteLine(i, checked, dayKey)}<span class="cnt-bar" aria-hidden="true"><i style="${fillPct(100 * n / i.goal)}"></i></span></span>
    <span class="tm cnt-n" aria-hidden="true">${n} / ${i.goal}</span></button>${n > 0 ? `<button class="cnt-minus" type="button" data-cminus="${i.id}" aria-label="${esc(T("countMinus", i.t))}">−</button>` : ""}</div>`;
}
function sheetHead(icon, title, sub, st, color) {
  const page = isPage(sheetId), root = page && ROOT_PAGES.includes(sheetId) && !subPane;
  const btn = page ? `<button class="x back" id="shClose" type="button" aria-label="${T("back")}" ${root ? "hidden" : ""}><span class="chev" aria-hidden="true"></span></button>`
    : `<button class="x" id="shClose" type="button" aria-label="${T("close")}">${I.x}</button>`;
  return `${page ? "" : '<div class="grab"></div>'}<div class="sh-row">${page ? btn : ""}<div class="sh-ico" style="background:var(${color || "--green"})">${I[icon] || I.star}</div><div><h2 id="shTitle">${title}</h2><p>${sub}</p></div>${page ? "" : btn}</div>` +
    (st ? `<div class="bar green"><i style="${fillPct(st.total ? 100*st.n/st.total : 0)}"></i><b>${st.n} / ${st.total}</b></div>` : "");
}

/* ================= Pages ================= */
// The tabs (Routine, Progress, Me, Settings) are full pages, not pop-up sheets: no scrim, no grab handle, and the
// tab bar moves between them. Their bigger groups open as sub-pages from a row or a tile, with a back arrow, instead
// of folding open as dropdowns. Pages opened from a tab (packs, a day, Money, the editor...) are pages too, with a back
// arrow. The sections of today's path stay bottom sheets: they are quick actions on top of Today.
// ROOT_PAGES are the tabs themselves (no back arrow). SUB_PAGES are pages whose groups open as sub-pages from a row.
const ROOT_PAGES = ["quests", "history", "me"], SUB_PAGES = ["routine", "history", "me", "settings"];
const isPage = id => !!id && tabOf(id) !== "home";
let subPane = ""; // the open sub-page of a tab page, "" = the page itself
// A row that opens something: icon, title, one line of status and a chevron. o.sub opens a sub-page, o.attr anything else.
// Colour sets for row and tile icons: [soft background, border, icon], all theme tokens so every theme and dark mode work.
const NAV_PAL = { green: ["--green-soft", "--green", "--green-ink"], gold: ["--gold-soft", "--gold", "--gold-ink"], info: ["--info-soft", "--info", "--info-ink"],
  warn: ["--warn-soft", "--warn", "--warn-ink"], danger: ["--danger-soft", "--danger", "--danger-ink"], pink: ["--soft", "--pink", "--pink-d"], muted: ["--soft", "--line", "--muted"] };
const navPal = c => { const p = NAV_PAL[c] || NAV_PAL.green; return `--cs:var(${p[0]});--c:var(${p[1]});--ci:var(${p[2]})`; };
const navRow = o => `<button type="button" class="nav-row${o.cls ? " " + o.cls : ""}" ${o.sub ? `data-sub="${o.sub}"` : o.attr || ""} style="${navPal(o.c)}">
  <span class="nr-ico" aria-hidden="true">${I[o.ico] || o.ico || I.star}</span>
  <span class="nr-t"><b>${o.t}</b>${o.s ? `<span>${o.s}</span>` : ""}</span>${o.tag ? `<span class="nr-tag">${o.tag}</span>` : ""}<span class="chev" aria-hidden="true"></span></button>`;
const navList = (title, rows) => `<section class="nav-list">${title ? `<h3 class="nl-h">${title}</h3>` : ""}<div class="nl-card">${rows.join("")}</div></section>`;
// A square tile with a count and a progress bar, for collections (badges, finds, outfits).
const navTile = o => `<button type="button" class="nav-tile" ${o.sub ? `data-sub="${o.sub}"` : o.attr || ""} style="${navPal(o.c)}">
  <span class="nt-top"><span class="nr-ico" aria-hidden="true">${I[o.ico] || o.ico}</span>${o.isNew ? `<i class="b-new">${T("newBadge")}</i>` : ""}</span>
  <b>${o.t}</b><span class="nt-n">${o.n}</span>${o.p != null ? `<span class="bar" aria-hidden="true"><i style="${fillPct(o.p)}"></i></span>` : ""}</button>`;
// Sub-page header: the group's icon and title, with the page it belongs to underneath.
const subHead = (icon, title, parent) => sheetHead(icon, title, parent, null, "--green");
function openSub(key) { if (key === "year") yearShown = null; if (key === "garden") gdSel = -1; subPane = key; renderSheet(false); $("shBody").scrollTop = 0; const x = $("shClose"); x && x.focus({ preventScroll: true }); }
// Star meter: the sheet's progress bar shows where each of the level's 3 stars is earned.
const sheetStars = {};
function starAt(total) { // smallest tick count that earns star 1, 2, 3 (same rule as starsFor)
  const need = k => { for (let n = 1; n <= total; n++) if (starsFor({ n, total, cleared: n === total }) >= k) return n; return total; };
  return [need(1), need(2), need(3)];
}
function starMeter(id, st) {
  const bar = $("shHead").querySelector(".bar"); if (!bar || !st.total) return;
  const k = starsFor(st), prev = sheetStars[id]; sheetStars[id] = k;
  const wrap = document.createElement("div"); wrap.className = "starbar"; bar.replaceWith(wrap); wrap.appendChild(bar);
  // Stars earned on the same tick share one marker (×2, ×3), so short levels don't stack markers.
  const at = starAt(st.total), groups = [];
  at.forEach((n, i) => { const g = groups.find(x => x.n === n); if (g) g.stars.push(i); else groups.push({ n, stars: [i] }); });
  wrap.insertAdjacentHTML("beforeend", groups.map(g => { const last = g.stars[g.stars.length - 1], on = last < k, pop = on && prev != null && last >= prev;
    return `<i class="sm${on ? " on" : ""}${pop ? " pop" : ""}${g.n === st.total ? " end" : ""}" style="left:${100 * g.n / st.total}%;--d:${pop ? Math.max(0, g.stars[0] - prev) * 140 : 0}ms" aria-hidden="true">${I.star}${g.stars.length > 1 ? `<em>×${g.stars.length}</em>` : ""}</i>`; }).join(""));
  wrap.setAttribute("aria-label", T("starsOf", k));
  if (prev != null && k > prev) for (let i = prev; i < k; i++) setTimeout(() => { sfx("star" + (i + 1)); buzz(10); }, (i - prev) * 140 + 60);
}
function renderSheet(keep) {
  syncTabs();
  if (!sheetId) return;
  if (sheetId === "quests") return renderQuestsPage(keep);
  if (sheetId === "settings") return renderSettings(keep);
  if (sheetId === "routine") return renderRoutinePage(keep);
  if (sheetId === "me") return renderMe(keep);
  if (sheetId === "money") return renderMoney(keep);
  if (sheetId === "roadmap") return renderRoadmap(keep);
  if (sheetId === "editor") return renderEditor(keep);
  if (sheetId.startsWith("lock:")) return renderLockSheet(keep);
  if (sheetId === "packs") return renderPackSheet(keep);
  if (sheetId === "wosetup") return renderWoSheet(keep);
  if (sheetId === "skinsetup") return renderSkinSheet(keep);
  if (sheetId.startsWith("day:")) return renderDaySheet(sheetId.slice(4), keep);
  if (sheetId.startsWith("habit:")) return renderHabitSheet(sheetId.slice(6), keep);
  if (sheetId === "history") return renderProgressSheet(sheetId, keep);
  if (sheetId === "quick") return renderQuick(keep);
  const d = routineDate(), today = dkey(d), node = nodesFor(d).find(n => n.id === sheetId); if (!node) { closeSheet(); return; }
  const st = nodeState(node, d), body = $("shBody"), top = keep ? body.scrollTop : 0;
  $("shHead").innerHTML = sheetHead(node.icon, esc(node.title), `${esc(node.range)}${node.range ? " · " : ""}${T("of", st.n, st.total)}`, st, st.cleared ? "--gold" : "--green");
  starMeter(node.id, st); setTimeout(coach, 0);
  $("shClose").onclick = closeSheet;
  const done = store.days[today] || {};
  let h = "";
  if (node.kind === "block") {
    const left = node.b.items.filter(i => shown(i, d) && !done[i.id]).length;
    if (left > 1) h += `<button class="btn small tickall" type="button" data-act="tickAll">${T("tickAll", left)}</button>`;
    node.b.items.forEach(i => {
      if (i.dyn) i = { ...i, ...FOCUS[d.getDay()] };
      if (pausedOff(i, d)) { h += `<div class="note hp-row">${I.pause}<span><b>${esc(itemTitle(i, d))}</b> · ${T("hpTag")}</span><button class="linkish" type="button" data-resume="${esc(i.id)}">${T("hpResume")}</button></div>`; return; }
      if (i.alt && !isAltDay(d)) { h += `<div class="note">${esc(CFG.everyOtherDayNote || T("altNote"))}</div>`; return; }
      if (i.hide && i.hide.includes(d.getDay())) { h += `<div class="note">${esc(CFG.hideNote || T("hideNote"))}</div>`; return; }
      if (exOff(d, i.id) && typeof exRestedHTML === "function") { h += exRestedHTML(i, d); return; }
      const tag = i.key ? `<span class="qtag">★ +${XP.key}</span>` : i.alt ? `<span class="qtag alt">${T("every2")}</span>` : "";
      h += taskHTML(i, !!done[i.id], tag, today);
      if (!done[i.id] && isExercise(i) && typeof exCheckHTML === "function") h += exCheckHTML(i, d);
      if (i.dyn && !done[i.id] && !ftOn()) h += `<button class="btn ghost small ft-go" type="button" data-focus="${esc(i.id)}">${I.play}${T("ftStart", FT_FOCUS / 60)}</button>`;
    });
    if (!store.seen.habitHold) h += `<div class="note hs-tip">${T("hsTip")}</div>`;
  } else if (node.kind === "weekly") {
    const wd = store.weeks[wkey(d)] || {};
    WEEKLY.forEach(i => { h += taskHTML(i, !!wd[i.id], `<span class="qtag alt">+${XP.weekly}</span>`); });
    h += `<div class="note">${T("weeklyNote")}</div>`;
  } else {
    const W = node.W, wk = programWeek(d), nSets = W.sets || (wk <= 4 ? 2 : 3), logs = store.logs[today] || {};
    if (typeof woCheckHTML === "function") h += woCheckHTML(d);
    h += `<div class="rules">${T("woRules", wk, nSets, XP.pr)}</div>`;
    W.ex.forEach(ex => {
      const last = lastLog(ex.id, today), prev = bestBefore(ex.id, today), P = PROG[ex.id] || { start: "", step: 2 };
      const topR = Math.max(...(String(ex.reps).match(/\d+/g) || ["0"]).map(Number));
      let hint;
      if (!last) hint = ex.bw ? T("firstBW") : (P.start ? T("startWith", esc(P.start)) : T("firstW"));
      else { const ds = last.filter(s => s && (s[0] || s[1])), allTop = ds.length > 0 && ds.every(s => (parseFloat(s[1]) || 0) >= topR), kg = Math.max(0, ...ds.map(s => parseFloat(s[0]) || 0)), base = T("last", fmtSets(last, ex)), step = +P.step || 2;
        if (ex.bw) hint = base + (allTop ? T("hBWtop") : T("hBW"));
        else if (allTop && kg && P.max && kg + step > P.max) hint = base + T("hMax");
        else if (allTop && kg && P.small) hint = base + T("hSmall", kg + step);
        else if (allTop && kg) hint = base + T("hUp", kg + step);
        else hint = base + T("hSame"); }
      let sets = "";
      for (let s = 0; s < nSets; s++) { const v = (logs[ex.id] || [])[s] || ["", ""], isPR = prev != null && score(ex, v) > prev + 1e-9;
        sets += `<div class="set"><span class="sl">${T("set", s+1)}</span>` + (ex.bw ? "" : `<input inputmode="decimal" id="log-${ex.id}-${s}-kg" data-ex="${ex.id}" data-s="${s}" data-f="0" value="${esc(v[0])}" aria-label="${esc(ex.name)} ${T("set", s+1)} kg"><span class="u">kg ×</span>`) +
          `<input inputmode="numeric" id="log-${ex.id}-${s}-r" data-ex="${ex.id}" data-s="${s}" data-f="1" value="${esc(v[1])}" aria-label="${esc(ex.name)} ${T("set", s+1)} ${ex.unit === "sec" ? T("sec") : T("reps")}"><span class="u">${ex.unit === "sec" ? T("sec") : T("reps")}</span><span class="prchip"${isPR ? "" : " hidden"}>${T("newPR")}</span></div>`; }
      const rs = parseInt(ex.rest, 10) || 60;
      h += `<div class="ex"><div class="ex-h"><b>${esc(ex.name)}</b><span>${nSets} × ${esc(ex.reps)} · ${T("restWord")} ${esc(ex.rest)}</span></div>${ex.cue ? `<div class="cue">${esc(ex.cue)}</div>` : ""}<div class="hint">${hint}</div>${sets}
        <button class="btn ghost small" type="button" data-rest="${rs}" data-label="${esc(ex.name)}">${T("startRest", rs)}</button></div>`;
    });
    h += taskHTML({ id: "wo-done", t: T("woDone"), n: T("woDoneN") }, !!done["wo-done"], `<span class="qtag">★ +${XP.workout}</span>`);
  }
  body.innerHTML = h; if (keep) body.scrollTop = top;
}
function renderDaySheet(key, keep) {
  const d = keyToDate(key), body = $("shBody"), top = keep ? body.scrollTop : 0, done = store.days[key] || {}, ids = itemsFor(d);
  const st = { n: ids.filter(id => done[id]).length, total: ids.length }, isToday = key === dkey(routineDate());
  $("shHead").innerHTML = sheetHead("cal", d.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" }),
    isRest(d) ? T("restSub") : `${T("of", st.n, st.total)} · ${Math.round(100*st.n/(st.total||1))}%${isToday ? " · " + T("todayTag") : ""}`, st, "--green");
  $("shClose").onclick = closeSheet;
  let h = `<div class="note">${isToday ? T("dayToday") : T("dayFix")}</div><div class="set-group">${restRow(d).replace(/class="rest-row/g, 'class="rest-row in-sheet')}</div>`;
  const W = WORKOUTS[d.getDay()];
  BLOCKS.forEach(b => {
    const items = b.items.filter(i => shown(i, d)); if (!items.length && !(W && W.after === b.id)) return;
    h += `<h3 class="grp">${esc(b.title)}</h3>`;
    items.forEach(i => { if (i.dyn) i = { ...i, ...FOCUS[d.getDay()] }; h += taskHTML(i, !!done[i.id], i.key ? `<span class="qtag">★</span>` : "", key); });
    if (W && W.after === b.id) h += taskHTML({ id: "wo-done", t: T("workoutOf", W.name), n: "" }, !!done["wo-done"], `<span class="qtag">★</span>`);
  });
  body.innerHTML = h; if (keep) body.scrollTop = top;
}
/* ================= Quick tick ================= */
// One plain list of every habit due now (sections whose time has started, missed ones included), for people who just
// want to tick and go. Opened from the "Quick tick" link on Today or the home-screen shortcut (?open=quick).
// Ticks here are the same ticks as in the sections: same XP, combo, golden habit, celebrations and Undo.
let qtAll = false; // "Show later habits too" for this visit
function quickGroups(d, all) {
  const mins = nowMins(), out = [];
  const started = n => all || n.from == null || mins >= n.from;
  nodesFor(d).forEach(n => {
    if (n.kind === "block") { const items = n.b.items.filter(i => shown(i, d)); if (!items.length) return;
      out.push({ n, items, later: !started(n) }); }
    else if (n.kind === "workout" && !restedNode(n, d)) out.push({ n, items: [{ id: "wo-done", t: T("workoutOf", n.W.name) }], later: !started(n) });
  });
  return out;
}
function renderQuick(keep) {
  const d = routineDate(), today = dkey(d), done = store.days[today] || {}, body = $("shBody"), top = keep ? body.scrollTop : 0;
  const groups = quickGroups(d), now = groups.filter(g => !g.later), later = groups.filter(g => g.later);
  const shownG = qtAll ? groups : now, ids = shownG.flatMap(g => g.items.map(i => i.id)), st = { n: ids.filter(id => done[id]).length, total: ids.length };
  const laterN = later.reduce((s, g) => s + g.items.filter(i => !done[i.id]).length, 0);
  $("shHead").innerHTML = sheetHead("check", T("qtTitle"), st.total ? (st.n === st.total ? T("qtAllDone") : T("qtLeft", st.total - st.n)) : T("qtNone"), st.total ? st : null, st.total && st.n === st.total ? "--gold" : "--green");
  $("shClose").onclick = closeSheet;
  let h = "";
  shownG.forEach(g => { const n = g.items.filter(i => done[i.id]).length;
    h += `<h3 class="grp qt-grp"><span>${esc(g.n.title)}</span><small>${g.later && g.n.from != null ? T("startsAt", fmtClock(g.n.from)) : T("of", n, g.items.length)}</small></h3>`;
    g.items.forEach(i => { if (i.dyn) i = { ...i, ...FOCUS[d.getDay()] };
      const tag = i.id === "wo-done" ? `<span class="qtag">★</span>` : i.key ? `<span class="qtag">★</span>` : "";
      h += taskHTML({ ...i, n: "" }, !!done[i.id], tag, today); }); });
  if (!shownG.length) h += `<div class="qt-empty"><div class="mascot happy" aria-hidden="true">${mascotSVG()}</div><p>${laterN ? T("qtNoneNow") : T("qtNothing")}</p></div>`;
  if (!qtAll && laterN) h += `<button class="btn ghost small qt-more" type="button" data-qt-more>${T("qtLater", laterN)}</button>`;
  h += `<button class="linkish qt-path" type="button" data-qt-path>${T("qtPath")}</button>`;
  body.innerHTML = h; if (keep) body.scrollTop = top;
}
$("shBody").addEventListener("click", e => {
  if (sheetId !== "quick") return;
  if (e.target.closest("[data-qt-more]")) { qtAll = true; renderSheet(true); return; }
  if (e.target.closest("[data-qt-path]")) closeSheet();
});
function tickAll() {
  const d = routineDate(), today = dkey(d), node = nodesFor(d).find(n => n.id === sheetId); if (!node || node.kind !== "block") return;
  const done = (store.days[today] ||= {}); let xp = 0;
  const ticked = [];
  node.b.items.forEach(i => { if (shown(i, d) && !done[i.id]) { done[i.id] = true; ticked.push(i.id); xp += xpFor(i.id, d); } });
  comboReset(); save(); sfx("ding"); buzz([15, 40, 15]); floatXP(innerWidth / 2 - 40, innerHeight / 2, `+${xp} XP`); jump($("mascot"));
  const gId = goldId(d); if (gId && ticked.includes(gId)) goldHit(xpFor(gId, d));
  const tb = document.querySelector("#shBody .tickall"); if (tb) flyXP(tb.getBoundingClientRect());
  refresh(true);
  // One mis-tap shouldn't tick a whole section for good: offer Undo for a few seconds.
  offerUndo(T("tickedAll", ticked.length), () => {
    const day = store.days[today]; if (!day) return; ticked.forEach(id => { delete day[id]; }); save(); sfx("undo"); lastS = null; prevCleared = null; refresh(true); });
}

/* ================= Start date ================= */
// The day someone started with Tunas. Days before it were never theirs to miss, so week summaries, habit stats and
// tips start counting from here. Saved as store.since ("YYYY-MM-DD") when the welcome finishes. Older data without it
// (or a backup from before) uses the earliest day with a tick or a rest day, else today. A tick fixed on an earlier day
// in History moves it back.
const isDayKey = k => typeof k === "string" && /^\d{4}-\d\d-\d\d$/.test(k);
function sinceDay() {
  const today = dkey(routineDate()); let f = isDayKey(store.since) && store.since <= today ? store.since : today;
  for (const k in store.days) if (k < f && isDayKey(k) && Object.values(store.days[k] || {}).some(Boolean)) f = k;
  for (const k in store.rest) if (k < f && isDayKey(k) && store.rest[k]) f = k;
  if (store.since !== f) { store.since = f; save(); }
  return f;
}
const ticksSince = () => Object.values(store.days).reduce((n, dn) => n + Object.values(dn || {}).filter(v => v === true).length, 0);
function sinceHTML() {
  const k = sinceDay(), d = keyToDate(k), n = Math.max(1, dayNum(routineDate()) - dayNum(d) + 1);
  return `<p class="since">${I.sprout || ""}<span>${T("sinceLine", d.toLocaleDateString(locale(), { day: "numeric", month: "short", year: "numeric" }), n, ticksSince())}</span></p>`;
}

/* ================= Per-habit stats ================= */
// Press and hold a habit (or tap it in Progress) to see how that one habit is going: last 30 days and its own streak.
const habitById = id => { for (const b of BLOCKS) { const i = b.items.find(x => x.id === id); if (i) return { i, b }; } return null; };
function habitStats(it) {
  const d0 = routineDate(), today = dkey(d0), start = sinceDay(); // days before you started using Tunas don't count as missed
  const stat = d => { const k = dkey(d); if (k < start || !shown(it, d)) return "off"; if ((store.days[k] || {})[it.id]) return "done";
    return k === today ? "today" : isRest(d) ? "rest" : "miss"; };
  const days = []; for (let n = 29; n >= 0; n--) { const d = new Date(d0); d.setDate(d.getDate() - n); days.push({ k: dkey(d), d, s: stat(d) }); }
  const done = days.filter(x => x.s === "done").length, due = done + days.filter(x => x.s === "miss").length;
  // Days it isn't on the list, rest days and today (still to do) don't break the streak.
  let streak = 0; const x = new Date(d0);
  for (let g = 0; g < 3650; g++) { const s = stat(x); if (s === "done") streak++; else if (s === "miss") break; if (dkey(x) <= start) break; x.setDate(x.getDate() - 1); }
  // past is the longest run that has already ended (see Personal records).
  let best = 0, run = 0, past = 0; const c = keyToDate(start);
  for (let g = 0; g < 3650 && dkey(c) <= today; g++) { const s = stat(c); if (s === "done") best = Math.max(best, ++run); else if (s === "miss") { past = Math.max(past, run); run = 0; } c.setDate(c.getDate() + 1); }
  return { days, done, due, pct: due ? Math.round(100 * done / due) : null, streak, best, past };
}
/* ---- Habit mastery ----
   Every day a habit is ticked counts toward its medal: Bronze at 7, Silver at 30, Gold at 100 (all time, not in a row,
   so a missed day never takes one away). Medals show on the habit's row in Progress and on its page. They give no XP;
   they're there to see how far a habit has come. Saved as store.mastery = { id: highest tier celebrated }, so each
   medal celebrates once. The first time it runs (older data) it fills in quietly instead of celebrating a pile at once. */
const MASTERY = [7, 30, 100];
const habitTicks = id => Object.values(store.days).reduce((n, dn) => n + (dn && dn[id] === true ? 1 : 0), 0);
const tierOf = n => MASTERY.filter(x => n >= x).length; // 0 = none yet, 1 bronze, 2 silver, 3 gold
const MEDAL_C = ["", "#d08a4c", "#aab4c0", "#ffc21a"], MEDAL_D = ["", "#8a5326", "#6b7684", "#b98200"];
const medalSVG = t => `<svg class="medal-ico t${t}" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h4l2 6H9zM13 2h4l-2 6h-4z" fill="${MEDAL_D[t]}"/><circle cx="12" cy="15" r="7" fill="${MEDAL_C[t]}" stroke="${MEDAL_D[t]}" stroke-width="2"/><path d="M12 11.3l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z" fill="#fff" opacity=".9"/></svg>`;
function masteryState() {
  const m = store.mastery && typeof store.mastery === "object" && !Array.isArray(store.mastery) ? store.mastery : null;
  if (!m) return null;
  Object.keys(m).forEach(k => { const v = Math.round(+m[k]); if (!(v >= 1 && v <= 3)) delete m[k]; else m[k] = v; });
  return m;
}
// One big medal moment per tier a day: the first Bronze (or Silver, or Gold) reached today gets the full celebration, and
// more medals of that tier the same day arrive as a short toast instead. A player who started all their habits together
// reaches 7 days on all of them at once, and a dozen full-screen pop-ups in one evening made each medal mean less.
// Each new toast replaces the last one, counting today's medals, so they never stack up. Kept in memory only: after a
// reload the next medal simply celebrates in full again.
let mastShown = { day: "", tiers: [], n: {} }, mastToastEl = null;
function checkMastery(live) {
  const habits = BLOCKS.flatMap(b => b.items), m = masteryState(), up = [];
  if (!m) { store.mastery = {}; habits.forEach(i => { const t = tierOf(habitTicks(i.id)); if (t) store.mastery[i.id] = t; }); save(); return; }
  habits.forEach(i => { const t = tierOf(habitTicks(i.id)); if (t > (m[i.id] || 0)) { m[i.id] = t; up.push({ i, t }); } });
  if (!up.length) return; save();
  if (!live) return;
  const d = routineDate(), day = dkey(d), top = up.sort((a, b) => b.t - a.t)[0];
  if (mastShown.day !== day) mastShown = { day, tiers: [], n: {} };
  up.forEach(u => { mastShown.n[u.t] = (mastShown.n[u.t] || 0) + 1; });
  if (up.every(u => mastShown.tiers.includes(u.t))) {
    if (mastToastEl) { mastToastEl.dataset.gone = 1; clearTimeout(mastToastEl._out); mastToastEl.remove(); }
    mastToastEl = toast(T("mastToast", T("mastTier")[top.t], up.map(u => esc(itemTitle(u.i, d))).join(", "), mastShown.n[top.t]), medalSVG(top.t), 3500);
    sfx("ding"); buzz(15); return;
  }
  up.forEach(u => { if (!mastShown.tiers.includes(u.t)) mastShown.tiers.push(u.t); });
  queueCele({ title: T("mastTitle", T("mastTier")[top.t]), sub: up.map(u => T("mastSub", esc(itemTitle(u.i, d)), MASTERY[u.t - 1])).join("<br>"), color: "green", sound: "level",
    art: `<div class="mast-art">${medalSVG(top.t)}</div>`, tiles: [] });
}
function masteryHTML(i) {
  const n = habitTicks(i.id), t = tierOf(n), next = MASTERY[t];
  const line = next ? T("mastNext", next - n, T("mastTier")[t + 1]) : T("mastMax");
  return `<div class="mast${t ? "" : " none"}">${medalSVG(Math.max(1, t))}<div class="mast-t"><b>${t ? T("mastName", T("mastTier")[t]) : T("mastNone")} · ${T("mastTicks", n)}</b>
    ${next ? `<span class="bar"><i style="${fillPct(100 * n / next)}"></i></span>` : ""}<span>${line}</span></div></div>`;
}
// Medal shelf (Me → Medal shelf): every habit's medal on one page, with how many more days each one needs for its next
// medal, closest first, so the next medal is always in sight. Tapping a habit opens its page. It reads the same tick
// counts as the medals themselves, so nothing new is saved and old data shows its medals straight away.
function medalRows() {
  const d = routineDate();
  return BLOCKS.flatMap(b => b.items).map(i => { const n = habitTicks(i.id), t = tierOf(n), next = MASTERY[t];
    return { i, n, t, next, left: next ? next - n : 0, title: itemTitle(i, d) }; })
    .sort((a, b) => (!a.next - !b.next) || a.left - b.left || b.n - a.n);
}
function medalShelfHTML() {
  const rows = medalRows(), fl = flamesHTML(lastS || computeAll()); if (!rows.length) return `${fl}<div class="note">${T("shelfEmpty")}</div>`;
  const cnt = [0, 0, 0, 0]; rows.forEach(r => cnt[r.t]++);
  const top = rows[0].next ? rows[0] : null, tier = t => T("mastTier")[t];
  const pod = [3, 2, 1, 0].map(t => `<div class="shelf-pod${cnt[t] ? "" : " zero"}">${medalSVG(Math.max(1, t)).replace('class="medal-ico', `class="medal-ico${t ? "" : " gh"}`)}<b>${cnt[t]}</b><span>${t ? tier(t) : T("shelfNotYet")}</span></div>`).join("");
  const next = top ? `<div class="shelf-next"><div class="shelf-next-ico">${medalSVG(top.t + 1)}</div><div class="mast-t"><small>${T("shelfNextH")}</small><b>${esc(top.title)}</b>
      <span class="bar" aria-hidden="true"><i style="${fillPct(100 * top.n / top.next)}"></i></span><span>${T("shelfLeft", top.left, tier(top.t + 1))}</span></div></div>`
    : `<div class="shelf-next gold"><div class="shelf-next-ico">${medalSVG(3)}</div><div class="mast-t"><b>${T("shelfAllGold")}</b></div></div>`;
  const list = rows.map(r => { const line = r.next ? T("shelfLeft", r.left, tier(r.t + 1)) : `${tier(3)} · ${T("mastTicks", r.n)}`;
    return `<button class="hs-row shelf-row${r.t ? "" : " none"}" type="button" data-habit="${esc(r.i.id)}" aria-label="${esc(r.title)}: ${r.t ? T("mastName", tier(r.t)) : T("mastNone")}, ${line}">
      ${medalSVG(Math.max(1, r.t))}<span class="hs-t"><b>${esc(r.title)}</b>${r.next ? `<span class="bar" aria-hidden="true"><i style="${fillPct(100 * r.n / r.next)}"></i></span>` : ""}<small aria-hidden="true">${line}</small></span>
      ${r.next ? `<span class="shelf-to" aria-hidden="true">${medalSVG(r.t + 1)}<b>${r.left}</b></span>` : ""}</button>`; }).join("");
  return `${fl}<div class="card hist shelf-card"><div class="shelf-pods">${pod}</div>${next}</div>
    <div class="card hist hs-list">${list}</div><p class="shelf-how">${T("shelfHow")}</p>`;
}
/* ---- Streak milestones ----
   A streak that reaches 7, 30, 100 or 365 days earns a flame to keep: a celebration on the day it's reached and a flame
   on the Medal shelf with that date. Recognition only, no XP. A flame is never taken away: not when the streak ends later,
   not when a day is unticked. Reaching the same number again in a later streak doesn't celebrate twice.
   Saved as store.flames = { "7": "YYYY-MM-DD", ... }; backups carry it with the rest of store. Old data (no flames yet)
   quietly gets the flames its best streak already reached, with "" for the date, so nothing pops up in a burst. */
const FLAME_MS = [7, 30, 100, 365];
const FLAME_C = { 7: ["#ff9600", "#c96f00"], 30: ["#ff4b4b", "#c42b2b"], 100: ["#1cb0f6", "#1180b8"], 365: ["#a560e8", "#7437b0"] };
// Runs while saved data loads, before FLAME_MS is set, so it lists the numbers itself.
function flamesState() {
  const f = store.flames; if (f == null) return;
  if (!f || typeof f !== "object" || Array.isArray(f)) { delete store.flames; return; }
  Object.keys(f).forEach(k => { if (!["7", "30", "100", "365"].includes(k) || typeof f[k] !== "string" || (f[k] && !/^\d{4}-\d\d-\d\d$/.test(f[k]))) delete f[k]; });
}
const flameSVG = (m, on) => { const [c, dk] = FLAME_C[m];
  return `<svg class="flame-ico${on ? "" : " off"}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5c1.2 4.4 5.8 6.2 5.8 12.1a5.8 5.8 0 0 1-11.6 0c0-2.9 1.4-4.7 2.9-5.8.2 2.1 1.1 3.3 2.3 3.8C11 7.9 11.3 4.6 12 1.5z" fill="${c}" stroke="${dk}" stroke-width="1.3" stroke-linejoin="round"/>
    <circle cx="12" cy="14.6" r="4.3" fill="#fff" opacity=".92"/><text x="12" y="${m > 99 ? 16.1 : 16.5}" text-anchor="middle" font-size="${m > 99 ? 4.1 : 5.4}" font-weight="900" font-family="system-ui,sans-serif" fill="${dk}">${m}</text></svg>`; };
// Called on every refresh: a flame for each milestone the best streak (which includes the streak going now) has reached.
function checkFlames(S) {
  const seed = store.flames == null, f = (store.flames ||= {});
  const fresh = FLAME_MS.filter(m => S.bestStreak >= m && f[m] == null);
  if (!fresh.length) { if (seed) save(); return; }
  const today = dkey(routineDate()); fresh.forEach(m => { f[m] = seed ? "" : today; }); save();
  if (seed) return;
  const m = fresh[fresh.length - 1], next = FLAME_MS.find(x => x > m);
  queueCele({ title: T("flameTitle", m), sub: T("flameSub", m), color: "orange", sound: "level",
    art: `<div class="mast-art flame-art">${flameSVG(m, true)}</div>`,
    extra: `<p class="lv-next-c">${next ? T("flameNext", next) : T("flameAll")}</p>`, tiles: [] });
}
// Medal shelf: the four flames, lit ones with the day they were earned, the next one with how many days are left.
function flamesHTML(S) {
  const f = store.flames || {}, next = FLAME_MS.find(m => f[m] == null), fmt = { day: "numeric", month: "short", year: "numeric" };
  const pods = FLAME_MS.map(m => { const on = f[m] != null, when = on && f[m] ? keyToDate(f[m]).toLocaleDateString(locale(), fmt) : "";
    const line = on ? (when || T("flameKept")) : m === next ? T("flameToGo", Math.max(1, m - S.streak)) : T("flameLocked");
    return `<div class="shelf-pod flame-pod${on ? "" : " zero"}" role="img" aria-label="${esc(T("flameName", m))}: ${esc(line)}">${flameSVG(m, on)}<b>${T("flameDays", m)}</b><span>${line}</span></div>`; }).join("");
  const sub = !next ? T("flameAll") : S.streak ? T("flameNow", S.streak, next - S.streak, next) : T("flameStart", next);
  return `<div class="card hist shelf-card flames-card"><div class="ws-h"><b>${T("flamesH")}</b></div><div class="shelf-pods">${pods}</div><p class="flames-sub">${sub}</p></div>`;
}
/* ---- Personal records ----
   Progress has a Personal records card: the best streak, the week with the most habits ticked (Monday to Sunday), the
   best XP day, and each habit's longest run and total days. When one is beaten, a small "New record!" toast says so.
   Records give no XP and nothing can be lost: they are worked out from the days already saved, so old data shows its
   records straight away, and a missed day never takes one away.
   When a toast fires: a streak or a habit's run on the day it passes the longest run that already ended (that run had to
   be REC_RUN days or more, so a new player's first runs, which grow every day, don't toast daily); the best day once a
   day, after REC_DAYS earlier days with XP; the best week once a week, after REC_WEEKS earlier weeks.
   Saved as store.recs = { streak: n, run: { habitId: n }, xp: "YYYY-MM-DD", week: "YYYY-MM-DD" }: what was already
   toasted, so unticking and ticking again never repeats one. Backups carry it with the rest of store. */
const REC_RUN = 2, REC_DAYS = 3, REC_WEEKS = 2, REC_LIST = 3;
function recsState() {
  const r = store.recs && typeof store.recs === "object" && !Array.isArray(store.recs) ? store.recs : {}, day = /^\d{4}-\d\d-\d\d$/;
  const out = { streak: Math.max(0, Math.round(+r.streak) || 0), run: {} };
  if (r.run && typeof r.run === "object" && !Array.isArray(r.run)) Object.keys(r.run).forEach(id => { const n = Math.round(+r.run[id]); if (n > 0) out.run[id] = n; });
  if (day.test(r.xp)) out.xp = r.xp; if (day.test(r.week)) out.week = r.week;
  store.recs = out; return out;
}
// Each habit's longest run and total days, longest run first.
const recRows = () => { const d = routineDate();
  return BLOCKS.flatMap(b => b.items).map(i => { const s = habitStats(i); return { i, s, best: s.best, total: habitTicks(i.id), title: itemTitle(i, d) }; })
    .filter(r => r.total).sort((a, b) => b.best - a.best || b.total - a.total); };
function checkRecords(S, live) {
  const r = recsState(), d = routineDate(), today = dkey(d), wk = wkey(d), out = [], runs = [];
  if (S.runNow > r.streak && S.runNow === S.pastStreak + 1 && S.pastStreak >= REC_RUN) out.push(T("recTStreak", S.runNow));
  r.streak = Math.max(r.streak, S.runNow);
  if (S.weekNow > S.prevWeek && S.weeksBefore >= REC_WEEKS && r.week !== wk) { r.week = wk; out.push(T("recTWeek", S.weekNow)); }
  if (S.todayXP > S.prevDayXP && S.xpDays >= REC_DAYS && r.xp !== today) { r.xp = today; out.push(T("recTDay", S.todayXP)); }
  BLOCKS.flatMap(b => b.items).forEach(i => { const s = habitStats(i), was = r.run[i.id] || 0;
    if (s.streak > was && s.streak === s.past + 1 && s.past >= REC_RUN) runs.push(T("recTRun", esc(itemTitle(i, d)), s.streak));
    if (s.streak > was) r.run[i.id] = s.streak; });
  Object.keys(r.run).forEach(id => { if (!habitById(id)) delete r.run[id]; });
  if (runs.length > 2) runs.splice(2, runs.length, T("recTMore", runs.length - 2));
  out.push(...runs);
  if (JSON.stringify(r) !== JSON.stringify(recsLast)) { recsLast = JSON.parse(JSON.stringify(r)); save(); }
  if (!live || !out.length) return;
  // One record toast at a time: a new one replaces the last and counts today's records, so ticking habit after habit
  // the day they all beat an old run never stacks a pile of toasts. Kept in memory only.
  if (recShown.day !== today) recShown = { day: today, n: 0 };
  recShown.n += out.length;
  if (recToastEl) { recToastEl.dataset.gone = 1; clearTimeout(recToastEl._out); recToastEl.remove(); }
  recToastEl = toast(recShown.n > out.length ? T("recToastN", out.join(" · "), recShown.n) : T("recToast", out.join(" · ")), "trophy", 4000);
  sfx("ding"); buzz([10, 40, 14]);
}
let recsLast = null, recShown = { day: "", n: 0 }, recToastEl = null;
function recordsHTML(S) {
  const rows = recRows(); if (!rows.length) return `<div class="card hist rec-card"><div class="ws-h"><b>${T("recTitle")}</b></div><p class="ws-line">${T("recEmpty")}</p></div>`;
  const f = { day: "numeric", month: "short" }, fy = { day: "numeric", month: "short", year: "numeric" };
  const tiles = [{ k: T("recStreak"), v: S.bestStreak, i: "flame", c: "--orange" }, { k: T("recWeek"), v: S.bestWeek.n, i: "check", c: "--green" }, { k: T("recDay"), v: `+${S.bestDay.xp}`, i: "bolt", c: "--gold" }];
  const lines = [];
  if (S.bestWeek.k) { const a = keyToDate(S.bestWeek.k), b = new Date(a); b.setDate(b.getDate() + 6);
    lines.push(T("recWeekLine", `${a.toLocaleDateString(locale(), f)} – ${b.toLocaleDateString(locale(), fy)}`, S.bestWeek.n)); }
  if (S.bestDay.k) lines.push(T("recDayLine", keyToDate(S.bestDay.k).toLocaleDateString(locale(), fy), S.bestDay.xp));
  const row = r => `<button class="hs-row rec-row" type="button" data-habit="${esc(r.i.id)}" aria-label="${esc(r.title)}: ${T("recRowA", r.best, r.total)}">
      <span class="hs-t"><b>${esc(r.title)}</b><small>${T("recRow", r.total)}</small></span><span class="rec-run" aria-hidden="true">${I.flame}${r.best}</span></button>`;
  const more = rows.slice(REC_LIST);
  return `<div class="card hist rec-card"><div class="ws-h"><b>${T("recTitle")}</b><span>${T("recSub")}</span></div>
    <div class="tiles">${tiles.map(t => `<div class="tile" style="--c:var(${t.c})"><small>${t.k}</small><b>${I[t.i]}${t.v}</b></div>`).join("")}</div>
    ${lines.map(l => `<p class="ws-line">${l}</p>`).join("")}
    <div class="rec-h"><b>${T("recHabits")}</b></div>${rows.slice(0, REC_LIST).map(row).join("")}
    ${more.length ? `<details class="rec-more"><summary>${T("recAll", more.length)}</summary>${more.map(row).join("")}</details>` : ""}
    <p class="shelf-how">${T("recHow")}</p></div>`;
}
function renderHabitSheet(id, keep) {
  const h0 = habitById(id); if (!h0) { closeSheet(); return; }
  const { i, b } = h0, d = routineDate(), body = $("shBody"), top = keep ? body.scrollTop : 0, s = habitStats(i), title = itemTitle(i, d);
  $("shHead").innerHTML = sheetHead(b.icon, esc(title), `${esc(b.title)} · ${isPausedNow(i.id) ? T("hpTag") : T("hsLast30")}`, null, "--green");
  $("shClose").onclick = closeSheet;
  if (!store.seen.habitHold) { store.seen.habitHold = 1; save(); }
  const tiles = [{ k: T("hsPct"), v: s.pct == null ? "–" : `${s.pct}%`, i: "", c: "--green" }, { k: T("tStreak"), v: s.streak, i: "flame", c: "--orange" }, { k: T("hsBest"), v: s.best, i: "trophy", c: "--gold" }];
  const fmt = { weekday: "short", day: "numeric", month: "short" };
  const cells = s.days.map(x => `<i class="hs-c ${x.s}${x.s === "done" && noteOf(x.k, i.id) ? " nt" : ""}" title="${esc(x.d.toLocaleDateString(locale(), fmt))}: ${T("hsState")[x.s]}"></i>`).join("");
  const today = dkey(d), tickedToday = !!(store.days[today] || {})[i.id];
  const noteBox = tickedToday ? `<label class="hn-box"><span class="hn-l">${I.pencil}${T("noteToday")}</span>
      <input class="field hn-in" type="text" data-note="${esc(i.id)}" maxlength="${NOTE_MAX}" enterkeyhint="done" autocomplete="off" value="${esc(noteOf(today, i.id))}" placeholder="${esc(T("notePh"))}"></label>`
    : shown(i, d) ? `<p class="hn-hint">${I.pencil}${T("noteHint")}</p>` : "";
  const notes = s.days.filter(x => x.s === "done" && x.k !== today && noteOf(x.k, i.id)).reverse()
    .map(x => `<li><small>${esc(x.d.toLocaleDateString(locale(), fmt))}</small><span>${esc(noteOf(x.k, i.id))}</span></li>`).join("");
  // Pause card (see Habit pause): resume when paused, else a quiet pause button, with a kind note when it's been hard lately.
  const since = pausedSince(i.id), dFmt = k => keyToDate(k).toLocaleDateString(locale(), { day: "numeric", month: "short" });
  const pauseBox = since ? `<div class="card hp-card on"><div class="hp-ico">${I.pause}</div><div class="hp-t"><b>${since > today ? T("hpSoon") : T("hpSince", dFmt(since))}</b><span>${T("hpKept")}</span></div>
      <button class="btn small" type="button" data-resume="${esc(i.id)}">${I.play}${T("hpResume")}</button></div>`
    : activeHabits() <= 1 ? `<div class="card hp-card"><p class="hp-help">${T("hpLast")}</p></div>`
    : `<div class="card hp-card">${pauseHint(i, s) ? `<p class="hp-hint">${T("hpHint", s.pct)}</p>` : `<p class="hp-help">${T("hpHelp")}</p>`}
      <button class="btn ghost small" type="button" data-pause="${esc(i.id)}">${I.pause}${T(dayStarted(today) ? "hpBtnTmr" : "hpBtn")}</button></div>`;
  body.innerHTML = `<div class="card hist hs">
      <div class="tiles">${tiles.map(t => `<div class="tile" style="--c:var(${t.c})"><small>${t.k}</small><b>${t.i ? I[t.i] : ""}${t.v}</b></div>`).join("")}</div>
      <p class="ws-line">${s.due ? T("hsLine", s.done, s.due) : T("hsNew")}</p>
      ${noteBox}
      ${masteryHTML(i)}
      <div class="hs-grid" role="img" aria-label="${esc(T("hsGridLabel", s.done, s.due))}">${cells}</div>
      <div class="h-foot"><span><i class="lg hs-done"></i>${T("hsState").done}</span><span><i class="lg hs-miss"></i>${T("hsState").miss}</span><span><i class="lg rest"></i>${T("lgRest")}</span><span><i class="lg hs-off"></i>${T("hsState").off}</span>${notes ? `<span><i class="lg hs-done nt"></i>${T("noteLg")}</span>` : ""}</div>
      ${notes ? `<div class="hn-list"><b>${T("notesTitle")}</b><ul>${notes}</ul></div>` : ""}
    </div>${shown(i, d) || pausedSince(i.id) ? "" : `<div class="note">${T("hsNotToday")}</div>`}${pauseBox}`;
  if (keep) body.scrollTop = top;
}
// "Habit by habit" list at the bottom of Progress: every button opens that habit's stats.
// A paused habit shows a Paused tag instead of its streak. One habit that has been hard lately can get a gentle tip that
// pausing is okay (see Habit pause); "Not now" hides the tip for 30 days.
const PAUSE_TIP_SNOOZE = 30;
function habitListHTML() {
  const d = routineDate(); let tip = null;
  const rows = BLOCKS.flatMap(b => b.items).map(i => { const s = habitStats(i), t = itemTitle(i, d), mt = tierOf(habitTicks(i.id)), pz = isPausedNow(i.id);
    if (!tip && !pz && pauseHint(i, s)) tip = { i, t };
    return `<button class="hs-row${pz ? " paused" : ""}" type="button" data-habit="${esc(i.id)}" aria-label="${esc(t)}: ${pz ? T("hpTag") + ", " : ""}${s.pct == null ? T("hsNone") : s.pct + "%"}, ${T("streakDays", s.streak)}${mt ? ", " + T("mastName", T("mastTier")[mt]) : ""}">
      <span class="hs-t"><b>${mt ? medalSVG(mt) : ""}${esc(t)}</b><span class="bar green" aria-hidden="true"><i style="${fillPct(s.pct || 0)}"></i></span></span>
      <span class="hs-n" aria-hidden="true">${s.pct == null ? "–" : s.pct + "%"}</span>${pz ? `<span class="hs-pz" aria-hidden="true">${I.pause}${T("hpTag")}</span>` : `<span class="hs-fl${s.streak ? "" : " off"}" aria-hidden="true">${I.flame}${s.streak}</span>`}</button>`; }).join("");
  const snoozed = +store.seen.pauseTip > 0 && dayNum(d) - store.seen.pauseTip < PAUSE_TIP_SNOOZE;
  const tipHTML = tip && !snoozed ? `<div class="hp-tip"><p>${T("hpTip", esc(tip.t))}</p><div class="hp-tip-b"><button class="btn small" type="button" data-habit="${esc(tip.i.id)}">${T("hpTipSee")}</button>
      <button class="btn ghost small" type="button" data-pausetip="no">${T("hpTipNo")}</button></div></div>` : "";
  return rows ? `<div class="card hist hs-list"><div class="ws-h"><b>${T("hsListTitle")}</b><span>${T("hsLast30")}</span></div>${tipHTML}${rows}</div>` : "";
}
$("shBody").addEventListener("click", e => { const r = e.target.closest("[data-habit]"); if (r) { audio(); openSheet("habit:" + r.dataset.habit); } });
// Habit pause buttons on a habit's page, and "Not now" on the pause tip in Progress.
$("shBody").addEventListener("click", e => {
  const p = e.target.closest("[data-pause],[data-resume],[data-pausetip]"); if (!p) return; audio();
  if (p.dataset.pausetip) { store.seen.pauseTip = dayNum(routineDate()); save(); p.closest(".hp-tip").remove(); return; }
  const id = p.dataset.pause || p.dataset.resume, h = habitById(id); if (!h) return;
  const t = esc(itemTitle(h.i, routineDate()));
  if (p.dataset.pause) { if (activeHabits() <= 1 || !pauseHabit(id)) return; sfx("pop"); buzz(10); toast(T(pausedSince(id) > dkey(routineDate()) ? "hpToastTmr" : "hpToast", t), "pause", 3500); }
  else { if (!resumeHabit(id)) return; sfx("ding"); buzz(15); toast(T("hpBackToast", t), "play", 3500); }
  refresh(); const f = $("shBody").querySelector("[data-pause],[data-resume]"); if (f) f.focus();
});
// Press and hold a habit in a section or day sheet. A right-click / long-press menu does the same.
let holdT = null, holdXY = null, holdFired = 0;
const holdable = t => t && sheetId && sheetId !== "weekly" && !sheetId.startsWith("habit:") && habitById(t.dataset.task);
function openHabit(id) { holdFired = Date.now(); clearTimeout(holdT); holdT = null; buzz(15); openSheet("habit:" + id); }
$("shBody").addEventListener("pointerdown", e => {
  const t = e.target.closest("[data-task]"); if (!holdable(t) || (e.pointerType === "mouse" && e.button !== 0)) return;
  holdXY = [e.clientX, e.clientY]; clearTimeout(holdT); holdT = setTimeout(() => openHabit(t.dataset.task), 550);
});
const holdCancel = () => { clearTimeout(holdT); holdT = null; };
["pointerup", "pointercancel", "pointerleave"].forEach(ev => $("shBody").addEventListener(ev, holdCancel));
$("shBody").addEventListener("pointermove", e => { if (holdT && holdXY && Math.hypot(e.clientX - holdXY[0], e.clientY - holdXY[1]) > 10) holdCancel(); });
$("shBody").addEventListener("scroll", holdCancel, { passive: true });
$("shBody").addEventListener("contextmenu", e => { const t = e.target.closest("[data-task]"); if (!holdable(t)) return; e.preventDefault(); if (Date.now() - holdFired > 1000) openHabit(t.dataset.task); });
// The finger lifting after a hold must not also tick the habit.
$("shBody").addEventListener("click", e => { if (Date.now() - holdFired < 800) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);

const countItem = id => { for (const b of BLOCKS) { const i = b.items.find(x => x.id === id); if (i) return i.goal ? i : null; } return null; };
// +1 or −1 on a count habit that isn't finished by this tap. −1 on a finished one unticks it.
function countStep(id, step, el) {
  const ci = countItem(id); if (!ci || !sheetId) return;
  const dayKey = sheetId.startsWith("day:") ? sheetId.slice(4) : dkey(routineDate()), day = (store.days[dayKey] ||= {}), cBox = (store.counts[dayKey] ||= {});
  const wasDone = day[id], wasN = cBox[id], n = Math.max(0, countOf(ci, dayKey, !!wasDone) + step);
  if (wasDone) day[id] = false;
  if (n) cBox[id] = n; else delete cBox[id];
  if (!save()) return;
  const rect = el.getBoundingClientRect();
  if (step > 0) { sfx("pop"); buzz(8); floatXP(rect.right - 90, rect.top + rect.height / 2, `${n} / ${ci.goal}`);
    offerUndo(T("countAdded", esc(itemTitle(ci, keyToDate(dayKey))), n, ci.goal), () => { if (wasN === undefined) delete cBox[id]; else cBox[id] = wasN; save(); sfx("undo"); lastS = null; prevCleared = null; refresh(true); }); }
  else { sfx("undo"); dropUndo(); }
  if (wasDone) { lastS = null; prevCleared = null; }
  refresh(true);
  const again = document.querySelector(`[data-task="${id}"]`); again && again.focus({ preventScroll: true });
}
$("shBody").addEventListener("click", e => {
  if (sheetId === "editor") return editorClick(e);
  if (!sheetId) return; // a tap on a list that is already sliding away
  const ra = e.target.closest("[data-remadd]"); if (ra) { store.rem[ra.dataset.remadd] = Date.now(); save(); setTimeout(() => { if (sheetId === "routine") renderSheet(true); }, 400); return; }
  const ru = e.target.closest("[data-remundo]"); if (ru) { delete store.rem[ru.dataset.remundo]; save(); renderSheet(true); return; }
  const rd = e.target.closest("[data-restday]"); if (rd) return setRest(rd.dataset.restday, rd.dataset.v === "1");
  const ld = e.target.closest("[data-lightday]"); if (ld) return setLight(ld.dataset.lightday, ld.dataset.v === "1");
  const wk = e.target.closest("[data-wkday]"); if (wk) { const k = +wk.dataset.wkday; return saveWeek(A => ({ ...A, days: toggleDay((A && weekdays(A.days)) || WEEKDAYS, k).sort() })); }
  const act = e.target.closest("[data-act]"); if (act) return settingsAction(act.dataset.act, act);
  const r = e.target.closest("[data-rest]"); if (r) { startRest(+r.dataset.rest, r.dataset.label); return; }
  const fo = e.target.closest("[data-focus]"); if (fo) return startFocus(fo.dataset.focus);
  const cm = e.target.closest("[data-cminus]"); if (cm) return countStep(cm.dataset.cminus, -1, cm);
  const t = e.target.closest("[data-task]"); if (!t) return;
  const id = t.dataset.task, dayKey = sheetId.startsWith("day:") ? sheetId.slice(4) : dkey(routineDate()), d = keyToDate(dayKey), v = t.getAttribute("aria-checked") !== "true";
  const box = sheetId === "weekly" ? (store.weeks[wkey(d)] ||= {}) : (store.days[dayKey] ||= {}), was = box[id];
  const ci = sheetId !== "weekly" && countItem(id), cBox = ci ? (store.counts[dayKey] ||= {}) : null, cWas = ci ? cBox[id] : undefined;
  // A count habit only ticks on its last tap; the taps before that just add one.
  if (ci && v && countOf(ci, dayKey, false) + 1 < ci.goal) return countStep(id, 1, t);
  if (ci) { if (v) delete cBox[id]; else cBox[id] = ci.goal - 1; }
  box[id] = v; save();
  const rect = t.getBoundingClientRect();
  if (v) { const xp = sheetId === "weekly" ? XP.weekly : xpFor(id, d); sfx("ding"); buzz(); floatXP(rect.right - 90, rect.top + rect.height/2, `+${xp} XP`); if (!sheetId.startsWith("day:")) flyXP(rect);
    if (!sheetId.startsWith("day:")) comboHit(rect); else comboReset();
    if (sheetId !== "weekly" && !sheetId.startsWith("day:") && id !== "wo-done" && goldId(d) === id) goldHit(xp);
    const it = id === "wo-done" ? { t: T("woDone") } : sheetId === "weekly" ? WEEKLY.find(w => w.id === id) : BLOCKS.flatMap(b => b.items).find(i => i.id === id);
    const node = nodesFor(d).find(n => n.id === sheetId), nx = node && !sheetId.startsWith("day:") ? nextOpen(node, d) : null;
    say(`${pick(T("cheers"))} ${esc(it ? itemTitle(it, d) : "")} ✓`, nx ? T("sayThen", esc(nx.name || itemTitle(nx, d))) + ` · +${xp} XP` : `+${xp} XP`, "happy", 3200); jump($("mascot"));
    // A mis-tap is easy on a phone: offer Undo for 5 seconds, putting back exactly what was there before.
    offerUndo(T("tickedOne", esc(it ? itemTitle(it, d) : "")), () => { if (was === undefined) delete box[id]; else box[id] = was;
      if (ci) { if (cWas === undefined) delete cBox[id]; else cBox[id] = cWas; } comboReset(); save(); sfx("undo"); lastS = null; prevCleared = null; refresh(true); }); }
  else { sfx("undo"); dropUndo(); comboReset(); }
  refresh(true);
  const again = document.querySelector(`[data-task="${id}"]`); again && again.focus({ preventScroll: true });
});
$("shBody").addEventListener("input", e => {
  const t = e.target;
  if (sheetId === "editor") return editorInput(e);
  if (t.dataset && t.dataset.note) return setNote(dkey(routineDate()), t.dataset.note, t.value);
  if (!t.dataset || !t.dataset.ex) return;
  const d = routineDate(), today = dkey(d), id = t.dataset.ex, s = +t.dataset.s;
  const logs = (store.logs[today] ||= {}), arr = (logs[id] ||= []); arr[s] ||= ["", ""]; arr[s][+t.dataset.f] = t.value.trim(); save();
  const prev = bestBefore(id, today), chip = t.closest(".set").querySelector(".prchip");
  if (chip) chip.hidden = !(prev != null && score(EXMAP[id], arr[s]) > prev + 1e-9);
  refresh(false);
});
$("shBody").addEventListener("change", e => { if (sheetId === "editor") editorInput(e); });
$("shBody").addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList && e.target.classList.contains("ed-name")) e.preventDefault();
  if (e.key === "Enter" && e.target.dataset && e.target.dataset.note) { e.preventDefault(); e.target.blur(); toast(T("noteSaved"), "check"); } });

/* ================= Reminders (calendar) ================= */
const TZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch (e) { return "UTC"; } })();
const DAYS2 = ["SU","MO","TU","WE","TH","FR","SA"];
function reminderList() {
  const out = [];
  BLOCKS.forEach(b => { const o = b.base || b, m = o.remind != null ? o.remind : o.from; if (m != null) out.push({ id: b.id, title: b.title, mins: m % 1440, rule: "RRULE:FREQ=DAILY" }); });
  Object.entries(WORKOUTS).forEach(([day, W]) => { if (W.remind != null) out.push({ id: "workout", title: W.name, mins: W.remind % 1440, rule: `RRULE:FREQ=WEEKLY;BYDAY=${DAYS2[+day]}`, weekday: +day }); });
  return out;
}
function nextStart(r) {
  const now = new Date(), s = new Date(now.getFullYear(), now.getMonth(), now.getDate(), Math.floor(r.mins / 60), r.mins % 60);
  if (r.weekday != null) { while (s.getDay() !== r.weekday || s <= now) s.setDate(s.getDate() + 1); }
  else if (s <= now) s.setDate(s.getDate() + 1);
  return s;
}
const stamp = d => `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
const appURL = () => `${location.origin}${location.pathname}`;
const appLink = id => `${appURL()}?open=${encodeURIComponent(id)}`;
function gcalLink(r) {
  const s = nextStart(r), e = new Date(s.getTime() + 15 * 60000);
  const q = new URLSearchParams({ action: "TEMPLATE", text: T("remTitle", r.title), details: T("remDetails", r.title, appLink(r.id)), dates: `${stamp(s)}/${stamp(e)}`, ctz: TZ, recur: r.rule });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}
// Android: open the phone's calendar app first (intent), fall back to the Google Calendar web page.
const IS_ANDROID = /Android/i.test(navigator.userAgent || "");
function appCalLink(r) {
  const s = nextStart(r), e = new Date(s.getTime() + 15 * 60000), enc = encodeURIComponent;
  return "intent:#Intent;action=android.intent.action.INSERT;type=vnd.android.cursor.item/event;" +
    `S.title=${enc(T("remTitle", r.title))};S.description=${enc(T("remDetails", r.title, appLink(r.id)))};` +
    `S.rrule=${enc(r.rule.replace(/^RRULE:/, ""))};l.beginTime=${s.getTime()};l.endTime=${e.getTime()};B.allDay=false;` +
    `S.browser_fallback_url=${enc(gcalLink(r))};end`;
}
const remLink = r => IS_ANDROID ? appCalLink(r) : gcalLink(r);
// A reminder counts as "added" for its exact title, time and repeat. Changing any of these shows Add again.
const remSig = r => `${r.id}|${r.title}|${r.mins}|${r.rule}`;
function remRow(r) {
  const sig = remSig(r), added = !!store.rem[sig];
  return `<div class="rem${added ? " is-added" : ""}"><span><b>${esc(r.title)}</b>${fmtClock(r.mins)} · ${r.weekday != null ? T("onDays")[r.weekday] : T("everyDay")}</span>` +
    (added ? `<span class="rem-done"><span class="added-pill">${I.check}${T("added")}</span><button class="linkish" type="button" data-remundo="${esc(sig)}">${T("undo")}</button></span>`
           : `<a class="btn ghost small" href="${esc(remLink(r))}" ${IS_ANDROID ? "" : 'target="_blank" rel="noopener"'} data-remadd="${esc(sig)}">${T("add")}</a>`) + `</div>`;
}
function buildICS() {
  const utc = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z"), clean = s => String(s).replace(/[,;\\]/g, " ");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Tunas Routine//EN", "CALSCALE:GREGORIAN"];
  reminderList().forEach((r, i) => { const s = nextStart(r), e = new Date(s.getTime() + 15 * 60000);
    lines.push("BEGIN:VEVENT", `UID:tunas-${r.id}-${i}@tunas-routine`, `DTSTAMP:${utc}`, `DTSTART;TZID=${TZ}:${stamp(s)}`, `DTEND;TZID=${TZ}:${stamp(e)}`, r.rule,
      `SUMMARY:${clean(T("remTitle", r.title))}`, `DESCRIPTION:${clean(appLink(r.id))}`, "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${clean(T("remTitle", r.title))}`, "TRIGGER:-PT0M", "END:VALARM", "END:VEVENT"); });
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

/* ================= Evening check-in ================= */
// Optional and off by default (Routine > Reminders). When on, Today shows a small card from 4pm until the chosen time
// while habits are still open: one tap adds a one-off event to the calendar app at that time, listing those habits.
// Like the other reminders it's only a calendar link the person taps: Tunas sends nothing and needs no push server.
// It gives no XP. Saved as store.eve = { on, at: minutes (18:00 to 23:30), set: day it was added, skip: day hidden }.
const EVE_MIN = 18 * 60, EVE_MAX = 23 * 60 + 30, EVE_FROM = 16 * 60, EVE_AT = 21 * 60;
function eveState() {
  const v = store.eve && typeof store.eve === "object" && !Array.isArray(store.eve) ? store.eve : (store.eve = {});
  v.on = v.on === true; const a = Math.round(+v.at); v.at = a >= 1080 && a <= 1410 ? a : 1260; // literals: runs while loading, before EVE_* exist
  ["set", "skip"].forEach(k => { if (typeof v[k] !== "string" || !/^\d{4}-\d\d-\d\d$/.test(v[k])) delete v[k]; });
  return v;
}
// Today's habits that are still open, by name (habits from an older routine that no longer exist are skipped).
function eveOpen(d) {
  const done = store.days[dkey(d)] || {}, all = new Map(BLOCKS.flatMap(b => b.items).map(i => [i.id, i])), W = WORKOUTS[d.getDay()];
  return itemsFor(d).filter(id => !done[id]).map(id => id === "wo-done" ? (W && W.name) : all.has(id) ? itemTitle(all.get(id), d) : "").filter(Boolean);
}
function eveLink(names, at) {
  const now = new Date(), s = new Date(now.getFullYear(), now.getMonth(), now.getDate(), Math.floor(at / 60), at % 60), e = new Date(s.getTime() + 15 * 60000);
  const title = T("eveEvTitle"), more = names.length > 6 ? ` ${T("eveMore", names.length - 6)}` : "", details = T("eveEvDetails", names.slice(0, 6).join(", ") + more, appURL());
  if (IS_ANDROID) { const enc = encodeURIComponent, q = new URLSearchParams({ action: "TEMPLATE", text: title, details, dates: `${stamp(s)}/${stamp(e)}`, ctz: TZ });
    return "intent:#Intent;action=android.intent.action.INSERT;type=vnd.android.cursor.item/event;" +
      `S.title=${enc(title)};S.description=${enc(details)};l.beginTime=${s.getTime()};l.endTime=${e.getTime()};B.allDay=false;` +
      `S.browser_fallback_url=${enc("https://calendar.google.com/calendar/render?" + q.toString())};end`; }
  return "https://calendar.google.com/calendar/render?" + new URLSearchParams({ action: "TEMPLATE", text: title, details, dates: `${stamp(s)}/${stamp(e)}`, ctz: TZ }).toString();
}
let eveHTML = "";
function renderEve(S) {
  const el = $("eve"), v = eveState(), d = routineDate(), today = dkey(d), mins = nowMins();
  let html = "";
  if (v.on && $("welcome").hidden && v.skip !== today && !isRest(d)) {
    const names = eveOpen(d), set = v.set === today, when = fmtClock(v.at);
    if (set && mins < v.at + 60) html = `<div class="eve-in"><span class="eve-ico" aria-hidden="true">${I.moon}</span><div><b id="eveT">${T("eveSet", when)}</b><span>${T("eveSetSub")}</span></div>
      <button class="linkish" type="button" data-eve-undo>${T("undo")}</button></div>`;
    else if (!set && names.length && mins >= EVE_FROM && mins < v.at) html = `<div class="eve-in"><span class="eve-ico" aria-hidden="true">${I.moon}</span><div><b id="eveT">${T("eveOpen", names.length)}</b><span>${esc(names.slice(0, 3).join(", "))}${names.length > 3 ? " " + T("eveMore", names.length - 3) : ""}</span></div></div>
      <div class="row"><a class="btn small" href="${esc(eveLink(names, v.at))}" ${IS_ANDROID ? "" : 'target="_blank" rel="noopener"'} data-eve-add>${I.bell}${T("eveBtn", when)}</a><button class="btn ghost small" type="button" data-eve-skip>${T("eveSkip")}</button></div>`;
  }
  if (!html) { el.hidden = true; el.innerHTML = eveHTML = ""; return; }
  if (eveHTML !== html) el.innerHTML = eveHTML = html; // don't redraw (and lose focus) on the minute refresh
  el.hidden = false;
}
$("eve").addEventListener("click", e => {
  const v = eveState(), today = dkey(routineDate());
  if (e.target.closest("[data-eve-add]")) { v.set = today; save(); sfx("ding"); setTimeout(renderEve, 400); return; } // the link opens the calendar
  if (e.target.closest("[data-eve-undo]")) { delete v.set; save(); renderEve(); return; }
  if (e.target.closest("[data-eve-skip]")) { v.skip = today; save(); sfx("pop"); renderEve(); toast(T("eveSkipped"), "check"); }
});
function eveSettingsHTML() {
  const v = eveState(), [h, m] = [Math.floor(v.at / 60), v.at % 60];
  return `<div class="set-group">
    <div class="sw-row inline"><div><b>${T("eveName")}</b><span>${T("eveHelp")}</span></div><button class="toggle" type="button" role="switch" aria-checked="${v.on}" data-act="eveOn" aria-label="${T("eveName")}"><i></i></button></div>
    ${v.on ? `<label class="w-time">${T("eveTime")}<input class="field" type="time" data-eve min="18:00" max="23:30" step="900" value="${pad(h)}:${pad(m)}"></label>` : ""}</div>`;
}

/* ================= Sunday reflection ================= */
// On Sundays (when something was ticked that week) Today shows a small card: "What helped this week?" with a few chips.
// The picks are kept on the phone as a keepsake: they show in Progress (that week's summary), in Monday's recap and in
// Year in Tunas. It gives no XP or anything else, so it never rewards just tapping, and skipping is always fine.
// Saved as store.refl = { w: { weekMonday: [chipId, ...] }, skip: weekMonday }; backups carry it like the rest of store.
// The chips (REFL) and how many weeks are kept (REFL_KEEP) are near the top, because normStore runs while loading.
function reflState() {
  const v = store.refl && typeof store.refl === "object" && !Array.isArray(store.refl) ? store.refl : (store.refl = {}), day = /^\d{4}-\d\d-\d\d$/;
  const w = v.w && typeof v.w === "object" && !Array.isArray(v.w) ? v.w : {}, ids = REFL.map(r => r[0]), out = {};
  Object.keys(w).filter(k => day.test(k)).sort().slice(-REFL_KEEP).forEach(k => {
    const p = Array.isArray(w[k]) ? ids.filter(id => w[k].includes(id)) : []; if (p.length) out[k] = p; });
  v.w = out; if (typeof v.skip !== "string" || !day.test(v.skip)) delete v.skip;
  Object.keys(v).forEach(k => { if (k !== "w" && k !== "skip") delete v[k]; });
  return v;
}
const reflChip = id => { const r = REFL.find(x => x[0] === id); return r ? `<span class="chip-ico" aria-hidden="true">${I[r[1]]}</span>${T("reflChips")[id]}` : ""; };
// "What helped: Slept early, Had a buddy" for the week starting on Monday `mon`, or "" if nothing was kept.
const reflLine = mon => { const p = reflState().w[dkey(mon)]; return p ? T("reflWeek", esc(p.map(reflChip).join(", "))) : ""; };
let reflPick = [], reflHTML = "";
function reflDue(d = routineDate()) {
  if (d.getDay() !== 0 || !$("welcome").hidden) return false;
  const v = reflState(), wk = wkey(d); if (v.w[wk] || v.skip === wk) return false;
  for (const c = keyToDate(wk); c <= d; c.setDate(c.getDate() + 1)) if (Object.values(store.days[dkey(c)] || {}).some(x => x === true)) return true;
  return false;
}
function renderRefl() {
  const el = $("refl"); if (!el) return;
  if (!reflDue()) { el.hidden = true; el.innerHTML = reflHTML = ""; reflPick = []; return; }
  const html = `<div class="eve-in"><span class="eve-ico refl-ico" aria-hidden="true">${I.sprout || ""}</span><div><b id="reflT">${T("reflTitle")}</b><span>${T("reflSub")}</span></div></div>
    <div class="refl-chips" role="group" aria-labelledby="reflT">${REFL.map(([id]) => `<button class="refl-chip" type="button" data-refl="${id}" aria-pressed="${reflPick.includes(id)}">${reflChip(id)}</button>`).join("")}</div>
    <div class="row"><button class="btn small" type="button" data-refl-keep ${reflPick.length ? "" : "disabled"}>${T("reflKeep")}</button><button class="btn ghost small" type="button" data-refl-skip>${T("reflSkip")}</button></div>`;
  if (reflHTML !== html) el.innerHTML = reflHTML = html; // don't redraw (and lose focus) on the minute refresh
  el.hidden = false;
}
$("refl").addEventListener("click", e => {
  const v = reflState(), wk = wkey(routineDate()), chip = e.target.closest("[data-refl]");
  if (chip) { const id = chip.dataset.refl; audio(); sfx("pop"); buzz(8);
    reflPick = reflPick.includes(id) ? reflPick.filter(x => x !== id) : [...reflPick, id];
    renderRefl(); const again = $("refl").querySelector(`[data-refl="${id}"]`); again && again.focus({ preventScroll: true }); return; }
  const done = (msg, undo) => { reflPick = []; save(); renderRefl(); offerUndo(msg, () => { undo(); save(); sfx("undo"); renderRefl(); }); };
  if (e.target.closest("[data-refl-keep]")) { if (!reflPick.length) return;
    const pick = REFL.map(r => r[0]).filter(id => reflPick.includes(id)); v.w[wk] = pick; delete v.skip;
    sfx("ding"); buzz([15, 30, 15]); say(T("reflSay"), "", "happy", 3000);
    return done(T("reflKept"), () => { delete reflState().w[wk]; reflPick = pick; }); }
  if (e.target.closest("[data-refl-skip]")) { v.skip = wk; sfx("pop"); done(T("reflSkipped"), () => { delete reflState().skip; }); }
});
// Year in Tunas: how often each chip was picked on the Sundays of year y (a week counts in the year its Sunday is in).
function reflYear(y) {
  const w = reflState().w, n = {}; let weeks = 0;
  Object.keys(w).forEach(k => { const s = keyToDate(k); s.setDate(s.getDate() + 6); if (s.getFullYear() !== y) return; weeks++; w[k].forEach(id => { n[id] = (n[id] || 0) + 1; }); });
  return { weeks, top: Object.keys(n).sort((a, b) => n[b] - n[a] || REFL.findIndex(r => r[0] === a) - REFL.findIndex(r => r[0] === b)).map(id => ({ id, n: n[id] })) };
}
function reflYearHTML(y) {
  const r = reflYear(y); if (!r.weeks) return "";
  return `<div class="card yr-refl"><b>${T("reflYrTitle")}</b><span>${T("reflYrSub", r.weeks)}</span>
    <ul>${r.top.map(x => `<li>${reflChip(x.id)}${x.n > 1 ? ` <i>×${x.n}</i>` : ""}</li>`).join("")}</ul></div>`;
}

/* ================= App icon badge ================= */
// Optional and off by default (Routine > Reminders). When on, the installed app's icon shows how many of today's habits
// are left, using the browser's Badging API (navigator.setAppBadge). It's set on the phone only, needs no push server
// and sends nothing; it updates whenever Tunas refreshes and clears once the day is done, on a rest day, or when off.
// It gives no XP. Saved as store.badge = { on }, so backups carry it; the switch is hidden where the browser lacks the API.
const BADGE_OK = typeof navigator !== "undefined" && "setAppBadge" in navigator && "clearAppBadge" in navigator;
function badgeState() {
  const v = store.badge && typeof store.badge === "object" && !Array.isArray(store.badge) ? store.badge : (store.badge = {});
  v.on = v.on === true; Object.keys(v).forEach(k => { if (k !== "on") delete v[k]; });
  return v;
}
let badgeLast = null;
function renderAppBadge(S) {
  if (!BADGE_OK) return;
  const d = routineDate(), on = badgeState().on && $("welcome").hidden && !isRest(d);
  const left = on && S && S.totalToday ? Math.max(0, S.totalToday - S.doneToday) : 0;
  if (left === badgeLast) return; // only touch the icon when the number changes
  badgeLast = left;
  try { (left ? navigator.setAppBadge(left) : navigator.clearAppBadge()).catch(() => {}); } catch (e) {}
}
function badgeSettingsHTML() {
  if (!BADGE_OK) return "";
  const v = badgeState(), askIOS = IOS && typeof Notification !== "undefined" && Notification.permission !== "granted";
  const hint = [!STANDALONE ? T("icbInstall") : "", askIOS ? T("icbIOS") : ""].filter(Boolean).join(" ");
  return `<div class="set-group">
    <div class="sw-row inline"><div><b>${T("icbName")}</b><span>${T("icbHelp")}</span></div><button class="toggle" type="button" role="switch" aria-checked="${v.on}" data-act="badgeOn" aria-label="${T("icbName")}"><i></i></button></div>
    ${v.on && hint ? `<p class="wo-hint">${hint}</p>` : ""}</div>`;
}
function toggleBadge() {
  const v = badgeState(); v.on = !v.on; if (!save()) return;
  badgeLast = null; renderAppBadge(lastS || computeAll());
  toast(T(v.on ? "icbOnToast" : "icbOffToast"), "bell");
  // iPhone and iPad only show app badges once notifications are allowed. Ask only on this tap; Tunas still sends none.
  if (v.on && IOS && typeof Notification !== "undefined" && Notification.permission === "default" && Notification.requestPermission) {
    try { Promise.resolve(Notification.requestPermission()).then(() => { badgeLast = null; renderAppBadge(lastS || computeAll()); }).catch(() => {}); } catch (e) {}
  }
  renderSheet(true);
}

/* ================= Share ================= */
async function shareApp() {
  const url = OLD_HOME ? NEW_HOME : appURL(); // friends start on the new address; reminders keep this one until people move
  try { if (navigator.share) { await navigator.share({ title: "Tunas Routine", text: T("shareText"), url }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(url); toast(T("copied"), "check"); }
  catch (e) { toast(`${T("copyFail")} <b>${esc(url)}</b>`, "share", 6000); }
}

/* ================= Share my routine ================= */
// A link that carries the routine itself: sections and habits only (titles, times, targets, days). Never the name,
// notes, ticks, streak or rewards. Everything sits after "#", which browsers never send to a server, so opening the
// link sends nothing anywhere; the app reads it on the phone and offers it as a ready-made routine.
const SHARE_MAX = 24000; // characters after #r=; a full 30-section routine fits well under this
function rtPack(r) {
  const s = v => String(v == null ? "" : v).slice(0, 80);
  return { v: 1, l: s(r.label || ""), b: (r.blocks || []).map(b => { const o = { i: s(b.id), t: s(b.title), c: s(b.icon) };
    if (b.from && b.to) { o.f = s(b.from); o.e = s(b.to); if (b.remind) o.m = s(b.remind); } else if (b.range) o.r = s(b.range);
    o.h = (b.items || []).map(i => { const h = { i: s(i.id), t: s(i.title) };
      if (i.time) h.tm = s(i.time); if (goalOf(i.target)) h.g = goalOf(i.target); if (i.quest) h.q = 1; if (i.everyOtherDay) h.a = 1; if (i.useFocus) h.u = 1;
      const on = weekdays(i.onDays); if (on) h.o = on; if (i.days === "work" || i.days === "off") h.d = i.days; if (typeof i.exercise === "boolean") h.x = i.exercise ? 1 : 0;
      return h; });
    return o; }) };
}
// Turn a packed routine back into a normal one. Anything unexpected is dropped; validateRoutine and clampText run after.
function rtUnpack(p) {
  if (!p || p.v !== 1 || !Array.isArray(p.b) || !p.b.length) return null;
  const s = v => (typeof v === "string" ? v.slice(0, 80) : ""), t = v => (typeof v === "string" && /^\d{1,2}:\d{2}$/.test(v) ? v : "");
  const blocks = p.b.slice(0, LIMITS.sections).filter(b => b && typeof b === "object" && Array.isArray(b.h)).map(b => {
    const o = { id: slug(s(b.i) || s(b.t) || uid()), title: s(b.t) || T("custom"), icon: I[b.c] ? b.c : "star" };
    if (t(b.f) && t(b.e)) { o.from = t(b.f); o.to = t(b.e); if (t(b.m)) o.remind = t(b.m); } else if (s(b.r)) o.range = s(b.r);
    o.items = b.h.slice(0, LIMITS.items).filter(h => h && typeof h === "object" && s(h.t)).map(h => { const i = { id: slug(s(h.i) || s(h.t)), title: s(h.t) };
      if (s(h.tm)) i.time = s(h.tm); if (goalOf(h.g)) i.target = goalOf(h.g); if (h.q === 1) i.quest = true; if (h.a === 1) i.everyOtherDay = true; if (h.u === 1) i.useFocus = true;
      const on = weekdays(h.o); if (on) i.onDays = on; if (h.d === "work" || h.d === "off") i.days = h.d; if (h.x === 0 || h.x === 1) i.exercise = !!h.x;
      return i; });
    return o; }).filter(b => b.items.length);
  if (!blocks.length) return null;
  const r = { label: s(p.l) || T("shrLabel"), blocks, showWorkouts: false };
  return validateRoutine(r) ? null : clampText(r);
}
const b64url = str => { const u = new TextEncoder().encode(str); let bin = ""; for (let k = 0; k < u.length; k++) bin += String.fromCharCode(u[k]); return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const unb64url = str => { const bin = atob(str.replace(/-/g, "+").replace(/_/g, "/")); const u = new Uint8Array(bin.length); for (let k = 0; k < bin.length; k++) u[k] = bin.charCodeAt(k); return new TextDecoder().decode(u); };
function routineLink() { return `${OLD_HOME ? NEW_HOME : appURL()}#r=${b64url(JSON.stringify(rtPack(RAW)))}`; }
// The routine inside a link opened on this phone, or null. Bad or oversized links are ignored quietly with a toast.
function sharedFromHash() {
  const h = location.hash || ""; if (!h.startsWith("#r=")) return null;
  history.replaceState(null, "", location.pathname + location.search);
  const code = h.slice(3);
  try { if (code.length > SHARE_MAX) throw new Error("too long"); const r = rtUnpack(JSON.parse(unb64url(code))); if (!r) throw new Error("empty"); return r; }
  catch (e) { setTimeout(() => toast(T("shrBad"), "x", 6500), 800); return null; }
}
async function shareRoutine() {
  const url = routineLink();
  if (url.length > SHARE_MAX) return toast(T("shrTooBig"), "x");
  try { if (navigator.share) { await navigator.share({ title: T("shrShareTitle"), text: T("shrShareText", CFG.label || T("custom")), url }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(url); toast(T("shrCopied"), "check"); sfx("ding"); }
  catch (e) { toast(`${T("copyFail")} <b>${esc(url.slice(0, 60))}…</b>`, "share", 6000); }
}
function shareRtHTML() {
  const habits = BLOCKS.reduce((n, b) => n + b.items.length, 0);
  return `<div class="set-group"><p>${T("shrHelp")}</p>
    <ul class="shr-list">${[["check", T("shrHas", BLOCKS.length, habits)], ["x", T("shrNot")]].map(([ic, t]) => `<li class="${ic === "x" ? "no" : ""}"><span aria-hidden="true">${I[ic]}</span>${t}</li>`).join("")}</ul>
    <div class="row shr-go"><button class="btn small" type="button" data-act="shareRoutine">${I.share}${T("shrBtn")}</button></div></div>`;
}
// Welcome step for a shared routine: a quick look at what's inside, then use it (or pick your own instead).
function renderWelcomeShared(el) {
  const r = WEL.shared, n = countHabits(r);
  el.innerHTML = `<div class="w-in"><div class="mascot cheer" id="wMascot">${mascotSVG()}</div><h2 class="green">${T("shrWTitle")}</h2>
    <p>${T("shrWSub", esc(r.label), r.blocks.length, n)}</p>
    <div class="shr-peek">${r.blocks.map(b => `<div class="shr-sec"><span class="shr-ico" aria-hidden="true">${I[b.icon] || I.star}</span><div><b>${esc(b.title)}</b>${b.from && b.to ? `<small>${esc(fmtRange(tm(b.from, 0), tm(b.to, 0)))}</small>` : ""}
      <span>${b.items.slice(0, 4).map(i => esc(i.title)).join(" · ")}${b.items.length > 4 ? ` ${T("eveMore", b.items.length - 4)}` : ""}</span></div></div>`).join("")}</div>
    ${WEL.switching ? `<p class="w-mix">${T("shrWKeep")}</p>` : `<label class="w-label" for="wName">${T("wNameQ")}</label><input class="field w-name" id="wName" value="${esc(WEL.name)}" placeholder="${T("namePh")}" maxlength="30" autocomplete="given-name">`}
    <button class="btn" type="button" id="wShrGo">${T("shrWUse")}</button>
    <div class="w-links"><button class="linkish" type="button" id="wShrNo">${WEL.switching ? T("shrWKeepMine") : T("shrWOwn")}</button></div></div>`;
  if ($("wName")) $("wName").addEventListener("input", e => { WEL.name = e.target.value; });
  $("wShrGo").onclick = () => welcomeDone(clone(WEL.shared));
  $("wShrNo").onclick = () => { if (WEL.switching) closeWelcome(); else { WEL.step = 1; renderWelcome(); } };
  jump($("wMascot"));
}

/* ================= Backups: gentle nudge + persistent storage ================= */
// Browsers can clear site data when the phone is low on space. Ask to keep ours, and nudge for a backup file every 2 weeks.
const BACKUP_EVERY = 14, NUDGE_SNOOZE = 7;
const daysAgo = t => Math.max(0, Math.floor((Date.now() - t) / 864e5));
const backupAge = () => (store.lastBackup ? daysAgo(store.lastBackup) : null);
function firstUseTime() { const k = Object.keys(store.days).filter(k => Object.values(store.days[k] || {}).some(Boolean)).sort()[0]; return k ? keyToDate(k).getTime() : null; }
function needsBackup() {
  if (store.backupSnooze && daysAgo(store.backupSnooze) < NUDGE_SNOOZE) return false;
  const since = store.lastBackup || firstUseTime(); return since != null && daysAgo(since) >= BACKUP_EVERY;
}
/* Moving to tunas.amkaz.dev: each web address keeps its own storage, so data can't follow by itself.
   The old GitHub Pages address shows a move banner (in place of the backup nudge) that walks people through
   backup → open the new address → restore. The new address never shows it. */
const NEW_HOST = "tunas.amkaz.dev", NEW_HOME = `https://${NEW_HOST}/`;
const OLD_HOME = location.hostname === "giyuuln.github.io";
const MOVE_FROM = Date.UTC(2026, 9, 30), MOVE_SNOOZE = 3; // backups older than the banner don't count as "ready to move"
function moveHTML() {
  const ready = store.lastBackup >= MOVE_FROM;
  if (ready && store.moveSnooze && daysAgo(store.moveSnooze) < MOVE_SNOOZE) return "";
  const open = cls => `<a class="btn ${cls}small" href="${NEW_HOME}" target="_blank" rel="noopener">${T("moveOpen", NEW_HOST)}</a>`;
  return `<div class="nd-top"><div class="nd-ico">${I.warn}</div><div><b id="nudgeT">${ready ? T("moveReadyTitle") : T("moveTitle", NEW_HOST)}</b><span>${ready ? T("moveReadySub", NEW_HOST) : T("moveSub")}</span></div></div>` +
    (ready ? `<p class="nd-note">${T("lastBackup", backupAge())}</p>` : `<ol class="nd-steps">${T("moveSteps", NEW_HOST).map(s => `<li>${s}</li>`).join("")}</ol>`) +
    `<div class="row">${ready ? open("") + `<button class="btn ghost small" type="button" data-nudge="save">${T("moveFresh")}</button><button class="btn ghost small" type="button" data-nudge="moveLater">${T("nudgeLater")}</button>`
      : `<button class="btn small" type="button" data-nudge="save">${T("downloadBackup")}</button>` + open("ghost ")}</div>`;
}
let nudgeHTML = "";
// Today shows at most one extra card under the path besides the assistant: the evening check-in, // A nudge about keeping your data (backup, Save online, iPhone Home Screen) comes first, then the evening check-in,
// then the Sunday reflection. The others wait their turn instead of stacking up.
function oneExtra() { let shown = false; ["nudge", "eve", "refl"].forEach(id => { const el = $(id); if (!el) return; el.classList.toggle("wait", !el.hidden && shown); if (!el.hidden) shown = true; }); }
function renderNudge() {
  const el = $("nudge");
  const wc = !OLD_HOME && typeof woNudgeHTML === "function" ? woNudgeHTML() : "";
  const ios = OLD_HOME || wc ? "" : iosHTML();
  const cn = OLD_HOME || wc || ios || typeof cloudNudgeHTML !== "function" ? "" : cloudNudgeHTML(); // Save online, once (cloud.js)
  const html = OLD_HOME ? moveHTML() : wc ? wc : ios ? ios : cn ? cn : !needsBackup() ? "" : `<div class="nd-top"><div class="nd-ico">${I.warn}</div><div><b id="nudgeT">${T("nudgeTitle")}</b><span>${T("nudgeSub", backupAge())}</span></div></div>
    <div class="row"><button class="btn small" type="button" data-nudge="save">${T("downloadBackup")}</button><button class="btn ghost small" type="button" data-nudge="later">${T("nudgeLater")}</button></div>`;
  if (!html) { el.hidden = true; el.innerHTML = nudgeHTML = ""; return; }
  if (nudgeHTML !== html) el.innerHTML = nudgeHTML = html; // don't redraw (and lose focus) on the minute refresh
  el.hidden = false;
  oneExtra();
}
/* iPhone: in a Safari tab (or an app's built-in browser) iOS can clear a site's saved data after about a week without
   a visit, and in-app browsers may not keep it at all. Tunas on the Home Screen keeps its data. The Home Screen app has its
   own storage, separate from Safari, so the card also carries the data across: Copy my data puts the backup on the
   clipboard here, and Paste my data in the Home Screen app (welcome screen or Settings → Backup) restores it.
   Nothing leaves the phone. store.iosSnooze holds "Not now" for 3 days. */
const UA = navigator.userAgent || "";
const IOS = /iP(hone|ad|od)/.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const STANDALONE = navigator.standalone === true || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
const IN_APP = IOS && !/Safari\//.test(UA); // Instagram, Facebook and similar built-in browsers leave "Safari/" out
const IOS_SNOOZE = 3;
function iosHTML() {
  if (!IOS || STANDALONE || !store.welcomed || (store.iosSnooze && daysAgo(store.iosSnooze) < IOS_SNOOZE)) return "";
  return `<div class="nd-top"><div class="nd-ico">${I.warn}</div><div><b id="nudgeT">${T("iosTitle")}</b><span>${T(IN_APP ? "iosSubApp" : "iosSub")}</span></div></div>
    <ol class="nd-steps">${T(IN_APP ? "iosStepsApp" : "iosSteps").map(x => `<li>${x}</li>`).join("")}</ol>
    <div class="row"><button class="btn small" type="button" data-nudge="copy">${T("copyData")}</button><button class="btn ghost small" type="button" data-nudge="iosLater">${T("nudgeLater")}</button></div>`;
}
// The whole backup as text on the clipboard. It stays on this phone, like a backup file.
function copyData() {
  const txt = JSON.stringify(backupData()), done = () => { sfx("ding"); toast(T(IOS && !STANDALONE ? "copiedDataIOS" : "copiedData"), "check", 6000); };
  try { (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(done).catch(() => toast(T("copyDataFail"), "x", 5000)); }
  catch (e) { toast(T("copyDataFail"), "x", 5000); }
}
function pasteData() {
  try { (navigator.clipboard && navigator.clipboard.readText ? navigator.clipboard.readText() : Promise.reject())
    .then(t => { t = String(t || "").trim(); if (!t) return toast(T("pasteEmpty"), "x", 5000);
      let b = null; try { b = JSON.parse(t); } catch (e) {}
      if (b && b.tunas === "enc-backup") return openLocked(b);
      restoreBackupText(t); })
    .catch(() => toast(T("pasteFail"), "x", 6000)); }
  catch (e) { toast(T("pasteFail"), "x", 6000); }
}
function askPersist() { try { const s = navigator.storage; if (s && s.persist) s.persisted().then(p => p || s.persist()).catch(() => {}); } catch (e) {} }
const backupData = () => ({ app: "tunas", type: "backup", savedAt: new Date().toISOString(), data: store, routine: RAW_IS_DEFAULT ? null : RAW });
function backupDone() { delete store.backupSnooze; save(); askPersist(); renderNudge(); toast(T("backupSaved"), "check", 3500); }
function saveBackup() {
  if (!download(`tunas-backup-${dkey(new Date())}.json`, backupData())) return false;
  backupDone(); return true;
}

/* ================= Locked backups (password-protected) ================= */
// The same backup JSON, encrypted on the phone: PBKDF2-SHA256 → AES-GCM 256. The password is never stored;
// it's read from the field, turned into bytes for the key, and the field and bytes are cleared straight away.
const LOCK_ITER = 600000;
const hasCrypto = () => !!(window.crypto && crypto.subtle && window.TextEncoder && window.TextDecoder);
function b64(u8) { let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }
function unb64(s) {
  if (typeof s !== "string") return null;
  try { const t = atob(s), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u; } catch (e) { return null; }
}
async function lockKey(pwBytes, salt, iter) {
  try {
    const base = await crypto.subtle.importKey("raw", pwBytes, "PBKDF2", false, ["deriveKey"]);
    return await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: iter }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  } finally { pwBytes.fill(0); }
}
// Check a locked file's envelope before asking for the password. The iteration cap stops a crafted file from freezing the phone.
function readEnvelope(b) {
  const k = b.kdf || {};
  if (b.v !== 1 || k.name !== "PBKDF2" || k.hash !== "SHA-256" || !Number.isInteger(k.iter) || k.iter < 100000 || k.iter > 2000000) return null;
  const salt = unb64(k.salt), iv = unb64(b.iv), ct = unb64(b.ct);
  return salt && salt.length === 16 && iv && iv.length === 12 && ct && ct.length > 16 ? { iter: k.iter, salt, iv, ct } : null;
}
function openLocked(b) {
  if (!hasCrypto()) return void toast(T("lockNoCrypto"), "x");
  const env = readEnvelope(b); if (!env) return void toast(T("notBackup"), "x");
  if (env.ct.length - 16 > LIMITS.backupBytes) return void toast(T("errFileTooBig", LIMITS.backupBytes / 1e6), "x"); // 16 = GCM tag
  lockedFile = env; openSheet("lock:open");
}
let lockBusy = false;
function renderLockSheet(keep) {
  const open = sheetId === "lock:open", f = $("lockForm");
  if (keep && f && f.dataset.mode === sheetId) return; // a background refresh must not wipe a half-typed password
  if (open && !lockedFile) return closeSheet();
  $("shHead").innerHTML = sheetHead("shield", T(open ? "unlockTitle" : "lockTitle"), T(open ? "unlockSub" : "lockSub"), null, "--green");
  $("shClose").onclick = closeSheet;
  const pwField = (id, label, ac) => `<label for="${id}">${label}</label><input class="field" id="${id}" type="password" autocomplete="${ac}" maxlength="256" spellcheck="false" autocapitalize="off">`;
  $("shBody").innerHTML = `<form class="lk-form" id="lockForm" data-mode="${sheetId}" novalidate>
    ${open ? pwField("lockPw", T("unlockPw"), "current-password") : pwField("lockPw", T("lockPw"), "new-password") + pwField("lockPw2", T("lockPw2"), "new-password")}
    <p class="lk-err" id="lockErr" role="alert" hidden></p>
    ${open ? `<p class="lk-note">${T("unlockNote")}</p>` : `<div class="lk-warn" role="note"><i aria-hidden="true">${I.warn}</i><span>${T("lockWarn")}</span></div>`}
    <div class="row"><button class="btn small${open ? " danger" : ""}" type="submit" id="lockGo">${T(open ? "unlockGo" : "lockGo")}</button>
      <button class="btn ghost small" type="button" id="lockCancel">${T("cancel")}</button></div></form>`;
  $("lockCancel").onclick = () => closeSheet();
  $("lockForm").onsubmit = e => { e.preventDefault(); if (open) unlockSubmit(); else lockSubmit(); };
  setTimeout(() => { const p = $("lockPw"); if (p && sheetId && sheetId.startsWith("lock:")) p.focus({ preventScroll: true }); }, 350);
}
function lockError(msg, field) { const p = $("lockErr"); p.textContent = msg; p.hidden = false; field.setAttribute("aria-invalid", "true"); field.focus(); }
function lockWorking(on, label) { const b = $("lockGo"); if (!b) return; b.disabled = on; if (on) { b.dataset.label = b.textContent; b.textContent = label; } else if (b.dataset.label) b.textContent = b.dataset.label; }
async function lockSubmit() {
  if (lockBusy) return;
  const a = $("lockPw"), b = $("lockPw2");
  if (a.value.length < 8) return lockError(T("lockShort"), a);
  if (a.value !== b.value) return lockError(T("lockMismatch"), b);
  const plain = new TextEncoder().encode(JSON.stringify(backupData(), null, 2));
  if (plain.length > LIMITS.backupBytes) { plain.fill(0); return void toast(T("errFileTooBig", LIMITS.backupBytes / 1e6), "x"); }
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const keyP = lockKey(new TextEncoder().encode(a.value), salt, LOCK_ITER); a.value = b.value = "";
  lockBusy = true; lockWorking(true, T("lockWorking"));
  try {
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await keyP, plain));
    if (sheetId !== "lock:save") return; // closed while it was working: don't download
    if (!download(`tunas-backup-locked-${dkey(new Date())}.json`, { tunas: "enc-backup", v: 1, kdf: { name: "PBKDF2", hash: "SHA-256", iter: LOCK_ITER, salt: b64(salt) }, iv: b64(iv), ct: b64(ct) })) return;
    backupDone(); closeSheet();
  } catch (e) { reportError("lockBackup", e, "errLock"); }
  finally { plain.fill(0); lockBusy = false; lockWorking(false); }
}
async function unlockSubmit() {
  if (lockBusy || !lockedFile) return;
  const a = $("lockPw"); if (!a.value) return lockError(T("unlockEmpty"), a);
  const env = lockedFile, keyP = lockKey(new TextEncoder().encode(a.value), env.salt, env.iter); a.value = "";
  lockBusy = true; lockWorking(true, T("unlockWorking"));
  let text;
  try {
    const key = await keyP; let plain;
    // AES-GCM checks the file is untouched: a wrong password or an edited file both fail here, before anything changes.
    try { plain = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: env.iv }, key, env.ct)); }
    catch (e) { toast(T("lockWrong"), "x", 5000); a.focus(); return; }
    if (sheetId !== "lock:open" || lockedFile !== env) { plain.fill(0); return; }
    if (plain.length > LIMITS.backupBytes) { plain.fill(0); return void toast(T("errFileTooBig", LIMITS.backupBytes / 1e6), "x"); }
    text = new TextDecoder().decode(plain); plain.fill(0);
  } catch (e) { return void reportError("unlockBackup", e, "errLock"); }
  finally { lockBusy = false; lockWorking(false); }
  closeSheet(); restoreBackupText(text);
}
$("nudge").addEventListener("click", e => {
  const b = e.target.closest("[data-nudge]"); if (!b) return;
  if (b.dataset.nudge === "save") return void saveBackup();
  if (b.dataset.nudge === "copy") return void copyData();
  if (b.dataset.nudge === "iosLater") store.iosSnooze = Date.now(); else if (b.dataset.nudge === "moveLater") store.moveSnooze = Date.now(); else store.backupSnooze = Date.now();
  save(); sfx("undo"); renderNudge();
});

/* ================= Settings ================= */
let settingsPane = "";
function segLang(id) {
  return `<div class="seg" role="group" aria-label="${T("language")}" id="${id}"><button type="button" data-lang="en" aria-pressed="${LANG === "en"}">English</button><button type="button" data-lang="ms" aria-pressed="${LANG === "ms"}">Bahasa Melayu</button></div>`;
}
// Settings: only how the app behaves (language, sound, backups, help). Your routine lives in Routine, you in Me.
// Language and sound are switched right on the page; the rest open as sub-pages from a list.
function renderSettings(keep) {
  const body = $("shBody"), top = keep ? body.scrollTop : 0;
  const bAge = backupAge(), due = needsBackup(), errN = errCount();
  const SUB = {
    display: { ico: "sun", t: T("display"), html: () => `<div class="set-group"><h3>${T("tunasColour")}</h3><p>${T("themeHelp")}</p>${themePicker()}</div><div class="set-group"><p>${T("displayHelp")}</p>
      <b class="look-sub">${T("lookStyle")}</b>${segLook("style", STYLES, T("lookStyle"))}
      <b class="look-sub">${T("appearance")}</b>${segLook("mode", MODES, T("appearance"))}
      <b class="look-sub">${T("textSize")}</b>${segLook("text", TEXTS, T("textSize"))}</div>` },
    backup: { ico: "down", t: T("backup"), html: () => safetyHTML() + `<div class="set-group"><p class="bk-last${due ? " due" : ""}">${T("lastBackup", bAge)}</p><p>${T("backupHelp")}</p><p>${T("lockHelp")}</p>
      <div class="row"><button class="btn small" type="button" data-act="backup">${T("downloadBackup")}</button>
        <button class="btn ghost small" type="button" data-act="lockBackup">${T("downloadLocked")}</button>
        <button class="btn ghost small danger-ghost" type="button" data-act="restore">${T("restoreBackup")}</button></div>
      <p>${T(IOS ? "copyHelpIOS" : "copyHelp")}</p>
      <div class="row"><button class="btn ghost small" type="button" data-act="copyData">${T("copyData")}</button><button class="btn ghost small" type="button" data-act="pasteData">${T("pasteData")}</button></div></div>` },
    share: { ico: "share", t: T("share"), html: () => `<div class="set-group"><h3>${T("shareTunasH")}</h3><p>${T("shareHelp")}</p><div class="row"><button class="btn small" type="button" data-act="share">${T("shareBtn")}</button></div></div>
      ${navList(T("shareRtH"), [navRow({ attr: 'data-open="routine" data-open-sub="sharert"', ico: "share", t: T("shrTitle"), s: T("shrRow"), c: "pink" })])}` },
    errlog: { ico: "warn", t: T("errLog"), html: () => `<div class="set-group"><p>${T("errLogHelp")}</p>${errLogHTML()}</div>` },
    assistant: { ico: "sprout", t: T("asName"), html: () => typeof asstSettingsHTML === "function" ? asstSettingsHTML() : "" },
    rain: { ico: "rain", t: T("wxTitle"), html: () => typeof wxSettingsHTML === "function" ? wxSettingsHTML() : "" },
    cloud: { ico: "cloud", t: T("clTitle"), html: () => typeof cloudSettingsHTML === "function" ? cloudSettingsHTML() : "" },
    about: { ico: "info", t: T("about"), html: () => { readBuild(); return `<div class="set-group"><p>${T("aboutText")}</p><p class="ver">v${APP_VERSION} · <span id="swBuild">${esc(swBuild)}</span></p>
      <div class="row"><button class="btn ghost small" type="button" data-act="checkUpdate"${updBusy ? " disabled" : ""}>${updBusy ? T("updChecking") : T("updCheck")}</button></div></div>
      <div class="set-group"><h3>${T("errLog")}</h3><p>${T("errLogHelp")}</p>${errLogHTML()}</div>`; } },
  };
  const sp = SUB[subPane];
  if (sp) { $("shHead").innerHTML = subHead(sp.ico, sp.t, T("settings")); body.innerHTML = sp.html(); }
  else {
    $("shHead").innerHTML = sheetHead("cog", T("settings"), T("setSub"), null, "--green");
    $("shHead").querySelector(".sh-ico").innerHTML = I.cog;
    body.innerHTML = `
    <section class="nav-list"><h3 class="nl-h">${T("setGeneral")}</h3><div class="set-group set-general"><h3>${T("language")}</h3>${segLang("langSeg")}
      <div class="sw-row"><div><h3>${T("sound")}</h3><p>${T("soundHelp")}</p></div>
      <button class="toggle" type="button" role="switch" aria-checked="${soundOn}" data-act="sound" aria-label="${T("sound")}"><i></i></button></div></div></section>
    ${navList(T("appearance"), [navRow({ sub: "display", ico: "sun", t: T("display"), s: `${T("look_" + LOOK.style)} · ${T("look_" + LOOK.mode)} · ${T("look_" + LOOK.text)}` })])}
    ${navList(T("setData"), [navRow({ sub: "backup", ico: "down", t: T("backup"), s: T("lastBackup", bAge), tag: due ? T("rowDue") : "" }),
      ...(typeof cloudReady === "function" && cloudReady() ? [navRow({ sub: "cloud", ico: "cloud", t: T("clTitle"), s: cloudRowText(), tag: cloudRowTag() })] : [])])}
    ${navList(T("setHelpers"), [navRow({ sub: "assistant", ico: "sprout", t: T("asName"), s: store.asstOff ? T("wxRowOff") : T("asRowOn") }),
      navRow({ sub: "rain", ico: "rain", t: T("wxTitle"), s: store.wxOn ? T("wxRowOn") : T("wxRowOff") })])}
    ${navList(T("setOther"), [navRow({ sub: "share", ico: "share", t: T("share"), s: T("shareRow2") }),
      navRow({ sub: "about", ico: "info", t: T("about"), s: `v${APP_VERSION}`, c: errN ? "warn" : "green", tag: errN ? T("errRow", errN) : "" })])}`;
  }
  $("shClose").onclick = closeSheet;
  if (keep) body.scrollTop = top;
}
// Monday-first weekday chips. Removing the last day is refused, so there's always at least one.
const toggleDay = (list, k) => { const next = list.includes(k) ? list.filter(x => x !== k) : [...list, k]; if (!next.length) { toast(T("dOneDay"), "x"); return list; } return next; };
const workDayChips = (list, attr) => `<div class="day-chips">${[1, 2, 3, 4, 5, 6, 0].map(k => `<button type="button" class="day-chip" data-${attr}="${k}" aria-pressed="${list.includes(k)}">${weekdayName(k, "short")}</button>`).join("")}</div>`;
function weekHTML() {
  const A = RAW.away, on = !!A, days = (A && weekdays(A.days)) || WEEKDAYS, time = (k, label, v) => `<label class="w-time">${label}<input class="field" type="time" data-week="${k}" value="${esc(v)}"></label>`;
  const off = [0, 1, 2, 3, 4, 5, 6].filter(k => !days.includes(k)).map(k => weekdayName(k, "short")).join(", ");
  return `<div class="set-group"><h3>${T("yourWeek")}</h3><p class="rt-meta">${on ? T("weekSummary", off || T("none")) : T("weekNone")}</p><p>${T("weekHelp")}</p>
    <div class="sw-row inline"><div><b>${T("wBusy")}</b><span>${T("wBusyHelp")}</span></div><button class="toggle" type="button" role="switch" aria-checked="${on}" data-act="weekBusy" aria-label="${T("wBusy")}"><i></i></button></div>
    ${on ? `<div class="w-times">${time("from", T("wBusyFrom"), hhmm(tm(A.from, 510)))}${time("to", T("wBusyTo"), hhmm(tm(A.to, 1020)))}</div>
      <b class="rt-sub">${T("workDaysQ")}</b>${workDayChips(days, "wkday")}<p class="wo-hint">${T("weekHabitHint")}</p>` : ""}</div>`;
}
function saveWeek(change) {
  const r = clone(RAW), A = r.away ? { ...r.away } : null;
  const next = change(A);
  r.away = next; r.day = { ...(r.day || {}), busy: next ? [next.from, next.to] : null };
  if (!saveRoutine(r)) return renderSheet(true);
  lastS = null; prevCleared = null; refresh(true); contextSay();
}
// Routine: everything you edit about your day, in one place. The routine card on top edits it straight away; the rest
// (your week, packs, reminders, guide, the routine file) open as sub-pages from a list. Starting over sits on its own.
function renderRoutinePage(keep) {
  const body = $("shBody"), top = keep ? body.scrollTop : 0;
  const habits = BLOCKS.reduce((n, b) => n + b.items.length, 0), L = reminderList(), added = L.filter(x => store.rem[remSig(x)]).length;
  const A = RAW.away, off = A ? [0, 1, 2, 3, 4, 5, 6].filter(k => !((weekdays(A.days) || WEEKDAYS).includes(k))).map(k => weekdayName(k, "short")).join(", ") : "";
  const nPacks = (Array.isArray(RAW.packs) ? RAW.packs : []).map(packById).filter(Boolean).length, g = CFG.guide;
  const SUB = {
    week: { ico: "cal", t: T("yourWeek"), html: weekHTML },
    ramadan: { ico: "moon", t: T("ramTitle"), html: ramHTML },
    packs: { ico: "sprout", t: T("packsTitle"), html: packsSettingsHTML },
    reminders: { ico: "bell", t: T("reminders"), html: () => eveSettingsHTML() + badgeSettingsHTML() + `<div class="set-group"><p class="rt-meta">${T("remCount", added, L.length)}</p><p>${T("remShort")}</p><details class="more-help"><summary>${T("remHow")}</summary><p>${T("remHelp")}</p></details>
      ${L.map(remRow).join("")}
      <p class="rem-note">${T("remNote")}</p>
      <div class="row"><button class="btn ghost small" type="button" data-act="ics">${T("icsAll")}</button></div>
      <p>${T("icsHelp")}</p></div>` },
    guide: { ico: "book", t: esc((g && g.title) || T("guide")), html: guideHTML },
    sharert: { ico: "share", t: T("shrTitle"), html: shareRtHTML },
    file: { ico: "file", t: T("fileTitle"), html: () => `<div class="set-group"><p>${T("routineLocal")}</p>
      <div class="row"><button class="btn ghost small" type="button" data-act="exportRoutine">${T("downloadRoutine")}</button>
        <button class="btn ghost small danger-ghost" type="button" data-act="importRoutine">${T("importFile")}</button>
        <button class="btn ghost small danger-ghost" type="button" data-act="pasteToggle">${T("pasteInstead")}</button></div>
      ${settingsPane === "paste" ? `<textarea class="field" id="pasteBox" placeholder="${T("pastePh")}"></textarea><div class="row"><button class="btn small danger" type="button" data-act="pasteApply">${T("useThis")}</button></div>` : ""}</div>` },
  };
  const sp = SUB[subPane];
  if (sp) { $("shHead").innerHTML = subHead(sp.ico, sp.t, T("tabRoutine")); body.innerHTML = sp.html(); }
  else {
    $("shHead").innerHTML = sheetHead("star", T("tabRoutine"), T("routineSub"), null, "--green");
    $("shHead").querySelector(".sh-ico").innerHTML = I.list;
    body.innerHTML = `
    <div class="card rt-hero">
      <div class="rt-hero-top"><span class="nr-ico" aria-hidden="true">${I.list}</span><div><small>${T("using")}</small><b>${esc(CFG.label || T("custom"))}</b>
        <span>${T("rtCount", BLOCKS.length, habits, Object.keys(WORKOUTS).length)}</span></div></div>
      <div class="row"><button class="btn small" type="button" data-act="edit">${I.pencil}${T("editRoutine")}</button>
        <button class="btn ghost small" type="button" data-act="editGuide">${T("editGuide")}</button></div>
      <div class="sw-row inline"><div><b>${T("showWo")}</b><span>${T("showWoHelp")}</span></div>
        <button class="toggle" type="button" role="switch" aria-checked="${CFG.showWorkouts !== false}" data-act="toggleWo" aria-label="${T("showWo")}"><i></i></button></div>
    </div>
    ${navList(T("rtManage"), [
      navRow({ sub: "week", ico: "cal", t: T("yourWeek"), s: A ? T("weekSummary", off || T("none")) : T("weekNone") }),
      navRow({ sub: "ramadan", ico: "moon", t: T("ramTitle"), s: ramRow() }),
      navRow({ sub: "packs", ico: "sprout", t: T("packsTitle"), s: nPacks ? T("packsRow", nPacks) : T("packsRowNone") }),
      navRow({ sub: "reminders", ico: "bell", t: T("reminders"), s: T("remCount", added, L.length) }),
      navRow({ sub: "guide", ico: "book", t: esc((g && g.title) || T("guide")), s: T("guideRow") }),
      navRow({ sub: "sharert", ico: "share", t: T("shrTitle"), s: T("shrRow") }),
      navRow({ sub: "file", ico: "file", t: T("fileTitle"), s: T("fileRow") })])}
    ${navList(T("rtDanger"), [navRow({ attr: 'data-act="clearDay"', ico: "x", t: T("clearToday"), s: T("clearTodayHelp"), c: "danger", cls: "danger" }), navRow({ attr: 'data-act="template"', ico: "plus", t: T("newTemplate"), s: T("rtStartOverHelp"), c: "danger", cls: "danger" })]).replace('class="nav-list"', 'class="nav-list danger-zone"')}`;
  }
  body.querySelectorAll("[data-eve]").forEach(f => f.addEventListener("change", () => { const m = tm(f.value, null); if (m == null) return;
    eveState().at = Math.min(EVE_MAX, Math.max(EVE_MIN, m)); save(); renderEve(); renderSheet(true); }));
  body.querySelectorAll("[data-week]").forEach(f => f.addEventListener("change", () => { if (!/^\d{2}:\d{2}$/.test(f.value)) return;
    saveWeek(A => ({ ...A, [f.dataset.week]: f.value })); }));
  body.querySelectorAll("[data-ram]").forEach(f => f.addEventListener("change", () => { const k = f.dataset.ram;
    if (k === "start" ? !/^\d{4}-\d\d-\d\d$/.test(f.value) : tm(f.value, null) == null) return renderSheet(true);
    ramSet(r => { r[k] = f.value; }); }));
  $("shClose").onclick = closeSheet;
  if (keep) body.scrollTop = top;
  if (settingsPane === "paste" && $("pasteBox")) $("pasteBox").focus();
}
// Me: who you are in Tunas. Your name, level and lifetime stats, Tunas's colour, and your collection as tiles that open
// their own pages: badges, chest finds, outfits and Money.
// The Medal shelf row on Me says which habit is closest to its next medal.
function shelfRowHTML() {
  const rows = medalRows(), won = rows.filter(r => r.t).length, top = rows[0];
  const s = !rows.length ? T("shelfEmpty") : top.next ? T("shelfRow", esc(top.title), top.left, T("mastTier")[top.t + 1]) : T("shelfAllGold");
  return navRow({ sub: "medals", ico: medalSVG(Math.max(1, ...rows.map(r => r.t), 1)), t: T("shelfName"), s, tag: rows.length ? `${won} / ${rows.length}` : "", c: "gold" });
}
/* ================= Quests page ================= */
// Everything you can win, in one place: today's 3 quests (one opens the chest), the starter trail while it runs, this
// week's chest and the monthly challenge. Today keeps a one-line link to it.
function renderQuestsPage(keep) {
  const body = $("shBody"), top = keep ? body.scrollTop : 0, S = nowS || lastS || computeAll();
  $("shHead").innerHTML = sheetHead("star", T("tabQuests"), T("questsSub"), null, "--gold");
  body.innerHTML = `<section class="card qpage" aria-labelledby="qpT"><h3 class="qp-h" id="qpT">${T("dailyQuests")}</h3><div class="quests" id="quests"></div></section>
    <section class="card trail" id="trail" aria-labelledby="trailT" hidden></section>
    <section class="card qp-wc">${wchestRow()}</section>
    <div class="card trail month" id="monthCard"></div>`;
  renderQuests(S); renderTrail(S); renderMonth(); questSeen();
  $("shClose").onclick = closeSheet;
  if (keep) body.scrollTop = top;
}
// Tab dots mean "something new to see" and clear once you've looked. Quests: a quest won since you last opened Quests
// today. Me: a badge or find you haven't seen on Me yet. Kept in store.seen like the other seen marks.
function questDot() { const el = $("questDot"); if (!el) return; const k = dkey(routineDate()), w = renderQuests.won || 0, [sk, sn] = String(store.seen.qDot || "").split(":");
  el.hidden = sheetId === "quests" || !(w > (sk === k ? +sn || 0 : 0)); }
function questSeen() { const v = dkey(routineDate()) + ":" + (renderQuests.won || 0); if (store.seen.qDot !== v) { store.seen.qDot = v; save(); } questDot(); }
function meDot(n) { const el = $("meDot"); if (!el) return; meDot.n = n;
  if (typeof store.seen.meN !== "number") { store.seen.meN = n; save(); } // first run: what you have now isn't "new"
  if (sheetId === "me" && n !== store.seen.meN) { store.seen.meN = n; save(); }
  el.hidden = !(n > store.seen.meN); }

function renderMe(keep) {
  const body = $("shBody"), top = keep ? body.scrollTop : 0, S = lastS || computeAll();
  if (meDot.n != null) meDot(meDot.n);
  const got = BADGES.filter(b => b.test(S)), bTotal = badgesFor(S).length, today = dkey(routineDate());
  const SUB = {
    badges: { ico: "trophy", t: T("badges"), html: () => `<section class="me-trophy" aria-labelledby="trophyT"><div class="me-th"><h3 id="trophyT">${T("badges")}</h3><span>${got.length} / ${bTotal}</span></div>
      <div class="bar"><i style="${fillPct(100 * got.length / bTotal)}"></i></div><div class="bgrid" id="bgrid"></div>${monthShelf()}</section>` },
    finds: { ico: "chest", t: T("findsTitle"), html: findsHTML },
    wear: { ico: "sprout", t: T("wearTitle"), html: wearHTML },
    year: { ico: "cal", t: T("yrName"), html: yearHTML },
    medals: { ico: "trophy", t: T("shelfName"), html: medalShelfHTML, art: () => medalSVG(3) },
    garden: { ico: "flower", t: T("gdName"), html: gardenHTML },
    stats: { ico: "chart", t: T("moreStats"), html: () => { const stat = (ico, n, label) => `<div class="me-stat"><span class="me-n">${I[ico]}<b>${n}</b></span><span>${label}</span></div>`;
      return `<div class="me-stats">${stat("flame", S.streak, T("meStreak"))}${stat("trophy", S.bestStreak, T("meBest"))}${stat("check", S.ticks, T("meTicks"))}${stat("star", S.perfectDays, T("mePerfect"))}${stat("dumb", S.workouts, T("meWorkouts"))}${stat("bolt", S.prs, T("mePRs"))}</div>`; } },
  };
  const sp = SUB[subPane];
  if (sp) { $("shHead").innerHTML = subHead(sp.ico, sp.t, T("tabMe")); if (sp.art) $("shHead").querySelector(".sh-ico").innerHTML = sp.art(); body.innerHTML = sp.html(); }
  else {
    $("shHead").innerHTML = sheetHead("star", T("tabMe"), T("meSub"), null, "--green");
    $("shHead").querySelector(".sh-ico").innerHTML = I.sprout;
    $("shHead").querySelector(".sh-row").insertAdjacentHTML("beforeend", `<button class="x gear" type="button" data-open="settings" aria-label="${T("settings")}">${I.cog}</button>`);
    const stat = (ico, n, label) => `<div class="me-stat"><span class="me-n">${I[ico]}<b>${n}</b></span><span>${label}</span></div>`;
    const f = findsState(), book = bookFinds(f), owned = book.filter(x => findCount(f, x.id)).length, wBook = bookWear(f), wOpen = wBook.filter(x => wearOpen(x, wearOwned())).length;
    const newBadge = got.some(b => store.seen[b.id] === today), newFind = !!f.log[today];
    body.innerHTML = `
    <div class="card me-card">
      <div class="mascot me-av happy" aria-hidden="true">${holdSVG(mascotSVG())}</div>
      <div class="me-id">
        <label class="sr" for="setName">${T("yourName")}</label>
        <input class="field me-name" id="setName" value="${esc(CFG.name || "")}" placeholder="${T("namePh")}" autocomplete="given-name" maxlength="30">
        <button class="me-lvb" type="button" data-open="roadmap" aria-label="${T("level", S.L.n)}, ${esc(titleOf(S.L.n))}, ${T("xpOf", S.L.cur, S.L.span)}. ${T("roadName")}">
          <span class="me-lv"><b>${T("level", S.L.n)}</b> <span>${esc(titleOf(S.L.n))}</span><i class="chev" aria-hidden="true"></i></span>
          <span class="bar"><i style="${fillPct(100 * S.L.cur / S.L.span)}"></i><b>${T("xpOf", S.L.cur, S.L.span)}</b></span></button>
        ${growLine(S)}
      </div>
    </div>
    ${navList("", [navRow({ attr: 'data-open="routine"', ico: "list", t: T("yourRoutine"), s: [CFG.label || T("custom"), T("rtCount", BLOCKS.length, BLOCKS.reduce((n, b) => n + b.items.length, 0), 0)].filter(x => x !== T("yourRoutine")).map(esc).join(" · ") })])}
    <section class="nav-list"><h3 class="nl-h">${T("meCollection")}</h3><div class="tile-grid">
      ${navTile({ sub: "badges", ico: "trophy", t: T("badges"), n: `${got.length} / ${bTotal}`, p: 100 * got.length / bTotal, c: "gold", isNew: newBadge })}
      ${navTile({ sub: "finds", ico: "chest", t: T("findsTitle"), n: `${owned} / ${book.length}`, p: 100 * owned / book.length, c: "warn", isNew: newFind })}
      ${navTile({ sub: "wear", ico: "sprout", t: T("wearTitle"), n: `${wOpen} / ${wBook.length}`, p: 100 * wOpen / wBook.length, c: "green" })}
    </div></section>
    ${navList(T("meKeepsakes"), [shelfRowHTML(), gardenRowHTML(), navRow({ sub: "year", ico: "cal", t: T("yrName"), s: T("yrRow", yearDefault()), c: "info" })])}
    <section class="nav-list"><h3 class="nl-h">${T("meStatsH")}</h3>
    <div class="me-stats">${stat("flame", S.streak, T("meStreak"))}${stat("trophy", S.bestStreak, T("meBest"))}${stat("check", S.ticks, T("meTicks"))}</div>
    <div class="nl-card">${navRow({ sub: "stats", ico: "chart", t: T("moreStats"), s: T("moreStatsRow") })}</div></section>
    <section class="nav-list"><h3 class="nl-h">${T("meTools")}</h3>${moneyCardHTML()}</section>`;
    $("setName").addEventListener("change", e => { const v = e.target.value.trim().slice(0, 30); const r = { ...RAW, name: v || (LANG === "ms" ? "Kawan" : "Friend") }; if (saveRoutine(r)) { toast(T("nameSaved"), "check"); contextSay(); } });
  }
  renderBadges(S);
  $("shClose").onclick = closeSheet;
  if (keep) body.scrollTop = top;
}
function errCount() { try { const l = JSON.parse(storeGet(ERR_KEY) || "[]"); return Array.isArray(l) ? l.length : 0; } catch (e) { return 0; } }
function errLogHTML() {
  let list = []; try { list = JSON.parse(storeGet(ERR_KEY) || "[]"); } catch (e) {}
  if (!list.length) return `<p class="pill-ok">${T("errLogEmpty")}</p>`;
  return `<ul class="errlog">${list.slice(0, 5).map(x => `<li><b>${esc(new Date(x.t).toLocaleString(locale()))}</b> · ${esc(x.where)}<br>${esc(x.msg)}</li>`).join("")}</ul>
    <div class="row"><button class="btn ghost small" type="button" data-act="copyLog">${T("copyLog")}</button><button class="btn ghost small danger-ghost" type="button" data-act="clearLog">${T("clearLog")}</button></div>`;
}
function loadRoutineText(text) {
  if (String(text || "").length > LIMITS.routineBytes) { toast(T("errFileTooBig", LIMITS.routineBytes / 1e6), "x"); return false; }
  let r; try { r = JSON.parse(text); } catch (e) { toast(T("badFile"), "x"); return false; }
  const err = validateRoutine(r); if (err) { toast(esc(err), "x"); return false; }
  r = clampText(r);
  if (!saveRoutine(r)) return false;
  lastS = null; prevCleared = null; settingsPane = ""; store.welcomed = true; save();
  if (!$("welcome").hidden) closeWelcome();
  renderGuide(); refresh(true); toast(T("loaded", esc(r.label || T("custom"))), "check"); sfx("clear");
  return true;
}
function downloadText(name, text, type) {
  try {
    const blob = new Blob([text], { type });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    if (name.startsWith("tunas-backup")) { store.lastBackup = Date.now(); save(); }
    return true;
  } catch (e) { reportError("download", e, "errDownload"); return false; }
}
const download = (name, obj) => downloadText(name, JSON.stringify(obj, null, 2), "application/json");
function setLang(l) {
  if (!window.TUNAS_I18N[l] || l === LANG) return;
  LANG = l; try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
  if (RAW_IS_DEFAULT) { RAW = defaultRoutine(); applyRoutine(RAW); }
  applyStatic(); renderGuide(); lastS = null; prevCleared = null; refresh(true);
}
function settingsAction(act, el) {
  if (act === "addPacks" || act === "woSetup" || act === "skinSetup") {
    PK = { sel: new Set(), step: "", fit: normFit(RAW.fitness), skin: normSkin(RAW.skin) };
    return openSheet(act === "addPacks" ? "packs" : act === "woSetup" ? "wosetup" : "skinsetup"); }
  if (act === "rmPack") { const id = el && el.dataset.pack; if (!id) return;
    if (settingsPane !== "rm:" + id) { settingsPane = "rm:" + id; return renderSheet(true); }
    settingsPane = ""; return removePackNow(id); }
  if (act === "tickAll") return tickAll();
  if (act === "yearShare") return shareYear();
  if (act === "yearPrev" || act === "yearNext") { const ys = yearsWithData(), i = ys.indexOf(yearShown); yearShown = ys[Math.max(0, Math.min(ys.length - 1, i + (act === "yearNext" ? 1 : -1)))]; return renderSheet(true); }
  if (act === "clearDay") { const box = document.createElement("div"); box.className = "confirm nl-confirm"; box.setAttribute("role", "group");
    box.innerHTML = `<span>${T("clearConfirm")}</span><button class="btn small danger" type="button" data-cd="yes">${T("clear")}</button><button class="btn ghost small" type="button" data-cd="no">${T("keep")}</button>`;
    el.replaceWith(box); box.querySelector('[data-cd="no"]').focus();
    box.querySelector('[data-cd="yes"]').onclick = () => { clearTodayTicks(); renderSheet(true); };
    box.querySelector('[data-cd="no"]').onclick = () => renderSheet(true); return; }
  if (act === "toggleWo") { const r = { ...RAW, showWorkouts: CFG.showWorkouts === false }; if (!saveRoutine(r)) return renderSheet(true); lastS = null; prevCleared = null; refresh(true); toast(r.showWorkouts ? T("woShown") : T("woHidden"), "check"); return; }
  if (act === "edit") return openEditor();
  if (act === "editGuide") return openEditor("guide");
  if (act === "ramOn") { const was = ramState().on; ramSet(r => { r.on = !r.on; if (r.on && !r.start) r.start = dkey(routineDate()); });
    return toast(T(was ? "ramToastOff" : "ramToastOn"), was ? "check" : "star"); }
  if (act === "ramDays") return ramSet(r => { r.days = +el.dataset.n; });
  if (act === "weekBusy") return saveWeek(A => A ? null : { from: "08:30", to: "17:00", days: [...WEEKDAYS], say: T("awaySay") });
  if (act === "template") { closeSheet(); return openWelcome(2, true); }
  if (act === "importRoutine") return $("fileRoutine").click();
  if (act === "pasteToggle") { settingsPane = settingsPane === "paste" ? "" : "paste"; return renderSheet(true); }
  if (act === "pasteApply") return loadRoutineText($("pasteBox").value);
  if (act === "copyLog") { const txt = storeGet(ERR_KEY) || "[]"; (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast(T("copiedLog"), "check")).catch(() => toast(esc(txt).slice(0, 400), "x", 8000)); return; }
  if (act === "clearLog") { storeDel(ERR_KEY); return renderSheet(true); }
  if (act === "exportRoutine") return download(`${slug(CFG.label || "routine")}.json`, RAW);
  if (act === "eveOn") { const v = eveState(); v.on = !v.on; save(); renderEve(); toast(T(v.on ? "eveOnToast" : "eveOffToast", fmtClock(v.at)), "bell"); return renderSheet(true); }
  if (act === "badgeOn") return toggleBadge();
  if (act === "ics") return downloadText("tunas-reminders.ics", buildICS(), "text/calendar");
  if (act === "share") return shareApp();
  if (act === "shareRoutine") return shareRoutine();
  if (act === "backup") { saveBackup(); return renderSheet(true); }
  if (act === "lockBackup") return hasCrypto() ? openSheet("lock:save") : void toast(T("lockNoCrypto"), "x");
  if (act === "restore") return $("fileBackup").click();
  if (act === "sfBack") { const c = safetyCopy(); if (!c) return renderSheet(true); return restoreBackupText(JSON.stringify(c.backup), { why: "undo" }); }
  if (act === "sfDrop") { settingsPane = "sfdrop"; return renderSheet(true); }
  if (act === "sfDropNo") { settingsPane = ""; return renderSheet(true); }
  if (act === "sfDropYes") { settingsPane = ""; storeDel(SAFE_KEY); toast(T("sfDropped"), "check"); return renderSheet(true); }
  if (act === "copyData") return copyData();
  if (act === "pasteData") return pasteData();
  if (act === "sound") { toggleSound(); return renderSheet(true); }
  if (act === "checkUpdate") return checkUpdate();
}
$("sheet").addEventListener("click", e => { if (sheetId === "packs" || sheetId === "wosetup" || sheetId === "skinsetup") { const wo = e.target.closest("[data-wo]"); if (wo) { woToggle(PK.fit, wo); return renderSheet(true); }
    const sk = e.target.closest("[data-sk]"); if (sk) { skinToggle(PK.skin, sk); return renderSheet(true); }
    if (e.target.closest("[data-wosave]")) return saveWoSetup();
    if (e.target.closest("[data-sksave]")) return saveSkinSetup(); }
  if (sheetId === "packs") { const pk = e.target.closest("[data-pack]"); if (pk) { togglePack(PK.sel, pk.dataset.pack); return renderPackSheet(true); }
    if (e.target.closest("[data-packback]")) { const L = pkSteps(); PK.step = L[Math.max(0, L.indexOf(PK.step) - 1)]; return renderPackSheet(false); }
    if (e.target.closest("[data-packgo]")) return addPacksNow(); }
  const b = e.target.closest("[data-lang]"); if (b) { setLang(b.dataset.lang); return; }
  const lk = e.target.closest("[data-look]"); if (lk) { setLook(lk.dataset.look); return renderSheet(true); }
  const t = e.target.closest("[data-theme-pick]"); if (t) { pickTheme(t.dataset.themePick); renderSheet(true); } });
function readFile(input, cb, maxBytes) {
  const f = input.files && input.files[0]; if (!f) return;
  if (maxBytes && f.size > maxBytes) { input.value = ""; toast(T("errFileTooBig", maxBytes / 1e6), "x"); return; }
  const r = new FileReader();
  r.onload = () => { input.value = ""; try { cb(String(r.result)); } catch (e) { reportError("import", e, "errReadFile"); } };
  r.onerror = () => { input.value = ""; reportError("readFile", r.error, "errReadFile"); };
  r.readAsText(f);
}
$("fileRoutine").addEventListener("change", e => readFile(e.target, loadRoutineText, LIMITS.routineBytes));
// Plain backups and unlocked ones both end up here, so they get the same checks and limits.
/* Safety copy: before anything replaces this phone's progress (a backup file, pasted data, a locked backup, and later
   Save online), Tunas keeps the old progress in SAFE_KEY, so one tap in Settings > Backup puts it back. Putting it back
   is itself a restore, so it swaps: the data it replaces becomes the new safety copy. Only one copy is kept (the latest),
   it stays until the player removes it, and it never goes into backups. A phone with no progress yet makes no copy. */
const SAFE_KEY = "tunas-safety";
function safetyCopy() { try { const c = JSON.parse(storeGet(SAFE_KEY) || "null"); return c && c.backup && c.backup.app === "tunas" && c.backup.data ? c : null; } catch (e) { return null; } }
const hasProgress = () => Object.keys(store.days || {}).length > 0;
// true when a copy was kept (or nothing needed keeping); false when the phone had no room for it.
function keepSafetyCopy(why) {
  if (!hasProgress()) return true;
  const S = lastS || computeAll();
  const copy = { savedAt: new Date().toISOString(), why: why || "restore", level: S.L.n, days: Object.keys(store.days).length, backup: backupData() };
  try { localStorage.setItem(SAFE_KEY, JSON.stringify(copy)); return true; } catch (e) { logError("safety", e); return false; }
}
function safetyHTML() {
  const c = safetyCopy(); if (!c) return "";
  const when = new Date(c.savedAt).toLocaleDateString(locale(), { day: "numeric", month: "short", year: "numeric" });
  return `<div class="set-group sf-box"><h3>${I.shield || ""}${T("sfTitle")}</h3><p>${T("sfHas", esc(when), +c.level || 1, +c.days || 0)}</p>
    ${settingsPane === "sfdrop" ? `<div class="confirm" role="group"><span>${T("sfDropQ")}</span><button class="btn small danger" type="button" data-act="sfDropYes">${T("sfDropBtn")}</button><button class="btn ghost small" type="button" data-act="sfDropNo">${T("keep")}</button></div>`
      : `<div class="row"><button class="btn small" type="button" data-act="sfBack">${T("sfBack")}</button><button class="btn ghost small" type="button" data-act="sfDrop">${T("sfDropBtn")}</button></div>`}</div>`;
}
function restoreBackupText(text, opts) {
  if (new TextEncoder().encode(text).length > LIMITS.backupBytes) return void toast(T("errFileTooBig", LIMITS.backupBytes / 1e6), "x");
  let b; try { b = JSON.parse(text); } catch (err) { return toast(T("notBackup"), "x"); }
  if (!b || b.app !== "tunas" || !b.data || typeof b.data.days !== "object") return toast(T("notBackup"), "x");
  // Keep the current progress first. No room for it? Ask, rather than replacing it with no way back.
  const kept = hasProgress();
  if (!(opts && opts.noCopy) && !keepSafetyCopy(opts && opts.why)) {
    return void toast(T("sfNoRoom"), "x", 9000, { label: T("sfAnyway"), fn: () => restoreBackupText(text, { ...opts, noCopy: true }) }); }
  // Restore only if it can actually be saved; otherwise keep the current data untouched.
  const prevStore = store; store = b.data; normStore(); store.welcomed = true;
  if (!save()) { store = prevStore; return; }
  if (b.routine && !validateRoutine(b.routine)) { if (saveRoutine(clampText(b.routine))) renderGuide(); }
  if (!$("welcome").hidden) closeWelcome();
  lastS = null; prevCleared = null; paintMascot(); refresh(true);
  const copied = kept && !(opts && opts.noCopy);
  toast(opts && opts.toast ? T(opts.toast) + (copied ? " " + T("sfKeptNote") : "") : copied ? T(opts && opts.why === "undo" ? "sfSwapped" : "sfRestored") : T("restored"), "check", kept ? 6500 : undefined);
  if (sheetId === "settings") renderSheet(true);
  return true;
}
// Locked files are bigger (base64), so the file limit here is higher; plain ones are held to 4 MB in restoreBackupText.
$("fileBackup").addEventListener("change", e => readFile(e.target, text => {
  let b = null; try { b = JSON.parse(text); } catch (err) {}
  if (b && b.tunas === "enc-backup") return openLocked(b);
  restoreBackupText(text);
}, LIMITS.lockedBytes));
/* ================= Bottom navigation ================= */
// Four tabs: Today (what to do now), Quests (what you can win), Progress (how it's going) and Me (you, your stuff,
// your routine and settings). They're one tap away, even with a sheet open; the tab bar sits above sheets.
const ROUTINE_SHEETS = ["routine", "editor", "packs", "wosetup", "skinsetup"];
const tabOf = id => !id ? "home" : id.startsWith("habit:") ? tabOf(parentOf()) : id === "quests" ? "quests" : id === "history" || id.startsWith("day:") ? "history"
  : id === "me" || id === "money" || id === "roadmap" || id === "settings" || id.startsWith("lock:") || ROUTINE_SHEETS.includes(id) ? "me" : "home";
function syncTabs() {
  const cur = tabOf(sheetId);
  if (sheetId) { const pg = isPage(sheetId); $("sheet").classList.toggle("page", pg); document.body.classList.toggle("page-open", pg);
    $("sheet").setAttribute("aria-modal", String(!pg)); }
  document.querySelectorAll("#tabbar [data-tab]").forEach(b => { if (b.dataset.tab === cur) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
  questDot();
}
function goTab(tab) {
  if (sheetId === "editor" && ED && ED.dirty) return requestCloseEditor(); // unsaved edits ask first
  // Today is always one tap away, however deep the open page is (closeSheet alone only steps back one level).
  if (tab === "home") { if (sheetId) { subPane = ""; sheetStack = []; closeSheet(); } else window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" }); return; }
  if (sheetId === tab && subPane) return closeSheet(); // tapping the tab again goes back to the page's top level
  if (sheetId === tab) { $("shBody").scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" }); return; }
  audio(); subPane = ""; if (tab === "settings" || tab === "routine") settingsPane = "";
  if (!sheetId) return openSheet(tab);
  // Switch the open sheet in place: no close-and-reopen animation, back button still closes it.
  sheetStack = []; ED = null; lockedFile = null; sheetId = tab; renderSheet(false); $("shBody").scrollTop = 0;
  const x = $("shClose"); x && x.focus({ preventScroll: true });
}
$("tabbar").addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (b) goTab(b.dataset.tab); });
// A row or button that opens another page from inside this one (Me > Settings, Me > My routine); back returns here.
$("sheet").addEventListener("click", e => { const o = e.target.closest("[data-open]"); if (o && sheetId) { audio(); openSheet(o.dataset.open); if (o.dataset.openSub) openSub(o.dataset.openSub); } });
["Home", "Quests", "History", "Me"].forEach((k, n) => { $("tb" + k).innerHTML = I[["home", "star", "chart", "sprout"][n]]; });

/* ================= Routine editor ================= */
let ED = null, draftTimer = null;
const DRAFT_KEY = "tunas-editor-draft";
function openEditor(tab) {
  const draft = clone(RAW); draft.focus ||= {}; draft.workouts ||= {}; draft.weekly ||= []; draft.tips ||= [];
  draft.guide = draft.guide && typeof draft.guide === "object" ? draft.guide : { title: "", sections: [] };
  draft.guide.title ||= ""; draft.guide.sections = (draft.guide.sections || []).map(g => ({ ...g, title: g.title || "", lines: g.lines || [] }));
  const base = JSON.stringify(draft);
  // A draft left from last time (app closed, phone died, crash)? Offer to bring it back.
  let offer = null; const saved = loadJSON(DRAFT_KEY, v => v && v.draft && Array.isArray(v.draft.blocks)).value;
  if (saved && JSON.stringify(saved.draft) !== base) offer = saved; else if (saved) storeDel(DRAFT_KEY);
  ED = { draft, base, dirty: false, ask: false, offer, tab: ["sections", "workouts", "weekly", "guide"].includes(tab) ? tab : "sections", day: routineDate().getDay(), more: new Set(), iconFor: null, confirm: null, focusTo: null };
  ED.from = sheetId; // where to go back to: the Routine page, or Today when opened from the path card
  if (sheetId) { sheetId = "editor"; renderSheet(false); } else openSheet("editor");
  $("shBody").scrollTop = 0;
}
// Mark the draft as changed and cache it on the phone (debounced), so nothing is lost before Save.
function markDirty() {
  if (!ED) return;
  ED.dirty = JSON.stringify(ED.draft) !== ED.base;
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => { if (!ED) return; if (ED.dirty) storeSet(DRAFT_KEY, JSON.stringify({ draft: ED.draft, at: Date.now() })); else storeDel(DRAFT_KEY); }, 400);
  const hint = $("edDirty"); if (hint) hint.hidden = !ED.dirty;
}
function requestCloseEditor() {
  if (!ED) return;
  if (ED.dirty) { ED.ask = true; renderEditor(true); const f = document.querySelector(".ed-foot"); f && f.scrollIntoView({ block: "end" }); const k = $("edKeepBtn"); k && k.focus({ preventScroll: true }); return; }
  exitEditor(false);
}
function exitEditor(discard) { clearTimeout(draftTimer); if (discard) storeDel(DRAFT_KEY); const home = ED && ED.from == null; ED = null;
  if (home) return closeSheet();
  sheetId = "routine"; renderSheet(false); }
function getPath(obj, path) { return path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj); }
function setPath(obj, path, val) {
  const ks = path.split("."); let o = obj;
  ks.slice(0, -1).forEach((k, i) => { if (o[k] == null) o[k] = /^\d+$/.test(ks[i + 1]) && Array.isArray(o) ? [] : {}; o = o[k]; });
  o[ks[ks.length - 1]] = val;
}
const edBtn = (act, attrs, icon, label, cls) => `<button class="ed-mini${cls ? " " + cls : ""}" type="button" data-ed="${act}" ${attrs} aria-label="${label}" title="${label}">${icon}</button>`;
function delBtn(key, attrs) {
  const sure = ED.confirm === key;
  return `<button class="ed-mini danger${sure ? " sure" : ""}" type="button" data-ed="del" data-key="${key}" ${attrs} aria-label="${T("edDelete")}">${sure ? T("edSure") : I.x}</button>`;
}
function renderEditor(keep) {
  const body = $("shBody"), top = keep ? body.scrollTop : 0, D = ED.draft;
  $("shHead").innerHTML = sheetHead("cog", T("edTitle"), `${T("edSub")} <span class="ed-dirty" id="edDirty" ${ED.dirty ? "" : "hidden"}>● ${T("edUnsaved")}</span>`, null, "--green");
  $("shHead").querySelector(".sh-ico").innerHTML = I.pencil;
  $("shClose").onclick = requestCloseEditor;
  const TAB_T = { sections: "edSections", workouts: "edWorkouts", weekly: "edWeekly", guide: "edGuide" };
  const tabs = Object.keys(TAB_T).map(t => `<button type="button" data-ed="tab" data-tab="${t}" aria-pressed="${ED.tab === t}">${T(TAB_T[t])}</button>`).join("");
  let h = ED.offer ? `<div class="ed-restore" role="status"><div><b>${T("edRestoreQ", esc(new Date(ED.offer.at).toLocaleString(locale(), { weekday: "short", hour: "numeric", minute: "2-digit" })))}</b></div>
    <div class="row"><button class="btn small" type="button" data-ed="restoreDraft">${T("edRestore")}</button><button class="btn ghost small danger-ghost" type="button" data-ed="dropDraft">${T("edDiscard")}</button></div></div>` : "";
  h += `<div class="seg" role="group">${tabs}</div>`;
  if (ED.tab === "sections") {
    const woDays = Object.keys(D.workouts || {}).length;
    h += `<p class="ed-help">${T("edStarHelp")}</p>`;
    D.blocks.forEach((b, bi) => {
      h += `<div class="ed-sec">
        <div class="ed-row"><button class="ed-ico" type="button" data-ed="iconMenu" data-bi="${bi}" aria-label="${T("edIcon")}">${I[b.icon] || I.star}</button>
          <input class="field" data-path="blocks.${bi}.title" value="${esc(b.title)}" placeholder="${T("edSectionPh")}" ${ED.focusTo === `blocks.${bi}.title` ? "data-autofocus" : ""}>
          ${edBtn("secUp", `data-bi="${bi}"`, I.up, T("edUp"))}${edBtn("secDown", `data-bi="${bi}"`, I.down, T("edDown"))}${delBtn(`sec.${bi}`, `data-bi="${bi}"`)}</div>
        ${ED.iconFor === bi ? `<div class="icon-pick">${ICON_CHOICES.map(ic => `<button type="button" class="ed-ico${b.icon === ic ? " sel" : ""}" data-ed="setIcon" data-bi="${bi}" data-icon="${ic}" aria-label="${ic}">${I[ic]}</button>`).join("")}</div>` : ""}
        <div class="ed-times"><label>${T("edStarts")}<input class="field" type="time" data-path="blocks.${bi}.from" value="${esc(hhmm(tm(b.from, 360)))}"></label>
          <label>${T("edEnds")}<input class="field" type="time" data-path="blocks.${bi}.to" value="${esc(hhmm(tm(b.to, 480)))}"></label>
          <label>${T("edRemind")}<input class="field" type="time" data-path="blocks.${bi}.remind" value="${esc(hhmm(tm(b.remind, tm(b.from, 360))))}"></label></div>`;
      (b.items || []).forEach((it, ii) => {
        const mk = `${bi}.${ii}`, open = ED.more.has(mk), p = `blocks.${bi}.items.${ii}`;
        h += `<div class="ed-item"><div class="ed-row">
            <button class="ed-star${it.quest ? " on" : ""}" type="button" data-ed="star" data-bi="${bi}" data-ii="${ii}" aria-pressed="${!!it.quest}" aria-label="${T("edStar")}" title="${T("edStar")}">★</button>
            ${it.useFocus ? `<div class="ed-focus-t">${esc(T("edFocus"))}</div>` : `<textarea class="field ed-name" rows="1" data-path="${p}.title" placeholder="${T("edHabitPh")}" ${ED.focusTo === p + ".title" ? "data-autofocus" : ""}>${esc(it.title)}</textarea>`}
            <input class="field ed-time" data-path="${p}.time" value="${esc(it.time || "")}" placeholder="${T("edTimeAny")}" aria-label="${T("edTimePh")}">
            ${edBtn("more", `data-bi="${bi}" data-ii="${ii}" aria-expanded="${open}"`, I.dots, T("edMore"))}</div>
          ${open ? `<div class="ed-more">
            ${it.useFocus ? `<p>${T("edFocusEdit")}</p>${[1,2,3,4,5,6,0].map(k => `<label class="ed-flabel">${weekdayName(k, "short")}<input class="field" data-path="focus.${k}.title" value="${esc(((D.focus || {})[k] || {}).title || "")}" placeholder="${T("edFocusPh")}"></label>`).join("")}`
              : `<input class="field" data-path="${p}.note" value="${esc(it.note || "")}" placeholder="${T("edNotePh")}">`}
            ${showOnHTML(it, bi, ii, D)}
            <label class="ed-count">${T("edCount")}<input class="field" type="number" inputmode="numeric" min="0" max="99" step="1" data-path="${p}.target" value="${goalOf(it.target) || ""}" placeholder="–"></label>
            <p class="ed-count-help">${T("edCountHelp")}</p>
            <label class="ed-check"><input type="checkbox" data-ed-check="alt" data-bi="${bi}" data-ii="${ii}" ${it.everyOtherDay ? "checked" : ""}>${T("edAlt")}</label>
            <label class="ed-check"><input type="checkbox" data-ed-check="skip" data-bi="${bi}" data-ii="${ii}" ${it.hideOnDays && it.hideOnDays.length ? "checked" : ""} ${woDays ? "" : "disabled"}>${T("edSkipWo")}</label>
            ${it.useFocus ? "" : `<label class="ed-check"><input type="checkbox" data-ed-check="ex" data-bi="${bi}" data-ii="${ii}" ${edIsEx(it) ? "checked" : ""}>${T("edEx")}</label><p class="ed-count-help">${T("edExHelp")}</p>`}
            <div class="ed-row">${edBtn("itemUp", `data-bi="${bi}" data-ii="${ii}"`, I.up, T("edUp"))}${edBtn("itemDown", `data-bi="${bi}" data-ii="${ii}"`, I.down, T("edDown"))}${delBtn(`item.${bi}.${ii}`, `data-bi="${bi}" data-ii="${ii}"`)}</div>
          </div>` : ""}</div>`;
      });
      h += `<button class="btn ghost small ed-add" type="button" data-ed="addItem" data-bi="${bi}">${I.plus}${T("edAddHabit")}</button></div>`;
    });
    h += `<button class="btn ghost ed-add" type="button" data-ed="addSec">${I.plus}${T("edAddSection")}</button>`;
  } else if (ED.tab === "workouts") {
    const k = ED.day, W = D.workouts[k];
    h += `<p class="ed-help">${T("edDayLabel")}</p><div class="ed-days">${[1,2,3,4,5,6,0].map(x => `<button type="button" class="ed-day${x === k ? " sel" : ""}${D.workouts[x] ? " has" : ""}" data-ed="day" data-k="${x}" aria-pressed="${x === k}">${weekdayName(x, "short")}</button>`).join("")}</div>`;
    if (!W) h += `<button class="btn ed-add" type="button" data-ed="addWo">${I.plus}${T("edAddWorkout", weekdayName(k))}</button>`;
    else {
      h += `<div class="ed-sec"><label class="ed-flabel wide">${T("edWoName")}<input class="field" data-path="workouts.${k}.name" value="${esc(W.name)}"></label>
        <div class="ed-times two"><label>${T("edWoAfter")}<select class="field" data-path="workouts.${k}.after">${D.blocks.map(b => `<option value="${esc(b.id)}" ${slug(W.after) === slug(b.id) ? "selected" : ""}>${esc(b.title)}</option>`).join("")}</select></label>
          <label>${T("edWoTime")}<input class="field" type="time" data-path="workouts.${k}.from" value="${esc(hhmm(tm(W.from, tm(W.remind, 1080))))}"></label></div>`;
      (W.exercises || []).forEach((ex, ei) => {
        const p = `workouts.${k}.exercises.${ei}`;
        h += `<div class="ed-item"><div class="ed-row"><input class="field" data-path="${p}.name" value="${esc(ex.name)}" placeholder="${T("edExPh")}" ${ED.focusTo === p + ".name" ? "data-autofocus" : ""}>${delBtn(`ex.${k}.${ei}`, `data-k="${k}" data-ei="${ei}"`)}</div>
          <div class="ed-row"><input class="field ed-time" data-path="${p}.reps" value="${esc(ex.reps || "")}" placeholder="${T("edRepsPh")}" aria-label="${T("reps")}"><input class="field ed-time" data-path="${p}.rest" value="${esc(ex.rest || "")}" placeholder="${T("edRestPh")}" aria-label="${T("rest")}">
            <label class="ed-check"><input type="checkbox" data-ed-check="bw" data-k="${k}" data-ei="${ei}" ${ex.bodyweight ? "checked" : ""}>${T("edBW")}</label>
            ${edBtn("exUp", `data-k="${k}" data-ei="${ei}"`, I.up, T("edUp"))}${edBtn("exDown", `data-k="${k}" data-ei="${ei}"`, I.down, T("edDown"))}</div></div>`;
      });
      h += `<button class="btn ghost small ed-add" type="button" data-ed="addEx" data-k="${k}">${I.plus}${T("edAddEx")}</button>
        <div class="ed-row">${ED.confirm === `wo.${k}` ? `<button class="btn small danger-btn" type="button" data-ed="del" data-key="wo.${k}" data-k="${k}">${T("edSure")}</button>` : `<button class="btn ghost small danger-ghost" type="button" data-ed="del" data-key="wo.${k}" data-k="${k}">${T("edRemoveWo")}</button>`}</div></div>`;
    }
  } else if (ED.tab === "guide") {
    h += guideEditorHTML(D);
  } else {
    h += `<p class="ed-help">${T("edWeeklyHelp")}</p>`;
    D.weekly.forEach((w, wi) => {
      h += `<div class="ed-row ed-wk"><input class="field" data-path="weekly.${wi}.title" value="${esc(w.title)}" placeholder="${T("edWeeklyPh")}" ${ED.focusTo === `weekly.${wi}.title` ? "data-autofocus" : ""}>${delBtn(`wk.${wi}`, `data-wi="${wi}"`)}</div>`;
    });
    h += `<button class="btn ghost small ed-add" type="button" data-ed="addWeekly">${I.plus}${T("edAddWeekly")}</button>`;
  }
  h += ED.ask
    ? `<div class="ed-foot ask" role="alertdialog" aria-labelledby="edAskT"><div class="ed-ask-t"><b id="edAskT">${T("edDiscardQ")}</b><span>${T("edDiscardSub")}</span></div>
        <div class="ed-ask-row"><button class="btn ghost" type="button" data-ed="keep" id="edKeepBtn">${T("edKeep")}</button><button class="btn danger-btn" type="button" data-ed="discard">${T("edDiscard")}</button><button class="btn" type="button" data-ed="save">${T("save")}</button></div></div>`
    : `<div class="ed-foot"><button class="btn ghost" type="button" data-ed="cancel">${T("cancel")}</button><button class="btn" type="button" data-ed="save">${T("save")}</button></div>`;
  body.innerHTML = h; body.querySelectorAll("textarea.ed-name").forEach(fitName); if (keep) body.scrollTop = top;
  const af = body.querySelector("[data-autofocus]"); if (af) { af.focus(); af.scrollIntoView({ block: "center" }); } ED.focusTo = null;
}
// Guide tab: the routine's guide (titled sections of lines) and its daily tips.
function guideEditorHTML(D) {
  const G = D.guide, line = (path, val, ph, af) => `<textarea class="field ed-name ed-line" rows="1" data-path="${path}" placeholder="${ph}" ${af ? "data-autofocus" : ""}>${esc(val)}</textarea>`;
  let h = `<p class="ed-help">${T("edGuideHelp")}</p>
    <label class="ed-flabel wide">${T("edGuideTitle")}<input class="field" data-path="guide.title" value="${esc(G.title)}" placeholder="${T("guide")}"></label>`;
  G.sections.forEach((g, si) => {
    const p = `guide.sections.${si}`;
    h += `<div class="ed-sec"><div class="ed-row"><input class="field" data-path="${p}.title" value="${esc(g.title)}" placeholder="${T("edGSecPh")}" ${ED.focusTo === p + ".title" ? "data-autofocus" : ""}>
      ${edBtn("gsecUp", `data-si="${si}"`, I.up, T("edUp"))}${edBtn("gsecDown", `data-si="${si}"`, I.down, T("edDown"))}${delBtn(`gsec.${si}`, "")}</div>`;
    g.lines.forEach((l, li) => {
      h += `<div class="ed-row ed-gline">${line(`${p}.lines.${li}`, l, T("edGLinePh"), ED.focusTo === `${p}.lines.${li}`)}
        ${edBtn("glineUp", `data-si="${si}" data-li="${li}"`, I.up, T("edUp"))}${delBtn(`gline.${si}.${li}`, "")}</div>`;
    });
    h += `<button class="btn ghost small ed-add" type="button" data-ed="glineAdd" data-si="${si}">${I.plus}${T("edAddLine")}</button></div>`;
  });
  h += `<button class="btn ghost ed-add" type="button" data-ed="gsecAdd">${I.plus}${T("edAddGSec")}</button>
    <h4 class="ed-subh">${T("edTips")}</h4><p class="ed-help">${T("edTipsHelp")}</p>`;
  D.tips.forEach((tp, ti) => {
    h += `<div class="ed-row ed-gline">${line(`tips.${ti}`, tp, T("edTipPh"), ED.focusTo === `tips.${ti}`)}
      ${edBtn("tipUp", `data-ti="${ti}"`, I.up, T("edUp"))}${edBtn("tipDown", `data-ti="${ti}"`, I.down, T("edDown"))}${delBtn(`tip.${ti}`, "")}</div>`;
  });
  return h + `<button class="btn ghost small ed-add" type="button" data-ed="tipAdd">${I.plus}${T("edAddTip")}</button>`;
}
// When a habit shows: every day, work days, days off, or picked weekdays (0 = Sunday).
function showOnHTML(it, bi, ii, D) {
  const mode = it.days === "work" || it.days === "off" ? it.days : weekdays(it.onDays) ? "pick" : "all", hasWork = !!D.away;
  const opt = (v, label) => `<button type="button" class="day-chip" data-ed="showOn" data-v="${v}" data-bi="${bi}" data-ii="${ii}" aria-pressed="${mode === v}">${label}</button>`;
  const on = weekdays(it.onDays) || [];
  return `<div class="ed-show"><span class="ed-show-l">${T("showOn")}</span><div class="show-opts" role="group" aria-label="${T("showOn")}">${opt("all", T("dEvery"))}${hasWork ? opt("work", T("dWork")) + opt("off", T("dOff")) : ""}${opt("pick", T("dPick"))}</div>
    ${mode === "pick" ? `<div class="day-chips">${[1, 2, 3, 4, 5, 6, 0].map(k => `<button type="button" class="day-chip" data-ed="dayChip" data-k="${k}" data-bi="${bi}" data-ii="${ii}" aria-pressed="${on.includes(k)}">${weekdayName(k, "short")}</button>`).join("")}</div>` : ""}</div>`;
}
function swap(arr, i, j) { if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; }
// Habit names wrap onto a second line instead of being cut off; they stay single-line text.
function fitName(t) { if (!t.offsetParent) return; t.style.height = "auto"; t.style.height = t.scrollHeight + 4 + "px"; }
function editorInput(e) {
  const t = e.target, path = t.dataset && t.dataset.path; if (!path || !ED) return;
  if (t.tagName === "TEXTAREA" && t.classList.contains("ed-name")) { if (/[\r\n]/.test(t.value)) t.value = t.value.replace(/[\r\n]+/g, " "); fitName(t); }
  setPath(ED.draft, path, String(t.value).slice(0, LIMITS.text));
  if (/^blocks\.\d+\.items\.\d+\.target$/.test(path)) { const ks = path.split("."), it = ED.draft.blocks[+ks[1]].items[+ks[3]], g = goalOf(t.value); if (g) it.target = g; else delete it.target; }
  let m = /^blocks\.(\d+)\.(from|to)$/.exec(path); if (m) ED.draft.blocks[+m[1]]._rangeDirty = true;
  m = /^workouts\.(\d+)\.from$/.exec(path); if (m) ED.draft.workouts[m[1]]._timeDirty = true;
  markDirty();
}
function editorClick(e) {
  const chk = e.target.closest("[data-ed-check]");
  if (chk) {
    const D = ED.draft, kind = chk.dataset.edCheck;
    if (kind === "alt") { const it = D.blocks[+chk.dataset.bi].items[+chk.dataset.ii]; it.everyOtherDay = chk.checked; }
    if (kind === "ondays" && !chk.checked) { delete D.blocks[+chk.dataset.bi].items[+chk.dataset.ii].onDays; markDirty(); return renderEditor(true); }
    if (kind === "skip") { const it = D.blocks[+chk.dataset.bi].items[+chk.dataset.ii]; it.hideOnDays = chk.checked ? Object.keys(D.workouts || {}).map(Number) : []; }
    if (kind === "ex") { D.blocks[+chk.dataset.bi].items[+chk.dataset.ii].exercise = chk.checked; }
    if (kind === "bw") { D.workouts[chk.dataset.k].exercises[+chk.dataset.ei].bodyweight = chk.checked; }
    markDirty(); return;
  }
  const b = e.target.closest("[data-ed]"); if (!b) return;
  const D = ED.draft, a = b.dataset.ed, bi = +b.dataset.bi, ii = +b.dataset.ii, k = b.dataset.k, ei = +b.dataset.ei, si = +b.dataset.si, li = +b.dataset.li, ti = +b.dataset.ti;
  const full = (n, max) => { if (n >= max) { toast(T("errGuideBig"), "x"); return true; } return false; };
  if (a !== "del") ED.confirm = null;
  if (a !== "keep" && a !== "discard" && a !== "save") ED.ask = false;
  const tooMany = n => { if (n >= LIMITS.items) { toast(T("errTooBig"), "x"); return true; } return false; };
  switch (a) {
    case "keep": ED.ask = false; break;
    case "discard": return exitEditor(true);
    case "restoreDraft": ED.draft = ED.offer.draft; ED.offer = null; ED.more.clear(); break;
    case "dropDraft": ED.offer = null; storeDel(DRAFT_KEY); break;
    case "tab": ED.tab = b.dataset.tab; break;
    case "iconMenu": ED.iconFor = ED.iconFor === bi ? null : bi; break;
    case "setIcon": D.blocks[bi].icon = b.dataset.icon; ED.iconFor = null; break;
    case "secUp": swap(D.blocks, bi, bi - 1); ED.more.clear(); break;
    case "secDown": swap(D.blocks, bi, bi + 1); ED.more.clear(); break;
    case "addSec": { if (D.blocks.length >= LIMITS.sections) { toast(T("errTooBig"), "x"); break; } const from = 12 * 60; D.blocks.push({ id: uid(), title: T("edNewSection"), icon: "star", from: hhmm(from), to: hhmm(from + 60), remind: hhmm(from), _rangeDirty: true, items: [{ id: uid(), title: "" }] });
      ED.focusTo = `blocks.${D.blocks.length - 1}.title`; break; }
    case "addItem": if (tooMany(D.blocks[bi].items.length)) break; D.blocks[bi].items.push({ id: uid(), title: "", time: "" }); ED.focusTo = `blocks.${bi}.items.${D.blocks[bi].items.length - 1}.title`; break;
    case "star": { const it = D.blocks[bi].items[ii]; it.quest = !it.quest; break; }
    case "showOn": { const it = D.blocks[bi].items[ii], v = b.dataset.v; delete it.days;
      if (v === "work" || v === "off") { it.days = v; delete it.onDays; }
      else if (v === "pick") it.onDays = weekdays(it.onDays) || (D.away ? (weekdays(D.away.days) || WEEKDAYS) : WEEKDAYS);
      else delete it.onDays;
      break; }
    case "dayChip": { const it = D.blocks[bi].items[ii], k = +b.dataset.k, cur = weekdays(it.onDays) || [0, 1, 2, 3, 4, 5, 6];
      const next = cur.includes(k) ? cur.filter(x => x !== k) : [...cur, k];
      if (!next.length) { toast(T("dOneDay"), "x"); break; }
      if (next.length === 7) delete it.onDays; else it.onDays = next.sort();
      break; }
    case "more": { const key = `${bi}.${ii}`; ED.more.has(key) ? ED.more.delete(key) : ED.more.add(key); break; }
    case "itemUp": swap(D.blocks[bi].items, ii, ii - 1); ED.more.clear(); ED.more.add(`${bi}.${Math.max(0, ii - 1)}`); break;
    case "itemDown": swap(D.blocks[bi].items, ii, ii + 1); ED.more.clear(); ED.more.add(`${bi}.${Math.min(D.blocks[bi].items.length - 1, ii + 1)}`); break;
    case "day": ED.day = +k; break;
    case "addWo": { const after = (D.blocks.find(x => tm(x.from, 0) >= 15 * 60) || D.blocks[D.blocks.length - 1]).id;
      D.workouts[ED.day] = { name: T("edNewWorkout"), when: "", from: "18:00", to: "19:15", remind: "18:00", after, _timeDirty: true, exercises: [{ id: uid(), name: "", reps: "8–12", rest: "60s", bodyweight: true }] };
      ED.focusTo = `workouts.${ED.day}.exercises.0.name`; break; }
    case "addEx": D.workouts[k].exercises.push({ id: uid(), name: "", reps: "8–12", rest: "60s", bodyweight: true }); ED.focusTo = `workouts.${k}.exercises.${D.workouts[k].exercises.length - 1}.name`; break;
    case "exUp": swap(D.workouts[k].exercises, ei, ei - 1); break;
    case "exDown": swap(D.workouts[k].exercises, ei, ei + 1); break;
    case "addWeekly": D.weekly.push({ id: uid(), title: "" }); ED.focusTo = `weekly.${D.weekly.length - 1}.title`; break;
    case "gsecAdd": if (full(D.guide.sections.length, LIMITS.guideSections)) break; D.guide.sections.push({ title: "", lines: [""] }); ED.focusTo = `guide.sections.${D.guide.sections.length - 1}.title`; break;
    case "gsecUp": swap(D.guide.sections, si, si - 1); break;
    case "gsecDown": swap(D.guide.sections, si, si + 1); break;
    case "glineAdd": { const L = D.guide.sections[si].lines; if (full(L.length, LIMITS.guideLines)) break; L.push(""); ED.focusTo = `guide.sections.${si}.lines.${L.length - 1}`; break; }
    case "glineUp": swap(D.guide.sections[si].lines, li, li - 1); break;
    case "tipAdd": if (full(D.tips.length, LIMITS.tips)) break; D.tips.push(""); ED.focusTo = `tips.${D.tips.length - 1}`; break;
    case "tipUp": swap(D.tips, ti, ti - 1); break;
    case "tipDown": swap(D.tips, ti, ti + 1); break;
    case "del": {
      const key = b.dataset.key;
      if (ED.confirm !== key) { ED.confirm = key; break; }
      ED.confirm = null; ED.more.clear();
      const [kind, x, y] = key.split(".");
      if (kind === "sec") D.blocks.splice(+x, 1);
      else if (kind === "item") D.blocks[+x].items.splice(+y, 1);
      else if (kind === "ex") D.workouts[x].exercises.splice(+y, 1);
      else if (kind === "wo") delete D.workouts[x];
      else if (kind === "wk") D.weekly.splice(+x, 1);
      else if (kind === "gsec") D.guide.sections.splice(+x, 1);
      else if (kind === "gline") D.guide.sections[+x].lines.splice(+y, 1);
      else if (kind === "tip") D.tips.splice(+x, 1);
      break; }
    case "cancel": return requestCloseEditor();
    case "save": return saveEditor();
  }
  markDirty();
  renderEditor(true);
}
function saveEditor() {
  const r = clone(ED.draft);
  r.blocks = (r.blocks || []).map(b => {
    b.title = String(b.title || "").trim() || T("edNewSection"); b.id = b.id || uid();
    b.items = (b.items || []).filter(i => i.useFocus || String(i.title || "").trim()).map(i => { i.id = i.id || uid(); i.title = String(i.title || "").trim(); if (!i.note) delete i.note; return i; });
    if (b._rangeDirty) b.range = fmtRange(tm(b.from, 0), tm(b.to, 0));
    delete b._rangeDirty; return b;
  }).filter(b => b.items.length);
  if (!r.blocks.length) { toast(T("needSection"), "x"); return; }
  const ids = r.blocks.map(b => b.id);
  Object.keys(r.workouts || {}).forEach(k => {
    const w = r.workouts[k];
    w.exercises = (w.exercises || []).filter(x => String(x.name || "").trim()).map(x => { x.id = x.id || uid(); return x; });
    if (!w.exercises.length) { delete r.workouts[k]; return; }
    w.name = String(w.name || "").trim() || T("edNewWorkout");
    if (!ids.includes(w.after)) w.after = ids[ids.length - 1];
    if (w._timeDirty) { const f = tm(w.from, 1080); w.from = hhmm(f); w.to = hhmm(f + 75); w.remind = hhmm(f); w.when = fmtClock(f); }
    delete w._timeDirty;
  });
  r.weekly = (r.weekly || []).filter(w => String(w.title || "").trim()).map(w => { w.id = w.id || uid(); return w; });
  const trimmed = a => (a || []).map(x => String(x || "").trim()).filter(Boolean);
  r.tips = trimmed(r.tips);
  const gs = ((r.guide || {}).sections || []).map(g => ({ ...g, title: String(g.title || "").trim(), lines: trimmed(g.lines) })).filter(g => g.title || g.lines.length).map(g => ({ ...g, title: g.title || T("guide") }));
  r.guide = gs.length ? { ...r.guide, title: String(r.guide.title || "").trim(), sections: gs } : null;
  if (RAW_IS_DEFAULT || !r.label) r.label = T("myRoutine");
  const err = validateRoutine(r); if (err) { toast(esc(err), "x"); return; }
  if (!saveRoutine(clampText(r))) return; // error already shown; the draft stays open and cached
  clearTimeout(draftTimer); storeDel(DRAFT_KEY);
  ED = null; lastS = null; prevCleared = null; store.welcomed = true; save();
  renderGuide(); closeSheet(); refresh(); toast(T("saved"), "check"); sfx("clear"); jump($("mascot"));
}

/* ================= Welcome ================= */
const newWel = (step, switching) => ({ step: step || 1, tpls: new Set(["worker"]), includeWo: true, switching: !!switching, name: switching ? (CFG.name || "") : "",
  packs: new Set(), fit: normFit(RAW.fitness), skin: normSkin(RAW.skin), wake: (RAW.day && RAW.day.wake) || "06:30", sleep: (RAW.day && RAW.day.sleep) || "23:00", busy: true, busyFrom: "08:30", busyTo: "17:00",
  workDays: (RAW.away && weekdays(RAW.away.days)) || [...WEEKDAYS] });
let WEL = newWel(1);
function countHabits(r) { return (r.blocks || []).reduce((s, b) => s + (b.items || []).length, 0); }
function openWelcome(step, switching, shared) {
  WEL = newWel(step, switching); if (shared) WEL.shared = shared;
  $("welcome").hidden = false; document.body.classList.add("locked"); renderWelcome();
}
function closeWelcome() { welShown = null; $("welcome").hidden = true; document.body.classList.remove("locked"); }
// Each step redraws the whole screen. To keep keyboard and screen-reader users in place, a redraw on the same step puts
// focus back on the control they used (a toggle, a language), and a new step puts it on the step's title.
let welShown = null;
function welKey(el) {
  const a = document.activeElement; if (!a || !el.contains(a)) return "";
  if (a.id) return "#" + a.id;
  return [...a.attributes].filter(x => x.name.startsWith("data-")).map(x => `[${x.name}="${CSS.escape(x.value)}"]`).join("");
}
function welFocus(el, key) {
  const h = el.querySelector("h2"); if (h) { h.id = "welT"; h.tabIndex = -1; el.setAttribute("aria-labelledby", "welT"); }
  const same = welShown === WEL.step && key ? el.querySelector(key) : null; welShown = WEL.step;
  const to = same || h; if (to) to.focus({ preventScroll: true });
}
function renderWelcome() {
  const el = $("welcome"), key = welKey(el);
  if (WEL.step === 1) {
    el.innerHTML = `<div class="w-in"><div class="mascot cheer" id="wMascot">${mascotSVG()}</div><h2 class="green">${T("wHi")}</h2><p>${T("wSub")}</p>
      ${IOS && STANDALONE ? `<div class="w-ios"><span>${T("wPasteIOS")}</span><button class="btn small" type="button" data-wpaste>${T("pasteData")}</button></div>` : ""}
      ${segLang("wLang")}
      <div class="w-label">${T("wTheme")}</div>${themePicker()}
      <label class="w-label" for="wName">${T("wNameQ")}</label><input class="field w-name" id="wName" value="${esc(WEL.name)}" placeholder="${T("namePh")}" maxlength="30" autocomplete="given-name">
      <button class="btn" type="button" id="wNext">${T("next")}</button>
      <div class="w-links"><button class="linkish" type="button" id="wBackup">${T("wHaveBackup")}</button><button class="linkish" type="button" id="wPaste">${T("pasteData")}</button></div>
</div>`;
    $("wBackup").onclick = () => $("fileBackup").click();
    el.querySelectorAll("#wPaste, [data-wpaste]").forEach(b => b.onclick = pasteData);
    $("wName").addEventListener("input", e => { WEL.name = e.target.value; });
    $("wName").addEventListener("keydown", e => { if (e.key === "Enter") $("wNext").click(); });
    $("wNext").onclick = () => { WEL.step = 2; renderWelcome(); };
    jump($("wMascot"));
  } else if (WEL.step === 2) { renderWelcomePacks(el);
  } else if (WEL.step === 3) { renderWelcomeDay(el);
  } else if (WEL.step === "wo") { renderWelcomeWorkout(el);
  } else if (WEL.step === "skin") { renderWelcomeSkin(el);
  } else if (WEL.step === "shared") { renderWelcomeShared(el);
  } else {
    const anyWo = [...WEL.tpls].some(id => Object.keys((window.TUNAS_TEMPLATES.find(t => t.id === id) || {}).routine?.workouts || {}).length);
    el.innerHTML = `<div class="w-in wide"><h2>${T("wPick")}</h2><p>${T("wPickMulti")}</p>
      <div class="tpl-grid">${window.TUNAS_TEMPLATES.filter(t => !t.hidden).map(t => { const r = window.resolveTemplate(t.routine, LANG);
        return `<button type="button" class="tpl" data-tpl="${t.id}" aria-pressed="${WEL.tpls.has(t.id)}"><span class="tpl-ico">${I[t.icon]}</span><span class="tpl-tick">${I.check}</span><b>${esc(window.resolveTemplate(t.title, LANG))}</b><span>${esc(window.resolveTemplate(t.desc, LANG))}</span><small>${T("wHabits", countHabits(r), Object.keys(r.workouts || {}).length)}</small></button>`; }).join("")}</div>
      <p class="w-mix">${T("wMixNote", WEL.tpls.size)}</p>
      ${anyWo ? `<div class="sw-row w-wo"><div><b>${T("wIncludeWo")}</b><span>${T("wIncludeWoHelp")}</span></div><button class="toggle" type="button" role="switch" id="wWo" aria-checked="${WEL.includeWo}" aria-label="${T("wIncludeWo")}"><i></i></button></div>` : ""}
      <button class="btn" type="button" id="wGo">${T("wGo")}</button>
      <div class="w-links"><button class="linkish" type="button" id="wBack">${T("back")}</button>${WEL.switching ? "" : `<button class="linkish" type="button" id="wFile">${T("wHaveFile")}</button>`}</div></div>`;
    el.querySelectorAll("[data-tpl]").forEach(b => b.onclick = () => { const id = b.dataset.tpl;
      if (WEL.tpls.has(id)) { if (WEL.tpls.size > 1) WEL.tpls.delete(id); } else WEL.tpls.add(id);
      const top = el.scrollTop; renderWelcome(); el.scrollTop = top; });
    if ($("wWo")) $("wWo").onclick = () => { WEL.includeWo = !WEL.includeWo; $("wWo").setAttribute("aria-checked", WEL.includeWo); };
    $("wBack").onclick = () => { WEL.step = 2; renderWelcome(); el.scrollTop = 0; };
    if ($("wFile")) $("wFile").onclick = () => $("fileRoutine").click();
    $("wGo").onclick = finishWelcome;
  }
  welFocus(el, key);
}
$("welcome").addEventListener("click", e => { const b = e.target.closest("[data-lang]"); if (b) { setLang(b.dataset.lang); renderWelcome(); return; }
  const t = e.target.closest("[data-theme-pick]"); if (t) { applyTheme(t.dataset.themePick, true); sfx("ding"); renderWelcome(); } });
// Combine several templates: same-id sections share habits (no duplicates), other sections are added in time order.
function mergeRoutines(list) {
  if (list.length === 1) return list[0];
  const out = clone(list[0]); out.workouts ||= {}; out.weekly ||= []; out.focus ||= {}; out.tips ||= [];
  out.label = list.map(r => r.label).join(" + ");
  const blocks = new Map(out.blocks.map(b => [b.id, b]));
  list.slice(1).forEach(r => {
    (r.blocks || []).forEach(b => { if (blocks.has(b.id)) { const t = blocks.get(b.id), ids = new Set(t.items.map(i => i.id)); b.items.forEach(i => { if (!ids.has(i.id)) t.items.push(clone(i)); }); } else blocks.set(b.id, clone(b)); });
    Object.entries(r.workouts || {}).forEach(([k, w]) => { if (!out.workouts[k]) out.workouts[k] = clone(w); });
    (r.weekly || []).forEach(w => { if (!out.weekly.some(x => x.id === w.id)) out.weekly.push(clone(w)); });
    Object.entries(r.focus || {}).forEach(([k, f]) => { if (!out.focus[k]) out.focus[k] = f; });
    out.tips.push(...(r.tips || [])); if (!out.guide && r.guide) out.guide = r.guide; if (!out.away && r.away) out.away = r.away;
  });
  const wrap = m => (m < 4 * 60 ? m + 1440 : m);
  out.blocks = [...blocks.values()].sort((x, y) => wrap(tm(x.from, 0)) - wrap(tm(y.from, 0)));
  return out;
}
function finishWelcome() {
  let ids = [...WEL.tpls];
  if (ids.includes("student") && ids.includes("worker")) ids = ["studywork", ...ids.filter(x => x !== "student" && x !== "worker" && x !== "studywork")];
  const order = window.TUNAS_TEMPLATES.map(t => t.id); ids.sort((x, y) => order.indexOf(x) - order.indexOf(y));
  const r = mergeRoutines(ids.map(id => window.resolveTemplate(window.TUNAS_TEMPLATES.find(t => t.id === id).routine, LANG)));
  r.showWorkouts = !!WEL.includeWo;
  welcomeDone(r);
}
function welcomeDone(r) {
  r.name = String(WEL.name || "").trim().slice(0, 30) || (LANG === "ms" ? "Kawan" : "Friend");
  const err = validateRoutine(r); if (err) { toast(esc(err), "x"); return; }
  if (!saveRoutine(clampText(r))) return;
  if (!store.join && !Object.keys(store.days).length) { store.join = { day: dkey(routineDate()), at: nowMins() }; store.trail = { from: store.join.day, won: [] }; }
  store.welcomed = true; save(); lastS = null; prevCleared = null;
  closeWelcome(); renderGuide(); refresh(); confetti(); sfx("clear"); askPersist();
  say(T("wWelcome", firstName()), "", "cheer", 5000); jump($("mascot"));
}

/* ================= Habit packs ================= */
// A pack adds habits, weekly tasks, tips and guide topics, each tagged with the pack id so it can be removed again.
const DEFAULT_DAY = { wake: "06:30", sleep: "23:00", busy: null };
const R = x => window.resolveTemplate(x, LANG);
const packById = id => (window.TUNAS_PACKS || []).find(p => p.id === id);
const packOrder = ids => (window.TUNAS_PACKS || []).map(p => p.id).filter(id => ids.includes(id));
const clock12 = m => { m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60); return `${(h % 12) || 12}:${pad(m % 60)}`; };
const dayWrap = m => { m = ((m % 1440) + 1440) % 1440; return m < 240 ? m + 1440 : m; }; // the routine day starts at 4am
function togglePack(set, id) { if (set.has(id)) set.delete(id); else if (packById(id)) set.add(id); }
// Wake, sleep and fixed (work/class) hours → the four parts of the day, in minutes.
function dayPlan(day) {
  const d = { ...DEFAULT_DAY, ...(day && typeof day === "object" ? day : {}) };
  const W = Math.max(270, tm(d.wake, 390)); let S = tm(d.sleep, 1380); if (S <= W + 360) S += 1440;
  let B1 = Array.isArray(d.busy) ? tm(d.busy[0], null) : null, B2 = Array.isArray(d.busy) ? tm(d.busy[1], null) : null;
  if (B1 == null || B2 == null || B1 === B2) B1 = B2 = null; else if (B2 < B1) B2 += 1440;
  const mFrom = W - 30, mTo = B1 != null && B1 > W + 30 && B1 < W + 300 ? B1 : W + 150;
  const dTo = B2 != null && B2 > mTo + 60 ? Math.min(B2, 1320) : Math.max(17 * 60, mTo + 180);
  const nFrom = Math.min(1410, Math.max(dTo + 60, S - 60));
  return { morning: { from: mFrom, to: mTo, anchor: W }, day: { from: mTo, to: dTo, anchor: Math.min(Math.max(750, mTo), dTo - 30) },
    evening: { from: dTo, to: nFrom, anchor: dTo }, night: { from: nFrom, to: mFrom + 1440, anchor: nFrom } };
}
const blockSpan = b => { const f = dayWrap(tm(b.from, 0)); let t = dayWrap(tm(b.to, 0)); if (t <= f) t += 1440; return [f, t]; };
// The section a pack habit goes into: same id, else the one covering that time, else a new one that doesn't overlap.
function slotBlock(r, slot, plan, made) {
  let b = r.blocks.find(x => x.id === slot); if (b) return b;
  const P = plan[slot], a = dayWrap(P.anchor);
  b = r.blocks.find(x => { const [f, t] = blockSpan(x); return a >= f && a < t; }); if (b) return b;
  let from = dayWrap(P.from), to = dayWrap(P.to); if (to <= from) to += 1440;
  r.blocks.forEach(x => { const [f, t] = blockSpan(x); if (f > from && f < to) to = f; if (from >= f && from < t) from = t; });
  if (r.blocks.length && (to - from < 30 || r.blocks.length >= LIMITS.sections))
    return r.blocks.reduce((best, x) => Math.abs(blockSpan(x)[0] - a) < Math.abs(blockSpan(best)[0] - a) ? x : best);
  const S = R(window.TUNAS_SLOTS[slot]), rem = Math.min(Math.max(a, from), to - 15);
  b = { id: r.blocks.some(x => x.id === slot) ? uid() : slot, title: S.title, icon: S.icon, from: hhmm(from), to: hhmm(to), remind: hhmm(rem), say: S.say, items: [] };
  r.blocks.push(b); made.add(b); return b;
}
function addPacks(base, ids) {
  const r = clone(base); r.blocks ||= []; r.weekly ||= []; r.tips ||= []; r.workouts ||= {};
  const plan = dayPlan(r.day), made = new Set(); let skipped = 0;
  const anchorOf = (b, slot) => made.has(b) ? plan[slot].anchor : dayWrap(tm(b.remind, tm(b.from, plan[slot].anchor)));
  packOrder(ids).forEach(id => {
    const P = R(packById(id));
    const gen = P.setup === "skin" ? skinPlan(r.skin = normSkin(r.skin)) : null;
    if (gen) {
      if (!r.guide || typeof r.guide !== "object") r.guide = { title: T("packGuide"), sections: [] };
      r.guide.sections ||= [];
      if (r.guide.sections.length < LIMITS.guideSections && !r.guide.sections.some(g => g.pack === id && g.plan))
        r.guide.sections.unshift({ title: T("skPlanTitle"), lines: gen.guide.slice(0, LIMITS.guideLines), pack: id, plan: true });
    }
    (gen ? gen.habits : P.habits).forEach(hb => {
      const b = slotBlock(r, hb.slot, plan, made);
      if (r.blocks.some(x => x.items.some(i => i.id === hb.id))) return;
      if (b.items.length >= LIMITS.items) { skipped++; return; }
      const it = { id: hb.id, title: hb.title, pack: id };
      if (hb.note) it.note = hb.note; if (hb.quest) it.quest = true; if (hb.everyOtherDay) it.everyOtherDay = true; if (hb.onDays) it.onDays = hb.onDays; if (hb.target) it.target = hb.target;
      if (hb.at != null) { const m = anchorOf(b, hb.slot) + hb.at; it.time = clock12(m); if (made.has(b)) it._m = dayWrap(m); }
      b.items.push(it);
    });
    ((gen ? gen.weekly : P.weekly) || []).forEach(x => { if (r.weekly.some(y => y.id === x.id)) return; if (r.weekly.length >= LIMITS.weekly) { skipped++; return; } r.weekly.push({ id: x.id, title: x.title, pack: id }); });
    [...(gen ? gen.tips : []), ...(P.tips || [])].forEach(x => { if (!r.tips.includes(x) && r.tips.length < LIMITS.tips) r.tips.push(x); });
    (P.guide || []).forEach(g => {
      if (!r.guide || typeof r.guide !== "object") r.guide = { title: T("packGuide"), sections: [] };
      r.guide.sections ||= [];
      if (r.guide.sections.length < LIMITS.guideSections && !r.guide.sections.some(x => x.pack === id && x.title === g.title))
        r.guide.sections.push({ title: g.title, lines: g.lines.slice(0, LIMITS.guideLines), pack: id });
    });
    let wos = P.workouts || {};
    if (P.setup === "workout") {
      r.fitness = normFit(r.fitness); const B = buildWorkouts(r.fitness); wos = B.workouts;
      r.progression ||= {}; Object.entries(B.progression).forEach(([k, v]) => { r.progression[k] ||= v; });
      const Wd = window.TUNAS_WORKOUT;
      if (!r.guide || typeof r.guide !== "object") r.guide = { title: T("packGuide"), sections: [] };
      r.guide.sections ||= [];
      if (r.guide.sections.length < LIMITS.guideSections && !r.guide.sections.some(g => g.pack === id && g.plan))
        r.guide.sections.unshift({ title: R(Wd.planTitle), lines: R(Wd.planGuide[r.fitness.level]), pack: id, plan: true });
    }
    Object.entries(wos).forEach(([k, wo]) => {
      if (r.workouts[k]) return;
      const eb = slotBlock(r, "evening", plan, made), f = anchorOf(eb, "evening") + 30;
      r.workouts[k] = { ...clone(wo), when: fmtClock(f), from: hhmm(f), to: hhmm(f + 45), remind: hhmm(f), after: eb.id, pack: id };
      r.showWorkouts = true;
    });
  });
  r.packs = [...new Set([...(Array.isArray(r.packs) ? r.packs : []), ...ids])];
  // Sections this call created get their habits in time order; existing sections keep the user's order.
  made.forEach(b => { b.items = b.items.map((i, n) => [i, n]).sort((x, y) => (x[0]._m ?? 1e9) - (y[0]._m ?? 1e9) || x[1] - y[1]).map(x => x[0]); });
  r.blocks.forEach(b => b.items.forEach(i => { delete i._m; }));
  r.blocks.sort((x, y) => blockSpan(x)[0] - blockSpan(y)[0]);
  return { r, skipped };
}
function removePack(base, id) {
  const r = clone(base), P = packById(id), txt = new Set();
  ((P && P.tips) || []).forEach(x => { txt.add(x.en); txt.add(x.ms); });
  if (P && P.setup === "skin") { const S = window.TUNAS_SKIN; [...S.types, ...S.concerns].map(x => x.tip).concat(S.tips).forEach(x => { txt.add(x.en); txt.add(x.ms); }); }
  r.blocks = (r.blocks || []).map(b => ({ ...b, items: (b.items || []).filter(i => i.pack !== id) })).filter(b => b.items.length);
  r.weekly = (r.weekly || []).filter(x => x.pack !== id);
  r.tips = (r.tips || []).filter(x => !txt.has(x));
  if (r.guide && Array.isArray(r.guide.sections)) { r.guide.sections = r.guide.sections.filter(g => g.pack !== id); if (!r.guide.sections.length) r.guide = null; }
  const ids = r.blocks.map(b => b.id);
  Object.keys(r.workouts || {}).forEach(k => { const wo = r.workouts[k]; if (wo.pack === id) delete r.workouts[k]; else if (ids.length && !ids.includes(slug(wo.after))) wo.after = ids[ids.length - 1]; });
  r.packs = (r.packs || []).filter(x => x !== id);
  return r;
}
const packCount = (r, id) => (r.blocks || []).reduce((n, b) => n + (b.items || []).filter(i => i.pack === id).length, 0);
function packGridHTML(sel, skip) {
  return window.TUNAS_PACK_CATS.map(c => {
    const list = window.TUNAS_PACKS.filter(p => p.cat === c.id && !(skip && skip.has(p.id))); if (!list.length) return "";
    return `<h3 class="pk-cat">${esc(R(c.title))}</h3><div class="pk-grid">${list.map(p => `<button type="button" class="pk" data-pack="${esc(p.id)}" aria-pressed="${sel.has(p.id)}">
      <span class="pk-emo" aria-hidden="true">${I[p.icon] || ""}</span><span class="tpl-tick">${I.check}</span><b>${esc(R(p.title))}</b><span>${esc(R(p.desc))}</span><small>${p.setup ? T("packAsks") : T("packHabits", p.habits.length)}</small></button>`).join("")}</div>`;
  }).join("");
}
const packSize = p => p ? (p.setup === "skin" ? 5 : p.habits.length) : 0; // skincare builds 5 to 12 habits; 5 is the Basic routine
const selHabits = sel => [...sel].reduce((n, id) => n + packSize(packById(id)), 0);
function renderWelcomePacks(el) {
  const n = WEL.packs.size, hb = selHabits(WEL.packs);
  el.innerHTML = `<div class="w-in wide pk-room"><h2>${T("wHelpQ")}</h2><p>${T("wHelpSub")}</p>${packGridHTML(WEL.packs)}
    <div class="pk-foot"><p class="w-mix">${n ? T("wPackCount", n, hb) : T("wPickOne")}${hb > 30 ? ` · ${T("wManyHabits")}` : ""}</p>
      <button class="btn" type="button" id="wPkNext" ${n ? "" : "disabled"}>${T("next")}</button>
      <div class="w-links"><button class="linkish" type="button" id="wBack">${WEL.switching ? T("cancel") : T("back")}</button><button class="linkish" type="button" id="wTpl">${T("wReady")}</button></div></div></div>`;
  el.querySelectorAll("[data-pack]").forEach(b => b.onclick = () => { togglePack(WEL.packs, b.dataset.pack); const top = el.scrollTop; renderWelcome(); el.scrollTop = top; });
  $("wPkNext").onclick = () => { if (!WEL.packs.size) return; welGo(1); };
  $("wBack").onclick = () => { if (WEL.switching) closeWelcome(); else { WEL.step = 1; renderWelcome(); } };
  $("wTpl").onclick = () => { WEL.step = "tpl"; renderWelcome(); el.scrollTop = 0; };
}
function renderWelcomeDay(el) {
  const time = (id, label, v) => `<label class="w-time">${label}<input class="field" type="time" id="${id}" value="${esc(v)}"></label>`;
  el.innerHTML = `<div class="w-in"><h2>${T("wDayQ")}</h2><p>${T("wDaySub")}</p>
    <div class="w-times">${time("wWake", T("wWake"), WEL.wake)}${time("wSleep", T("wSleep"), WEL.sleep)}</div>
    <div class="sw-row w-wo"><div><b>${T("wBusy")}</b><span>${T("wBusyHelp")}</span></div><button class="toggle" type="button" role="switch" id="wBusy" aria-checked="${WEL.busy}" aria-label="${T("wBusy")}"><i></i></button></div>
    ${WEL.busy ? `<div class="w-times">${time("wB1", T("wBusyFrom"), WEL.busyFrom)}${time("wB2", T("wBusyTo"), WEL.busyTo)}</div>
      <div class="w-label">${T("workDaysQ")}</div>${workDayChips(WEL.workDays, "wday")}` : ""}
    <button class="btn" type="button" id="wGo">${T("wGo")}</button>
    <div class="w-links one"><button class="linkish" type="button" id="wBack">${T("back")}</button></div></div>`;
  [["wWake", "wake"], ["wSleep", "sleep"], ["wB1", "busyFrom"], ["wB2", "busyTo"]].forEach(([id, k]) => { const f = $(id); if (f) f.addEventListener("change", () => { if (/^\d{2}:\d{2}$/.test(f.value)) WEL[k] = f.value; }); });
  $("wBusy").onclick = () => { WEL.busy = !WEL.busy; renderWelcome(); };
  el.querySelectorAll("[data-wday]").forEach(b => b.onclick = () => { WEL.workDays = toggleDay(WEL.workDays, +b.dataset.wday); const top = el.scrollTop; renderWelcome(); el.scrollTop = top; });
  $("wBack").onclick = () => welGo(-1);
  $("wGo").onclick = finishPacks;
}
function finishPacks() {
  const day = { wake: WEL.wake, sleep: WEL.sleep, busy: WEL.busy ? [WEL.busyFrom, WEL.busyTo] : null };
  const base = { version: 1, label: T("myRoutine"), name: "", blocks: [], focus: {}, workouts: {}, progression: {}, weekly: [], tips: [], guide: null, day, showWorkouts: true, packs: [],
    away: day.busy ? { from: day.busy[0], to: day.busy[1], days: [...WEL.workDays].sort(), say: T("awaySay") } : null };
  if (WEL.packs.has("workout")) base.fitness = normFit(WEL.fit);
  if (WEL.packs.has("skin")) base.skin = normSkin(WEL.skin);
  const { r } = addPacks(base, [...WEL.packs]);
  if (!r.blocks.length) { toast(T("wPickOne"), "x"); return; }
  welcomeDone(r);
}
// Settings → Habit packs
let PK = { sel: new Set(), step: "", fit: null, skin: null };
// Setup questions come after picking packs, in this order.
const pkSteps = () => ["", ...(PK.sel.has("skin") ? ["skin"] : []), ...(PK.sel.has("workout") ? ["wo"] : [])];
function packsSettingsHTML() {
  const active = (Array.isArray(RAW.packs) ? RAW.packs : []).map(packById).filter(Boolean);
  const rows = active.map(p => { const sure = settingsPane === "rm:" + p.id;
    return `<div class="pk-row"><span class="pk-emo" aria-hidden="true">${I[p.icon] || ""}</span><span class="pk-row-t"><b>${esc(R(p.title))}</b><span>${T("packHabits", packCount(RAW, p.id))}</span>${p.setup === "workout" ? `<button class="linkish" type="button" data-act="woSetup">${T("woChange")}</button>` : p.setup === "skin" ? `<button class="linkish" type="button" data-act="skinSetup">${T("skChange")}</button>` : ""}</span>
      <button class="btn small ${sure ? "danger" : "ghost danger-ghost"}" type="button" data-act="rmPack" data-pack="${esc(p.id)}">${sure ? T("edSure") : T("removePack")}</button></div>`; }).join("");
  return `<div class="set-group"><h3>${T("packsTitle")}</h3><p>${T("packsHelp")}</p>${rows || `<p>${T("packsNone")}</p>`}
    <div class="row"><button class="btn small ed-add" type="button" data-act="addPacks">${I.plus}${T("addPacks")}</button></div></div>`;
}
function renderPackSheet(keep) {
  const body = $("shBody"), top = keep ? body.scrollTop : 0, n = PK.sel.size;
  $("shHead").innerHTML = sheetHead("star", T("addPacks"), T("addPacksSub"), null, "--green");
  $("shHead").querySelector(".sh-ico").innerHTML = I.plus;
  $("shClose").onclick = closeSheet;
  const have = new Set(Array.isArray(RAW.packs) ? RAW.packs : []);
  if (PK.step === "skin") {
    $("shHead").innerHTML = sheetHead("heart", T("skSetQ"), T("skSetSub"), null, "--green");
    $("shClose").onclick = closeSheet;
    const last = pkSteps().slice(-1)[0] === "skin";
    body.innerHTML = `<div class="pk-bar"><button class="btn" type="button" data-packgo>${last ? T("addN", n) : T("next")}</button></div>${skinSetupHTML(PK.skin)}<div class="row"><button class="linkish" type="button" data-packback>${T("back")}</button></div>`;
    if (keep) body.scrollTop = top; return;
  }
  if (PK.step === "wo") {
    $("shHead").innerHTML = sheetHead("dumb", T("woSetQ"), T("woSetSub"), null, "--green");
    $("shClose").onclick = closeSheet;
    body.innerHTML = `<div class="pk-bar"><button class="btn" type="button" data-packgo>${T("addN", n)}</button></div>${woSetupHTML(PK.fit)}<div class="row"><button class="linkish" type="button" data-packback>${T("back")}</button></div>`;
    if (keep) body.scrollTop = top; return;
  }
  body.innerHTML = `<div class="pk-bar"><button class="btn" type="button" data-packgo ${n ? "" : "disabled"}>${T("addN", n)}</button></div>` + packGridHTML(PK.sel, have);
  if (keep) body.scrollTop = top;
}
function addPacksNow() {
  if (!PK.sel.size) return;
  const L = pkSteps(), at = L.indexOf(PK.step);
  if (at < L.length - 1) { PK.step = L[at + 1]; return renderPackSheet(false); }
  const base = { ...RAW }; if (PK.sel.has("workout")) base.fitness = PK.fit; if (PK.sel.has("skin")) base.skin = PK.skin;
  const ids = [...PK.sel], { r, skipped } = addPacks(base, ids);
  if (RAW_IS_DEFAULT || !r.label) r.label = T("myRoutine");
  const err = validateRoutine(r); if (err) { toast(esc(err), "x"); return; }
  if (!saveRoutine(clampText(r))) return;
  PK.sel = new Set(); store.welcomed = true; save(); lastS = null; prevCleared = null;
  closeSheet(); refresh(true); sfx("clear");
  toast(skipped ? T("packsSkipped", skipped) : T("packsAdded", ids.length), skipped ? "x" : "check");
}
function removePackNow(id) {
  const r = removePack(RAW, id);
  if (!r.blocks.length) { toast(T("packKeepOne"), "x"); return renderSheet(true); }
  const err = validateRoutine(r); if (err) { toast(esc(err), "x"); return; }
  if (!saveRoutine(clampText(r))) return renderSheet(true);
  lastS = null; prevCleared = null; refresh(true); toast(T("packRemoved", esc(R(packById(id).title))), "check");
}

/* ================= Workout setup ================= */
// Level + place + equipment → workouts, picked from TUNAS_WORKOUT on the phone. Exercise ids stay stable so logs and PRs carry over.
function normFit(f) {
  const W = window.TUNAS_WORKOUT; f = f && typeof f === "object" ? f : {};
  return { level: W.plans[f.level] ? f.level : "new", place: f.place === "gym" ? "gym" : "home",
    gear: Array.isArray(f.gear) ? [...new Set(f.gear.filter(g => W.gear.some(x => x.id === g)))] : [] };
}
const GEAR_ORDER = { gym: ["gym", "db", "bar", "band", "none"], home: ["db", "bar", "band", "none"] };
function pickEx(pattern, fit, used) {
  const have = fit.place === "gym" ? GEAR_ORDER.gym : GEAR_ORDER.home.filter(g => g === "none" || fit.gear.includes(g));
  for (const g of have) { const e = window.TUNAS_WORKOUT.ex.find(e => e.pattern === pattern && e.gear === g && e.lv.includes(fit.level) && !used.has(e.id)); if (e) return e; }
  return null;
}
function buildWorkouts(fitIn) {
  const W = window.TUNAS_WORKOUT, fit = normFit(fitIn), plan = W.plans[fit.level], workouts = {}, progression = {};
  Object.entries(plan.days).forEach(([day, sp]) => {
    const S = W.splits[sp], used = new Set(), list = [];
    S.patterns.forEach(pt => { let p = pt, e = pickEx(p, fit, used); while (!e && W.fallback[p]) { p = W.fallback[p]; e = pickEx(p, fit, used); } if (e) { used.add(e.id); list.push(e); } });
    workouts[day] = { name: R(S.name), when: R(plan.mins), say: R(W.say), exercises: list.map(e => {
      const weighted = (e.kind === "w" || e.kind === "acc") && (e.gear === "db" || e.gear === "gym");
      const o = { id: e.id, name: R(e.name), reps: W.reps[e.kind][fit.level], rest: W.rest[e.kind][fit.level], cue: R(e.cue), bodyweight: !weighted };
      if (e.unit) o.unit = e.unit;
      if (weighted) progression[e.id] = { start: R(W.start[fit.level]), step: e.step || 2 };
      return o; }) };
    if (plan.sets) workouts[day].sets = plan.sets;
  });
  return { workouts, progression };
}
function woToggle(F, b) {
  const k = b.dataset.wo, id = b.dataset.id;
  if (k === "level" && window.TUNAS_WORKOUT.plans[id]) F.level = id;
  else if (k === "place") F.place = id === "gym" ? "gym" : "home";
  else if (k === "gear") { if (id === "none") F.gear = []; else F.gear = F.gear.includes(id) ? F.gear.filter(g => g !== id) : [...F.gear, id]; }
}
function woSetupHTML(F) {
  const W = window.TUNAS_WORKOUT, sug = W.suggest[F.level];
  const opt = (kind, id, inner, on, cls) => `<button type="button" class="wo-opt${cls ? " " + cls : ""}" data-wo="${kind}" data-id="${esc(id)}" aria-pressed="${on}">${inner}</button>`;
  let h = `<h3 class="wo-q">${T("woLevelQ")}</h3><div class="wo-list">${W.levels.map(l => opt("level", l.id, `<b>${esc(R(l.title))}</b><span>${esc(R(l.desc))}</span>`, F.level === l.id)).join("")}</div>
    <h3 class="wo-q">${T("woPlaceQ")}</h3><div class="wo-two">${W.places.map(p => opt("place", p.id, `<span class="pk-emo" aria-hidden="true">${I[p.icon] || ""}</span><b>${esc(R(p.title))}</b>${sug.place === p.id ? `<span class="wo-sug">${T("woSuggested")}</span>` : ""}`, F.place === p.id)).join("")}</div>
    <p class="wo-hint">${esc(R(sug.text))}</p>`;
  if (F.place === "home") h += `<h3 class="wo-q">${T("woGearQ")}</h3><div class="wo-chips">${opt("gear", "none", esc(T("woNoGear")), !F.gear.length, "chip")}${W.gear.map(g => opt("gear", g.id, `<span class="chip-ico" aria-hidden="true">${I[g.icon] || ""}</span>${esc(R(g.title))}`, F.gear.includes(g.id), "chip")).join("")}</div>
    ${F.gear.length ? "" : `<p class="wo-hint">${esc(R(W.noGearTip))}</p>`}`;
  const { workouts } = buildWorkouts(F);
  return h + `<div class="wo-prev"><b>${T("woPreview")}</b>${Object.entries(workouts).map(([k, w]) => `<p><b>${esc(weekdayName(+k, "short"))} · ${esc(w.name)}</b><span>${w.exercises.map(e => esc(e.name)).join(", ")}</span></p>`).join("")}</div>`;
}
function renderWelcomeWorkout(el) {
  el.innerHTML = `<div class="w-in wide pk-room"><h2>${T("woSetQ")}</h2><p>${T("woSetSub")}</p>${woSetupHTML(WEL.fit)}
    <div class="pk-foot"><button class="btn" type="button" id="wWoNext">${T("next")}</button><div class="w-links one"><button class="linkish" type="button" id="wBack">${T("back")}</button></div></div></div>`;
  el.querySelectorAll("[data-wo]").forEach(b => b.onclick = () => { woToggle(WEL.fit, b); const top = el.scrollTop; renderWelcome(); el.scrollTop = top; });
  $("wWoNext").onclick = () => welGo(1);
  $("wBack").onclick = () => welGo(-1);
}
function renderWoSheet(keep) {
  const body = $("shBody"), top = keep ? body.scrollTop : 0;
  $("shHead").innerHTML = sheetHead("dumb", T("woSetQ"), T("woSetSub"), null, "--green");
  $("shClose").onclick = closeSheet;
  body.innerHTML = `<div class="pk-bar"><button class="btn" type="button" data-wosave>${T("woSave")}</button></div>${woSetupHTML(PK.fit)}<p class="wo-hint">${T("woLogsStay")}</p>`;
  if (keep) body.scrollTop = top;
}
// Replace only the workouts the Workouts pack made; your own workouts and all logs stay.
function applyFitness(base, fit) {
  const r = clone(base); r.fitness = normFit(fit);
  Object.keys(r.workouts || {}).forEach(k => { if (r.workouts[k].pack === "workout") delete r.workouts[k]; });
  if (r.guide && Array.isArray(r.guide.sections)) r.guide.sections = r.guide.sections.filter(g => !(g.pack === "workout" && g.plan));
  return addPacks(r, ["workout"]).r;
}
function saveWoSetup() {
  const r = applyFitness(RAW, PK.fit);
  const err = validateRoutine(r); if (err) { toast(esc(err), "x"); return; }
  if (!saveRoutine(clampText(r))) return;
  lastS = null; prevCleared = null; closeSheet(); refresh(true); sfx("clear"); toast(T("woSaved"), "check");
}

/* ================= Skincare setup ================= */
// Skin type + number of steps + goals → morning and night habits. Same habit ids for every setup, so ticks and streaks carry over.
function normSkin(f) {
  const S = window.TUNAS_SKIN; f = f && typeof f === "object" ? f : {};
  return { type: S.types.some(x => x.id === f.type) ? f.type : "normal", level: S.levels.some(x => x.id === f.level) ? f.level : "basic",
    concerns: Array.isArray(f.concerns) ? [...new Set(f.concerns.filter(c => S.concerns.some(x => x.id === c)))] : [] };
}
const dayList = a => a.map(k => weekdayName(k, "short")).join(", ");
function skinPlan(fitIn) {
  const S = window.TUNAS_SKIN, f = normSkin(fitIn), ty = S.types.find(x => x.id === f.type), C = f.concerns.map(id => S.concerns.find(c => c.id === id));
  const soft = f.type === "sensitive", std = f.level !== "basic", full = f.level === "full", H = [];
  // A note that only repeats its title is dropped (gate 69, the echo).
  const add = (id, slot, title, note, at, o) => H.push({ id, slot, title, ...(note && note.toLowerCase() !== String(title).toLowerCase() ? { note } : {}), ...(at != null ? { at } : {}), ...(o || {}) });
  const base = f.type === "oily" ? "nia" : "hya", ok = k => (S.serums[k] ? k : base);
  const amS = ok((C[0] || {}).am), pmS = ok((C.find(c => c.pm !== amS) || C[0] || {}).pm);
  add("sk-am-clean", "morning", f.type === "dry" || soft ? T("skRinse") : T("skCleanser"), R(ty.cleanser), 15);
  if (full && f.type !== "oily") add("sk-am-toner", "morning", T("skToner"), T("skTonerNote"), 16);
  if (std) add("sk-am-serum", "morning", R(S.serums[amS]), T("skSerumNote"), 17);
  add("sk-am-moist", "morning", T("skMoist"), R(ty.moist), 18);
  add("sk-spf", "morning", T("skSpf"), `${R(ty.spf)} · ${T("skSpfNote")}`, 20, { quest: true });
  if (full) add("sk-spf-re", "day", T("skSpfRe"), T("skSpfReNote"));
  if (full) add("sk-pm-oil", "night", T("skOil"), T("skOilNote"), 0);
  add("sk-pm-clean", "night", T("skCleanser"), full ? T("skSecondNote") : T("skPmCleanNote"), 2);
  // Treatments only on the Full routine, on their own nights (retinoid and exfoliant never on the same night).
  let ret = false, exf = null;
  if (full) { const tr = C.map(c => c.treat).filter(Boolean); ret = tr.includes("ret"); exf = tr.includes("bha") ? "bha" : tr.includes("aha") ? "aha" : null;
    if (!ret && !exf && f.type !== "dry" && !f.concerns.includes("dry")) exf = "aha"; }
  const nights = k => soft ? S.treats[k].soft : S.treats[k].days;
  if (ret) add("sk-pm-ret", "night", R(S.treats.ret.title), R(S.treats.ret.note), 5, { onDays: nights("ret") });
  if (exf) add("sk-pm-exf", "night", R(S.treats[exf].title), R(S.treats[exf].note), 5, { onDays: nights(exf) });
  if (std) add("sk-pm-serum", "night", R(S.serums[pmS]), T("skSerumNote"), 7);
  add("sk-pm-moist", "night", T("skMoist"), f.type === "dry" ? T("skMoistDryPm") : R(ty.moist), 10);
  const steps = slot => H.filter(h => h.slot === slot && h.id !== "sk-spf-re").map(h => h.onDays ? `${h.title} (${dayList(h.onDays)})` : h.title).join(" → ");
  return { fit: f, habits: H,
    weekly: [{ id: "sk-pillow", title: f.concerns.includes("acne") ? T("skPillow2") : T("skPillow") }],
    tips: [R(ty.tip), ...C.slice(0, 3).map(c => R(c.tip)), ...(full ? S.tips : S.tips.slice(0, 1)).map(R)],
    guide: [...(f.type !== "unsure" ? [T("skLineType", R(ty.title), R(ty.cleanser), R(ty.moist))] : [R(ty.tip)]), T("skLineAM", steps("morning")), T("skLinePM", steps("night")),
      ...(full ? [T("skLineSpfRe")] : []), ...(ret ? [T("skLineRet")] : []), R(S.caution)] };
}
function skinToggle(F, b) {
  const S = window.TUNAS_SKIN, k = b.dataset.sk, id = b.dataset.id;
  if (k === "type" && S.types.some(x => x.id === id)) { F.type = id; }
  else if (k === "level" && S.levels.some(x => x.id === id)) F.level = id;
  else if (k === "concern") { if (id === "none") F.concerns = []; else if (S.concerns.some(x => x.id === id)) F.concerns = F.concerns.includes(id) ? F.concerns.filter(c => c !== id) : [...F.concerns, id]; }
}
function skinSetupHTML(F) {
  const S = window.TUNAS_SKIN, sugLevel = F.type === "sensitive" || F.type === "unsure" ? "basic" : "std";
  const opt = (kind, id, inner, on, cls) => `<button type="button" class="wo-opt${cls ? " " + cls : ""}" data-sk="${kind}" data-id="${esc(id)}" aria-pressed="${on}">${inner}</button>`;
  const plan = skinPlan(F), row = slot => plan.habits.filter(h => h.slot === slot).map(h => esc(h.onDays ? `${h.title} (${dayList(h.onDays)})` : h.title)).join(" → ");
  return `<h3 class="wo-q">${T("skTypeQ")}</h3><div class="wo-chips">${S.types.map(x => opt("type", x.id, `<b>${esc(R(x.title))}</b><span>${esc(R(x.desc))}</span>`, F.type === x.id)).join("")}</div>
    <h3 class="wo-q">${T("skLevelQ")}</h3><div class="wo-list">${S.levels.map(l => opt("level", l.id, `<b>${esc(R(l.title))}${l.id === sugLevel ? ` <span class="wo-sug">${T("woSuggested")}</span>` : ""}</b><span>${esc(R(l.desc))}</span>`, F.level === l.id)).join("")}</div>
    <p class="wo-hint">${esc(R(S.suggest[sugLevel]))}</p>
    <h3 class="wo-q">${T("skConcernQ")}</h3><div class="wo-chips">${opt("concern", "none", esc(T("skNoConcern")), !F.concerns.length, "chip")}${S.concerns.map(c => opt("concern", c.id, esc(R(c.title)), F.concerns.includes(c.id), "chip")).join("")}</div>
    ${F.level !== "full" && F.concerns.some(c => ["acne", "spots", "lines", "oil", "dull"].includes(c)) ? `<p class="wo-hint">${T("skFullHint")}</p>` : ""}
    <div class="wo-prev"><b>${T("woPreview")}</b><p><b>${T("skMorning")}</b><span>${row("morning")}</span></p>${plan.habits.some(h => h.slot === "day") ? `<p><b>${T("skDay")}</b><span>${row("day")}</span></p>` : ""}<p><b>${T("skNight")}</b><span>${row("night")}</span></p></div>
    <p class="wo-hint">${esc(R(S.caution))}</p>`;
}
function renderWelcomeSkin(el) {
  el.innerHTML = `<div class="w-in wide pk-room"><h2>${T("skSetQ")}</h2><p>${T("skSetSub")}</p>${skinSetupHTML(WEL.skin)}
    <div class="pk-foot"><button class="btn" type="button" id="wSkNext">${T("next")}</button><div class="w-links one"><button class="linkish" type="button" id="wBack">${T("back")}</button></div></div></div>`;
  el.querySelectorAll("[data-sk]").forEach(b => b.onclick = () => { skinToggle(WEL.skin, b); const top = el.scrollTop; renderWelcome(); el.scrollTop = top; });
  $("wSkNext").onclick = () => welGo(1);
  $("wBack").onclick = () => welGo(-1);
}
function renderSkinSheet(keep) {
  const body = $("shBody"), top = keep ? body.scrollTop : 0;
  $("shHead").innerHTML = sheetHead("heart", T("skSetQ"), T("skSetSub"), null, "--green");
  $("shClose").onclick = closeSheet;
  body.innerHTML = `<div class="pk-bar"><button class="btn" type="button" data-sksave>${T("skSave")}</button></div>${skinSetupHTML(PK.skin)}<p class="wo-hint">${T("skKeep")}</p>`;
  if (keep) body.scrollTop = top;
}
// Rebuild only what the Skincare pack made; ticks stay because the habit ids don't change.
function applySkin(base, fit) {
  const r = removePack(base, "skin"); r.skin = normSkin(fit);
  return addPacks(r, ["skin"]).r;
}
function saveSkinSetup() {
  const r = applySkin(RAW, PK.skin);
  const err = validateRoutine(r); if (err) { toast(esc(err), "x"); return; }
  if (!saveRoutine(clampText(r))) return;
  lastS = null; prevCleared = null; closeSheet(); refresh(true); sfx("clear"); toast(T("skSaved"), "check");
}
// Welcome steps after picking packs: skincare and workout questions only when those packs are picked.
const welSteps = () => [2, ...(WEL.packs.has("skin") ? ["skin"] : []), ...(WEL.packs.has("workout") ? ["wo"] : []), 3];
function welGo(d) { const L = welSteps(), i = Math.max(0, L.indexOf(WEL.step)); WEL.step = L[Math.max(0, Math.min(L.length - 1, i + d))]; renderWelcome(); $("welcome").scrollTop = 0; }

/* ================= Celebration screens ================= */
const celeQ = [];
// A celebration in the middle of a section (a level-up, the chest) closes its list so the moment gets the whole screen.
// When the last one closes, the list opens again where it was, so people carry on ticking instead of tapping Start again.
// A section that is cleared stays closed, so the path can play its stars.
let celeBack = null;
function queueCele(c) { celeQ.push(c); if ($("cele").hidden) nextCele(); }
// While a celebration is up, everything behind it is inert, so Tab and screen readers stay on it and nothing behind can
// pull focus away. When the last one closes, focus goes back to where it was (if that is still on screen).
const CELE_BEHIND = [".wrap", "#tabbar", "#scrim", "#sheet", "#welcome", "#restbar", "#focusbar", "#updbar"];
let celeFrom = null;
function celeInert(on) {
  if (on && $("cele").hidden) { const a = document.activeElement; celeFrom = a && a !== document.body ? a : null; }
  CELE_BEHIND.forEach(q => { const e = document.querySelector(q); if (e) e.inert = on; });
  if (!on) { const a = celeFrom; celeFrom = null; if (a && a.isConnected && a.getClientRects().length && !a.closest("[hidden]")) a.focus({ preventScroll: true }); }
}
function celeReturn() {
  const back = celeBack; celeBack = null;
  if (!back || sheetId || !$("cele").hidden || !$("welcome").hidden) return;
  const d = routineDate();
  // Quick tick comes back while anything is left to tick today; a section comes back while it isn't cleared.
  if (back.id === "quick") { const done = store.days[dkey(d)] || {}; if (!quickGroups(d).some(g => g.items.some(i => !done[i.id]))) return;
    openSheet("quick"); if (back.all) { qtAll = true; renderSheet(false); } $("shBody").scrollTop = back.top; return; }
  const nb = document.querySelector(`#path [data-node="${back.id}"]`); if (nb) nb.focus({ preventScroll: true }); // Close (or a cleared section) comes back here
  const n = nodesFor(d).find(x => x.id === back.id); if (!n || nodeState(n, d).cleared) return;
  openSheet(back.id); $("shBody").scrollTop = back.top;
}
function nextCele() {
  const c = celeQ.shift(); if (!c) { if (!$("cele").hidden) { $("cele").hidden = true; celeInert(false); } contextSay(); setTimeout(playHome, 150); flushToasts(); if (celeBack) setTimeout(celeReturn, 250); return; }
  holdToasts();
  if (sheetId && !["settings", "routine", "me", "money", "editor", "packs", "wosetup", "skinsetup"].includes(sheetId) && !sheetId.startsWith("day:") && !sheetId.startsWith("lock:")) {
    celeBack = sheetId === "quick" || nodesFor(routineDate()).some(n => n.id === sheetId) ? { id: sheetId, top: $("shBody").scrollTop, all: qtAll } : null;
    closeSheet(); }
  const el = $("cele"); celeInert(true); el.hidden = false;
  el.innerHTML = `${c.art || `<div class="mascot cheer" id="celeMascot" aria-hidden="true">${mascotSVG()}</div>`}<h2 class="${c.color || ""}" id="celeT">${c.title}</h2><p>${c.sub}</p>${c.extra || ""}
    ${c.tiles.length ? `<div class="tiles">${c.tiles.map(t => `<div class="tile" style="--c:var(${t.c})"><small>${t.k}</small><b>${t.i ? I[t.i].replace("<svg ", '<svg aria-hidden="true" ') : ""}${t.v}</b></div>`).join("")}</div>` : ""}
    <button class="btn" type="button" id="celeGo">${c.btn || T("cont")}</button>${c.alt ? `<button class="linkish" type="button" id="celeAlt">${c.alt.t}</button>` : ""}`;
  // A screen reader reads the title, then the line, the finds and the tiles, then lands on the button.
  const desc = [...el.children].filter(x => x.tagName !== "H2" && x.tagName !== "BUTTON" && x.getAttribute("aria-hidden") !== "true");
  desc.forEach((x, i) => { x.id = "celeD" + i; }); el.setAttribute("aria-describedby", desc.map(x => x.id).join(" "));
  $("celeGo").onclick = () => { nextCele(); if (c.then) c.then(); }; $("celeGo").focus({ preventScroll: true });
  if (c.alt) $("celeAlt").onclick = () => { nextCele(); c.alt.go(); };
  if ($("celeMascot")) jump($("celeMascot")); sfx(c.sound || "clear"); buzz([30,60,30]); confetti();
}

/* ================= Morning recap ================= */
// First open of a new day shows how yesterday went. Shown once per day; skipped on someone's very first day.
function checkRecap() {
  if (!homeVisible() || celeQ.length) return;
  const d = routineDate(), today = dkey(d); if (store.recap === today) return;
  const y = new Date(d); y.setDate(y.getDate() - 1); const yk = dkey(y);
  const hadBefore = Object.keys(store.days).some(k => k < today && Object.values(store.days[k] || {}).some(Boolean));
  store.recap = today; save(); if (!hadBefore) return;
  // Back after 2+ quiet days and the streak wasn't saved by a shield: a warm welcome and a bonus instead of a recap.
  const gap = quietBefore(today);
  if (gap >= BACK_GAP && !dayOK(y) && backNeed(d)) {
    backState().days[today] = gap; save(); const S = computeAll(), need = backNeed(d); lastS = S; renderQuests(S);
    return queueCele({ title: T("backTitle", firstName()), sub: T("backSub", need, XP.back), color: "sky", sound: "level", btn: T("backBtn"),
      tiles: [{ k: T("meBest"), v: S.bestStreak, i: "flame", c: "--orange" }, { k: T("tLevel"), v: S.level, i: "shield", c: "--sky" }, { k: T("bonus"), v: `+${XP.back}`, i: "bolt", c: "--gold" }] });
  }
  const ids = itemsFor(y), done = store.days[yk] || {}, n = ids.filter(id => done[id]).length, pct = ids.length ? Math.round(100 * n / ids.length) : 0;
  const stars = nodesFor(y).reduce((s2, nd) => s2 + starsFor(nodeState(nd, y)), 0), S = lastS || computeAll();
  const xp = dayXP(yk, computePRs().byDay), rest = isRest(y);
  // Forgot to tick something yesterday? Offer to open yesterday's day sheet and fix it.
  const left = rest ? 0 : ids.length - n, alt = left ? { t: T("fixYday", left), go: () => { audio(); openSheet("day:" + yk); } } : null;
  // A streak shield covered yesterday: say so kindly, show the shield, and remind them fixing yesterday gives it back.
  const shd = !dayDone(y) && isShielded(y), used = shd ? Object.keys(shieldState().used).filter(k => k >= dkey(new Date(y.getTime() - 3 * 864e5)) && k <= yk).length : 0;
  // No streak going (yesterday didn't count): say honestly how many ticks today start a new one, and show that instead
  // of a flat "Streak 0", the same way the section celebrations do.
  const need = S.streak ? 0 : streakNeed(d);
  queueCele({ title: shd ? T("shieldSavedTitle") : T(rest ? "recapRestTitle" : n ? "recapTitle" : "recapQuietTitle", firstName()),
    sub: shd ? T("shieldSavedSub", S.streak, used, shieldState().held.length) : rest ? T("recapRestSub") : lightSaved(y) && !need ? T("recapLightSub") : pct >= 80 && !need ? T("recapGoodSub") : T(n ? "recapOkSub" : "recapQuietSub", need),
    art: shd ? SHIELD_BIG : undefined, color: "sky", sound: "ding", alt,
    tiles: [{ k: T("tDone"), v: `${pct}%`, i: "", c: "--green" }, { k: T("tStars"), v: stars, i: "star", c: "--gold" }, { k: T("tXP"), v: `+${xp}`, i: "bolt", c: "--gold" },
      need ? { k: T("tToStreak"), v: need, i: "flame", c: "--orange" } : { k: T("tStreak"), v: S.streak, i: "flame", c: "--orange" }] });
}

/* ================= Weekly summary ================= */
// How a week (Monday to Sunday) went: done %, best and most-missed habit, workouts and XP. Rest days don't count against you.
// pastOnly leaves today out, for tips while today is still going.
function weekSummary(mon, pastOnly) {
  const pr = computePRs(), today = dkey(routineDate()), start = sinceDay(), seen = {}, got = {};
  let done = 0, total = 0, workouts = 0, xp = 0, active = 0;
  for (let i = 0; i < 7; i++) { const d = new Date(mon); d.setDate(d.getDate() + i); const k = dkey(d); if (k > today || (pastOnly && k === today)) break;
    const dn = store.days[k] || {}; xp += dayXP(k, pr.byDay);
    if (Object.values(dn).some(Boolean)) active++; if (dn["wo-done"]) workouts++;
    if (isRest(d) || k < start) continue;
    itemsFor(d).forEach(id => { total++; if (dn[id]) done++; if (id === "wo-done") return; seen[id] = (seen[id] || 0) + 1; if (dn[id]) got[id] = (got[id] || 0) + 1; }); }
  const wk = store.weeks[dkey(mon)] || {}, wkN = Object.values(wk).filter(Boolean).length; xp += wkN * XP.weekly; if (wkN) active++;
  // The focus-hour habit has a different title each day, so the week calls it by its general name. Habits removed
  // from the routine since then still count toward the %, but aren't named as best or most missed.
  const ids = Object.keys(seen).filter(id => habitById(id)), name = id => { const h = habitById(id); return !h ? "" : h.i.dyn ? T("focusHabit") : h.i.t; };
  const best = ids.filter(id => got[id]).sort((a, b) => (got[b] / seen[b] - got[a] / seen[a]) || (got[b] - got[a]))[0];
  const miss = ids.filter(id => id !== best && seen[id] - (got[id] || 0) > 0).sort((a, b) => (seen[b] - (got[b] || 0)) - (seen[a] - (got[a] || 0)))[0];
  const end = new Date(mon); end.setDate(end.getDate() + 6);
  return { pct: total ? Math.round(100 * done / total) : 0, workouts, xp, active, end,
    best: best && { t: name(best), n: got[best], of: seen[best] }, miss: miss && { t: name(miss), n: seen[miss] - (got[miss] || 0) } };
}
const wsTiles = s => [{ k: T("tDone"), v: `${s.pct}%`, i: "", c: "--green" }, { k: T("tWorkouts"), v: s.workouts, i: "dumb", c: "--sky" }, { k: T("tXP"), v: `+${s.xp}`, i: "bolt", c: "--gold" }];
const wsLines = s => [s.best ? T("wsBest", esc(s.best.t), s.best.n, s.best.of) : "", s.miss ? T("wsMiss", esc(s.miss.t), s.miss.n) : s.best ? T("wsNoMiss") : ""].filter(Boolean);
const lastMonday = () => { const m = keyToDate(wkey(routineDate())); m.setDate(m.getDate() - 7); return m; };
// The first open of a new week shows last week's summary once (after the morning recap), on whatever day that is.
// It used to wait for Monday only, so anyone who skipped Monday never heard about the weekly chest they had earned.
function checkWeekRecap() {
  if (sheetId || !$("welcome").hidden) return;
  const d = routineDate(), wk = wkey(d); if (store.weekRecap === wk) return;
  store.weekRecap = wk; save();
  const s = weekSummary(lastMonday()); if (!s.active) return;
  const earned = wchestLast() === "open";
  queueCele({ title: T("wsTitle", firstName()), sub: [T(s.pct >= 80 ? "wsGoodSub" : "wsOkSub"), ...wsLines(s), reflLine(lastMonday()), earned ? `<b>${T("wchestEarned", goalDays(lastMonday()))}</b>` : ""].filter(Boolean).join("<br>"),
    color: "green", sound: "ding", tiles: wsTiles(s), btn: earned ? T("wchestOpen") : undefined, then: earned ? openWeekChest : undefined });
}
// History shows any past week's summary. 1 = last week, 2 = the week before, ...
let wsBack = 1;
function renderWeekSum() {
  const el = $("wsum"); if (!el) return;
  const mon = lastMonday(); mon.setDate(mon.getDate() - 7 * (wsBack - 1)); const s = weekSummary(mon), f = { day: "numeric", month: "short" };
  const range = `${mon.toLocaleDateString(locale(), f)} – ${s.end.toLocaleDateString(locale(), f)}`;
  el.innerHTML = `<div class="h-top"><button class="x" type="button" data-wsnav="1" aria-label="${T("wsPrev")}" ${wsBack >= 52 ? "disabled" : ""}>‹</button><div class="ws-h"><b>${wsBack === 1 ? T("wsLast") : T("wsAgo", wsBack)}</b><span>${range}</span></div><button class="x" type="button" data-wsnav="-1" aria-label="${T("wsNext")}" ${wsBack <= 1 ? "disabled" : ""}>›</button></div>
    ${wsBack === 1 && wchestLast() === "open" ? `<button class="btn wchest-btn" type="button" data-wchest>${I.chest}${T("wchestOpen")}</button>` : wsBack === 1 && wchestLast() === "done" ? `<p class="ws-line wc-done">${I.chest}${T("wchestDone")}</p>` : ""}
    ${s.active ? `<div class="tiles">${wsTiles(s).map(t => `<div class="tile" style="--c:var(${t.c})"><small>${t.k}</small><b>${t.i ? I[t.i] : ""}${t.v}</b></div>`).join("")}</div>${wsLines(s).map(l => `<p class="ws-line">${l}</p>`).join("")}` : `<p class="ws-line">${T("wsEmpty")}</p>`}${reflLine(mon) ? `<p class="ws-line ws-refl">${reflLine(mon)}</p>` : ""}`;
}
$("shBody").addEventListener("click", e => { const r = e.target.closest("[data-sub]"); if (r && SUB_PAGES.includes(sheetId)) { audio(); openSub(r.dataset.sub); } });
$("shBody").addEventListener("click", e => { if (e.target.closest("[data-wchest]")) { audio(); openWeekChest(); } });
$("shBody").addEventListener("click", e => { const b = e.target.closest("[data-wsnav]"); if (!b || b.disabled) return; wsBack = Math.max(1, Math.min(52, wsBack + (+b.dataset.wsnav))); renderWeekSum(); });

/* ================= Daily chest ================= */
// Finishing all daily quests opens today's chest. It adds no XP, but it always gives one find to keep (see Chest finds below).
function checkChest() {
  const today = dkey(routineDate()); store.chest ||= {};
  if (!renderQuests.allWon || store.chest[today]) return;
  store.chest[today] = 1; Object.keys(store.chest).forEach(k => { if (k < dkey(new Date(Date.now() - 40 * 864e5))) delete store.chest[k]; });
  const got = openFind(today), sh = rollShield(today), wc = wearNewCards(); save();
  queueCele({ title: T("chestTitle"), sub: pick(T("chestLines")), color: "green", sound: "level", art: CHEST, extra: `<div class="find-list">${findCard(got)}${sh ? shieldCard() : ""}${wc}</div>${got.item.r ? "" : `<p class="lv-next-c">${T("findsPity", rareWithin())}</p>`}`, btn: T("chestBtn"), tiles: [] });
}
const CHEST = `<div class="chest-art" aria-hidden="true"><svg viewBox="0 0 120 100"><g class="glow"><circle cx="60" cy="40" r="34"/></g>
  <rect class="ch-body" x="18" y="46" width="84" height="44" rx="8"/><rect class="ch-band" x="18" y="58" width="84" height="8"/>
  <g class="ch-lid"><path d="M18 46v-8a22 22 0 0 1 22-22h40a22 22 0 0 1 22 22v8z"/><rect class="ch-band" x="18" y="38" width="84" height="8"/></g>
  <rect class="ch-lock" x="53" y="52" width="14" height="18" rx="3"/></svg></div>`;

/* ================= Weekly chest ================= */
// A week (Monday to Sunday) with 5+ goal days earns a bigger chest. A goal day is one with 80%+ of habits ticked, or a
// rest day; a day a streak shield covered doesn't count. It holds 2 finds (the first is Rare or better for sure) and a
// streak shield if there's room, plus a restore point. Last week's chest opens after last week's summary (first open of the new week), or
// from History any time this week.
// Saved as store.wchest = { Monday of the week: day opened }. Old data without it just has no chests opened yet.
const WCHEST_GOAL = 5;
function wchestState() {
  if (!store.wchest || typeof store.wchest !== "object" || Array.isArray(store.wchest)) store.wchest = {};
  return store.wchest;
}
// Goal days so far in the week that starts on mon (days after today don't count yet).
function goalDays(mon) {
  const today = dkey(routineDate()); let n = 0;
  for (let i = 0; i < 7; i++) { const d = new Date(mon); d.setDate(d.getDate() + i); if (dkey(d) > today) break; if (dayDone(d)) n++; }
  return n;
}
// Last week's chest: "open" when earned and not opened yet, "done" once opened, otherwise null.
function wchestLast() {
  const mk = dkey(lastMonday());
  return wchestState()[mk] ? "done" : goalDays(lastMonday()) >= WCHEST_GOAL ? "open" : null;
}
function openWeekChest() {
  if (wchestLast() !== "open") return;
  const w = wchestState(), today = dkey(routineDate()); w[dkey(lastMonday())] = today;
  Object.keys(w).forEach(k => { if (k < dkey(new Date(Date.now() - 70 * 864e5))) delete w[k]; });
  const a = openFind(today, Math.random, 1), b = openFind(today), sh = rollShield(today, () => 0), rp = rpGive(1), wc = wearNewCards(); save();
  queueCele({ title: T("wchestTitle"), sub: T("wchestSub", goalDays(lastMonday())), color: "green", sound: "level", art: CHEST.replace('class="chest-art"', 'class="chest-art wk"'),
    extra: `<div class="find-list">${findCard(a)}${findCard(b)}${sh ? shieldCard() : ""}${rpCard(rp)}${wc}</div>`, btn: T("chestBtn"), tiles: [] });
  refresh(true);
}
// This week's progress toward the next weekly chest, for the streak card in History.
// On the Quests page: one big count, the 5 goal-day pips and one short line on what counts.
function wchestRow() {
  const n = Math.min(WCHEST_GOAL, goalDays(keyToDate(wkey(routineDate())))), pips = Array.from({ length: WCHEST_GOAL }, (_, i) => `<i class="${i < n ? "on" : ""}"></i>`).join("");
  return `<div class="wc-top">${I.chest}<div><b>${T("wchestCard")}</b><small>${n >= WCHEST_GOAL ? T("wchestReady") : T("wchestHelp")}</small></div><span class="wc-n" aria-label="${T("of", n, WCHEST_GOAL)}">${n}<small>/${WCHEST_GOAL}</small></span></div>
    <span class="wc-pips big" aria-hidden="true">${pips}</span>`;
}

/* ================= Saturday bonus quest ================= */
// Every Saturday one extra quest sits on top of the daily three: make the day count for the streak (80% of today's
// habits, or every ★ habit on a light day). Winning it gives one Common find, new ones first. It's its own row like the
// golden habit, so it never makes the chest harder, and missing it costs nothing. The find leaves the chest pity
// counters alone, so "a Rare within N chests" stays exact. A rest day has no bonus quest: resting is the plan that day.
// Saved as store.wkq = { "YYYY-MM-DD": find id }. Backups carry it with the rest of store. Old data has none.
const WKQ_DAY = 6;
function wkqState() {
  const w = store.wkq; if (w == null) return;
  if (!w || typeof w !== "object" || Array.isArray(w)) { delete store.wkq; return; }
  Object.keys(w).forEach(k => { if (!/^\d{4}-\d\d-\d\d$/.test(k) || typeof w[k] !== "string") delete w[k]; });
}
function wkqToday(d = routineDate()) {
  if (d.getDay() !== WKQ_DAY || isRest(d)) return null;
  const done = store.days[dkey(d)] || {}, light = isLight(d), ids = light ? keyIds(d) : ratioIds(d); if (!ids.length) return null;
  const of = light ? ids.length : Math.max(1, Math.ceil(0.8 * ids.length - 1e-9));
  return { light, of, n: Math.min(of, ids.filter(id => done[id]).length), won: dayDone(d), got: (store.wkq || {})[dkey(d)] || null };
}
function checkWkq() {
  const d = routineDate(), q = wkqToday(d); if (!q || !q.won || q.got) return;
  const today = dkey(d), w = (store.wkq ||= {}), got = openFind(today, Math.random, 0, true); w[today] = got.item.id;
  Object.keys(w).forEach(k => { if (k < dkey(new Date(Date.now() - 70 * 864e5))) delete w[k]; });
  const wc = wearNewCards(); save();
  queueCele({ title: T("wkqTitle"), sub: T("wkqSub"), color: "green", sound: "level", extra: `<div class="find-list">${findCard(got)}${wc}</div>`, btn: T("chestBtn"), tiles: [] });
  renderQuests(lastS || computeAll());
}

/* ================= Chest finds ================= */
// Each chest gives one find to keep: r 0 = common, 1 = rare, 2 = epic. Names live in i18n (finds).
// Odds per chest: 70% common, 25% rare, 5% epic. The 5th chest in a row without a rare is always rare or better,
// and the 15th without an epic is always epic. A new find is picked before a repeat. The very first chest gives the Pandan Leaf.
// Shiny finds: the 3rd copy of a find makes it shiny (it sparkles in the collection), so repeats still mean something once
// a rarity is complete. Once every find of a rarity is owned, one that isn't shiny yet is picked before a shiny one.
// Shiny comes from the copy count already saved (got[id].n), so nothing new is stored and backups carry it as they are.
const FINDS = [
  { id: "pandan", s: "leaf", c: ["#5bbf6c", "#2f7d3d"], r: 0 }, { id: "clover", s: "clover", c: ["#6fcf5a", "#36862a"], r: 0 },
  { id: "rubber", s: "seed", c: ["#b07444", "#6e4322"], r: 0 }, { id: "pebble", s: "seed", c: ["#aab4bb", "#69757d"], r: 0 },
  { id: "kerang", s: "shell", c: ["#ffb592", "#d0704a"], r: 0 }, { id: "feather", s: "feather", c: ["#7cc8f2", "#2f86b8"], r: 0 },
  { id: "mushroom", s: "mushroom", c: ["#f0604f", "#b0362a"], r: 0 }, { id: "dew", s: "drop", c: ["#93dcf7", "#3398c9"], r: 0 },
  { id: "melur", s: "flower", c: ["#ffffff", "#a9b5a3"], r: 0 }, { id: "gugur", s: "leaf", c: ["#ffa04a", "#c4620a"], r: 0 },
  { id: "pucuk", s: "sprout", c: ["#7fd36f", "#3a8a33"], r: 0 }, { id: "kertas", s: "flower", c: ["#ff7cb4", "#c9407c"], r: 0 },
  { id: "raya", s: "flower", c: ["#ee3b45", "#a51d26"], r: 1 }, { id: "goldleaf", s: "leaf", c: ["#ffcc33", "#c48a00"], r: 1 },
  { id: "rambutan", s: "spiky", c: ["#ec4a3c", "#a3241a"], r: 1 }, { id: "lucky", s: "clover4", c: ["#4fd17f", "#1f8a4a"], r: 1 },
  { id: "moonshell", s: "shell", c: ["#c3cdfd", "#6d7fd8"], r: 1 }, { id: "enggang", s: "feather", c: ["#ff9b3d", "#b85b00"], r: 1 },
  { id: "kelip", s: "glow", c: ["#e4f75f", "#8fa31c"], r: 1 }, { id: "pearl", s: "seed", c: ["#f6f2ff", "#a99fcf"], r: 1 },
  { id: "rafflesia", s: "rafflesia", c: ["#e0533a", "#8f2414"], r: 2 }, { id: "crystal", s: "gem", c: ["#8ee6ff", "#2a8fc0"], r: 2 },
  { id: "star", s: "star", c: ["#ffd23f", "#c48a00"], r: 2 }, { id: "goldsprout", s: "sprout", c: ["#ffcf3a", "#b98200"], r: 2 },
  // Seasonal finds (Rare): each one only drops in its months (m, 0 = January) and comes back every year, so there's
  // always one in season and nobody misses one for good. In season and not owned yet, it's the first pick for a Rare.
  { id: "umbrella", s: "umbrella", c: ["#6fb8ff", "#2a6fb8"], r: 1, m: [10, 11, 0] }, { id: "wau", s: "wau", c: ["#ff8a5c", "#c2461d"], r: 1, m: [1, 2, 3, 4] },
  { id: "durian", s: "durian", c: ["#a8c94a", "#5f7d1a"], r: 1, m: [5, 6, 7] }, { id: "lantern", s: "lantern", c: ["#ff5a5a", "#b3261e"], r: 1, m: [8, 9] },
  // Ramadan finds (Rare, ram): only drop on Ramadan-mode days and come back every Ramadan. Like seasonal finds, one not
  // owned yet is the first pick for a Rare then. They only show in the book (and count in its total) once Ramadan mode
  // has been turned on or one is owned, so players who never use the mode don't see slots they can't fill.
  { id: "ketupat", s: "ketupat", c: ["#9fd65a", "#4f8a1f"], r: 1, ram: true }, { id: "pelita", s: "pelita", c: ["#f0a94a", "#9a5a14"], r: 1, ram: true },
  { id: "kurma", s: "kurma", c: ["#b0623a", "#5e2a10"], r: 1, ram: true },
];
const inSeason = (x, d = routineDate()) => x.ram ? ramOn(d) : !x.m || x.m.includes(d.getMonth());
const ramShown = (f = findsState()) => ramState().on || FINDS.some(x => x.ram && findCount(f, x.id));
const bookFinds = (f = findsState()) => { const r = ramShown(f); return FINDS.filter(x => !x.ram || r); };
// "Nov – Jan" for a seasonal find.
const seasonName = x => { const f = { month: "short" }, mo = k => new Date(2024, k, 1).toLocaleDateString(locale(), f); return `${mo(x.m[0])} – ${mo(x.m[x.m.length - 1])}`; };
const FIND_ODDS = [0.70, 0.25, 0.05], RARE_PITY = 5, EPIC_PITY = 15, FIRST_FIND = "pandan", SHINY_AT = 3;
// Collection sets: every find belongs to exactly one themed set. Owning every find in a set unlocks that set's outfit
// (see Dress up Tunas). Like the other outfits it comes from the collection, so nothing new is saved.
const SETS = [
  { id: "garden", ids: ["pandan", "clover", "pucuk", "melur", "kertas", "raya", "lucky"], wear: "flowercrown" },
  { id: "forest", ids: ["rubber", "feather", "mushroom", "gugur", "enggang", "rafflesia"], wear: "mushcap" },
  { id: "sea", ids: ["kerang", "pebble", "dew", "pearl", "moonshell"], wear: "shells" },
  { id: "night", ids: ["kelip", "crystal", "star"], wear: "nightcap" },
  { id: "treasure", ids: ["goldleaf", "rambutan", "goldsprout"], wear: "medal" },
  { id: "seasons", ids: ["umbrella", "wau", "durian", "lantern"], wear: "wauclip" },
  { id: "ramadan", ids: ["ketupat", "pelita", "kurma"], wear: "ketupatcharm", ram: true },
];
const bookSets = (f = findsState()) => { const r = ramShown(f); return SETS.filter(x => !x.ram || r); };
const setName = id => (T("sets") || {})[id] || id;
const setHave = (st, f = findsState()) => st.ids.filter(id => findCount(f, id)).length;
const setDone = (id, f = findsState()) => { const st = SETS.find(x => x.id === id); return !!st && setHave(st, f) === st.ids.length; };
// Small chunky art in the app's style: a dark outline (c[1]), a fill (c[0]) and a white shine.
const FIND_ART = {
  leaf: (f, d) => `<path d="M24 5c-11 8-15 20-12 31 1.5 5 6 7 12 7s10.5-2 12-7c3-11-1-23-12-31z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M24 15v26M24 26l-6-5M24 33l6-5" stroke="${d}" stroke-width="2.5" stroke-linecap="round" fill="none"/>`,
  clover: (f, d) => `<path d="M24 30q2 8 8 13" stroke="${d}" stroke-width="3" stroke-linecap="round" fill="none"/>${[[24, 13], [14, 25], [34, 25]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${f}" stroke="${d}" stroke-width="3"/>`).join("")}<circle cx="24" cy="23" r="3" fill="${d}"/>`,
  clover4: (f, d) => `<path d="M24 30q2 8 8 13" stroke="${d}" stroke-width="3" stroke-linecap="round" fill="none"/>${[[24, 11], [12, 22], [36, 22], [24, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.5" fill="${f}" stroke="${d}" stroke-width="3"/>`).join("")}<circle cx="24" cy="22" r="3" fill="${d}"/>`,
  seed: (f, d) => `<ellipse cx="24" cy="26" rx="15" ry="13" fill="${f}" stroke="${d}" stroke-width="3"/>`,
  glow: (f, d) => `<circle cx="24" cy="25" r="18" fill="${f}" opacity=".35"/><ellipse cx="24" cy="27" rx="8" ry="10" fill="${f}" stroke="${d}" stroke-width="3"/><path d="M17 18q-6-6-10-3M31 18q6-6 10-3" stroke="${d}" stroke-width="2.5" stroke-linecap="round" fill="none"/>`,
  shell: (f, d) => `<path d="M24 40L8 22a16 14 0 0 1 32 0z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M24 40L16 13M24 40V10M24 40l8-27" stroke="${d}" stroke-width="2.5" stroke-linecap="round" fill="none"/><rect x="19" y="38" width="10" height="5" rx="2" fill="${d}"/>`,
  feather: (f, d) => `<path d="M38 7C22 9 11 21 12 36l3 3c14 0 24-12 23-32z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M36 10L10 42M27 20l-7 1M31 24l-8 5" stroke="${d}" stroke-width="2.5" stroke-linecap="round" fill="none"/>`,
  mushroom: (f, d) => `<path d="M19 28h10v11a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3z" fill="#fff4e0" stroke="${d}" stroke-width="3"/><path d="M7 28a17 16 0 0 1 34 0z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><circle cx="17" cy="20" r="3" fill="#fff"/><circle cx="29" cy="17" r="2.5" fill="#fff"/><circle cx="33" cy="24" r="2" fill="#fff"/>`,
  drop: (f, d) => `<path d="M24 6C16 18 11 24 11 31a13 13 0 0 0 26 0c0-7-5-13-13-25z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/>`,
  flower: (f, d) => `${[0, 72, 144, 216, 288].map(a => `<ellipse cx="24" cy="13" rx="7" ry="10" fill="${f}" stroke="${d}" stroke-width="2.5" transform="rotate(${a} 24 24)"/>`).join("")}<circle cx="24" cy="24" r="5.5" fill="#ffc21a" stroke="#c48a00" stroke-width="2.5"/>`,
  sprout: (f, d) => `<path d="M24 42V24" stroke="${d}" stroke-width="3.5" stroke-linecap="round"/><path d="M24 26C12 28 7 20 8 11c10-1 16 5 16 15zM24 22c1-9 7-14 16-13 1 9-5 15-16 13z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M15 42h18" stroke="${d}" stroke-width="3.5" stroke-linecap="round"/>`,
  spiky: (f, d) => `${Array.from({ length: 12 }, (_, i) => `<path d="M24 12V7q0-2.5 3-3" stroke="#4aa85c" stroke-width="3" stroke-linecap="round" fill="none" transform="rotate(${i * 30} 24 25)"/>`).join("")}<circle cx="24" cy="25" r="13" fill="${f}" stroke="${d}" stroke-width="3"/>`,
  gem: (f, d) => `<path d="M14 8h20l8 11-18 23L6 19z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M6 19h36M18 19l6 23 6-23M14 8l4 11 6-11 6 11 4-11" stroke="${d}" stroke-width="2" stroke-linejoin="round" fill="none"/>`,
  star: (f, d) => `<path d="M24 5l5.6 11.6 12.7 1.8-9.2 9 2.2 12.6L24 34l-11.3 6 2.2-12.6-9.2-9 12.7-1.8z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/>`,
  umbrella: (f, d) => `<path d="M24 22v15a4 4 0 0 1-8 0" stroke="${d}" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M5 24a19 17 0 0 1 38 0q-4.7-3-9.5 0-4.7-3-9.5 0-4.7-3-9.5 0-4.7-3-9.5 0z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M24 7q-6 7-4.7 17M24 7q6 7 4.7 17" stroke="${d}" stroke-width="2" fill="none"/><path d="M24 4v3" stroke="${d}" stroke-width="3" stroke-linecap="round"/><path d="M38 34q1 3 0 5M32 38q1 3 0 5" stroke="#6fb8ff" stroke-width="2.5" stroke-linecap="round"/>`,
  wau: (f, d) => `<path d="M24 4l7 10-7 26-7-26z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M6 15q9-4 18 1 9-5 18-1-3 7-11 6l-7-3-7 3c-8 1-11-6-11-6z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M10 37q14-4 28 0-6 6-14 3-8 3-14-3z" fill="#ffd34d" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="17" r="2.5" fill="#fff"/>`,
  durian: (f, d) => `${Array.from({ length: 14 }, (_, i) => `<path d="M24 11l2.4-4.5h-4.8z" fill="${d}" transform="rotate(${i * 360 / 14} 24 26)"/>`).join("")}<ellipse cx="24" cy="26" rx="14" ry="15" fill="${f}" stroke="${d}" stroke-width="3"/><path d="M24 11V5q1-2 4-2" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M17 22l2 2M28 19l2 2M21 31l2 2M30 28l2 2" stroke="${d}" stroke-width="2.2" stroke-linecap="round"/>`,
  lantern: (f, d) => `<path d="M24 3v5" stroke="${d}" stroke-width="3" stroke-linecap="round"/><rect x="17" y="7" width="14" height="5" rx="2" fill="#ffd34d" stroke="#c48a00" stroke-width="2.5"/><ellipse cx="24" cy="24" rx="15" ry="12.5" fill="${f}" stroke="${d}" stroke-width="3"/><path d="M24 11.5q-8 12.5 0 25M24 11.5q8 12.5 0 25" stroke="${d}" stroke-width="2" fill="none"/><rect x="17" y="35" width="14" height="5" rx="2" fill="#ffd34d" stroke="#c48a00" stroke-width="2.5"/><path d="M21 40v5M24 40v6M27 40v5" stroke="#ffd34d" stroke-width="2" stroke-linecap="round"/>`,
  ketupat: (f, d) => `<path d="M24 11q-3-5-9-6M24 11q4-5 10-4" stroke="${d}" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M24 11l14 14-14 14-14-14z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M17 18l14 14M31 18L17 32" stroke="${d}" stroke-width="2" stroke-linecap="round" fill="none" opacity=".8"/><path d="M20.5 35.5l14-14M13.5 28.5l14-14" stroke="#e4f7b8" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7"/>`,
  pelita: (f, d) => `<circle cx="24" cy="16" r="11" fill="#ffd23f" opacity=".3"/><path d="M24 6c-5 6-6 10-3.5 13.5 2 2 5 2 7 0C30 16 29 12 24 6z" fill="#ffd23f" stroke="#e07a1a" stroke-width="2.5" stroke-linejoin="round"/><path d="M8 26h32q-1 11-16 11T8 26z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M40 26q4-1 5-4" stroke="${d}" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M24 22v4" stroke="${d}" stroke-width="2.5" stroke-linecap="round"/><rect x="17" y="37" width="14" height="5" rx="2.5" fill="${f}" stroke="${d}" stroke-width="3"/><path d="M13 30q11 3 22 0" stroke="#ffe0a8" stroke-width="2" stroke-linecap="round" fill="none" opacity=".8"/>`,
  kurma: (f, d) => `<path d="M24 4v6M24 10q-6 2-7 8M24 10q6 2 7 8" stroke="#6b8f2a" stroke-width="3" stroke-linecap="round" fill="none"/><ellipse cx="17" cy="29" rx="7.5" ry="12" fill="${f}" stroke="${d}" stroke-width="3" transform="rotate(12 17 29)"/><ellipse cx="31" cy="29" rx="7.5" ry="12" fill="${f}" stroke="${d}" stroke-width="3" transform="rotate(-12 31 29)"/><path d="M14 24q1-4 4-5M28 24q1-4 4-5" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".5" fill="none"/>`,
  rafflesia: (f, d) => `${[0, 72, 144, 216, 288].map(a => `<path d="M24 22c-9-2-12-10-8-16 5-3 12-3 16 0 4 6 1 14-8 16z" fill="${f}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round" transform="rotate(${a} 24 25)"/>`).join("")}<circle cx="24" cy="25" r="8" fill="${d}"/><circle cx="24" cy="25" r="4.5" fill="#3a0c05"/><circle cx="18" cy="9" r="1.6" fill="#fff"/><circle cx="38" cy="18" r="1.6" fill="#fff"/><circle cx="34" cy="38" r="1.6" fill="#fff"/><circle cx="12" cy="36" r="1.6" fill="#fff"/><circle cx="9" cy="20" r="1.6" fill="#fff"/>`,
};
const SHINE = '<ellipse cx="18" cy="17" rx="4" ry="2.5" fill="#fff" opacity=".55" transform="rotate(-35 18 17)"/>';
const findArt = f => `<svg viewBox="0 0 48 48" aria-hidden="true">${(FIND_ART[f.s] || FIND_ART.seed)(f.c[0], f.c[1])}${["seed", "drop", "gem", "glow"].includes(f.s) ? SHINE : ""}</svg>`;
const findName = id => (T("finds") || {})[id] || id, rarityName = r => T("rarity")[r] || "";
// Saved as store.finds = { got: { id: { n, d } }, log: { day: id }, dry, edry }. Missing or odd values from an old backup fall back to empty.
function findsState() {
  const f = store.finds && typeof store.finds === "object" ? store.finds : (store.finds = {});
  if (!f.got || typeof f.got !== "object") f.got = {}; if (!f.log || typeof f.log !== "object") f.log = {};
  f.dry = Math.max(0, +f.dry || 0); f.edry = Math.max(0, +f.edry || 0); return f;
}
const findCount = (f, id) => Math.max(0, +((f.got[id] || {}).n) || 0);
const isShiny = (f, id) => findCount(f, id) >= SHINY_AT;
// The promise behind the odds, read from the same counters rollRarity uses: a Rare or better (or an Epic) is sure to drop
// within this many chests. pityHTML shows it next to the daily chest, one pip filled per chest since the last Rare.
const rareWithin = (f = findsState()) => Math.max(1, RARE_PITY - f.dry), epicWithin = (f = findsState()) => Math.max(1, EPIC_PITY - f.edry);
function pityHTML() {
  const n = rareWithin(), pips = Array.from({ length: RARE_PITY }, (_, i) => `<i class="${i < RARE_PITY - n ? "on" : ""}"></i>`).join("");
  return `<div class="pity${n === 1 ? " sure" : ""}">${I.chest}<div><span>${T("findsPity", n)}</span><span class="pity-pips" aria-hidden="true">${pips}</span></div></div>`;
}
// minR 1 = Rare or better for sure (the weekly chest's first find).
function rollRarity(f, rand, minR = 0) {
  if (f.edry + 1 >= EPIC_PITY) return 2;
  if (minR >= 1 || f.dry + 1 >= RARE_PITY) return rand() < FIND_ODDS[2] / (FIND_ODDS[1] + FIND_ODDS[2]) ? 2 : 1;
  const x = rand(); return x < FIND_ODDS[2] ? 2 : x < FIND_ODDS[2] + FIND_ODDS[1] ? 1 : 0;
}
// common = a Common find that leaves the pity counters alone (the Saturday bonus), so the chest promise stays exact.
function openFind(today, rand = Math.random, minR = 0, common = false) {
  const f = findsState(), first = !minR && !FINDS.some(x => findCount(f, x.id));
  const r = first || common ? 0 : rollRarity(f, rand, minR), day = keyToDate(today), pool = FINDS.filter(x => x.r === r && inSeason(x, day)), fresh = pool.filter(x => !findCount(f, x.id));
  const dull = pool.filter(x => !isShiny(f, x.id)), season = fresh.filter(x => x.m || x.ram), from = season.length ? season : fresh.length ? fresh : dull.length ? dull : pool;
  const item = first ? FINDS.find(x => x.id === FIRST_FIND) : from[Math.floor(rand() * from.length)];
  const n = findCount(f, item.id) + 1;
  f.got[item.id] = { n, d: (f.got[item.id] || {}).d || today }; f.log[today] = item.id;
  if (!common) { f.dry = r >= 1 ? 0 : f.dry + 1; f.edry = r === 2 ? 0 : f.edry + 1; }
  Object.keys(f.log).forEach(k => { if (k < dkey(new Date(Date.now() - 40 * 864e5))) delete f.log[k]; });
  return { item, n };
}
const SPARKS = `<i class="spk s1" aria-hidden="true">${I.spark}</i><i class="spk s2" aria-hidden="true">${I.spark}</i>`;
// A repeat says how close it is to shiny; the copy that makes it shiny gets its own line and sparkles.
function findCard({ item, n }) {
  const shiny = n >= SHINY_AT, line = n === 1 ? T("findNew") : n < SHINY_AT ? T("findToShiny", n, SHINY_AT) : n === SHINY_AT ? T("findShinyNow") : T("findAgain", n);
  return `<div class="find r${item.r}${shiny ? " shiny" : ""}${n === SHINY_AT ? " shiny-new" : ""}"><span class="find-art">${findArt(item)}${shiny ? SPARKS : ""}</span><span class="find-txt"><small>${rarityName(item.r)}${shiny ? " · " + T("shinyTag") : ""}</small><b>${findName(item.id)}</b><span>${line}</span></span></div>`;
}
// The collection book: every find has a fixed slot (common, then rare, then epic). Ones not found yet show as a
// silhouette with "? ? ?" and their rarity, so players can see what's left to collect.
function findsHTML() {
  const f = findsState(), today = dkey(routineDate()), book = bookFinds(f), owned = book.filter(x => findCount(f, x.id)), shinyN = book.filter(x => isShiny(f, x.id)).length;
  const cell = x => { const n = findCount(f, x.id);
    const sz = x.m || x.ram ? (inSeason(x) ? T("seasonNow") : x.ram ? T("ramFindTag") : seasonName(x)) : "";
    if (!n) return `<li class="fcell lock r${x.r}${(x.m || x.ram) && inSeason(x) ? " now" : ""}"><span class="sr">${T("findLocked")} · ${rarityName(x.r)}${sz ? " · " + sz : ""}</span><span class="find-art">${findArt(x)}</span><b aria-hidden="true">? ? ?</b><small aria-hidden="true">${sz || rarityName(x.r)}</small></li>`;
    const sh = n >= SHINY_AT, lv = upLv(x.id), mk = upState().mark[x.id], label = `${findName(x.id)}${lv ? " +" + lv : ""} · ${rarityName(x.r)}${sh ? " · " + T("shinyTag") : ""} · ×${n}${mk ? " · " + T("rpMarkA", mk) : ""}`;
    return `<li class="fcell r${x.r}${sh ? " shiny" : ""}${lv ? " g" + lv : ""}${upSel === x.id ? " sel" : ""}">${lv ? `<i class="f-lv" aria-hidden="true">+${lv}</i>` : ""}${mk ? `<i class="f-mk" aria-hidden="true">${RP_ICO}</i>` : ""}<button class="fc-hit" type="button" data-up="${x.id}" aria-expanded="${upSel === x.id}" aria-label="${esc(label)}${f.log[today] === x.id ? " · " + T("newBadge") : ""} · ${T("upOpenA")}"></button><span class="find-art">${findArt(x)}${sh ? SPARKS : ""}</span><b aria-hidden="true">${findName(x.id)}</b><small aria-hidden="true">${rarityName(x.r)}${n > 1 ? ` · ×${n}` : ""}</small>${f.log[today] === x.id ? `<i class="b-new" aria-hidden="true">${T("newBadge")}</i>` : ""}</li>`; };
  return `<section class="me-trophy me-finds" aria-labelledby="findsT"><div class="me-th"><h3 id="findsT">${T("findsTitle")}</h3><span>${owned.length} / ${book.length}</span></div>
    <div class="bar"><i style="${fillPct(100 * owned.length / book.length)}"></i></div>
    ${owned.length ? `<p class="f-pity">${I.chest}<span>${T("findsPity", rareWithin(f))}</span></p><p class="f-odds">${T("findsOdds", FIND_ODDS.map((o, r) => [rarityName(r), Math.round(o * 100)]), epicWithin(f))}</p>`
      : `<p class="f-empty">${I.chest}<span>${T("findsEmpty")}</span></p>`}
    ${owned.length ? `<p class="f-up">${I.star}<span>${T("upStars", starsLeft())}</span></p><p class="f-rp">${RP_ICO}<span>${T("rpHave", rpHeld())}</span></p>${upPanelHTML()}` : ""}
    ${owned.length ? `<p class="f-shiny"><i aria-hidden="true">${I.spark}</i><span><b>${T("findsShiny", shinyN, book.length)}</b> ${shinyN === book.length ? T("findsShinyAll") : T("findsShinyHelp", SHINY_AT)}</span></p>` : ""}
    ${FINDS.filter(x => x.m && inSeason(x)).map(x => `<p class="f-season">${I.spark}<span>${findCount(f, x.id) ? T("seasonGot", findName(x.id)) : T("seasonLine", seasonName(x))}</span></p>`).join("")}
    ${FINDS.some(x => x.ram && inSeason(x)) ? `<p class="f-season">${I.spark}<span>${FINDS.some(x => x.ram && !findCount(f, x.id)) ? T("ramFindsLine") : T("ramFindsGot")}</span></p>` : ""}
    <div class="fsets">${bookSets(f).map(st => { const n = setHave(st, f), all = n === st.ids.length, w = WEAR.find(x => x.id === st.wear);
      return `<section class="fset${all ? " done" : ""}" aria-labelledby="fs-${st.id}"><div class="fs-h"><h4 id="fs-${st.id}">${setName(st.id)}</h4><span>${all ? I.check : ""}${n} / ${st.ids.length}</span></div>
        <ul class="fgrid">${st.ids.map(id => cell(FINDS.find(x => x.id === id))).join("")}</ul>
        <p class="fs-rew"><span class="find-art">${wearArt(w)}</span><span>${all ? T("setRewardGot", wearName(w.id)) : T("setReward", wearName(w.id))}</span></p></section>`; }).join("")}</div></section>`;
}

/* ================= Find upgrade ================= */
// Spend a spare copy of a find plus Stars to try to raise it a glow tier (+1 to +5). The chance is shown before every
// try. A failed try uses the spare and the Stars and adds +10% to that find's next try, so success always comes within a
// few tries. From +2 up, a failed try can also slip the find one grade (never below +1, and a find is never lost); the
// risk is shown before the try. A slipped find keeps a restore mark that never expires: 1 restore point puts it back to
// the grade it had. Restore points come only from real habits: 1 per new level, 1 per weekly chest and 1 per 7 days of
// a streak (7, 14, 21...); everyone starts with 1. They can't be bought. Spares are copies beyond the first; spent ones are counted apart, so
// a shiny find stays shiny. Stars to spend = Stars earned on every day so far (3 per finished section, as on the path)
// minus Stars already spent, and never below 0. Saved as store.up = { lv: { id: tier }, used: { id: spares spent },
// pity: { id: extra % }, spent: Stars spent, mark: { id: grade to restore to }, rp: restore points held, sm: last day a
// 7-day streak point was given }. Old data without it has nothing upgraded; without rp it starts with 1,
// and without sm it starts from the current streak, so nothing is handed out in a burst.
const UP_MAX = 5, UP_ODDS = [90, 75, 60, 45, 35], UP_STARS = [10, 20, 30, 40, 50], UP_PITY = 10;
const UP_DROP = [0, 0, 20, 30, 40], RP_START = 1, RP_MAX = 99, RP_STREAK = 7; // UP_DROP: % a miss slips one grade, by the grade it's at
function upState() {
  const u = store.up && typeof store.up === "object" && !Array.isArray(store.up) ? store.up : (store.up = {});
  ["lv", "used", "pity", "mark"].forEach(k => { if (!u[k] || typeof u[k] !== "object" || Array.isArray(u[k])) u[k] = {};
    Object.keys(u[k]).forEach(id => { const v = Math.floor(+u[k][id]); if (!(v > 0) || !FINDS.some(x => x.id === id)) delete u[k][id]; else u[k][id] = Math.min(v, k === "lv" || k === "mark" ? UP_MAX : k === "pity" ? 100 : 9999); }); });
  // A mark only stays while the find is below the grade it can go back to.
  Object.keys(u.mark).forEach(id => { if (u.mark[id] <= (u.lv[id] || 0) || !u.lv[id]) delete u.mark[id]; });
  u.spent = Math.max(0, Math.floor(+u.spent) || 0);
  const rp = Math.floor(+u.rp); u.rp = u.rp == null || !(rp >= 0) ? RP_START : Math.min(rp, RP_MAX);
  if (typeof u.sm !== "string" || (u.sm && !/^\d{4}-\d\d-\d\d$/.test(u.sm))) delete u.sm;
  return u;
}
const upLv = id => upState().lv[id] || 0;
const upSpare = (id, f = findsState()) => Math.max(0, findCount(f, id) - 1 - (upState().used[id] || 0));
function starsEarned() { let s = 0; Object.keys(store.days).forEach(k => { const d = keyToDate(k); nodesFor(d).forEach(n => { if (n.kind !== "weekly") s += starsFor(nodeState(n, d)); }); }); return s; }
const starsLeft = () => Math.max(0, starsEarned() - upState().spent);
const upChance = id => { const n = upLv(id); return n >= UP_MAX ? 0 : Math.min(100, UP_ODDS[n] + (upState().pity[id] || 0)); };
// Chance this try ends one grade lower: it has to miss, then slip.
const upRisk = id => Math.round((100 - upChance(id)) * (UP_DROP[upLv(id)] || 0) / 100);
const rpHeld = () => upState().rp;
function rpGive(n) { const u = upState(), had = u.rp; u.rp = Math.min(RP_MAX, u.rp + Math.max(0, n)); return u.rp - had; }
// Every 7 days of a streak (7, 14, 21...) gives a restore point. Each one is tied to the day it was reached, and only
// days after the last one rewarded count, so unticking and ticking again, or fixing an old day that joins two streaks,
// can't earn the same point twice. sm = that last day ("" = none yet).
function checkStreakRp(S, live) {
  const u = upState(), x = routineDate(); if (!dayOK(x)) x.setDate(x.getDate() - 1);
  x.setDate(x.getDate() - Math.max(0, S.streak - 1));
  const days = []; for (let k = 1; k <= Math.floor(S.streak / RP_STREAK); k++) { const d = new Date(x); d.setDate(d.getDate() + k * RP_STREAK - 1); days.push(dkey(d)); }
  if (u.sm == null) { u.sm = days.slice(-1)[0] || ""; save(); return; }
  const fresh = days.filter(k => k > u.sm); if (!fresh.length) return;
  const got = rpGive(fresh.length), m = days.length; u.sm = fresh.slice(-1)[0]; save();
  if (live && got) { toast(T("rpStreak", m * RP_STREAK, rpHeld()), "flame", 4200); sfx("level"); buzz([20, 40, 20]); }
}
let upSel = "", upBusy = false;
const upCard = (x, n, big) => `<div class="up-card r${x.r}${n ? " g" + n : ""}${big ? " big" : ""}" aria-hidden="true"><span class="find-art">${findArt(x)}</span>${n ? `<i class="f-lv">+${n}</i>` : ""}</div>`;
function upPanelHTML() {
  const f = findsState(), x = FINDS.find(v => v.id === upSel); if (!x || !findCount(f, x.id)) return "";
  const n = upLv(x.id), u = upState(), spare = upSpare(x.id, f), stars = starsLeft(), cost = UP_STARS[n] || 0, ch = upChance(x.id), pity = u.pity[x.id] || 0;
  const okSpare = spare >= 1, okStars = stars >= cost, risk = upRisk(x.id), mk = u.mark[x.id], rp = u.rp;
  const rest = mk ? `<div class="up-rest">${RP_ICO}<p><b>${T("rpMarkT", mk)}</b><span>${rp ? T("rpMarkHow", rp) : T("rpNone")}</span></p>
    <button class="btn small" type="button" data-up-restore ${rp ? "" : "disabled"}>${T("rpUse", mk)}</button></div>` : "";
  return `<section class="upbox" id="upBox" aria-labelledby="upT"><button class="up-x" type="button" data-up-close aria-label="${T("close")}">${I.x}</button>
    ${upCard(x, n)}<h4 id="upT">${findName(x.id)}${n ? ` +${n}` : ""}</h4>${rest}
    ${n >= UP_MAX ? `<p class="up-why">${T("upMax")}</p>` : `<div class="up-odds"><b>${T("upTo", n + 1)}</b><span class="up-pct">${ch}%</span>${pity ? `<small>${T("upPity", pity)}</small>` : ""}
      ${n >= 2 ? `<span class="up-risk">${T("upRisk", risk, n - 1)}</span>` : ""}</div>
    <ul class="up-cost"><li class="${okSpare ? "ok" : "no"}">${findArt(x)}<span>${T("upCostDup", spare)}</span></li><li class="${okStars ? "ok" : "no"}">${I.star}<span>${T("upCostStars", cost, stars)}</span></li></ul>
    <button class="btn" type="button" data-up-try ${okSpare && okStars ? "" : "disabled"}>${T("upTry", ch)}</button>
    <p class="up-why">${!okSpare ? T("upNeedDup") : !okStars ? T("upNeedStars") : n >= 2 ? T("upSafeDrop", UP_DROP[n]) : T("upSafe")}</p>`}${holdRowHTML(x)}</section>`;
}
function tryUpgrade() {
  const id = upSel, u = upState(), f = findsState(), n = upLv(id), x = FINDS.find(v => v.id === id);
  if (upBusy || !x || n >= UP_MAX || upSpare(id, f) < 1 || starsLeft() < UP_STARS[n]) return;
  const ch = upChance(id), win = Math.random() * 100 < ch;
  u.used[id] = (u.used[id] || 0) + 1; u.spent += UP_STARS[n];
  const slip = !win && Math.random() * 100 < UP_DROP[n];
  if (win) { u.lv[id] = n + 1; delete u.pity[id]; if ((u.mark[id] || 0) <= n + 1) delete u.mark[id]; }
  else { u.pity[id] = Math.min(100, (u.pity[id] || 0) + UP_PITY); if (slip) { u.lv[id] = n - 1; u.mark[id] = Math.max(u.mark[id] || 0, n); } }
  save(); upBusy = true;
  // Suspense: the card shakes while its glow builds, three rising ticks, then the reveal.
  const box = $("upBox"), calm = reduced(); if (box) { box.classList.add("rolling"); const b = box.querySelector("[data-up-try]"); if (b) b.disabled = true; }
  if (!calm) [0, 1, 2].forEach(i => setTimeout(() => sfx("star" + (i + 1)), 350 + i * 380));
  buzz(10);
  setTimeout(() => {
    upBusy = false; if (sheetId === "me") { renderSheet(true); upFocus(); }
    if (win) queueCele({ title: T("upWinT", n + 1), sub: T("upWinSub", findName(id), n + 1), color: "green", sound: "level", art: upCard(x, n + 1, true), tiles: [] });
    else { sfx("undo"); buzz(20); toast(slip ? T("upSlip", findName(id), n - 1, n, rpHeld()) : T("upFail", findName(id), upChance(id)), "heart", slip ? 5200 : 3800); const b = $("upBox"); if (b && !calm) b.classList.add("miss"); }
  }, calm ? 300 : 1500);
}
// Spend 1 restore point to put a slipped find back to the grade it had.
function useRestore() {
  const id = upSel, u = upState(), x = FINDS.find(v => v.id === id), mk = u.mark[id];
  if (upBusy || !x || !mk || u.rp < 1) return;
  u.rp--; u.lv[id] = mk; delete u.mark[id]; save();
  if (sheetId === "me") { renderSheet(true); upFocus(); }
  queueCele({ title: T("rpBackT", mk), sub: T("rpBackSub", findName(id), mk, u.rp), color: "green", sound: "level", art: upCard(x, mk, true), tiles: [] });
}
// The panel is drawn again after a try, so focus goes back to it (the next try, or Close when it can't be tried).
function upFocus() { const b = $("upBox"); if (b) (b.querySelector("[data-up-restore]:not([disabled])") || b.querySelector("[data-up-try]:not([disabled])") || b.querySelector("[data-up-close]")).focus({ preventScroll: true }); }
const RP_SVG = `<circle cx="24" cy="24" r="20" fill="var(--green)" stroke="var(--green-d)" stroke-width="3"/><path d="M33.5 26.5A10 10 0 1 1 30 15.5" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M26.5 10.5l9 2.5-3.5 8.5z" fill="#fff" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="15" cy="13" rx="3.5" ry="2" fill="#fff" opacity=".5" transform="rotate(-35 15 13)"/>`;
const RP_ICO = `<svg class="rp-ico" viewBox="0 0 48 48" aria-hidden="true">${RP_SVG}</svg>`;
const rpCard = n => n ? `<div class="find rp-find"><span class="find-art">${RP_ICO}</span><span class="find-txt"><small>${T("shieldBonus")}</small><b>${T("rpName", n)}</b><span>${T("rpGot", rpHeld())}</span></span></div>` : "";
$("shBody").addEventListener("click", e => {
  if (sheetId !== "me") return;
  const o = e.target.closest("[data-up]");
  if (o) { audio(); upSel = upSel === o.dataset.up ? "" : o.dataset.up; renderSheet(true); sfx("pop");
    const b = $("upBox"); if (b) { b.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" }); upFocus(); }
    else { const c = $("shBody").querySelector(`[data-up="${o.dataset.up}"]`); if (c) c.focus({ preventScroll: true }); } return; }
  if (e.target.closest("[data-up-close]")) { const id = upSel; upSel = ""; renderSheet(true); const c = $("shBody").querySelector(`[data-up="${id}"]`); if (c) c.focus({ preventScroll: true }); return; }
  const hb = e.target.closest("[data-hold]"); if (hb) { audio(); return setHold(hb.dataset.hold); }
  if (e.target.closest("[data-up-try]")) { audio(); tryUpgrade(); }
  if (e.target.closest("[data-up-restore]")) { audio(); useRestore(); }
});

/* ================= Favourite find ================= */
// Me → Collection: tap a find you own, then "Give to Tunas", and Tunas holds it on Today (and on the Me card), so finds
// show up outside the Me tab. One find at a time; "Put it down" clears it. Looks only: no XP, nothing is spent and the
// find stays in the collection (upgrades, garden and shiny copies are untouched). Saved as store.hold = find id, an
// optional key carried by backups like the rest of store; old data has none. A held find that isn't owned (e.g. after
// restoring an older backup) just isn't drawn; nothing is deleted.
function holdState() {
  // Runs at startup before FINDS exists, so the id is only checked for shape here; holdFind checks it's owned.
  const h = store.hold; if (h != null && (typeof h !== "string" || !/^[a-z0-9]{1,24}$/.test(h))) delete store.hold;
}
const holdFind = (f = findsState()) => { const id = store.hold; return (id && findCount(f, id) && FINDS.find(x => x.id === id)) || null; };
// The held find sits in Tunas's right paw, inside the body group so it hops along; a little paw wraps around it.
function holdSVG(svg) {
  const x = holdFind(); if (!x) return svg;
  const art = findArt(x).replace("<svg ", '<svg x="87" y="67" width="33" height="33" ');
  return svg.replace(/<\/g>\s*<\/svg>\s*$/, `<g class="hold">${art}<ellipse cx="95" cy="93" rx="6.5" ry="5" fill="var(--m-limb)"/></g></g></svg>`);
}
function holdRowHTML(x) {
  const on = store.hold === x.id;
  return `<div class="up-hold"><p class="up-why">${on ? T("holdOn") : T("holdHelp")}</p>
    <button class="btn ${on ? "ghost " : ""}small" type="button" data-hold="${on ? "" : x.id}" aria-pressed="${on}">${I.heart}<span>${on ? T("holdDrop") : T("holdGive")}</span></button></div>`;
}
function setHold(id) {
  if (id && !findCount(findsState(), id)) return;
  if ((store.hold || "") === id) return;
  if (id) store.hold = id; else delete store.hold;
  save(); paintMascot(); sfx(id ? "ding" : "undo"); buzz(15);
  if (sheetId === "me") { renderSheet(true); const b = $("shBody").querySelector("[data-hold]"); if (b) b.focus({ preventScroll: true });
    const av = $("shBody").querySelector(".me-av"); if (av && id) { setMood(av, "cheer"); jump(av); } }
  say(id ? T("holdSay", findName(id)) : T("holdSayNone"), "", id ? "cheer" : "happy", 3000);
}

/* ================= Tunas garden ================= */
// Me → Tunas garden: a small scene around Tunas where finds you own can be planted in spots. Tap a spot, pick a find;
// a find can be moved to another spot or taken out any time, and it always stays in the collection (planting spends
// nothing, so upgrades and shiny copies are untouched). The garden starts with 3 spots and opens 1 more for every 3
// different finds owned, up to 9, so new finds always have somewhere to go. It gives no XP and never locks anything.
// Saved as store.garden = { s: [findId or "", ...] } (spot by spot) and carried by backups like the rest of store.
// A planted find that isn't owned (e.g. after restoring an older backup) shows as an empty spot; nothing is deleted.
const GD_MIN = 3, GD_MAX = 9, GD_EVERY = 3;
// Where each spot sits in the scene (left %, top %, size): the first ones open at the front, later ones further back.
const GD_POS = [[50, 77, 1], [20, 75, 1], [80, 75, 1], [35, 59, .86], [65, 59, .86], [9, 56, .82], [91, 56, .82], [20, 41, .72], [80, 41, .72]];
I.flower = '<svg class="ico" viewBox="0 0 24 24"><path d="M11 13h2v9h-2z"/><path d="M12.5 19c1-3 3.5-4.5 6.5-4.5-.5 3-3 4.5-6.5 4.5z"/><circle cx="12" cy="5" r="3.3"/><circle cx="16.4" cy="8.2" r="3.3"/><circle cx="14.7" cy="13" r="3.3"/><circle cx="9.3" cy="13" r="3.3"/><circle cx="7.6" cy="8.2" r="3.3"/></svg>';
function gardenState() {
  const g = store.garden; if (g == null) return;
  if (!g || typeof g !== "object" || Array.isArray(g)) { delete store.garden; return; }
  const seen = new Set();
  // Runs at startup before FINDS and GD_MAX exist (9 = GD_MAX), so ids are only checked for shape here; gdAt shows a spot
  // only if its find is owned.
  g.s = (Array.isArray(g.s) ? g.s : []).slice(0, 9).map(id => (typeof id === "string" && /^[a-z0-9]{1,24}$/.test(id) && !seen.has(id) ? (seen.add(id), id) : ""));
  while (g.s.length && !g.s[g.s.length - 1]) g.s.pop();
}
const gdOwnedN = (f = findsState()) => FINDS.filter(x => findCount(f, x.id)).length;
const gdOpen = (n = gdOwnedN()) => Math.min(GD_MAX, GD_MIN + Math.floor(n / GD_EVERY));
// What shows in spot k: a find that's owned, else nothing.
const gdAt = (k, f = findsState()) => { const id = ((store.garden || {}).s || [])[k] || ""; return id && findCount(f, id) ? FINDS.find(x => x.id === id) : null; };
const gdPlanted = (f = findsState()) => Array.from({ length: gdOpen(gdOwnedN(f)) }, (_, k) => gdAt(k, f)).filter(Boolean).length;
let gdSel = -1, gdPop = -1;
function gardenRowHTML() {
  const f = findsState(), open = gdOpen(gdOwnedN(f)), n = gdPlanted(f);
  return navRow({ sub: "garden", ico: "flower", t: T("gdName"), s: n ? T("gdRow", n, open) : T("gdRowEmpty"), tag: `${n} / ${open}`, c: "green" });
}
const GD_BG = `<svg class="gd-bg" viewBox="0 0 320 240" preserveAspectRatio="none" aria-hidden="true">
  <rect width="320" height="240" fill="var(--gd-sky)"/><circle cx="270" cy="42" r="20" fill="var(--gd-sun)"/>
  <path d="M40 56a12 12 0 0 1 22-6 10 10 0 0 1 16 8H34a6 6 0 0 1 6-2z" fill="var(--gd-cloud)"/><path d="M178 34a10 10 0 0 1 18-5 8 8 0 0 1 13 7h-35a5 5 0 0 1 4-2z" fill="var(--gd-cloud)"/>
  <path d="M0 112q80-40 160-16t160-8v152H0z" fill="var(--gd-hill)"/><path d="M0 132q90-22 170-6t150 0v114H0z" fill="var(--gd-grass)"/>
  <g stroke="var(--gd-fence-d)" stroke-width="2.5" fill="var(--gd-fence)" stroke-linejoin="round">${[14, 52, 268, 306].map(x => `<path d="M${x - 6} 138v-22l6-7 6 7v22z"/>`).join("")}</g>
  <path d="M8 122h50M262 122h50" stroke="var(--gd-fence-d)" stroke-width="3" stroke-linecap="round"/>
  <g fill="var(--gd-tuft)">${[[40, 200], [150, 228], [276, 206], [112, 160], [214, 166]].map(([x, y]) => `<path d="M${x} ${y}q2-9 4 0q2-11 4 0q2-8 4 0z"/>`).join("")}</g></svg>`;
function gardenHTML() {
  const f = findsState(), owned = FINDS.filter(x => findCount(f, x.id)), open = gdOpen(owned.length), planted = gdPlanted(f);
  if (gdSel >= open) gdSel = -1;
  const spot = k => { const [x, y, s] = GD_POS[k], st = `left:${x}%;top:${y}%;--s:${s}`;
    if (k >= open) return `<span class="gd-slot soon" style="${st}" aria-hidden="true"><span class="gd-soil"></span></span>`;
    const it = gdAt(k, f), lv = it ? upLv(it.id) : 0, sh = it && isShiny(f, it.id);
    const label = it ? T("gdSpotA", k + 1, findName(it.id) + (lv ? " +" + lv : "")) : T("gdSpotEmptyA", k + 1);
    return `<button type="button" class="gd-slot${it ? " on r" + it.r : ""}${lv ? " glow" : ""}${gdSel === k ? " sel" : ""}${gdPop === k ? " pop" : ""}" style="${st}" data-gd-slot="${k}" aria-expanded="${gdSel === k}" aria-label="${esc(label)}"${owned.length ? "" : " disabled"}>
      <span class="gd-soil"></span>${it ? `<span class="find-art">${findArt(it)}${sh ? SPARKS : ""}</span>` : `<span class="gd-plus">${I.plus || "+"}</span>`}</button>`; };
  const line = owned.length < (GD_MAX - GD_MIN) * GD_EVERY ? T("gdNext", GD_EVERY - (owned.length % GD_EVERY)) : T("gdAllOpen");
  return `<section class="me-trophy me-garden" aria-labelledby="gdT"><div class="me-th"><h3 id="gdT">${T("gdName")}</h3><span>${planted} / ${open}</span></div>
    <div class="gd-scene${planted && planted === open ? " full" : ""}">${GD_BG}<div class="mascot gd-tunas ${planted ? "cheer" : "happy"}" aria-hidden="true">${mascotSVG()}</div>
      ${GD_POS.map((_, k) => spot(k)).join("")}</div>
    ${owned.length ? `<p class="gd-line">${I.flower}<span>${planted && planted === open ? T("gdFull") + " " : ""}${line}</span></p>` : `<p class="f-empty">${I.chest}<span>${T("gdEmpty")}</span></p>`}
    ${gdPickHTML(f, owned)}<p class="w-help">${T("gdHelp")}</p></section>`;
}
function gdPickHTML(f, owned) {
  if (gdSel < 0) return "";
  const s = (store.garden || {}).s || [], here = gdAt(gdSel, f);
  const opt = x => { const at = s.indexOf(x.id), on = at === gdSel, lv = upLv(x.id);
    return `<li><button type="button" class="fcell pk-gd r${x.r}${lv ? " g" + lv : ""}${isShiny(f, x.id) ? " shiny" : ""}${on ? " sel" : ""}" data-gd-put="${x.id}" aria-pressed="${on}">
      <span class="find-art">${findArt(x)}</span><b>${findName(x.id)}${lv ? " +" + lv : ""}</b><small>${on ? T("gdHere") : at >= 0 && at < gdOpen(owned.length) && gdAt(at, f) ? T("gdIn", at + 1) : rarityName(x.r)}</small></button></li>`; };
  return `<div class="card gd-pick" id="gdPick" role="group" aria-labelledby="gdPickT"><div class="me-th"><h4 id="gdPickT">${T("gdPickH", gdSel + 1)}</h4></div><p class="w-help">${T("gdPickSub")}</p>
    <ul class="fgrid gd-list">${owned.map(opt).join("")}</ul>
    <div class="row">${here ? `<button class="btn ghost small" type="button" data-gd-clear>${T("gdClear")}</button>` : ""}<button class="btn small" type="button" data-gd-close>${T("gdClose")}</button></div></div>`;
}
function gdFocusSlot(k) { const b = $("shBody").querySelector(`[data-gd-slot="${k}"]`); if (b) b.focus({ preventScroll: true }); }
// Plant a find in the open spot; if it was in another spot it moves, and whatever was here goes to that spot instead.
function gdPut(id) {
  const k = gdSel, f = findsState(); if (k < 0 || !findCount(f, id)) return;
  const g = (store.garden ||= { s: [] }); gardenState(); const s = g.s; while (s.length <= k) s.push("");
  const from = s.indexOf(id), was = s[k];
  if (from === k) { gdSel = -1; renderSheet(true); return gdFocusSlot(k); }
  if (from >= 0) s[from] = was && findCount(f, was) ? was : "";
  s[k] = id; gardenState(); save();
  gdSel = -1; gdPop = k; sfx("ding"); buzz(15); renderSheet(true); gdPop = -1;
  const av = $("shBody").querySelector(".gd-tunas"); if (av) { setMood(av, "cheer"); jump(av); }
  say(T("gdSay", findName(id)), "", "cheer", 2600); gdFocusSlot(k);
}
function gdClear() {
  const k = gdSel, g = store.garden; if (k < 0 || !g || !g.s) return;
  g.s[k] = ""; gardenState(); save(); sfx("undo"); gdSel = -1; renderSheet(true); gdFocusSlot(k);
}
$("shBody").addEventListener("click", e => {
  if (sheetId !== "me" || subPane !== "garden") return;
  const sl = e.target.closest("[data-gd-slot]");
  if (sl) { audio(); const k = +sl.dataset.gdSlot; gdSel = gdSel === k ? -1 : k; sfx("pop"); renderSheet(true);
    const p = $("gdPick"); if (p) { p.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" }); const b = p.querySelector('[aria-pressed="true"]') || p.querySelector("[data-gd-put]"); if (b) b.focus({ preventScroll: true }); }
    else gdFocusSlot(k); return; }
  const pu = e.target.closest("[data-gd-put]"); if (pu) { audio(); return gdPut(pu.dataset.gdPut); }
  if (e.target.closest("[data-gd-clear]")) { audio(); return gdClear(); }
  if (e.target.closest("[data-gd-close]")) { const k = gdSel; gdSel = -1; renderSheet(true); return gdFocusSlot(k); }
});

/* ================= Tunas grows ================= */
// Tunas grows as habits are ticked over time (the same total as "Habits ticked" in Me): Sprout → Leafy at 50 ticks,
// Budding at 200, Blooming at 500. The stage only ever goes up: unticking, removing a pack or restoring an older backup
// never shrinks Tunas. Saved as store.grow = highest stage reached (0–3). Older data without it fills in quietly with a
// short toast; after that each new stage gets one celebration. Growth gives no XP: it's there to see how far you've come.
const GROW = [0, 50, 200, 500];
const growOf = n => Math.max(0, GROW.filter(x => n >= x).length - 1);
const growStage = () => { const g = Math.round(+store.grow); return g >= 1 && g <= 3 ? g : 0; };
const LEAVES2 = `<path d="M60 23c-4-9-15-11-21-4 5 6 14 8 21 4z" fill="var(--m-leaf)"/><path d="M60 23c4-9 15-11 21-4-5 6-14 8-21 4z" fill="var(--m-leaf)"/>`;
const BUD_STEM = `<path d="M60 14V7" stroke="var(--m-leaf)" stroke-width="3.5" stroke-linecap="round"/>`;
const GROW_ART = ["", LEAVES2,
  `${LEAVES2}${BUD_STEM}<path d="M60-1c5 3 6 8 0 11-6-3-5-8 0-11z" fill="#ee3b45" stroke="#a51d26" stroke-width="2" stroke-linejoin="round"/><path d="M54 8q3 4 6 2 3 2 6-2" fill="var(--m-leaf2)" stroke="var(--m-leaf)" stroke-width="2" stroke-linejoin="round"/>`,
  `${LEAVES2}${BUD_STEM}${[0, 72, 144, 216, 288].map(a => `<ellipse cx="60" cy="1.5" rx="4.6" ry="6" fill="#ee3b45" stroke="#a51d26" stroke-width="2" transform="rotate(${a} 60 7)"/>`).join("")}<circle cx="60" cy="7" r="2.6" fill="#ffd34d" stroke="#c48a00" stroke-width="1.4"/><path d="M60 7l4.5-5" stroke="#ffd34d" stroke-width="1.8" stroke-linecap="round"/><circle cx="64.8" cy="1.6" r="1.4" fill="#ffd34d"/>`];
function checkGrow(S, live) {
  const t = growOf(S.ticks), had = store.grow;
  if (typeof had !== "number" || !(had >= 0 && had <= 3)) { // first run on older data: no pile of celebrations
    store.grow = Math.max(t, growStage()); save(); paintMascot();
    if (store.grow) toast(T("growToast", T("growName")[store.grow]), "check", 4500);
    return;
  }
  if (t <= growStage()) return;
  store.grow = t; save(); paintMascot();
  if (live) queueCele({ title: T("growTitle")[t], sub: T("growSub", GROW[t]), color: "green", sound: "level", tiles: [],
    extra: GROW[t + 1] ? `<p class="lv-next-c">${T("growNextAt", T("growName")[t + 1], GROW[t + 1])}</p>` : "" });
}
function growLine(S) {
  const g = growStage(), next = GROW[g + 1];
  return `<p class="me-grow">${I.sprout}<span><b>${T("growStageName", T("growName")[g])}</b> · ${next ? T("growNext", Math.max(1, next - S.ticks), T("growName")[g + 1]) : T("growMax")}</span></p>`;
}

/* ================= Dress up Tunas ================= */
// Chest finds unlock small outfits Tunas can wear everywhere (home, path, celebrations, Me). One at a time, for fun only:
// they never change XP or rewards. Unlocks come from the collection, so nothing extra is saved for them: n = different
// finds owned, r = owns any find of that rarity or better. Saved as store.wear = { on: id or "", told: [ids announced] }.
// Old data without it starts with nothing worn; unknown or still-locked ids are ignored.
const LEAF_RING = [-158, -138, -118, -62, -42, -22].map(a => { const r = a * Math.PI / 180, x = 60 + 41 * Math.cos(r), y = 66 + 41 * Math.sin(r);
  return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5" ry="9" transform="rotate(${a + 90 + (a < -90 ? -35 : 35)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; }).join("");
const SPROUT_TOP = `<path d="M60 19V12" stroke="var(--m-leaf)" stroke-width="4" stroke-linecap="round"/><path d="M60 15C51 3 39 6 41 15c8 3 14 3 19 0z" fill="var(--m-leaf)"/><path d="M60 15c9-12 21-9 19 0-8 3-14 3-19 0z" fill="var(--m-leaf2)"/>`;
const WEAR = [
  { id: "leafcrown", n: 1, box: "16 18 88 44", hide: "flower",
    svg: `<path d="M22 53A41 41 0 0 1 98 53" fill="none" stroke="#2f7d3d" stroke-width="4" stroke-linecap="round"/><g fill="#5bbf6c" stroke="#2f7d3d" stroke-width="2.5">${LEAF_RING}</g><circle cx="38" cy="33" r="3.2" fill="#ff8fbf" stroke="#c9407c" stroke-width="1.5"/><circle cx="82" cy="33" r="3.2" fill="#ff8fbf" stroke="#c9407c" stroke-width="1.5"/>` },
  { id: "scarf", n: 4, box: "18 78 84 42",
    svg: `<path d="M80 94l3 20 10-3-5-19z" fill="#ff6b5a" stroke="#c43f30" stroke-width="3" stroke-linejoin="round"/><path d="M83 112l1 4M88 111l1.5 3.5" stroke="#c43f30" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M22 84q38 16 76 0l-1 11q-37 16-74 0z" fill="#ff6b5a" stroke="#c43f30" stroke-width="3" stroke-linejoin="round"/><path d="M36 92.5q24 7 48 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 6" opacity=".8"/>` },
  { id: "pin", r: 1, box: "68 20 32 32", hide: "shades",
    svg: `<path d="M78 42q-6 4-10 2 2-6 9-6zM92 42q6 4 10 2-2-6-9-6z" fill="#4aa85c" stroke="#2f7d3d" stroke-width="2" stroke-linejoin="round"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="85" cy="29.5" rx="5" ry="6.5" fill="#ee3b45" stroke="#a51d26" stroke-width="2" transform="rotate(${a} 85 36)"/>`).join("")}<circle cx="85" cy="36" r="3.2" fill="#ffd34d" stroke="#c48a00" stroke-width="1.5"/><path d="M85 36l5-6" stroke="#ffd34d" stroke-width="2" stroke-linecap="round"/>` },
  { id: "specs", n: 8, box: "22 44 76 30", hide: "shades",
    svg: `<g fill="rgba(255,255,255,.22)" stroke="#2a2440" stroke-width="3.5"><circle cx="46" cy="59" r="11"/><circle cx="74" cy="59" r="11"/></g><path d="M57 58q3-3.5 6 0M35 57l-9-3M85 57l9-3" fill="none" stroke="#2a2440" stroke-width="3.5" stroke-linecap="round"/><path d="M40 53.5q3-3 7-3M68 53.5q3-3 7-3" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>` },
  { id: "sunhat", n: 12, box: "18 2 84 40", hide: "flower shades grow",
    svg: `<ellipse cx="60" cy="31" rx="40" ry="9" fill="#f3cf7a" stroke="#b98a2e" stroke-width="3"/><path d="M40 31c0-23 40-23 40 0z" fill="#f3cf7a" stroke="#b98a2e" stroke-width="3" stroke-linejoin="round"/><path d="M40.6 26.5q19.4 4 38.8 0l.3 4q-19.7 4.5-39.4 0z" fill="#ee3b45" stroke="#a51d26" stroke-width="2" stroke-linejoin="round"/><path d="M28 33q32 8 64 0" fill="none" stroke="#b98a2e" stroke-width="2" stroke-linecap="round" opacity=".6"/>${SPROUT_TOP}` },
  { id: "starcrown", r: 2, box: "20 4 46 40", hide: "flower shades",
    svg: `<g transform="rotate(-16 42 30)"><path d="M28 36l-3-20 9 7 8-12 8 12 9-7-3 20z" fill="#ffcc33" stroke="#c48a00" stroke-width="3" stroke-linejoin="round"/><rect x="27" y="32" width="30" height="7" rx="3" fill="#ffcc33" stroke="#c48a00" stroke-width="3"/><path d="M42 20.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#fff6d6" stroke="#c48a00" stroke-width="1.5" stroke-linejoin="round"/><circle cx="25" cy="15" r="2.5" fill="#8ee6ff" stroke="#2a8fc0" stroke-width="1.5"/><circle cx="42" cy="10" r="2.5" fill="#ee3b45" stroke="#a51d26" stroke-width="1.5"/><circle cx="59" cy="15" r="2.5" fill="#8ee6ff" stroke="#2a8fc0" stroke-width="1.5"/><ellipse cx="33" cy="24" rx="3" ry="1.6" fill="#fff" opacity=".6" transform="rotate(-35 33 24)"/></g>` },
];
// Set outfits: one per collection set, unlocked when the set is complete.
WEAR.push(
  { id: "flowercrown", set: "garden", box: "16 16 88 46", hide: "flower",
    svg: `<path d="M22 53A41 41 0 0 1 98 53" fill="none" stroke="#2f7d3d" stroke-width="4" stroke-linecap="round"/>${[[-158, "#ff8fbf", "#c9407c"], [-134, "#fff", "#a9b5a3"], [-112, "#ffcc33", "#c48a00"], [-68, "#ffcc33", "#c48a00"], [-46, "#fff", "#a9b5a3"], [-22, "#ff8fbf", "#c9407c"]].map(([a, c, d]) => { const r = a * Math.PI / 180, x = (60 + 41 * Math.cos(r)).toFixed(1), y = (66 + 41 * Math.sin(r)).toFixed(1);
      return `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(t => `<ellipse cy="-4.2" rx="3.2" ry="4.4" fill="${c}" stroke="${d}" stroke-width="1.6" transform="rotate(${t})"/>`).join("")}<circle r="2.4" fill="#ffc21a" stroke="#c48a00" stroke-width="1.4"/></g>`; }).join("")}` },
  { id: "mushcap", set: "forest", box: "48 12 54 34", hide: "flower shades",
    svg: `<g transform="rotate(14 76 32)"><path d="M54 38a22 17 0 0 1 44 0q-22 6-44 0z" fill="#f0604f" stroke="#b0362a" stroke-width="3" stroke-linejoin="round"/><circle cx="66" cy="27" r="3.4" fill="#fff"/><circle cx="80" cy="24" r="2.8" fill="#fff"/><circle cx="88" cy="32" r="2.4" fill="#fff"/><circle cx="73" cy="34" r="2" fill="#fff"/><ellipse cx="62" cy="25" rx="3.5" ry="2" fill="#fff" opacity=".5" transform="rotate(-30 62 25)"/></g>` },
  { id: "shells", set: "sea", box: "20 78 80 30",
    svg: `<path d="M26 85q34 16 68 0" fill="none" stroke="#b07444" stroke-width="2.5" stroke-linecap="round"/>${[[36, 92, "#ffb592", "#d0704a"], [48, 96.5, "#c3cdfd", "#6d7fd8"], [60, 98, "#fff4e0", "#c9a77a"], [72, 96.5, "#c3cdfd", "#6d7fd8"], [84, 92, "#ffb592", "#d0704a"]].map(([x, y, c, d]) => `<g transform="translate(${x} ${y})"><path d="M0 7-6.5-.5a6.5 5.5 0 0 1 13 0z" fill="${c}" stroke="${d}" stroke-width="2" stroke-linejoin="round"/><path d="M0 7-2.5-4M0 7V-5M0 7l2.5-11" stroke="${d}" stroke-width="1.4" fill="none"/></g>`).join("")}` },
  { id: "nightcap", set: "night", box: "26 4 82 42", hide: "flower shades grow",
    svg: `<path d="M30 40q2-20 26-25 26-5 42 3l-6 6q-16-4-30 4-14 9-18 18z" fill="#5a6fd6" stroke="#2f3d8f" stroke-width="3" stroke-linejoin="round"/><path d="M28 39q30-12 60-4l-1 7q-30-7-59 4z" fill="#fff" stroke="#b7c0e8" stroke-width="2.5" stroke-linejoin="round"/><circle cx="48" cy="26" r="1.8" fill="#ffd23f"/><circle cx="70" cy="18" r="1.5" fill="#ffd23f"/><path d="M98 10l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z" fill="#ffd23f" stroke="#c48a00" stroke-width="2" stroke-linejoin="round"/>` },
  { id: "medal", set: "treasure", box: "40 78 40 36",
    svg: `<path d="M47 82l9 15h8l-6-15zM73 82l-9 15h-8l6-15z" fill="#25aaf0" stroke="#13709f" stroke-width="2.5" stroke-linejoin="round"/><circle cx="60" cy="102" r="9" fill="#ffcc33" stroke="#c48a00" stroke-width="3"/><path d="M60 96.5l1.7 3.4 3.8.6-2.7 2.6.6 3.7-3.4-1.8-3.4 1.8.6-3.7-2.7-2.6 3.8-.6z" fill="#fff6d6"/>` },
  { id: "wauclip", set: "seasons", box: "16 18 36 40", hide: "flower",
    svg: `<g transform="rotate(-20 32 36)"><path d="M32 20l5 7-5 18-5-18z" fill="#ff8a5c" stroke="#c2461d" stroke-width="2.2" stroke-linejoin="round"/><path d="M20 28q6-3 12 1 6-4 12-1-2 5-8 4l-4-2-4 2c-6 1-8-4-8-4z" fill="#ff8a5c" stroke="#c2461d" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 43q8-3 16 0-4 4-8 2-4 2-8-2z" fill="#ffd34d" stroke="#c2461d" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="29" r="1.8" fill="#fff"/></g>` });
// The Ramadan set's outfit: a little ketupat on a gold string. Shown in Dress up only when the Ramadan set is.
WEAR.push({ id: "ketupatcharm", set: "ramadan", box: "40 78 40 36",
  svg: `<path d="M47 82L60 89 73 82" fill="none" stroke="#c48a00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 89l10 10-10 10-10-10z" fill="#9fd65a" stroke="#4f8a1f" stroke-width="2.5" stroke-linejoin="round"/><path d="M55 94l10 10M65 94L55 104" stroke="#4f8a1f" stroke-width="1.8" stroke-linecap="round"/><path d="M58 109q-2 3-4 3M62 109q2 3 4 3" stroke="#4f8a1f" stroke-width="2" stroke-linecap="round" fill="none"/>` });
const bookWear = (f = findsState()) => { const r = ramShown(f); return WEAR.filter(x => !x.set || !SETS.find(st => st.id === x.set).ram || r); };
function wearState() {
  const w = store.wear && typeof store.wear === "object" && !Array.isArray(store.wear) ? store.wear : (store.wear = {});
  if (typeof w.on !== "string" || !WEAR.some(x => x.id === w.on)) w.on = "";
  w.told = (Array.isArray(w.told) ? w.told : []).filter(id => WEAR.some(x => x.id === id)); return w;
}
const wearOwned = () => { const f = findsState(); return FINDS.filter(x => findCount(f, x.id)); };
const wearOpen = (x, owned = wearOwned()) => x.set ? SETS.find(st => st.id === x.set).ids.every(id => owned.some(f => f.id === id)) : x.r ? owned.some(f => f.r >= x.r) : owned.length >= x.n;
const wearName = id => (T("wear") || {})[id] || id;
const wearNeed = x => x.set ? T("wearNeedSet", setName(x.set)) : x.r ? T("wearNeedR")[x.r] : T("wearNeed", x.n);
// Tunas with today's outfit on. Falls back to plain Tunas if the outfit isn't unlocked (e.g. after restoring an older backup).
function mascotSVG() {
  const g = growStage(), base = g ? MASCOT.replace('<g class="grow"></g>', `<g class="grow">${GROW_ART[g]}</g>`) : MASCOT;
  const on = WEAR.find(x => x.id === wearState().on), worn = on && wearOpen(on);
  const cls = [g ? "gr" + g : "", ...(worn ? (on.hide || "").split(" ").filter(Boolean).map(h => "no-" + h) : [])].filter(Boolean).join(" ");
  const svg = cls ? base.replace("<svg ", `<svg class="${cls}" `) : base;
  return worn ? svg.replace(/<\/g>\s*<\/svg>\s*$/, `<g class="acc">${on.svg}</g></g></svg>`) : svg;
}
function paintMascot() { const m = $("mascot"); if (m) m.innerHTML = holdSVG(mascotSVG()); }
/* Living Tunas: the home Tunas idles to the time of day and today's progress. Looks only: no XP, nothing to tap for.
   morning = a big stretch, night = slow sleepy breathing under a moon, over halfway = a little sway, perfect day = hops and sparkles.
   Reduced motion keeps the moon and sparkles still. */
function tunasVibe(S) {
  const h = new Date().getHours();
  if (S.totalToday && S.doneToday === S.totalToday) return "perfect";
  if (h >= 22 || h < 5) return "night";
  if (h < 10) return "morning";
  return S.totalToday && S.doneToday / S.totalToday >= 0.5 ? "glow" : "";
}
function paintVibe(S) {
  const m = $("mascot"); if (!m) return; const v = tunasVibe(S);
  ["morning", "night", "glow", "perfect"].forEach(x => m.classList.toggle("v-" + x, x === v)); m.dataset.vibe = v;
}
const wearArt = x => `<svg viewBox="${x.box}" aria-hidden="true">${x.svg}</svg>`;
// Outfits that just unlocked (from a chest or a level-up) get a card in that celebration, once each.
function wearNewCards() {
  const w = wearState(), owned = wearOwned(), fresh = WEAR.filter(x => wearOpen(x, owned) && !w.told.includes(x.id));
  fresh.forEach(x => w.told.push(x.id));
  return fresh.map(x => `<div class="find wear-find"><span class="find-art">${wearArt(x)}</span><span class="find-txt"><small>${x.set ? T("setDoneTag", setName(x.set)) : T("wearNewTag")}</small><b>${wearName(x.id)}</b><span>${T("wearNewSub")}</span></span></div>`).join("");
}
function wearHTML() {
  const w = wearState(), owned = wearOwned(), list = bookWear(), open = list.filter(x => wearOpen(x, owned)).length;
  const tile = x => { const ok = wearOpen(x, owned), on = w.on === x.id;
    if (!ok) return `<li><span class="wcell lock"><span class="sr">${wearName(x.id)} · ${T("findLocked")} · ${wearNeed(x)}</span><span class="find-art">${wearArt(x)}</span><b aria-hidden="true">${wearName(x.id)}</b><small aria-hidden="true">${wearNeed(x)}</small></span></li>`;
    return `<li><button type="button" class="wcell${on ? " on" : ""}" data-wear="${x.id}" aria-pressed="${on}"><span class="find-art">${wearArt(x)}</span><b>${wearName(x.id)}</b><small>${on ? T("wearOn") : T("wearTry")}</small>${on ? `<i class="w-tick" aria-hidden="true">${I.check}</i>` : ""}</button></li>`; };
  return `<section class="me-trophy me-wear" aria-labelledby="wearT"><div class="me-th"><h3 id="wearT">${T("wearTitle")}</h3><span>${open} / ${list.length}</span></div>
    <p class="w-help">${T("wearHelp")}</p>
    <ul class="wgrid"><li><button type="button" class="wcell none${w.on ? "" : " on"}" data-wear="" aria-pressed="${!w.on}"><span class="find-art">${I.sprout}</span><b>${T("wearNone")}</b><small>${w.on ? T("wearTry") : T("wearOn")}</small></button></li>${list.map(tile).join("")}</ul></section>`;
}
function putOn(id) {
  const w = wearState(), x = WEAR.find(v => v.id === id);
  if (id && (!x || !wearOpen(x))) return;
  if (w.on === id) return; w.on = id; save();
  paintMascot(); sfx("ding"); buzz(15);
  if (sheetId === "me") { renderSheet(true); const av = $("shBody").querySelector(".me-av"); if (av) { setMood(av, "cheer"); jump(av); } }
  say(id ? T("wearSay", wearName(id)) : T("wearSayNone"), "", "cheer", 3000);
}
$("shBody").addEventListener("click", e => { const b = e.target.closest("[data-wear]"); if (b) { audio(); putOn(b.dataset.wear); } });

/* ================= Streak shields ================= */
// A finished chest sometimes adds a streak shield (hold up to 2). If a day is missed, a held shield covers it the next
// time the app opens, so the streak keeps going. Odds per chest: 25%, and the 5th chest in a row without one always has
// one. No rolls while holding 2, so none are wasted. Shields only cover days after they were earned, are only used when
// the streak is 2+ days and every missed day can be covered, and come back if the missed day is fixed later.
// A shield also comes back when the streak restarts anyway: if the next missed day can't be covered, the shields on the
// days just before it saved nothing, so they go back in the pocket and those days count as quiet (for the comeback
// bonus). Before, opening the app on the in-between day cost the shield AND the comeback bonus, while not opening kept both.
// If the breaking day is fixed later (within a week), the shields cover the gap again.
// Saved as store.shield = { held: [day earned, ...], used: { missed day: day earned }, kept: { day: 1 }, dry }.
// kept = days a shield covered before it came back: they still count toward the best streak (and its badges), never
// toward the current streak. Old data without kept is fine. Bad values from an old backup are cleaned up.
function shieldState() {
  const s = store.shield && typeof store.shield === "object" ? store.shield : (store.shield = {}), isK = k => typeof k === "string" && /^\d{4}-\d\d-\d\d$/.test(k);
  s.held = (Array.isArray(s.held) ? s.held : []).filter(isK).sort().slice(-SHIELD_MAX);
  if (!s.used || typeof s.used !== "object" || Array.isArray(s.used)) s.used = {};
  Object.keys(s.used).forEach(k => { if (!isK(k) || !isK(s.used[k])) delete s.used[k]; });
  if (!s.kept || typeof s.kept !== "object" || Array.isArray(s.kept)) s.kept = {};
  Object.keys(s.kept).forEach(k => { if (!isK(k) || s.kept[k] !== 1) delete s.kept[k]; });
  s.dry = Math.max(0, Math.min(SHIELD_PITY, +s.dry || 0)); return s;
}
function rollShield(today, rand = Math.random) {
  const s = shieldState(); if (s.held.length >= SHIELD_MAX) return false;
  if (s.dry + 1 < SHIELD_PITY && rand() >= SHIELD_ODDS) { s.dry++; return false; }
  s.dry = 0; s.held.push(today); s.held.sort(); return true;
}
function useShields() {
  const s = shieldState(), d = routineDate(), today = dkey(d); let back = 0, freed = 0, changed = false;
  // Fixed a covered day (ticked it to 80%, or made it a rest day)? The shield goes back in the pocket.
  Object.keys(s.used).forEach(k => { if (k >= today) return; if (!dayDone(keyToDate(k))) return;
    if (s.held.length < SHIELD_MAX) { s.held.push(s.used[k]); s.held.sort(); back++; } delete s.used[k]; changed = true; });
  const old = dkey(new Date(Date.now() - 400 * 864e5));
  Object.keys(s.used).forEach(k => { if (k < old) { delete s.used[k]; changed = true; } });
  Object.keys(s.kept).forEach(k => { if (k < old || dayDone(keyToDate(k))) { delete s.kept[k]; changed = true; } });
  // The latest missed stretch, counting back from yesterday (today isn't over, so it never needs a shield). Days already
  // covered are part of it. Up to a week of good days just before yesterday is skipped, so a day fixed later re-joins.
  const x = new Date(d); x.setDate(x.getDate() - 1); const yk = dkey(x);
  for (let i = 0; i < 7 && dayDone(x); i++) x.setDate(x.getDate() - 1);
  const gap = []; while (gap.length < 60 && !dayDone(x)) { gap.push(dkey(x)); x.setDate(x.getDate() - 1); }
  let run = 0; while (run < SHIELD_MIN_STREAK && dayOK(x)) { run++; x.setDate(x.getDate() - 1); }
  const open = gap.filter(k => !s.used[k]), first = gap[gap.length - 1], can = s.held.filter(e => e < first);
  if (open.length && open.length <= can.length && run >= SHIELD_MIN_STREAK && gap.length < 60) {
    open.reverse().forEach((k, i) => { s.used[k] = can[i]; s.held.splice(s.held.indexOf(can[i]), 1); delete s.kept[k]; }); changed = true;
    // The morning recap tells the story; if it already showed today, a toast does.
    if (store.recap === today) toast(T("shieldUsedToast", open.length, open[0] !== yk), "shield", 4500);
  } else if (open.length) {
    // The streak restarts anyway, so shields on this stretch saved nothing: they come back (see above).
    gap.forEach(k => { if (!s.used[k]) return; if (s.held.length < SHIELD_MAX) { s.held.push(s.used[k]); s.held.sort(); freed++; }
      delete s.used[k]; s.kept[k] = 1; changed = true; });
  }
  if (changed) save();
  if (back) toast(T("shieldBack"), "shield", 3500);
  if (freed) toast(T("shieldFreed", freed), "shield", 5000);
}
const SHIELD_SVG = `<path d="M24 4 8 10v11c0 10.5 6.8 19.4 16 23 9.2-3.6 16-12.5 16-23V10z" fill="#25aaf0" stroke="#13709f" stroke-width="3" stroke-linejoin="round"/>
  <path d="M24 13c1 5 7.5 7.5 7.5 14.5a7.5 7.5 0 0 1-15 0c0-4 2-6.5 4.5-8.5 0 3 1 4.5 3 5.5 1.2-3.5 0-7.5 0-11.5z" fill="#ff8a1f" stroke="#d26a00" stroke-width="2.5" stroke-linejoin="round"/>
  <ellipse cx="16" cy="15" rx="3.5" ry="2" fill="#fff" opacity=".55" transform="rotate(-35 16 15)"/>`;
const SHIELD_ICO = `<svg class="shd-ico" viewBox="0 0 48 48" aria-hidden="true">${SHIELD_SVG}</svg>`;
const SHIELD_BIG = `<div class="shield-art" aria-hidden="true"><svg viewBox="0 0 48 48">${SHIELD_SVG}</svg></div>`;
const shieldCard = () => `<div class="find shield-find"><span class="find-art">${SHIELD_ICO}</span><span class="find-txt"><small>${T("shieldBonus")}</small><b>${T("shieldName")}</b><span>${T("shieldGot", shieldState().held.length, SHIELD_MAX)}</span></span></div>`;
// In the streak card: shields held (filled) and empty slots, with what they do and where to get them.
function shieldRow() {
  const n = shieldState().held.length, slots = Array.from({ length: SHIELD_MAX }, (_, i) => `<i class="${i < n ? "on" : ""}">${SHIELD_ICO}</i>`).join("");
  return `<div class="shield-row"><span class="sh-slots" role="img" aria-label="${T("shieldCount", n, SHIELD_MAX)}">${slots}</span><span><b>${T("shieldCount", n, SHIELD_MAX)}</b> ${T(n ? "shieldHelp" : "shieldHelpNone")}</span></div>`;
}

/* ================= Comeback bonus ================= */
// After 2+ quiet days in a row (nothing ticked, not a rest day, not covered by a shield), the first day back says
// welcome back instead of showing a zero, and ticking 3 habits that day (or all of them, if fewer) gives +60 XP once.
// The day is marked when the morning greeting shows, so old history never earns bonus XP after an update. The XP is
// worked out from the ticks like all other XP: untick and it goes away, and if the quiet days are fixed later (they
// weren't really quiet), the bonus goes too. Saved as store.back = { days: { day back: quiet days } }.
function backState() {
  const s = store.back && typeof store.back === "object" && !Array.isArray(store.back) ? store.back : (store.back = {});
  if (!s.days || typeof s.days !== "object" || Array.isArray(s.days)) s.days = {};
  const old = new Date(Date.now() - 400 * 864e5).toISOString().slice(0, 10); // runs while loading, before dkey exists
  Object.keys(s.days).forEach(k => { const n = Math.floor(+s.days[k]); if (!/^\d{4}-\d\d-\d\d$/.test(k) || !(n >= 1) || k < old) delete s.days[k]; else s.days[k] = Math.min(n, 400); });
  return s;
}
const quietDay = k => !isRest(keyToDate(k)) && !isShielded(keyToDate(k)) && !Object.values(store.days[k] || {}).some(Boolean);
// Quiet days in a row just before day k (up to 60, and only if something was done before them).
function quietBefore(k) {
  const x = keyToDate(k); let n = 0; x.setDate(x.getDate() - 1);
  while (n < 60 && quietDay(dkey(x))) { n++; x.setDate(x.getDate() - 1); }
  return n < 60 ? n : 0;
}
const backOn = k => !!(store.back && store.back.days && store.back.days[k]) && quietBefore(k) >= BACK_GAP;
const backNeed = d => Math.min(BACK_TICKS, itemsFor(d).length);

/* ================= Golden habit ================= */
// One day each week (Monday to Sunday), one of that day's habits is golden and gives double XP when ticked. It only adds:
// missing it costs nothing, and unticking takes back just its own bonus. The day and the habit come from the date and the
// day's habit list (see Day plans), so nothing is saved for them and they are the same after a restore. The habit is the
// one whose own hash is lowest, so adding or removing other habits during the day doesn't move it. The workout is never
// golden (it already gives 50). Saved as store.gold = { from: first day it counts }, set the first time this runs, so old
// history never earns bonus XP after an update.
const GOLD_X = 2;
function goldState() { const g = store.gold; if (g == null) return;
  if (!g || typeof g !== "object" || Array.isArray(g) || !/^\d{4}-\d\d-\d\d$/.test(g.from)) { delete store.gold; return; }
  store.gold = { from: g.from }; }
function goldStart() { if (store.gold) return false; store.gold = { from: dkey(routineDate()) }; return true; }
const goldWeek = new Map();
function goldDay(d) { const k = dkey(d); if (!store.gold || k < store.gold.from) return false;
  const w = wkey(d); if (!goldWeek.has(w)) goldWeek.set(w, dayHash(w, "gold") % 7);
  return goldWeek.get(w) === (d.getDay() + 6) % 7; }
function goldId(d) { if (!goldDay(d)) return null; const k = dkey(d); let best = null, bh = 0;
  itemsFor(d, true).forEach(id => { if (id === "wo-done") return; const h = dayHash(k, "gold:" + id); if (best === null || h < bh) { best = id; bh = h; } });
  return best; }
// Ticking the golden habit: a short shimmer, a chime and a toast on top of the usual tick.
function goldHit(xp) { setTimeout(() => { sfx("star3"); buzz([12, 40, 12, 40, 20]); toast(T("goldToast", xp), "spark", 3200); }, 260); }

/* ================= Starter trail ================= */
// A new player's first week: 7 stops with one small goal each. Only one stop can be cleared per day, so it takes 7 days
// or more. Missing a day just pauses the trail: nothing resets and nothing is lost. Stop 4 gives a streak shield (or a
// find when 2 shields are held), stop 7 a find that is Rare or better. A cleared stop stays cleared, like the chest.
// Saved as store.trail = { from: day it started, won: [day each stop was cleared] }. It starts when a brand-new player
// finishes the welcome, so old saves have no trail and nothing changes for them.
const TRAIL_LEN = 7, TRAIL_GIFT = { 4: "shield", 7: "rare" };
function trailState() {
  const t = store.trail; if (t == null) return null;
  if (!t || typeof t !== "object" || Array.isArray(t) || !/^\d{4}-\d\d-\d\d$/.test(t.from)) { delete store.trail; return null; }
  t.won = (Array.isArray(t.won) ? t.won : []).filter(k => typeof k === "string" && /^\d{4}-\d\d-\d\d$/.test(k)).slice(0, 7);
  return t;
}
// Stop goals for day d as [have, need]. Small routines get smaller goals, so every stop can be won on a normal day.
function trailGoal(stop, d, S) {
  const secs = nodesFor(d).filter(n => n.kind !== "weekly"), cleared = secs.filter(n => nodeState(n, d).cleared).length, t = S.totalToday, n = S.doneToday;
  const ticks = k => { const need = Math.max(1, Math.min(k, t)); return [Math.min(n, need), need]; };
  const secsGoal = k => { const need = Math.max(1, Math.min(k, secs.length)); return [Math.min(cleared, need), need]; };
  if (stop === 1) return ticks(3);
  if (stop === 2) return secsGoal(1);
  if (stop === 3) return [store.chest && store.chest[dkey(d)] ? 1 : 0, 1];
  if (stop === 4) return ticks(5);
  if (stop === 5) return secsGoal(2);
  return ticks(Math.ceil(4 * t / 5)); // 6 and 7: a good day (80%), the same rule the streak uses
}
function checkTrail(S) {
  const t = trailState(); if (!t || t.won.length >= TRAIL_LEN) return;
  const d = routineDate(), today = dkey(d); if (today < t.from || t.won.includes(today)) return;
  const stop = t.won.length + 1, [have, need] = trailGoal(stop, d, S); if (have < need) return;
  t.won.push(today); renderTrail.pop = stop;
  const gift = TRAIL_GIFT[stop];
  if (!gift) { save(); toast(T("trailToast", stop, TRAIL_LEN), "star"); sfx("pr"); buzz([20, 40, 20]); say(T("trailSay"), T("trailSaySub"), "cheer", 3200); return; }
  const card = gift === "rare" ? findCard(openFind(today, Math.random, 1)) : rollShield(today, () => 0) ? shieldCard() : findCard(openFind(today)), wc = wearNewCards(); save();
  queueCele(gift === "rare"
    ? { title: T("trailEndT"), sub: T("trailEndSub"), color: "green", sound: "level", art: CHEST, extra: `<div class="find-list">${card}${wc}</div>`, btn: T("chestBtn"), tiles: [] }
    : { title: T("trailHalfT"), sub: T("trailHalfSub"), color: "green", sound: "level", extra: `<div class="find-list">${card}${wc}</div>`, tiles: [] });
}
// The card on Today: 7 stops, today's goal with a bar, and the next gift. After the last stop it shows for the rest of
// that day, then goes away.
function renderTrail(S) {
  const el = $("trail"); if (!el) return;
  const t = trailState(), today = dkey(routineDate()), done = t ? t.won.length : 0;
  if (!t || (done >= TRAIL_LEN && t.won[TRAIL_LEN - 1] !== today)) { el.hidden = true; el.innerHTML = ""; return; }
  const d = routineDate(), wonToday = t.won.includes(today), pop = renderTrail.pop && homeVisible() && !reduced() ? renderTrail.pop : 0;
  if (homeVisible()) renderTrail.pop = 0;
  const stops = Array.from({ length: TRAIL_LEN }, (_, i) => { const n = i + 1, on = n <= done, now = !on && n === done + 1 && !wonToday, g = TRAIL_GIFT[n];
    return `<li class="${on ? "on" : ""}${now ? " now" : ""}${g ? " gift" : ""}${n === pop ? " pop" : ""}"><span>${on ? I.check : g === "rare" ? I.chest : g ? I.shield : n}</span></li>`; }).join("");
  let body = "";
  if (done >= TRAIL_LEN) body = `<p class="tr-msg">${T("trailAllDone")}</p>`;
  else if (wonToday) body = `<p class="tr-msg">${T("trailDoneToday", done)}</p>`;
  else { const [have, need] = trailGoal(done + 1, d, S);
    body = `<div class="tr-goal"><b class="tr-t">${T("trailG")[done](need)}</b><div class="bar green"><i style="${fillPct(100 * have / need)}"></i><b>${have} / ${need}</b></div></div>`; }
  const ng = done < TRAIL_LEN ? +Object.keys(TRAIL_GIFT).find(n => +n > done) : 0;
  const giftLine = ng ? `<p class="tr-gift">${TRAIL_GIFT[ng] === "rare" ? I.chest : I.shield}<span>${T(TRAIL_GIFT[ng] === "rare" ? "trailGiftRare" : "trailGiftShield", ng)}</span></p>` : "";
  el.innerHTML = `<div class="tr-h"><span class="ri" aria-hidden="true">${I.sprout}</span><div><b id="trailT">${T("trailName")}</b><small>${T("trailOf", done, TRAIL_LEN)}</small></div></div>
    <ol class="tr-stops" aria-hidden="true">${stops}</ol>${body}${giftLine}${done < TRAIL_LEN ? `<p class="tr-pause">${T("trailPause")}</p>` : ""}`;
  el.hidden = false;
}

/* ================= Monthly challenge ================= */
// One optional goal a month: have enough good days (80%+ ticked, a rest day or a shielded day: the same days that keep
// the streak). The goal is 2 of every 3 days, so about 10 days can be missed and it can still be won (30-day month: 20,
// 31: 21, 28: 19). A new player who starts mid-month gets a goal sized to the days left; with fewer than 10 days left the
// first challenge starts next month. Winning gives that month's badge (kept for good) and a find that is Rare or better.
// Saved as store.month = { "YYYY-MM": { goal, from: first day that counts, won?: day it was won } }. The goal is fixed
// the first time the month is seen, so editing the routine never moves it. Old saves just have no months yet.
const MONTH_SHARE = 2 / 3, MONTH_MIN = 10;
const monthKey = d => dkey(d).slice(0, 7);
const monthName = k => keyToDate(k + "-01").toLocaleDateString(locale(), { month: "long" });
function monthState() {
  let m = store.month;
  if (!m || typeof m !== "object" || Array.isArray(m)) m = store.month = {};
  for (const k of Object.keys(m)) { const v = m[k], g = Math.floor(+(v && v.goal));
    if (!/^\d{4}-\d\d$/.test(k) || !v || typeof v !== "object" || !(g >= 1 && g <= 31) || typeof v.from !== "string" || !/^\d{4}-\d\d-\d\d$/.test(v.from) || v.from.slice(0, 7) !== k) { delete m[k]; continue; }
    m[k] = { goal: g, from: v.from };
    if (typeof v.won === "string" && /^\d{4}-\d\d-\d\d$/.test(v.won) && v.won.slice(0, 7) === k) m[k].won = v.won; }
  return m;
}
// This month's challenge, set up the first time it is looked at. null = too few days left for a fair goal.
function monthNow() {
  const m = monthState(), d = routineDate(), k = monthKey(d); if (m[k]) return m[k];
  const first = k + "-01", since = sinceDay(), from = since > first ? since : first;
  const left = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() - keyToDate(from).getDate() + 1;
  if (left < MONTH_MIN) return null;
  m[k] = { goal: Math.ceil(left * MONTH_SHARE), from }; save(); return m[k];
}
// Good days so far in month k (days after today don't count yet).
function monthGood(k, from) {
  const today = dkey(routineDate()), x = keyToDate(from); let n = 0;
  for (let g = 0; g < 31 && monthKey(x) === k && dkey(x) <= today; g++) { if (dayOK(x)) n++; x.setDate(x.getDate() + 1); }
  return n;
}
const ROSETTE = Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12 - Math.PI / 2, r = i % 2 ? 19 : 22.5;
  return (i ? "L" : "M") + (24 + r * Math.cos(a)).toFixed(1) + " " + (24 + r * Math.sin(a)).toFixed(1); }).join("") + "Z";
function monthArt(k) {
  const c = COLORS[(+k.slice(5) - 1) % COLORS.length], lab = keyToDate(k + "-01").toLocaleDateString(locale(), { month: "short" }).replace(".", "").slice(0, 4).toUpperCase();
  return `<svg class="mbadge" viewBox="0 0 48 48" aria-hidden="true"><path d="${ROSETTE}" fill="var(${c[0]})" stroke="var(${c[1]})" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="24" cy="24" r="14" fill="#fff" stroke="var(${c[1]})" stroke-width="2"/><text x="24" y="23" text-anchor="middle" font-size="9" font-weight="900" fill="var(${c[1]})">${esc(lab)}</text>
    <text x="24" y="32" text-anchor="middle" font-size="7" font-weight="800" fill="#6b7684">${k.slice(0, 4)}</text></svg>`;
}
const monthWinCard = k => `<div class="find month-find"><span class="find-art">${monthArt(k)}</span><span class="find-txt"><small>${T("monthBadgeTag")}</small><b>${esc(T("monthBadgeName", monthName(k)))}</b><span>${T("monthBadgeSub")}</span></span></div>`;
// Checks this month and last month (a tick fixed on the 1st for the 31st still counts). Each month is won once.
function checkMonth() {
  if (!$("welcome").hidden) return;
  const m = monthState(), d = routineDate(), today = dkey(d), p = new Date(d.getFullYear(), d.getMonth() - 1, 1); monthNow();
  [monthKey(p), monthKey(d)].forEach(k => { const e = m[k]; if (!e || e.won || monthGood(k, e.from) < e.goal) return;
    e.won = k === monthKey(d) ? today : dkey(new Date(+k.slice(0, 4), +k.slice(5), 0));
    const cards = [monthWinCard(k), findCard(openFind(today, Math.random, 1))].join("") + wearNewCards(); save();
    queueCele({ title: T("monthWonT", esc(monthName(k))), sub: T("monthWonSub", e.goal), color: "green", sound: "level", btn: T("chestBtn"), tiles: [],
      extra: `<div class="find-list">${cards}</div>` }); });
}
// Shelf of every monthly badge won so far ("" when none).
function monthShelf() {
  const won = Object.keys(monthState()).filter(k => store.month[k].won).sort();
  return won.length ? `<div class="mshelf"><b>${T("monthShelf")}</b><div class="mshelf-row">${won.map(k => `<span class="mb" role="img" aria-label="${esc(T("monthBadgeName", monthName(k)))} ${k.slice(0, 4)}">${monthArt(k)}</span>`).join("")}</div></div>` : "";
}
// The card in Progress: goal, bar, how many days can still be missed, the prize, and the badges won so far.
function renderMonth() {
  const el = $("monthCard"); if (!el) return;
  const d = routineDate(), k = monthKey(d), e = monthNow(), shelf = monthShelf();
  const nextM = new Date(d.getFullYear(), d.getMonth() + 1, 1), nextName = nextM.toLocaleDateString(locale(), { month: "long" });
  const head = (sub, title) => `<div class="tr-h"><span class="ri" aria-hidden="true">${e && e.won ? monthArt(k) : I.cal}</span><div><b>${title || esc(T("monthName", monthName(k)))}</b><small>${sub}</small></div></div>`;
  if (!e) { el.innerHTML = `${head(esc(nextName), T("monthSoonSub"))}<p class="tr-pause">${T("monthSoon", nextM.toLocaleDateString(locale(), { day: "numeric", month: "long" }))}</p>${shelf}`; return; }
  const have = monthGood(k, e.from);
  if (e.won) { el.innerHTML = `${head(T("monthGoal", e.goal))}<p class="tr-msg">${T("monthWon", keyToDate(e.won).toLocaleDateString(locale(), { day: "numeric", month: "short" }), esc(monthName(k)))}</p>${shelf}`; return; }
  const daysIn = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(), spare = have + (daysIn - d.getDate()) + (dayOK(d) ? 0 : 1) - e.goal;
  const note = spare > 0 ? T("monthSpare", spare) : spare === 0 ? T("monthTight") : T("monthGone", esc(nextName));
  el.innerHTML = `${head(T("monthGoal", e.goal))}<div class="tr-goal m-goal"><div class="bar green" role="img" aria-label="${have} / ${e.goal}"><i style="${fillPct(100 * have / e.goal)}"></i><b aria-hidden="true">${have} / ${e.goal}</b></div></div>
    <p class="m-note">${note}</p>${spare >= 0 ? `<p class="tr-gift">${I.chest}<span>${esc(T("monthPrize", monthName(k)))}</span></p>` : ""}<p class="tr-pause">${T("monthHow")}</p>${shelf}`;
}

/* ================= Year in Tunas ================= */
// Me → Year in Tunas: a summary of one calendar year (good days, habits ticked, best streak, most-kept habit, finds,
// XP), worked out on the phone from the saved days, so nothing new is saved and a restored backup shows the same year.
// It counts from the day you started (or 1 January), up to today. "Share as image" draws a card on a canvas and hands
// the PNG to the phone's share sheet (or downloads it); nothing is sent anywhere by the app.
let yearShown = null; // the year on screen; null = the default (this year, or last year in early January)
function yearsWithData() {
  const now = routineDate().getFullYear(), from = +sinceDay().slice(0, 4), out = [];
  for (let y = Math.max(from, now - 20); y <= now; y++) out.push(y);
  return out;
}
function yearDefault() { const d = routineDate(), ys = yearsWithData(); return d.getMonth() === 0 && d.getDate() <= 14 && ys.includes(d.getFullYear() - 1) ? d.getFullYear() - 1 : d.getFullYear(); }
function yearStats(y) {
  const today = dkey(routineDate()), since = sinceDay(), pre = y + "-", pr = computePRs();
  const first = `${y}-01-01` > since ? `${y}-01-01` : since, last = `${y}-12-31` < today ? `${y}-12-31` : today;
  const out = { y, days: 0, good: 0, perfect: 0, ticks: 0, workouts: 0, xp: 0, best: 0, top: null, month: null, finds: [], badges: 0, monthly: 0 };
  if (first > last) return out;
  const per = {}, months = {}; let run = 0;
  for (const c = keyToDate(first), end = keyToDate(last); c <= end && out.days < 400; c.setDate(c.getDate() + 1)) {
    const k = dkey(c), dn = store.days[k] || {}, ids = itemsFor(c); out.days++;
    const ok = dayOK(c); if (ok) { out.good++; months[k.slice(0, 7)] = (months[k.slice(0, 7)] || 0) + 1; }
    if (ok || isKept(c)) out.best = Math.max(out.best, ++run); else if (k !== today) run = 0;
    if (ids.length && ids.every(id => dn[id])) out.perfect++;
    ids.forEach(id => { if (dn[id]) { out.ticks++; if (id !== "wo-done") per[id] = (per[id] || 0) + 1; } });
    if (dn["wo-done"]) out.workouts++;
  }
  new Set([...Object.keys(store.days), ...Object.keys(store.logs)]).forEach(k => { if (k.startsWith(pre) && k <= today) out.xp += dayXP(k, pr.byDay); });
  Object.keys(store.weeks).forEach(w => { if (w.startsWith(pre)) Object.values(store.weeks[w] || {}).forEach(v => { if (v) { out.ticks++; out.xp += XP.weekly; } }); });
  const topId = Object.keys(per).filter(habitById).sort((a, b) => per[b] - per[a])[0];
  if (topId) out.top = { t: itemTitle(habitById(topId).i, routineDate()), n: per[topId] };
  const mk = Object.keys(months).sort((a, b) => months[b] - months[a] || a.localeCompare(b))[0];
  if (mk) out.month = { k: mk, n: months[mk] };
  const f = findsState(); out.finds = FINDS.filter(x => findCount(f, x.id) && String((f.got[x.id] || {}).d || "").startsWith(pre));
  out.badges = BADGES.filter(b => typeof store.seen[b.id] === "string" && store.seen[b.id].startsWith(pre)).length;
  out.monthly = Object.keys(monthState()).filter(k => k.startsWith(pre) && store.month[k].won).length;
  return out;
}
const yearNum = n => Number(n).toLocaleString(locale());
const yearTiles = s => [
  { ico: "check", n: s.good, t: T("yrGood") }, { ico: "star", n: s.ticks, t: T("meTicks") }, { ico: "flame", n: s.best, t: T("yrBest") },
  { ico: "trophy", n: s.perfect, t: T("mePerfect") }, { ico: "bolt", n: s.xp, t: T("yrXP") }, { ico: "chest", n: s.finds.length, t: T("yrFinds") }];
function yearHTML() {
  const ys = yearsWithData(); if (!ys.includes(yearShown)) yearShown = yearDefault();
  const y = yearShown, s = yearStats(y), i = ys.indexOf(y), now = routineDate().getFullYear();
  const nav = `<div class="h-top yr-nav"><button class="x" type="button" data-act="yearPrev" aria-label="${T("yrPrev")}" ${i > 0 ? "" : "disabled"}>‹</button><b>${y}</b><button class="x" type="button" data-act="yearNext" aria-label="${T("yrNext")}" ${i < ys.length - 1 ? "" : "disabled"}>›</button></div>`;
  const hero = `<div class="card yr-hero"><div class="mascot yr-av happy" aria-hidden="true">${mascotSVG()}</div><div><b>${T(y === now ? "yrSoFar" : "yrTitle", y)}</b><span>${s.ticks ? T("yrDays", s.days) : T("yrEmpty")}</span></div></div>`;
  if (!s.ticks) return nav + hero;
  const lines = [];
  if (s.top) lines.push(`<li>${I.trophy}<span>${T("yrTop", esc(s.top.t), s.top.n)}</span></li>`);
  if (s.month && s.month.n > 1) lines.push(`<li>${I.cal}<span>${T("yrMonth", esc(monthName(s.month.k)), s.month.n)}</span></li>`);
  if (s.workouts) lines.push(`<li>${I.dumb}<span>${T("yrWorkouts", s.workouts)}</span></li>`);
  if (s.badges || s.monthly) lines.push(`<li>${I.star}<span>${T("yrBadges", s.badges + s.monthly)}</span></li>`);
  const finds = s.finds.length ? `<div class="yr-finds"><b>${T("yrFindsNew", s.finds.length)}</b><ul>${s.finds.map(x => `<li class="r${x.r}" title="${esc(findName(x.id))}"><span class="find-art">${findArt(x)}</span><span class="sr">${esc(findName(x.id))}</span></li>`).join("")}</ul></div>` : "";
  return `${nav}${hero}
    <div class="me-stats yr-stats">${yearTiles(s).map(t => `<div class="me-stat"><span class="me-n">${I[t.ico]}<b>${yearNum(t.n)}</b></span><span>${t.t}</span></div>`).join("")}</div>
    ${lines.length ? `<ul class="card yr-lines">${lines.join("")}</ul>` : ""}${reflYearHTML(y)}${finds}
    <div class="set-group yr-share"><p>${T("yrShareHelp")}</p><div class="row"><button class="btn small" type="button" data-act="yearShare">${I.share}${T("yrShare")}</button></div></div>`;
}
// The share card: 1080 × 1350, drawn with the theme's colours and fonts. The finds are the same SVG art, loaded from
// data: URLs (allowed by the page's img-src), so no image is downloaded.
function svgImg(svg) {
  return new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null);
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ')); });
}
async function yearCanvas(s) {
  const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const x = cv.getContext("2d"), css = getComputedStyle(document.documentElement), v = n => css.getPropertyValue(n).trim();
  const disp = v("--display") || "sans-serif", body = v("--body") || "sans-serif";
  try { await document.fonts.ready; } catch (e) {}
  const rr = (X, Y, w, h, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); };
  const fit = (t, max, size, fam, wt) => { let z = size; do { x.font = `${wt} ${z}px ${fam}`; } while (x.measureText(t).width > max && (z -= 2) > 20); };
  x.fillStyle = v("--green") || "#4aa85c"; x.fillRect(0, 0, W, H);
  x.fillStyle = "rgba(255,255,255,.12)"; [[140, 160, 220], [960, 1220, 260], [980, 120, 120]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); });
  x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "alphabetic";
  fit(T("yrCardTitle", s.y), 960, 84, disp, 700); x.fillText(T("yrCardTitle", s.y), W / 2, 170);
  fit(T("yrDays", s.days), 940, 40, body, 800); x.fillStyle = "rgba(255,255,255,.88)"; x.fillText(T("yrDays", s.days), W / 2, 232);
  const tiles = yearTiles(s), tw = 300, th = 230, gx = 30, gy = 30, ox = (W - 3 * tw - 2 * gx) / 2, oy = 300;
  tiles.forEach((t, i) => { const X = ox + (i % 3) * (tw + gx), Y = oy + Math.floor(i / 3) * (th + gy);
    x.fillStyle = "rgba(0,0,0,.14)"; rr(X, Y + 10, tw, th, 40); x.fill(); x.fillStyle = "#ffffff"; rr(X, Y, tw, th, 40); x.fill();
    x.fillStyle = "#20352a"; const num = yearNum(t.n); fit(num, tw - 40, 96, disp, 700); x.fillText(num, X + tw / 2, Y + 125);
    x.fillStyle = "#526b5c"; fit(t.t, tw - 36, 34, body, 800); x.fillText(t.t, X + tw / 2, Y + 185); });
  let Y = oy + 2 * (th + gy) + 40;
  if (s.top) { x.fillStyle = "rgba(0,0,0,.14)"; rr(60, Y + 10, W - 120, 150, 40); x.fill(); x.fillStyle = "#fff"; rr(60, Y, W - 120, 150, 40); x.fill();
    x.fillStyle = "#526b5c"; fit(T("yrTopShort"), W - 200, 32, body, 800); x.fillText(T("yrTopShort"), W / 2, Y + 55);
    x.fillStyle = "#20352a"; const t = `${s.top.t} · ${T("yrDaysN", s.top.n)}`; fit(t, W - 200, 52, disp, 700); x.fillText(t, W / 2, Y + 120); Y += 190; }
  const arts = (await Promise.all([...s.finds].sort((a, b) => b.r - a.r).slice(0, 7).map(f => svgImg(findArt(f))))).filter(Boolean);
  if (arts.length) { const sz = 104, gap = 20, w = arts.length * sz + (arts.length - 1) * gap; let X = (W - w) / 2;
    arts.forEach(im => { x.fillStyle = "rgba(255,255,255,.9)"; x.beginPath(); x.arc(X + sz / 2, Y + sz / 2, sz / 2 + 6, 0, 7); x.fill(); x.drawImage(im, X + 10, Y + 10, sz - 20, sz - 20); X += sz + gap; }); }
  x.fillStyle = "#fff"; x.font = `700 44px ${disp}`; x.fillText("Tunas Routine", W / 2, H - 70);
  return cv;
}
let yearBusy = false;
async function shareYear() {
  if (yearBusy) return; yearBusy = true;
  try {
    const s = yearStats(yearShown || yearDefault()), cv = await yearCanvas(s);
    const blob = await new Promise(r => cv.toBlob(r, "image/png")); if (!blob) throw new Error("no image");
    const name = `tunas-year-${s.y}.png`;
    let file = null; try { file = new File([blob], name, { type: "image/png" }); } catch (e) {}
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: T("yrCardTitle", s.y) }); return; } catch (e) { if (e && e.name === "AbortError") return; }
    }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast(T("yrSaved"), "check");
  } catch (e) { reportError("year-share", e, "errDownload"); }
  finally { yearBusy = false; }
}

/* ================= Refresh + comparisons ================= */
let prevCleared = null;
function refresh(keepSheet) {
  ramSync();
  if (recordPlan()) save();
  if (goldStart()) save();
  sinceDay(); // fixes the start date the first time (saved), so later counts don't move
  useShields();
  const d = routineDate(), S = nowS = computeAll();
  renderTop(S); renderQuests(S); renderPath(S); renderNudge(); if (typeof renderAssist === "function") renderAssist(S); renderStreak(S); renderHistory();
  const got = renderBadges(S);
  if (sheetId && sheetId !== "editor" && keepSheet !== false) renderSheet(true);
  else if (sheetId && keepSheet === false && !["settings", "routine", "me", "editor"].includes(sheetId) && !sheetId.startsWith("day:")) {
    const node = nodesFor(d).find(n => n.id === sheetId); if (node) { const st = nodeState(node, d), bar = $("shHead").querySelector(".bar"); if (bar) { setFill(bar.querySelector("i"), 100*st.n/st.total); bar.querySelector("b").textContent = `${st.n} / ${st.total}`; } }
  }
  const states = {}; nodesFor(d).forEach(n => states[n.id] = nodeState(n, d));
  checkMastery(!!lastS); checkRecords(S, !!lastS); checkFlames(S);
  const fresh = got.filter(b => !store.seen[b.id]);
  if (fresh.length) { fresh.forEach(b => store.seen[b.id] = dkey(d)); save();
    if (lastS) fresh.forEach(b => toast(T("badgeOne", badgeName(b.id)), "trophy"));
    else toast(fresh.length === 1 ? T("badgeOne", badgeName(fresh[0].id)) : T("badgeMany", fresh.length), "trophy"); }
  if (lastS && prevCleared) {
    const perfectNow = S.totalToday && S.doneToday === S.totalToday && lastS.doneToday < lastS.totalToday;
    if (perfectNow) {
      queueCele({ title: T("perfectTitle"), sub: T("perfectSub", firstName()), sound: "level",
        tiles: [{ k:T("tToday"), v:`+${S.todayXP}`, i:"bolt", c:"--gold" }, { k:T("tStreak"), v:S.streak, i:"flame", c:"--orange" }, { k:T("tLevel"), v:S.level, i:"shield", c:"--sky" }] });
    } else {
      Object.keys(states).forEach(id => { const now = states[id], was = prevCleared[id];
        if (now.cleared && was && !was.cleared) { const n = nodesFor(d).find(x => x.id === id);
          // No streak yet (a first day, or after a break): show how close today is to starting one, never a flat "Streak 0".
          // The first clear on the day a streak starts says so (once).
          const need = S.streak ? 0 : streakNeed(d), begun = S.streak === 1 && dayOK(d) && begunSaid !== dkey(d);
          if (begun) begunSaid = dkey(d);
          queueCele({ title: T("clearedTitle", esc(n.title)), color: "green", sub: need ? T("streakGoSub", need) : begun ? T("streakBegunSub") : pick(T("clearedSubs")),
            tiles: [{ k:T("tXP"), v:`+${now.xp}`, i:"bolt", c:"--gold" }, { k:T("tDone"), v:`${now.n}/${now.total}`, i:"", c:"--green" },
              need ? { k:T("tToStreak"), v:need, i:"flame", c:"--orange" } : { k:T("tStreak"), v:S.streak, i:"flame", c:"--orange" }] }); } });
    }
    if (S.questTotal && S.questDone === S.questTotal && lastS.questDone < lastS.questTotal) toast(T("questDone", XP.quest), "star");
    if (S.backWon && !lastS.backWon) { toast(T("backWon", XP.back), "bolt", 3500); setTimeout(() => sfx("level"), 250); buzz([20, 40, 20]); say(T("backSay"), `+${XP.back} XP`, "cheer", 3200); }
    if (S.prsToday > lastS.prsToday) { toast(T("prToast", XP.pr), "trophy"); sfx("pr"); buzz([20,40,20]); say(T("prSay"), "+" + XP.pr + " XP", "cheer", 3000); }
  }
  // Level up: new levels give their gifts once (see Level rewards). Dropping a level by unticking and climbing back
  // still celebrates, without gifts.
  const gifts = grantLevels(S.level);
  if (gifts || (lastS && S.level > lastS.level)) queueCele({ title: T("levelTitle", S.level), color: "sky", sub: T("levelSub", titleOf(S.level)), sound: "level",
    extra: gifts ? `<div class="find-list">${gifts.join("")}</div><p class="lv-next-c">${esc(lvNextText(S.level))}</p>` : "",
    tiles: gifts ? [] : [{ k:T("tTotal"), v:S.xp, i:"bolt", c:"--gold" }, { k:T("tNext"), v:`${S.L.span - S.L.cur}`, i:"", c:"--sky" }] });
  checkGrow(S, !!lastS); checkStreakRp(S, !!lastS);
  prevCleared = states; lastS = S; paintVibe(S);
  checkChest(); checkWkq(); checkTrail(S); checkMonth(); renderMonth(); renderTrail(S); renderEve(S); renderRefl(); oneExtra(); renderAppBadge(S); checkRecap(); checkWeekRecap(); coach();
  if (!mascotTimer) contextSay();
}

/* ================= Sound toggle + reset + start ================= */
function toggleSound() { soundOn = !soundOn; try { localStorage.setItem(SND_KEY, soundOn ? "on" : "off"); } catch (e) {} if (soundOn) { audio(); sfx("ding"); } renderTop(lastS || computeAll()); }
// Today's path card: the pencil opens the routine editor straight away (closing it comes back to Today).
$("pathEdit").innerHTML = I.pencil; $("pathEdit").onclick = () => { audio(); openEditor(); };
// The top-bar numbers explain themselves on tap (title tooltips never show on phones).
// The top stats are links: the streak opens Progress, today's XP opens Quests (where XP is won), the level opens Me.
$("stStreak").onclick = () => goTab("history");
$("stXP").onclick = () => goTab("quests");
$("stLv").onclick = () => goTab("me");
$("questFold").onclick = () => goTab("quests");
// Clearing today's ticks lives in Routine > Start over, away from the Today screen, with a confirm and Undo.
function clearTodayTicks() {
  const k = dkey(routineDate()), was = { d: store.days[k], c: store.counts[k] };
  delete store.days[k]; delete store.counts[k]; save(); lastS = null; prevCleared = null; refresh();
  offerUndo(T("clearedDay"), () => { if (was.d) store.days[k] = was.d; if (was.c) store.counts[k] = was.c; save(); sfx("undo"); lastS = null; prevCleared = null; refresh(true); });
}


function showRescue() {
  const el = $("cele"); el.hidden = false;
  el.innerHTML = `<div class="mascot sleepy">${MASCOT}</div><h2>${T("rescueTitle")}</h2><p>${T("rescueSub")}</p>
    <button class="btn" type="button" id="rsRetry">${T("rescueRetry")}</button>
    <button class="btn ghost" type="button" id="rsStarter">${T("rescueStarter")}</button>
    <button class="btn ghost" type="button" id="rsData">${T("rescueBackup")}</button>`;
  $("rsRetry").onclick = () => location.reload();
  $("rsStarter").onclick = () => { const raw = storeGet(CFG_KEY); if (raw) storeSet(`${CFG_KEY}-corrupt-${Date.now()}`, raw); storeDel(CFG_KEY); location.reload(); };
  $("rsData").onclick = () => { const all = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith("tunas-")) all[k] = localStorage.getItem(k); } } catch (e) {}
    downloadText(`tunas-rescue-${dkey(new Date())}.json`, JSON.stringify(all, null, 2), "application/json"); };
}
let booted = false;
try { applyStatic(); renderGuide(); refresh(); booted = true; if (ft) ftRun(); }
catch (e) { logError("boot", e); showRescue(); }
[...new Set(notices)].forEach(k => setTimeout(() => toast(T(k), "x", 6500), 800));
paintMascot();
$("mascot").setAttribute("role", "button"); $("mascot").setAttribute("tabindex", "0"); $("mascot").setAttribute("aria-label", T("tunasLabel")); $("mascot").removeAttribute("aria-hidden");
$("mascot").addEventListener("click", tapTunas);
$("mascot").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tapTunas(); } });
if ($("welcome").hidden) { const h = new Date().getHours(), S0 = lastS || computeAll();
  say(T("sayGreet", T("greetParts")[h < 12 && h >= 4 ? 0 : h < 19 && h >= 12 ? 1 : 2], firstName()), T("doneToday", S0.doneToday, S0.totalToday), "cheer", 3500); }
// A brand-new player: no saved routine, no ticked days, never finished the welcome.
function isFresh() { let has = false; try { has = !!localStorage.getItem(CFG_KEY); } catch (e) {} return !has && !Object.keys(store.days).length && !store.welcomed; }
(function boot() {
  const q = new URLSearchParams(location.search).get("open");
  const shared = sharedFromHash(), fresh = isFresh();
  if (shared) { openWelcome("shared", !fresh, shared); if (!fresh) askPersist(); return; }
  if (fresh) { openWelcome(1); return; }
  askPersist();
  if (!q) return;
  history.replaceState(null, "", location.pathname);
  const d = routineDate(), nodes = nodesFor(d);
  if (q === "settings") return openSheet("settings");
  if (["history", "badges", "me", "routine", "settings"].includes(q)) return openSheet(q);
  if (q === "quick") return openSheet("quick");
  const id = q === "now" ? (pathTarget(d, nowMins(), nodes) || {}).id : q;
  if (id && nodes.some(n => n.id === id)) return openSheet(id);
  if (q === "workout") toast(T("noWorkout"), "star");
})();
// A routine link tapped while Tunas is already open only changes the "#", so look for it then too.
window.addEventListener("hashchange", () => { const r = sharedFromHash(); if (!r) return; if (sheetId) closeSheet();
  const fresh = isFresh(); openWelcome("shared", !fresh, r); });
function safeRefresh() { if (!booted) return; try { refresh(); } catch (e) { reportError("refresh", e); } }
setInterval(() => { const a = document.activeElement; if (!(a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.tagName === "SELECT")) && sheetId !== "editor" && $("welcome").hidden) safeRefresh(); }, 60000);
document.addEventListener("visibilitychange", () => { if (!document.hidden && sheetId !== "editor") safeRefresh(); });

/* ================= Offline support ================= */
if ("serviceWorker" in navigator) {
  // A new version installs in the background, but this page keeps running the old files.
  // When a new service worker takes over, offer a friendly Refresh instead of leaving people on the old version.
  const SW = navigator.serviceWorker;
  let hadController = !!SW.controller, lastCheck = Date.now();
  SW.addEventListener("controllerchange", () => { if (hadController) showUpdate(); hadController = true; });
  window.addEventListener("load", () => SW.register("sw.js").then(reg => {
    swReg = reg;
    // Installed apps can stay open for days, so look for a new version when the app comes back to the front
    // (at most every 10 minutes), and Settings > About has a Check for updates button.
    document.addEventListener("visibilitychange", () => {
      if (document.hidden || Date.now() - lastCheck < 600000) return;
      lastCheck = Date.now(); reg.update().catch(() => {});
    });
  }).catch(() => {}));
}
let swReg = null, updBusy = false;
// Settings > About: ask the server for a new version now. A new one installs in the background and the usual
// "New version ready!" bar offers Refresh (see controllerchange above).
async function checkUpdate() {
  if (updBusy) return;
  if (!swReg) return void toast(T("updNoSW"), "x", 5000);
  if (!navigator.onLine) return void toast(T("updFail"), "x", 5000);
  updBusy = true; renderSheet(true);
  try {
    await swReg.update();
    if (swReg.installing || swReg.waiting) toast(T("updFound"), "up", 5000); else toast(T("updLatest"), "check");
  } catch (e) { logError("update", e); toast(T("updFail"), "x", 5000); }
  updBusy = false; if (sheetId === "settings") renderSheet(true);
}
// The release this phone is running: the name of the offline cache the service worker made (tunas-vNN).
let swBuild = "";
function readBuild() { if (!window.caches) return; caches.keys().then(k => { const v = k.filter(x => /^tunas-v\d+$/.test(x)).sort((a, b) => +b.slice(7) - +a.slice(7))[0];
  if (v && v !== swBuild) { swBuild = v; const el = $("swBuild"); if (el) el.textContent = v; } }).catch(() => {}); }
function showUpdate() {
  const el = $("updbar");
  el.innerHTML = `<div class="in"><div class="ui">${I.up}</div><div class="ut"><b>${T("updTitle")}</b>${T("updSub")}</div>
    <button class="btn small" type="button" id="updGo">${T("updBtn")}</button>
    <button class="ux" type="button" id="updLater" aria-label="${T("updLater")}" title="${T("updLater")}">${I.x}</button></div>`;
  el.hidden = false;
  $("updGo").onclick = () => location.reload();
  $("updLater").onclick = () => { el.hidden = true; };
}
