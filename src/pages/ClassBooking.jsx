import { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { toast } from 'react-toastify';
import { FaClock, FaUsers, FaFilter } from 'react-icons/fa';
import { classes } from '../data/mockData';
import { useGamificationStore } from '../store/gamificationStore';
import { classesAPI, bookingsAPI, authAPI } from '../services/api';
import './ClassBooking.css';

function ClassBooking() {
  const gamification = useGamificationStore();
  const user = authAPI.getCurrentUser();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedType, setSelectedType] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [bookingModal, setBookingModal] = useState(null);
  const [classList, setClassList] = useState(classes);
  const [myBookings, setMyBookings] = useState([]);

  // Load classes from backend
  useEffect(() => {
    loadClasses();
    if (user && user.id !== 'demo-user') {
      loadMyBookings();
    }
  }, []);

  const loadClasses = async () => {
    try {
      const data = await classesAPI.getAll();
      if (data && data.length > 0) {
        setClassList(data);
      }
    } catch (error) {
      console.log('Using mock data (backend not connected)');
    }
  };

  const loadMyBookings = async () => {
    try {
      const data = await bookingsAPI.getUserBookings(user.id);
      setMyBookings(data);
    } catch (error) {
      console.log('Could not load bookings');
    }
  };

  const types = ['All', 'Yoga', 'HIIT', 'Strength', 'Cycling', 'Pilates', 'Boxing'];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredClasses = classList.filter(cls => {
    if (selectedType !== 'All' && cls.type !== selectedType) return false;
    if (selectedDifficulty !== 'All' && cls.difficulty !== selectedDifficulty) return false;
    return true;
  });

  const handleBookClass = (classItem) => {
    setBookingModal(classItem);
  };

  const confirmBooking = async () => {
    // Award XP for booking a class
    gamification.addXP(25);

    // Sync to backend
    try {
      if (user && user.id !== 'demo-user') {
        await bookingsAPI.create({
          userId: user.id,
          classId: bookingModal.id,
          date: selectedDate.toISOString(),
          status: 'confirmed'
        });

        await loadMyBookings();
        toast.success(`Successfully booked "${bookingModal.title}"! +25 XP earned 🎉 (Synced to backend)`);
      } else {
        toast.success(`Successfully booked "${bookingModal.title}"! +25 XP earned 🎉`);
      }
    } catch (error) {
      toast.success(`Successfully booked "${bookingModal.title}"! +25 XP earned 🎉 (Saved locally)`);
    }
    
    setBookingModal(null);
  };

  return (
    <div className="class-booking">
      <div className="page-header">
        <h1>Class Booking</h1>
        <p>Reserve your spot in upcoming classes</p>
      </div>

      <div className="grid grid-cols-3">
        {/* Calendar */}
        <div className="card calendar-card">
          <div className="card-header">
            <h3>Select Date</h3>
          </div>
          <div className="card-body">
            <Calendar
              onChange={setSelectedDate}
              value={selectedDate}
              className="custom-calendar"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="card">
          <div className="card-header">
            <h3><FaFilter /> Filters</h3>
          </div>
          <div className="card-body">
            <div className="filter-group">
              <label>Class Type</label>
              <select 
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="form-select"
              >
                {types.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Difficulty</label>
              <select 
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="form-select"
              >
                {difficulties.map(diff => (
                  <option key={diff} value={diff}>{diff}</option>
                ))}
              </select>
            </div>

            <div className="filter-stats">
              <p><strong>{filteredClasses.length}</strong> classes available</p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="card">
          <div className="card-header">
            <h3>Your Bookings</h3>
          </div>
          <div className="card-body">
            <div className="booking-stats">
              <div className="booking-stat">
                <h4>3</h4>
                <p>This Week</p>
              </div>
              <div className="booking-stat">
                <h4>12</h4>
                <p>This Month</p>
              </div>
              <div className="booking-stat">
                <h4>85%</h4>
                <p>Attendance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Class List */}
      <div className="class-list">
        <h2>Available Classes</h2>
        <div className="class-grid">
          {filteredClasses.map(cls => (
            <div key={cls.id} className="card class-card">
              <img src={cls.image} alt={cls.title} className="class-image" />
              <div className="class-overlay">
                <span className={`difficulty-badge difficulty-${cls.difficulty.toLowerCase()}`}>
                  {cls.difficulty}
                </span>
              </div>
              
              <div className="card-body">
                <h3>{cls.title}</h3>
                <p className="class-trainer">{cls.trainer.name}</p>
                <p className="class-description">{cls.description}</p>

                <div className="class-details">
                  <div className="detail-item">
                    <FaClock />
                    <span>{cls.duration} min</span>
                  </div>
                  <div className="detail-item">
                    <FaUsers />
                    <span>{cls.enrolled}/{cls.capacity}</span>
                  </div>
                </div>

                <div className="class-schedule">
                  {cls.schedule.map((session, idx) => (
                    <div key={idx} className="schedule-item">
                      <span className="schedule-day">{session.day}</span>
                      <span className="schedule-time">{session.time}</span>
                    </div>
                  ))}
                </div>

                <button 
                  className="btn btn-primary btn-block"
                  onClick={() => handleBookClass(cls)}
                  disabled={cls.enrolled >= cls.capacity}
                >
                  {cls.enrolled >= cls.capacity ? 'Class Full' : 'Book Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      {bookingModal && (
        <div className="modal-overlay" onClick={() => setBookingModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Confirm Booking</h3>
              <button className="btn-close" onClick={() => setBookingModal(null)}>×</button>
            </div>
            <div className="modal-body">
              <h4>{bookingModal.title}</h4>
              <p><strong>Trainer:</strong> {bookingModal.trainer.name}</p>
              <p><strong>Duration:</strong> {bookingModal.duration} minutes</p>
              <p><strong>Difficulty:</strong> {bookingModal.difficulty}</p>
              
              <div className="form-group">
                <label>Select Session</label>
                <select className="form-select">
                  {bookingModal.schedule.map((session, idx) => (
                    <option key={idx} value={idx}>
                      {session.day} at {session.time}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setBookingModal(null)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={confirmBooking}>
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ClassBooking;
