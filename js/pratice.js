const toDoList = [];

render();

function render(){
  let resultHTML = '';

  toDoList.forEach((work,index)=>{
    const name = work.name;
    const time = work.time;
    resultHTML+= `
     <div>${name}</div>
     <div>${time}</div>
     <button class="js-delete delete-button" >Delete</button>
    `
    
  })
  document.querySelector('.js-result').innerHTML=resultHTML;

  const deleteButton = document.querySelectorAll('.js-delete')
  .forEach((button,index)=>{
    button.addEventListener('click', ()=>{
      toDoList.splice(index,1);
      render();
    })

  })
}
const addButton = document.querySelector('.js-add');
addButton.addEventListener('click',()=>{
  addTodo();
})




function addTodo(){
  const inputElement = document.querySelector('.js-input');
  const name = inputElement.value;

  const timeElement = document.querySelector('.js-time');
  const time = timeElement.value;
  toDoList.push({
    name: name,
    time: time
  });

  render();

}