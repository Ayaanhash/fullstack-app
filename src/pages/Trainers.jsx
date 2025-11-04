import { trainers, reviews } from '../data/mockData';
import { FaStar } from 'react-icons/fa';

function Trainers() {
  return (
    <div style={{ padding: '2rem', marginTop: '70px' }}>
      <div className="page-header">
        <h1>Our Trainers</h1>
        <p>Meet our certified fitness professionals</p>
      </div>

      <div className="grid grid-cols-3">
        {trainers.map(trainer => (
          <div key={trainer.id} className="card">
            <img 
              src={trainer.avatar} 
              alt={trainer.name}
              style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '12px 12px 0 0' }}
            />
            <div className="card-body">
              <h3>{trainer.name}</h3>
              <p className="text-gradient">{trainer.specialty}</p>
              <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>{trainer.bio}</p>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '1rem 0' }}>
                <FaStar style={{ color: '#FFD700' }} />
                <span>{trainer.rating}</span>
                <span style={{ opacity: 0.6 }}>({trainer.reviews} reviews)</span>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                {trainer.specialties.map((spec, idx) => (
                  <span key={idx} className="badge" style={{ marginRight: '0.5rem', marginBottom: '0.5rem' }}>
                    {spec}
                  </span>
                ))}
              </div>

              <button className="btn btn-primary btn-block">Book Session - ${trainer.price}</button>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <div className="card-header">
          <h3>Recent Reviews</h3>
        </div>
        <div className="card-body">
          {reviews.map(review => (
            <div key={review.id} style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                <img src={review.member.avatar} alt={review.member.name} className="avatar" />
                <div>
                  <strong>{review.member.name}</strong>
                  <div>
                    {[...Array(review.rating)].map((_, i) => (
                      <FaStar key={i} style={{ color: '#FFD700', fontSize: '0.875rem' }} />
                    ))}
                  </div>
                </div>
              </div>
              <p style={{ opacity: 0.8 }}>{review.comment}</p>
              <small style={{ opacity: 0.6 }}>{review.date}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Trainers;
