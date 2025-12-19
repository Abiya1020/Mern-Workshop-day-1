/*let person={
    name: "A",
    age:20

};

console.log(person)
console.log(person.name)*/

//Array

/*let fruits=["Apple","Orange","Grapes"]

console.log(fruits[0])
fruits.push("Kiwi")
console.log(fruits)

console.log(fruits.length)
fruits.unshift("Lemon","Gauava")
console.log(fruits)
fruits.pop();
console.log(fruits)
fruits.shift()
console.log(fruits)*/

//array of objs

/*let cusat=[{name:"ABC", age: 24},
    {name:"DEF",age:21},
    {name:"GHI",age:23},
];
console.log(cusat[2].age)*/

//function to add two numbers

/*function addnum(a,b){
    c=a+b
    console.log(c)
}
addnum(2,3)

//arrow fn
const addition = (a,b) =>{console.log(a+b)}
addition(3,4)

for(i=0;i<5;i++)
{
    console.log(i+2)
}

let num=[22,456,67,88,98,76,55]
for(i=0;i<num.length;i++)
{
    if(num[i]%2!==0)
    {
        console.log(num[i])
    }
}*/

let fruit=["Apple","Orange","Grapes","Guava","Watermelon"]
let newArray=[]
fruit.map((item, index)=>{
    console.log(item)
    newArray.push(index+1)
})
console.log(newArray)