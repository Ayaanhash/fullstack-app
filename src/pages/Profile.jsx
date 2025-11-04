import { currentUser } from '../data/mockData';
import { useGamificationStore, BADGES } from '../store/gamificationStore';

function Profile() {
  const gamification = useGamificationStore();

  return (
    <div style={{ padding: '2rem', marginTop: '70px' }}>
      <div className="page-header">
        <h1>My Profile</h1>
      </div>

      <div className="grid grid-cols-3">
        <div className="card">
          <div className="card-body" style={{ textAlign: 'center' }}>
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name}
              className="avatar avatar-xl"
              style={{ width: '120px', height: '120px', margin: '0 auto 1rem' }}
            />
            <h2>{currentUser.name}</h2>
            <p className="badge badge-success">{currentUser.membershipType} Member</p>
            <p style={{ opacity: 0.7, marginTop: '1rem' }}>
              Level {gamification.level} - {currentUser.rank}
            </p>
            <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(167, 255, 0, 0.1)', borderRadius: '8px' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#A7FF00' }}>{gamification.xp} XP</div>
              <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Total Experience</div>
            </div>
          </div>
        </div>

        <div className="card" style={{ gridColumn: 'span 2' }}>
          <div className="card-header">
            <h3>Personal Information</h3>
          </div>
          <div className="card-body">
            <div className="form-group">
              <label>Email</label>
              <input type="email" className="form-input" value={currentUser.email} readOnly />
            </div>
            <div className="form-group">
              <label>Member Since</label>
              <input type="text" className="form-input" value={new Date(currentUser.joinDate).toLocaleDateString()} readOnly />
            </div>
            <div className="form-group">
              <label>Workout Stats</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginTop: '0.5rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#A7FF00' }}>{gamification.totalWorkouts}</div>
                  <div style={{ fontSize: '0.85rem', opacity: 0.7 }}>Workouts</div>
                </div>
                <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#A7FF00' }}>{gamification.totalCalories}</div>
                  <div style={{ fontSize: '0.85rem', opacity: 0.7 }}>Calories</div>
                </div>
                <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#A7FF00' }}>{gamification.streak} 🔥</div>
                  <div style={{ fontSize: '0.85rem', opacity: 0.7 }}>Day Streak</div>
                </div>
              </div>
            </div>
            <button className="btn btn-primary">Edit Profile</button>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <div className="card-header">
          <h3>Achievements & Badges ({gamification.unlockedBadges.length}/{BADGES.length})</h3>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            {BADGES.map(badge => {
              const isUnlocked = gamification.unlockedBadges.includes(badge.id);
              return (
                <div 
                  key={badge.id}
                  style={{ 
                    padding: '1.5rem',
                    background: isUnlocked ? 'rgba(167, 255, 0, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                    borderRadius: '12px',
                    textAlign: 'center',
                    opacity: isUnlocked ? 1 : 0.5,
                    border: isUnlocked ? '2px solid #A7FF00' : '2px solid transparent',
                    transition: 'all 0.3s'
                  }}
                >
                  <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{badge.icon}</div>
                  <h4>{badge.name}</h4>
                  <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>{badge.description}</p>
                  {isUnlocked ? (
                    <span className="badge badge-success">Earned ✓</span>
                  ) : (
                    <span className="badge badge-outline">Locked</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
