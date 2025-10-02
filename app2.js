
const blob = document.getElementById('blob');
const paragraph = document.getElementById('paragraph');
const title = document.getElementById('title');


document.getElementById('changeStyle').addEventListener('click', function() {
 
  blob.style.backgroundColor = 'green'; 
  blob.style.width = '150px';          
  blob.style.height = '150px';         
});


document.getElementById('changeTextHTML').addEventListener('click', function() {
 
  paragraph.innerHTML = 'This text is now <strong>bold</strong> with innerHTML!';
});


document.getElementById('changeTextContent').addEventListener('click', function() {
  
  title.textContent = 'Text has been changed using textContent!';
});
