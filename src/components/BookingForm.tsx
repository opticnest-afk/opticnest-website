import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Clock, Check, ArrowRight, ArrowLeft, Search, Info, CheckCircle } from 'lucide-react';

const showrooms = [
  {
    id: 'hsr',
    name: 'HSR Layout Branch',
    address: 'No. 2340/24, Sector 2, 17th Cross, 24th Main Road, HSR Layout, Bengaluru, Karnataka 560102 (Opposite Sri Basaveshwara Gayatri Temple)',
    phone: '+91 80 6291 5507',
    email: 'hsr@opticnest.com',
    hours: '10:00 AM - 9:30 PM (Daily)',
    distance: '0.3 miles away',
    coordinates: { x: 220, y: 270 },
    lat: 12.9143,
    lon: 77.6432,
    googleMapsUrl: 'https://maps.app.goo.gl/qFFSQmndwJ6QKty9A?g_st=ic'
  },
  {
    id: 'sarjapur',
    name: 'Sarjapur Main Road Branch',
    address: 'No. 65/1C, Sarjapur Main Road, Kaikondrahalli, Bengaluru, Karnataka 560035 (Opposite Muthoot Finance, Next to Airtel Store)',
    phone: '+91 98860 09067',
    email: 'sarjapur@opticnest.com',
    hours: '10:00 AM - 9:30 PM (Daily)',
    distance: '1.2 miles away',
    coordinates: { x: 290, y: 250 },
    lat: 12.9065,
    lon: 77.6766,
    googleMapsUrl: 'https://maps.app.goo.gl/8wRZdn3Ey7VcUEJb9?g_st=ic'
  },
  {
    id: 'hosa',
    name: 'Hosa Road Branch',
    address: 'Ground Floor, KCR Complex, Survey No. 45/10, New No. 10/1, Parappana Agrahara, Hosa Road, Electronic City, Bengaluru, Karnataka 560100 (Opposite Sashti Cafe)',
    phone: '+91 99804 92795',
    email: 'hosa@opticnest.com',
    hours: '10:00 AM - 9:30 PM (Daily)',
    distance: '2.5 miles away',
    coordinates: { x: 200, y: 330 },
    lat: 12.8884,
    lon: 77.6730,
    googleMapsUrl: 'https://maps.app.goo.gl/TZkrmjB5TWzqpkPz5?g_st=ic'
  },
  {
    id: 'whitefield',
    name: 'Whitefield Branch',
    address: 'Shop No. 1, Varthur Main Road, Ramagondanahalli, Whitefield, Bengaluru, Karnataka 560066 (Opposite Sigma Soft Tech Park)',
    phone: '+91 98809 99557',
    email: 'whitefield@opticnest.com',
    hours: '10:00 AM - 9:30 PM (Daily)',
    distance: '4.1 miles away',
    coordinates: { x: 320, y: 140 },
    lat: 12.9540,
    lon: 77.7280,
    googleMapsUrl: 'https://maps.app.goo.gl/oqJcLodrV94yrvgC8?g_st=ic'
  }
];

// Haversine formula to compute distance in kilometers
const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};



const services = [
  {
    id: 'adult',
    title: 'Adult eye test',
    subtitle: 'For customers who are 16 and over.',
    desc: 'Includes an advanced clinical vision assessment and customized frame styling consultation.',
    duration: '45 mins',
  },
  {
    id: 'child',
    title: 'Child eye test',
    subtitle: 'A parent or guardian should be present.',
    desc: 'Adaptable visual assessment tailored to children, screening eye muscle alignment and digital fatigue strains.',
    duration: '30 mins',
  },
  {
    id: 'contact',
    title: 'Contact lens consultation and trial',
    subtitle: 'For new wearers of contact lenses or those customers wishing to change their contact lenses.',
    desc: 'Includes digital corneal curvature mapping, personalized lens fitting trials, and hydration comfort tests.',
    duration: '45 mins',
  },
];

const timeSlots = [
  '10:15', '10:45', '11:15', '11:45',
  '12:15', '12:45', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30',
  '17:00', '17:30', '18:00'
];

const getNext7Days = () => {
  const days = [];
  const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push({
      dateStr: d.toISOString().split('T')[0],
      dayName: weekdayNames[d.getDay()],
      dayNum: d.getDate(),
      monthName: monthNames[d.getMonth()],
      year: d.getFullYear(),
    });
  }
  return days;
};

