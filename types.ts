
export interface Device {
    id: string;
    type: 'server' | 'camera' | 'thermostat' | 'light' | 'sensor' | 'router';
    ip: string;
    status: 'normal' | 'compromised' | 'offline';
    x?: number;
    y?: number;
    vx?: number;
    vy?: number;
    fx?: number | null;
    fy?: number | null;
}

export interface Link {
    source: string | Device;
    target: string | Device;
}

export interface TrafficPoint {
    time: string;
    packets: number;
    anomalousPackets: number;
}

export interface Alert {
    id: string;
    timestamp: string;
    severity: 'critical' | 'high' | 'medium' | 'low';
    type: 'DDoS' | 'Malware' | 'Intrusion' | 'Data Exfiltration';
    sourceIp: string;
    targetDevice: string;
    description: string;
}
