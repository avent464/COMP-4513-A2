import { useParams } from 'react-router-dom';
import { getArtistById } from '../../../scripts/playlist-artist-router';

function SingleArtist() {
  const { id } = useParams();
  const [artist, setArtist] = useState(null);

  useEffect(() => {
    getArtistById(id).then(setArtist);
  }, [id]);

  return <div>{artist?.artist_name}</div>;
}

export default SingleArtist;