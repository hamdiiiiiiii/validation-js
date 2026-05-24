function validateData() {
    var username = document.getElementById("username").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");

    result.setAttribute("class","alert alert-danger text-center");

    if(username =="" && email =="" && pass =="" && confirm ==""){
        result.innerHTML=" Please fill in all the fields";
        return false;
    }
    else if(username.length < 3 || username.length > 15){ 
        result.innerHTML=" enter between 3 and 15 characters";
        return false;
    }
    else if(email.indexOf("@",1)==-1 || email.indexOf(".com")==-1){
        result.innerHTML=" enter a valid email";
        return false;
    }
    else if(pass==""){
        result.innerHTML=" enter a password";
        return false;
    }
    else if(pass.length < 8){    
        result.innerHTML=" password must be at least 8 characters long";
        return false;
    }
    else if(pass!=confirm){
        result.innerHTML=" passwords do not match";
        return false;
    }

}
