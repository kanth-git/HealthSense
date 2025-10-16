// MedicineOrder.tsx
import { useState } from 'react';
import { ArrowLeft, Search, Phone, MapPin, Clock } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Mock data
const pharmacies = [
  { id: 1, name: 'MedPlus Pharmacy', lat: 13.6375, lng: 79.4192, phone: '0877-1234567', medicines: ['Paracetamol', 'Ibuprofen', 'Cetirizine'] },
  { id: 2, name: 'Apollo Pharmacy', lat: 13.6385, lng: 79.4180, phone: '0877-2345678', medicines: ['Paracetamol', 'Amoxicillin', 'Metformin'] },
  { id: 3, name: 'Wellness Forever', lat: 13.6390, lng: 79.4200, phone: '0877-3456789', medicines: ['Ibuprofen', 'Cetirizine', 'Vitamin C'] },
  { id: 4, name: 'Netmeds Store', lat: 13.6370, lng: 79.4210, phone: '0877-4567890', medicines: ['Paracetamol', 'Vitamin D', 'Metformin'] },
  { id: 5, name: '1mg Store', lat: 13.6360, lng: 79.4175, phone: '0877-5678901', medicines: ['Ibuprofen', 'Amoxicillin', 'Cetirizine'] },
];

const medicineDatabase: Record<string, { price: number; genericAlternatives: string[] }> = {
  Paracetamol: { price: 50, genericAlternatives: ['Acetaminophen'] },
  Ibuprofen: { price: 60, genericAlternatives: ['Brufen'] },
  Cetirizine: { price: 40, genericAlternatives: ['Zyrtec'] },
  Amoxicillin: { price: 80, genericAlternatives: ['Mox'] },
  Metformin: { price: 70, genericAlternatives: ['Glucophage'] },
  'Vitamin C': { price: 30, genericAlternatives: [] },
  'Vitamin D': { price: 35, genericAlternatives: [] },
};

// Leaflet custom marker
const blueIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface Order {
  id: number;
  medicine: string;
  pharmacy: string;
  time: string;
  emergency: boolean;
}

interface MedicineOrderProps {
  onBack: () => void;
}

