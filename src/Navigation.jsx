// Navigation.jsx
import { Routes, Route, NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { auth } from './config/firebase';

import Home from './pages/Home';
import Contact from './pages/Contact';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import Signin from './pages/Signin';

import './Navigation.css';

function Navigation() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return unsubscribe;
    }, []);

    async function handleSignOut() {
        try {
            await signOut(auth);
        } catch (error) {
            console.log(error);
        }
    }

    function toggleNav() {
        const x = document.getElementById("myTopnav");
        if (x.className === "topnav") {
            x.className += " responsive";
        } else {
            x.className = "topnav";
        }
    }

    return (
        <>
            <div className="topnav" id="myTopnav">
                <span className="brand-name">Roy Watches</span>

                <div className="nav-items">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? 'nav-link active-link' : 'nav-link'
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/contact"
                        className={({ isActive }) =>
                            isActive ? 'nav-link active-link' : 'nav-link'
                        }
                    >
                        Contact
                    </NavLink>

                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            isActive ? 'nav-link active-link' : 'nav-link'
                        }
                    >
                        About
                    </NavLink>

                    {user && (
                        <NavLink
                            to="/dashboard"
                            className={({ isActive }) =>
                                isActive ? 'nav-link active-link' : 'nav-link'
                            }
                        >
                            Dashboard
                        </NavLink>
                    )}

                    {!user ? (
                        <NavLink
                            to="/signin"
                            className={({ isActive }) =>
                                isActive ? 'nav-link active-link' : 'nav-link'
                            }
                        >
                            Sign In
                        </NavLink>
                    ) : (
                        <button
                            className="nav-link signout-btn"
                            onClick={handleSignOut}
                        >
                            Sign Out
                        </button>
                    )}

                    <button className="icon" onClick={toggleNav}>☰</button>
                </div>
            </div>

            <Routes>
                <Route path="/" element={<Home user={user} />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<About />} />
                <Route path="/dashboard" element={<Dashboard user={user} />} />
                <Route path="/signin" element={<Signin />} />
                
            </Routes>
        </>
    );
}

export default Navigation;
