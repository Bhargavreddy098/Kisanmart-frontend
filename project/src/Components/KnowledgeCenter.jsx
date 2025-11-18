import React, { useState } from 'react';

const KnowledgeCenter = () => {
  const [selectedCrop, setSelectedCrop] = useState('Cotton');
  
  const crops = [
    { id: 'Paddy', name: 'Paddy' },
    { id: 'Cotton', name: 'Cotton' },
    { id: 'Wheat', name: 'Wheat' },
    { id: 'Sugarcane', name: 'Sugarcane' },
    { id: 'Maize', name: 'Maize' }
  ];
  
  const cropDetails = {
    Cotton: {
      season: 'Kharif, June–July',
      duration: '150–180 days',
      soil: 'Black cotton soil, well-drained',
      varieties: ['Bunny', 'RCH 2'],
      sowingRate: '1–1.5 kg/acre',
      spacing: '90 cm × 60 cm',
      fertilizers: [
        { name: 'Urea', amount: '100kg' },
        { name: 'DAP', amount: '50kg' },
        { name: 'MOP', amount: '25kg' }
      ],
      pests: [
        { name: 'Bollworm', treatment: 'Spinosad' },
        { name: 'Wilt', treatment: 'Copper oxychloride' },
        { name: 'Aphids', treatment: 'Imidacloprid' }
      ],
      yield: '10–15 quintals/acre',
      price: '₹6,000–8,000/quintal'
    },
    Paddy: {
      season: 'Kharif, July–August',
      duration: '120–150 days',
      soil: 'Clay loam, well-drained',
      varieties: ['IR 64', 'Swarna'],
      sowingRate: '20–25 kg/acre',
      spacing: '20 cm × 15 cm',
      fertilizers: [
        { name: 'Urea', amount: '120kg' },
        { name: 'DAP', amount: '60kg' },
        { name: 'MOP', amount: '40kg' }
      ],
      pests: [
        { name: 'Stem borer', treatment: 'Cartap hydrochloride' },
        { name: 'Leaf folder', treatment: 'Chlorpyriphos' },
        { name: 'Blast', treatment: 'Tricyclazole' }
      ],
      yield: '25–30 quintals/acre',
      price: '₹1,800–2,200/quintal'
    },
    Wheat: {
      season: 'Rabi, October–November',
      duration: '110–130 days',
      soil: 'Loamy soil, well-drained',
      varieties: ['HD 2967', 'PBW 550'],
      sowingRate: '40–45 kg/acre',
      spacing: '20–22.5 cm row to row',
      fertilizers: [
        { name: 'Urea', amount: '150kg' },
        { name: 'DAP', amount: '75kg' },
        { name: 'MOP', amount: '50kg' }
      ],
      pests: [
        { name: 'Aphids', treatment: 'Dimethoate' },
        { name: 'Termites', treatment: 'Chlorpyriphos' },
        { name: 'Rust', treatment: 'Propiconazole' }
      ],
      yield: '20–25 quintals/acre',
      price: '₹1,900–2,300/quintal'
    },
    Sugarcane: {
      season: 'Year-round, February–March',
      duration: '10–12 months',
      soil: 'Deep loamy soil',
      varieties: ['Co 86032', 'Co 0238'],
      sowingRate: '35–40 thousand buds/acre',
      spacing: '90 cm × 60 cm',
      fertilizers: [
        { name: 'Urea', amount: '200kg' },
        { name: 'DAP', amount: '100kg' },
        { name: 'MOP', amount: '100kg' }
      ],
      pests: [
        { name: 'Early shoot borer', treatment: 'Fipronil' },
        { name: 'Top borer', treatment: 'Cartap hydrochloride' },
        { name: 'Red rot', treatment: 'Carbendazim' }
      ],
      yield: '300–400 quintals/acre',
      price: '₹300–350/quintal'
    },
    Maize: {
      season: 'Kharif, June–July',
      duration: '90–110 days',
      soil: 'Well-drained loamy soil',
      varieties: ['DHM 117', 'NK 6240'],
      sowingRate: '8–10 kg/acre',
      spacing: '60 cm × 20 cm',
      fertilizers: [
        { name: 'Urea', amount: '120kg' },
        { name: 'DAP', amount: '60kg' },
        { name: 'MOP', amount: '40kg' }
      ],
      pests: [
        { name: 'Fall armyworm', treatment: 'Spinosad' },
        { name: 'Stem borer', treatment: 'Chlorantraniliprole' },
        { name: 'Turcicum leaf blight', treatment: 'Mancozeb' }
      ],
      yield: '20–25 quintals/acre',
      price: '₹1,500–1,900/quintal'
    }
  };

  const currentCrop = cropDetails[selectedCrop];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Crop Guide – From Seed to Success</h1>
          <p className="text-gray-600 mt-2">Learn how to grow your crops the right way. This section gives you step-by-step guidance from seed selection and planting to harvesting and earning
profits. Whether you are a new or experienced farmer, explore best practices for each crop and get product suggestions to support every stage.</p>
        </header>
        
        <div className="flex flex-col md:flex-row gap-6">
          {/* Navigation */}
          <nav className="w-full md:w-64">
            <h2 className="text-lg font-semibold text-gray-700 mb-3">Select Crop</h2>
            <ul className="space-y-1">
              {crops.map((crop) => (
                <li 
                  key={crop.id}
                  className={`p-3 rounded-md cursor-pointer transition-colors ${
                    selectedCrop === crop.id 
                      ? 'bg-[#fb6f04] text-white font-medium' 
                      : 'hover:bg-gray-100'
                  }`}
                  onClick={() => setSelectedCrop(crop.id)}
                >
                  {crop.name}
                </li>
              ))}
            </ul>
          </nav>
          
          {/* Main Content */}
          <main className="flex-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-gray-800">{selectedCrop} Cultivation Guide</h2>
                <span className="bg-[#04ad2c] px-3 py-1 rounded-full text-sm font-medium">
                  {currentCrop.season}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Duration</h3>
                    <p className="text-gray-600">{currentCrop.duration}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Soil Type</h3>
                    <p className="text-gray-600">{currentCrop.soil}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Recommended Varieties</h3>
                    <div className="flex flex-wrap gap-2">
                      {currentCrop.varieties.map((variety, index) => (
                        <span key={index} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                          {variety}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Sowing Rate</h3>
                    <p className="text-gray-600">{currentCrop.sowingRate}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Spacing</h3>
                    <p className="text-gray-600">{currentCrop.spacing}</p>
                  </div>
                </div>
                
                {/* Right Column */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Fertilizers</h3>
                    <ul className="space-y-2">
                      {currentCrop.fertilizers.map((fertilizer, index) => (
                        <li key={index} className="flex justify-between">
                          <span className="text-gray-600">{fertilizer.name}</span>
                          <span className="font-medium">{fertilizer.amount}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Pest Management</h3>
                    <ul className="space-y-3">
                      {currentCrop.pests.map((pest, index) => (
                        <li key={index} className="border-l-4 border-red-500 pl-3 py-1">
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-800">{pest.name}</span>
                            <span className="text-gray-600">{pest.treatment}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Expected Yield</h3>
                    <p className="text-gray-600">{currentCrop.yield}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Market Price</h3>
                    <p className="text-gray-600">{currentCrop.price}</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-700 mb-3">Cultivation Tips</h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-600">
                  <li>Ensure proper soil preparation before sowing</li>
                  <li>Follow recommended irrigation schedule</li>
                  <li>Monitor crops regularly for early pest detection</li>
                  <li>Harvest at optimal maturity for best quality</li>
                </ul>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeCenter;