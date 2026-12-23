const modal=document.querySelector('dialog')
for(const button of document.querySelectorAll('.buy')) button.onclick=()=>modal.showModal()
document.querySelector('.close').onclick=()=>modal.close()
