import { useContext, useState } from 'react';
import { ThemeContext } from '../App';

function Settings() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [fontSize, setFontSize] = useState('medium');
  const [notifications, setNotifications] = useState(true);

  return (
    <div style={{ padding: '2rem', marginTop: '70px' }}>
      <div className="page-header">
        <h1>Settings</h1>
        <p>Customize your GymVerse experience</p>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Appearance</h3>
        </div>
        <div className="card-body">
          <div className="form-group">
            <label>Theme</label>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                className={`btn ${theme === 'dark' ? 'btn-primary' : 'btn-outline'}`}
                onClick={toggleTheme}
              >
                🌙 Dark Mode
              </button>
              <button 
                className={`btn ${theme === 'light' ? 'btn-primary' : 'btn-outline'}`}
                onClick={toggleTheme}
              >
                ☀️ Light Mode
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Font Size</label>
            <select 
              className="form-select"
              value={fontSize}
              onChange={(e) => setFontSize(e.target.value)}
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
              <option value="extra-large">Extra Large</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <div className="card-header">
          <h3>Notifications</h3>
        </div>
        <div className="card-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div>
              <h4 style={{ margin: 0 }}>Push Notifications</h4>
              <p style={{ margin: '0.25rem 0 0 0', opacity: 0.7, fontSize: '0.9rem' }}>
                Receive notifications about classes and achievements
              </p>
            </div>
            <button 
              className={`btn ${notifications ? 'btn-success' : 'btn-outline'}`}
              onClick={() => setNotifications(!notifications)}
            >
              {notifications ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <div className="card-header">
          <h3>Account</h3>
        </div>
        <div className="card-body">
          <button className="btn btn-outline" style={{ marginRight: '1rem' }}>
            Change Password
          </button>
          <button className="btn btn-danger">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
