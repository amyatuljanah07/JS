
const title = document.getElementById('main-title');
console.log(title); 

const paragraphs = document.getElementsByClassName('text');
console.log(paragraphs); 


const button = document.querySelector('#changeBtn'); 
console.log(button); 

button.addEventListener('click', function() {
  
  title.textContent = 'DOM Manipulation in Action!';
  

  for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.color = 'green';
  }
});
