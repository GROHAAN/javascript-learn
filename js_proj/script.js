let signup=()=>{
    let Name=document.querySelector('#username').value.trim()
    let Pnum =document.querySelector('#pnum').value.trim()
    let Email=document.querySelector('#email').value.trim()
    let Pass=document.querySelector('#pass').value.trim()
    let Cpass=document.querySelector('#cpass').value.trim()

    let Errname=document.querySelector('#errname')
    let Errnumber=document.querySelector('#errpnum')
    let Erremail=document.querySelector('#erremail')
    let Errpass=document.querySelector('#errpass')
    let Errcpass=document.querySelector('#errcpass')


    if (Name==""){
        Errname.innerHTML="Please Enter Your Name!"
        Errname.style.color='red'
        return false
    }
    if (Pnum==""){
        Errnumber.innerHTML="Please Enter a Valid Number"
        Errnumber.style.color='red'
        return false
    }
    if (Pnum.length!=10){
        Errnumber.innerHTML="please enter 10 digits valid number"
        return false
    }
    else if(isNaN(Pnum)){
        Errnumber.innerHTML="please enter  number"
        return false

    }
    if (!(Email.includes("@") && Email.includes('.com'))){
        Erremail.innerHTML="Email do"
        Erremail.style.color='red'
        return false
    }
    if (!(Pass.match(/[1234567890]/)&&
        Pass.match(/[!@#$^&*]/)&&
        Pass.match(/[a-z]/)&&
        Pass.match(/[A-Z]/)))
        // Pass.match(/[]/)
        {

            Errpass.innerHTML="please enter strong password"
            Errpass.style.color='red'
            return false
        }


    if(Cpass != Pass){
        Errpass.innerHTML="please enter same password"
        Errpass.style.color='red'
        return false
    }


    localStorage.setItem("name",Name)
    localStorage.setItem("number",Pnum)
    localStorage.setItem("email",Email)
    localStorage.setItem("password",Pass)
    location.href="login.html"
    return false
}

// console.log(localStorage.getItem("email"));
// console.log(localStorage.getItem("password"));



let login =()=>{

    let LoginEmail=document.querySelector("#loginemail").value
    let LoginPass=document.querySelector("#loginpassword").value

    let LocalEmail=localStorage.getItem("email")
    let LocalPass=localStorage.getItem("password")

    if (LocalEmail==LoginEmail && LocalPass==LoginPass){
        location.href="home.html"
        return false
        
    }
    else{
        alert("Invalid Credentials please try again!!!")
        return false
    }


}

let fetchdata = async()=>{

    let api = 'https://jsonplaceholder.typicode.com/posts'

    let res = await fetch(api,{method: "GET"})
    let data = await res.json()

    console.log(data);

    let show = document.querySelector('#showdata')

    data.map((e)=>{
        show.innerHTML += `
        <tr> 
        <td> ${e.id}</td>
        <td> ${e.title}</td>
        <td> ${e.body}</td>
        </tr>
        `

    })

}
fetchdata()