"use client";

import React, { useState, useEffect } from 'react';
import { Card } from './UIComponents';
import { ShieldCheck, Info } from 'lucide-react';

export const ComplianceSplash = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const agreed = localStorage.getItem('fssai_agreement');
    if (!agreed) {
      setIsVisible(true);
    }
  }, []);

  const handleAgree = () => {
    localStorage.setItem('fssai_agreement', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0,0,0,0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1.5rem'
    }}>
      <Card style={{ maxWidth: '400px', textAlign: 'center' }}>
        <div style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>
          <ShieldCheck size={64} style={{ margin: '0 auto' }} />
        </div>
        <h2 style={{ marginBottom: '1rem' }}>Safety & Liability</h2>
        <div style={{ textAlign: 'left', fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '1.5rem', maxHeight: '300px', overflowY: 'auto' }}>
          <p style={{ marginBottom: '10px' }}>
            By using Secret Angle, you agree to comply with <strong>FSSAI 2019 standards</strong> for food handling and safety.
          </p>
          <p style={{ marginBottom: '10px' }}>
            <strong>Good Samaritan Protections:</strong> Donors and volunteers are protected under national laws when acting in good faith to rescue food.
          </p>
          <div style={{ marginBottom: '10px' }}>
            <strong>Requirements:</strong>
            <ul style={{ paddingLeft: '20px', marginTop: '5px' }}>
              <li>Food must be stored at safe temperatures.</li>
              <li>Visible proof of distribution is mandatory.</li>
              <li>Verification of donor identity via OTP.</li>
            </ul>
          </div>
        </div>
        <button className="btn-primary" onClick={handleAgree}>
          I Agree & Continue
        </button>
      </Card>
    </div>
  );
};
