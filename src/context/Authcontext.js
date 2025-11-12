'use client'
import { createContext, useContext, useEffect, useState , useRef,useCallback} from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { setCookie, getCookie, deleteCookie } from 'cookies-next'
import { domain, monitorBackend } from '../../utils/constants'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  // Set secure cookies for user identifiers
  const setAuthCookies = (userData, access_token) => {
    const commonCookieOptions = {
      path: '/',            // Accessible across all paths
      domain: domain,  // Explicit domain for local development
      sameSite: 'lax',      // Balanced security for cross-site requests
      secure: true,        // true in production if using HTTPS
      maxAge: 60 * 60 * 24 * 30 // 30 days
    };
  
    setCookie('userId', userData.user_id, commonCookieOptions);
    setCookie('accountId', userData.account_id, commonCookieOptions);
    setCookie('userRole', userData.role, commonCookieOptions);
    
    // Different expiration for access token
    setCookie('access_token', access_token, {
      ...commonCookieOptions,
      maxAge: 60 * 60 * 45 // 1 day
    });
  }

  const clearAuthCookies = () => {
    deleteCookie('userId', { path: '/', domain: domain, secure: true });
    deleteCookie('accountId', { path: '/', domain: domain, secure: true });
    deleteCookie('userRole', { path: '/', domain: domain, secure: true });
    deleteCookie('access_token', { path: '/', domain: domain, secure: true });

  }
  const silentRefresh = useCallback(async (userId , accountId) => {
    try {
      const response = await axios.post(
        `${monitorBackend}/users/refresh-token?account_id=${accountId}&user_id=${userId}`,
        null, // no body
        { withCredentials: true }
      )
      console.log('Silent refresh response:', response.data)
      const userData = {
        user_id: response.data.user_id,
        account_id: response.data.account_id,
        role: response.data.role
      }
      const accessToken = response.data.access_token
  
      setUser(userData)
      setAuthCookies(userData, accessToken)
      return true
    } catch (error) {
      throw error
    }
  },[]);

  // Verify auth status on initial load
  useEffect(() => {
    console.log("[AuthProvider] useEffect triggered");
    const verifyAuth = async () => {
      const accountId = getCookie('accountId');
      const userId = getCookie('userId');
      const token = getCookie('access_token');
      console.log("[AuthProvider] Cookies:", { accountId, userId, token });
      if (!accountId || !userId || !token) {
        setIsLoading(false);
        if (window.location.pathname !== '/reset-password') {
          router.push('/login');
        }
        return; // No auth data, treat as signed out
      }
      
      console.log('Verifying auth with accountId:', accountId, 'userId:', userId, 'token:', token)
      try {
        const response = await axios.get(`${monitorBackend}/users/verify-auth`, {
          params: {
            account_id: parseInt(accountId),
            user_id: parseInt(userId)
          },
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setUser(response.data);
      } catch (error) {
        try {
          await silentRefresh(userId, accountId);
          // Re-verify after refresh
          const refreshedToken = getCookie('access_token');
          const verifyResponse = await axios.get(`${monitorBackend}/users/verify-auth`, {
            params: {
              account_id: parseInt(accountId),
              user_id: parseInt(userId)
            },
            headers: {
              Authorization: `Bearer ${refreshedToken}`
            }
          });
          setUser(verifyResponse.data);
          console.log('User verified after refresh:', user);
        } catch (refreshError) {
          setUser(null);
          router.push('/login');
        }
      } finally {
        setIsLoading(false);
        console.log("[AuthProvider] verifyAuth finished");
      }
    };
    verifyAuth();
  }, []);
  

  const login = async (email, password, rememberMe = false) => {
    try {
      const response = await axios.post(
        `${monitorBackend}/users/login`,
        { email, password, remember_me: rememberMe },
        { withCredentials: true }
      );
      
      const userData = {
        user_id: response.data.user_id,
        account_id: response.data.account_id,
        role: response.data.role
      }
      const accessToken = response.data.access_token


      setUser(userData)
      setAuthCookies(userData , accessToken)

      // Store refresh token in memory (not cookie) if needed
      return true
    } catch (error) {
      clearAuthCookies()
      throw new Error(error.response?.data?.detail || 'Login failed');
    }
  }

  
  

  const logout = useCallback(async () => {
    try {
      // We don't need to send the refresh token since it's HTTP-only
      await axios.post(
        `${monitorBackend}/users/logout`,
        {}, // Empty body
        { withCredentials: true } // Cookies will be sent automatically
      )
    } catch(error){}
    finally {
      clearAuthCookies()
      setUser(null)
      router.push('/login')
    }
  },[]);

  
const isRefreshing = useRef(false);


useEffect(() => {
  const interceptor = axios.interceptors.response.use(
    response => response,
    async error => {
      const originalRequest = error.config;
  
      if (error.response?.status === 401) {
        console.log('Unauthorized request detected');
        
        // Immediate logout if no user data
        const userId = getCookie('userId');
        const accountId = getCookie('accountId');
        if (!userId || !accountId) {
           await logout();
          return Promise.reject(error);
        }
  
        // Don't retry if already retried or refreshing
        if (originalRequest._retry || isRefreshing.current) {
          await logout();
          return Promise.reject(error);
        }
  
        originalRequest._retry = true;
        isRefreshing.current = true;
  
        try {
          await silentRefresh(userId, accountId);
          const token = getCookie('access_token');
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return axios(originalRequest);
        } catch (refreshError) {
          console.error('Refresh failed, logging out:', refreshError);
          await logout();
          return Promise.reject(refreshError);
        } finally {
          isRefreshing.current = false;
        }
      }
  
      return Promise.reject(error);
    }
  );

  return () => axios.interceptors.response.eject(interceptor);
}, []);


  return (
    <AuthContext.Provider value={{ 
      user, 
      isLoading, 
      login, 
      logout,
      getUserId: () => getCookie('userId'),
      getAccountId: () => getCookie('accountId'),
      getRole: () => getCookie('userRole')
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
