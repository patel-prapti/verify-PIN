declare var require: any;

const input = require('prompt-sync')();

let pin = 4321;
let balance = 8000;

let userPin = Number(input('Enter ATM PIN: '));

if (userPin === pin) {

    console.log('Welcome to ATM');

    let choice = 0;

    while (choice !== 4) {

        console.log('\n1. Check Balance');
        console.log('2. Withdraw Money');
        console.log('3. Deposit Money');
        console.log('4. Exit');

        choice = Number(input('Choose option: '));

        switch (choice) {

            case 1:
                console.log('Current Balance: ₹' + balance);
                break;

            case 2:
                let withdraw = Number(input('Enter withdraw amount: '));

                if (withdraw <= balance) {
                    balance -= withdraw;
                    console.log('Withdrawal successful');
                    console.log('Remaining Balance: ₹' + balance);
                } else {
                    console.log('Insufficient balance');
                }
                break;

            case 3:
                let deposit = Number(input('Enter deposit amount: '));

                balance += deposit;
                console.log('Deposit successful');
                console.log('Updated Balance: ₹' + balance);
                break;

            case 4:
                console.log('Thank you for using ATM');
                break;

            default:
                console.log('Invalid choice');
        }
    }

} else {
    console.log('Wrong PIN');
}