export const BookingForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Selection states
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  
  // Who form details
  const [formDetails, setFormDetails] = useState({
    title: '',
    firstName: '',
    lastName: '',
    dob: '',
    phone: '',
    email: '',
    specialRequests: '',
    bestTimeToCall: 'Anytime'
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [randomRef, setRandomRef] = useState('');

  // Geolocation states
  const [showroomDistances, setShowroomDistances] = useState<Record<string, string>>({});
  const [geoLocating, setGeoLocating] = useState(false);
  const [locationButtonText, setLocationButtonText] = useState('');

  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const dates = getNext7Days();

  // Query live slots availability from Firebase
  useEffect(() => {
    if (!selectedLocation || !selectedDate) {
      setAvailableSlots([]);
      return;
    }

    const firebaseUrl = import.meta.env.VITE_FIREBASE_FUNCTIONS_URL || '';
    if (!firebaseUrl) {
      setAvailableSlots(timeSlots); // Mock fallback
      return;
    }

    setSlotsLoading(true);
    fetch(`${firebaseUrl}/getAvailableSlots?date=${selectedDate}&showroom=${selectedLocation}`)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (data && data.slots) {
          setAvailableSlots(data.slots);
        } else {
          setAvailableSlots(timeSlots);
        }
        setSlotsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load live slots, using local default:", err);
        setAvailableSlots(timeSlots); // Safe fallback
        setSlotsLoading(false);
      });
  }, [selectedDate, selectedLocation]);

  const calculateAndSelectClosest = (lat: number, lon: number) => {
    const newDistances: Record<string, string> = {};
    let closestId = '';
    let minDistance = Infinity;

    showrooms.forEach((store) => {
      const distance = calculateDistance(lat, lon, store.lat, store.lon);
      newDistances[store.id] = `${distance.toFixed(1)} km away`;
      if (distance < minDistance) {
        minDistance = distance;
        closestId = store.id;
      }
    });

    setShowroomDistances(newDistances);
    if (closestId) {
      setSelectedLocation(closestId);
    }
  };

  const fallbackIpLocation = () => {
    console.log("Attempting silent IP-based geolocation fallback...");
    fetch('https://ipapi.co/json/')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.latitude && data.longitude) {
          calculateAndSelectClosest(data.latitude, data.longitude);
        } else {
          showTempError();
        }
        setGeoLocating(false);
      })
      .catch((err) => {
        console.error("IP geolocation error:", err);
        showTempError();
        setGeoLocating(false);
      });
  };

  const showTempError = () => {
    setLocationButtonText('Location unavailable');
    setTimeout(() => {
      setLocationButtonText('');
    }, 3000);
  };

  const handleGeoLocation = () => {
    setGeoLocating(true);
    setLocationButtonText('');

    if (!navigator.geolocation) {
      fallbackIpLocation();
      return;
    }

    const geoTimeout = setTimeout(() => {
      console.warn("Browser GPS timed out, falling back to IP...");
      fallbackIpLocation();
    }, 4500);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        clearTimeout(geoTimeout);
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        calculateAndSelectClosest(lat, lon);
        setGeoLocating(false);
      },
      (error) => {
        clearTimeout(geoTimeout);
        console.warn("Browser Geolocation failed, falling back to IP...", error);
        fallbackIpLocation();
      },
      { enableHighAccuracy: true, timeout: 4000, maximumAge: 0 }
    );
  };

  // Filter showrooms based on search query
  const filteredShowrooms = showrooms.filter(store => 
    store.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    store.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleNextStep = () => {
    if (step === 1 && !selectedLocation) return;
    if (step === 2 && !selectedService) return;
    if (step === 3 && (!selectedDate || !selectedTime)) return;
    
    setStep(step + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackStep = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLocationSelect = (id: string) => {
    setSelectedLocation(id);
    // Auto-advance to Step 2
    setTimeout(() => {
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
  };

  const handleServiceSelect = (id: string) => {
    setSelectedService(id);
    // Auto-advance to Step 3
    setTimeout(() => {
      setStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    // Auto-advance to Step 4
    setTimeout(() => {
      setStep(4);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formDetails.firstName || !formDetails.lastName || !formDetails.dob || !formDetails.phone || !formDetails.email) {
      alert('Please fill out all required fields.');
      return;
    }

    setLoading(true);

    const firebaseUrl = import.meta.env.VITE_FIREBASE_FUNCTIONS_URL || '';
    if (!firebaseUrl) {
      // Local dev/testing mock submission
      const mockRef = `ON-${Math.floor(100000 + Math.random() * 900000)}`;
      setRandomRef(mockRef);
      setTimeout(() => {
        setLoading(false);
        setIsSubmitted(true);
        setStep(5);
      }, 1500);
      return;
    }

    const payload = {
      showroom_id: selectedLocation,
      showroom_name: selectedStoreDetails?.name || '',
      showroom_phone: selectedStoreDetails?.phone || '',
      showroom_email: selectedStoreDetails?.email || '',
      service_id: selectedService,
      service_title: selectedServiceDetails?.title || '',
      appointment_date: selectedDate,
      appointment_time: selectedTime,
      firstName: formDetails.firstName,
      lastName: formDetails.lastName,
      dob: formDetails.dob,
      phone: formDetails.phone,
      email: formDetails.email,
      specialRequests: formDetails.specialRequests,
      bestTimeToCall: formDetails.bestTimeToCall
    };

    fetch(`${firebaseUrl}/bookAppointment`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload)
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to book appointment on server");
        }
        return res.json();
      })
      .then((data) => {
        if (data && data.refCode) {
          setRandomRef(data.refCode);
        } else {
          setRandomRef(`ON-${Math.floor(100000 + Math.random() * 900000)}`);
        }
        setLoading(false);
        setIsSubmitted(true);
        setStep(5);
      })
      .catch((err) => {
        console.error("Booking error:", err);
        alert("There was an error scheduling your appointment. Please try again or call the studio directly.");
        setLoading(false);
      });
  };

  const selectedStoreDetails = showrooms.find(s => s.id === selectedLocation);
  const selectedServiceDetails = services.find(s => s.id === selectedService);

  // Render top indicator bar
  const renderIndicator = () => {
    const stepsList = [
      { num: 1, label: 'Where' },
      { num: 2, label: 'What' },
      { num: 3, label: 'When' },
      { num: 4, label: 'Who' }
    ];

    return (
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        width: '100%', 
        maxWidth: '700px', 
        margin: '0 auto 3rem auto',
        padding: '0 1rem',
      }} className="wizard-indicators">
        {stepsList.map((s, idx) => {
          const isCompleted = step > s.num;
          const isActive = step === s.num;
          
          return (
            <React.Fragment key={s.num}>
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem', 
                  position: 'relative',
                  cursor: step > s.num ? 'pointer' : 'default'
                }}
                onClick={() => {
                  if (step > s.num) {
                    setStep(s.num);
                  }
                }}
              >
                {/* Circle */}
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  transition: 'all 0.3s ease',
                  border: isCompleted || isActive 
                    ? '1px solid var(--color-gold)' 
                    : '1px solid rgba(255, 255, 255, 0.15)',
                  backgroundColor: isCompleted 
                    ? 'var(--color-gold)' 
                    : isActive 
                      ? 'rgba(242, 195, 25, 0.1)' 
                      : 'rgba(255, 255, 255, 0.02)',
                  color: isCompleted 
                    ? '#050505' 
                    : isActive 
                      ? 'var(--color-gold)' 
                      : 'var(--color-muted)',
                }}>
                  {isCompleted ? <Check size={14} strokeWidth={3} /> : s.num}
                </div>
                
                {/* Text Label */}
                <span style={{
                  fontSize: '0.85rem',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive 
                    ? 'var(--color-white)' 
                    : isCompleted 
                      ? 'rgba(255, 255, 255, 0.7)' 
                      : 'var(--color-muted)',
                  letterSpacing: '0.05em',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                }} className="indicator-label">
                  {s.label}
                </span>
              </div>
              
              {/* Line Divider */}
              {idx < stepsList.length - 1 && (
                <div style={{
                  flex: 1,
                  height: '1px',
                  backgroundColor: step > s.num ? 'var(--color-gold)' : 'rgba(255, 255, 255, 0.1)',
                  margin: isMobile ? '0 0.5rem' : '0 1.5rem',
                  transition: 'all 0.3s ease',
                }} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  };

  return (
    <div style={{ width: '100%', position: 'relative' }}>
      {step <= 4 && renderIndicator()}

      <AnimatePresence mode="wait">
        {/* STEP 1: LOCATE THE STORE */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-title)', color: 'var(--color-white)', fontWeight: 300 }}>
                Your nearest stores
              </h2>
              <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                Select an Optic Nest studio location in Bengaluru to start your luxury consultation booking.
              </p>
            </div>

            <div className="luxury-grid" style={{ gap: '2.5rem', alignItems: 'start' }}>
              {/* Left Column: Search + Store Cards */}
              <div style={{ gridColumn: isMobile ? 'span 12' : 'span 7', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                
                {/* Search Inputs */}
                <div 
                  className="glass-panel" 
                  style={{ 
                    padding: '1.5rem', 
                    borderRadius: '12px', 
                    backgroundColor: 'rgba(18, 18, 18, 0.4)',
                    border: '1px solid var(--border-white)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem'
                  }}
                >
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <Search size={18} color="rgba(255, 255, 255, 0.3)" style={{ position: 'absolute', left: '1rem' }} />
                    <input
                      type="text"
                      placeholder="Search by area (e.g. HSR, Sarjapur, Hosa)..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{
                        width: '100%',
                        backgroundColor: 'rgba(5, 5, 5, 0.5)',
                        border: '1px solid var(--border-white)',
                        borderRadius: '8px',
                        padding: '0.85rem 1rem 0.85rem 2.75rem',
                        color: 'var(--color-white)',
                        fontSize: '0.95rem',
                        outline: 'none',
                        transition: 'border-color 0.3s ease',
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--color-gold)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--border-white)'}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleGeoLocation}
                    disabled={geoLocating}
                    className="btn-secondary"
                    style={{ 
                      width: '100%', 
                      padding: '0.75rem', 
                      fontSize: '0.8rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      cursor: geoLocating ? 'not-allowed' : 'pointer',
                      opacity: geoLocating ? 0.7 : 1
                    }}
                  >
                    <MapPin size={14} color="var(--color-gold)" />
                    {geoLocating ? 'Locating closest store...' : (locationButtonText || 'Use my current location')}
                  </button>
                </div>

                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em', fontWeight: 600 }}>
                  Available Showrooms ({filteredShowrooms.length})
                </span>

                {/* Showroom Cards */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {filteredShowrooms.map((store) => {
                    const isSelected = selectedLocation === store.id;
                    return (
                      <div
                        key={store.id}
                        onClick={() => setSelectedLocation(store.id)}
                        className="glass-panel"
                        style={{
                          padding: '1.75rem',
                          borderRadius: '16px',
                          backgroundColor: isSelected ? 'rgba(242, 195, 25, 0.04)' : 'rgba(5, 5, 5, 0.2)',
                          border: isSelected ? '1px solid var(--color-gold)' : '1px solid var(--border-white)',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          position: 'relative',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                          <div>
                            <h3 style={{ fontSize: '1.15rem', color: 'var(--color-white)', fontWeight: 500 }}>{store.name}</h3>
                            <span style={{ fontSize: '0.7rem', color: 'var(--color-gold)', display: 'inline-block', marginTop: '0.15rem' }}>
                              📍 {showroomDistances[store.id] || store.distance}
                            </span>
                          </div>
                          
                          {isSelected && (
                            <span style={{ 
                              backgroundColor: 'var(--color-gold)', 
                              color: '#050505', 
                              padding: '0.2rem 0.6rem', 
                              borderRadius: '20px', 
                              fontSize: '0.65rem', 
                              fontWeight: 700,
                              textTransform: 'uppercase',
                              letterSpacing: '0.05em'
                            }}>
                              Selected
                            </span>
                          )}
                        </div>

                        <p style={{ fontSize: '0.8rem', color: 'var(--color-grey)', opacity: 0.8, lineHeight: 1.5, marginBottom: '1.25rem' }}>
                          {store.address}
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem', fontSize: '0.75rem', color: 'var(--color-muted)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Phone size={12} color="var(--color-gold)" />
                            <span>{store.phone}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Clock size={12} color="var(--color-gold)" />
                            <span>{store.hours}</span>
                          </div>
                        </div>

                        {isSelected && (
                          <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                            <a
                              href={store.googleMapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="btn-secondary"
                              style={{ 
                                padding: '0.6rem 1.25rem', 
                                fontSize: '0.75rem', 
                                textDecoration: 'none',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.35rem',
                                cursor: 'pointer'
                              }}
                            >
                              🗺️ VIEW MAP
                            </a>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleLocationSelect(store.id);
                              }}
                              className="btn-primary"
                              style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem' }}
                            >
                              BOOK NOW
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {filteredShowrooms.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-muted)' }}>
                      No showrooms found matching "{searchQuery}"
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Stylized Vector Map */}
              {!isMobile && (
                <div style={{ gridColumn: 'span 5', position: 'sticky', top: '120px' }}>
                  <div
                    className="glass-panel"
                    style={{
                      width: '100%',
                      minHeight: '480px',
                      position: 'relative',
                      backgroundColor: 'rgba(5, 5, 5, 0.4)',
                      border: '1px solid var(--border-white)',
                      borderRadius: '24px',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '1.5rem',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        opacity: 0.08,
                        backgroundImage: 'linear-gradient(rgba(242,195,25,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(242,195,25,0.2) 1px, transparent 1px)',
                        backgroundSize: '30px 30px',
                        pointerEvents: 'none',
                      }}
                    />

                    <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ zIndex: 2 }}>
                      <path d="M 50 120 Q 200 130 350 140" stroke="rgba(255,255,255,0.06)" strokeWidth="3" fill="none" />
                      <path d="M 80 50 L 320 350" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" fill="none" />
                      <path d="M 200 20 L 200 380" stroke="rgba(255,255,255,0.06)" strokeWidth="2.5" fill="none" />
                      <path d="M 30 280 L 370 280" stroke="rgba(255,255,255,0.04)" strokeWidth="1.5" fill="none" />
                      <path d="M 200 150 Q 280 180 340 220" stroke="rgba(242,195,25,0.08)" strokeWidth="1.5" fill="none" />
                      <path
                        d="M 100 50 Q 150 20 280 40 Q 380 100 350 240 Q 300 360 200 380 Q 80 350 50 240 Q 40 100 100 50 Z"
                        stroke="rgba(255,255,255,0.04)"
                        strokeWidth="1.2"
                        fill="none"
                      />

                      {showrooms.map((store) => {
                        const isSelected = selectedLocation === store.id;
                        return (
                          <g key={store.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedLocation(store.id)}>
                            <circle cx={store.coordinates.x} cy={store.coordinates.y} r={isSelected ? 16 : 10} fill={isSelected ? "rgba(242, 195, 25, 0.25)" : "rgba(242, 195, 25, 0.08)"} style={{ transition: 'all 0.3s ease' }} />
                            <circle cx={store.coordinates.x} cy={store.coordinates.y} r={5} fill={isSelected ? "var(--color-gold)" : "rgba(255,255,255,0.3)"} style={{ transition: 'all 0.3s ease' }} />
                            <text 
                              x={store.coordinates.x} 
                              y={store.coordinates.y - (isSelected ? 20 : 14)} 
                              textAnchor="middle" 
                              fill={isSelected ? "var(--color-gold)" : "rgba(255,255,255,0.7)"} 
                              fontSize="8" 
                              fontWeight={isSelected ? "bold" : "normal"} 
                              letterSpacing="0.05em"
                              style={{ transition: 'all 0.3s ease', fontFamily: 'var(--font-sans)' }}
                            >
                              {store.name.replace(' Branch', '').replace(' Main Road', '').toUpperCase()}
                            </text>
                          </g>
                        );
                      })}
                      <circle cx="200" cy="200" r="2" fill="rgba(255,255,255,0.3)" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* STEP 2: SELECT WHAT TYPE OF APPOINTMENT */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ maxWidth: '800px', margin: '0 auto' }}
          >
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-title)', color: 'var(--color-white)', fontWeight: 300 }}>
                Select an appointment
              </h2>
              <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                <strong>{selectedStoreDetails?.name}</strong> offers eye health and digital consultation styling.
              </p>
            </div>

            {/* Service Filters Tabs (No Hearing services included) */}
            <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '2.5rem' }}>
              <button
                style={{
                  padding: '1rem 2rem',
                  background: 'none',
                  border: 'none',
                  borderBottom: '2px solid var(--color-gold)',
                  color: 'var(--color-gold)',
                  fontFamily: 'var(--font-title)',
                  fontSize: '0.9rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  cursor: 'default',
                }}
              >
                👁️ Eye Health & Styling Services
              </button>
            </div>

            {/* Service Options Cards List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '3rem' }}>
              {services.map((srv) => {
                const isSelected = selectedService === srv.id;
                return (
                  <div
                    key={srv.id}
                    onClick={() => setSelectedService(srv.id)}
                    className="glass-panel"
                    style={{
                      padding: '2rem',
                      borderRadius: '16px',
                      backgroundColor: isSelected ? 'rgba(242, 195, 25, 0.04)' : 'rgba(5, 5, 5, 0.2)',
                      border: isSelected ? '1px solid var(--color-gold)' : '1px solid var(--border-white)',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      gap: '1.5rem',
                      alignItems: 'flex-start',
                      position: 'relative'
                    }}
                  >
                    {/* Select indicator bullet */}
                    <div style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      border: `1px solid ${isSelected ? 'var(--color-gold)' : 'rgba(255,255,255,0.3)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: '4px',
                      flexShrink: 0,
                      backgroundColor: isSelected ? 'var(--color-gold)' : 'transparent',
                    }}>
                      {isSelected && <Check size={10} color="#050505" strokeWidth={4} />}
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <h3 style={{ fontSize: '1.2rem', color: 'var(--color-white)', fontWeight: 500 }}>
                          {srv.title}
                        </h3>
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-gold)', opacity: 0.8 }}>
                          ⏱️ {srv.duration}
                        </span>
                      </div>

                      <h4 style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', margin: '0.35rem 0 0.75rem 0', fontWeight: 500 }}>
                        {srv.subtitle}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--color-grey)', opacity: 0.8, lineHeight: 1.6 }}>
                        {srv.desc}
                      </p>

                      {isSelected && (
                        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleServiceSelect(srv.id);
                            }}
                            className="btn-primary"
                            style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem' }}
                          >
                            SELECT & CONTINUE
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Information tooltip placeholder */}
                    <div style={{ color: 'rgba(255,255,255,0.35)', cursor: 'help' }} title="Click card to select">
                      <Info size={16} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2.5rem' }}>
              <button
                onClick={handleBackStep}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-grey)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem',
                }}
              >
                <ArrowLeft size={16} />
                Back to stores
              </button>

              <button
                onClick={handleNextStep}
                disabled={!selectedService}
                className="btn-primary"
                style={{
                  padding: '0.8rem 2rem',
                  fontSize: '0.8rem',
                  opacity: selectedService ? 1 : 0.5,
                  cursor: selectedService ? 'pointer' : 'not-allowed',
                }}
              >
                CONTINUE
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 3: WHEN IS A GOOD TIME */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ maxWidth: '750px', margin: '0 auto' }}
          >
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-title)', color: 'var(--color-white)', fontWeight: 300 }}>
                When is a good time?
              </h2>
              <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                Pick a time and date that works for you at our <strong>{selectedStoreDetails?.name}</strong>.
              </p>
            </div>

            <div 
              className="glass-panel" 
              style={{ 
                padding: '2.5rem', 
                borderRadius: '24px', 
                backgroundColor: 'rgba(10, 10, 10, 0.4)',
                border: '1px solid var(--border-white)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
              }}
            >
              {/* Month Header */}
              <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                fontSize: '1.25rem', 
                fontFamily: 'var(--font-title)', 
                color: 'var(--color-white)',
                marginBottom: '1.5rem',
                letterSpacing: '0.05em'
              }}>
                {dates[0] ? `${dates[0].monthName} ${dates[0].year}` : 'Select Date'}
              </div>

              {/* Dynamic Horizontal Dates Slider */}
              <div 
                style={{ 
                  display: 'flex', 
                  gap: '0.75rem', 
                  overflowX: 'auto', 
                  paddingBottom: '1.25rem', 
                  marginBottom: '2.5rem',
                  scrollbarWidth: 'thin',
                }} 
                className="date-strip-scroll"
              >
                {dates.map((d) => {
                  const isSelected = selectedDate === d.dateStr;
                  return (
                    <div
                      key={d.dateStr}
                      onClick={() => {
                        setSelectedDate(d.dateStr);
                        setSelectedTime(''); // Reset selected time on date change
                      }}
                      style={{
                        flex: '0 0 78px',
                        padding: '1.15rem 0.5rem',
                        borderRadius: '12px',
                        border: `1px solid ${isSelected ? 'var(--color-gold)' : 'rgba(255,255,255,0.08)'}`,
                        backgroundColor: isSelected ? 'rgba(242, 195, 25, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: isSelected ? 'var(--color-gold)' : 'rgba(255, 255, 255, 0.6)', fontWeight: 600 }}>
                        {d.dayName}
                      </div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 700, margin: '0.25rem 0', color: isSelected ? 'var(--color-white)' : '#e0e0e0' }}>
                        {d.dayNum}
                      </div>
                      <div style={{ fontSize: '0.6rem', height: '3px', width: '24px', backgroundColor: isSelected ? 'var(--color-gold)' : 'rgba(255,255,255,0.2)', margin: '0 auto', borderRadius: '2px' }} />
                    </div>
                  );
                })}
              </div>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem' }}>
                <span style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.65)', letterSpacing: '0.15em', fontWeight: 600, marginBottom: '1.5rem', textAlign: 'center' }}>
                  {selectedDate ? `Available Slots for ${new Date(selectedDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}` : 'Please select a date above'}
                </span>

                {/* Slots Grid */}
                {slotsLoading ? (
                  <div style={{ textAlign: 'center', padding: '3rem 0', color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
                    Loading live studio availability...
                  </div>
                ) : selectedDate && availableSlots.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '3rem 0', color: '#ff6666', fontSize: '0.9rem' }}>
                    All slots are fully booked for this date. Please select another date.
                  </div>
                ) : selectedDate && (
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: isMobile ? 'repeat(3, 1fr)' : 'repeat(5, 1fr)', 
                    gap: '0.75rem' 
                  }}>
                    {availableSlots.map((time) => {
                      const isSelected = selectedTime === time;
                      return (
                        <button
                          key={time}
                          onClick={() => handleTimeSelect(time)}
                          style={{
                            padding: '0.85rem 0',
                            borderRadius: '8px',
                            border: `1px solid ${isSelected ? 'var(--color-gold)' : 'rgba(255, 255, 255, 0.05)'}`,
                            backgroundColor: isSelected ? 'rgba(242, 195, 25, 0.15)' : 'rgba(255, 255, 255, 0.02)',
                            color: isSelected ? 'var(--color-gold)' : 'var(--color-grey)',
                            fontSize: '0.9rem',
                            fontWeight: isSelected ? 600 : 500,
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                          }}
                          onMouseEnter={(e) => {
                            if (!isSelected) {
                              e.currentTarget.style.borderColor = 'rgba(242, 195, 25, 0.4)';
                              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!isSelected) {
                              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)';
                            }
                          }}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Actions */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2.5rem' }}>
              <button
                onClick={handleBackStep}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-grey)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem',
                }}
              >
                <ArrowLeft size={16} />
                Back to service
              </button>

              <button
                onClick={handleNextStep}
                disabled={!selectedDate || !selectedTime}
                className="btn-primary"
                style={{
                  padding: '0.8rem 2rem',
                  fontSize: '0.8rem',
                  opacity: (selectedDate && selectedTime) ? 1 : 0.5,
                  cursor: (selectedDate && selectedTime) ? 'pointer' : 'not-allowed',
                }}
              >
                CONTINUE
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 4: WHO IS COMING */}
        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ maxWidth: '650px', margin: '0 auto' }}
          >
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-title)', color: 'var(--color-white)', fontWeight: 300 }}>
                Let us know who's coming
              </h2>
              <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                All fields marked with * are mandatory.
              </p>
            </div>

            <form 
              onSubmit={handleSubmit}
              className="glass-panel" 
              style={{ 
                padding: '2.5rem', 
                borderRadius: '24px', 
                backgroundColor: 'rgba(18, 18, 18, 0.6)',
                border: '1px solid var(--border-white)',
                boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column',
                gap: '2.25rem',
                position: 'relative'
              }}
            >
              {/* Selected Booking Info Summary banner */}
              <div style={{ 
                backgroundColor: 'rgba(242, 195, 25, 0.05)', 
                border: '1px solid rgba(242, 195, 25, 0.2)', 
                borderRadius: '12px', 
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                fontSize: '0.85rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-white)' }}>
                  <span>📍 Studio:</span>
                  <strong className="text-gold">{selectedStoreDetails?.name.replace(' Branch', '')}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-white)' }}>
                  <span>👁️ Service:</span>
                  <strong>{selectedServiceDetails?.title}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-white)' }}>
                  <span>📅 Schedule:</span>
                  <strong className="text-gold">
                    {selectedDate && new Date(selectedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} at {selectedTime}
                  </strong>
                </div>
              </div>

              {/* PERSONAL DETAILS SECTION */}
              <div>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--color-white)', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.6rem', marginBottom: '1.75rem', letterSpacing: '0.02em', fontWeight: 600 }}>
                  Personal details
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                  {/* Title Select */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                      Title*
                    </label>
                    <select
                      required
                      value={formDetails.title}
                      onChange={(e) => setFormDetails({ ...formDetails, title: e.target.value })}
                      style={{
                        width: '100%',
                        backgroundColor: 'rgba(5, 5, 5, 0.6)',
                        border: '1px solid var(--border-white)',
                        borderRadius: '8px',
                        padding: '0.8rem',
                        color: 'var(--color-white)',
                        fontSize: '0.95rem',
                        outline: 'none',
                      }}
                    >
                      <option value="">Please select</option>
                      <option value="Mr">Mr</option>
                      <option value="Mrs">Mrs</option>
                      <option value="Ms">Ms</option>
                      <option value="Miss">Miss</option>
                      <option value="Dr">Dr</option>
                      <option value="Prof">Prof</option>
                    </select>
                  </div>

                  {/* Grid for First name / Last name */}
                  <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '1.5rem' }}>
                    <div style={{ position: 'relative' }}>
                      <input
                        type="text"
                        required
                        value={formDetails.firstName}
                        onChange={(e) => setFormDetails({ ...formDetails, firstName: e.target.value })}
                        onFocus={() => setFocusedField('firstName')}
                        onBlur={() => setFocusedField(null)}
                        style={{
                          width: '100%',
                          background: 'none',
                          border: 'none',
                          borderBottom: `1px solid ${focusedField === 'firstName' ? 'var(--color-gold)' : 'var(--border-white)'}`,
                          color: 'var(--color-white)',
                          fontSize: '0.95rem',
                          padding: '0.75rem 0',
                          outline: 'none',
                          transition: 'border-color 0.3s ease',
                        }}
                      />
                      <label style={{
                        position: 'absolute',
                        left: 0,
                        top: formDetails.firstName || focusedField === 'firstName' ? '-12px' : '10px',
                        fontSize: formDetails.firstName || focusedField === 'firstName' ? '0.7rem' : '0.9rem',
                        color: focusedField === 'firstName' ? 'var(--color-gold)' : 'rgba(255, 255, 255, 0.6)',
                        transition: 'all 0.3s ease',
                        pointerEvents: 'none',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}>
                        First name*
                      </label>
                    </div>

                    <div style={{ position: 'relative' }}>
                      <input
                        type="text"
                        required
                        value={formDetails.lastName}
                        onChange={(e) => setFormDetails({ ...formDetails, lastName: e.target.value })}
                        onFocus={() => setFocusedField('lastName')}
                        onBlur={() => setFocusedField(null)}
                        style={{
                          width: '100%',
                          background: 'none',
                          border: 'none',
                          borderBottom: `1px solid ${focusedField === 'lastName' ? 'var(--color-gold)' : 'var(--border-white)'}`,
                          color: 'var(--color-white)',
                          fontSize: '0.95rem',
                          padding: '0.75rem 0',
                          outline: 'none',
                          transition: 'border-color 0.3s ease',
                        }}
                      />
                      <label style={{
                        position: 'absolute',
                        left: 0,
                        top: formDetails.lastName || focusedField === 'lastName' ? '-12px' : '10px',
                        fontSize: formDetails.lastName || focusedField === 'lastName' ? '0.7rem' : '0.9rem',
                        color: focusedField === 'lastName' ? 'var(--color-gold)' : 'rgba(255, 255, 255, 0.6)',
                        transition: 'all 0.3s ease',
                        pointerEvents: 'none',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}>
                        Last name*
                      </label>
                    </div>
                  </div>

                  {/* Date of Birth */}
                  <div style={{ position: 'relative' }}>
                    <input
                      type="date"
                      required
                      value={formDetails.dob}
                      onChange={(e) => setFormDetails({ ...formDetails, dob: e.target.value })}
                      onFocus={() => setFocusedField('dob')}
                      onBlur={() => setFocusedField(null)}
                      style={{
                        width: '100%',
                        background: 'none',
                        border: 'none',
                        borderBottom: `1px solid ${focusedField === 'dob' ? 'var(--color-gold)' : 'var(--border-white)'}`,
                        color: formDetails.dob ? 'var(--color-white)' : 'rgba(255, 255, 255, 0.2)',
                        fontSize: '0.95rem',
                        padding: '0.75rem 0',
                        outline: 'none',
                      }}
                    />
                    <label style={{
                      position: 'absolute',
                      left: 0,
                      top: '-12px',
                      fontSize: '0.7rem',
                      color: focusedField === 'dob' ? 'var(--color-gold)' : 'rgba(255, 255, 255, 0.6)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      Date of birth*
                    </label>
                  </div>
                </div>
              </div>

              {/* CONTACT DETAILS SECTION */}
              <div>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--color-white)', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.6rem', marginBottom: '1.75rem', letterSpacing: '0.02em', fontWeight: 600 }}>
                  Contact details
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                  {/* Phone Number */}
                  <div style={{ position: 'relative' }}>
                    <input
                      type="tel"
                      required
                      value={formDetails.phone}
                      onChange={(e) => setFormDetails({ ...formDetails, phone: e.target.value })}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      style={{
                        width: '100%',
                        background: 'none',
                        border: 'none',
                        borderBottom: `1px solid ${focusedField === 'phone' ? 'var(--color-gold)' : 'var(--border-white)'}`,
                        color: 'var(--color-white)',
                        fontSize: '0.95rem',
                        padding: '0.75rem 0',
                        outline: 'none',
                      }}
                    />
                    <label style={{
                      position: 'absolute',
                      left: 0,
                      top: formDetails.phone || focusedField === 'phone' ? '-12px' : '10px',
                      fontSize: formDetails.phone || focusedField === 'phone' ? '0.7rem' : '0.9rem',
                      color: focusedField === 'phone' ? 'var(--color-gold)' : 'rgba(255, 255, 255, 0.6)',
                      transition: 'all 0.3s ease',
                      pointerEvents: 'none',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      Phone number*
                    </label>
                  </div>

                  {/* Email address */}
                  <div style={{ position: 'relative' }}>
                    <input
                      type="email"
                      required
                      value={formDetails.email}
                      onChange={(e) => setFormDetails({ ...formDetails, email: e.target.value })}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      style={{
                        width: '100%',
                        background: 'none',
                        border: 'none',
                        borderBottom: `1px solid ${focusedField === 'email' ? 'var(--color-gold)' : 'var(--border-white)'}`,
                        color: 'var(--color-white)',
                        fontSize: '0.95rem',
                        padding: '0.75rem 0',
                        outline: 'none',
                      }}
                    />
                    <label style={{
                      position: 'absolute',
                      left: 0,
                      top: formDetails.email || focusedField === 'email' ? '-12px' : '10px',
                      fontSize: formDetails.email || focusedField === 'email' ? '0.7rem' : '0.9rem',
                      color: focusedField === 'email' ? 'var(--color-gold)' : 'rgba(255, 255, 255, 0.6)',
                      transition: 'all 0.3s ease',
                      pointerEvents: 'none',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      Email address*
                    </label>
                  </div>
                </div>
              </div>

              {/* ADDITIONAL INFORMATION SECTION */}
              <div>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--color-white)', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.6rem', marginBottom: '1.75rem', letterSpacing: '0.02em', fontWeight: 600 }}>
                  Additional information
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                  {/* Special Requests textarea */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                      Special requests (Enter any special requests)
                    </label>
                    <textarea
                      placeholder="Please note any clinical conditions, specific framing styling wishes, or mobility requests..."
                      value={formDetails.specialRequests}
                      onChange={(e) => setFormDetails({ ...formDetails, specialRequests: e.target.value })}
                      style={{
                        width: '100%',
                        height: '100px',
                        backgroundColor: 'rgba(5, 5, 5, 0.6)',
                        border: '1px solid var(--border-white)',
                        borderRadius: '8px',
                        padding: '0.8rem',
                        color: 'var(--color-white)',
                        fontSize: '0.95rem',
                        outline: 'none',
                        resize: 'none',
                        fontFamily: 'var(--font-sans)',
                      }}
                    />
                  </div>

                  {/* Best time to call dropdown */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                      Best time for us to call you
                    </label>
                    <select
                      value={formDetails.bestTimeToCall}
                      onChange={(e) => setFormDetails({ ...formDetails, bestTimeToCall: e.target.value })}
                      style={{
                        width: '100%',
                        backgroundColor: 'rgba(5, 5, 5, 0.6)',
                        border: '1px solid var(--border-white)',
                        borderRadius: '8px',
                        padding: '0.8rem',
                        color: 'var(--color-white)',
                        fontSize: '0.95rem',
                        outline: 'none',
                      }}
                    >
                      <option value="Anytime">Anytime</option>
                      <option value="Morning">Morning (10 AM - 1 PM)</option>
                      <option value="Afternoon">Afternoon (1 PM - 4 PM)</option>
                      <option value="Evening">Evening (4 PM - 8 PM)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Submit / Back CTAs */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  onClick={handleBackStep}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-grey)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.9rem',
                  }}
                >
                  <ArrowLeft size={16} />
                  Back to schedule
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary"
                  style={{
                    padding: '0.9rem 2.2rem',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                  }}
                >
                  {loading ? 'PROCESSING...' : 'BOOK APPOINTMENT'}
                  {!loading && <ArrowRight size={16} />}
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* STEP 5: SUCCESS & CONFIRMATION */}
        {step === 5 && isSubmitted && (
          <motion.div
            key="step5"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ maxWidth: '600px', margin: '0 auto' }}
          >
            <div 
              className="glass-panel" 
              style={{ 
                padding: '4rem 3rem', 
                borderRadius: '24px', 
                backgroundColor: 'rgba(18, 18, 18, 0.85)',
                border: '1px solid var(--color-gold)',
                boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
                textAlign: 'center',
              }}
            >
              <div style={{ display: 'inline-block', marginBottom: '1.5rem' }}>
                <CheckCircle size={64} color="var(--color-gold)" />
              </div>

              <h2 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-title)', color: 'var(--color-white)', marginBottom: '1rem' }}>
                APPOINTMENT RESERVED
              </h2>

              <p style={{ color: 'var(--color-grey)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '2.5rem', opacity: 0.9 }}>
                Thank you, <strong className="text-gold">{formDetails.title} {formDetails.firstName} {formDetails.lastName}</strong>. Your premium {selectedServiceDetails?.title} is scheduled at our <strong className="text-gold">{selectedStoreDetails?.name.replace(' Branch', '')}</strong> on <strong className="text-gold">{selectedDate && new Date(selectedDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}</strong> at <strong className="text-gold">{selectedTime}</strong>.
              </p>

              <div style={{
                display: 'inline-block',
                border: '1px solid var(--border-white)',
                padding: '0.8rem 1.8rem',
                borderRadius: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                fontSize: '0.8rem',
                letterSpacing: '0.1em',
                color: 'var(--color-muted)',
                marginBottom: '2.5rem',
              }}>
                CONFIRMATION REF: <span className="text-gold" style={{ fontWeight: 700 }}>{randomRef}</span>
              </div>

              <div>
                <button
                  onClick={() => {
                    setStep(1);
                    setSelectedLocation('');
                    setSelectedService('');
                    setSelectedDate('');
                    setSelectedTime('');
                    setFormDetails({
                      title: '',
                      firstName: '',
                      lastName: '',
                      dob: '',
                      phone: '',
                      email: '',
                      specialRequests: '',
                      bestTimeToCall: 'Anytime'
                    });
                    setIsSubmitted(false);
                  }}
                  className="btn-secondary"
                  style={{ fontSize: '0.8rem', padding: '0.8rem 1.8rem' }}
                >
                  Book Another Session
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
