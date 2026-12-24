import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../Firebase';
import { Loader2 } from 'lucide-react';

const ProtectedRoute = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center m-section-default">
        <Loader2 className="animate-spin text-[#2EB2B6]" size={40} />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin-login" />;
  }

  return children;
};

export default ProtectedRoute;
