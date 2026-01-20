const main = document.querySelector('.main');
const heading = document.querySelector('.heading');
const button = document.querySelector('button');
const vote = document.querySelectorAll('input[type="radio"]');
const candidate1 = document.querySelector('.candidates1');
const candidate2 = document.querySelector('.candidates2');
const candidate3 = document.querySelector('.candidates3');
const candidate4 = document.querySelector('.candidates4');

let votes = {
    awami: 0,
    bnp: 0,
    jamat: 0,
    ncp: 0
};

let totalVote = 0;
const totalVoter = 15;

button.addEventListener('click', () => {
    let selectedIndex = -1;

    vote.forEach((v, index) => {
        if (v.checked) {
            selectedIndex = index;
            v.checked = false;
        }
    });

    if (selectedIndex === -1) {
        alert('কোনো প্রার্থী নির্বাচন করা হয়নি। দয়া করে একটি প্রার্থী নির্বাচন করুন।');
        return;
    }

    totalVote++;

    if (selectedIndex === 0) votes.awami++;
    else if (selectedIndex === 1) votes.bnp++;
    else if (selectedIndex === 2) votes.jamat++;
    else if (selectedIndex === 3) votes.ncp++;

    // ১০ জনের আগে result দেখাবে না
    if (totalVote < totalVoter) {
        heading.innerText = `প্রাপ্ত ভোট (${totalVote}/${totalVoter})`;
        return;
    }

    showResult();
});

function showResult() {
    const maxVote = Math.max(
        votes.awami,
        votes.bnp,
        votes.jamat,
        votes.ncp
    );

    let winners = [];

    if (votes.awami === maxVote) winners.push('আওয়ামী লীগ');
    if (votes.bnp === maxVote) winners.push('বিএনপি');
    if (votes.jamat === maxVote) winners.push('জামাত');
    if (votes.ncp === maxVote) winners.push('এনসিপি');
    main.innerText = 'ভোটের ফলাফল';
    candidate1.style.display = 'none';
    candidate2.style.display = 'none';
    candidate3.style.display = 'none';
    candidate4.style.display = 'none';
    button.style.display = 'none';
    let winnerText =
        winners.length > 1
            ? `🤝 সমান ভোটে বিজয়ী: ${winners.join(' , ')}`
            : `🏆 বিজয়ী: ${winners[0]} (${maxVote} ভোট)`;

    heading.innerHTML = `
        সর্বমোট ভোট: ${totalVote}<br><br>
        🟢 আওয়ামী লীগ: ${votes.awami}<br>
        🔵 বিএনপি: ${votes.bnp}<br>
        🟠 জামাত: ${votes.jamat}<br>
        🟣 এনসিপি: ${votes.ncp}<br><br>
        <b>${winnerText}</b>
    `;
}
