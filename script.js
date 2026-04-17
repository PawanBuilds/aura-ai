const toggle = document.getElementById('pricing-toggle');
const priceStarter = document.getElementById('price-starter');
const pricePro = document.getElementById('price-pro');
const periodStarter = document.getElementById('period-starter');
const periodPro = document.getElementById('period-pro');

const labelMonthly = document.getElementById('label-monthly');
const labelYearly = document.getElementById('label-yearly');

toggle.addEventListener('change', () => {
    if(toggle.checked) {
        // Switch to Yearly
        priceStarter.innerText = '0';
        pricePro.innerText = '290'; 
        periodStarter.innerText = '/yr';
        periodPro.innerText = '/yr';
        
        labelMonthly.classList.remove('active');
        labelYearly.classList.add('active');
    } else {
        // Switch back to Monthly
        priceStarter.innerText = '0';
        pricePro.innerText = '29';
        periodStarter.innerText = '/mo';
        periodPro.innerText = '/mo';
        
        labelMonthly.classList.add('active');
        labelYearly.classList.remove('active');
    }
});
// --- FEATURE TABS LOGIC ---
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // 1. Strip the 'active' class from ALL buttons and ALL panes
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanes.forEach(pane => pane.classList.remove('active'));

        // 2. Add the 'active' class ONLY to the button you just clicked
        button.classList.add('active');

        // 3. Find the matching content pane using the data-tab ID, and make it active
        const targetId = button.getAttribute('data-tab');
        document.getElementById(targetId).classList.add('active');
    });
});