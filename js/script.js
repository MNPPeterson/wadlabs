//let age = 20;
//var course = "BBIT";
//const University = "Strathmore University";
//Redeclare
//let course= "BBIT";
//const course = "BCOM";
///let University = "Riara University";

//if(true){
 //   let time = "11:30";
   // var day = "Monday";
   // const year =2024
//}
//console.log(day);
//let age =20;
//const university = "Strathmore University";
//var course = "BBIT";

//redeclare
//et age =30

//reassign
//university = "UON"
/**
 *@param {number} height 
 *@param {number} width 
 *@returns {number} 
*/
function calculateArea(height,width){
    if(height == null){
        console.log("Height missing")
        return;
    }else if(width == null){
        console.log("Width missing");
        return;
    }else{



    let area = height * width;
    return area;
    }}
    //console.log("function calculateArea");
    //alert("Function called")

//execution
console.log(calculateArea(20,3));//a function call
console.log(calculateArea(10));
console.log(calculateArea());

//function expression
const add = function(number_1, number_2 ){
    return number_1 + number_2;



}
console.log(add(10,20));

//arrow function
const multiply = (x,y) => x*y

console.log(multiply(10,20));
