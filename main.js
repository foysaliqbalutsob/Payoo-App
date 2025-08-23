const validPin = 1234;


document.getElementById("btn-add-money").addEventListener("click", 
    
    
    
    function (event){
        event.preventDefault();
        const bank = document.getElementById('bank').value;
        const accountNumber = document.getElementById('account-number').value;
        const addAmount = parseInt(document.getElementById("add-amount").value);
        const pin = parseInt(document.getElementById('pin').value);


        if(accountNumber.length<11){
            alert("please provide a valid account number");
            return;
        }

        if(validPin !== pin){
            alert("please provide a valid pin");
            return;
        }



        

        const availableBalance = parseInt(document.getElementById('available-balance').innerText);
        console.log(availableBalance)
        const totalAmount = availableBalance + addAmount;
        document.getElementById('available-balance').innerText = totalAmount; 
        
        document.getElementById('add-amount').value = '';
        document.getElementById('account-number').value = '';
        document.getElementById('pin').value = '';
        document.getElementById('bank').selectedIndex = 0;



});


// toggling

document.getElementById("add-money-btn").addEventListener("click", function(){

    document.getElementById("cash-out-form").style.display = "none";
    document.getElementById("add-money-form").style.display = "block";
    document.getElementById('transfer-form').style.display = 'none';

    

});



document.getElementById("cash-out-btn").addEventListener("click", function(){

    document.getElementById('add-money-form').style.display = 'none';
    document.getElementById('cash-out-form').style.display = 'block';
    document.getElementById('transfer-form').style.display = 'none';
    document.getElementById('Transaction History').style.display = 'none';
});

document.getElementById("Transfer-btn").addEventListener("click", function(){

    document.getElementById("cash-out-form").style.display = "none";
    document.getElementById("add-money-form").style.display = "none";
    document.getElementById('transfer-form').style.display = 'block';
    document.getElementById('Transaction History').style.display = 'none'

    

});




document.getElementById("card-section").addEventListener("click", function(){
    document.getElementById("latest-payment").style.display = 'none';

});


document.getElementById("get-bonus-btn").addEventListener("click", function(){
    document.getElementById("cash-out-form").style.display = "none";
    document.getElementById("add-money-form").style.display = "none";
    document.getElementById('transfer-form').style.display = 'none';
    document.getElementById('bonus-form').style.display = 'block';
    document.getElementById('Transaction History').style.display = 'none'

    

});


document.getElementById("pay-bill-btn").addEventListener("click", function(){
    document.getElementById("cash-out-form").style.display = "none";
    document.getElementById("add-money-form").style.display = "none";
    document.getElementById('transfer-form').style.display = 'none';
    document.getElementById('bonus-form').style.display = 'none';
    document.getElementById('paybill-form').style.display = 'block';
    document.getElementById('Transaction History').style.display = 'none';

});

document.getElementById("Transactions-btn").addEventListener("click", function(){
    document.getElementById('Transaction History').style.display = 'block';
    document.getElementById('latest-payment').style.display = 'none';
    document.getElementById("cash-out-form").style.display = "none";
    document.getElementById("add-money-form").style.display = "none";
    document.getElementById('transfer-form').style.display = 'none';
    document.getElementById('bonus-form').style.display = 'none';
    document.getElementById('paybill-form').style.display = 'none';
});








// end toggling




// validation check


document.getElementById('withdraw-btn').addEventListener('click', function(event){
    event.preventDefault();
        const addAmount = parseInt(document.getElementById("cash-out-add-amount").value);
        const providePin = parseInt(document.getElementById('cash-out-pin').value);
        const agentNumber = document.getElementById('cash-account-number').value;
       
        console.log(addAmount,providePin, agentNumber);

        if(agentNumber < 11){
            alert('please provide a valid number');
            return;
        }
       if(validPin !== providePin){
            alert("please provide a valid pin");
            return;
        }

        const availableBalance = parseInt(document.getElementById('available-balance').innerText);
        console.log(availableBalance);


        const totalAmount = availableBalance - addAmount;
        document.getElementById('available-balance').innerText = totalAmount; 
        
        document.getElementById('cash-out-add-amount').value = '';
        document.getElementById('cash-account-number').value = '';
        document.getElementById('cash-out-pin').value = '';
        



        
});

document.getElementById("send-btn").addEventListener('click',
    function(event){
        event.preventDefault();
        const transferNumber = document.getElementById('transfer-account-number').value;
        const transferAmount = parseInt(document.getElementById("transfer-amount").value);
        
        const transferPin = parseInt(document.getElementById('transfer-pin').value); 
        if (transferNumber.length < 11){
            alert('please provide a valid number');
            return;
        }   
        if(transferPin !== validPin){
            alert("please provide a valid pin");
            return;
        }

        const availableBalance = parseInt(document.getElementById('available-balance').innerText);
        if (availableBalance < transferAmount) {
            alert("Insufficient balance");
            return;
        }

        const totalAmount = availableBalance - transferAmount;
        document.getElementById('available-balance').innerText = totalAmount;


        console.log(transferAmount,transferNumber,transferPin);

        document.getElementById('transfer-account-number').value = '';
        document.getElementById('transfer-amount').value = '';
        document.getElementById('transfer-pin').value = '';
    }
);

document.getElementById('paybill-btn').addEventListener('click',
    function (event){
        event.preventDefault();
        const billerAccountNumber = document.getElementById('biller-account-number').value;
        const amountToPay  = parseInt(document.getElementById('Amount-to-Pay').value);
        const payBillPinNumber = parseInt(document.getElementById('paybill-Pin-Number').value);

        if(payBillPinNumber.length < 11){
            alert('please provide a valid biller Id');
            return ;
        }
        if(payBillPinNumber !== validPin){
            alert('Invalid Password');
            return;
        }

        const availableBalance = parseInt(document.getElementById('available-balance').innerText);
        
        const totalAmount = availableBalance - amountToPay;
        document.getElementById('available-balance').innerText = totalAmount;

        console.log("clicked",billerAccountNumber, amountToPay);

        document.getElementById('biller-account-number').value = '';
        document.getElementById('Amount-to-Pay').value = '';
        document.getElementById('paybill-Pin-Number').value = '';
        document.getElementById('pay-bill').selectedIndex = 0;

    }
);

