document.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 const form=e.target, data=new FormData(form)
 form.querySelector('p').textContent='Confirmez l’envoi dans votre messagerie. Si elle ne s’ouvre pas, écrivez à sahadkelveen@gmail.com.'
 location.href='mailto:sahadkelveen@gmail.com?subject=Contact%20portfolio&body='+encodeURIComponent(data.get('message')+'\n\n'+data.get('nom')+'\n'+data.get('email'))
}
