const form = document.getElementById('form');
const Amount = document.getElementById('Amount');
const Term = document.getElementById('Term');
const Interest = document.getElementById('Interest');
const Repayment = document.getElementById('Repayment');
const InterestOnly = document.getElementById('InterestOnly');
const Err = document.querySelectorAll('.err');
const MounthyOutPut = document.getElementById('MounthyOutPut');
const TotalOutPut = document.getElementById('TotalOutPut');
const clearAll = document.getElementById('clearAll');
const EmtyResult = document.querySelector('.emty-Result');
const CompletedResult = document.querySelector('.completed-Result');

function unformat(x) {
    return (x).toString().replace(/,/g, '').trim();
}

function getValues() {
    const P = parseFloat(unformat(Amount.value)); 
    const years = parseFloat(unformat(Term.value)) ; 
    const rate = parseFloat(unformat(Interest.value)); 
    const r = rate / 100 / 12;
    const n = years * 12;
    return { P, r, n };
}


//
function MounthPayment(){
    const {P,r,n} = getValues();
    let M = (P * r) / (1 - Math.pow(1+r,-n)) ;
    return M;
};
//
function TotalPayment() {
    const {P,r,n} = getValues();
    return MounthPayment() * n;
};
// 
function InterestPayment(){
    const {P,r,n} = getValues();
    const monthlyInterest = P * r;
    const totalInterest = monthlyInterest * n;
    return {monthlyInterest, totalInterest};

}
//
function SetError(icon,input,err,msg) {
    err.textContent = msg;
    icon.classList.add('iconActive');
    input.classList.add('inputActive');
};
//
function ClearError() {
    document.querySelectorAll('.icon, .input').forEach(el => el.classList.remove('iconActive', 'inputActive'));
    Err.forEach(err => err.textContent = '');
};
//
function Validation() {
    ClearError();
    const {P, r, n} = getValues();
    let Valid = true;

    // amount
    if (!P) {
        const icon = Amount.closest('.input').querySelector('.icon');
        const input = Amount.closest('.input');
        const err = Amount.closest('.Amount').querySelector('.err');
        SetError(icon, input, err, 'This field is required');
        Valid = false;
    }

    // term
    if (!n) {
        const icon = Term.closest('.input').querySelector('.icon');
        const input = Term.closest('.input');
        const err = Term.closest('.Term').querySelector('.err');
        SetError(icon, input, err, 'This field is required');
        Valid = false;
    }

    // interest
    if (!r) {
        const icon = Interest.closest('.input').querySelector('.icon');
        const input = Interest.closest('.input');
        const err = Interest.closest('.Interest').querySelector('.err');
        SetError(icon, input, err, 'This field is required');
        Valid = false;
    }
    // 
    if(!Repayment.checked && !InterestOnly.checked){
        const payment = document.querySelector('#payment');
        const err = payment.querySelector('.err');
        err.textContent = 'This field is required';
        Valid = false;
    }

    return Valid;
}

//
form.addEventListener('submit', e=>{
    e.preventDefault();
    if(Validation()){
        EmtyResult.classList.add('hidden');
        CompletedResult.classList.add('visible');

        if(Repayment.checked){
            const M = MounthPayment();
            const T = TotalPayment();
            MounthyOutPut.textContent = `£${Number(M.toFixed(2)).toLocaleString()}`;
            TotalOutPut.textContent = `£${Number(T.toFixed(2)).toLocaleString()}`;

        }
        else if(InterestOnly.checked){
            const {P, r, n} = getValues();
            const monthlyInterest = P * r;
            const totalInterest = monthlyInterest * n;
            MounthyOutPut.textContent = `£${Number(monthlyInterest.toFixed(2)).toLocaleString()}`;
            TotalOutPut.textContent = `£${Number(totalInterest.toFixed(2)).toLocaleString()}`;
        }
    }
});

//
function ClearForm() {
    document.querySelectorAll('.icon, .input').forEach(el => el.classList.remove('iconActive', 'inputActive'));
    Err.forEach(err => err.textContent = '');
    [Amount, Term, Interest].forEach(input => input.value = '');
    EmtyResult.classList.toggle('hidden', false);
    CompletedResult.classList.toggle('visible', false);
}

clearAll.addEventListener('click', ()=>{
    ClearForm();
});

// RegExp validation
[Amount, Term, Interest].forEach(input => 
    input.addEventListener('input', e => {
        let value = e.target.value.replace(/,/g, '');    
        value = value.replace(/[^\d.]/g, '');

        if (input.id !== "Interest") {
            value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }

        e.target.value = value;
    }) 
);
