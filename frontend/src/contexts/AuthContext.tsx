import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/db/supabase';
import type { Profile } from '@/types/types';
import { profilesApi } from '@/db/api';

// Hardcoded credentials
const HARDCODED_USERNAME = 'admin';
const HARDCODED_PASSWORD = 'admin123';
const HARDCODED_USER_ID = '00000000-0000-0000-0000-000000000001';

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  session: Session | null;
  loading: boolean;
  signIn: (username: string, password: string) => Promise<void>;
  signUp: (username: string, password: string, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  // Create mock user and profile for hardcoded credentials
  const createHardcodedSession = () => {
    const mockUser: User = {
      id: HARDCODED_USER_ID,
      email: `${HARDCODED_USERNAME}@miaoda.com`,
      aud: 'authenticated',
      role: 'authenticated',
      created_at: new Date().toISOString(),
      app_metadata: {},
      user_metadata: { full_name: 'System Administrator' },
    } as User;

    const mockProfile: Profile = {
      id: HARDCODED_USER_ID,
      email: `${HARDCODED_USERNAME}@miaoda.com`,
      full_name: 'System Administrator',
      role: 'admin',
      organization: 'CRA.AI System',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const mockSession: Session = {
      access_token: 'hardcoded-access-token',
      refresh_token: 'hardcoded-refresh-token',
      expires_in: 3600,
      expires_at: Math.floor(Date.now() / 1000) + 3600,
      token_type: 'bearer',
      user: mockUser,
    };

    return { mockUser, mockProfile, mockSession };
  };

  const refreshProfile = async () => {
    if (!user) return;
    
    // Check if using hardcoded credentials
    if (user.id === HARDCODED_USER_ID) {
      const { mockProfile } = createHardcodedSession();
      setProfile(mockProfile);
      return;
    }
    
    try {
      const profileData = await profilesApi.getById(user.id);
      setProfile(profileData);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  useEffect(() => {
    // Check for hardcoded session in localStorage
    const hardcodedSession = localStorage.getItem('hardcoded_session');
    if (hardcodedSession === 'true') {
      const { mockUser, mockProfile, mockSession } = createHardcodedSession();
      setUser(mockUser);
      setProfile(mockProfile);
      setSession(mockSession);
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        profilesApi.getById(session.user.id).then(setProfile).catch(console.error);
      }
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        profilesApi.getById(session.user.id).then(setProfile).catch(console.error);
      } else {
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (username: string, password: string) => {
    // Check for hardcoded credentials first
    if (username === HARDCODED_USERNAME && password === HARDCODED_PASSWORD) {
      const { mockUser, mockProfile, mockSession } = createHardcodedSession();
      setUser(mockUser);
      setProfile(mockProfile);
      setSession(mockSession);
      localStorage.setItem('hardcoded_session', 'true');
      console.log('✅ Logged in with hardcoded credentials');
      return;
    }

    // Otherwise, use Supabase authentication
    const email = `${username}@miaoda.com`;
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    localStorage.removeItem('hardcoded_session');
  };

  const signUp = async (username: string, password: string, fullName: string) => {
    const email = `${username}@miaoda.com`;
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });
    if (error) throw error;
  };

  const signOut = async () => {
    // Check if using hardcoded session
    const hardcodedSession = localStorage.getItem('hardcoded_session');
    if (hardcodedSession === 'true') {
      localStorage.removeItem('hardcoded_session');
      setUser(null);
      setProfile(null);
      setSession(null);
      console.log('✅ Logged out from hardcoded session');
      return;
    }

    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        session,
        loading,
        signIn,
        signUp,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
