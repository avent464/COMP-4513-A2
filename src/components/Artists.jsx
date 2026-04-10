import { useEffect, useState } from 'react';
import { getArtists } from '../../../scripts/playlist-artist-router';

function Artists() {
  const [artists, setArtists] = useState([]);

  useEffect(() => {
    getArtists().then(setArtists);
  }, []);

  return (
    <div>
        <p> HI </p>
    </div>
  );
}

export default Artists;