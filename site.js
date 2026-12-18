
const menu=document.querySelector('#menu'), nav=document.querySelector('nav')
function toggle(open){
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
 menu.textContent=open?'×':'☰'
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.onkeydown=e=>{if(e.key==='Escape')toggle(false)}

const sections = [...document.querySelectorAll('main section')]
const links = document.querySelectorAll('nav a, header .btn')
function updateNavigation() {
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  const visible = sections.filter(section => section.getBoundingClientRect().top <= 115)
  const current = atEnd ? sections.at(-1) : visible.at(-1) || sections[0]
  for (const link of links) {
    if (link.hash === '#' + current.id) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
}
document.querySelector('header').addEventListener('click', event => {
  if (event.target.closest('a')) toggle(false)
})
window.addEventListener('scroll',updateNavigation,{passive:true})
window.addEventListener('resize',updateNavigation)
window.addEventListener('load',updateNavigation)
