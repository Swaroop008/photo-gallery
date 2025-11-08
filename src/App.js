import React, { useState, useEffect } from 'react';
import { LogIn, LogOut, User } from 'lucide-react';

// Mock user database with background assignments
const USERS_DB = {
  'demo': { 
    password: 'demo123', 
    background: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=1920&q=80',
    name: 'Demo User'
  },
  'alice': { 
    password: 'alice123', 
    background: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1920&q=80',
    name: 'Alice Johnson'
  },
  'bob': { 
    password: 'bob123', 
    background: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=1920&q=80',
    name: 'Bob Smith'
  }
};

// Photo gallery data
const PHOTOS = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    title: 'Mountain Vista',
    description: 'Majestic peaks touching the clouds at sunrise'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80',
    title: 'Forest Path',
    description: 'A serene walk through ancient woodland'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    title: 'Ocean Dreams',
    description: 'Turquoise waves meeting golden shores'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=800&q=80',
    title: 'Desert Dunes',
    description: 'Endless sands under the blazing sun'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    title: 'Alpine Wonder',
    description: 'Snow-capped peaks reflected in crystal lakes'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=800&q=80',
    title: 'Tropical Paradise',
    description: 'Palm trees swaying in the island breeze'
  }
];

// Login Component
const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    const user = USERS_DB[username.toLowerCase()];
    
    if (user && user.password === password) {
      onLogin({ username: username.toLowerCase(), ...user });
      setError('');
    } else {
      setError('Invalid username or password');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-950 via-cyan-900 to-blue-900 p-4">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80')] bg-cover bg-center opacity-20"></div>
      
      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-blue-400/30">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-4 rounded-full shadow-lg shadow-blue-500/50">
              <User size={40} className="text-white" />
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-center text-white mb-2">
            Welcome Back
          </h1>
          <p className="text-center text-gray-300 mb-8">
            Sign in to access your gallery
          </p>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-blue-300/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition"
                placeholder="Enter username"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-blue-300/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition"
                placeholder="Enter password"
              />
            </div>
            
            {error && (
              <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-2 rounded-lg text-sm">
                {error}
              </div>
            )}
            
            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:via-cyan-600 hover:to-blue-700 transform hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/50"
            >
              <LogIn size={20} />
              Sign In
            </button>
          </div>
          
          <div className="mt-6 text-center text-sm text-gray-300">
            <p>Demo credentials:</p>
            <p className="mt-1">demo / demo123</p>
            <p>alice / alice123</p>
            <p>bob / bob123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Photo Card Component
const PhotoCard = ({ photo }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative flex-shrink-0 w-80 h-96 rounded-xl overflow-hidden cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? 'translateY(-12px) scale(1.02)' : 'translateY(0) scale(1)',
        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
      }}
    >
      <img
        src={photo.url}
        alt={photo.title}
        className="w-full h-full object-cover"
      />
      
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
        style={{
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.3s ease-in-out'
        }}
      >
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-2xl font-bold mb-2">{photo.title}</h3>
          <p className="text-gray-200 text-sm">{photo.description}</p>
        </div>
      </div>
      
      <div className="absolute inset-0 ring-2 ring-white/0 group-hover:ring-cyan-400/50 rounded-xl transition-all duration-300"></div>
    </div>
  );
};

// Gallery Component
const GalleryPage = ({ user, onLogout }) => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* User-specific background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${user.background})` }}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="bg-black/30 backdrop-blur-md border-b border-cyan-400/20">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-white">My Gallery</h1>
              <p className="text-cyan-200 text-sm">Welcome, {user.name}</p>
            </div>
            <button
              onClick={onLogout}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all border border-cyan-400/30 shadow-lg shadow-blue-500/30"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </header>
        
        {/* Gallery Section */}
        <div className="py-12">
          <div className="max-w-7xl mx-auto px-6 mb-8">
            <h2 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">Featured Collection</h2>
            <p className="text-cyan-100">Explore breathtaking landscapes from around the world</p>
          </div>
          
          {/* Horizontal Scrollable Gallery */}
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-6 px-6 pb-6">
              {PHOTOS.map((photo) => (
                <PhotoCard key={photo.id} photo={photo} />
              ))}
            </div>
          </div>
        </div>
        
        {/* Stats Section */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-md rounded-xl p-6 border border-cyan-400/30 shadow-lg shadow-blue-500/20">
              <p className="text-cyan-200 text-sm mb-1">Total Photos</p>
              <p className="text-4xl font-bold text-white">{PHOTOS.length}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-md rounded-xl p-6 border border-cyan-400/30 shadow-lg shadow-blue-500/20">
              <p className="text-cyan-200 text-sm mb-1">Collections</p>
              <p className="text-4xl font-bold text-white">3</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-md rounded-xl p-6 border border-cyan-400/30 shadow-lg shadow-blue-500/20">
              <p className="text-cyan-200 text-sm mb-1">Favorites</p>
              <p className="text-4xl font-bold text-white">12</p>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

// Main App Component
const App = () => {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Check for stored session
    const storedUser = JSON.parse(sessionStorage.getItem('user') || 'null');
    if (storedUser) {
      setCurrentUser(storedUser);
    }
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    sessionStorage.setItem('user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    sessionStorage.removeItem('user');
  };

  return (
    <>
      {!currentUser ? (
        <LoginPage onLogin={handleLogin} />
      ) : (
        <GalleryPage user={currentUser} onLogout={handleLogout} />
      )}
    </>
  );
};

export default App;