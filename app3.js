
const container = document.getElementById('container');


document.getElementById('addButton').addEventListener('click', function() {
  
  const newParagraph = document.createElement('p');
  
  
  newParagraph.textContent = 'This is a new paragraph added dynamically.';
  

  container.appendChild(newParagraph);
});


document.getElementById('removeButton').addEventListener('click', function() {
 
  if (container.lastChild) {
   
    container.lastChild.remove();
  } else {
    alert('No more elements to remove!');
  }
});
