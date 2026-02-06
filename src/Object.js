let person={}
console.log(person,typeof(person))

let p={
name:"Ajay",
age:23,
branch:"cs",
}
//console.log(p,typeof(p))
console.log(p.name)
console.log(p['age'])
console.log(p[1]) //no indexing
console.log(p.name.length)
console.log(p.branch.length)



//complex object
let p1={
age1:23,
branch1:"cs",
name1: //name1 is attribute of p1 & name1 is object
    {
        fname:"ajay",
        lname:"kumar" //these two are attributes of name1
    }
}

//console.log(p1.name1)
//console.log(p1.name1.fname)
//console.log(p1.age1)

delete p1.branch1
console.log(p1)
