// Login Button
document.getElementById("login-btn"). addEventListener("click",function (e){
    e.preventDefault()
    const number = 01859662922
    const pin = 1234
    const numberValue = document.getElementById("cell").value
    const numberValueConverted = parseInt
    (numberValue)

    const pinValue = document.getElementById("pin").value
    const pinValueConverted = parseInt
    (pinValue)

    
    if(numberValueConverted === number &&
        pinValueConverted === pin
    ){
        window.location.href="./main.html"
    }
    else{
        alert("invled Number")
    }

})