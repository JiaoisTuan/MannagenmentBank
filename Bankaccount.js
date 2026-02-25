class Bankaccount {
    constructor(accountNumber,owner,balance) {
        this.accountNumber = accountNumber;
        this.owner = owner;
        this.balance = balance;
        this.status =  "active";
    }
    deposit(amount){
        if(this.status==="active"){
            this.balance += amount;
            console.log(" Thông báo biến động số dư đã thay đổi " + this.balance)
        }else{
            console.log("Tài khoản đang bị khóa")
        }
    }
    withdraw(amount){
   if(this.status==="active"&& this.balance>=amount){
       this.balance -= amount;
       console.log("Quý khách đã rút tiền thành công số dư hiên tại là " + this.balance);
   }else{
       console.log("Rút tiền không thành công do tài khoản quý khách bị khóa")
   }
    }
    lockAccount(){
        this.status="locked"
    }
    unlockAccount(){
        this.status="active"
    }
}