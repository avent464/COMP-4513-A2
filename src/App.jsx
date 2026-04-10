import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import HeaderApp from './components/HeaderApp.jsx';
import Home from './components/Home.jsx';
import Artists from './components/Artists.jsx';
import './App.css'


function App() {
  return (
    <main>
      <HeaderApp />
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
           {/* TO BE IMPLEMENTED
          <Route path="/artists" element={<Artists />} />
          <Route path="/genres" element={<Genres />} />
          <Route path="/songs" element={<Browse />} />
          <Route path="/playlist" element={<Playlist />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/song/:id" element={<SingleSong />} />
          <Route path="/artist/:id" element={<SingleArtist />} />
          <Route path="/genre/:id" element={<SingleGenre />} />
           */}
        </Routes>
      </div>
    </main>
  );

}


export default App
