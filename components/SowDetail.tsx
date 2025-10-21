import React from 'react';
import { Sow } from '../types';

interface SowDetailProps {
  sow: Sow;
}

const InfoCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-slate-700 border-b pb-2 mb-3">{title}</h3>
        {children}
    </div>
);

export const SowDetail: React.FC<SowDetailProps> = ({ sow }) => {
    const totalLiveBorn = sow.litters.reduce((acc, litter) => acc + litter.liveBorn, 0);
    const averagePiglets = sow.litters.length > 0 ? (totalLiveBorn / sow.litters.length).toFixed(1) : 'N/A';

    const lastFarrowingDate = sow.litters.length > 0
        ? new Date(Math.max(...sow.litters.map(l => new Date(l.farrowingDate).getTime()))).toLocaleDateString()
        : 'N/A';
    
    const lastMatingDate = sow.matings.length > 0
        ? new Date(Math.max(...sow.matings.map(m => new Date(m.date).getTime()))).toLocaleDateString()
        : 'N/A';

    return (
        <div className="space-y-6">
            <InfoCard title="Ficha Técnica de la Cerda">
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    <div className="text-slate-500">Arete:</div>
                    <div className="font-medium text-slate-800">{sow.earTag}</div>
                    <div className="text-slate-500">Raza:</div>
                    <div className="font-medium text-slate-800">{sow.breed}</div>
                    <div className="text-slate-500">Promedio Nacidos Vivos:</div>
                    <div className="font-medium text-slate-800">{averagePiglets}</div>
                    <div className="text-slate-500">Fecha Último Parto:</div>
                    <div className="font-medium text-slate-800">{lastFarrowingDate}</div>
                    <div className="text-slate-500">Fecha Última Monta/IA:</div>
                    <div className="font-medium text-slate-800">{lastMatingDate}</div>
                </div>
            </InfoCard>

            <InfoCard title="Partos">
                <div className="space-y-4">
                    {sow.litters.length > 0 ? sow.litters.map(litter => (
                        <div key={litter.id} className="text-sm p-3 bg-slate-50 rounded">
                            <p className="font-semibold">{new Date(litter.farrowingDate).toLocaleDateString()}</p>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-1">
                                <span>Nacidos Vivos: {litter.liveBorn}</span>
                                <span>Nacidos Muertos: {litter.stillborn}</span>
                                <span>Momificados: {litter.mummified}</span>
                                <span>Destetados: {litter.weaned}</span>
                            </div>
                        </div>
                    )) : <p className="text-slate-500 text-sm">No se encontraron registros de partos.</p>}
                </div>
            </InfoCard>
            
            <InfoCard title="Montas y Reproducción">
                 <div className="space-y-3">
                     {sow.matings.length > 0 ? sow.matings.map(mating => (
                        <div key={mating.id} className="text-sm p-3 bg-slate-50 rounded">
                             <p><span className="font-semibold">Fecha:</span> {new Date(mating.date).toLocaleDateString()} ({mating.type})</p>
                             <p><span className="font-semibold">Revisión:</span> {new Date(mating.checkupDate).toLocaleDateString()}</p>
                             <p><span className="font-semibold">Parto Probable:</span> {new Date(mating.probableFarrowingDate).toLocaleDateString()}</p>
                        </div>
                     )) : <p className="text-slate-500 text-sm">No se encontraron registros de montas.</p>}
                 </div>
            </InfoCard>

            <div className="grid md:grid-cols-2 gap-6">
                 <InfoCard title="Medicamentos">
                    <div className="space-y-3">
                        {sow.medications.length > 0 ? sow.medications.map(med => (
                            <div key={med.id} className="text-sm">
                                <p><span className="font-semibold">{new Date(med.date).toLocaleDateString()}:</span> {med.name}</p>
                                <p className="text-slate-600 pl-2">- Motivo: {med.reason}</p>
                            </div>
                        )) : <p className="text-slate-500 text-sm">No se encontraron registros de medicamentos.</p>}
                    </div>
                </InfoCard>

                <InfoCard title="Vacunas">
                    <div className="space-y-3">
                         {sow.vaccinations.length > 0 ? sow.vaccinations.map(vac => (
                            <div key={vac.id} className="text-sm">
                                <p><span className="font-semibold">{new Date(vac.date).toLocaleDateString()}:</span> {vac.name}</p>
                            </div>
                        )) : <p className="text-slate-500 text-sm">No se encontraron registros de vacunas.</p>}
                    </div>
                </InfoCard>
            </div>

            <InfoCard title="Notas del Veterinario">
                <p className="text-sm text-slate-700 whitespace-pre-wrap">{sow.notes || "No hay notas disponibles."}</p>
            </InfoCard>
        </div>
    );
};