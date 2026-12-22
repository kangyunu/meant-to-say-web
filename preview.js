const steps = [
  ['01', 'A hotel luggage storage question translated into Korean', 'Type or speak your question. Show the translation to the person at the front desk.'],
  ['03', 'Saved questions about luggage and payment', 'Save the question in My Phrases so you can find it again before your next stay.'],
  ['02', 'The luggage question with its translation hidden', 'Try saying the question before you reveal the answer. Practice up to three daily picks for free.'],
  ['04', 'The translation and two self-assessment choices', 'Reveal the translation and mark whether you remembered it or want another try.']
]
const buttons = document.querySelectorAll('.steps button')
const preview = document.querySelector('#screen')
buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    const [image, alt, text] = steps[index]
    preview.src = 'images/' + image + '.png'
    preview.alt = alt
    document.querySelector('#description').textContent = text
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)))
  })
})
