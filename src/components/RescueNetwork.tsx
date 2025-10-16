import { useState } from 'react';
import { ArrowLeft, Plus, Award, TrendingUp, Gift } from 'lucide-react';
import { initialRescueMedicines, RescueMedicine } from '../data/mockData';

interface RescueNetworkProps {
  onBack: () => void;
  userPoints: number;
  onPointsChange: (points: number) => void;
}

export default function RescueNetwork({ onBack, userPoints, onPointsChange }: RescueNetworkProps) {
  const [medicines, setMedicines] = useState<RescueMedicine[]>(initialRescueMedicines);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showPointsAnimation, setShowPointsAnimation] = useState(false);
  const [pointsGained, setPointsGained] = useState(0);

  const [newMedicine, setNewMedicine] = useState({
    name: '',
    expiryDate: '',
    quantity: 1,
    donorName: '',
    location: '',
  });

  const animatePoints = (points: number) => {
    setPointsGained(points);
    setShowPointsAnimation(true);
    setTimeout(() => setShowPointsAnimation(false), 2000);
  };

  const handleAddMedicine = () => {
    if (newMedicine.name && newMedicine.expiryDate && newMedicine.donorName && newMedicine.location) {
      const medicine: RescueMedicine = {
        id: `rm${Date.now()}`,
        ...newMedicine,
        claimed: false,
      };
      setMedicines([medicine, ...medicines]);
      setNewMedicine({ name: '', expiryDate: '', quantity: 1, donorName: '', location: '' });
      setShowAddForm(false);
      onPointsChange(userPoints + 10);
      animatePoints(10);
    }
  };

  const handleClaim = (id: string) => {
    setMedicines(medicines.map((m) => (m.id === id ? { ...m, claimed: true } : m)));
    onPointsChange(userPoints + 5);
    animatePoints(5);
  };

  const getUserLevel = (points: number) => {
    if (points >= 150) return { level: 'Gold', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    if (points >= 51) return { level: 'Silver', color: 'text-gray-600', bgColor: 'bg-gray-100' };
    return { level: 'Bronze', color: 'text-orange-600', bgColor: 'bg-orange-100' };
  };

  const level = getUserLevel(userPoints);
  const nextLevel = userPoints < 51 ? 51 : userPoints < 150 ? 150 : 200;
  const progress = ((userPoints / nextLevel) * 100).toFixed(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {showPointsAnimation && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 animate-bounce">
          <div className="bg-[#4baca0] text-white text-4xl font-bold px-8 py-6 rounded-2xl shadow-2xl">
            +{pointsGained} Points! 🎉
          </div>
        </div>
      )}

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#4baca0] mb-2">Rescue Network</h1>
          <p className="text-gray-600">Share unused medicines and save lives</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-[#4baca0] to-sky-700 text-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <Award className="w-12 h-12" />
              <span className="text-4xl font-bold">{userPoints}</span>
            </div>
            <p className="text-xl font-semibold">Community Points</p>
            <p className="text-sm opacity-90 mt-2">{level.level} Level</p>
          </div>

          <div className="bg-slate-50 rounded-2xl shadow-xl p-6 transform transition duration-500 hover:scale-105 hover:bg-white/90">
            <div className="flex items-center justify-between mb-4">
              <Gift className="w-12 h-12 text-[#4baca0]" />
              <span className="text-4xl font-bold text-gray-800">{medicines.filter((m) => !m.claimed).length}</span>
            </div>
            <p className="text-xl font-semibold text-gray-800">Available Medicines</p>
            <p className="text-sm text-gray-600 mt-2">Ready to rescue</p>
          </div>

          <div className="bg-slate-50 rounded-2xl shadow-xl p-6 transform transition duration-500 hover:scale-105 hover:bg-white/90">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-12 h-12 text-[#4baca0]" />
              <span className="text-4xl font-bold text-gray-800">{medicines.filter((m) => m.claimed).length}</span>
            </div>
            <p className="text-xl font-semibold text-gray-800">Lives Impacted</p>
            <p className="text-sm text-gray-600 mt-2">Medicines claimed</p>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl shadow-xl p-6 mb-8 transform transition duration-500 hover:bg-white/90">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-800">Your Progress</h3>
              <p className="text-sm text-gray-600">Next level at {nextLevel} points</p>
            </div>
            <div className={`px-4 py-2 rounded-full ${level.bgColor}`}>
              <span className={`font-bold ${level.color}`}>{level.level}</span>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-gradient-to-r from-[#4baca0] to-sky-700 h-full rounded-full transition-all duration-1000"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-right text-sm text-gray-600 mt-2">{progress}% Complete</p>
        </div>

        <div className="bg-slate-50 rounded-2xl shadow-xl p-6 mb-8 transform transition duration-500 hover:bg-white/90">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Add Medicine to Network</h2>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-[#4baca0] hover:bg-[#3d8a80] text-white px-6 py-3 rounded-lg transition-all transform hover:scale-105 shadow-lg flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>{showAddForm ? 'Cancel' : 'Add Medicine'}</span>
            </button>
          </div>

          {showAddForm && (
            <div className="grid md:grid-cols-2 gap-4 mb-6 p-6 bg-slate-50 rounded-xl">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Medicine Name</label>
                <input
                  type="text"
                  value={newMedicine.name}
                  onChange={(e) => setNewMedicine({ ...newMedicine, name: e.target.value })}
                  placeholder="e.g., Paracetamol 500mg"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#4baca0] focus:ring-2 focus:ring-[#4baca0]/20 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                <input
                  type="date"
                  value={newMedicine.expiryDate}
                  onChange={(e) => setNewMedicine({ ...newMedicine, expiryDate: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#4baca0] focus:ring-2 focus:ring-[#4baca0]/20 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                <input
                  type="number"
                  value={newMedicine.quantity}
                  onChange={(e) => setNewMedicine({ ...newMedicine, quantity: parseInt(e.target.value) })}
                  min="1"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#4baca0] focus:ring-2 focus:ring-[#4baca0]/20 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                <input
                  type="text"
                  value={newMedicine.donorName}
                  onChange={(e) => setNewMedicine({ ...newMedicine, donorName: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#4baca0] focus:ring-2 focus:ring-[#4baca0]/20 outline-none transition-all"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={newMedicine.location}
                  onChange={(e) => setNewMedicine({ ...newMedicine, location: e.target.value })}
                  placeholder="e.g., Noida Sector 62"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#4baca0] focus:ring-2 focus:ring-[#4baca0]/20 outline-none transition-all"
                />
              </div>

              <div className="md:col-span-2">
                <button
                  onClick={handleAddMedicine}
                  className="w-full bg-[#4baca0] hover:bg-sky-700 text-white font-bold py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg"
                >
                  Add Medicine (+10 Points)
                </button>
              </div>
            </div>
          )}

          <div className="bg-[#4baca0]/10 border border-[#4baca0]/20 rounded-lg p-4 mb-6">
            <h3 className="font-bold text-gray-800 mb-2">How Points Work:</h3>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Add medicine: <span className="font-semibold text-[#4baca0]">+10 points</span></li>
              <li>• Claim medicine: <span className="font-semibold text-[#4baca0]">+5 points</span></li>
              <li>• Verified expiry: <span className="font-semibold text-[#4baca0]">+3 points</span></li>
            </ul>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl shadow-xl p-6 transform transition duration-500 hover:bg-white/90">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Medicines</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {medicines.map((medicine) => (
              <div
                key={medicine.id}
                className={`border rounded-xl p-4 transition-all ${
                  medicine.claimed
                    ? 'border-gray-300 bg-gray-50 opacity-60'
                    : 'border-[#4baca0] bg-white hover:shadow-lg transform transition duration-500 hover:scale-105'
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-lg text-gray-800">{medicine.name}</h3>
                  {medicine.claimed ? (
                    <span className="bg-gray-300 text-gray-700 text-xs px-2 py-1 rounded">Claimed</span>
                  ) : (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Available</span>
                  )}
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <p>
                    <span className="font-semibold">Expires:</span> {medicine.expiryDate}
                  </p>
                  <p>
                    <span className="font-semibold">Quantity:</span> {medicine.quantity}
                  </p>
                  <p>
                    <span className="font-semibold">Donor:</span> {medicine.donorName}
                  </p>
                  <p>
                    <span className="font-semibold">Location:</span> {medicine.location}
                  </p>
                </div>

                {!medicine.claimed && (
                  <button
                    onClick={() => handleClaim(medicine.id)}
                    className="w-full bg-[#4baca0] hover:bg-sky-700 text-white font-bold py-2 rounded-lg transition-all"
                  >
                    Claim (+5 Points)
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
