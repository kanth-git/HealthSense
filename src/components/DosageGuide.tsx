import { useState } from 'react';
import { ArrowLeft, Clock, Info, AlertCircle } from 'lucide-react';
import { dosageDatabase } from '../data/mockData';

interface DosageGuideProps {
  onBack: () => void;
}

export default function DosageGuide({ onBack }: DosageGuideProps) {
  const [medicineName, setMedicineName] = useState('');
  const [patientType, setPatientType] = useState<'kid' | 'adult'>('adult');
  const [dosageInfo, setDosageInfo] = useState<any>(null);

  const handleSearch = () => {
    const medicine = Object.keys(dosageDatabase).find(
      (key) => key.toLowerCase().includes(medicineName.toLowerCase())
    );
    if (medicine) {
      setDosageInfo(dosageDatabase[medicine]);
    } else {
      setDosageInfo(null);
    }
  };

  const currentDosage = dosageInfo ? dosageInfo[patientType] : null;

  const timeSlots = [
    { time: '8:00 AM', label: 'Morning', icon: '🌅' },
    { time: '2:00 PM', label: 'Afternoon', icon: '☀️' },
    { time: '8:00 PM', label: 'Night', icon: '🌙' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 bg-gradient-to-r from-[#4baca0] to-sky-700 shadow-md z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-white hover:bg-white/20 px-4 py-2 rounded-full transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Home</span>
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#4baca0] mb-2">When to Take Guide</h1>
          <p className="text-gray-600">Get personalized dosage guidance for your medicines</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Search Medicine</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Medicine Name</label>
              <input
                type="text"
                value={medicineName}
                onChange={(e) => setMedicineName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="e.g., Paracetamol, Ibuprofen, Cetirizine"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#4baca0] focus:ring-2 focus:ring-[#4baca0]/30 outline-none transition-all duration-300"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Patient Type</label>
              <div className="flex space-x-4">
                <button
                  onClick={() => setPatientType('kid')}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                    patientType === 'kid'
                      ? 'bg-[#4baca0] text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Kid (Under 12)
                </button>
                <button
                  onClick={() => setPatientType('adult')}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                    patientType === 'adult'
                      ? 'bg-[#005A9C] text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Adult
                </button>
              </div>
            </div>

            <button
              onClick={handleSearch}
              className="w-full bg-[#4baca0] hover:bg-[#3d8a80] text-white font-bold py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Get Dosage Information
            </button>
          </div>
        </div>

        {dosageInfo && currentDosage && (
          <>
            <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
              <div className="flex items-center space-x-3 mb-6">
                <Info className="w-8 h-8 text-[#4baca0]" />
                <h2 className="text-2xl font-bold text-gray-800">
                  {dosageInfo.medicine} - {patientType === 'kid' ? 'Child' : 'Adult'} Dosage
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-[#005A9C]/10 rounded-xl p-4 border border-[#005A9C]/20">
                  <h3 className="font-bold text-gray-800 mb-2">💊 Dose</h3>
                  <p className="text-gray-700">{currentDosage.dose}</p>
                </div>

                <div className="bg-[#2A9D8F]/10 rounded-xl p-4 border border-[#2A9D8F]/20">
                  <h3 className="font-bold text-gray-800 mb-2">⏰ Timing</h3>
                  <p className="text-gray-700">{currentDosage.timing}</p>
                </div>

                <div className="bg-[#005A9C]/10 rounded-xl p-4 border border-[#005A9C]/20">
                  <h3 className="font-bold text-gray-800 mb-2">🍽️ Food</h3>
                  <p className="text-gray-700">{currentDosage.food}</p>
                </div>

                <div className="bg-[#2A9D8F]/10 rounded-xl p-4 border border-[#2A9D8F]/20">
                  <h3 className="font-bold text-gray-800 mb-2">📅 Duration</h3>
                  <p className="text-gray-700">{currentDosage.duration}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
              <div className="flex items-center space-x-3 mb-6">
                <Clock className="w-8 h-8 text-[#4baca0]" />
                <h2 className="text-2xl font-bold text-gray-800">Daily Schedule</h2>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {timeSlots.map((slot, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-r from-[#4baca0] to-sky-700 text-white rounded-xl p-6 text-center transform hover:scale-105 transition-all shadow-lg"
                  >
                    <div className="text-4xl mb-3">{slot.icon}</div>
                    <h3 className="text-xl font-bold mb-2">{slot.label}</h3>
                    <p className="text-lg opacity-90">{slot.time}</p>
                    {currentDosage.timing.toLowerCase().includes(slot.label.toLowerCase()) && (
                      <div className="mt-3 bg-white/20 rounded-lg py-2 px-3">
                        <p className="text-sm font-semibold">✓ Take dose</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl shadow-xl p-6">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-yellow-900 mb-2">Important Reminders</h3>
                  <ul className="space-y-2 text-sm text-yellow-800">
                    <li>• Always complete the full course of antibiotics as prescribed</li>
                    <li>• Do not exceed the recommended dosage without consulting a doctor</li>
                    <li>• If you miss a dose, take it as soon as you remember (unless it's close to the next dose)</li>
                    <li>• Store medicines in a cool, dry place away from direct sunlight</li>
                    <li>• Check expiry dates before taking any medicine</li>
                    <li>• This is educational guidance only - consult a qualified doctor for medical advice</li>
                  </ul>
                </div>
              </div>
            </div>
          </>
        )}

        {medicineName && !dosageInfo && (
          <div className="bg-red-50 border border-red-200 rounded-2xl shadow-xl p-6">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-red-900 mb-2">Medicine Not Found</h3>
                <p className="text-red-800">
                  We don't have dosage information for "{medicineName}" in our database yet. Please consult
                  a qualified healthcare professional for accurate dosage information.
                </p>
                <p className="text-red-800 mt-2">
                  Available medicines: Paracetamol, Ibuprofen, Cetirizine, Amoxicillin
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
