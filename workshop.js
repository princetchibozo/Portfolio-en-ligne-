const led = document.querySelector('#led')
led.addEventListener('click', () => {
  const lit = document.querySelector('.lights').classList.toggle('lit')
  led.textContent = lit ? 'Éteindre les LED' : 'Allumer les LED'
})

const clock = document.querySelector('#clock')
const cotonou = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Africa/Porto-Novo', timeStyle: 'medium'
})
function showTime() {
  const now = new Date()
  clock.dateTime = now.toISOString()
  clock.textContent = cotonou.format(now)
}
showTime()
setInterval(showTime, 1000)
