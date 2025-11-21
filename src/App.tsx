import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { RecipeList } from './components/RecipeList';

const AppContent = () => {
  const { user, loading } = useAuth();
  const [isLoginMode, setIsLoginMode] = useState(true);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!user) {
    if (isLoginMode) {
      return <Login onToggleMode={() => setIsLoginMode(false)} />;
    } else {
      return (
        <Signup
          onToggleMode={() => setIsLoginMode(true)}
          onSuccess={() => setIsLoginMode(true)}
        />
      );
    }
  }

  return <RecipeList />;
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
