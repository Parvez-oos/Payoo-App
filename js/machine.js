// machine --> input value

function getValueFromInput(id) {
    const input = document.getElementById(id);
    return input.value;
    
}

function getInnerText(id) {
    const element = document.getElementById(id);
    return element.innerText;
} 

function showSection(sectionId) {
    // ১. প্রথমে সবগুলোর সেকশনের একটি তালিকা (Array) তৈরি করুন
    const allSections = [
        'addmoney',
        'sendmoney', 
        'getbonus', 
        'paybill', 
        'cashout', 
        'transactions',
        'latest-payment' // Latest Payment সেকশনটির জন্য একটি আইডি ব্যবহার করলে ভালো হবে
    ];

    // ২. লুপ চালিয়ে প্রতিটি সেকশনে 'hidden' ক্লাস যুক্ত করুন (সব লুকিয়ে ফেলুন)
    for (let i = 0; i < allSections.length; i++) {
        let section = document.getElementById(allSections[i]);
        if (section) {
            section.classList.add('hidden');
        }
    }

    // ৩. শুধুমাত্র যে বাটনে ক্লিক করা হয়েছে, সেই সেকশন থেকে 'hidden' ক্লাসটি মুছে ফেলুন (এটি দেখান)
    let activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.classList.remove('hidden');
    }
}

function getStoredBalance() {
    return parseFloat(document.getElementById("balance-amount").innerText);
}

function setStoredBalance(newBalance) {
    document.getElementById("balance-amount").innerText = newBalance.toFixed(2);
}