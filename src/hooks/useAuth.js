import { useContext, useEffect, createContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loginToManager } from '../actions/user';


const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const user = useSelector(state => state.user?.user);
  const loading = useSelector(state => state.user?.loading);

  const dispatch = useDispatch();


  useEffect(() => {
    const checkUser = async () => {
      let user = await localStorage.getItem("user");
      if (user) {
        const userData = JSON.parse(user);

        if (userData?.accessToken) {
          dispatch(
            loginToManager({
              accessToken: userData?.accessToken,
            })
          );
        }
      }
    };
    checkUser();
  }, []);



  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; 