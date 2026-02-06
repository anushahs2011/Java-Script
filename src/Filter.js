let arr=[1,2,3,6,3,8]
function demo(n)
{
    return n%2==0
}
arr.filter(demo)
.forEach(n=>console.log(n))

//Function Expression
let arr1=[1,2,3,6,3,8]
let demo1=function(m)
{
    return m%2==0
}
arr.filter(demo1)
.forEach(function(m)
{
 console.log(m)
}
)

//Arrow function
let arr2=[1,2,3,6,3,8]
arr.filter(l=> l%2==0)
.forEach(l=>console.log(l))

