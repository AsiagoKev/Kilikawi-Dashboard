async function login(){

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const response = await fetch(
        "http://localhost:3000/api/login",
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({email,password})
        }
    );

    const result = await response.json();

    if(result.success){
        window.location.href="dashboard.html";
    }else{
        alert("Invalid credentials");
    }
}