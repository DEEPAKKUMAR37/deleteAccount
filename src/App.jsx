import './App.css'

function App() {
  return (
    <div className="page-container">
      <div className="content-card">
        <h1 className="main-title">Account Deletion Instructions</h1>
        <hr className="divider" />
        
        <p className="intro-text">
          At <strong>MedixAi</strong>, we value your privacy and give you full control over your data. If you wish to delete your account and associated data, please follow the steps below.
        </p>

        <h2 className="section-title">How to Delete Your Account</h2>
        <ul className="steps-list">
          <li>
            <span className="step-number">1</span>
            <span className="step-text">Open the <strong>MedixAi</strong> application on your device.</span>
          </li>
          <li>
            <span className="step-number">2</span>
            <span className="step-text">Go to your <strong>Profile</strong> or <strong>Settings</strong> section.</span>
          </li>
          <li>
            <span className="step-number">3</span>
            <span className="step-text">Locate and tap on the <strong>Delete Account</strong> option.</span>
          </li>
          <li>
            <span className="step-number">4</span>
            <span className="step-text">Confirm your decision when prompted. Your account will be immediately queued for deletion.</span>
          </li>
        </ul>

        <h2 className="section-title">Data Deletion Policy</h2>
        <p className="intro-text policy-intro">
          When you delete your account, the following data is permanently removed from our active systems immediately:
        </p>
        <ul className="data-list">
          <li>
            <strong>Personal Information:</strong> Name, Email, Phone Number, Date of Birth, Gender, and Location details.
          </li>
          <li>
            <strong>Financial Records:</strong> Earnings history, complete withdrawal records, and green wallet transactions.
          </li>
          <li>
            <strong>Activity Data:</strong> Transaction history, notifications, user activity logs, and documents.
          </li>
          <li>
            <strong>Referral Data:</strong> All direct connections tracking you as a referrer or referee.
          </li>
        </ul>

        <div className="info-box success-box">
          <p className="box-title">Data Retention & Team Structure:</p>
          <p>
            To maintain platform stability, if you have referred other active users, your referral connections are anonymized (your account ID is unlinked), but your downline's network structure remains intact so their experience is not disrupted. No personally identifiable data is retained after account deletion.
          </p>
        </div>

        <div className="info-box warning-box">
          <p>
            <strong>Important:</strong> Account deletion is irreversible. Once your account is deleted, you cannot recover your previous earnings, network connections, or transaction history.
          </p>
        </div>

        <p className="footer-intro">
          If you encounter any issues during the deletion process, please contact our support team.
        </p>
      </div>
    </div>
  )
}

export default App
