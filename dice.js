const encounters = [
  'The door was a mimic. In your defense, it was a very good door.',
  'Your stealth check goes well until someone asks whose phone is ringing.',
  'You recognize the handwriting in the ancient journal. It’s yours. You still can’t read it.',
  'You ask the innkeeper for directions. He draws a map on the back of your character sheet.',
  'You have enough gold for the spell components. Unfortunately, it’s all in copper.',
  'The dragon agrees to negotiate. It would like a word with your accountant.',
  'You find the missing miniature. It’s been under your boot for two sessions.',
  'You gain a loyal animal companion. It’s a goose. You work for the goose now.',
  'There’s a tavern in the next town. The bard has already been asked to leave.',
  'You remember to buy dice. You also remember that you already own dice.',
  'You spot a secret door. Somebody has helpfully labeled it “Staff Only.”',
  'The bridge troll accepts your library card as proof of residency.',
  'Your party adopts the goblin. The DM quietly puts away three pages of notes.',
  'You find a spell scroll that turns a long meeting into a short email.',
  'The shopkeeper has the exact card you need. It was in the first box.',
  'The wizard made a backup of the spellbook. The cleric tested the restore.',
  'You remember the name of the guard from session one. The DM does not.',
  'The entire party took notes. Two versions of events even agree.',
  'The pizza arrives just as the party takes a long rest.',
  'Everyone can make it next Thursday. Even the cleric.'
];

const dialog = document.querySelector('dialog');
const trigger = document.querySelector('#roll');
function roll() {
  const result = Math.floor(Math.random() * encounters.length) + 1;
  document.querySelector('.die span').textContent = result;
  document.querySelector('#result-title').textContent =
    result === 20 || result === 1 ? 'Natural ' + result + '!' : 'You rolled ' + result;
  document.querySelector('#outcome').textContent = encounters[result - 1];
}
trigger.hidden = false;
trigger.addEventListener('click', () => {
  roll();
  dialog.showModal();
});
document.querySelector('#reroll').addEventListener('click', roll);

const pictures = [...document.querySelectorAll('.album figure')];
const controls = document.querySelector('.controls');
const [prev, next] = controls.querySelectorAll('button');
let current = 0;
function turnPage(delta) {
  pictures[current].hidden = true;
  current = (current + delta + pictures.length) % pictures.length;
  pictures[current].hidden = false;
  controls.querySelector('output').textContent = (current + 1) + ' of ' + pictures.length;
}
prev.addEventListener('click', () => turnPage(-1));
next.addEventListener('click', () => turnPage(1));
controls.hidden = false;

const play = document.querySelector('.broadcast button');
// Keep the YouTube link available even when embeds or scripts are blocked.
if (play && location.protocol !== 'file:') {
  play.hidden = false;
  play.addEventListener('click', () => {
    const player = document.createElement('iframe');
    player.title = 'Wellness on the Rocks, episode 5 with Jarin Udom';
    player.src = 'https://www.youtube-nocookie.com/embed/m5YHDARkBJ8?autoplay=1&playsinline=1';
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    play.parentElement.replaceChildren(player);
    player.focus();
  });
}