export default function MedicineOrder({ onBack }: MedicineOrderProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMedicine, setSelectedMedicine] = useState<string | null>(null);
  const [genericAlternatives, setGenericAlternatives] = useState<string[]>([]);
  const [availablePharmacies, setAvailablePharmacies] = useState(pharmacies);
  const [orders, setOrders] = useState<Order[]>([]);
  const [orderMessage, setOrderMessage] = useState<string>('');
  const [orderIdCounter, setOrderIdCounter] = useState(1);

  const userLocation: [number, number] = [13.6375, 79.4192]; // Mohan Babu University, Tirupati

  // Handle Medicine Search
  const handleSearch = (medicine?: string) => {
    const term = medicine || searchTerm.trim();
    if (!term) return;

    const exact = Object.keys(medicineDatabase).find(
      (med) => med.toLowerCase() === term.toLowerCase()
    );
    const similar = Object.keys(medicineDatabase).filter(
      (med) => med.toLowerCase().includes(term.toLowerCase())
    );
    const finalMed = exact || similar[0];

    if (!finalMed) {
      alert('Medicine not found. Try another name.');
      setSelectedMedicine(null);
      setGenericAlternatives([]);
      setAvailablePharmacies(pharmacies);
      return;
    }

    setSelectedMedicine(finalMed);
    setGenericAlternatives(medicineDatabase[finalMed].genericAlternatives);

    const filteredPharmacies = pharmacies.filter(p =>
      p.medicines.some(m => m.toLowerCase() === finalMed.toLowerCase())
    );
    setAvailablePharmacies(filteredPharmacies);
  };

  // Place Order
  const handleOrder = (pharmacyName: string, medicine: string, emergency = false) => {
    const newOrder: Order = {
      id: orderIdCounter,
      medicine,
      pharmacy: pharmacyName,
      time: new Date().toLocaleTimeString(),
      emergency,
    };
    setOrders(prev => [newOrder, ...prev]);
    setOrderIdCounter(prev => prev + 1);

    setOrderMessage(
      emergency
        ? `🚨 Emergency order placed for ${medicine} from ${pharmacyName}. Estimated delivery: 30 min`
        : `Order placed for ${medicine} from ${pharmacyName} (30-45 min delivery)`
    );

    setTimeout(() => setOrderMessage(''), 5000);
  };

  const deleteOrder = (id: number) => setOrders(prev => prev.filter(o => o.id !== id));
  const reorder = (order: Order) => handleOrder(order.pharmacy, order.medicine, order.emergency);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="sticky top-0 bg-gradient-to-r from-[#4baca0] to-sky-700 shadow-md z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button onClick={onBack} className="flex items-center space-x-2 text-white hover:bg-white/20 px-4 py-2 rounded-full transition-all duration-300">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Home</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#4baca0] mb-2">Order Medicines</h1>
          <p className="text-gray-600">Find nearby pharmacies and order safely</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 relative">
          <div className="flex space-x-4">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Enter medicine name (e.g., Paracetamol, Ibuprofen)"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#4baca0] focus:ring-2 focus:ring-[#4baca0]/30 outline-none transition-all duration-300"
            />
            <button
              onClick={() => handleSearch()}
              className="bg-[#4baca0] hover:bg-[#3d8a80] text-white px-8 py-3 rounded-lg transition-all flex items-center space-x-2 hover:scale-105"
            >
              <Search className="w-5 h-5" />
              <span>Search</span>
            </button>
          </div>

          {/* Search Suggestions */}
          {searchTerm && (
            <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg mt-1 max-h-40 overflow-y-auto shadow-lg z-20">
              {Object.keys(medicineDatabase)
                .filter(med => med.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((med) => (
                  <div
                    key={med}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      setSearchTerm(med);
                      handleSearch(med);
                    }}
                  >
                    {med}
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Nearby Pharmacies */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Nearby Pharmacies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {availablePharmacies.map(pharmacy => (
              <div key={pharmacy.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
                <h3 className="font-bold text-lg text-gray-800 mb-2">{pharmacy.name}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-gray-600 text-sm">
                    <MapPin className="w-4 h-4 text-[#2A9D8F]" />
                    <span>~2.5 km away</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600 text-sm">
                    <Clock className="w-4 h-4 text-[#2A9D8F]" />
                    <span>30-45 min delivery</span>
                  </div>
                </div>

                {selectedMedicine && pharmacy.medicines.some(m => m.toLowerCase() === selectedMedicine.toLowerCase()) && (
                  <div className="mb-4">
                    <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                      ✓ {selectedMedicine} Available
                    </span>
                  </div>
                )}

                {/* Generic Alternatives */}
                {selectedMedicine && genericAlternatives.length > 0 && (
                  <div className="mb-4 p-2 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg">
                    <p className="text-sm text-yellow-800 font-medium">Generic alternatives:</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {genericAlternatives.map((alt, idx) => (
                        <span key={idx} className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">{alt}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Order Buttons */}
                <div className="flex space-x-2">
                  <a
                    href={`tel:${pharmacy.phone}`}
                    className="flex-1 bg-[#4baca0] hover:bg-[#3d8a80] text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 text-sm hover:scale-105 transition-all duration-300"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call</span>
                  </a>

                  <button
                    onClick={() => handleOrder(pharmacy.name, selectedMedicine!)}
                    disabled={
                      !selectedMedicine ||
                      !pharmacy.medicines.some(m => m.toLowerCase() === selectedMedicine.toLowerCase())
                    }
                    className="flex-1 bg-[#4baca0] hover:bg-[#3d8a80] text-white px-4 py-2 rounded-lg transition-all disabled:bg-gray-300 disabled:cursor-not-allowed text-sm hover:scale-105 duration-300"
                  >
                    Order
                  </button>

                  <button
                    onClick={() => handleOrder(pharmacy.name, selectedMedicine!, true)}
                    disabled={
                      !selectedMedicine ||
                      !pharmacy.medicines.some(m => m.toLowerCase() === selectedMedicine.toLowerCase())
                    }
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all disabled:bg-gray-300 disabled:cursor-not-allowed text-sm"
                  >
                    Emergency
                  </button>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${pharmacy.lat},${pharmacy.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2A9D8F] hover:underline text-sm mt-2 inline-block"
                >
                  View on Google Maps
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Order Message */}
        {orderMessage && (
          <div className="bg-green-50 text-green-800 rounded-xl p-4 mb-8 shadow-md">
            <p>{orderMessage}</p>
          </div>
        )}

        {/* Order History */}
        {orders.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Order History</h2>
              <button
                onClick={() => setOrders([])}
                className="text-red-600 hover:underline text-sm"
              >
                Clear All
              </button>
            </div>
            <div className="space-y-2">
              {orders.map(order => (
                <div key={order.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-800">{order.medicine} from {order.pharmacy} {order.emergency ? '(Emergency)' : ''}</p>
                    <p className="text-xs text-gray-500">{order.time}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => reorder(order)}
                      className="bg-[#4baca0] text-white px-3 py-1 rounded-lg text-sm hover:bg-[#3d8a80] hover:scale-105 transition-all duration-300"
                    >
                      Reorder
                    </button>
                    <button
                      onClick={() => deleteOrder(order.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Map */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center space-x-2 mb-4">
            <MapPin className="w-6 h-6 text-[#2A9D8F]" />
            <h2 className="text-2xl font-bold text-gray-800">Pharmacy Locations</h2>
          </div>
          <div className="h-96 rounded-xl overflow-hidden">
            <MapContainer center={userLocation} zoom={15} style={{ height: '100%', width: '100%' }}>
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; OpenStreetMap contributors'
              />
              {availablePharmacies.map(pharmacy => (
                <Marker key={pharmacy.id} position={[pharmacy.lat, pharmacy.lng]} icon={blueIcon}>
                  <Popup>
                    <div className="p-2">
                      <h3 className="font-bold text-[#2A9D8F]">{pharmacy.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">Available medicines:</p>
                      <ul className="text-xs text-gray-700 mb-2">
                        {pharmacy.medicines.slice(0, 3).map((med, idx) => (
                          <li key={idx}>• {med}</li>
                        ))}
                      </ul>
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
      </div>
    </div>
  );
}
