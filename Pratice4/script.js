

function table(T){
  for(let i=1; i<=10; i++){
  console.log(`${T} * ${i} = ${T*i}`);
  }
}
// table(Number(prompt("Enter the value")));
let num = Number(prompt("Enter the value"));
table(num);
// table(2)
