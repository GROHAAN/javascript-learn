// let abhi = ()=>{
//     let box = document.querySelector("#ab")
//     // name.innerHTML= "My name is Abhishek Gupta"
//     // name.style.color="red"
//     box.style.backgroundColor="yellow"
// }

// let box = document.querySelector("#ab");

// let red = ()=>{
//     box.style.backgroundColor= "red";
// }
// let green = ()=>{
//     box.style.backgroundColor= "green";
// }
// let blue = ()=>{
//     box.style.backgroundColor= "blue";
// }
// let n = document.querySelector("#cd")
// let hidenshow=()=>{
//     if (n.style.display==="none"){
//         n.style.display="block"
//     }
//     else {
//         n.style.display="none"
//     }

// }

// let show= ()=>{
//     n.style.display="block"
// }


// let img = document.querySelector('#image')

// let showimg= ()=>{
//     if(img.style.display==="block"){
//         img.style.display ='none'
//     }
//         else {
//     img.style.display= "block"
//     }
// }


// let show =()=>{
//     let color = document.querySelector("#cname").value
//     let box = document.querySelector('#box')
//     box.style.backgroundColor=color
// }


let cal = ()=>{
    let name = document.querySelector('#name').value
    let head = document.querySelector('field')
    // let num2 = document.querySelector('#sec')

    // let total = Number(num1)+Number(num2)

    if(name != undefined){
        head.innerHTML="empty"
        
    }
    else{
        // head.innerHTML="empty"
        head.innerHTML=name
    }

    
}