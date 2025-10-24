import { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { SelectSpecialty } from './components/SelectSpecialty';
import { SelectDateTime } from './components/SelectDateTime';
import { ConfirmAppointment } from './components/ConfirmAppointment';
import { MyAppointments } from './components/MyAppointments';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';

export type Screen = 'login' | 'home' | 'specialty' | 'datetime' | 'confirm' | 'appointments';

export interface Appointment {
  id: string;
  specialty: string;
  doctor: string;
  date: Date;
  time: string;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  reminder?: boolean;
}

export interface User {
  name: string;
  id: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [user, setUser] = useState<User | null>(null);
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState('');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [editingAppointmentId, setEditingAppointmentId] = useState<string | null>(null);

  const handleLogin = (userName: string, userId: string) => {
    setUser({ name: userName, id: userId });
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentScreen('login');
    setSelectedSpecialty('');
    setSelectedDoctor('');
    setSelectedDate(undefined);
    setSelectedTime('');
  };

  const handleSelectSpecialty = (specialty: string, doctor: string) => {
    setSelectedSpecialty(specialty);
    setSelectedDoctor(doctor);
    setCurrentScreen('datetime');
  };

  const handleSelectDateTime = (date: Date, time: string) => {
    setSelectedDate(date);
    setSelectedTime(time);
    setCurrentScreen('confirm');
  };

  const handleConfirmAppointment = () => {
    if (selectedDate && selectedTime && selectedSpecialty && selectedDoctor) {
      if (editingAppointmentId) {
        // Update existing appointment
        setAppointments(appointments.map(apt => 
          apt.id === editingAppointmentId 
            ? { ...apt, specialty: selectedSpecialty, doctor: selectedDoctor, date: selectedDate, time: selectedTime }
            : apt
        ));
        toast.success('Cita reprogramada exitosamente', {
          description: `${selectedSpecialty} - ${selectedTime}`
        });
        setEditingAppointmentId(null);
      } else {
        // Create new appointment
        const newAppointment: Appointment = {
          id: Date.now().toString(),
          specialty: selectedSpecialty,
          doctor: selectedDoctor,
          date: selectedDate,
          time: selectedTime,
          status: 'confirmed',
          reminder: true
        };
        setAppointments([...appointments, newAppointment]);
        toast.success('Cita confirmada exitosamente', {
          description: `${selectedSpecialty} - ${selectedTime}`
        });
      }
      setCurrentScreen('home');
      // Reset selections
      setSelectedSpecialty('');
      setSelectedDoctor('');
      setSelectedDate(undefined);
      setSelectedTime('');
    }
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments(appointments.map(apt => 
      apt.id === id ? { ...apt, status: 'cancelled' as const } : apt
    ));
    toast.info('Cita cancelada', {
      description: 'La cita ha sido cancelada exitosamente'
    });
  };

  const handleRescheduleAppointment = (appointment: Appointment) => {
    setEditingAppointmentId(appointment.id);
    setSelectedSpecialty(appointment.specialty);
    setSelectedDoctor(appointment.doctor);
    setSelectedDate(appointment.date);
    setSelectedTime(appointment.time);
    setCurrentScreen('specialty');
  };

  const handleDeleteAppointment = (id: string) => {
    setAppointments(appointments.filter(apt => apt.id !== id));
    toast.success('Cita eliminada', {
      description: 'La cita ha sido eliminada del sistema'
    });
  };

  const handleToggleReminder = (id: string) => {
    setAppointments(appointments.map(apt => 
      apt.id === id ? { ...apt, reminder: !apt.reminder } : apt
    ));
    const appointment = appointments.find(apt => apt.id === id);
    if (appointment?.reminder) {
      toast.info('Recordatorio desactivado');
    } else {
      toast.success('Recordatorio activado', {
        description: 'Recibirás una notificación antes de tu cita'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl flex flex-col" style={{ height: '844px', maxHeight: '90vh' }}>
        {currentScreen === 'login' && (
          <LoginScreen onLogin={handleLogin} />
        )}
        
        {currentScreen === 'home' && user && (
          <HomeScreen 
            user={user}
            onNewAppointment={() => setCurrentScreen('specialty')}
            onViewAppointments={() => setCurrentScreen('appointments')}
            onLogout={handleLogout}
            appointmentsCount={appointments.length}
          />
        )}
        
        {currentScreen === 'specialty' && (
          <SelectSpecialty 
            onBack={() => setCurrentScreen('home')}
            onSelect={handleSelectSpecialty}
          />
        )}
        
        {currentScreen === 'datetime' && (
          <SelectDateTime 
            specialty={selectedSpecialty}
            doctor={selectedDoctor}
            onBack={() => setCurrentScreen('specialty')}
            onSelect={handleSelectDateTime}
            selectedDate={selectedDate}
          />
        )}
        
        {currentScreen === 'confirm' && (
          <ConfirmAppointment 
            specialty={selectedSpecialty}
            doctor={selectedDoctor}
            date={selectedDate || new Date()}
            time={selectedTime}
            onBack={() => setCurrentScreen('datetime')}
            onConfirm={handleConfirmAppointment}
            isEditing={!!editingAppointmentId}
          />
        )}
        
        {currentScreen === 'appointments' && (
          <MyAppointments 
            appointments={appointments}
            onBack={() => setCurrentScreen('home')}
            onCancel={handleCancelAppointment}
            onReschedule={handleRescheduleAppointment}
            onDelete={handleDeleteAppointment}
            onToggleReminder={handleToggleReminder}
          />
        )}
      </div>
      <Toaster position="top-center" richColors />
    </div>
  );
}