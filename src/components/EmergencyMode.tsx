import { useState, useEffect } from 'react';
import { AlertCircle, Phone, MapPin, ArrowLeft } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { detectEmergency, Symptoms } from '../utils/emergencyDetection';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const redIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const blueIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Correct MBU Rangampet coordinates
const userLocation: [number, number] = [13.62004, 79.29034]; 

// Nearby hospitals and pharmacies near MBU Rangampet
const hospitals = [
  { id: 1, name: "SVR Hospital", lat: 13.6225, lng: 79.2885, phone: "+91-1234567890" },
  { id: 2, name: "Rangampet Medical Center", lat: 13.6180, lng: 79.2920, phone: "+91-9876543210" }
];

const pharmacies = [
  { id: 1, name: "MBU Pharmacy", lat: 13.6205, lng: 79.2910, phone: "+91-1112223334" },
  { id: 2, name: "Tirupati Meds", lat: 13.6230, lng: 79.2895, phone: "+91-5556667778" }
];

interface EmergencyModeProps {
  onBack: () => void;
}

export default function EmergencyMode({ onBack }: EmergencyModeProps) {
  const [symptoms, setSymptoms] = useState<Symptoms>({
    fever: 98.6,
    pulse: 72,
    bloodPressureSystolic: 120,
    bloodPressureDiastolic: 80,
    chestPain: false,
    breathingDifficulty: false,
    severeHeadache: false,
    unconsciousness: false,
    additionalSymptoms: ''
  });

  const [result, setResult] = useState<ReturnType<typeof detectEmergency> | null>(null);
  const [ambulanceCalled, setAmbulanceCalled] = useState(false);

  // Automatically check emergency status when symptoms change
  useEffect(() => {
    const emergencyResult = detectEmergency(symptoms);
    setResult(emergencyResult);
  }, [symptoms]);

  const handleAnalyze = () => {
    const detection = detectEmergency(symptoms);
    setResult(detection);
    if (detection.isEmergency) setAmbulanceCalled(false);
  };

  const handleCallAmbulance = () => {
    setAmbulanceCalled(true);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 border-red-500 text-red-900';
      case 'high': return 'bg-orange-100 border-orange-500 text-orange-900';
      case 'moderate': return 'bg-yellow-100 border-yellow-500 text-yellow-900';
      default: return 'bg-green-100 border-green-500 text-green-900';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sticky Navbar */}
      <div className="fixed top-0 left-0 w-full bg-gradient-to-r from-[#4baca0] to-sky-700 shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-white hover:bg-white/20 rounded-full px-4 py-2 transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Home</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#4baca0] mb-2">Emergency Detection</h1>
          <p className="text-gray-600">Enter your symptoms and vitals for instant analysis</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Left: Vitals & Symptoms */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Vital Signs</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Body Temperature (°F)</label>
                <input
                  type="number"
                  value={symptoms.fever}
                  onChange={(e) => setSymptoms({ ...symptoms, fever: parseFloat(e.target.value) })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#4baca0] focus:ring-2 focus:ring-[#4baca0]/30 outline-none transition-all duration-300"
                  step="0.1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pulse Rate (bpm)</label>
                <input
                  type="number"
                  value={symptoms.pulse}
                  onChange={(e) => setSymptoms({ ...symptoms, pulse: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#005A9C] focus:ring-2 focus:ring-[#005A9C]/20 outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">BP Systolic</label>
                  <input
                    type="number"
                    value={symptoms.bloodPressureSystolic}
                    onChange={(e) => setSymptoms({ ...symptoms, bloodPressureSystolic: parseInt(e.target.value) })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#005A9C] focus:ring-2 focus:ring-[#005A9C]/20 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">BP Diastolic</label>
                  <input
                    type="number"
                    value={symptoms.bloodPressureDiastolic}
                    onChange={(e) => setSymptoms({ ...symptoms, bloodPressureDiastolic: parseInt(e.target.value) })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#005A9C] focus:ring-2 focus:ring-[#005A9C]/20 outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-800 mt-6 mb-4">Symptoms</h3>
            <div className="space-y-3">
              {[
                { key: 'chestPain', label: 'Chest Pain' },
                { key: 'breathingDifficulty', label: 'Breathing Difficulty' },
                { key: 'severeHeadache', label: 'Severe Headache' },
                { key: 'unconsciousness', label: 'Unconsciousness' },
              ].map(({ key, label }) => (
                <label key={key} className="flex items-center space-x-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={symptoms[key as keyof Symptoms] as boolean}
                    onChange={(e) => setSymptoms({ ...symptoms, [key]: e.target.checked })}
                    className="w-5 h-5 text-[#4baca0] border-gray-300 rounded focus:ring-[#4baca0] cursor-pointer"
                  />
                  <span className="text-gray-700 group-hover:text-gray-900 transition-colors">{label}</span>
                </label>
              ))}
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Additional Symptoms</label>
              <textarea
                value={symptoms.additionalSymptoms}
                onChange={(e) => setSymptoms({ ...symptoms, additionalSymptoms: e.target.value })}
                placeholder="Type any other symptoms..."
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#4baca0] focus:ring-2 focus:ring-[#4baca0]/30 outline-none transition-all duration-300 resize-none"
                rows={3}
              />
            </div>

            <button
              onClick={handleAnalyze}
              className="w-full mt-6 bg-[#4baca0] hover:bg-[#3d8a80] text-white font-bold py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Analyze Emergency Status
            </button>
          </div>

          {/* Right: Result & First Aid */}
          <div className="space-y-6">
            {result && (
              <>
                <div className={`rounded-2xl shadow-xl p-6 border-l-4 ${getSeverityColor(result.severity)}`}>
                  <div className="flex items-start space-x-3 mb-4">
                    <AlertCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold mb-2">
                        {result.isEmergency ? '🚨 Emergency Detected!' : '✓ Status Check Complete'}
                      </h3>
                      <p className="font-semibold mb-2">Severity: {result.severity.toUpperCase()}</p>
                      <ul className="space-y-1">
                        {result.reasons.map((reason, idx) => (
                          <li key={idx} className="text-sm">• {reason}</li>
                        ))}
                        {symptoms.additionalSymptoms && (
                          <li className="text-sm text-blue-700">• Additional Symptoms: {symptoms.additionalSymptoms}</li>
                        )}
                      </ul>
                    </div>
                  </div>

                  {result.isEmergency && !ambulanceCalled && (
                    <button
                      onClick={handleCallAmbulance}
                      className="w-full bg-[#E63946] hover:bg-[#d62839] text-white font-bold py-3 rounded-lg transition-all transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                    >
                      <Phone className="w-5 h-5" />
                      <span>Call Ambulance (Mock)</span>
                    </button>
                  )}

                  {ambulanceCalled && (
                    <div className="bg-green-500 text-white p-4 rounded-lg text-center font-bold animate-pulse">
                      ✓ Ambulance on the way! (Mock Alert)
                    </div>
                  )}
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">First-Aid Guidance</h3>
                  <ul className="space-y-2">
                    {result.firstAid.map((aid, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-gray-700">
                        <span className="text-[#2A9D8F] font-bold">•</span>
                        <span>{aid}</span>
                      </li>
                    ))}
                    {symptoms.additionalSymptoms && (
                      <li className="flex items-start space-x-2 text-blue-700">
                        <span className="text-[#2A9D8F] font-bold">•</span>
                        <span>Additional Symptoms Provided: {symptoms.additionalSymptoms}</span>
                      </li>
                    )}
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Map */}
        {result && (
          <div className="bg-white rounded-2xl shadow-xl p-6 mt-6">
            <div className="flex items-center space-x-2 mb-4">
              <MapPin className="w-6 h-6 text-[#4baca0]" />
              <h2 className="text-2xl font-bold text-gray-800">Nearby Emergency Services</h2>
            </div>
            <p className="text-gray-600 mb-4">Hospitals (Red) and Pharmacies (Blue) within 2km of MBU, Rangampet</p>

            <div className="h-96 rounded-xl overflow-hidden">
              <MapContainer center={userLocation} zoom={15} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                <Circle center={userLocation} radius={2000} pathOptions={{ color: '#005A9C', fillColor: '#005A9C', fillOpacity: 0.1 }} />

                {hospitals.map(hospital => (
                  <Marker key={hospital.id} position={[hospital.lat, hospital.lng]} icon={redIcon}>
                    <Popup>
                      <div className="p-2">
                        <h3 className="font-bold text-[#E63946]">{hospital.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">Hospital</p>
                        <a href={`tel:${hospital.phone}`} className="text-[#005A9C] hover:underline text-sm flex items-center space-x-1">
                          <Phone className="w-4 h-4" />
                          <span>{hospital.phone}</span>
                        </a>
                      </div>
                    </Popup>
                  </Marker>
                ))}

                {pharmacies.map(pharmacy => (
                  <Marker key={pharmacy.id} position={[pharmacy.lat, pharmacy.lng]} icon={blueIcon}>
                    <Popup>
                      <div className="p-2">
                        <h3 className="font-bold text-[#005A9C]">{pharmacy.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">Pharmacy</p>
                        <a href={`tel:${pharmacy.phone}`} className="text-[#005A9C] hover:underline text-sm flex items-center space-x-1">
                          <Phone className="w-4 h-4" />
                          <span>{pharmacy.phone}</span>
                        </a>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
