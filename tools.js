document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('budget-form');
    const results = document.getElementById('budget-results');
    const summary = document.getElementById('budget-summary');

    if (!form) return;

    function formatCurrency(v){
        return new Intl.NumberFormat(undefined,{style:'currency',currency:'USD',maximumFractionDigits:2}).format(v);
    }

    form.addEventListener('submit', function (e){
        e.preventDefault();
        const income = parseFloat(form.income.value) || 0;
        const needs = parseFloat(form.needs.value) || 0;
        const wants = parseFloat(form.wants.value) || 0;
        const savings = parseFloat(form.savings.value) || 0;

        const totalAllocated = needs + wants + savings;
        const remaining = income - totalAllocated;

        const needsPct = income > 0 ? Math.round((needs / income) * 100) : 0;
        const wantsPct = income > 0 ? Math.round((wants / income) * 100) : 0;
        const savingsPct = income > 0 ? Math.round((savings / income) * 100) : 0;

        summary.innerHTML = `
            <p><strong>Income:</strong> ${formatCurrency(income)}</p>
            <p><strong>Allocated:</strong> ${formatCurrency(totalAllocated)} (${needsPct}% needs, ${wantsPct}% wants, ${savingsPct}% savings)</p>
            <p><strong>Remaining:</strong> ${formatCurrency(remaining)}</p>
        `;

        results.style.display = 'block';

        // Save to localStorage for persistence
        try{
            localStorage.setItem('moneywise-budget', JSON.stringify({income,needs,wants,savings,timestamp:Date.now()}));
        }catch(e){
            // ignore storage errors
        }
    });

    // Load saved data if present
    try{
        const saved = localStorage.getItem('moneywise-budget');
        if(saved){
            const data = JSON.parse(saved);
            if(data && data.income !== undefined){
                form.income.value = data.income;
                form.needs.value = data.needs;
                form.wants.value = data.wants;
                form.savings.value = data.savings;

                // Trigger a calculation to show results
                form.dispatchEvent(new Event('submit', {cancelable:true}));
            }
        }
    }catch(e){
        // ignore
    }
});
