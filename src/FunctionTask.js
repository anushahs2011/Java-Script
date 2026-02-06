function add()
{
return 2+3;
}
let sum=add()
console.log(sum)

function add1(a,b=2)
{
console.log(`addition is ${a+b}`)
}
b=5
add1(b)

function add2(l,m)
{
let d=l+m
console.log(`add is ${d}`)
}
add2(2,8)

//Subtraction
function sub()
{
return 2-3;
}
let s=sub()
console.log(s)

function sub1(x,y=2)
{
console.log(`subtraction is ${x-y}`)
}
y=5
sub1(y)

//multiplication
function mul()
{
return 2*3;
}
let m=mul()
console.log(m)

function mul1(p,q=2)
{
console.log(`multiplication is ${p*q}`)
}
q=5
mul1(q)

//division
function div()
{
return 2/3;
}
let d=div()
console.log(d)

function div1(m,n=2)
{
console.log(`division is ${m/n}`)
}
n=4
div1(n)





