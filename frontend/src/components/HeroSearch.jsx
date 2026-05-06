import { useState } from "react";
import { Plane, Hotel, Bus, Package, Search } from "lucide-react";

const HeroSearch = () => {
  const [activeTab, setActiveTab] = useState("flights");

  const [flightData, setFlightData] = useState({
    from: "",
    to: "",
    date: "",
    travellers: 1,
  });

  const [hotelData, setHotelData] = useState({
    location: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  const [busData, setBusData] = useState({
    from: "",
    to: "",
    date: "",
  });

  const [packageData, setPackageData] = useState({
    destination: "",
    budget: "",
    duration: "",
  });

  const tabs = [
    { id: "flights", label: "Flights", icon: Plane },
    { id: "hotels", label: "Hotels", icon: Hotel },
    { id: "buses", label: "Buses", icon: Bus },
    { id: "packages", label: "Packages", icon: Package },
  ];

  // Handlers
  const handleFlightChange = (e) => {
    const { name, value } = e.target;
    setFlightData({
      ...flightData,
      [name]: name === "travellers" ? Number(value) : value,
    });
  };

  const handleHotelChange = (e) => {
    const { name, value } = e.target;
    setHotelData({
      ...hotelData,
      [name]: name === "guests" ? Number(value) : value,
    });
  };

  const handleBusChange = (e) => {
    setBusData({ ...busData, [e.target.name]: e.target.value });
  };

  const handlePackageChange = (e) => {
    setPackageData({ ...packageData, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search:", {
      activeTab,
      flightData,
      hotelData,
      busData,
      packageData,
    });
  };

  return (
    <div className="relative h-96 bg-gradient-to-r from-blue-500 to-orange-500 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=400&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 h-full flex flex-col justify-center items-center p-4">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Plan Your Next Adventure
          </h1>
          <p className="text-lg text-gray-100">
            Search flights, hotels, buses, and packages
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-5xl">
          {/* Tabs */}
          <div className="flex gap-2 mb-6 border-b overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 font-medium ${
                    activeTab === tab.id
                      ? "text-orange-500 border-b-2 border-orange-500"
                      : "text-gray-600 hover:text-black"
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Form */}
          <form onSubmit={handleSearch}>
            {/* Flights */}
            {activeTab === "flights" && (
              <div className="grid md:grid-cols-5 gap-4 items-end">
                <input
                  type="text"
                  name="from"
                  placeholder="From"
                  value={flightData.from}
                  onChange={handleFlightChange}
                  className="input"
                />
                <input
                  type="text"
                  name="to"
                  placeholder="To"
                  value={flightData.to}
                  onChange={handleFlightChange}
                  className="input"
                />
                <input
                  type="date"
                  name="date"
                  value={flightData.date}
                  onChange={handleFlightChange}
                  className="input"
                />
                <input
                  type="number"
                  name="travellers"
                  min="1"
                  value={flightData.travellers}
                  onChange={handleFlightChange}
                  className="input"
                />
                <button type="submit" className="btn">
                  <Search size={18} /> Search
                </button>
              </div>
            )}

            {/* Hotels */}
            {activeTab === "hotels" && (
              <div className="grid md:grid-cols-5 gap-4 items-end">
                <input
                  type="text"
                  name="location"
                  placeholder="Location"
                  value={hotelData.location}
                  onChange={handleHotelChange}
                  className="input"
                />
                <input
                  type="date"
                  name="checkIn"
                  value={hotelData.checkIn}
                  onChange={handleHotelChange}
                  className="input"
                />
                <input
                  type="date"
                  name="checkOut"
                  value={hotelData.checkOut}
                  onChange={handleHotelChange}
                  className="input"
                />
                <input
                  type="number"
                  name="guests"
                  value={hotelData.guests}
                  onChange={handleHotelChange}
                  className="input"
                />
                <button type="submit" className="btn">
                  <Search size={18} /> Search
                </button>
              </div>
            )}

            {/* Buses */}
            {activeTab === "buses" && (
              <div className="grid md:grid-cols-4 gap-4 items-end">
                <input
                  type="text"
                  name="from"
                  placeholder="From"
                  value={busData.from}
                  onChange={handleBusChange}
                  className="input"
                />
                <input
                  type="text"
                  name="to"
                  placeholder="To"
                  value={busData.to}
                  onChange={handleBusChange}
                  className="input"
                />
                <input
                  type="date"
                  name="date"
                  value={busData.date}
                  onChange={handleBusChange}
                  className="input"
                />
                <button type="submit" className="btn">
                  <Search size={18} /> Search
                </button>
              </div>
            )}

            {/* Packages */}
            {activeTab === "packages" && (
              <div className="grid md:grid-cols-4 gap-4 items-end">
                <input
                  type="text"
                  name="destination"
                  placeholder="Destination"
                  value={packageData.destination}
                  onChange={handlePackageChange}
                  className="input"
                />
                <input
                  type="number"
                  name="budget"
                  placeholder="Budget"
                  value={packageData.budget}
                  onChange={handlePackageChange}
                  className="input"
                />
                <input
                  type="number"
                  name="duration"
                  placeholder="Days"
                  value={packageData.duration}
                  onChange={handlePackageChange}
                  className="input"
                />
                <button type="submit" className="btn">
                  <Search size={18} /> Search
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default HeroSearch;