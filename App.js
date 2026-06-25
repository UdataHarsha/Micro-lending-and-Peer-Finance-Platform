import React, { useState, useEffect } from 'react';

const styles = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    backgroundColor: '#f8f9fa',
    minHeight: '100vh',
    padding: '40px 20px',
    color: '#212529'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: '20px 30px',
    borderRadius: '6px',
    border: '1px solid #dee2e6',
    marginBottom: '30px'
  },
  logo: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#1a1a1a',
    letterSpacing: '-0.5px'
  },
  headerMetrics: {
    display: 'flex',
    gap: '40px',
    alignItems: 'center'
  },
  metric: {
    display: 'flex',
    flexDirection: 'column'
  },
  metricLabel: {
    color: '#6c757d',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '4px'
  },
  metricValue: {
    fontSize: '14px',
    fontWeight: '600'
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px'
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '30px',
    borderRadius: '6px',
    border: '1px solid #dee2e6'
  },
  cardHeader: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: '24px',
    paddingBottom: '12px',
    borderBottom: '1px solid #dee2e6'
  },
  formGroup: {
    marginBottom: '20px'
  },
  label: {
    display: 'block',
    fontSize: '13px',
    fontWeight: '500',
    marginBottom: '8px',
    color: '#495057'
  },
  input: {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '4px',
    border: '1px solid #ced4da',
    fontSize: '14px',
    boxSizing: 'border-box',
    color: '#212529'
  },
  select: {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '4px',
    border: '1px solid #ced4da',
    fontSize: '14px',
    backgroundColor: '#ffffff',
    boxSizing: 'border-box',
    color: '#212529'
  },
  button: {
    padding: '10px 20px',
    borderRadius: '4px',
    border: '1px solid transparent',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500'
  },
  primaryBtn: {
    backgroundColor: '#212529',
    color: '#ffffff'
  },
  secondaryBtn: {
    backgroundColor: '#ffffff',
    border: '1px solid #ced4da',
    color: '#495057'
  },
  repaymentCard: {
    backgroundColor: '#ffffff',
    border: '1px solid #dee2e6',
    padding: '16px',
    borderRadius: '4px',
    marginBottom: '12px',
    display: 'grid',
    gridTemplateColumns: '2fr 2fr 2fr 1fr',
    alignItems: 'center',
    gap: '15px'
  },
  repaymentLabel: {
    fontSize: '11px',
    color: '#6c757d',
    marginBottom: '4px'
  },
  repaymentValue: {
    fontWeight: '500',
    fontSize: '14px',
    color: '#212529'
  },
  statusBadge: {
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: '500',
    textTransform: 'uppercase',
    textAlign: 'center',
    display: 'inline-block'
  },
  gateway: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f8f9fa'
  }
};

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [authToken, setAuthToken] = useState(localStorage.getItem('token') || '');
  const [loginForm, setLoginForm] = useState({ name: '', email: '', role: 'borrower' });
  const [amountInput, setAmountInput] = useState('');
  const [termSelection, setTermSelection] = useState('6');
  const [loanList, setLoanList] = useState([]);
  const [scheduleList, setScheduleList] = useState([]);

  useEffect(() => {
    if (authToken) {
      loadMarketplaceData();
      loadRepaymentsData();
    }
  }, [authToken]);

  const runAuthentication = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/auth/mock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      });
      const payload = await response.json();
      if (payload.token) {
        setAuthToken(payload.token);
        setCurrentUser(payload.user);
        localStorage.setItem('token', payload.token);
      } else {
        alert(payload.error || 'Login session processing failed.');
      }
    } catch (err) {
      console.error(err);
      alert('Could not establish server connection.');
    }
  };

  const submitLoanApplication = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/loans', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + authToken
        },
        body: JSON.stringify({ amount: Number(amountInput), termMonths: Number(termSelection) })
      });
      if (response.ok) {
        setAmountInput('');
        loadMarketplaceData();
        loadRepaymentsData();
      } else {
        const errorData = await response.json();
        alert(errorData.error || 'Failed to file loan request.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const loadMarketplaceData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/loans/marketplace', {
        headers: { 'Authorization': 'Bearer ' + authToken }
      });
      const data = await response.json();
      if (Array.isArray(data)) {
        setLoanList(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const loadRepaymentsData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/repayments', {
        headers: { 'Authorization': 'Bearer ' + authToken }
      });
      const data = await response.json();
      if (Array.isArray(data)) {
        setScheduleList(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const authorizeLoanFunding = async (targetId) => {
    try {
      const response = await fetch('http://localhost:5000/api/loans/' + targetId + '/invest', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + authToken }
      });
      if (response.ok) {
        loadMarketplaceData();
        loadRepaymentsData();
      } else {
        const errorData = await response.json();
        alert(errorData.error || 'Funding operation rejected.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const settleInstallmentBalance = async (targetId) => {
    try {
      const response = await fetch('http://localhost:5000/api/repayments/' + targetId + '/pay', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + authToken }
      });
      if (response.ok) {
        loadRepaymentsData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const clearSessionStorage = () => {
    setAuthToken('');
    setCurrentUser(null);
    localStorage.removeItem('token');
  };

  if (!authToken) {
    return (
      <div style={styles.gateway}>
        <div style={{ ...styles.card, maxWidth: '400px', width: '100%', padding: '40px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '6px', color: '#1a1a1a' }}>P2P Finance Platform</h2>
          <p style={{ color: '#6c757d', marginBottom: '30px', fontSize: '13px' }}>Identity verification gateway</p>
          <form onSubmit={runAuthentication}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Full Name</label>
              <input type="text" style={styles.input} placeholder="Full Name" value={loginForm.name} onChange={(e) => setLoginForm({ ...loginForm, name: e.target.value })} required />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Email Address</label>
              <input type="email" style={styles.input} placeholder="Mail" value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} required />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Account Authorization Path</label>
              <select style={styles.select} value={loginForm.role} onChange={(e) => setLoginForm({ ...loginForm, role: e.target.value })}>
                <option value="borrower">Borrower Dashboard Access</option>
                <option value="lender">Lender Dashboard Access</option>
              </select>
            </div>
            <button type="submit" style={{ ...styles.button, ...styles.primaryBtn, width: '100%', marginTop: '10px' }}>Authenticate Session</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.logo}>Institutional P2P Platform</div>
        <div style={styles.headerMetrics}>
          <div style={styles.metric}>
            <div style={styles.metricLabel}>Session Principal</div>
            <div style={styles.metricValue}>{currentUser ? currentUser.name : 'Authorized Account'} ({currentUser ? currentUser.role.toUpperCase() : ''})</div>
          </div>
          {currentUser && currentUser.role === 'borrower' && (
            <>
              <div style={styles.metric}>
                <div style={styles.metricLabel}>Profile Completeness</div>
                <div style={styles.metricValue}>100% Verified</div>
              </div>
              <div style={styles.metric}>
                <div style={styles.metricLabel}>Credit Risk Class</div>
                <div style={styles.metricValue}>Tier-{currentUser.creditScore || 650}</div>
              </div>
            </>
          )}
          <button onClick={clearSessionStorage} style={{ ...styles.button, ...styles.secondaryBtn, fontSize: '12px', padding: '6px 12px' }}>Terminate Session</button>
        </div>
      </header>

      <main style={styles.mainGrid}>
        <div>
          {currentUser && currentUser.role === 'borrower' ? (
            <section style={styles.card}>
              <div style={styles.cardHeader}>Loan Application Management</div>
              <form onSubmit={submitLoanApplication}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Requested Principal Capital ($)</label>
                  <input type="number" style={styles.input} placeholder="5000" value={amountInput} onChange={(e) => setAmountInput(e.target.value)} required />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Amortization Maturity Horizon</label>
                  <select style={styles.select} value={termSelection} onChange={(e) => setTermSelection(e.target.value)}>
                    <option value="3">3 Months Term</option>
                    <option value="6">6 Months Term</option>
                    <option value="12">12 Months Term</option>
                  </select>
                </div>
                <button type="submit" style={{ ...styles.button, ...styles.primaryBtn }}>Submit Application</button>
              </form>
            </section>
          ) : (
            <section style={styles.card}>
              <div style={styles.cardHeader}>Available Underwriting Opportunities</div>
              {loanList.length === 0 ? <p style={{ color: '#6c757d', textAlign: 'center', padding: '20px', fontSize: '14px' }}>No pending applications found in market view.</p> : (
                loanList.map(loan => (
                  <div key={loan._id} style={{ ...styles.card, marginBottom: '16px', padding: '20px', backgroundColor: '#ffffff' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#1a1a1a' }}>Asset Valuation: ${loan.amount}</h4>
                      <div style={{ ...styles.statusBadge, backgroundColor: '#e9ecef', color: '#495057' }}>Risk Class {loan.borrower ? loan.borrower.creditScore : 650}</div>
                    </div>
                    <p style={{ margin: '0 0 6px 0', fontSize: '13px', color: '#495057' }}>Applicant ID: {loan.borrower ? loan.borrower.name : 'N/A'}</p>
                    <p style={{ margin: '0 0 16px 0', fontSize: '13px', color: '#6c757d' }}>
                      Maturity Window: <span style={{ fontWeight: '500', color: '#212529' }}>{loan.termMonths} Months</span> at <span style={{ fontWeight: '500', color: '#212529' }}>{(loan.interestRate * 100).toFixed(1)}% APY</span>
                    </p>
                    <button onClick={() => authorizeLoanFunding(loan._id)} style={{ ...styles.button, ...styles.primaryBtn, width: '100%', fontSize: '13px', padding: '10px' }}>Underwrite Asset Contract</button>
                  </div>
                ))
              )}
            </section>
          )}
        </div>

        <div>
          <section style={styles.card}>
            <div style={styles.cardHeader}>Escrow Amortization Ledger</div>
            {scheduleList.length === 0 ? <p style={{ color: '#6c757d', textAlign: 'center', padding: '20px', fontSize: '14px' }}>No operational allocations detected.</p> : (
              scheduleList.map(item => (
                <div key={item._id} style={styles.repaymentCard}>
                  <div>
                    <div style={styles.repaymentLabel}>Contract Ref</div>
                    <div style={styles.repaymentValue}>...{item.loan && item.loan._id ? item.loan._id.substring(18) : ''}</div>
                  </div>
                  <div>
                    <div style={styles.repaymentLabel}>Installment</div>
                    <div style={styles.repaymentValue}>${item.amount}</div>
                  </div>
                  <div>
                    <div style={styles.repaymentLabel}>Maturity Date</div>
                    <div style={styles.repaymentValue}>{new Date(item.dueDate).toLocaleDateString()}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      ...styles.statusBadge,
                      backgroundColor: item.status === 'paid' ? '#d1e7dd' : '#f8d7da',
                      color: item.status === 'paid' ? '#0f5132' : '#842029',
                      marginBottom: '8px'
                    }}>{item.status}</div>
                    {item.status === 'unpaid' && currentUser && currentUser.role === 'borrower' && (
                      <button onClick={() => settleInstallmentBalance(item._id)} style={{ ...styles.button, ...styles.secondaryBtn, fontSize: '11px', padding: '4px 10px', width: '100%' }}>Settle Payment</button>
                    )}
                  </div>
                </div>
              ))
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;