let product=[
{id:1,name:"milk",price:50},
{id:2,name:"bread",price:100},
{id:3,name:"apple",price:200},
{id:4,name:"ice-cream",price:250}
]

let sum=0
let sum1=0
for(let i=0; i<product.length; i++)
{
    sum=sum+product[i].price;
    sum1=sum1+product[i].price/10;
}
console.log(sum)
console.log(sum1)


