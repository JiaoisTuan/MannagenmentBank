class ATM{
    constructor(){
        this.atmId = null
    }
    withdrawMoney(bankaccount,amount){
        bankaccount.withdraw(amount);
    }
    depositMoney(bankaccount,amount){
        bankaccount.deposit(amount);
    }
}