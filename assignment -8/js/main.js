
// question 1

/****************************************************************************/
//var x = window.prompt("inter your input");
//console.log(x);





// question 2

/*********************************************************************************/
/* var a = window.prompt("inter your input2");

if(a % 3 == 0){
    console.log("yes");
}
else if(a % 4 == 0){
    console.log("yes");
}
else{
    console.log("no");
}*/




// question 3
/************************************************************************* */
/* var num1 =window.prompt("inter num1");
var num2 =window.prompt("inter num2");
if(num1>num2){
    console.log(num1);
}
else{
    console.log(num2);
} */





// question 4
/************************************************************************* */
/*var num1 =window.prompt("inter num1");
if(num1>0){
    console.log("positive");
}
else{
    console.log("negative");
} */




// question 5
/********************************************************************** */
/* var num1 =window.prompt("inter num1");
var num2 =window.prompt("inter num2");
var num3 =window.prompt("inter num3");
if(num1>num2 && num1>num3){
    console.log("max element ",num1);
    if(num2>num3){
        console.log("min element ",num3);
    }
    else{
        console.log("min element ",num2);
    }

}
else if(num2>num1 && num2>num3){
    console.log("max element",num2);
    if(num1>num3){
        console.log("min element ",num3);
    }
    else{
        console.log("min element ",num1);
    }
}
else{
    console.log("max element",num3);
    if(num1>num2){
        console.log("min element ",num2);
    }
    else{
        console.log("min element ",num1);
    }
} */



// question 6-7
/*********************************************************************** */
/*var num1 =window.prompt("inter num1");
if(num1 % 2 ==0){
    console.log("even");
}
else{
    console.log("odd");
}*/





// question 8
/*********************************************************************** */
/* var v=window.prompt("inter the character");

switch(v){
    case "a": 
    console.log("vowel");
    break;
    case "o": 
    console.log("vowel");
    break;
    case "u": 
    console.log("vowel");
    break;
    case "e": 
    console.log("vowel");
    break;
    case "i": 
    console.log("vowel");
    break;


    default:
       console.log("Consonant");
}*/




// question 9
/*********************************************************************** */
/* var num =window.prompt("inter the number");
for(var i=0 ; i <= num ; i++ ){
console.log(i);
} */



// question 10
/*********************************************************************** */
/* var num =window.prompt("inter the number");
for(var i=0 ; i <=12 ; i++ ){
console.log(i*num);
} */



// question 11
/*********************************************************************** */
/* var num =window.prompt("inter the number");
for(var i=1 ; i <=num ; i++ ){

if( i % 2 == 0){
    console.log(i);
}

} */



// question 12
/*********************************************************************** */
/* var num1 =window.prompt("inter the number1");
var num2 =window.prompt("inter the number2");
var power=num1*num1;
for(var i =1 ;i<=num2 ; i++){
   console.log(num1*power);
} */


// question 12
/********************************************************************** */
/* var num1 = Number(window.prompt("inter the mark of subject 1"));
var num2 =Number( window.prompt("inter the mark of subject 2"));
var num3 =Number( window.prompt("inter the mark of subject 3"));
var num4 =Number( window.prompt("inter the mark of subject 4"));
var num5 =Number( window.prompt("inter the mark of subject 5"));
var TotalMarks=num1+num2+num3+num4+num5;
var Percentage=TotalMarks/500*100
var Average=TotalMarks/5
console.log( "total marks :",TotalMarks)
console.log( "Average marks :",Average)
console.log( "Percentage :",Percentage) */



// question 13
/*********************************************************************** */
/* var m = window.prompt("inter the Month Number");

switch (m) {
    case "1":
        console.log("Days in Month : '31'")
        break;
    case "2":
        console.log("Days in Month : 28")
        break;
    case "3":
        console.log("Days in Month : 31")
        break;
    case "4":
        console.log("Days in Month : 30")
        break;
    case "5":
        console.log("Days in Month : 31")
        break;
    case "6":
        console.log("Days in Month : 30")
        break;
    case "7":
        console.log("Days in Month : 31")
        break;
    case '8':
        console.log("Days in Month : 31")
        break;
    case "9":
        console.log("Days in Month : 30")
        break;
    case '10':
        console.log("Days in Month : 31")
        break;
    case "11":
        console.log("Days in Month : 30")
        break;
    case "12":
        console.log("Days in Month : 31")
        break;

} */




