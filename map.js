//MAP function

// let num = [2,3,5,6,7,4,3]

// let newarr = num.map((e)=>{
//     return e*2
// })

// console.log(newarr);


//FILTER function

// let num = [3,4,9,5,5,6]

// let newarr= num.filter((e)=>{
//     return e>3 && e%2==0
// })
// console.log(newarr);


//REDUCE function

// let show = document.querySelector('#name')
// let arr = [1,2,3,4,5]
// let arr2 = []

// for (let i = arr.length - 1; i >=0; i--){
//   arr2.push(arr[i])

// }
// console.log(arr);

// show.innerHTML = ` ${arr} and ${arr2}`



// by map function

// let arr = [10,20,30,40,50]


// let rev=arr.filter((e)=> e>20)
// console.log(rev);



num = [10,20,30,40,50]
// let arr = num.filter((e)=> e>=30 && e%2==0)
// let arr = num.reduce((acc,value)=> acc+value,0)

// or we can also write like

let  arr = num.reduce((acc,value)=>{
    return acc*value
},1);

console.log(arr);
