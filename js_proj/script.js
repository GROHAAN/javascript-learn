
let signup = ()=>{
    let Name = document.querySelector('#username').value.trim()
    let Num = document.querySelector('#pnum').value.trim()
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
    if(Num ==""){
        Errnum.innerHTML="Please Enter a Num"
        Errnum.style.color = "red"
        return false
    }
    if(Email ==""){
        Erremail.innerHTML="Please Enter a email address."
        Erremail.style.color = "red"
        return false
    }
    if(Pass ==""){
        Errpass.innerHTML="Please Enter a Password "
        Errpass.style.color = "red"
        return false
    }
    if(Cpass ==""){
        Errcpass.innerHTML="Please Enter a confirm password"
        Errcpass.style.color = "red"
        return false
    }

    if(Cpass != Pass){
        Errcpass.innerHTML = "please enter same password"
        Errcpass.style.color ="red"
        return false
    }

    if(Num.length != 10){
        Errnum.innerHTML = "please enter valid number"
        Errnum.style.color ="red"
    }

    if (isNaN(Num)){
        Errnum.innerHTML = "Please Enter number only"
        Errnum.style.color ="red"
        return false
    }

    if(!(Email.includes("@") && Email.includes(".com"))){
        Erremail.innerHTML= "please enter valid email"
        Erremail.style.color ="red"
        return false
    }


    if(!(Pass.match(/[1234567890]/) && 
        Pass.match(/[!@#$%^&*()]/) && 
        Pass.match(/[A-Z]/) && 
        Pass.match(/[a-z]/)))
        
        Errpass.innerHTML= "please enter a strong password"
        
    


}