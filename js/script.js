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

/**Javascript Arrays (related)*/
const scores = [45,56,67,67,78];
// access
//78
console.log(scores[4]);
//67
console.log(scores[2]);

//45
console.log(scores[0]);

//56
console.log(scores[1]);

let student_names=["omondi","wafula","kiprotich","nyambane","Toipan"];

//print out Kiprotich on the console window

console.log(student_names[2])

let governors =[
    [47,"Johnson Sakaja"],
    [1,"Abdullswamad Sheriff"],
    [21,"Irungu Kangata"]


]
//The governor of county number 1 is Abdullswamad Sheriff

console.log("The governor of county number",governors[1][0],"is",governors[1][1]);

//map (perfrom an operation on each element)
let doubled = scores.map(x => x *2);
console.log(doubled);

//properties
//The class has J studennts

console.log("The class has " , student_names.length, "students");

//Kenya has b governors
console.log("Kenya has" ,governors.length ,"Governors");

//for

for(let score of scores){
    console.log(scores);
}
//for each

scores.forEach(function(score){
    console.log("score:",score)
});


const student ={
    name :"Alice",
    age :20,
    passed :true,
    grade : 'A',
    "admission number":183380,
    course: "BBIT",
    group : "2A",
    attendance: 20,
    addAttendance: function(){
        this.attendance += 1;


    }

};
console.log('My name is', 
    student.name,"my admission number is",
    student["admission number"],
    "university"
);

//a method in the object
student.addAttendance();//add attendance by 1
console.log(student.attendance);//21

//array of objects
let bbit_2b_students = [
    {adm: 223251 , name :"Blessing"},
    {adm :192977 , name :"Ryan"},
    {adm :222024 , name :"Ambrose"},
    {adm :220941 , name :"Neema"},

];
//print out the names of all students  in bbit 2b using a loop
bbit_2b_students.forEach(function(student){
    console.log(student.name)
});

//getting the keys of an object as an array
console.log(Object.keys(student));

//getting the values of an object as an array
console.log(Object.values(student));

//getting both keys and values of an object as an array
console.log(Object.entries(student));

/*DOM -Document Object Model(tree -like)*/
console.log(document);


//Elements on our page (variables)
const heading = document.querySelector("#mainHeading");
console.log(heading);
const previewImage = document.querySelector("img");
const aboutSection = document.getElementById('about');
console.log(aboutSection);

//all the sections
const allSections = document.querySelectorAll('section');
console.log(allSections);

const allNavLinks = document.querySelectorAll("nav a");
console.log(allNavLinks);

let aboutParagraph = document.querySelector("#about p");

//change its text
aboutParagraph.textContent="This text was changed!";
aboutParagraph.style.color ="red";