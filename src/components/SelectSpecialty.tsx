import { Button } from './ui/button';
import { Card } from './ui/card';
import { ArrowLeft, Stethoscope, Heart, Brain, Eye, Bone, Baby, Activity } from 'lucide-react';

interface SelectSpecialtyProps {
  onBack: () => void;
  onSelect: (specialty: string, doctor: string) => void;
}

const specialties = [
  { 
    name: 'Medicina General', 
    icon: Stethoscope, 
    color: 'blue',
    doctors: ['Dr. García Martínez', 'Dra. López Ruiz']
  },
  { 
    name: 'Cardiología', 
    icon: Heart, 
    color: 'red',
    doctors: ['Dr. Ramírez Silva', 'Dra. Torres Méndez']
  },
  { 
    name: 'Neurología', 
    icon: Brain, 
    color: 'purple',
    doctors: ['Dr. Fernández Castro', 'Dra. Morales Díaz']
  },
  { 
    name: 'Oftalmología', 
    icon: Eye, 
    color: 'green',
    doctors: ['Dr. Sánchez Vega', 'Dra. Rivera Ortiz']
  },
  { 
    name: 'Traumatología', 
    icon: Bone, 
    color: 'orange',
    doctors: ['Dr. Herrera Luna', 'Dra. Castro Pérez']
  },
  { 
    name: 'Pediatría', 
    icon: Baby, 
    color: 'pink',
    doctors: ['Dr. Vargas Ramos', 'Dra. Gómez Cruz']
  },
  { 
    name: 'Medicina Interna', 
    icon: Activity, 
    color: 'teal',
    doctors: ['Dr. Rojas Mendoza', 'Dra. Núñez Flores']
  }
];

const colorClasses = {
  blue: 'bg-blue-100 text-blue-600',
  red: 'bg-red-100 text-red-600',
  purple: 'bg-purple-100 text-purple-600',
  green: 'bg-green-100 text-green-600',
  orange: 'bg-orange-100 text-orange-600',
  pink: 'bg-pink-100 text-pink-600',
  teal: 'bg-teal-100 text-teal-600'
};

export function SelectSpecialty({ onBack, onSelect }: SelectSpecialtyProps) {
  const handleSelect = (specialty: string) => {
    const specialtyData = specialties.find(s => s.name === specialty);
    if (specialtyData) {
      const randomDoctor = specialtyData.doctors[Math.floor(Math.random() * specialtyData.doctors.length)];
      onSelect(specialty, randomDoctor);
    }
  };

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
          <h2 className="text-white">Selecciona especialidad</h2>
        </div>
        <p className="text-blue-100 ml-12">Elige el área médica que necesitas</p>
      </div>

      {/* Specialty List */}
      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-2 gap-4">
          {specialties.map((specialty) => {
            const Icon = specialty.icon;
            return (
              <Card
                key={specialty.name}
                className="p-4 cursor-pointer hover:shadow-lg transition-all hover:scale-105"
                onClick={() => handleSelect(specialty.name)}
              >
                <div className="flex flex-col items-center text-center gap-3">
                  <div className={`p-4 rounded-full ${colorClasses[specialty.color as keyof typeof colorClasses]}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <p className="text-gray-900">{specialty.name}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
