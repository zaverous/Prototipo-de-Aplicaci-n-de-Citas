import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ArrowLeft, Calendar, Clock, User, MapPin, Bell, BellOff, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { Appointment } from '../App';

interface MyAppointmentsProps {
  appointments: Appointment[];
  onBack: () => void;
  onCancel: (id: string) => void;
  onReschedule: (appointment: Appointment) => void;
  onDelete: (id: string) => void;
  onToggleReminder: (id: string) => void;
}

export function MyAppointments({ 
  appointments, 
  onBack, 
  onCancel, 
  onReschedule, 
  onDelete,
  onToggleReminder 
}: MyAppointmentsProps) {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSpecialty, setFilterSpecialty] = useState<string>('all');

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-ES', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmada';
      case 'pending':
        return 'Pendiente';
      case 'completed':
        return 'Completada';
      case 'cancelled':
        return 'Cancelada';
      default:
        return status;
    }
  };

  // Get unique specialties for filter
  const specialties = Array.from(new Set(appointments.map(apt => apt.specialty)));

  // Filter appointments
  const filteredAppointments = appointments.filter(apt => {
    const statusMatch = filterStatus === 'all' || apt.status === filterStatus;
    const specialtyMatch = filterSpecialty === 'all' || apt.specialty === filterSpecialty;
    return statusMatch && specialtyMatch;
  });

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-blue-600 text-white p-6">
        <div className="flex items-center gap-3 mb-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="text-white hover:bg-blue-700"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="text-white">Mis citas</h2>
        </div>
        <p className="text-blue-100 ml-12">
          {appointments.length} {appointments.length === 1 ? 'cita programada' : 'citas programadas'}
        </p>
      </div>

      {/* Filters */}
      {appointments.length > 0 && (
        <div className="p-4 border-b space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-gray-700 mb-1 block">Estado</label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="confirmed">Confirmadas</SelectItem>
                  <SelectItem value="pending">Pendientes</SelectItem>
                  <SelectItem value="completed">Completadas</SelectItem>
                  <SelectItem value="cancelled">Canceladas</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-gray-700 mb-1 block">Especialidad</label>
              <Select value={filterSpecialty} onValueChange={setFilterSpecialty}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {specialties.map(specialty => (
                    <SelectItem key={specialty} value={specialty}>
                      {specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {filteredAppointments.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <Calendar className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-gray-900 mb-2">
              {appointments.length === 0 ? 'No tienes citas programadas' : 'No hay citas con estos filtros'}
            </h3>
            <p className="text-gray-600 mb-6">
              {appointments.length === 0 ? 'Agenda tu primera cita médica' : 'Intenta con otros filtros'}
            </p>
            {appointments.length === 0 && (
              <Button
                onClick={onBack}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Nueva cita
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAppointments.map((appointment) => (
              <Card key={appointment.id} className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h4 className="text-gray-900 mb-1">{appointment.specialty}</h4>
                    <div className="flex items-center gap-2 text-gray-600">
                      <User className="w-4 h-4" />
                      <span>{appointment.doctor}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(appointment.status)}>
                      {getStatusText(appointment.status)}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2 text-gray-700">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="capitalize">{formatDate(appointment.date)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span>{appointment.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span>Centro de Salud Central</span>
                  </div>
                </div>

                {appointment.status === 'confirmed' && (
                  <div className="mt-4 pt-4 border-t space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">Recordatorio</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onToggleReminder(appointment.id)}
                        className={appointment.reminder ? 'text-blue-600' : 'text-gray-400'}
                      >
                        {appointment.reminder ? (
                          <>
                            <Bell className="w-4 h-4 mr-2" />
                            Activado
                          </>
                        ) : (
                          <>
                            <BellOff className="w-4 h-4 mr-2" />
                            Desactivado
                          </>
                        )}
                      </Button>
                    </div>
                    <div className="flex gap-2">
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="outline" className="flex-1">
                            Cancelar
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>¿Cancelar cita?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Esta acción marcará la cita como cancelada. Podrás eliminarla posteriormente si lo deseas.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>No, volver</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => onCancel(appointment.id)}
                              className="bg-red-600 hover:bg-red-700"
                            >
                              Sí, cancelar
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => onReschedule(appointment)}
                      >
                        Reprogramar
                      </Button>
                    </div>
                  </div>
                )}

                {appointment.status === 'cancelled' && (
                  <div className="mt-4 pt-4 border-t">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" className="w-full text-red-600 hover:text-red-700">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Eliminar cita
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>¿Eliminar cita?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Esta acción eliminará permanentemente la cita del sistema. Esta acción no se puede deshacer.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>No, volver</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => onDelete(appointment.id)}
                            className="bg-red-600 hover:bg-red-700"
                          >
                            Sí, eliminar
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}