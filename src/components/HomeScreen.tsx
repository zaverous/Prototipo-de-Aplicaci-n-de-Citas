import { Button } from './ui/button';
import { Card } from './ui/card';
import { Calendar, Clock, User, LogOut, FileText, Bell } from 'lucide-react';
import type { User as UserType } from '../App';

interface HomeScreenProps {
  user: UserType;
  onNewAppointment: () => void;
  onViewAppointments: () => void;
  onLogout: () => void;
  appointmentsCount: number;
}

export function HomeScreen({ 
  user, 
  onNewAppointment, 
  onViewAppointments, 
  onLogout,
  appointmentsCount 
}: HomeScreenProps) {
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-blue-600 text-white p-6 rounded-t-3xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-blue-100">Hola,</p>
            <h2 className="text-white">{user.name}</h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onLogout}
            className="text-white hover:bg-blue-700"
          >
            <LogOut className="w-5 h-5" />
          </Button>
        </div>

        <Card className="bg-white/10 border-white/20 p-4 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-3 rounded-full">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-blue-100">ID de paciente</p>
              <p className="text-white">{user.id}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 space-y-6 overflow-auto">
        <div>
          <h3 className="text-gray-900 mb-4">Acciones rápidas</h3>
          
          <div className="space-y-3">
            <Card 
              className="p-5 cursor-pointer hover:shadow-lg transition-shadow border-blue-200"
              onClick={onNewAppointment}
            >
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900">Nueva cita</h4>
                  <p className="text-gray-600">Solicita una cita médica</p>
                </div>
              </div>
            </Card>

            <Card 
              className="p-5 cursor-pointer hover:shadow-lg transition-shadow border-green-200"
              onClick={onViewAppointments}
            >
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <Clock className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900">Mis citas</h4>
                  <p className="text-gray-600">Ver citas programadas</p>
                </div>
                {appointmentsCount > 0 && (
                  <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center">
                    {appointmentsCount}
                  </div>
                )}
              </div>
            </Card>

            <Card className="p-5 border-purple-200">
              <div className="flex items-center gap-4">
                <div className="bg-purple-100 p-3 rounded-full">
                  <FileText className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900">Historial médico</h4>
                  <p className="text-gray-600">Consulta tu historial</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-xl">
          <div className="flex items-start gap-3">
            <Bell className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="text-blue-900 mb-2">Recordatorios activados</h4>
              <p className="text-blue-700">
                Recibirás notificaciones 24 horas antes de cada cita confirmada.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
          <h4 className="text-amber-900 mb-2">Información importante</h4>
          <p className="text-amber-700">
            Recuerda llegar 10 minutos antes de tu cita programada y traer tu documento de identidad.
          </p>
        </div>
      </div>
    </div>
  );
}