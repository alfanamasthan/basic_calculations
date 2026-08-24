
// //BASIC MATH CALCULATIONS
// let firstNumber=5;
// let secondNumber=1;

// let sum=firstNumber+secondNumber;

// console.log("The sum is ",sum);
// let difference=firstNumber-secondNumber;
// console.log("The difference is ",difference);
// let product=firstNumber*secondNumber;
// console.log("The product is ",product);
// let quotient=firstNumber/secondNumber;
// console.log("The quotient is ",quotient);
// let remainders=firstNumber%secondNumber;
// console.log("The remainder is ",remainders);


// // using ifelse,elseif

// let firstNumber=10;
// let secondNumber=20;
// let operator="+";
// //
// if(operator=="+")
//     {
//     let sum=firstNumber+secondNumber;
//     console.log("The sum is ",sum);
//    }       
//     else if(operator=="-")
//     {
//     let difference=firstNumber-secondNumber;
//     console.log("The difference is ",difference);
//     }
//     else if(operator=="*")
//     {
//     let product=firstNumber*secondNumber;
//     console.log("The product is ",product);
//     }
//     else if(operator=="/")
//     {
//     let quotient=firstNumber/secondNumber;
//     console.log("The quotient is ",quotient);
//     }   
//     else if(operator=="%")
//     {
//     let remainders=firstNumber%secondNumber;
//     console.log("The remainder is ",remainders);
//     }
//     else {
//     console.log("Invalid operator");
//     }

//Using switch case 

let firstNumber=10;
let secondNumber=20;
let operator="+";
switch(operator){
    case "+":
        let sum=firstNumber+secondNumber;  
        console.log("The sum is ",sum);
        break;
    case "-":
        let difference=firstNumber-secondNumber;
        console.log("The difference is ",difference);
        break;      
    case "*":
        let product=firstNumber*secondNumber;
        console.log("The product is ",product);
        break;  
    case "/":
        let quotient=firstNumber/secondNumber;
        console.log("The quotient is ",quotient);
        break;  
    case "%":
        let remainders=firstNumber%secondNumber;
        console.log("The remainder is ",remainders);
        break;
    default:
        console.log("Invalid operator,  please enter a valid operator +,-,*,/,% ");
} 
           
  
  
  
  
