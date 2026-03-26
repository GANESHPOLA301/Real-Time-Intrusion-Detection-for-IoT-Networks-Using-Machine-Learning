import React, { useState, useEffect, useCallback } from 'react';
import { Dashboard } from './components/Dashboard';
import { ThreatDetailsModal } from './components/ThreatDetailsModal';
import type { Alert, Device, Link, TrafficPoint } from './types';
import { startSimulation, resetSimulationState } from './services/simulationService';

const App: React.FC = () => {
    const [devices, setDevices] = useState<Device[]>([]);
    const [links, setLinks] = useState<Link[]>([]);
    const [trafficData, setTrafficData] = useState<TrafficPoint[]>([]);
    const [alerts, setAlerts] = useState<Alert[]>([]);
    const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
    const [isDarkMode, setIsDarkMode] = useState(true);

    const handleNewData = useCallback((data: {
        devices: Device[],
        links: Link[],
        traffic: TrafficPoint,
        alert?: Alert
    }) => {
        setDevices(data.devices);
        setLinks(data.links);
        setTrafficData(prev => {
            const newTraffic = [...prev, data.traffic];
            return newTraffic.length > 50 ? newTraffic.slice(1) : newTraffic;
        });
        if (data.alert) {
            setAlerts(prev => [data.alert!, ...prev].slice(0, 20));
        }
    }, []);

    useEffect(() => {
        const stopSimulation = startSimulation(handleNewData);
        return () => {
            stopSimulation();
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [handleNewData]);

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const handleSelectAlert = (alert: Alert) => {
        setSelectedAlert(alert);
    };

    const handleCloseModal = () => {
        setSelectedAlert(null);
    };

    const toggleTheme = () => {
        setIsDarkMode(prev => !prev);
    };

    const handleReset = () => {
        resetSimulationState();
        setTrafficData([]);
        setAlerts([]);
        setSelectedAlert(null);
    };

    return (
        <div className="min-h-screen bg-background text-text-primary transition-colors duration-300">
            <Dashboard
                devices={devices}
                links={links}
                trafficData={trafficData}
                alerts={alerts}
                onSelectAlert={handleSelectAlert}
                isDarkMode={isDarkMode}
                onToggleTheme={toggleTheme}
                onReset={handleReset}
            />
            {selectedAlert && (
                <ThreatDetailsModal alert={selectedAlert} onClose={handleCloseModal} />
            )}
        </div>
    );
};

export default App;