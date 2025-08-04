/** Problem 06 :  (Current Salary )  */
var experience =30  ;
var startingSalary =45000;
//write your code here
 
for(i=1 ; i<=experience; i++){
 startingSalary=startingSalary+startingSalary*5/100;
 var Current_salary=startingSalary;

}
console.log(Current_salary.toFixed(2))