// if(this === window){
//     console.log("it is true");
// }

// let name ="50";
// console.log(typeof name);
// let num = Number(name);
// console.log(typeof num);

// // let age=Number(prompt("Enter Your Age"));
// // let res = age > 18?"adult":"not an adult";
// // console.log(res);

// for(let i = 0;i<=10;i++){
//     if(i==5){

//         break;
//     }
//     console.log("Swamayea Saranam Ayyapa.....");

// }

// var i = 10;
// while(i>=1){
//     console.log(i);
//     i=i-1;
// }

// let z = 10;
// do{
//     console.log(z);
//     z=z-1;
// }while(z<=1);

// let num = Number(prompt("Guess  Number"));

// let rand = Math.ceil(Math.random()*10);
// if(num == rand){
//     console.log("you won the game");
// }
// else{
//     console.log("yu won't the game");
// }
// console.log(rand);
// //if(num === 250)

// function fun(num1=100,num2){
//     return num1+num2;
    
// }
// let res=fun(undefined,20);
// console.log(res);
// let but = document.querySelector(".vamsi");
// let mode="white";
// but.addeventlistener("click",()=>{
//     if(mode === "white"){
//         mode="black";
//         document.querySelector("body").style.backgrounColor="Black";
//     }
//     else{
//         mode ==="black"
//         {
//             mode="white";
//             document.querySelector("body").style.backgroundColor="white";
//         }
//     }
// })

//  var car={
//     carName:"Hyundai",
//     carModel:"Creta",
//     carPrice:2500000,
//     carFun:function(){
//         console.log(`car name:${this.carName} carmodel:${this.carModel} car Price:${this.carPrice}`);
//     }
// }
// car.carFun();
// console.log(car.carModel);

// class Car{
//     constructor(n,a,s){
//         this.name=n;
// //         this.age=a;
// //         this.sex=s;
// //     }
// //     collegein(){
// //         console.log(`${this.name} is at indise the college`);
// //     }



// // }
// // let res = new Car();
// // res.collegein();

// class Human{
//     constructor(n,a,g){
//         this.name=n;
//         this.age=a;
//         this.gender=g;
//     }
//     Details(){
//         console.log(`name is:${this.name} and age is:${this.age} gender is:${this.gender} it is from parent class`);
//     }
// }
// class Employee extends Human{
    
//         constructor(n,a,g,s,p,c){
//             super(n,a,g)
//             this.position=p;
//             this.salary=s;
//             this.company=c;
//         }
//         employeeDetails(){
//             console.log(`this is:${this.name}\n age is:${this.age}\n gender is:${this.gender}\n position is:${this.position}\n salary is:${this.salary}\n company name is:${this.company}`);
//         }
//         Details(){
            
//             console.log(`name is:${this.name} and age is:${this.age} gender is:${this.gender} it is from child class`);
//         }
// }
//  var res =new Employee("vamsi",25,"male","developer",25000,"giantpanda media");
//  res.Details();
//  res.employeeDetails();

// let num = 10;
// console.log(typeof num);

// let number = num.toString();
// console.log(typeof number);

// let nu = Number(number);
// console.log(typeof nu);

// let nums = "105ss";
// console.log(typeof nums);

// let num1 = parseInt(nums);
// console.log(num1);
// console.log(typeof num1);

// let str ="12"-10;
// console.log(str);
// console.log(typeof str);

// let str1 = +"12"+11;
// console.log(str1);
// console.log(typeof str1);

// let num = (num1,num2)=>num1*num2;

// let x = 10;
// function add(){
//     var y = 200;
//     console.log(`inside y:`,y);
//     console.log(`inside x:`,x);
// }
// add();
// console.log(`outside x:`,x);
// console.log(`outside y:`,y);


// let x = 10;
// {
//     var y = 20;
// }
// function add(){
//     console.log(y);
// }
// add();
//let arr=new Array(10,20,30,40);
// arr.forEach(function(ele){
//     console.log(ele);
// })
// arr.forEach((ele,index,array)=>{
//     console.log(ele);
//     console.log(index);
//     console.log(array);
// })

// let x = confirm("if you want to delete the account");
// if(x){
//     console.log("your account deleted sucessfully");
// }
// else{
//     console.log("your account not deleted ");
// }
// let x=setTimeout(function(name){
//     {
//         console.log(`${name}your details fetched`);
//     }
// },3000,"vamsi");
// clearTimeout(x);

// console.log(x);
let x = setInterval((name)=>{
    let load=0;
    alert("function is loaded");
    load=load+1;
    console.log(load);
},3000,"satya");
console.log(x);