// question 14
/*********************************************************************** */
/* var num1 = Number(window.prompt("inter the mark of Physics"));
var num2 = Number(window.prompt("inter the mark of Chemistry"));
var num3 = Number(window.prompt("inter the mark of Biology"));
var num4 = Number(window.prompt("inter the mark of Mathematics"));
var num5 = Number(window.prompt("inter the mark of Computer"));
var g1 = "";
var g2 = "";
var g3 = "";
var g4 = "";
var g5 = "";
switch (true) {
    case num1 >= 90:
        g1 = "A";
        break;
    case num1 >= 80:
        g1 = "B";
        break;
    case num1 >= 70:
        g1 = "C";
        break;
    case num1 >= 60:
        g1 = "D";
        break;
    case num1 >= 40:
        g1 = "E";
        break;
    case num1 < 40:
        g1 = "F";
        break;
}
switch (true) {
    case num2 >= 90:
        g2 = "A";
        break;
    case num2 >= 80:
        g2 = "B";
        break;
    case num2 >= 70:
        g2 = "C";
        break;
    case num2 >= 60:
        g2 = "D";
        break;
    case num2 >= 40:
        g2 = "E";
        break;
    case num2 < 40:
        g2 = "F";
        break;
}
switch (true) {
    case num3 >= 90:
        g3 = "A";
        break;
    case num3 >= 80:
        g3 = "B";
        break;
    case num3 >= 70:
        g3 = "C";
        break;
    case num3 >= 60:
        g3 = "D";
        break;
    case num3 >= 40:
        g3 = "E";
        break;
    case num3 < 40:
        g3 = "F";
        break;
}
switch (true) {
    case num4 >= 90:
        g4 = "A";
        break;
    case num4 >= 80:
        g4 = "B";
        break;
    case num4 >= 70:
        g4 = "C";
        break;
    case num4 >= 60:
        g4 = "D";
        break;
    case num4 >= 40:
        g4 = "E";
        break;
    case num4 < 40:
        g4 = "F";
        break;
}switch (true) {
    case num5 >= 90:
        g5 = "A";
        break;
    case num5 >= 80:
        g5 = "B";
        break;
    case num5 >= 70:
        g5 = "C";
        break;
    case num5 >= 60:
        g5 = "D";
        break;
    case num5 >= 40:
        g5 = "E";
        break;
    case num5 < 40:
        g5 = "F";
        break;
}

console.log("Physics :  ", num1, "grad :", g1)
console.log("Chemistry :  ", num2, "grad :", g2)
console.log("Biology :  ", num3, "grad :", g3)
console.log("Mathematics :  ", num4, "grad :", g4)
console.log("Computer :  ", num5, "grad :", g5)*/





// question 15
/*********************************************************************** */
/* var m = window.prompt("inter the Month Number");

switch (m) {
    case "1":
        console.log("Days in Month : '31'")
        break;
    case "2":
        console.log("Days in Month : 28")
        break;
    case "3":
        console.log("Days in Month : 31")
        break;
    case "4":
        console.log("Days in Month : 30")
        break;
    case "5":
        console.log("Days in Month : 31")
        break;
    case "6":
        console.log("Days in Month : 30")
        break;
    case "7":
        console.log("Days in Month : 31")
        break;
    case '8':
        console.log("Days in Month : 31")
        break;
    case "9":
        console.log("Days in Month : 30")
        break;
    case "10":
        console.log("Days in Month : 31")
        break;
    case "11":
        console.log("Days in Month : 30")
        break;
    case "12":
        console.log("Days in Month : 31")
        break;

} */



// question 16
/*********************************************************************** */
/* var v=window.prompt("inter the character");

switch(v){
    case "a": 
    console.log("vowel");
    break;
    case "o": 
    console.log("vowel");
    break;
    case "u": 
    console.log("vowel");
    break;
    case "e": 
    console.log("vowel");
    break;
    case "i": 
    console.log("vowel");
    break;


    default:
       console.log("Consonant");
}*/





// question 17
/*********************************************************************** */
/*var num1 = Number(window.prompt("inter the mark number1"));
var num2 =Number( window.prompt("inter the number2"));
switch(true){
    case num1>num2:
        console.log(num1)
        break;
        case num1<num2:
            console.log(num2)
            break;
            default:
                console.log("number1 = number2") 

}*/




// question 18
/*********************************************************************** */
/*var num = Number(window.prompt("inter the mark number"));
switch(true){
    case num % 2==0:
        console.log("even")
        break;
        default:
            console.log("odd")
}*/


// question 19
/*********************************************************************** */
/* var num = Number(window.prompt("inter the mark number"));
switch(true){
    case num > 0:
        console.log("positive")
        break;
        case num < 0:
            console.log("negative")
            break;
            default:
                console.log("zero")
}*/




// question 20
/*********************************************************************** */
/*var num1 = Number(window.prompt("inter the mark number1"));
var num2 =Number( window.prompt("inter the number2"));
var x =window.prompt("enter the operator ( + , - , * , / )  ");
switch(x){
    case "+":
        console.log( num1+num2)
        break;
        case "-":
            console.log( num1-num2)
            break;
            case "/":
                if(num2== 0){
console.log("change number 2")
                }
                else{
                    console.log( num1/num2)
                }
              
                break;
                case "*":
                    console.log( num1*num2)
                    break;
}*/