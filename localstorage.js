let setdata= ()=>{

    let name = 'abhi'
    localStorage.setItem("name", name)
    localStorage.setItem("age", 26)
    
    
    location.reload()
}

let show = document.querySelector('#okk') 
show.innerHTML = localStorage.getItem("name")

let remdata= ()=>{
    localStorage.removeItem("name")
    location.reload()
}

