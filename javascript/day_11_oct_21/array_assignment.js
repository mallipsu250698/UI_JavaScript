let employees = [
    { eId: 101, name: 'sanjay', sal: 5000, gender: 'male' },
    { eId: 104, name: 'geeta', sal: 8000, gender: 'female' },
    { eId: 103, name: 'sameer', sal: 7000, gender: 'male' },
    { eId: 102, name: 'sita', sal: 9000, gender: 'female' },
	{ eId: 105, name: 'deepak', sal: 8000, gender: 'male' }
  ];


// 1. declare array of employees & sort them in ascending order (empId)

let sortedEmpInAsc = [...employees].sort((a,b) => a.eId - b.eId);
console.log(sortedEmpInAsc);

//2. declare array of employees & sort them in ascending order by name.

let sortedEmpInAscByName = [...employees].sort((a,b) => a.name.localeCompare(b.name));
console.log(sortedEmpInAscByName);

// 3. declare array of employees & filter the employees whose sal>6000;
let filterEmpWithSal = [...employees].filter((emp) => emp.sal > 6000);
console.log(filterEmpWithSal);

// 4. declare array of employees & increase sal of every employee by 500;
let incSalEmp = employees.map(empl => ({...empl, sal: empl.sal + 500}));
console.log(incSalEmp);

// 5. declare array of employees & add "comp:ibm" to every employee;
let addComp = employees.map(emp => ({...emp, comp: 'ibm'}));
console.log(addComp);

// 6. convert array of letters to array of words
		const inputArr = [ 
				'b', 'a', 'k', 'e', '',
				'c', 'a', 'k', 'e', '',
				'e', 'a', 't'
				];
	//    output = ['bake','cake','eat'];

//const inputArr = [ 'b', 'a', 'k', 'e','', 'c', 'a', 'k', 'e', '','e', 'a', 't'];
let output = inputArr.map(ch => {
	if (ch === '') {
	return ' ';
    } else {
		return ch;
	}
}).join('').split(' ');
console.log(output);


// 7. add Dept info for each employee
//     employees = [{eId: 101, name: "sanjay", sal: 5000, gender: "male" },
// 				{ eId: 104, name: "reena", sal: 8000, gender: "female" }]
// 	departments = [{ eId: 101, dept: "sales" },
// 				{ eId: 104, dept: "marketing" }]

let employees1 = [{eId: 101, name: "sanjay", sal: 5000, gender: "male" },
				{ eId: 104, name: "reena", sal: 8000, gender: "female" }];
let departments = [{ eId: 101, dept: "sales" },
				{ eId: 104, dept: "marketing" }];        
let addDept =  employees1.map((emp1) => {return {...emp1, dept : departments.find(d => d.eId === emp1.eId)?.dept}} );
 console.log(addDept);


// 8. declare array of employees & groupBy employees-name
//     sample output: {
// 		'sanjay' : [{},{}],
// 		'alok' : [{}]
// 	}




// 9. intersection of 2 number arrays
const arr1 = [1,3,4,5,6,7];
const arr2 = [3,4,5,6];
const interTwoArrays = arr1.filter(num =>arr2.includes(num));
console.log(interTwoArrays);



// 10. WAP to print the occurance of each elements 
   input = [10,20,30,40,50,10,30,50]
//output = {10:2, 20:1, 30:2 , 40:1, 50:2}

const counts2 = {};
for (let nums of input) {
	if (counts2[nums]){
		counts2[nums]++;
	} else {
		counts2[nums] = 1;
	}
}
console.log(counts2);


