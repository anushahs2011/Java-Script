let array=[1,4,2,7,5,8]
let r=array.filter(n=>n%2==0)
     .map(n=>n*2)
     .reduce((a,b)=>a+b)
     console.log(r)
     //.forEach(n=>console.log(n))//

let array1=[1,3,2,5,8,4]
let r1=array1.filter(m=>m%2==0).map(m=>m*2).reduce((x,y)=>x+y)
console.log(r1)

