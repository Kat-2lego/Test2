import React, { createContext, useState, useEffect } from 'react';
import { auth } from '../firebase/config'; // ✅ correct import
import { onAuthStateChanged, signOut } from 'firebase/auth';


export const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
const [user, setUser] = useState(null);
const [initializing, setInitializing] = useState(true);


useEffect(() => {
const unsubscribe = auth.onAuthStateChanged((usr) => {
setUser(usr);
setInitializing(false);
});
return unsubscribe;
}, []);


const signUp = (email, password) => auth.createUserWithEmailAndPassword(email, password);
const signIn = (email, password) => auth.signInWithEmailAndPassword(email, password);
const signOut = () => auth.signOut();


return (
<AuthContext.Provider value={{ user, initializing, signUp, signIn, signOut }}>
{children}
</AuthContext.Provider>
);
};