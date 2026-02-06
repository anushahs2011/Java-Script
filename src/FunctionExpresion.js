let a=function(a,b) //function without function name - anonymous
{
    console.log(a+b)
}
a(3,1)

let b=function(c,d)
{
    console.log(c-d)
}
b(3,1)

//Arrow function
let l=(m,n) => console.log(m+n)
l(3,1)

let k=(x,y) => x-y;
let r=k(3,2)
console.log(r) //console.log(k(3,2))


