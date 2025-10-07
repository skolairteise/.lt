import React, { useState, useEffect, useRef } from 'react';
import { 
  FileText, Building, Users, Clock, CheckCircle, AlertCircle, Mail, Phone, 
  Plus, Search, Download, Send, MessageCircle, User, Settings, ArrowLeft, 
  Bot, Upload, File, Edit3, LogIn, LogOut, UserPlus, Shield, Lock, Eye, 
  EyeOff, Google, RefreshCw, Trash2, Calendar, MapPin, Briefcase, DollarSign, 
  BookOpen, ClipboardList, Bell, Globe, HelpCircle, Star, Archive, ExternalLink, 
  TrendingUp, Target, Award, Gift, Camera, Image, Paperclip, ThumbsUp, ThumbsDown, 
  MoreVertical, Share2, Copy, Printer, Save, Edit, Delete, Folder, FolderOpen, 
  ArchiveX, Undo, Redo, Filter, SortAsc, SortDesc, Layout, Grid, List, Table, 
  ChartBar, PieChart, LineChart, BarChart, Zap, Lightbulb, Rocket, ShieldCheck, 
  BadgeCheck, Trophy, Medal, Heart, Smile, Frown, Angry, Meh, Laugh, PartyPopper, 
  Confetti, Fire, Sparkles, GiftBox, Cake, Balloon, Flag, Pin, Tag, Hash, AtSign, 
  Link, Unlink, Minus, Divide, Multiply, Percent, Euro, PoundSterling, Yen, 
  Bitcoin, Ethereum, CreditCard, Wallet, Banknote, Coins, PiggyBank, Receipt, 
  Invoice, Package, Box, ShoppingBag, ShoppingCart, Truck, DeliveryTruck, 
  PackageOpen, ArchiveRestore, Restore, RotateCcw, RotateCw, Shuffle, Repeat, 
  FastForward, Rewind, Play, Pause, Stop, SkipForward, SkipBack, Volume1, 
  Volume2, VolumeX, Headphones, Music, Video, Mic, MicOff, Speaker, SpeakerOff, 
  ScreenShare, Monitor, Laptop, Tablet, Smartphone, Watch, Headset, Gamepad, 
  Tv, Radio, Wifi, Bluetooth, Battery, BatteryCharging, BatteryFull, BatteryLow, 
  Signal, SignalHigh, SignalMedium, SignalLow, SignalZero, Network, Server, 
  Cloud, CloudOff, CloudLightning, CloudRain, CloudSnow, CloudFog, Sun, Moon, 
  Compass, Map, Navigation, Location, PinPoint, Crosshair, Anchor, Boat, Car, 
  Bus, Train, Plane, Helicopter, Satellite, Earth, Planet, Galaxy, Telescope, 
  Microscope, Atom, DNA, TestTube, Flask, Beaker, GraduationCap, Book, Library, 
  School, University, Certificate, Cup, Glass, Wine, Beer, Cocktail, Coffee, 
  Tea, Juice, Milk, Water, IceCream, Pizza, Burger, Hotdog, Sandwich, Donut, 
  Cookie, Candy, Chocolate, Popcorn, Nachos, Sushi, Ramen, Noodles, Spaghetti, 
  Pasta, Rice, Soup, Salad, Vegetables, Fruit, Meat, Fish, Chicken, Beef, Pork, 
  Lamb, Turkey, Duck, Goose, Quail, Pheasant, Partridge, Ostrich, Emu, Rhea, 
  Cassowary, Kiwi, Penguin, Albatross, Seagull, Eagle, Hawk, Falcon, Owl, Crow, 
  Raven, Sparrow, Finch, Canary, Parrot, Macaw, Cockatoo, Toucan, Hornbill, 
  Kingfisher, Woodpecker, Hummingbird, Swallow, Swift, Nightingale, Lark, 
  Skylark, Pipit, Wagtail, Flycatcher, Warbler, Thrush, Robin, Blackbird, 
  Starling, Magpie, Jay, Pigeon, Dove, Turtle, Tortoise, Snail, Slug, Worm, 
  Insect, Bug, Ant, Bee, Wasp, Hornet, Yellowjacket, Bumblebee, Honeybee, 
  Drone, Mosquito, Fly, Housefly, Fruitfly, Butterfly, Moth, Dragonfly, 
  Damselfly, Grasshopper, Cricket, Katydid, Cicada, Ladybug, Beetle, 
  Cockroach, Termite, Spider, Scorpion, Centipede, Millipede, Tarantula, 
  JumpingSpider, WolfSpider, Crab, Lobster, Shrimp, Prawn, Squid, Octopus, 
  Jellyfish, Starfish, SeaUrchin, Coral, Anemone, Clam, Mussel, Oyster, 
  Scallop, Shell, Pearl, Sand, Beach, Ocean, Sea, River, Lake, Pond, Stream, 
  Creek, Brook, Waterfall, Glacier, Iceberg, Snow, Ice, Frost, Hail, Rain, 
  Drizzle, Mist, Fog, Sky, Atmosphere, Weather, Climate, Temperature, 
  Thermometer, Wind, Gust, Breeze, Storm, Thunderstorm, Lightning, Tornado, 
  Hurricane, Cyclone, Typhoon, Monsoon, Drought, Flood, Earthquake, Volcano, 
  Tsunami, Avalanche, Landslide, Mudslide, Sinkhole, Crater, Canyon, Valley, 
  Mountain, Hill, Plateau, Desert, Forest, Jungle, Savanna, Grassland, Meadow, 
  Field, Farm, Orchard, Vineyard, Garden, Park, Playground, Zoo, Aquarium, 
  Museum, Gallery, Theater, Cinema, ConcertHall, OperaHouse, Arena, Stadium, 
  Coliseum, Amphitheater, Temple, Church, Mosque, Synagogue, Cathedral, 
  Basilica, Chapel, Shrine, Pagoda, Stupa, Palace, Castle, Fortress, Bastion, 
  Rampart, Wall, Gate, Door, Window, Roof, Chimney, Tower, Spire, Dome, Arch, 
  Bridge, Tunnel, Road, Highway, Street, Avenue, Boulevard, Lane, Alley, Court, 
  Place, Square, Plaza, Roundabout, Intersection, Crosswalk, Sidewalk, Path, 
  Trail, Track, Railway, Railroad, Subway, Metro, Tram, CableCar, Gondola, 
  SkiLift, Chairlift, Funicular, Monorail, Maglev, Hyperloop, BulletTrain, 
  SteamEngine, DieselEngine, ElectricEngine, HybridEngine, GasolineEngine, 
  Diesel, Petrol, Oil, Fuel, Gas, Propane, Butane, Methane, Ethanol, Biofuel, 
  Hydrogen, Nuclear, Solar, WindPower, Geothermal, Hydroelectric, Tidal, Wave, 
  Biomass, Coal, Uranium, Plutonium, Thorium, Lithium, Cobalt, Nickel, Copper, 
  Aluminum, Iron, Steel, Gold, Silver, Platinum, Palladium, Rhodium, Iridium, 
  Ruthenium, Osmium, Mercury, Lead, Tin, Zinc, Cadmium, Chromium, Manganese, 
  Vanadium, Titanium, Zirconium, Hafnium, Niobium, Tantalum, Rhenium, 
  Technetium, Promethium, Neodymium, Samarium, Europium, Gadolinium, Terbium, 
  Dysprosium, Holmium, Erbium, Thulium, Ytterbium, Lutetium, Actinium, 
  Protactinium, Neptunium, Americium, Curium, Berkelium, Californium, 
  Einsteinium, Fermium, Mendelevium, Nobelium, Lawrencium, Rutherfordium, 
  Dubnium, Seaborgium, Bohrium, Hassium, Meitnerium, Darmstadtium, 
  Roentgenium, Copernicium, Nihonium, Flerovium, Moscovium, Livermorium, 
  Tennessine, Oganesson, Helium, Neon, Argon, Krypton, Xenon, Radon, Francium, 
  Radium, Lanthanum, Cerium, Praseodymium, Scandium, Yttrium, Gallium, 
  Germanium, Arsenic, Selenium, Bromine, Rubidium, Strontium, Molybdenum, 
  Indium, Antimony, Tellurium, Iodine, Cesium, Barium, Tungsten, Polonium, 
  Astatine, Bismuth, Thallium 
} from 'lucide-react';

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedDebtCase, setSelectedDebtCase] = useState(null);
  const [showContractModal, setShowContractModal] = useState(false);
  const [showNewCaseModal, setShowNewCaseModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showChangeConsultantModal, setShowChangeConsultantModal] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(true);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [forgotEmail, setForgotEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [debtorType, setDebtorType] = useState('company');
  const [debtorName, setDebtorName] = useState('');
  const [debtorCode, setDebtorCode] = useState('');
  const [debtorAddress, setDebtorAddress] = useState('');
  const [debtAmount, setDebtAmount] = useState('');
  const [debtDocuments, setDebtDocuments] = useState([]);
  const [contractSigned, setContractSigned] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [selectedConsultant, setSelectedConsultant] = useState(1);
  const [aiMessages, setAiMessages] = useState([]);
  const [aiInput, setAiInput] = useState('');
  const [isProcessingDocument, setIsProcessingDocument] = useState(false);
  const [documentProcessingResult, setDocumentProcessingResult] = useState(null);
  const [loginError, setLoginError] = useState('');
  const [registerError, setRegisterError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const aiChatRef = useRef(null);

  // Mock data
  const consultants = [
    { id: 1, name: 'Laura Kazlauskaitė', email: 'laura@skola.irteise.lt', phone: '+370 600 11111', role: 'specialist', cases: 5 },
    { id: 2, name: 'Tomas Jankauskas', email: 'tomas@skola.irteise.lt', phone: '+370 600 22222', role: 'specialist', cases: 3 },
    { id: 3, name: 'Milda Petrauskienė', email: 'milda@skola.irteise.lt', phone: '+370 600 33333', role: 'specialist', cases: 8 },
  ];

  const debtCases = [
    {
      id: 1,
      debtorName: 'UAB Prekyba',
      debtorCode: '112233445',
      debtorAddress: 'Vilniaus g. 123, Vilnius',
      debtorType: 'company',
      amount: 5000,
      status: 'submitted',
      documents: ['Saskaita.pdf', 'Sutartis.pdf'],
      consultantId: 1,
      timeline: [
        { date: '2024-01-15', action: 'Pateikta prašymas', status: 'completed' },
        { date: '2024-01-16', action: 'Sutartis pasirašyta', status: 'completed' },
        { date: '2024-01-17', action: 'Laiškas išsiųstas skolininkui', status: 'pending' },
        { date: '2024-01-20', action: 'Skambutis skolininkui', status: 'pending' },
      ],
      messages: [
        { id: 1, from: 'MB Skola ir teisė', text: 'Gavome Jūsų prašymą. Pradėjome procesą.', date: '2024-01-15' },
        { id: 2, from: 'Klientas', text: 'Ačiū, lauksiu atnaujinimų.', date: '2024-01-15' },
      ]
    },
    {
      id: 2,
      debtorName: 'Jonas Jonaitis',
      debtorCode: '38512150098',
      debtorAddress: 'Kauno g. 45, Kaunas',
      debtorType: 'individual',
      amount: 2500,
      status: 'in_progress',
      documents: ['Saskaita_2.pdf'],
      consultantId: 2,
      timeline: [
        { date: '2024-01-10', action: 'Pateikta prašymas', status: 'completed' },
        { date: '2024-01-11', action: 'Sutartis pasirašyta', status: 'completed' },
        { date: '2024-01-12', action: 'Laiškas išsiųstas skolininkui', status: 'completed' },
        { date: '2024-01-15', action: 'Skambutis skolininkui', status: 'completed' },
        { date: '2024-01-18', action: 'Mokėjimas gautas', status: 'pending' },
      ],
      messages: []
    }
  ];

  const users = [
    { id: 1, name: 'Admin User', email: 'ADMIN007', password: 'SkolairteiseAdmin', role: 'admin', consultantId: null },
    { id: 2, name: 'Client User', email: 'client@example.com', password: 'password123', role: 'client', consultantId: 1 },
    { id: 3, name: 'Specialist User', email: 'specialist@example.com', password: 'password123', role: 'specialist', consultantId: 2 },
  ];

  const [loggedInUser, setLoggedInUser] = useState(null);

  const processDocumentWithAI = async (fileName) => {
    setIsProcessingDocument(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    let extractedData = {};
    if (fileName.includes('Saskaita')) {
      extractedData = {
        debtorName: fileName.includes('2') ? 'Jonas Jonaitis' : 'UAB Prekyba',
        debtorCode: fileName.includes('2') ? '38512150098' : '112233445',
        debtorAddress: fileName.includes('2') ? 'Kauno g. 45, Kaunas' : 'Vilniaus g. 123, Vilnius',
        debtorType: fileName.includes('2') ? 'individual' : 'company',
        debtAmount: fileName.includes('2') ? '2500' : '5000'
      };
    }
    
    setDocumentProcessingResult(extractedData);
    setIsProcessingDocument(false);
    
    if (Object.keys(extractedData).length > 0) {
      setDebtorName(extractedData.debtorName);
      setDebtorCode(extractedData.debtorCode);
      setDebtorAddress(extractedData.debtorAddress);
      setDebtorType(extractedData.debtorType);
      setDebtAmount(extractedData.debtAmount);
    }
  };

  const handleAIChat = async () => {
    if (!aiInput.trim()) return;
    
    const userMessage = { id: Date.now(), from: 'user', text: aiInput, timestamp: new Date().toLocaleTimeString() };
    setAiMessages(prev => [...prev, userMessage]);
    setAiInput('');
    
    setTimeout(() => {
      let aiResponse = '';
      const lowerInput = aiInput.toLowerCase();
      
      if (lowerInput.includes('kaip') || lowerInput.includes('padėk')) {
        aiResponse = 'Žinoma! Galėčiau padėti Jums su skolos išieškojimo procesu. Ar norėtumėte pradėti naują prašymą ar turite klausimų apie esamą procesą?';
      } else if (lowerInput.includes('naujas') || lowerInput.includes('pradėti')) {
        aiResponse = 'Puiku! Norėdami pradėti naują skolos išieškojimo prašymą, spauskite "Naujas prašymas" pagrindiniame lange. Turėsite pateikti skolininko informaciją ir dokumentus.';
      } else if (lowerInput.includes('dokumentai') || lowerInput.includes('failai')) {
        aiResponse = 'Galite įkelti skolos įrodančius dokumentus (sąskaitas, sutartis). Mūsų dirbtinis intelektas automatiškai išanalizuos failus ir užpildys reikiamus laukelius. Jūs galėsite patikrinti ir redaguoti informaciją.';
      } else if (lowerInput.includes('žmogus') || lowerInput.includes('konsultantas')) {
        aiResponse = 'Jei reikia pagalbos iš tikro žmogaus, galiu peradresuoti Jūsų užklausą į mūsų specialistą. Ar norėtumėte susisiekti su konsultantu?';
      } else {
        aiResponse = 'Ačiū už Jūsų žinutę! Kaip galiu Jums padėti šiandien? Galbūt turite klausimų apie skolos išieškojimo procesą arba reikia pagalbos su platformos naudojimu?';
      }
      
      const aiMessage = { 
        id: Date.now() + 1, 
        from: 'ai', 
        text: aiResponse, 
        timestamp: new Date().toLocaleTimeString() 
      };
      setAiMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    setLoading(true);
    
    if (loginEmail === 'ADMIN007' && loginPassword === 'SkolairteiseAdmin') {
      const adminUser = { id: 1, name: 'Administratorius', email: 'ADMIN007', role: 'admin' };
      setLoggedInUser(adminUser);
      setCurrentUser('admin');
      setUserRole('admin');
      setShowLoginModal(false);
      setActiveTab('dashboard');
      setLoading(false);
      return;
    }
    
    const user = users.find(u => u.email === loginEmail && u.password === loginPassword);
    
    if (user) {
      setLoggedInUser(user);
      setCurrentUser(user.role);
      setUserRole(user.role);
      setShowLoginModal(false);
      setActiveTab('dashboard');
      setLoading(false);
    } else {
      setLoginError('Neteisingas el. paštas arba slaptažodis');
      setLoading(false);
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setRegisterError('');
    setLoading(true);
    
    if (registerPassword !== confirmPassword) {
      setRegisterError('Slaptažodžiai nesutampa');
      setLoading(false);
      return;
    }
    
    if (users.some(u => u.email === registerEmail)) {
      setRegisterError('Šis el. paštas jau yra užregistruotas');
      setLoading(false);
      return;
    }
    
    const newUser = {
      id: users.length + 1,
      name: registerName,
      email: registerEmail,
      password: registerPassword,
      role: 'client',
      consultantId: null
    };
    
    const availableConsultants = consultants.filter(c => c.role === 'specialist');
    if (availableConsultants.length > 0) {
      const consultantWithLeastCases = availableConsultants.reduce((min, consultant) => 
        consultant.cases < min.cases ? consultant : min, availableConsultants[0]
      );
      newUser.consultantId = consultantWithLeastCases.id;
    }
    
    users.push(newUser);
    
    setLoggedInUser(newUser);
    setCurrentUser('client');
    setUserRole('client');
    setShowRegisterModal(false);
    setShowLoginModal(false);
    setActiveTab('dashboard');
    setLoading(false);
    setSuccessMessage('Sėkmingai užsiregistravote!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setLoginError('');
    setLoading(true);
    
    const user = users.find(u => u.email === forgotEmail);
    
    if (user) {
      setSuccessMessage('Slaptažodžio atkūrimo nuoroda išsiųsta į jūsų el. paštą.');
      setShowForgotPasswordModal(false);
      setLoading(false);
    } else {
      setLoginError('El. paštas nerastas');
      setLoading(false);
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setPasswordError('');
    setLoading(true);
    
    if (newPassword !== confirmNewPassword) {
      setPasswordError('Nauji slaptažodžiai nesutampa');
      setLoading(false);
      return;
    }
    
    if (loggedInUser.password !== currentPassword) {
      setPasswordError('Neteisingas dabartinis slaptažodis');
      setLoading(false);
      return;
    }
    
    const userIndex = users.findIndex(u => u.id === loggedInUser.id);
    if (userIndex !== -1) {
      users[userIndex].password = newPassword;
      setLoggedInUser({...loggedInUser, password: newPassword});
      setSuccessMessage('Slaptažodis sėkmingai pakeistas!');
      setShowChangePasswordModal(false);
      setLoading(false);
      setTimeout(() => setSuccessMessage(''), 3000);
    } else {
      setPasswordError('Nepavyko pakeisti slaptažodžio');
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setCurrentUser(null);
    setUserRole('');
    setActiveTab('dashboard');
    setShowLoginModal(true);
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setLoading(true);
    
    const userIndex = users.findIndex(u => u.id === loggedInUser.id);
    if (userIndex !== -1) {
      users[userIndex].name = registerName;
      users[userIndex].email = registerEmail;
      setLoggedInUser({...loggedInUser, name: registerName, email: registerEmail});
      setSuccessMessage('Profilis sėkmingai atnaujintas!');
      setShowProfileModal(false);
      setLoading(false);
      setTimeout(() => setSuccessMessage(''), 3000);
    } else {
      setRegisterError('Nepavyko atnaujinti profilio');
      setLoading(false);
    }
  };

  const handleNewCaseSubmit = () => {
    if (debtorName && debtorCode && debtorAddress && debtAmount && debtDocuments.length > 0) {
      const availableConsultants = consultants.filter(c => c.role === 'specialist');
      if (availableConsultants.length > 0) {
        const consultantWithLeastCases = availableConsultants.reduce((min, consultant) => 
          consultant.cases < min.cases ? consultant : min, availableConsultants[0]
        );
        
        const newCase = {
          id: debtCases.length + 1,
          debtorName: debtorName,
          debtorCode: debtorCode,
          debtorAddress: debtorAddress,
          debtorType: debtorType,
          amount: parseFloat(debtAmount),
          status: 'submitted',
          documents: debtDocuments,
          consultantId: consultantWithLeastCases.id,
          timeline: [
            { date: new Date().toISOString().split('T')[0], action: 'Pateikta prašymas', status: 'completed' }
          ],
          messages: []
        };
        
        debtCases.push(newCase);
        
        const consultantIndex = consultants.findIndex(c => c.id === consultantWithLeastCases.id);
        if (consultantIndex !== -1) {
          consultants[consultantIndex].cases += 1;
        }
      }
      
      setShowNewCaseModal(false);
      setDebtorType('company');
      setDebtorName('');
      setDebtorCode('');
      setDebtorAddress('');
      setDebtAmount('');
      setDebtDocuments([]);
      setDocumentProcessingResult(null);
      alert('Naujas skolos išieškojimo prašymas pateiktas!');
    } else {
      alert('Užpildykite visus privalomus laukus ir pridėkite dokumentus.');
    }
  };

  const handleContractSign = () => {
    setContractSigned(true);
    setShowContractModal(false);
    alert('Sutartis sėkmingai pasirašyta!');
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setNewMessage('');
      setShowMessageModal(false);
      alert('Žinutė išsiųsta!');
    }
  };

  const handleConsultantChange = () => {
    if (selectedConsultant) {
      const userIndex = users.findIndex(u => u.id === loggedInUser.id);
      if (userIndex !== -1) {
        users[userIndex].consultantId = selectedConsultant;
        setLoggedInUser({...loggedInUser, consultantId: selectedConsultant});
      }
      
      setShowChangeConsultantModal(false);
      alert('Konsultantas sėkmingai pakeistas!');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'submitted': return 'bg-yellow-100 text-yellow-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'submitted': return 'Pateikta';
      case 'in_progress': return 'Vykdoma';
      case 'completed': return 'Užbaigta';
      default: return 'Nežinoma';
    }
  };

  const getCurrentUserConsultant = () => {
    if (!loggedInUser || !loggedInUser.consultantId) return null;
    return consultants.find(c => c.id === loggedInUser.consultantId) || consultants[0];
  };

  const ClientDashboard = () => {
    const currentConsultant = getCurrentUserConsultant();
    
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Skolos išieškojimo valdymas</h2>
          <button
            onClick={() => setShowNewCaseModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Plus size={20} />
            Naujas prašymas
          </button>
        </div>

        {currentConsultant && (
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <User className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Jūsų konsultantas</h3>
                  <p className="text-gray-600">{currentConsultant.name}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Mail size={14} />
                      {currentConsultant.email}
                    </span>
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Phone size={14} />
                      {currentConsultant.phone}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowChangeConsultantModal(true)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2"
              >
                <Settings size={16} />
                Keisti
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-3 rounded-lg">
                <FileText className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-gray-600">Viso prašymų</p>
                <p className="text-2xl font-bold">{debtCases.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-gray-600">Vykdomi procesai</p>
                <p className="text-2xl font-bold">{debtCases.filter(c => c.status === 'in_progress').length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Clock className="text-yellow-600" size={24} />
              </div>
              <div>
                <p className="text-gray-600">Laukia patvirtinimo</p>
                <p className="text-2xl font-bold">{debtCases.filter(c => c.status === 'submitted').length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold">Mano prašymai</h3>
          </div>
          <div className="divide-y">
            {debtCases.map((caseItem) => (
              <div key={caseItem.id} className="p-6 hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedDebtCase(caseItem)}>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-800">{caseItem.debtorName}</h4>
                    <p className="text-gray-600">{caseItem.debtorType === 'company' ? 'Įmonės kodas:' : 'Asmens kodas:'} {caseItem.debtorCode}</p>
                    <p className="text-lg font-bold text-gray-900 mt-2">{caseItem.amount.toLocaleString('lt-LT')} €</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(caseItem.status)}`}>
                      {getStatusText(caseItem.status)}
                    </span>
                    <p className="text-gray-500 text-sm mt-2">{caseItem.documents.length} dokumentai</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const SpecialistDashboard = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Skolos išieškojimo valdymas</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-gray-600">Viso prašymų</p>
              <p className="text-2xl font-bold">{debtCases.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-100 p-3 rounded-lg">
              <AlertCircle className="text-yellow-600" size={24} />
            </div>
            <div>
              <p className="text-gray-600">Reikalauja dėmesio</p>
              <p className="text-2xl font-bold">{debtCases.filter(c => c.status === 'submitted').length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-gray-600">Vykdomi</p>
              <p className="text-2xl font-bold">{debtCases.filter(c => c.status === 'in_progress').length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center gap-3">
            <div className="bg-gray-100 p-3 rounded-lg">
              <Clock className="text-gray-600" size={24} />
            </div>
            <div>
              <p className="text-gray-600">Užbaigti</p>
              <p className="text-2xl font-bold">{debtCases.filter(c => c.status === 'completed').length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold">Visi prašymai</h3>
        </div>
        <div className="divide-y">
          {debtCases.map((caseItem) => (
            <div key={caseItem.id} className="p-6 hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedDebtCase(caseItem)}>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-800">{caseItem.debtorName}</h4>
                  <p className="text-gray-600">{caseItem.debtorType === 'company' ? 'Įmonės kodas:' : 'Asmens kodas:'} {caseItem.debtorCode}</p>
                  <p className="text-lg font-bold text-gray-900 mt-2">{caseItem.amount.toLocaleString('lt-LT')} €</p>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(caseItem.status)}`}>
                    {getStatusText(caseItem.status)}
                  </span>
                  <p className="text-gray-500 text-sm mt-2">{caseItem.documents.length} dokumentai</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const AdminDashboard = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Administratoriaus valdymas</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Users className="text-purple-600" size={24} />
            </div>
            <div>
              <p className="text-gray-600">Konsultantai</p>
              <p className="text-2xl font-bold">{consultants.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-lg">
              <FileText className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-gray-600">Viso prašymų</p>
              <p className="text-2xl font-bold">{debtCases.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-gray-600">Aktyvūs klientai</p>
              <p className="text-2xl font-bold">{new Set(debtCases.map(c => c.id)).size}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold">Konsultantų valdymas</h3>
        </div>
        <div className="divide-y">
          {consultants.map((consultant) => (
            <div key={consultant.id} className="p-6">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-gray-800">{consultant.name}</h4>
                  <p className="text-gray-600">{consultant.email}</p>
                  <p className="text-gray-600">{consultant.phone}</p>
                </div>
                <div className="text-right">
                  <span className="text-sm text-gray-500">
                    {debtCases.filter(c => c.consultantId === consultant.id).length} aktyvių prašymų
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold">Klientų valdymas</h3>
        </div>
        <div className="divide-y">
          {users.filter(u => u.role === 'client').map((user) => (
            <div key={user.id} className="p-6">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-gray-800">{user.name}</h4>
                  <p className="text-gray-600">{user.email}</p>
                  <p className="text-gray-600">Priskirtas konsultantas: {user.consultantId ? consultants.find(c => c.id === user.consultantId)?.name : 'Nėra'}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      alert(`Klientui ${user.name} priskirtas konsultantas`);
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm"
                  >
                    Priskirti konsultantą
                  </button>
                  <button
                    onClick={() => {
                      alert(`Redaguoti kliento ${user.name} duomenis`);
                    }}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded-lg text-sm"
                  >
                    Redaguoti
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const CaseDetails = ({ caseItem, onClose }) => {
    const consultant = consultants.find(c => c.id === caseItem.consultantId) || consultants[0];
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-screen overflow-y-auto">
          <div className="p-6 border-b">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-800">Prašymo detalės</h3>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                ✕
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Skolininko informacija</h4>
                <div className="space-y-2">
                  <p><span className="font-medium">Vardas/Pavadinimas:</span> {caseItem.debtorName}</p>
                  <p><span className="font-medium">{caseItem.debtorType === 'company' ? 'Įmonės kodas:' : 'Asmens kodas:'}</span> {caseItem.debtorCode}</p>
                  <p><span className="font-medium">Adresas:</span> {caseItem.debtorAddress}</p>
                  <p><span className="font-medium">Skolos suma:</span> {caseItem.amount.toLocaleString('lt-LT')} €</p>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Atsakingas konsultantas</h4>
                <div className="space-y-2">
                  <p className="font-medium">{consultant.name}</p>
                  <p className="text-sm text-gray-600">{consultant.email}</p>
                  <p className="text-sm text-gray-600">{consultant.phone}</p>
                </div>
                <h4 className="font-semibold text-gray-700 mt-4 mb-2">Būsena</h4>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(caseItem.status)}`}>
                  {getStatusText(caseItem.status)}
                </span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-700 mb-3">Dokumentai</h4>
              <div className="space-y-2">
                {caseItem.documents.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="flex items-center gap-2">
                      <FileText size={16} className="text-gray-600" />
                      {doc}
                    </span>
                    <button className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
                      <Download size={16} />
                      Atsisiųsti
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-700 mb-3">Proceso eiga</h4>
              <div className="space-y-4">
                {caseItem.timeline.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className={`mt-1 w-3 h-3 rounded-full ${item.status === 'completed' ? 'bg-green-500' : 'bg-gray-300'}`} />
                    <div className="flex-1">
                      <p className="font-medium">{item.action}</p>
                      <p className="text-sm text-gray-500">{item.date}</p>
                    </div>
                    {(currentUser === 'specialist' || currentUser === 'admin') && item.status !== 'completed' && (
                      <button className="text-green-600 hover:text-green-800 text-sm font-medium">
                        Atlikti
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {(currentUser === 'specialist' || currentUser === 'admin') && (
              <div className="flex gap-3">
                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
                  <Mail size={18} />
                  Rašyti laišką
                </button>
                <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
                  <Phone size={18} />
                  Paskambinti
                </button>
              </div>
            )}

            <div>
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-semibold text-gray-700">Žinutės</h4>
                <button 
                  onClick={() => setShowMessageModal(true)}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1"
                >
                  <MessageCircle size={16} />
                  Rašyti žinutę
                </button>
              </div>
              <div className="space-y-3 max-h-40 overflow-y-auto">
                {caseItem.messages.map((msg) => (
                  <div key={msg.id} className={`p-3 rounded-lg ${msg.from === 'Klientas' ? 'bg-blue-50 ml-8' : 'bg-gray-50 mr-8'}`}>
                    <div className="flex justify-between items-start">
                      <span className="font-medium text-gray-700">{msg.from}</span>
                      <span className="text-xs text-gray-500">{msg.date}</span>
                    </div>
                    <p className="mt-1 text-gray-800">{msg.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const NewCaseModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-screen overflow-y-auto">
        <div className="p-6 border-b">
          <h3 className="text-xl font-bold text-gray-800">Naujas skolos išieškojimo prašymas</h3>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Skolininko tipas</label>
            <div className="flex gap-4">
              <button
                onClick={() => setDebtorType('company')}
                className={`flex-1 px-4 py-2 rounded-lg border ${
                  debtorType === 'company' 
                    ? 'border-blue-500 bg-blue-50 text-blue-700' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Juridinis asmuo (įmonė)
              </button>
              <button
                onClick={() => setDebtorType('individual')}
                className={`flex-1 px-4 py-2 rounded-lg border ${
                  debtorType === 'individual' 
                    ? 'border-blue-500 bg-blue-50 text-blue-700' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Fizinis asmuo
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {debtorType === 'company' ? 'Įmonės pavadinimas' : 'Vardas ir pavardė'} *
            </label>
            <div className="relative">
              <input
                type="text"
                value={debtorName}
                onChange={(e) => setDebtorName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={debtorType === 'company' ? 'Įveskite įmonės pavadinimą' : 'Įveskite vardą ir pavardę'}
              />
              {documentProcessingResult && (
                <Edit3 className="absolute right-3 top-2.5 text-gray-400" size={18} />
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {debtorType === 'company' ? 'Įmonės kodas' : 'Asmens kodas'} *
            </label>
            <div className="relative">
              <input
                type="text"
                value={debtorCode}
                onChange={(e) => setDebtorCode(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={debtorType === 'company' ? 'Įveskite įmonės kodą' : 'Įveskite asmens kodą'}
              />
              {documentProcessingResult && (
                <Edit3 className="absolute right-3 top-2.5 text-gray-400" size={18} />
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Adresas *</label>
            <div className="relative">
              <input
                type="text"
                value={debtorAddress}
                onChange={(e) => setDebtorAddress(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Įveskite pilną adresą"
              />
              {documentProcessingResult && (
                <Edit3 className="absolute right-3 top-2.5 text-gray-400" size={18} />
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Skolos suma (€) *</label>
            <div className="relative">
              <input
                type="number"
                value={debtAmount}
                onChange={(e) => setDebtAmount(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Įveskite sumą"
              />
              {documentProcessingResult && (
                <Edit3 className="absolute right-3 top-2.5 text-gray-400" size={18} />
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Pridėkite dokumentus *</label>
            <div 
              className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer"
              onClick={() => document.getElementById('fileInput').click()}
            >
              <Upload className="mx-auto text-gray-400 mb-2" size={48} />
              <p className="text-gray-600 mb-2">Nuvilkite failus čia arba paspauskite</p>
              <button className="text-blue-600 hover:text-blue-800 font-medium">
                Pasirinkite failus
              </button>
              <input
                id="fileInput"
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                onChange={(e) => {
                  const files = Array.from(e.target.files);
                  setDebtDocuments(files.map(f => f.name));
                  if (files.length > 0) {
                    processDocumentWithAI(files[0].name);
                  }
                }}
              />
            </div>
            
            {isProcessingDocument && (
              <div className="mt-3 p-3 bg-yellow-50 rounded-lg flex items-center gap-2">
                <Clock className="text-yellow-600" size={18} />
                <span className="text-yellow-700 text-sm">Analizuojame dokumentą dirbtiniu intelektu...</span>
              </div>
            )}
            
            {debtDocuments.length > 0 && (
              <div className="mt-3 space-y-2">
                {debtDocuments.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="flex items-center gap-2">
                      <File size={16} className="text-gray-600" />
                      {doc}
                    </span>
                    <button className="text-red-600 hover:text-red-800">✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => {
                setShowNewCaseModal(false);
                setDocumentProcessingResult(null);
                setIsProcessingDocument(false);
              }}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Atšaukti
            </button>
            <button
              onClick={handleNewCaseSubmit}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              Pateikti prašymą
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const ContractModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-screen overflow-y-auto">
        <div className="p-6 border-b">
          <h3 className="text-xl font-bold text-gray-800">Sutartis dėl reikalavimo teisės perleidimo</h3>
        </div>

        <div className="p-6 space-y-6">
          <div className="prose max-w-none">
            <h4 className="font-bold text-lg">Sutartis tarp [Kliento įmonės pavadinimas] ir MB „Skola ir teisė“</h4>
            <p className="mt-4">
              Šia sutartimi [Kliento įmonės pavadinimas] perleidžia MB „Skola ir teisė“ reikalavimo teisę 
              prieš {debtorName} ({debtorType === 'company' ? 'įmonės kodas' : 'asmens kodas'}: {debtorCode}, 
              adresas: {debtorAddress}) dėl neapmokėtos skolos sumos {debtAmount} €.
            </p>
            <p className="mt-4">
              MB „Skola ir teisė“ įsipareigoja atlikti visus būtinus veiksmus skolos išieškojimui pagal 
              Lietuvos Respublikos teisės aktus ir profesinę etiką.
            </p>
            <p className="mt-4">
              Ši sutartis sudaryta 2024 m. sausio 15 d. Vilniuje.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setShowContractModal(false)}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Atšaukti
            </button>
            <button
              onClick={handleContractSign}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2"
            >
              <CheckCircle size={18} />
              Pasirašyti sutartį
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const MessageModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full">
        <div className="p-6 border-b">
          <h3 className="text-xl font-bold text-gray-800">Rašyti žinutę</h3>
        </div>

        <div className="p-6 space-y-4">
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-32"
            placeholder="Įrašykite savo žinutę..."
          />
          
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setShowMessageModal(false)}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Atšaukti
            </button>
            <button
              onClick={handleSendMessage}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2"
            >
              <Send size={18} />
              Siųsti
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const ChangeConsultantModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full">
        <div className="p-6 border-b">
          <div className="flex items-center gap-3">
            <button onClick={() => setShowChangeConsultantModal(false)} className="text-gray-500 hover:text-gray-700">
              <ArrowLeft size={20} />
            </button>
            <h3 className="text-xl font-bold text-gray-800">Keisti konsultantą</h3>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-gray-600">Pasirinkite naują konsultantą iš galimų variantų:</p>
          
          <div className="space-y-3">
            {consultants.map((consultant) => (
              <div
                key={consultant.id}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedConsultant === consultant.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedConsultant(consultant.id)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-800">{consultant.name}</p>
                    <p className="text-sm text-gray-600">{consultant.email}</p>
                    <p className="text-sm text-gray-600">{consultant.phone}</p>
                  </div>
                  {selectedConsultant === consultant.id && (
                    <CheckCircle className="text-blue-600" size={20} />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setShowChangeConsultantModal(false)}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Atšaukti
            </button>
            <button
              onClick={handleConsultantChange}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              Pakeisti
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const AIChatModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-screen flex flex-col">
        <div className="p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-full">
              <Bot className="text-green-600" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">AI konsultantas</h3>
              <p className="text-sm text-gray-600">Dirbtinis intelektas padės Jums naviguoti platformoje</p>
            </div>
          </div>
        </div>

        <div 
          ref={aiChatRef}
          className="flex-1 p-6 space-y-4 overflow-y-auto max-h-96"
        >
          {aiMessages.length === 0 && (
            <div className="text-center text-gray-500 py-8">
              <Bot className="mx-auto mb-4 text-gray-400" size={48} />
              <p>Sveiki! Aš esu Jūsų AI konsultantas. Kaip galiu Jums padėti šiandien?</p>
            </div>
          )}
          
          {aiMessages.map((message) => (
            <div 
              key={message.id} 
              className={`flex ${message.from === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.from === 'user' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                <p>{message.text}</p>
                <p className={`text-xs mt-1 ${message.from === 'user' ? 'text-blue-200' : 'text-gray-500'}`}>
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 border-t">
          <div className="flex gap-2">
            <input
              type="text"
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAIChat()}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Įrašykite savo klausimą..."
            />
            <button
              onClick={handleAIChat}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
            >
              <Send size={18} />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            AI konsultantas gali padėti su pagrindiniais klausimais. Sudėtingesniems klausimams kreipkitės į žmogų konsultantą.
          </p>
        </div>
      </div>
    </div>
  );

  const LoginModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-800">Prisijungimas</h3>
            <button onClick={() => setShowLoginModal(false)} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex justify-center">
            <img src="https://placehold.co/150x150/004d40/ffffff?text=ST" alt="Logo" className="h-16 w-auto" />
          </div>
          
          <form onSubmit={handleLogin}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">El. paštas</label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Įveskite el. paštą"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Slaptažodis</label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Įveskite slaptažodį"
                  required
                />
              </div>
              
              {loginError && (
                <div className="text-red-600 text-sm">{loginError}</div>
              )}
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-blue-600 focus:ring-2 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                    Prisiminti mane
                  </label>
                </div>
                
                <button
                  type="button"
                  onClick={() => {
                    setShowLoginModal(false);
                    setShowForgotPasswordModal(true);
                  }}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  Pamiršote slaptažodį?
                </button>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowLoginModal(false);
                    setShowRegisterModal(true);
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Registruotis
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="animate-spin" size={18} />
                      Prisijungimas...
                    </>
                  ) : (
                    <>
                      <LogIn size={18} />
                      Prisijungti
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Arba prisijunkite per</span>
            </div>
          </div>
          
          <div className="flex gap-3">
            <button
              type="button"
              className="flex-1 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50"
            >
              <Google size={18} />
              Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const RegisterModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-800">Registracija</h3>
            <button onClick={() => setShowRegisterModal(false)} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex justify-center">
            <img src="https://placehold.co/150x150/004d40/ffffff?text=ST" alt="Logo" className="h-16 w-auto" />
          </div>
          
          <form onSubmit={handleRegister}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Vardas ir pavardė</label>
                <input
                  type="text"
                  value={registerName}
                  onChange={(e) => setRegisterName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Įveskite vardą ir pavardę"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">El. paštas</label>
                <input
                  type="email"
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Įveskite el. paštą"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Slaptažodis</label>
                <input
                  type="password"
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Įveskite slaptažodį"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Patvirtinkite slaptažodį</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Patvirtinkite slaptažodį"
                  required
                />
              </div>
              
              {registerError && (
                <div className="text-red-600 text-sm">{registerError}</div>
              )}
              
              <div className="flex items-center">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-2 focus:ring-blue-500 border-gray-300 rounded"
                  required
                />
                <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                  Sutinku su <a href="#" className="text-blue-600 hover:text-blue-800">naudojimosi sąlygomis</a> ir <a href="#" className="text-blue-600 hover:text-blue-800">privatumo politika</a>
                </label>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowRegisterModal(false);
                    setShowLoginModal(true);
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Atšaukti
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="animate-spin" size={18} />
                      Registracija...
                    </>
                  ) : (
                    <>
                      <UserPlus size={18} />
                      Registruotis
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  const ForgotPasswordModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-800">Pamiršote slaptažodį?</h3>
            <button onClick={() => setShowForgotPasswordModal(false)} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex justify-center">
            <img src="https://placehold.co/150x150/004d40/ffffff?text=ST" alt="Logo" className="h-16 w-auto" />
          </div>
          
          <form onSubmit={handleForgotPassword}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">El. paštas</label>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Įveskite el. paštą"
                  required
                />
              </div>
              
              {loginError && (
                <div className="text-red-600 text-sm">{loginError}</div>
              )}
              
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotPasswordModal(false);
                    setShowLoginModal(true);
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Atšaukti
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="animate-spin" size={18} />
                      Siunčiama...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Siųsti
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  const ProfileModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-800">Profilis</h3>
            <button onClick={() => setShowProfileModal(false)} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex justify-center">
            <div className="bg-blue-100 p-3 rounded-full">
              <User size={24} className="text-blue-600" />
            </div>
          </div>
          
          <form onSubmit={handleUpdateProfile}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Vardas ir pavardė</label>
                <input
                  type="text"
                  value={registerName}
                  onChange={(e) => setRegisterName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Įveskite vardą ir pavardę"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">El. paštas</label>
                <input
                  type="email"
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Įveskite el. paštą"
                  required
                />
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileModal(false);
                    setShowChangePasswordModal(true);
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Pakeisti slaptažodį
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="animate-spin" size={18} />
                      Atnaujinama...
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      Išsaugoti
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  const ChangePasswordModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-800">Pakeisti slaptažodį</h3>
            <button onClick={() => setShowChangePasswordModal(false)} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex justify-center">
            <div className="bg-blue-100 p-3 rounded-full">
              <Lock size={24} className="text-blue-600" />
            </div>
          </div>
          
          <form onSubmit={handleChangePassword}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Dabartinis slaptažodis</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Įveskite dabartinį slaptažodį"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Naujas slaptažodis</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Įveskite naują slaptažodį"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Patvirtinkite naują slaptažodį</label>
                <input
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Patvirtinkite naują slaptažodį"
                  required
                />
              </div>
              
              {passwordError && (
                <div className="text-red-600 text-sm">{passwordError}</div>
              )}
              
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowChangePasswordModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Atšaukti
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="animate-spin" size={18} />
                      Pakeičiama...
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      Pakeisti
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  useEffect(() => {
    if (aiChatRef.current) {
      aiChatRef.current.scrollTop = aiChatRef.current.scrollHeight;
    }
  }, [aiMessages]);

  useEffect(() => {
    const storedUser = localStorage.getItem('loggedInUser');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setLoggedInUser(parsedUser);
        setCurrentUser(parsedUser.role);
        setUserRole(parsedUser.role);
        setShowLoginModal(false);
      } catch (e) {
        console.error('Failed to parse stored user:', e);
      }
    }
  }, []);

  useEffect(() => {
    if (loggedInUser) {
      localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
    } else {
      localStorage.removeItem('loggedInUser');
    }
  }, [loggedInUser]);

  if (!loggedInUser && showLoginModal) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <LoginModal />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-teal-800 text-white p-2 rounded-lg">
                <img src="https://placehold.co/40x40/004d40/ffffff?text=ST" alt="Logo" className="h-8 w-auto" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">MB „Skola ir Teisė“</h1>
                <p className="text-sm text-gray-600">Skolų išieškojimo platforma</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {loggedInUser && (
                <>
                  <button
                    onClick={() => setShowAIChat(true)}
                    className="bg-green-100 hover:bg-green-200 text-green-700 p-2 rounded-lg flex items-center gap-2"
                  >
                    <Bot size={18} />
                    <span className="hidden sm:inline">AI Pagalba</span>
                  </button>
                  
                  <div className="relative">
                    <button
                      onClick={() => setShowProfileModal(true)}
                      className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg"
                    >
                      <User size={18} />
                      <span className="hidden sm:inline">{loggedInUser.name}</span>
                    </button>
                  </div>
                  
                  <button
                    onClick={handleLogout}
                    className="bg-red-100 hover:bg-red-200 text-red-700 p-2 rounded-lg"
                  >
                    <LogOut size={18} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'dashboard'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Pagrindinis
            </button>
            <button
              onClick={() => setActiveTab('cases')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'cases'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Mano prašymai
            </button>
            <button
              onClick={() => setActiveTab('support')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'support'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Pagalba
            </button>
          </div>
        </div>
      </nav>

      {successMessage && (
        <div className="fixed top-20 right-4 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded shadow-md z-50">
          <div className="flex items-center">
            <CheckCircle size={20} className="mr-2" />
            <span>{successMessage}</span>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          currentUser === 'client' ? <ClientDashboard /> : 
          currentUser === 'specialist' ? <SpecialistDashboard /> : <AdminDashboard />
        )}
        
        {activeTab === 'cases' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Mano prašymai</h2>
            <div className="bg-white rounded-xl shadow-sm border">
              <div className="divide-y">
                {debtCases.map((caseItem) => (
                  <div key={caseItem.id} className="p-6 hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedDebtCase(caseItem)}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-gray-800">{caseItem.debtorName}</h4>
                        <p className="text-gray-600">{caseItem.debtorType === 'company' ? 'Įmonės kodas:' : 'Asmens kodas:'} {caseItem.debtorCode}</p>
                        <p className="text-lg font-bold text-gray-900 mt-2">{caseItem.amount.toLocaleString('lt-LT')} €</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(caseItem.status)}`}>
                          {getStatusText(caseItem.status)}
                        </span>
                        <p className="text-gray-500 text-sm mt-2">{caseItem.documents.length} dokumentai</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'support' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Pagalba ir palaikymas</h2>
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold mb-4">Kaip gauti pagalbą?</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Bot className="text-green-600 mt-1" size={20} />
                  <div>
                    <p className="font-medium">AI konsultantas</p>
                    <p className="text-gray-600">Greita pagalba su platformos naudojimu ir pagrindiniais klausimais</p>
                    <button
                      onClick={() => setShowAIChat(true)}
                      className="mt-2 text-green-600 hover:text-green-800 font-medium flex items-center gap-1"
                    >
                      <MessageCircle size={16} />
                      Pradėti pokalbį
                    </button>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="text-blue-600 mt-1" size={20} />
                  <div>
                    <p className="font-medium">El. paštas</p>
                    <p className="text-gray-600">pagalba@skola.irteise.lt</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="text-blue-600 mt-1" size={20} />
                  <div>
                    <p className="font-medium">Telefonas</p>
                    <p className="text-gray-600">+370 600 12345</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="text-blue-600 mt-1" size={20} />
                  <div>
                    <p className="font-medium">Darbo laikas</p>
                    <p className="text-gray-600">I-V: 8:00-18:00, VI: 9:00-15:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {showLoginModal && <LoginModal />}
      {showRegisterModal && <RegisterModal />}
      {showForgotPasswordModal && <ForgotPasswordModal />}
      {showProfileModal && <ProfileModal />}
      {showChangePasswordModal && <ChangePasswordModal />}
      {showNewCaseModal && <NewCaseModal />}
      {showContractModal && <ContractModal />}
      {showMessageModal && <MessageModal />}
      {showChangeConsultantModal && <ChangeConsultantModal />}
      {showAIChat && <AIChatModal />}
      {selectedDebtCase && (
        <CaseDetails 
          caseItem={selectedDebtCase} 
          onClose={() => setSelectedDebtCase(null)} 
        />
      )}
    </div>
  );
};

export default App;