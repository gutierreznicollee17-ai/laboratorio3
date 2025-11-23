"use client";
import React, { useState } from "react";
import Layout from "../components/Layout"; 

const ContactPage = () => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <Layout>
      {/* dentro del layout va el codigo para el formulario de contacto */}
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-accent-purple mb-8">
          FORMULARIO DE CONTACTO
        </h1>

        <form onSubmit={handleSubmit} className="bg-secondary-dark p-8 rounded-lg shadow-xl border border-gray-700">
          <div className="mb-6">
            <label className="block text-text-light mb-2 font-semibold">Nombre:</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              className="w-full px-4 py-2  border border-gray-600 rounded-lg text-text-light focus:outline-none focus:ring-2 focus:ring-accent-purple"
            />
          </div>

          <div className="mb-6">
            <label className="block text-text-light mb-2 font-semibold">Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-600 rounded-lg text-text-light focus:outline-none focus:ring-2 focus:ring-accent-purple"
            />
          </div>

          <div className="mb-6">
            <label className="block text-text-light mb-2 font-semibold">Mensaje:</label>
            <textarea
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              required
              rows={5}
              className="w-full px-4 py-2  border border-gray-600"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-accent-purple text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-accent-pink transition-all duration-300 transform hover:scale-105"
          >
            Enviar
          </button>
        </form>

        {enviado && (
          <div className="mt-8 bg-secondary-dark p-6 rounded-lg shadow-xl border border-accent-purple animate-fade-in-up">
            <h2 className="text-2xl font-bold text-accent-black mb-4">¡Datos enviados con éxito!</h2>
            <div className="space-y-2 text-text-gray">
              <p><strong className="text-accent-purple">Nombre:</strong> {nombre}</p>
              <p><strong className="text-accent-purple">Email:</strong> {email}</p>
              <p><strong className="text-accent-purple">Mensaje:</strong> {mensaje}</p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ContactPage;