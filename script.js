// logIn button functionality


document.getElementById('log-in').addEventListener('click',
    function(event){
        event.preventDefault()
        console.log("login clicked")
        const mobileNumber = '01751799866';
        const pin = '1234';
        const inputNumber = document.getElementById('input-name').value;
        console.log(inputNumber);
        const Pin = document.getElementById('input-pin').value;
        console.log(Pin)

        if( inputNumber === mobileNumber && Pin === pin){
            window.location.href = './main.html'
        }
        else{
            alert('Invalid credentials')
        }
    }
)