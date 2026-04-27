// let pets = ['cat', 'dog', 'fly', 'bug', 'ox'];
// pets.splice(2, 2, 'duck', 'panda', 'horse');
// console.log(pets);


// let colors = ['red', 'orange', 'blue', 'purple'];
// colors.splice(3, 0, 'black', 'pink', 'yellow');
// console.log(colors);


// let subjects = ['english', 'science', 'computer', 'math'];
// subjects.splice(0, 3, 'art', 'islamiat', 'urdu');
// console.log(subjects);


// let birds = ['rabbit', 'fish', 'parrot', 'eagle', 'toucan', 'horse'];
// let noBirds = birds.slice(2,5);
// console.log(noBirds);
// console.log( birds);




// for(let i = 30;i>=1; i--){
//  document.write(i,') My name is Aimen Ayub Sarmari <br>');
// }

// for(let i = 1;i<=30; i++){
//  document.write(i,') I am learning LOOP <br>');
// }

// for(let i = 1;i<=30; i++){
//  document.write( 'AIMEN <br>');
// }

// for(let i = 1;i<=30; i++){
//  document.write(i, '<br>');
// }


// let name = prompt('Enter your name:')
// for(let i=1;i<=5;i++){
//     document.write(i, ')' , 'My name is:' , name , '<br>');
// }


// let table = prompt('Enter any number for table:');
// for(let i = 1; i <= 12; i++){
//     document.writeln(table , " X " , i , " = " , table*i , '<br>');
// }


// let btn = document.getElementById('generate')
// btn.addEventListener('click' , ()=>{

// let table = Number(document.getElementById('table'). value) ;
// let range = Number(document.getElementById('range'). value) ;

// for(let i = 1; i<=range;i++){
//     document.writeln(table, "X" , i , "=" , table*i ,'<br>')
// }
// })


let guessInput = document.getElementById('number');
let check = document.getElementById('check');
let result = document.getElementById('result');
let restart = document.getElementById('restart');

 let randomNum = Math.floor (Math.random() * 100) + 1;  //1-100
 check.addEventListener('click' , ()=>{
    let guess = Number(guessInput.value);
    if(guess< 1  || guess>100){
        result.textContent = "Enter a number between 1-100";
        result.style.color = "red";
    }
    else if(guess === randomNum){
        result.textContent = 'Congratulation🎉 , You guess it Right👏';
        result.style.color = "green";
        check.disabled = true;
        restart.style.display = "block" ;
    }
     else{
    result.textContent = guess < randomNum ? "Its Low! Try Again🤡." : "Its High! Try Again🤡.";
    result.style.color = "purple";
 }

 guessInput.value = '';
 guessInput.focus();
})

 restart.addEventListener('click' , ()=>{
    randomNum = Math.floor(Math.random()*100) +1;
    result.textContent = '';
    check.disabled = false;
    restart.style.display = 'none';
    guessInput.focus() ;
 })

 
