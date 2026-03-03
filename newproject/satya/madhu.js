//let x =[1930,1999,1998,1947,1963,2025];

// let newarr = x.reduce(function(accum,ele){
//     if(accum > ele){
//         return ele;
//     }
//     else{
//         return accum;
//     }
// },x[0]);
// console.log(newarr);
// let xx= x.filter((ele)=>{
//     let res = 2025;
//     let newage = res-ele;
//     console.log(newage);
//     if(newage >=30){
//         return newage;
//     }
// })
//console.log(xx);
// let xx=x.map(agecheck);
// function agecheck(ele,index,array){
//     let prsntyear=2025;
//     let now = prsntyear-ele;
//     return now;
// }

// let newm = x.map(function(ele){
//     let prsnt = 2025;
//     let total = prsnt-ele;
//     return total;
// })
// console.log(newm);

// let names = ["vamsi","satya","madhu","venky"];
// let arr=names.find(function(name,){
//     let namess = name.toUpperCase();
//     return namess.endsWith("V");
//     //console.log(name);
//     // console.log(idx);
//     // console.log(array);
// })
// console.log(arr);

// let fliname = ["vamsi","Satya","madhu","venky"];

// let neww = fliname.filter((nam)=>{
//     let capnam = nam.toUpperCase();
//     return capnam.startsWith("V");
// })
// console.log(neww);

// let red =[10,20,30,40,50];
// let sum = red.reduce((accum,num)=>{

//     return accum+num;
// })
// console.log(sum);
// let name="vamsi";

// let nam = name.split("").reverse();
// let str =nam.join();
// console.log(typeof str);

// console.log(str);
//write a program to remove duplicate values in a given array

// let arr = [10,20,10,30,40,10,50,60,20];
// let dup =arr.reduce((accum,curr,idx)=>{
//    if(!accum.includes(curr)) {
//         accum.push(curr);
//    }
//    return accum;
// },[]);

// console.log(dup);

// let arr1=new Array("chicken","mutton","panner");
// let newst=arr1.join(" - ");
// console.log(newst);
// let arr = new Array(10,20,30,40,50);
// let sarr=arr.join();
// console.log(sarr);

// let arr2=arr1.concat(arr);
// console.log(arr2);
// arr1.slice(1,2);
// arr.splice(1,3,100,200);
// console.log(arr);

// let arr=[10,20,30,40,50,60,10];
// arr.sort();
// arr.reverse();
// //arr.sort();
// console.log(arr);

//let name="javascript";

//console.log(name.substr(2,5));
// console.log(name.slice(-10,-1));


// function add(a,b){
//     return a+b;
// }
// function div(a,b){
//     return a/b;
// }
// function calc(a,num1,num2){
//     return a(num1,num2);
// }
// let res1=calc(div,10,2);
// console.log(res1);
// let res=add(20,20);
// console.log(res);

// function def(a){
//     a();
// }
// def(()=>{
//     console.log("this is my callback function");
// })

// function square(num){
//     return num*num;
// }
// function cube(num){
//     return num*num*num;
// }

// let arr=[10,20,30,40,50];

// function calc(arr,operation){
//     let emprtyarr=[];
//     for(let num of arr){
//         let value = operation(num);
//         emprtyarr.push(value);
//     }
//     return emprtyarr;
// }

// let res = calc(arr,square)
// console.table(res);

// let res1=calc(arr,cube);
// console.table(res1);

// let newe = new Date(24*60*60*1000);
// console.log(newe);
// let d1 = new Date('2025-11-02');
// console.log(d1);
// console.log(d1.getTime());
// console.log(d1.getFullYear());
// console.log(d1.getMonth());
// console.log(d1.getDay());
// let x =["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
// console.log(x[d1.getMonth()]);
// let xx=["sun","mon","tue","wed","thu","fri","sat"];
// console.log(xx[d1.getDay()]);
// let d2 =  new Date('11-02-2025');
// console.log(d2);
// d1.setFullYear(2023);
// console.log(d1);
// d1.setMonth(0);
// console.log(d1);
// d1.setDate(30);
// console.log(d1);

// console.log(Math.sign(10));
// console.log(Math.abs(-10));
// console.log(Math.sqrt(16));
// console.log(Math.pow(10,3));

// let x = [10,25,10,23,5,2];
// console.log(Math.min(...x));
// console.log(Math.max(...x));
// console.log(Math.ceil(Math.random()*10));

// let x = [10,20,30,40,50];
// console.log(...x);
// let name="vamsikrishna";
// console.log(...name);
// console.log(typeof name);

// let text = document.querySelector(".new");
// text.innerText="vamsi";

let 