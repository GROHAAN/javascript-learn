
let formvalidate= ()=>{
    let Name = document.querySelector('#name').value.trim()
    let Num = document.querySelector('#number').value.trim()
    let Email = document.querySelector('#email').value.trim()
    let Pass = document.querySelector('#pass').value.trim()
    let Cpass = document.querySelector('#cpass').value.trim()

    let Errname = document.querySelector('#errname')
    let Errnum = document.querySelector('#errnumber')
    let Erremail = document.querySelector('#erremail')
    let Errpass = document.querySelector('#errpass')
    let Errcpass = document.querySelector('#errcpass')

    if(Name ==""){
        Errname.innerHTML="Please Enter a Name"
        Errname.style.color = "red"
        return false
    }
    else if(Num ==""){
        Errnum.innerHTML="Please Enter a Num"
        Errnum.style.color = "red"
        return false
    }
    else if(Email ==""){
        Erremail.innerHTML="Please Enter a email address."
        Erremail.style.color = "red"
        return false
    }
    else if(Pass ==""){
        Errpass.innerHTML="Please Enter a Password "
        Errpass.style.color = "red"
        return false
    }
    else if(Cpass ==""){
        Errcpass.innerHTML="Please Enter a confirm password"
        Errcpass.style.color = "red"
        return false
    }

    if(Num.length != 10){
        Errnum.innerHTML = "please enter valid number"
    }

    else if (isNaN(Num)){
        Errnum.innerHTML = "Please Enter number only"
        return false
    }

    if(!(Email.includes("@") && Email.includes(".com"))){
        Erremail.innerHTML= "please enter valid email"
        return false
    }


    if(Pass.match(/[1234567890]/ && 
        Pass.match(/[!@#$%^&*()]/) && 
        pass.match(/[A-Z]/) && 
        pass.match(/[a-z]/)))
        
        Errpass.innerHTML= "please enter a strong password"
        
    if(cpass != pass){
        Errcpass.innerHTML = "please enter same password"
        return false
    }


}