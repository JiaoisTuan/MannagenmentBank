let bankaccount=new Bankaccount(368686846,"TUAN",1000);
let atm=new ATM()
atm.depositMoney(bankaccount,500)
atm.withdrawMoney(bankaccount,300)
bankaccount.lockAccount()
atm.withdrawMoney(bankaccount,200)
bankaccount.unlockAccount()
atm.withdrawMoney(bankaccount,200)
