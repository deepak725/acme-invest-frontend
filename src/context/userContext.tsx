import { createContext, useState, ReactNode, FC } from 'react';
import {forceSignout,getToken} from '../utils/authToken'
// Define the structure of user data
interface User {
  email: string;
  username: string;
  picture: string;
  jwt:string;
  id:number;
  isLoggedIn: boolean;
  userType:'weekly'|'daily'|null;
  subscribed_alerts: {
    alert_title: string;
    document_id: string;
    subscribed: boolean;
}[],
authStatus:'checking'|'loggedIn'|'loggedOut';
onboarding_complete:boolean;
isLoading:boolean;
reflected_today:boolean;
}

// Define the context structure including user data and functions
export interface UserContextType {
  user: User;
  updateUser: (newUserData: Partial<User>) => void;
  logout: () => void;
}

// Create the UserContext with undefined as the initial value
export const UserContext = createContext<UserContextType | undefined>(undefined);

// Custom hook to access user context

// UserProvider component to manage and provide user data
export const UserProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>({
    email: '',
    username: '',
    picture: '',
    jwt:'',
    id:0,
    isLoggedIn: false,
    userType:null,
    subscribed_alerts:[],
    onboarding_complete:true,
    isLoading:false,
    reflected_today:false,
    authStatus:getToken()?'checking':'loggedOut'
  });

  const updateUser = (newUserData: Partial<User>) => {
    setUser((prevUser) => {
      const data = {...prevUser,...newUserData};
      return {...data,isLoggedIn:data.authStatus ==='loggedIn'}
    });
  };


  const logout = () => {
   forceSignout();
  };

  return (
    <UserContext.Provider value={{ user, updateUser, logout }}>
      {children}
    </UserContext.Provider>
  );
};
