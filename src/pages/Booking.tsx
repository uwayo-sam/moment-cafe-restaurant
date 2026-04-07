import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, User, Phone, Mail, FileText, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BookingData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  notes: string;
}

const timeSlots = [
  '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM',
  '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM',
  '8:00 PM', '9:00 PM'
];

const occasions = [
  'Casual Dining',
  'Birthday',
  'Anniversary',
  'Business Meeting',
  'Date Night',
  'Family Gathering',
  'Other'
];

const BookingPage = () => {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState<BookingData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    occasion: 'Casual Dining',
    notes: ''
  });
  const [confirmed, setConfirmed] = useState(false);

  const updateBooking = (data: Partial<BookingData>) => {
    setBooking(prev => ({ ...prev, ...data }));
  };

  const canProceedStep1 = booking.date && booking.time && booking.guests >= 1;
  const canProceedStep2 = booking.name && booking.phone;
  const canSubmit = canProceedStep1 && canProceedStep2;

  const handleSubmit = () => {
    if (canSubmit) {
      setConfirmed(true);
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  if (confirmed) {
    return (
      <div className="pt-24 pb-32 bg-background min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="container max-w-2xl px-4 text-center"
        >
          <div className="bento-card border-primary/20 p-12 md:p-20 space-y-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto"
            >
              <CheckCircle className="w-12 h-12 text-primary" />
            </motion.div>
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tighter">
                Reservation <span className="text-primary italic">Confirmed!</span>
              </h1>
              <p className="text-white/50 text-lg max-w-md mx-auto">
                Thank you, {booking.name}! We look forward to welcoming you.
              </p>
            </div>
            <div className="space-y-4 bg-white/5 rounded-2xl p-6 text-left">
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Date</span>
                <span className="text-white">{formatDate(booking.date)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Time</span>
                <span className="text-white">{booking.time}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Guests</span>
                <span className="text-white">{booking.guests} {booking.guests === 1 ? 'person' : 'people'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Occasion</span>
                <span className="text-white">{booking.occasion}</span>
              </div>
              <div className="border-t border-white/10 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Contact</span>
                  <span className="text-white">{booking.phone}</span>
                </div>
                {booking.email && (
                  <div className="flex justify-between text-sm mt-2">
                    <span className="text-white/40">Email</span>
                    <span className="text-white">{booking.email}</span>
                  </div>
                )}
              </div>
            </div>
            <p className="text-white/30 text-sm italic">
              A confirmation has been noted. We'll contact you at {booking.phone} if needed.
            </p>
            <Link to="/" className="btn-primary inline-flex">
              Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-32 bg-background min-h-screen">
      <div className="container px-4">
        {/* Header */}
        <div className="mb-12 md:mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3 text-primary"
          >
            <div className="w-8 md:w-12 h-[1px] bg-primary"></div>
            <span className="text-[8px] md:text-[10px] uppercase font-display font-bold tracking-[0.4em]">Reserve Your Table</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-8xl font-serif font-bold text-white tracking-tighter leading-none"
          >
            BOOK A<span className="text-primary italic">.</span>
          </motion.h1>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 mb-12 max-w-lg">
          {[1, 2, 3].map((s, i) => (
            <div key={s} className="flex items-center gap-4 flex-1">
              <div className={`flex items-center gap-2 ${step >= s ? 'text-primary' : 'text-white/20'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  step >= s ? 'bg-primary text-black' : 'bg-white/10 text-white/40'
                }`}>
                  {step > s ? <CheckCircle className="w-4 h-4" /> : s}
                </div>
                <span className="hidden md:block text-xs uppercase tracking-widest font-bold">
                  {s === 1 ? 'Date & Time' : s === 2 ? 'Your Info' : 'Confirm'}
                </span>
              </div>
              {i < 2 && <div className={`flex-1 h-[1px] ${step > s ? 'bg-primary' : 'bg-white/10'}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 1: Date, Time, Guests */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <div className="bento-card border-white/5 p-6 space-y-6">
                    <h3 className="text-xl font-serif font-bold text-white flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-primary" />
                      Select Date
                    </h3>
                    <input
                      type="date"
                      min={getMinDate()}
                      value={booking.date}
                      onChange={(e) => updateBooking({ date: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 text-white focus:border-primary focus:outline-none transition-colors [color-scheme:dark]"
                    />
                  </div>

                  <div className="bento-card border-white/5 p-6 space-y-6">
                    <h3 className="text-xl font-serif font-bold text-white flex items-center gap-3">
                      <Clock className="w-5 h-5 text-primary" />
                      Select Time
                    </h3>
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                      {timeSlots.map(time => (
                        <button
                          key={time}
                          onClick={() => updateBooking({ time })}
                          className={`py-3 px-4 rounded-xl text-sm font-bold transition-all ${
                            booking.time === time
                              ? 'bg-primary text-black'
                              : 'bg-white/5 text-white/60 border border-white/10 hover:border-primary/30 hover:text-white'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bento-card border-white/5 p-6 space-y-6">
                    <h3 className="text-xl font-serif font-bold text-white flex items-center gap-3">
                      <Users className="w-5 h-5 text-primary" />
                      Number of Guests
                    </h3>
                    <div className="flex items-center gap-6">
                      <button
                        onClick={() => updateBooking({ guests: Math.max(1, booking.guests - 1) })}
                        className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors text-xl font-bold"
                      >
                        -
                      </button>
                      <span className="text-4xl font-serif font-bold text-white w-16 text-center">{booking.guests}</span>
                      <button
                        onClick={() => updateBooking({ guests: Math.min(20, booking.guests + 1) })}
                        className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors text-xl font-bold"
                      >
                        +
                      </button>
                      <span className="text-white/40 text-sm ml-4">
                        {booking.guests <= 2 ? 'Intimate' : booking.guests <= 6 ? 'Group' : 'Large Party'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Personal Info */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <div className="bento-card border-white/5 p-6 space-y-6">
                    <h3 className="text-xl font-serif font-bold text-white flex items-center gap-3">
                      <User className="w-5 h-5 text-primary" />
                      Your Information
                    </h3>
                    <div className="space-y-4">
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                        <input
                          type="text"
                          placeholder="Full Name *"
                          value={booking.name}
                          onChange={(e) => updateBooking({ name: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/30 focus:border-primary focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                        <input
                          type="tel"
                          placeholder="Phone Number *"
                          value={booking.phone}
                          onChange={(e) => updateBooking({ phone: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/30 focus:border-primary focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                        <input
                          type="email"
                          placeholder="Email (optional)"
                          value={booking.email}
                          onChange={(e) => updateBooking({ email: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/30 focus:border-primary focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bento-card border-white/5 p-6 space-y-6">
                    <h3 className="text-xl font-serif font-bold text-white">Occasion</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {occasions.map(occasion => (
                        <button
                          key={occasion}
                          onClick={() => updateBooking({ occasion })}
                          className={`py-3 px-4 rounded-xl text-sm font-bold transition-all ${
                            booking.occasion === occasion
                              ? 'bg-primary text-black'
                              : 'bg-white/5 text-white/60 border border-white/10 hover:border-primary/30 hover:text-white'
                          }`}
                        >
                          {occasion}
                        </button>
                      ))}
                    </div>
                    <div className="relative">
                      <FileText className="absolute left-4 top-4 w-4 h-4 text-white/30" />
                      <textarea
                        placeholder="Special Requests (optional)"
                        value={booking.notes}
                        onChange={(e) => updateBooking({ notes: e.target.value })}
                        rows={3}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/30 focus:border-primary focus:outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bento-card border-white/5 p-6 space-y-6"
                >
                  <h3 className="text-xl font-serif font-bold text-white">Review Your Reservation</h3>
                  <div className="space-y-4 bg-white/5 rounded-2xl p-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/40">Date</span>
                      <span className="text-white font-bold">{formatDate(booking.date)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/40">Time</span>
                      <span className="text-white font-bold">{booking.time}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/40">Guests</span>
                      <span className="text-white font-bold">{booking.guests} {booking.guests === 1 ? 'person' : 'people'}</span>
                    </div>
                    <div className="border-t border-white/10 pt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-white/40">Name</span>
                        <span className="text-white">{booking.name}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/40">Phone</span>
                        <span className="text-white">{booking.phone}</span>
                      </div>
                      {booking.email && (
                        <div className="flex justify-between text-sm">
                          <span className="text-white/40">Email</span>
                          <span className="text-white">{booking.email}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm">
                        <span className="text-white/40">Occasion</span>
                        <span className="text-white">{booking.occasion}</span>
                      </div>
                    </div>
                    {booking.notes && (
                      <div className="border-t border-white/10 pt-4">
                        <span className="text-white/40 text-sm">Special Requests</span>
                        <p className="text-white text-sm mt-1">{booking.notes}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bento-card border-primary/10 p-6 sticky top-24 space-y-6">
              <h3 className="text-xl font-serif font-bold text-white">Reservation Summary</h3>
              {booking.date && (
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-white/60">
                    <Calendar className="w-4 h-4 text-primary shrink-0" />
                    <span>{formatDate(booking.date) || 'Select date'}</span>
                  </div>
                  {booking.time && (
                    <div className="flex items-center gap-3 text-white/60">
                      <Clock className="w-4 h-4 text-primary shrink-0" />
                      <span>{booking.time}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-3 text-white/60">
                    <Users className="w-4 h-4 text-primary shrink-0" />
                    <span>{booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}</span>
                  </div>
                </div>
              )}
              {!booking.date && (
                <p className="text-white/30 text-sm italic">Select date, time, and guests to begin.</p>
              )}
              <div className="space-y-3">
                {step < 3 && (
                  <button
                    onClick={() => setStep(step + 1)}
                    disabled={step === 1 ? !canProceedStep1 : step === 2 ? !canProceedStep2 : false}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
                {step === 3 && (
                  <button
                    onClick={handleSubmit}
                    disabled={!canSubmit}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Confirm Reservation
                  </button>
                )}
                {step > 1 && (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="btn-outline w-full flex items-center justify-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                )}
              </div>
              <Link to="/contact" className="text-white/30 text-xs text-center block hover:text-primary transition-colors">
                Questions? Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
