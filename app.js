const input=document.querySelector('.taskInput');
const addBut=document.querySelector('.addTask');
const list=document.querySelector('.list');

function addTask(){
    const text=input.value.trim();
    if(text==="") return;
    const li=document.createElement('li');
    li.textContent=text;

   const delBtn=document.createElement('button');
   delBtn.textContent='x';
   delBtn.classList.add('delete-btn');
   delBtn.addEventListener('click',()=>{
    li.remove();
   })
   li.append(delBtn);
   list.append(li);
   input.text='';
   input.focus();
}
addBut.addEventListener('click',addTask);
input.addEventListener('keydown',(e)=>{
    if(e.key==="Enter"){
        addTask()
    }
})