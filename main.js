// let userObj = {
//   firstname: "Павло",
//   lastname: "Лук'янчук",
//   age: 29,
//   fullname: function() {
//     return `${this.firstname} ${this.lastname}`
//   } 
// };
// console.log(userObj);
// console.log(userObj.lastname);
// console.log(userObj.firstname);
// console.log(userObj.age);
// console.log(userObj.fullname());

// function defUpperStr(text) {
//     return (text || 'Default text').toUpperCase()   
// };
// const text = 'my text'
// console.log(defUpperStr(text));
// console.log(defUpperStr());

// function evenFn(n) {
//     const result = []
//     for (let i = 2; i<=n ; i++){
//         if (i % 2 === 0){
//           result.push(i)  
//         } 
//     }
//     return result 
// }
// console.log(evenFn(10));
// console.log(evenFn(15));
// console.log(evenFn(20));

// function weekFn(n) {
//     let result ;
//     switch (n) {
//         case 1:
//             result = "Понеділок"
//             break;
//         case 2:
//             result = "Вівторок"
//             break;
        
//         case 3:
//             result = "Середа"
//             break; 

//         case 4:
//             result = "Четвер"
//             break;

//         case 5:
//             result = "П'ятница"
//             break;
//         case 6:
//             result = "Cубота"
//             break;
//         case 7:
//             result = "Неділя"
//             break;    
    
//         default: 
//             result = null
//             break;
//     }
//     return result 
// }
// console.log(weekFn(1))   
// console.log(weekFn(3))   
// console.log(weekFn(7))   
// console.log(weekFn(9))   
// console.log(weekFn(1.5)) 
// console.log(weekFn('2')) 

// function ageClassification(n) {
//       const result = n <= 0 ? null
//     : n <= 24 ? 'Дитинство'
//     : n <= 44 ? 'Молодість'
//     : n <= 65 ? 'Зрілість'
//     : n <= 75 ? 'Старість'
//     : n <= 90 ? 'Довголіття'
//     : n <= 122 ? 'Рекорд'
//     : null ;
//     return result

// }



// console.log('    -1 :', ageClassification(-1)) // -1 : null
// console.log('     0 :', ageClassification(0)) // 0 : null
// console.log('     1 :', ageClassification(1)) // 1 : Дитинство
// console.log('    24 :', ageClassification(24)) // 24 : Дитинство
// console.log(' 24.01 :', ageClassification(24.01)) // 24.01 : Молодість
// console.log('    44 :', ageClassification(44)) // 44 : Молодість
// console.log(' 44.01 :', ageClassification(44.01)) // 44.01 : Зрілість
// console.log('    65 :', ageClassification(65)) // 65 : Зрілість
// console.log('  65.1 :', ageClassification(65.1)) // 65.1 : Старість
// console.log('    75 :', ageClassification(75)) // 75 : Старість
// console.log(' 75.01 :', ageClassification(75.01)) // 75.01 : Довголіття
// console.log('    90 :', ageClassification(90)) // 90 : Довголіття
// console.log(' 90.01 :', ageClassification(90.01)) // 90.01 : Рекорд
// console.log('   122 :', ageClassification(122)) // 122 : Рекорд
// console.log('122.01 :', ageClassification(122.01)) // 122.01 : null
// console.log('   150 :', ageClassification(150)) // 150 : null

//  console.log('    -1 :', ageClassification(-1) === null); // -1 : null
//  console.log('     0 :', ageClassification(0) === null) // 0 : null
//  console.log('     1 :', ageClassification(1) === 'Дитинство'); // 1 : Дитинство
//  console.log('    24 :', ageClassification(24) === 'Дитинство'); // 24 : Дитинство
//  console.log(' 24.01 :', ageClassification(24.01) === 'Молодість'); // 24.01 : Молодість
//  console.log('    44 :', ageClassification(44) === 'Молодість'); // 44 : Молодість
//  console.log(' 44.01 :', ageClassification(44.01) === 'Зрілість'); // 44.01 : Зрілість
//  console.log('    65 :', ageClassification(65) === 'Зрілість'); // 65 : Зрілість
//  console.log('  65.1 :', ageClassification(65.1) === 'Старість'); // 65.1 : Старість
//  console.log('    75 :', ageClassification(75) === 'Старість'); // 75 : Старість
//  console.log(' 75.01 :', ageClassification(75.01) === 'Довголіття'); // 75.01 : Довголіття
//  console.log('    90 :', ageClassification(90) === 'Довголіття'); // 90 : Довголіття
//  console.log(' 90.01 :', ageClassification(90.01) === 'Рекорд'); // 90.01 : Рекорд
//  console.log('   122 :', ageClassification(122) === 'Рекорд'); // 122 : Рекорд
//  console.log('122.01 :', ageClassification(122.01) === null); // 122.01 : null
//  console.log('   150 :', ageClassification(150) === null); // 150 : null

// function oddFn(n) {
//     let result = [];
//     let  i = 1;
//     while (i <=n) {
//             result.push(i);
//             i += 2;
//         }
//        return result; 
//     }
    
// console.log(oddFn(10)) 
// console.log(oddFn(15)) 
// console.log(oddFn(20)) 


// function mainFunc(a, b, cb) { 

// if (typeof cb !== "function") return false;
// return cb(a,b);
// }
// function cbRandom(a,b){
//     return Math.floor(Math.random() * (b - a + 1)) + a;
// }

// function cbPow(a, b) {
//     return Math.pow (a, b);
// }
// function cbAdd(a, b) {
//     return a + b;
// }



// console.log(mainFunc(2, 5, cbRandom)) 
// console.log(mainFunc(2, 5, cbPow)) 
// console.log(mainFunc(2, 5, cbAdd)) 
// console.log(mainFunc(2, 5, 'not a func')) 








