// Pick a random, pleasant color using HSL
function randomPastel() {
  const hue = Math.floor(Math.random() * 360);
  const lightness = 88;           // soft background
  const saturation = 70;          // colorful but not harsh
  return 'hsl(${hue},${saturation}%, ${lightness}%)';
}

document.addEventListener('DOMContentLoaded',() =>{
const btn = document.getElementById('colorBtn');
btn.addEventListener('click', () => {
  console.log('clicked');
  document.body.style.transition = 'background-color 250ms ease';
  document.body.style.backgroundColor = 'red';
  const header=document.querySelector('.header');
  const footer=document.querySelector('.footer');
  if (header) header.style.backgroundColor=randomPastel();
  if (footer) footer.style.backgroundColor=randomPastel();
 });
});