import { Button } from './ui/button';
import { Card } from './ui/card';
import { ArrowLeft, Calendar, Clock, User, MapPin, CheckCircle } from 'lucide-react';

interface ConfirmAppointmentProps {
  specialty: string;
  doctor: string;
  date: Date;
  time: string;
  onBack: () => void;
  onConfirm: () => void;
  isEditing?: boolean;
}

export function ConfirmAppointment({ 
  specialty, 
  doctor, 
  date, 
  time, 
  onBack, 
  onConfirm,
  isEditing = false
}: ConfirmAppointmentProps) {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-ES', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-blue-600 text-white p-6 flex-shrink-0">
        <div className="flex items-center gap-3 mb-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="text-white hover:bg-blue-700"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="text-white">Confirmar cita</h2>
        </div>
        <p className="text-blue-100 ml-12">Revisa los detalles de tu cita</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6 pb-24">
        <div className="space-y-6">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="bg-green-100 p-6 rounded-full">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
          </div>

          {/* Appointment Details */}
          <Card className="p-5 space-y-4">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-gray-600">Especialidad</p>
                <p className="text-gray-900">{specialty}</p>
                <p className="text-gray-700">{doctor}</p>
              </div>
            </div>

            <div className="border-t pt-4 flex items-start gap-4">
              <div className="bg-purple-100 p-3 rounded-full">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-gray-600">Fecha</p>
                <p className="text-gray-900 capitalize">{formatDate(date)}</p>
              </div>
            </div>

            <div className="border-t pt-4 flex items-start gap-4">
              <div className="bg-orange-100 p-3 rounded-full">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="text-gray-600">Hora</p>
                <p className="text-gray-900">{time}</p>
              </div>
            </div>

            <div className="border-t pt-4 flex items-start gap-4">
              <div className="bg-green-100 p-3 rounded-full">
                <MapPin className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-gray-600">Ubicación</p>
                <p className="text-gray-900">Centro de Salud Central</p>
                <p className="text-gray-600">Av. Principal 123</p>
              </div>
            </div>
          </Card>

          {/* Important Information */}
          <Card className="p-4 bg-amber-50 border-amber-200">
            <h4 className="text-amber-900 mb-2">Recomendaciones</h4>
            <ul className="text-amber-800 space-y-1 ml-4">
              <li>• Llega 10 minutos antes de tu cita</li>
              <li>• Trae tu documento de identidad</li>
              <li>• Si tienes exámenes previos, tráelos contigo</li>
            </ul>
          </Card>
        </div>
      </div>

      {/* Footer - Fixed at bottom */}
      <div className="p-6 border-t bg-white flex-shrink-0 space-y-3">
        <Button
          className="w-full bg-green-600 hover:bg-green-700"
          onClick={onConfirm}
        >
          {isEditing ? 'Guardar cambios' : 'Confirmar cita'}
        </Button>
        <Button
          variant="outline"
          className="w-full"
          onClick={onBack}
        >
          Modificar
        </Button>
      </div>
    </div>
  );
}