// Application State
const appState = {
    currentUser: null,
    userType: null,
    walletBalance: 100000,
    withdrawalType: null,
};

// Login Form Handler
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const userType = document.getElementById('userType').value;
    const password = document.getElementById('password').value;

    if (!email || !password || !userType) {
        alert('Please fill in all fields');
        return;
    }

    // Simulate login
    appState.currentUser = email;
    appState.userType = userType;

    // Show appropriate dashboard
    showPage(userType);
});

// Contribution Form Handler
document.getElementById('contributionForm')?.addEventListener('submit', (e) => {
    e.preventDefault();

    const amount = parseFloat(document.getElementById('contributionAmount').value);
    const method = document.getElementById('paymentMethod').value;

    if (!amount || amount <= 0) {
        alert('Please enter a valid amount');
        return;
    }

    alert(`Contribution of KES ${amount} initiated via ${method}`);
    closeModal('contributionModal');
    document.getElementById('contributionForm').reset();
});

// Withdrawal Form Handler
document.getElementById('withdrawalForm')?.addEventListener('submit', (e) => {
    e.preventDefault();

    const amount = parseFloat(document.getElementById('withdrawAmount').value);
    const accountNumber = document.getElementById('accountNumber').value;

    if (!amount || amount <= 0) {
        alert('Please enter a valid amount');
        return;
    }

    if (!accountNumber) {
        alert('Please enter account number');
        return;
    }

    alert(`Withdrawal request of KES ${amount} submitted to account ${accountNumber}`);
    closeModal('withdrawalModal');
    document.getElementById('withdrawalForm').reset();
});

// Page Navigation
function showPage(pageType) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));

    // Show selected page
    if (pageType === 'super-admin') {
        document.getElementById('superAdminPage').classList.add('active');
        showSection('dashboard');
    } else if (pageType === 'group-admin') {
        document.getElementById('groupAdminPage').classList.add('active');
        showGroupSection('dashboard');
    } else if (pageType === 'member') {
        document.getElementById('memberPage').classList.add('active');
        showMemberSection('dashboard');
    }
}

// Super Admin Sections
function showSection(sectionName) {
    document.querySelectorAll('#superAdminPage .section').forEach(section => {
        section.classList.remove('active');
    });

    const sectionId = sectionName + 'Section';
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('active');
    }
}

// Group Admin Sections
function showGroupSection(sectionName) {
    document.querySelectorAll('#groupAdminPage .section').forEach(section => {
        section.classList.remove('active');
    });

    const sectionMap = {
        'dashboard': 'groupDashboardSection',
        'members': 'membersSection',
        'contributions': 'contributionsSection',
        'withdrawals': 'withdrawalsSection',
        'reports': 'reportsSection'
    };

    const sectionId = sectionMap[sectionName];
    if (sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.classList.add('active');
        }
    }
}

// Member Sections
function showMemberSection(sectionName) {
    document.querySelectorAll('#memberPage .section').forEach(section => {
        section.classList.remove('active');
    });

    const sectionMap = {
        'dashboard': 'memberDashboardSection',
        'wallet': 'walletSection',
        'transactions': 'memberTransactionsSection',
        'group': 'groupSection'
    };

    const sectionId = sectionMap[sectionName];
    if (sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.classList.add('active');
        }
    }
}

// Modal Functions
function showWithdrawalModal(type) {
    appState.withdrawalType = type;

    const modal = document.getElementById('withdrawalModal');
    const modalTitle = document.getElementById('modalTitle');
    const feeInfo = document.getElementById('feeInfo');

    if (type === 'instant') {
        modalTitle.textContent = 'Instant Wallet Withdrawal';
        feeInfo.innerHTML = `
            <p><strong>Processing Time:</strong> Instant</p>
            <p><strong>Tax:</strong> 1%</p>
            <p><strong>Max Withdrawal:</strong> KES 500,000</p>
        `;
    } else {
        modalTitle.textContent = 'Chamaa Fund Withdrawal';
        feeInfo.innerHTML = `
            <p><strong>Processing Time:</strong> Up to 24 hours</p>
            <p><strong>Penalty:</strong> 10%</p>
        `;
    }

    modal.classList.add('active');

    // Update fee calculation on amount change
    const amountInput = document.getElementById('withdrawAmount');
    amountInput.addEventListener('input', updateFeeCalculation);
}

function showContributionModal() {
    document.getElementById('contributionModal').classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function updateFeeCalculation() {
    const amount = parseFloat(document.getElementById('withdrawAmount').value);
    const feeInfo = document.getElementById('feeInfo');

    if (!amount) {
        return;
    }

    let fee, youReceive, details;

    if (appState.withdrawalType === 'instant') {
        fee = amount * 0.01; // 1% tax
        youReceive = amount - fee;
        details = `
            <p><strong>Processing Time:</strong> Instant</p>
            <p><strong>Tax (1%):</strong> KES ${fee.toFixed(2)}</p>
            <p><strong>You will receive:</strong> KES ${youReceive.toFixed(2)}</p>
            <p><strong>Max Withdrawal:</strong> KES 500,000</p>
        `;
    } else {
        fee = amount * 0.10; // 10% penalty
        youReceive = amount - fee;
        details = `
            <p><strong>Processing Time:</strong> Up to 24 hours</p>
            <p><strong>Penalty (10%):</strong> KES ${fee.toFixed(2)}</p>
            <p><strong>You will receive:</strong> KES ${youReceive.toFixed(2)}</p>
        `;
    }

    feeInfo.innerHTML = `
        <div style="background: #f0f0f0; padding: 10px; border-radius: 5px;">
            <p><strong>Amount:</strong> KES ${amount.toFixed(2)}</p>
            ${details}
        </div>
    `;
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        appState.currentUser = null;
        appState.userType = null;
        document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
        document.getElementById('loginPage').classList.add('active');
        document.getElementById('loginForm').reset();
    }
}

// Show signup (placeholder)
function showSignup() {
    alert('Signup functionality coming soon!');
}

// Initialize
window.addEventListener('load', () => {
    document.getElementById('loginPage').classList.add('active');
});