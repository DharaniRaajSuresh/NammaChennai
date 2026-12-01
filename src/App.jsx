import React, { useState } from 'react';
import { StatusBar } from './components/StatusBar';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './screens/HomeScreen';
import { TicketsScreen } from './screens/TicketsScreen';
import { ActiveTicketScreen } from './screens/ActiveTicketScreen';
import { BookTicketKeypadScreen } from './screens/BookTicketKeypadScreen';
import { PassScreen } from './screens/PassScreen';
import { AccountScreen } from './screens/AccountScreen';
import { SearchModal } from './components/SearchModal';
import { BusDetailModal } from './components/BusDetailModal';
import { BusTicketQrModal } from './components/BusTicketQrModal';
import { TicketDetailModal } from './components/TicketDetailModal';
import { BuyPassModal } from './components/BuyPassModal';
import { ProfileModal } from './components/ProfileModal';
import { StopDetailModal } from './components/StopDetailModal';
import { PaperTicketModal } from './components/PaperTicketModal';

export default function App() {
  // Screen state: 'home' | 'active_ticket' | 'past_tickets' | 'keypad' | 'pass' | 'account'
  const [currentScreen, setCurrentScreen] = useState('home');

  // Dynamic ticket state supporting multiple tickets and custom prices
  const [activeTicket, setActiveTicket] = useState({
    busCode: 'K0022',
    busNo: '70',
    type: 'Ordinary',
    passengers: 1,
    farePerTicket: 5,
    totalFare: 5,
    source: 'ST. THOMAS MOUNT P.O',
    destination: 'Alanthur Metro',
    ticketId: '262148154',
    date: '22/10/2026',
    time: '21:34',
    validity: '12:34 AM'
  });

  const [hasActiveJourney, setHasActiveJourney] = useState(true);

  // Modals
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedBus, setSelectedBus] = useState(null);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isBusQrOpen, setIsBusQrOpen] = useState(false);
  const [qrModalMode, setQrModalMode] = useState('otp');
  const [buyingPass, setBuyingPass] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedStop, setSelectedStop] = useState(null);
  const [isPaperTicketOpen, setIsPaperTicketOpen] = useState(false);

  // Compute activeTab for bottom navigation
  const getActiveNavTab = () => {
    if (currentScreen === 'active_ticket' || currentScreen === 'past_tickets') {
      return 'tickets';
    }
    if (currentScreen === 'keypad') {
      return 'home';
    }
    return currentScreen;
  };

  // Bottom Navigation tab changer
  const handleNavTabChange = (navTab) => {
    if (navTab === 'tickets') {
      setCurrentScreen('active_ticket');
    } else {
      setCurrentScreen(navTab);
    }
  };

  // Center button FAB click: opens the exact Book Bus Ticket Keypad screen!
  const handleCenterFabClick = () => {
    setCurrentScreen('keypad');
  };

  // When user enters custom bus, multiple tickets, and price from keypad screen
  const handleTicketBooked = (bookedData) => {
    const updated = {
      busCode: bookedData.busCode || 'K0022',
      busNo: bookedData.busNo || '70',
      type: 'Ordinary',
      passengers: bookedData.passengers || 1,
      farePerTicket: bookedData.farePerTicket || 5,
      totalFare: bookedData.totalFare || (bookedData.passengers * bookedData.farePerTicket),
      source: bookedData.source || 'ST. THOMAS MOUNT P.O',
      destination: bookedData.destination || 'Alanthur Metro',
      ticketId: '262' + Math.floor(100000 + Math.random() * 900000),
      date: '22/10/2026',
      time: '21:34',
      validity: '12:34 AM'
    };
    setActiveTicket(updated);
    setHasActiveJourney(true);
    setCurrentScreen('active_ticket');
  };

  // Account menu actions
  const handleAccountMenuClick = (itemId) => {
    if (itemId === 'profile') {
      setIsProfileOpen(true);
    } else if (itemId === 'logout') {
      if (window.confirm('Are you sure you want to log out of ChennaiOne?')) {
        alert('Logged out successfully.');
      }
    }
  };

  // Status Bar theme: dark on Active Ticket & Keypad; light on Home, Pass, Account
  const isDarkScreen = currentScreen === 'active_ticket' || currentScreen === 'keypad';

  return (
    <div className="w-full min-h-screen bg-black flex justify-center items-start overflow-hidden select-none font-sans">
      
      {/* App Container: Fills 100% of mobile phone screen edge-to-edge */}
      <div className="w-full max-w-[430px] min-h-screen h-[100dvh] bg-[#121212] flex flex-col relative shadow-2xl overflow-hidden">
        
        {/* 1. Android Status Bar with Real Phone Time & Battery Charge Level */}
        <StatusBar
          mode="live"
          isVisible={true}
          dark={!isDarkScreen}
        />

        {/* 2. Main Screen Viewport */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          
          {currentScreen === 'home' && (
            <HomeScreen
              onOpenSearch={() => setIsSearchOpen(true)}
              onSelectBus={(bus) => setSelectedBus(bus)}
              onSelectStop={(stop) => setSelectedStop(stop)}
              hasActiveJourney={hasActiveJourney}
              onTrackJourney={() => setCurrentScreen('active_ticket')}
            />
          )}

          {currentScreen === 'active_ticket' && (
            <ActiveTicketScreen
              ticketData={activeTicket}
              onViewHistory={() => setCurrentScreen('past_tickets')}
              onShowBusTicket={() => setIsPaperTicketOpen(true)}
            />
          )}

          {currentScreen === 'past_tickets' && (
            <TicketsScreen
              onSelectTicket={(ticket) => setSelectedTicket(ticket)}
              onOpenBusTicketFab={() => setCurrentScreen('keypad')}
            />
          )}

          {currentScreen === 'keypad' && (
            <BookTicketKeypadScreen
              onBack={() => setCurrentScreen('home')}
              onTicketBooked={handleTicketBooked}
            />
          )}

          {currentScreen === 'pass' && (
            <PassScreen
              onBuyPass={(pass) => setBuyingPass(pass)}
              onContactSupport={() => alert('CUMTA Helpline: 1800-425-0123')}
            />
          )}

          {currentScreen === 'account' && (
            <AccountScreen
              onBack={() => setCurrentScreen('home')}
              onMenuClick={handleAccountMenuClick}
            />
          )}
        </div>

        {/* 3. Bottom Navigation Bar */}
        {currentScreen !== 'keypad' && (
          <div className="mt-auto shrink-0 z-40 bg-white">
            <BottomNav
              activeTab={getActiveNavTab()}
              onTabChange={handleNavTabChange}
              onCenterFabClick={handleCenterFabClick}
            />
          </div>
        )}

        {/* 4. Thermal Paper Ticket Modal (Opened by 'Show Bus Ticket') */}
        <PaperTicketModal
          isOpen={isPaperTicketOpen}
          ticketData={activeTicket}
          onClose={() => setIsPaperTicketOpen(false)}
        />

        {/* 5. In-App Transit Modals */}
        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onSelectDestination={(dest) => {
            alert(`Selected: ${dest}`);
          }}
        />

        <BusDetailModal
          bus={selectedBus}
          isOpen={!!selectedBus}
          onClose={() => setSelectedBus(null)}
        />

        <BusTicketQrModal
          isOpen={isBusQrOpen}
          initialMode={qrModalMode}
          onClose={() => setIsBusQrOpen(false)}
        />

        <TicketDetailModal
          ticket={selectedTicket}
          isOpen={!!selectedTicket}
          onClose={() => setSelectedTicket(null)}
        />

        <BuyPassModal
          pass={buyingPass}
          isOpen={!!buyingPass}
          onClose={() => setBuyingPass(null)}
          onPassPurchased={() => {
            alert('Pass Activated Successfully!');
          }}
        />

        <ProfileModal
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
        />

        <StopDetailModal
          stop={selectedStop}
          isOpen={!!selectedStop}
          onClose={() => setSelectedStop(null)}
          onSelectBus={(bus) => setSelectedBus(bus)}
        />

      </div>
    </div>
  );
}
