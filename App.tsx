import React, { useState, useEffect, useMemo } from 'react';
import { Farm, Sow, Geolocation } from './types';
import { AiAssistant } from './components/AiAssistant';
import { SowDetail } from './components/SowDetail';
import { FarmIcon, PigIcon, AiIcon, LocationIcon, PlusIcon, ArrowLeftIcon } from './components/icons';

// DATOS DE EJEMPLO
const MOCK_FARMS: Farm[] = [
    {
        id: 'farm-1',
        name: 'Granja Valle Verde',
        geolocation: null,
        sows: [
            {
                id: 'sow-101',
                earTag: 'GV-101',
                breed: 'Yorkshire',
                litters: [
                    { id: 'l1', farrowingDate: '2023-05-20', liveBorn: 12, stillborn: 1, mummified: 0, weaned: 11 },
                    { id: 'l2', farrowingDate: '2023-11-15', liveBorn: 14, stillborn: 0, mummified: 0, weaned: 13 },
                ],
                medications: [{ id: 'm1', date: '2023-11-16', name: 'Oxitocina', reason: 'Asistencia post-parto' }],
                vaccinations: [{ id: 'v1', date: '2023-04-01', name: 'Parvo/Lepto' }],
                matings: [{ id: 'ma1', date: '2023-07-25', type: 'Inseminación Artificial', checkupDate: '2023-08-22', probableFarrowingDate: '2023-11-15' }],
                feedRecords: [],
                notes: 'Buena madre, rendimiento constante.'
            },
            {
                id: 'sow-102',
                earTag: 'GV-102',
                breed: 'Duroc',
                litters: [{ id: 'l3', farrowingDate: '2023-09-01', liveBorn: 10, stillborn: 2, mummified: 1, weaned: 8 }],
                medications: [],
                vaccinations: [{ id: 'v2', date: '2023-04-01', name: 'Parvo/Lepto' }],
                matings: [{ id: 'ma2', date: '2023-05-11', type: 'Monta Natural', checkupDate: '2023-06-08', probableFarrowingDate: '2023-09-01' }],
                feedRecords: [],
                notes: 'El primer parto tuvo algunas dificultades. Monitorear de cerca.'
            }
        ]
    },
    {
        id: 'farm-2',
        name: 'Granja Pinar',
        geolocation: null,
        sows: [
             {
                id: 'sow-201',
                earTag: 'PR-201',
                breed: 'Landrace',
                litters: [],
                medications: [],
                vaccinations: [],
                matings: [],
                feedRecords: [],
                notes: 'Primeriza, recién adquirida.'
            }
        ]
    }
];


type View = 'FARM_LIST' | 'SOW_LIST' | 'SOW_DETAIL' | 'AI_ASSISTANT';

