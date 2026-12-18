const sensors = document.querySelectorAll('.sensors button')
function plot(index) {
  const points = []
  let signal
  for (let i = 0; i <= 60; i++) {
    signal = Math.round(27 + index*19 + 9*Math.sin(i*.39+index) + 5*Math.sin(i*2.5)
      + 37*Math.exp(-.05*(i-20-index*19)**2))
    points.push([i*400/60,120-signal*1.2])
  }
  document.querySelector('polyline').setAttribute('points',points.join(' '))
  document.querySelector('output').textContent = signal+' %'
  sensors.forEach((button,i)=>button.setAttribute('aria-pressed',i===index))
}
sensors.forEach((button,i)=>button.onclick=()=>plot(i))
plot(0)
