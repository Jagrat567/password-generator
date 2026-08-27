const passLen = document.querySelector(".pass_len");
const resultShow = document.querySelector(".resultShow")

const upperCase = document.getElementById("upper-case");
const lowerCase = document.getElementById("lower-case");
const numbers = document.getElementById("numbers");
const special_char = document.getElementById("special_char");
let passLenvalue = 10 ;

const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const abc = "abcdefghijklmnopqrstuvwxyz"
const integers = "0123456789"
const specialChar = "!@#$%^&*"


let lcValue = false;
let ucValue = false;
let scValue = false;
let numValue = false;

let warning = document.querySelector(".warning")

const copyBtn = document.querySelector(".copyBtn")

function generatePassword(length) {
    // let finalList = ABC + abc + integers + specialChar;
    let finalList = '';

    if (lcValue) {
        finalList = finalList + abc;
    }
    if (ucValue) {
        finalList = finalList + ABC;
    }
    if (scValue) {
        finalList = finalList + specialChar;
    }
    if (numValue) {
        finalList = finalList + integers;
    }

    console.log(finalList)

    if(finalList){
        let result = '';
        for (let index = 0; index < length; index++) {
            const randomIndex = Math.floor(Math.random() * finalList.length);
            // console.log(randomIndex)
            // console.log(finalList[randomIndex])
            result = result + finalList[randomIndex];
            // console.log(result)
        }
        resultShow.value = result
    }
    else{
        resultShow.value = '';
        warning.innerHTML = "Select at least one option"
        setTimeout(() => {
            warning.innerHTML = ''
        }, 2000);
    }
}

function main() {
    passLen.addEventListener('change',(e)=>{
        // console.log(e.target.value);
        let passLentemp = parseInt(e.target.value);
        if (passLentemp<21 && passLentemp>1) {
            if(Number.isInteger(passLentemp)){
                passLenvalue = parseInt(e.target.value);
                generatePassword(passLenvalue)
            }
        } else {
            warning.innerHTML = "Enter a valid password length"
            setTimeout(() => {
                warning.innerHTML = ''
            }, 3000);
        }
    })
    lowerCase.addEventListener('click',(e)=>{
        // console.log(e.target.checked);
        lcValue = e.target.checked 
        // console.log(lcValue)
        generatePassword(passLenvalue)

    })
    upperCase.addEventListener('click',(e)=>{
        ucValue = e.target.checked 
        // console.log(e.target.checked);
        // console.log(ucValue)
        generatePassword(passLenvalue)

    })
    numbers.addEventListener('click',(e)=>{
        numValue = e.target.checked 
        // console.log(e.target.checked);
        // console.log(numValue)
        generatePassword(passLenvalue)

    })
    special_char.addEventListener('click',(e)=>{
        scValue = e.target.checked 
        // console.log(e.target.checked);
        // console.log(scValue)
        generatePassword(passLenvalue)

    })
    copyBtn.addEventListener('click',()=>{
        navigator.clipboard.writeText(resultShow.value)
        copyBtn.innerHTML = 'Copied';
        setTimeout(() => {
            copyBtn.innerHTML = 'Copy';
        }, 2000);
    })

}

main()