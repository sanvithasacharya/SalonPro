import React, { useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './BookAppointments.css';

const BookAppointments = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedSubService, setSelectedSubService] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedStylist, setSelectedStylist] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);

  const services = [
    {
      id: 1,
      name: 'Haircut & Styling',
      duration: '60 min',
      // price: '₹1000',
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFpcmN1dHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=80',
      description: 'Professional haircut and styling with consultation',
      category: 'Hair'
    },
    {
      id: 2,
      name: 'Hair Coloring',
      duration: '120 min',
      // price: '₹5000',
      image: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFpciUyMGNvbG9yaW5nfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=80',
      description: 'Full hair coloring with premium products',
      category: 'Hair'
    },
    {
      id: 3,
      name: 'Hair Treatment',
      duration: '45 min',
      // price: '₹1500',
      image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGhhaXIlMjB0cmVhdG1lbnR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=80',
      description: 'Deep conditioning and repair treatment',
      category: 'Hair'
    },
    {
      id: 4,
      name: 'Manicure',
      duration: '45 min',
      // price: '₹800',
      image: 'https://images.unsplash.com/photo-1604658243847-17375af581fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFuaWN1cmV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=80',
      description: 'Classic manicure with grooming and polish',
      category: 'Nails'
    },
    {
      id: 5,
      name: 'Pedicure',
      duration: '60 min',
      // price: '₹1200',
      image: 'https://images.unsplash.com/photo-1607778833979-4a87d867a8d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVkaWN1cmV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=80',
      description: 'Relaxing pedicure with foot massage',
      category: 'Nails'
    },
    {
      id: 6,
      name: 'Facial',
      duration: '75 min',
      // price: '₹2500',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZmFjaWFsfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=80',
      description: 'Revitalizing facial treatment with massage',
      category: 'Skincare'
    },
    {
      id: 7,
      name: 'Bridal Makeup',
      duration: '90 min',
      // price: '₹8000',
      image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFrZXVwfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=80',
      description: 'Professional bridal makeup application',
      category: 'Makeup'
    },
    {
      id: 8,
      name: 'Spa Massage',
      duration: '60 min',
      // price: '₹3000',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3BhJTIwbWFzc2FnZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=80',
      description: 'Relaxing full body massage therapy',
      category: 'Spa'
    }
  ];

  const subServices = {
    1: [ // Haircut & Styling sub-services
      { id: 1, name: 'Step Cut', duration: '60 min', price: '₹1000', description: 'Layered cut creating steps in your hair' },
      { id: 2, name: 'Layer Cut', duration: '60 min', price: '₹1200', description: 'Professional layered haircut for volume' },
      { id: 3, name: 'U-Cut', duration: '60 min', price: '₹1100', description: 'U-shaped haircut for beautiful framing' },
      { id: 4, name: 'V-Cut', duration: '60 min', price: '₹1100', description: 'V-shaped haircut for thin hair' },
      { id: 5, name: 'Bob Cut', duration: '45 min', price: '₹900', description: 'Classic bob haircut' },
      { id: 6, name: 'Pixie Cut', duration: '45 min', price: '₹800', description: 'Short and stylish pixie cut' }
    ],
    2: [ // Hair Coloring sub-services
      { id: 1, name: 'Full Color', duration: '120 min', price: '₹5000', description: 'Complete hair coloring' },
      { id: 2, name: 'Highlights', duration: '90 min', price: '₹3500', description: 'Strategic highlight placement' },
      { id: 3, name: 'Balayage', duration: '150 min', price: '₹6000', description: 'Free-hand coloring technique' },
      { id: 4, name: 'Ombre', duration: '120 min', price: '₹4500', description: 'Gradient color effect' },
      { id: 5, name: 'Root Touch Up', duration: '60 min', price: '₹2000', description: 'Root coloring service' }
    ],
    3: [ // Hair Treatment sub-services
      { id: 1, name: 'Keratin Treatment', duration: '90 min', price: '₹3000', description: 'Smoothing keratin treatment' },
      { id: 2, name: 'Hair Spa', duration: '60 min', price: '₹1500', description: 'Relaxing hair spa' },
      { id: 3, name: 'Protein Treatment', duration: '45 min', price: '₹1800', description: 'Hair protein treatment' },
      { id: 4, name: 'Scalp Treatment', duration: '45 min', price: '₹1200', description: 'Specialized scalp care' }
    ],
    4: [ // Manicure sub-services
      { id: 1, name: 'Classic Manicure', duration: '45 min', price: '₹800', description: 'Basic manicure service' },
      { id: 2, name: 'French Manicure', duration: '60 min', price: '₹1200', description: 'French tip style' },
      { id: 3, name: 'Gel Manicure', duration: '75 min', price: '₹1500', description: 'Long-lasting gel polish' },
      { id: 4, name: 'Spa Manicure', duration: '60 min', price: '₹1000', description: 'Luxury spa manicure' }
    ],
    5: [ // Pedicure sub-services
      { id: 1, name: 'Classic Pedicure', duration: '60 min', price: '₹1200', description: 'Basic pedicure service' },
      { id: 2, name: 'Spa Pedicure', duration: '75 min', price: '₹1800', description: 'Luxury spa pedicure' },
      { id: 3, name: 'Gel Pedicure', duration: '90 min', price: '₹2000', description: 'Long-lasting gel polish' },
      { id: 4, name: 'Medical Pedicure', duration: '60 min', price: '₹1500', description: 'Therapeutic foot care' }
    ],
    6: [ // Facial sub-services
      { id: 1, name: 'Gold Facial', duration: '90 min', price: '₹3500', description: 'Luxury gold treatment' },
      { id: 2, name: 'Fruit Facial', duration: '75 min', price: '₹2500', description: 'Natural fruit extracts' },
      { id: 3, name: 'Anti-Aging Facial', duration: '90 min', price: '₹4000', description: 'Age-defying treatment' },
      { id: 4, name: 'Acne Control Facial', duration: '75 min', price: '₹3000', description: 'Acne treatment facial' }
    ],
    7: [ // Bridal Makeup sub-services
      { id: 1, name: 'Engagement Makeup', duration: '120 min', price: '₹6000', description: 'Engagement ceremony makeup' },
      { id: 2, name: 'Wedding Day Makeup', duration: '150 min', price: '₹8000', description: 'Complete wedding makeup' },
      { id: 3, name: 'Reception Makeup', duration: '120 min', price: '₹7000', description: 'Reception event makeup' },
      { id: 4, name: 'Trial Makeup', duration: '90 min', price: '₹3000', description: 'Makeup trial session' }
    ],
    8: [ // Spa Massage sub-services
      { id: 1, name: 'Swedish Massage', duration: '60 min', price: '₹3000', description: 'Relaxing Swedish technique' },
      { id: 2, name: 'Deep Tissue Massage', duration: '60 min', price: '₹3500', description: 'Deep tissue therapy' },
      { id: 3, name: 'Aromatherapy Massage', duration: '75 min', price: '₹4000', description: 'Essential oil massage' },
      { id: 4, name: 'Hot Stone Massage', duration: '90 min', price: '₹4500', description: 'Hot stone therapy' }
    ]
  };

  const stylists = [
    { 
      id: 1, 
      name: 'Shraddha', 
      specialty: 'Coloring Expert',
      experience: '8 years',
      image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFpciUyMHN0eWxpc3R8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=80',
      rating: '4.9',
      reviews: '127'
    },
    { 
      id: 2, 
      name: 'Sagar', 
      specialty: 'Men\'s Grooming',
      experience: '6 years',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHJhbmRvbSUyMHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=80',
      rating: '4.8',
      reviews: '89'
    },
    { 
      id: 3, 
      name: 'Sampreet', 
      specialty: 'Bridal & Events',
      experience: '10 years',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3R5bGlzdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=80',
      rating: '5.0',
      reviews: '203'
    },
    { 
      id: 4, 
      name: 'Pratham', 
      specialty: 'Hair Treatments',
      experience: '7 years',
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHN0eWxpc3R8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=80',
      rating: '4.7',
      reviews: '95'
    }
  ];

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
    '06:00 PM', '06:30 PM', '07:00 PM'
  ];

  // Generate next 14 days for calendar
  const getNextDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push({
        date: date.toISOString().split('T')[0],
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        number: date.getDate(),
        month: date.toLocaleDateString('en-US', { month: 'short' }),
        isToday: i === 0
      });
    }
    return days;
  };

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setSelectedSubService(null); // Reset sub-service when main service changes
    setCurrentStep(2); // Go to Sub-service selection
  };

  const handleSubServiceSelect = (subService) => {
    setSelectedSubService(subService);
    setCurrentStep(3); // Go to Stylist selection
  };

  const handleStylistSelect = (stylist) => {
    setSelectedStylist(stylist);
    // Automatically navigate to date and time selection
    setCurrentStep(4);
  };

  const handleAnyStylistSelect = () => {
    setSelectedStylist(null);
    // Automatically navigate to date and time selection
    setCurrentStep(4);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
  };

  const handleBookAppointment = () => {
    if (selectedService && selectedSubService && selectedDate && selectedTime) {
     toast.success(`🎉 Appointment booked successfully!`, {
  position: "top-center",
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
});
      // Reset form
      setSelectedService(null);
      setSelectedSubService(null);
      setSelectedDate('');
      setSelectedTime('');
      setSelectedStylist(null);
      setCurrentStep(1);
    }
  };

  const nextDays = getNextDays();

  const goToStep = (step) => {
    if (step < currentStep) {
      setCurrentStep(step);
    }
  };

  // Group services into rows of 3
  const serviceRows = [];
  for (let i = 0; i < services.length; i += 3) {
    serviceRows.push(services.slice(i, i + 3));
  }

  return (
    <div className="book-appointments">
      <div className="container">
        <div className="booking-content">
          <div className="booking-header">
            <h1>Book Your Perfect Look</h1>
            <p className="subtitle">Transform your style with our expert beauty professionals</p>
          </div>

          {/* Progress Steps - Updated with Sub-service Step */}
          <div className="progress-steps">
            <div 
              className={`step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}
              onClick={() => goToStep(1)}
            >
              <span>{currentStep > 1 ? '✓' : '1'}</span>
              <p>Service</p>
            </div>
            <div 
              className={`step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}
              onClick={() => goToStep(2)}
            >
              <span>{currentStep > 2 ? '✓' : '2'}</span>
              <p>Sub-Service</p>
            </div>
            <div 
              className={`step ${currentStep >= 3 ? 'active' : ''} ${currentStep > 3 ? 'completed' : ''}`}
              onClick={() => goToStep(3)}
            >
              <span>{currentStep > 3 ? '✓' : '3'}</span>
              <p>Stylist</p>
            </div>
            <div 
              className={`step ${currentStep >= 4 ? 'active' : ''} ${currentStep > 4 ? 'completed' : ''}`}
              onClick={() => goToStep(4)}
            >
              <span>{currentStep > 4 ? '✓' : '4'}</span>
              <p>Date and Time</p>
            </div>
            <div className={`step ${currentStep >= 5 ? 'active' : ''}`}>
              <span>5</span>
              <p>Confirm</p>
            </div>
          </div>

          <div className="booking-steps-full">
            {/* Step 1: Service Selection */}
            {currentStep === 1 && (
              <div className="step-content">
                <div className="step-header">
                  <h3>Select Your Service</h3>
                  <p>Choose the perfect service for your needs</p>
                </div>
                <div className="service-banner-container">
                  {serviceRows.map((row, rowIndex) => (
                    <div key={rowIndex} className="service-banner-row">
                      {row.map(service => (
                        <div
                          key={service.id}
                          className={`service-banner ${selectedService?.id === service.id ? 'selected' : ''}`}
                          onClick={() => handleServiceSelect(service)}
                        >
                          <div 
                            className="banner-background"
                            style={{ backgroundImage: `url(${service.image})` }}
                          >
                            <div className="banner-overlay">
                              <div className="banner-content">
                                <div className="banner-header">
                                  <span className="service-category">{service.category}</span>
                                </div>
                                <div className="banner-body">
                                  <h4 className="banner-title">{service.name}</h4>
                                  <p className="banner-description">{service.description}</p>
                                </div>
                                <div className="banner-footer">
                                  <div className="service-features">
                                    <span>✨ Premium Products</span>
                                    <span>💆 Expert Service</span>
                                  </div>
                                  <div className="service-price">{service.price}</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Sub-Service Selection */}
            {currentStep === 2 && selectedService && (
              <div className="step-content">
                <div className="step-header">
                  <h3>Select Your {selectedService.name} Style</h3>
                  <p>Choose the specific style or treatment you prefer</p>
                </div>
                
                <div className="sub-service-container">
                  <div className="selected-service-preview">
                    <div 
                      className="preview-image"
                      style={{ backgroundImage: `url(${selectedService.image})` }}
                    ></div>
                    <div className="preview-info">
                      <h4>{selectedService.name}</h4>
                      <p>{selectedService.description}</p>
                    </div>
                  </div>

                  <div className="sub-service-grid">
                    {subServices[selectedService.id]?.map(subService => (
                      <div
                        key={subService.id}
                        className={`sub-service-card ${selectedSubService?.id === subService.id ? 'selected' : ''}`}
                        onClick={() => handleSubServiceSelect(subService)}
                      >
                        <div className="sub-service-content">
                          <div className="sub-service-header">
                            <h5>{subService.name}</h5>
                            <span className="sub-service-price">{subService.price}</span>
                          </div>
                          <p className="sub-service-description">{subService.description}</p>
                          <div className="sub-service-footer">
                            <span className="sub-service-duration">⏱️ {subService.duration}</span>
                            <div className="sub-service-features">
                              <span>✨ Premium</span>
                              <span>💆 Professional</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Back Button */}
                <div className="continue-section">
                  <button 
                    className="back-btn"
                    onClick={() => setCurrentStep(1)}
                  >
                    ← Back to Services
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Stylist Selection */}
            {currentStep === 3 && (
              <div className="step-content">
                <div className="step-header">
                  <h3>Choose Your Stylist</h3>
                  <p>Select your preferred beauty expert</p>
                </div>
                
                <div className="stylist-banner-container">
                  <div className="stylist-banner-row">
                    {stylists.map(stylist => (
                      <div
                        key={stylist.id}
                        className={`stylist-banner ${selectedStylist?.id === stylist.id ? 'selected' : ''}`}
                        onClick={() => handleStylistSelect(stylist)}
                      >
                        <div 
                          className="stylist-banner-background"
                          style={{ backgroundImage: `url(${stylist.image})` }}
                        >
                          <div className="stylist-banner-overlay">
                            <div className="stylist-banner-content">
                              <div className="stylist-banner-header">
                                <span className="stylist-rating">⭐ {stylist.rating}</span>
                                <span className="stylist-experience">{stylist.experience}</span>
                              </div>
                              <div className="stylist-banner-body">
                                <h4 className="stylist-banner-name">{stylist.name}</h4>
                                <p className="stylist-banner-specialty">{stylist.specialty}</p>
                              </div>
                              <div className="stylist-banner-footer">
                                <div className="stylist-features">
                                  <span>🎓 {stylist.experience}</span>
                                  <span>💬 {stylist.reviews} reviews</span>
                                </div>
                                <div className="stylist-availability">
                                  <span>✅ Available</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Any Available Stylist Option */}
                  <div className="any-stylist-banner-container">
                    <div
                      className={`any-stylist-banner ${!selectedStylist ? 'selected' : ''}`}
                      onClick={handleAnyStylistSelect}
                    >
                      <div className="any-stylist-content">
                        <div className="any-stylist-icon">
                          <span>🎯</span>
                        </div>
                        <div className="any-stylist-info">
                          <h4>Any Available Stylist</h4>
                          <p>We'll assign the best fit for your service</p>
                          <div className="any-stylist-features">
                            <span>⚡ Quickest Availability</span>
                            <span>💎 Expert Match</span>
                            <span>🔄 Flexible Scheduling</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Back Button for Stylist Selection */}
                <div className="continue-section">
                  <button 
                    className="back-btn"
                    onClick={() => setCurrentStep(2)}
                  >
                    ← Back to Sub-Services
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Date & Time Selection */}
            {currentStep === 4 && (
              <div className="step-content">
                <div className="step-header">
                  <h3>Select Date & Time</h3>
                  <p>Choose when you'd like to visit us</p>
                </div>

                <div className="datetime-container">
                  {/* Date Section */}
                  <div className="date-section">
                    <h4>Select Date</h4>
                    <div className="calendar">
                      {nextDays.map(day => (
                        <div
                          key={day.date}
                          className={`calendar-day ${selectedDate === day.date ? 'selected' : ''} ${day.isToday ? 'today' : ''}`}
                          onClick={() => handleDateSelect(day.date)}
                        >
                          <span className="day-name">{day.day}</span>
                          <span className="day-number">{day.number}</span>
                          <span className="month">{day.month}</span>
                          {day.isToday && <span className="today-badge">Today</span>}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Time Section */}
                  <div className="time-section">
                    <h4>Available Time Slots</h4>
                    {!selectedDate ? (
                      <div className="time-placeholder">
                        <p>Please select a date first to see available time slots</p>
                      </div>
                    ) : (
                      <div className="time-slots">
                        {timeSlots.map(time => (
                          <button
                            key={time}
                            className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                            onClick={() => handleTimeSelect(time)}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Continue to Confirmation Button */}
                <div className="continue-section">
                  <button 
                    className="back-btn"
                    onClick={() => setCurrentStep(3)}
                  >
                    ← Back to Stylist Selection
                  </button>
                  <button 
                    className="continue-btn"
                    onClick={() => setCurrentStep(5)}
                    disabled={!selectedDate || !selectedTime}
                  >
                    Continue to Confirmation
                  </button>
                </div>
              </div>
            )}

            {/* Step 5: Confirmation */}
            {currentStep === 5 && (
              <div className="step-content">
                <div className="step-header">
                  <h3>Confirm Your Appointment</h3>
                  <p>Review your booking details before confirmation</p>
                </div>

                <div className="appointment-summary">
                  <div className="summary-header">
                    <h4>Appointment Summary</h4>
                    <div className="summary-edit" onClick={() => setCurrentStep(1)}>
                      ✏️ Edit
                    </div>
                  </div>
                  
                  <div className="summary-content">
                    {selectedService && selectedSubService && (
                      <div className="summary-service">
                        <div 
                          className="summary-image"
                          style={{ backgroundImage: `url(${selectedService.image})` }}
                        ></div>
                        <div className="summary-details">
                          <div className="service-main">
                            <h5>{selectedService.name}</h5>
                            <p className="sub-service-name">{selectedSubService.name}</p>
                            <p>{selectedSubService.description}</p>
                          </div>
                          <div className="service-meta">
                            <div className="meta-item">
                              <span>⏱️ Duration:</span>
                              <span>{selectedSubService.duration}</span>
                            </div>
                            <div className="meta-item">
                              <span>💰 Price:</span>
                              <span className="price">{selectedSubService.price}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div className="summary-info">
                      <div className="summary-item">
                        <span className="summary-icon">📅</span>
                        <div className="summary-text">
                          <span className="label" onClick={() => setCurrentStep(4)}>Date</span>
                          <span className="value">{selectedDate}</span>
                        </div>
                      </div>
                      <div className="summary-item">
                        <span className="summary-icon">⏰</span>
                        <div className="summary-text">
                          <span className="label" onClick={() => setCurrentStep(4)}>Time</span>
                          <span className="value">{selectedTime}</span>
                        </div>
                      </div>
                      <div className="summary-item">
                        <span className="summary-icon">💇</span>
                        <div className="summary-text">
                          <span className="label" onClick={() => setCurrentStep(3)}>Stylist</span>
                          <span className="value">
                            {selectedStylist ? selectedStylist.name : 'Any Available Stylist'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="summary-divider"></div>
                      
                      <div className="summary-item total">
                        <span className="label">Total Amount</span>
                        <span className="value total-price">{selectedSubService?.price}</span>
                      </div>
                    </div>
                  </div>
                  
                  <button className="confirm-btn" onClick={handleBookAppointment}>
                    <span>🎉 Confirm Appointment</span>
                    <span>Secure your booking</span>
                  </button>
                  
                  <div className="booking-guarantee">
                    <div className="guarantee-item">
                      <span>🔒</span>
                      <span>Secure Booking</span>
                    </div>
                    <div className="guarantee-item">
                      <span>🔄</span>
                      <span>Free Cancellation</span>
                    </div>
                    <div className="guarantee-item">
                      <span>⭐</span>
                      <span>Quality Guaranteed</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

    <ToastContainer />
    </div>
  );
};

export default BookAppointments; 