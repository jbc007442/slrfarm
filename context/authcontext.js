import { createContext, useState } from "react";
export const ContextData = createContext('ssss');
function Authcontext({ children }) {
   console.log('call context')
    const [authData, setAuthData] = useState({email:''});
  
    return (
      <ContextData.Provider value={{ authData, setAuthData }}>
        {children}
      </ContextData.Provider>
    );
  }
export default Authcontext