// app/page.js
'use client';

import Usuario from '../../components/Usuario';



export default function Home() {
  const usuarios = [
    { id: 1, nombre: 'Ana García', edad: 25, ciudad: 'Madrid' },
    { id: 2, nombre: 'Juan Pérez', edad: 30, ciudad: 'Barcelona' },
    { id: 3, nombre: 'María López', edad: 28, ciudad: 'Valencia' },
  ];

  const saludar = (nombre) => {
    alert(`¡Hola, ${nombre}!`);
  };

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Actividad de Props en Next.js</h1>
      {usuarios.map((usuario) => (
        <Usuario key={usuario.id} usuario={usuario} saludar={saludar} />
      ))}
    </main>
  );
}
