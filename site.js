const screenImage = document.querySelector('#shot');
const description = document.querySelector('#detail');
const choices = [...document.querySelectorAll('.switch button')];

for (const choice of choices) {
  choice.addEventListener('click', () => {
    for (const button of choices) button.setAttribute('aria-pressed', String(choice === button));
    screenImage.src = choice.dataset.image + '.webp';
    screenImage.alt = choice.dataset.alt;
    description.textContent = choice.dataset.text;
  });
}
