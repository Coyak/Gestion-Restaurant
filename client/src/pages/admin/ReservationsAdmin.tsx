import React, { useEffect, useState } from 'react';
import type { Reservation, ReservationStatus } from '../../types';
import { getReservationsApi, updateReservationStatusApi } from '../../services/api';
import { Calendar, Clock, Users, Phone, Mail, CheckCircle, XCircle, Clock3 } from 'lucide-react';

export const ReservationsAdmin: React.FC = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const loadReservations = async () => {
    try {
      setLoading(true);
      const data = await getReservationsApi(filterStatus === 'ALL' ? undefined : filterStatus);
      setReservations(data);
    } catch (err) {
      console.error('Error al cargar reservas:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReservations();
  }, [filterStatus]);

  const handleStatusChange = async (id: string, status: ReservationStatus) => {
    try {
      const updated = await updateReservationStatusApi(id, status);
      setReservations(reservations.map((r) => (r.id === updated.id ? updated : r)));
    } catch (err) {
      console.error('Error al actualizar reserva:', err);
      alert('No se pudo actualizar el estado de la reserva.');
    }
  };

  const getStatusBadge = (status: ReservationStatus) => {
    switch (status) {
      case 'CONFIRMED':
        return (
          <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full inline-flex items-center space-x-1">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>Confirmada</span>
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="bg-rose-100 text-rose-800 text-xs font-bold px-2.5 py-1 rounded-full inline-flex items-center space-x-1">
            <XCircle className="w-3.5 h-3.5 text-rose-600" />
            <span>Cancelada</span>
          </span>
        );
      default:
        return (
          <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-full inline-flex items-center space-x-1 animate-pulse">
            <Clock3 className="w-3.5 h-3.5 text-amber-600" />
            <span>Pendiente</span>
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Gestión de Reservas</h2>
          <p className="text-sm text-slate-500">Revisa y confirma las solicitudes de reserva recibidas desde la web.</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex bg-slate-200/60 p-1 rounded-xl text-xs font-semibold">
          {['ALL', 'PENDING', 'CONFIRMED', 'CANCELLED'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterStatus === st ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {st === 'ALL'
                ? 'Todas'
                : st === 'PENDING'
                ? 'Pendientes'
                : st === 'CONFIRMED'
                ? 'Confirmadas'
                : 'Canceladas'}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-12 text-center text-slate-500 text-sm">Cargando reservas...</div>
      ) : reservations.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500 space-y-2">
          <Calendar className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="font-bold text-slate-700">No hay reservas registradas en este estado.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-50 text-xs text-slate-500 uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-4 font-semibold">Cliente</th>
                  <th className="py-3.5 px-4 font-semibold">Contacto</th>
                  <th className="py-3.5 px-4 font-semibold">Fecha & Hora</th>
                  <th className="py-3.5 px-4 font-semibold">Personas</th>
                  <th className="py-3.5 px-4 font-semibold">Estado</th>
                  <th className="py-3.5 px-4 font-semibold">Notas</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Cambiar Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {reservations.map((res) => (
                  <tr key={res.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">
                      {res.customerName}
                    </td>

                    <td className="py-3.5 px-4 text-xs space-y-0.5 whitespace-nowrap">
                      <div className="flex items-center space-x-1.5 text-slate-600">
                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                        <span>{res.customerEmail}</span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-slate-600">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        <span>{res.customerPhone}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                      <div className="font-semibold text-slate-900 flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-brand-primary" />
                        <span>{res.date}</span>
                      </div>
                      <div className="text-slate-500 flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{res.time} hrs</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center space-x-1 bg-slate-100 text-slate-800 text-xs font-bold px-2.5 py-1 rounded-lg">
                        <Users className="w-3.5 h-3.5 text-slate-500" />
                        <span>{res.partySize} comensales</span>
                      </span>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">{getStatusBadge(res.status)}</td>

                    <td className="py-3.5 px-4 text-xs text-slate-500 max-w-xs">
                      {res.notes ? <span className="italic">"{res.notes}"</span> : <span className="text-slate-300">Sin notas</span>}
                    </td>

                    <td className="py-3.5 px-4 text-right space-x-1 whitespace-nowrap">
                      {res.status !== 'CONFIRMED' && (
                        <button
                          onClick={() => handleStatusChange(res.id, 'CONFIRMED')}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-2.5 py-1 rounded-lg transition-colors shadow-xs"
                        >
                          Confirmar
                        </button>
                      )}
                      {res.status !== 'CANCELLED' && (
                        <button
                          onClick={() => handleStatusChange(res.id, 'CANCELLED')}
                          className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-2.5 py-1 rounded-lg transition-colors shadow-xs"
                        >
                          Cancelar
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