const App: React.FC = () => {
    const [farms, setFarms] = useState<Farm[]>(MOCK_FARMS);
    const [selectedFarmId, setSelectedFarmId] = useState<string | null>(null);
    const [selectedSowId, setSelectedSowId] = useState<string | null>(null);
    const [currentView, setCurrentView] = useState<View>('FARM_LIST');

    const selectedFarm = useMemo(() => farms.find(f => f.id === selectedFarmId), [farms, selectedFarmId]);
    const selectedSow = useMemo(() => selectedFarm?.sows.find(s => s.id === selectedSowId), [selectedFarm, selectedSowId]);

    const handleSelectFarm = (farmId: string) => {
        setSelectedFarmId(farmId);
        setCurrentView('SOW_LIST');
    };

    const handleSelectSow = (sowId: string) => {
        setSelectedSowId(sowId);
        setCurrentView('SOW_DETAIL');
    };

    const handleBack = () => {
        if (currentView === 'SOW_DETAIL' || currentView === 'AI_ASSISTANT') {
            setCurrentView('SOW_LIST');
            setSelectedSowId(null);
        } else if (currentView === 'SOW_LIST') {
            setCurrentView('FARM_LIST');
            setSelectedFarmId(null);
        }
    };
    
    const getGeolocation = (farmId: string) => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                const { latitude, longitude } = position.coords;
                setFarms(prevFarms => prevFarms.map(farm => 
                    farm.id === farmId 
                        ? { ...farm, geolocation: { lat: latitude, lng: longitude } }
                        : farm
                ));
            }, (error) => {
                console.error("Error al obtener la ubicación: ", error);
                alert("No se pudo obtener la ubicación. Por favor, asegúrese de que los servicios de ubicación estén habilitados.");
            });
        } else {
            alert("La geolocalización no es compatible con este navegador.");
        }
    };
    
    const renderHeader = () => {
        let title = "Granjas";
        if (currentView !== 'FARM_LIST' && selectedFarm) {
            title = selectedFarm.name;
        }
        if ((currentView === 'SOW_DETAIL' || currentView === 'AI_ASSISTANT') && selectedSow) {
             title += ` / Cerda ${selectedSow.earTag}`;
        }

        return (
             <header className="bg-white shadow-sm p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                     {currentView !== 'FARM_LIST' && (
                        <button onClick={handleBack} className="p-2 rounded-full hover:bg-slate-100">
                             <ArrowLeftIcon className="w-6 h-6 text-slate-600"/>
                        </button>
                    )}
                    <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
                </div>
                 {(currentView === 'SOW_DETAIL' || currentView === 'AI_ASSISTANT') && (
                     <div className="flex items-center gap-2">
                         <button 
                            onClick={() => setCurrentView('SOW_DETAIL')}
                            className={`px-4 py-2 text-sm font-semibold rounded-md flex items-center gap-2 ${currentView === 'SOW_DETAIL' ? 'bg-sky-600 text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}
                        >
                            <PigIcon className="w-4 h-4" /> Detalles
                         </button>
                         <button 
                            onClick={() => setCurrentView('AI_ASSISTANT')}
                            className={`px-4 py-2 text-sm font-semibold rounded-md flex items-center gap-2 ${currentView === 'AI_ASSISTANT' ? 'bg-sky-600 text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}
                         >
                            <AiIcon className="w-4 h-4" /> Asistente IA
                         </button>
                     </div>
                 )}
            </header>
        )
    }

    const renderContent = () => {
        switch (currentView) {
            case 'FARM_LIST':
                return <FarmList farms={farms} onSelectFarm={handleSelectFarm} onGetLocation={getGeolocation} />;
            case 'SOW_LIST':
                return selectedFarm ? <SowList sows={selectedFarm.sows} onSelectSow={handleSelectSow} /> : <p>Granja no encontrada.</p>;
            case 'SOW_DETAIL':
                return selectedSow ? <SowDetail sow={selectedSow} /> : <p>Cerda no encontrada.</p>;
            case 'AI_ASSISTANT':
                return <AiAssistant sow={selectedSow ?? null} farm={selectedFarm ?? null} />;
            default:
                return <p>Seleccione una granja para comenzar.</p>;
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-100">
            {renderHeader()}
            <main className="flex-1 p-6 overflow-y-auto">
                {renderContent()}
            </main>
        </div>
    );
};

// Sub-components defined outside App to avoid re-renders
const FarmList: React.FC<{ farms: Farm[], onSelectFarm: (id: string) => void, onGetLocation: (id: string) => void }> = ({ farms, onSelectFarm, onGetLocation }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {farms.map(farm => (
            <div key={farm.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                <div className="p-5" onClick={() => onSelectFarm(farm.id)}>
                    <div className="flex items-center gap-3 mb-3">
                        <FarmIcon className="w-8 h-8 text-sky-600" />
                        <h2 className="text-xl font-bold text-slate-800">{farm.name}</h2>
                    </div>
                    <p className="text-slate-500">{farm.sows.length} Cerdas</p>
                </div>
                 <div className="border-t p-3 flex justify-between items-center bg-slate-50 rounded-b-lg">
                    {farm.geolocation ? (
                        <p className="text-xs text-green-700">Ubicación capturada</p>
                    ) : (
                         <button onClick={(e) => { e.stopPropagation(); onGetLocation(farm.id); }} className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-sky-700 font-semibold">
                            <LocationIcon className="w-4 h-4" /> Capturar Geolocalización
                        </button>
                    )}
                </div>
            </div>
        ))}
    </div>
);

const SowList: React.FC<{ sows: Sow[], onSelectSow: (id: string) => void }> = ({ sows, onSelectSow }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {sows.map(sow => (
            <div key={sow.id} onClick={() => onSelectSow(sow.id)} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer p-5">
                <div className="flex items-center gap-3 mb-2">
                     <PigIcon className="w-7 h-7 text-sky-600" />
                    <h3 className="text-lg font-bold text-slate-800">Cerda {sow.earTag}</h3>
                </div>
                <p className="text-sm text-slate-600">Raza: {sow.breed}</p>
                <p className="text-sm text-slate-600">Partos: {sow.litters.length}</p>
            </div>
        ))}
    </div>
);


export default App;