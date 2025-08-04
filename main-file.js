// -------------------------------------------//
// -------------------------------------------//


/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here

// var rohimAria= area/2;
// var korimArea= area/ 2;

var bothAreas = area/ 2;

console.log(bothAreas)


// -------------------------------------------//
// -------------------------------------------//

/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here

if (money>=25000){
    console.log('Laptop')

}

else if(money>=10000){
    console.log('Cycle')
}
else{
    console.log("Chocolate" )
}

// -------------------------------------------//
// -------------------------------------------//

/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here

for (var i=1 ; i <=11 ; i++){
     
   if(i % 3 === 0 ){
    console.log(i + ' - ' + 'medicine')
   }


    console.log(i + ' - ' + 'rest')
}

// -------------------------------------------//
// -------------------------------------------//

/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg"  ;
//write your code here

if(fileName.startsWith("#") ||
   fileName.endsWith("pdf") ||
   fileName.endsWith("docx")
   
  ){console.log("Store")}


else{
    console.log("Delete")
   };

// -------------------------------------------//
// -------------------------------------------//

/** Problem 05 - ( PH Email Generator )  */
var student=
 { name: "jhankar" ,
   roll: 1014 ,
   department: "cse" 
 };

//   console.log(student.name + .roll)
//write your code here

console.log(student.name+ student.roll+ student.department +'@ph.ac.bd')

// -------------------------------------------//
// -------------------------------------------//

/** Problem 06 :  (Current Salary )  */
var experience =30  ;
var startingSalary =45000;
//write your code here
 
for(i=1 ; i<=experience; i++){
 startingSalary=startingSalary+startingSalary*5/100;
 var Current_salary=startingSalary;

}
console.log(Current_salary.toFixed(2))

// -------------------------------------------//
// -------------------------------------------//