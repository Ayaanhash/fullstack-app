import { useGamificationStore, CHALLENGES } from '../store/gamificationStore';
import { toast } from 'react-toastify';
import { FaTrophy, FaFire, FaUsers, FaClock } from 'react-icons/fa';

function Community() {
  const gamification = useGamificationStore();

  const joinChallenge = (challengeId) => {
    const challenge = CHALLENGES.find(c => c.id === challengeId);
    if (gamification.activeChallenges.includes(challengeId)) {
      toast.info('You have already joined this challenge!');
      return;
    }
    
    gamification.startChallenge(challengeId);
    toast.success(`🎯 Joined ${challenge.name}! Complete it to earn ${challenge.reward} XP!`, {
      position: 'top-center',
      autoClose: 4000
    });
  };

  const completeChallenge = (challengeId) => {
    gamification.completeChallenge(challengeId);
    const challenge = CHALLENGES.find(c => c.id === challengeId);
    toast.success(`🏆 Challenge Complete! +${challenge.reward} XP earned!`, {
      position: 'top-center',
      autoClose: 4000
    });
  };

  return (
    <div style={{ padding: '2rem', marginTop: '70px' }}>
      <div className="page-header">
        <h1>Community Challenges</h1>
        <p>Join challenges and compete with other members</p>
      </div>

      {/* Active Challenges */}
      {gamification.activeChallenges.length > 0 && (
        <div className="card" style={{ marginBottom: '2rem', border: '2px solid #A7FF00' }}>
          <div className="card-header">
            <h3>🔥 Your Active Challenges ({gamification.activeChallenges.length})</h3>
          </div>
          <div className="card-body">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
              {gamification.activeChallenges.map(challengeId => {
                const challenge = CHALLENGES.find(c => c.id === challengeId);
                if (!challenge) return null;
                return (
                  <div 
                    key={challenge.id}
                    style={{ 
                      padding: '1.5rem',
                      background: 'linear-gradient(135deg, rgba(167, 255, 0, 0.1), rgba(0, 0, 0, 0.3))',
                      borderRadius: '12px',
                      border: '2px solid #A7FF00'
                    }}
                  >
                    <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{challenge.icon}</div>
                    <h4 style={{ marginBottom: '0.5rem' }}>{challenge.name}</h4>
                    <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '1rem' }}>{challenge.description}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.85rem' }}>
                      <span><FaTrophy /> {challenge.reward} XP</span>
                      <span><FaClock /> {challenge.duration}</span>
                    </div>
                    <button 
                      className="btn btn-success btn-block"
                      onClick={() => completeChallenge(challenge.id)}
                    >
                      Mark as Complete
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Available Challenges */}
      <div className="card">
        <div className="card-header">
          <h3>Available Challenges</h3>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {CHALLENGES.map(challenge => {
              const isActive = gamification.activeChallenges.includes(challenge.id);
              const isCompleted = gamification.completedChallenges.includes(challenge.id);
              
              return (
                <div 
                  key={challenge.id}
                  style={{ 
                    padding: '1.5rem',
                    background: isCompleted 
                      ? 'rgba(0, 255, 0, 0.05)' 
                      : isActive 
                        ? 'rgba(167, 255, 0, 0.1)' 
                        : 'rgba(255, 255, 255, 0.03)',
                    borderRadius: '12px',
                    border: isCompleted 
                      ? '2px solid #00ff00' 
                      : isActive 
                        ? '2px solid #A7FF00' 
                        : '2px solid rgba(255, 255, 255, 0.1)',
                    opacity: isCompleted ? 0.7 : 1
                  }}
                >
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{challenge.icon}</div>
                  <h4 style={{ marginBottom: '0.5rem' }}>{challenge.name}</h4>
                  <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '1rem' }}>{challenge.description}</p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.85rem', opacity: 0.9 }}>
                    <span><FaTrophy /> {challenge.reward} XP</span>
                    <span><FaClock /> {challenge.duration}</span>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.85rem', opacity: 0.7 }}>
                    <FaUsers />
                    <span>{challenge.participants} participants</span>
                  </div>

                  {isCompleted ? (
                    <div className="badge badge-success btn-block" style={{ width: '100%', padding: '0.75rem' }}>
                      ✓ Completed
                    </div>
                  ) : isActive ? (
                    <div className="badge badge-warning btn-block" style={{ width: '100%', padding: '0.75rem' }}>
                      In Progress...
                    </div>
                  ) : (
                    <button 
                      className="btn btn-primary btn-block"
                      onClick={() => joinChallenge(challenge.id)}
                    >
                      Join Challenge
                    </button>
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

export default Community;
