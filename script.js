var text = document.getElementById("num")
var pass = document.getElementById("num1")
var para = document.getElementById("para")


function Login(){

    var textvalue = text.value
    var passvalue = Number(pass.value)
    
    
    if(textvalue == "login" && passvalue == 1234){
 
           
            para.style.color="green" 
            para.textContent="Login successfull"
    }
    else{
         para.style.color="red"
          para.textContent="Invalid username or password!"
    }
}