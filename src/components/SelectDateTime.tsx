import { useState } from 'react';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { Card } from './ui/card';
import { ArrowLeft, Clock } from 'lucide-react';

interface SelectDateTimeProps {
  specialty: string;
  doctor: string;
  onBack: () => void;
  onSelect: (date: Date, time: string) => void;
  selectedDate?: Date;
}

const availableTimes = [
  '08:00', '09:00', '10:00', '11:00',
  '14:00', '15:00', '16:00', '17:00'
];

export function SelectDateTime({ specialty, doctor, onBack, onSelect, selectedDate: initialDate }: SelectDateTimeProps) {
  const [date, setDate] = useState<Date | undefined>(initialDate);
  const [selectedTime, setSelectedTime] = useState('');

  const handleContinue = () => {
    if (date && selectedTime) {
      // Normalize the date to avoid timezone issues
      const normalizedDate = new Date(date);
      normalizedDate.setHours(0, 0, 0, 0);
      onSelect(normalizedDate, selectedTime);
    }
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
          <div className="flex-1">
            <h2 className="text-white">Fecha y hora</h2>
          </div>
        </div>
        <div className="ml-12">
          <p className="text-blue-100">{specialty}</p>
          <p className="text-blue-200">{doctor}</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6 space-y-6 pb-24">
        {/* Calendar */}
        <div>
          <h3 className="text-gray-900 mb-3">Selecciona la fecha</h3>
          <Card className="p-4">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              disabled={(date) => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return date < today || date.getDay() === 0 || date.getDay() === 6;
              }}
              className="rounded-md table mx-auto"
            />
          </Card>
        </div>

        {/* Time slots */}
        {date && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-5 h-5 text-gray-600" />
              <h3 className="text-gray-900">Horarios disponibles</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {availableTimes.map((time) => (
                <Button
                  key={time}
                  variant={selectedTime === time ? 'default' : 'outline'}
                  className={selectedTime === time ? 'bg-blue-600 hover:bg-blue-700' : ''}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer - Fixed at bottom */}
      <div className="p-6 border-t bg-white flex-shrink-0">
        <Button
          className="w-full bg-blue-600 hover:bg-blue-700"
          onClick={handleContinue}
          disabled={!date || !selectedTime}
        >
          Continuar
        </Button>
      </div>
    </div>
  );
}