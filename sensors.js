const chart = document.querySelector('.demo')
const sensors = chart.querySelectorAll('.sensors button')
const signals = ['Monoxyde de carbone', 'Gaz multiples', 'Particules fines']
const cursor = chart.querySelector('input')
const readings = []
function readSignal() {
  const i = Number(cursor.value)
  const x = i * 400 / 60
  const label = i === 60 ? '0 s' : '−' + (60 - i) + ' s'
  const current = readings[i] + ' %'
  chart.querySelector('output').textContent = current
  chart.querySelector('#instant').textContent = label
  cursor.setAttribute('aria-valuetext', label + ', ' + current)
  chart.querySelector('circle').setAttribute('cx',x)
  chart.querySelector('circle').setAttribute('cy',120 - readings[i]*1.2)
  for (const key of ['x1','x2']) chart.querySelector('line').setAttribute(key,x)
}
function plot(index) {
  chart.querySelector('#signal').textContent = signals[index]
  const points = []
  for (let i = 0; i <= 60; i++) {
    readings[i] = Math.round(27 + index*9 + 9*Math.sin(i*.39+index) + 5*Math.sin(i*2.5)
      + 37*Math.exp(-.05*(i-16-index*14)**2))
    points.push([i*400/60,120-readings[i]*1.2])
  }
  chart.querySelector('polyline').setAttribute('points',points.join(' '))
  chart.querySelector('polygon').setAttribute('points','0,120 '+points.join(' ')+' 400,120')
  sensors.forEach((button,i)=>button.setAttribute('aria-pressed',i===index))
  readSignal()
}
cursor.oninput = readSignal
sensors.forEach((button,i)=>button.onclick=()=>plot(i))
plot(0)
