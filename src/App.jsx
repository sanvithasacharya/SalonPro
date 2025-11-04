import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import Footer from './components/Footer';

import About from './components/About';
import BookAppointments from './components/BookAppointments';
import ViewStylists from './components/ViewStylists';
import Login from './components/Login';
import Register from './components/Register';
import ForgotPassword from './components/Forgotpassword';
import ProductSelection from './components/ProductSelection';

import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/book-appointments" element={<BookAppointments />} />
          <Route path="/view-stylists" element={<ViewStylists />} />
          <Route path="/forgot-password" component={ForgotPassword} />
           <Route path="/products" element={<ProductSelection />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <Footer/>
    </div>
  );
}

export default App;