import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Heart } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (name: string, id: string) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [name, setName] = useState('');
  const [idNumber, setIdNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && idNumber) {
      onLogin(name, idNumber);
    }
  };

  return (
    <div className="h-full flex flex-col justify-between p-8">
      <div className="flex-1 flex flex-col justify-center">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-600 p-6 rounded-full">
              <Heart className="w-16 h-16 text-white" fill="white" />
            </div>
          </div>
          <h1 className="text-blue-900 mb-2">Bienvenido a</h1>
          <h2 className="text-blue-600 mb-4">Centro de Salud Digital</h2>
          <p className="text-gray-600">Agenda tus citas médicas de forma fácil y rápida</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre completo</Label>
            <Input
              id="name"
              type="text"
              placeholder="Ingresa tu nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="id">Número de identificación</Label>
            <Input
              id="id"
              type="text"
              placeholder="Ingresa tu DNI/Cédula"
              value={idNumber}
              onChange={(e) => setIdNumber(e.target.value)}
              required
            />
          </div>

          <Button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            Ingresar
          </Button>
        </form>
      </div>

      <p className="text-center text-gray-500 mt-8">
        Versión 1.0 - Prototipo
      </p>
    </div>
  );
}
