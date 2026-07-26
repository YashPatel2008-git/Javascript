let p = document.querySelector('.p');
p.addEventListener('dblclick' , function(){
    console.log('Double click');
    p.style.color = 'red';
})

let div =  document.querySelector('div');
/*
div.addEventListener('mouseenter' , function(){
    div.style.backgroundColor = 'yellow';
})
div.addEventListener('mouseleave' , function (){
    div.style.backgroundColor = 'red';
})*//*
div.addEventListener('mousedown' , function(){
    div.style.backgroundColor = 'black';
})
div.addEventListener('mouseup' , function(){
    div.style.backgroundColor = 'green';
})*/

div.addEventListener('mouse',function(){
    div.style.backgroundColor = 'orange';
})