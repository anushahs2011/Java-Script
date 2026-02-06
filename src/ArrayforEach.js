let array=[1,6,2,4,8,3]
function demo(n)
{
    console.log(n)
}
array.forEach(demo)

//function expression
let array3=[1,5,2,7,5]
let demo3=function(k)
{
    console.log(k)
}
demo3(array3)


//Arrow function
let array1=[1,4,2,6,8,9]
let demo1=m => console.log(m)
array1.forEach(demo1)

//forEach
let array2=[1,8,2,5,3,7]
array2.forEach(l => console.log(l))