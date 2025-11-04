import { useState } from 'react';
import { toast } from 'react-toastify';
import { FaCheck, FaDownload, FaCreditCard } from 'react-icons/fa';
import { membershipPlans, currentUser, transactions } from '../data/mockData';
import './Membership.css';

function Membership() {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleUpgrade = (plan) => {
    setSelectedPlan(plan);
    setShowPaymentModal(true);
  };

  const processPayment = () => {
    toast.success(`Successfully upgraded to ${selectedPlan.name} plan!`);
    setShowPaymentModal(false);
  };

  const downloadVoucher = () => {
    toast.info('Membership voucher downloaded!');
  };

  return (
    <div className="membership-page">
      <div className="page-header">
        <h1>Membership</h1>
        <p>Manage your subscription and billing</p>
      </div>

      {/* Current Plan Card */}
      <div className="card membership-card">
        <div className="card-header">
          <h3>Your Current Plan</h3>
          <span className="badge badge-success">Active</span>
        </div>
        <div className="card-body">
          <div className="current-plan-info">
            <div>
              <h2>{currentUser.membershipType}</h2>
              <p>Member since {new Date(currentUser.joinDate).toLocaleDateString()}</p>
              <button className="btn btn-primary" onClick={downloadVoucher}>
                <FaDownload /> Download Membership Card
              </button>
            </div>
            <div className="membership-qr">
              <div className="qr-placeholder">
                <p>MEMBER ID</p>
                <h3>{currentUser.id}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="plans-section">
        <div className="plans-header">
          <h2>Choose Your Plan</h2>
          <div className="billing-toggle">
            <button 
              className={billingCycle === 'monthly' ? 'active' : ''}
              onClick={() => setBillingCycle('monthly')}
            >
              Monthly
            </button>
            <button 
              className={billingCycle === 'yearly' ? 'active' : ''}
              onClick={() => setBillingCycle('yearly')}
            >
              Yearly <span className="save-badge">Save 15%</span>
            </button>
          </div>
        </div>

        <div className="plans-grid">
          {membershipPlans.map(plan => (
            <div key={plan.id} className={`card plan-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              <div className="card-body">
                <h3>{plan.name}</h3>
                <div className="plan-price">
                  <span className="currency">$</span>
                  <span className="amount">
                    {billingCycle === 'monthly' ? plan.price : plan.yearlyPrice}
                  </span>
                  <span className="period">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                </div>
                <ul className="plan-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>
                      <FaCheck /> {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'} btn-block`}
                  onClick={() => handleUpgrade(plan)}
                >
                  {currentUser.membershipType === plan.name ? 'Current Plan' : 'Upgrade'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction History */}
      <div className="card">
        <div className="card-header">
          <h3>Transaction History</h3>
        </div>
        <div className="card-body">
          <div className="transaction-list">
            {transactions.map(tx => (
              <div key={tx.id} className="transaction-item">
                <div className="transaction-icon">
                  <FaCreditCard />
                </div>
                <div className="transaction-info">
                  <h4>{tx.description}</h4>
                  <p>{new Date(tx.date).toLocaleDateString()}</p>
                </div>
                <div className="transaction-amount">
                  <span className="amount">${tx.amount}</span>
                  <span className={`status status-${tx.status.toLowerCase()}`}>{tx.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="modal-overlay" onClick={() => setShowPaymentModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Payment Details</h3>
              <button className="btn-close" onClick={() => setShowPaymentModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <h4>Upgrade to {selectedPlan?.name}</h4>
              <p className="modal-price">
                ${billingCycle === 'monthly' ? selectedPlan?.price : selectedPlan?.yearlyPrice}
                /{billingCycle === 'monthly' ? 'month' : 'year'}
              </p>

              <div className="form-group">
                <label>Card Number</label>
                <input type="text" className="form-input" placeholder="1234 5678 9012 3456" />
              </div>
              <div className="grid grid-cols-2">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input type="text" className="form-input" placeholder="MM/YY" />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input type="text" className="form-input" placeholder="123" />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowPaymentModal(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={processPayment}>
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Membership;
