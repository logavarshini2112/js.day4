
let a= prompt("PERSONAL DETAILS:\nENTER YOUR NAME:\n");
let b= prompt("ENTER YOUR BIRTH YEAR:\n ");
let c= prompt("ENTER YOUR CITY NAME:\n");
 let B=Number(b)
let age=2025-B;
if(age>18){
    alert("HELLO,"+a+"WELCOME");
}
else{
    alert("HELLO,GUEST!WELCOME");
}
let n1=Number(prompt("Enter the first number\n"));
let n2=Number(prompt("Enter the second number\n"));
let select=prompt("select the operator:\n+\n-\n*\n/");
let result;
switch(select){
    case "+":
    result=n1+n2;
    break;

    case "-":
    result=n1-n2;
    break;

    case "*":
    result=n1*n2;
    break;

    case "/":
    result=n1/n2;
    break;
}
 // JSON object
  let jsonString = '{"name":"Logavarshini","age":17,"isStudent":true}';
  
  let personObj = JSON.parse(jsonString);
  console.log(personObj.name); //logavarshini

 let person = {
  "name":"Logavarshini",
  "age":"17",
  "isStudent":true,
  "address":{
  "city":"kochi",
  "country":"India"
   }
 };
  console.log(person.name);
  console.log(person.address.city);

  let jsonText = JSON.stringify(person);
  console.log(jsonText);
   
 alert("result:" +result)
 // let quotes=("Opportunities don't happen,you create them.");
 // let quotes1=("It always seems impossible until it is Done");
 // let quote =quotes[Math.floor(Math.random()*quotes.length)];//
  let quotes = [
  "Opportunities don't happen, you create them.",
  "It always seems impossible until it is done."
];

let quote = quotes[Math.floor(Math.random() * quotes.length)];
console.log("Quote of the day: " + quote);
alert("Quote of the day: " + quote);



