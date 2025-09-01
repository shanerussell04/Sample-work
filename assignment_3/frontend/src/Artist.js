import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Artist = () => {
    // State to store the list of artists
    const [artists, setArtists] = useState([]);
    // State to store input values for creating a new artist
    const [name, setName] = useState('');
    const [monthlyListeners, setMonthlyListeners] = useState('');
    const [genre, setGenre] = useState('');

    // Function to fetch all artists from the backend
    const fetchArtists = async () => {
        const response = await axios.get('http://localhost:5000/api/artists');
        setArtists(response.data); // Update the state with the fetched data
    };

    // Function to create a new artist
    const createArtist = async () => {
        await axios.post('http://localhost:5000/api/artists', { name, monthlyListeners, genre });
        fetchArtists(); // Refresh the list after creating a new artist
    };

    // Function to update an artist's details
    const updateArtist = async (id) => {
        const newName = prompt('Enter new name:'); // Prompt for new name
        const newListeners = prompt('Enter new monthly listeners:'); // Prompt for new listeners
        const newGenre = prompt('Enter new genre:'); // Prompt for new genre

        if (newName && newListeners && newGenre) {
            await axios.put(`http://localhost:5000/api/artists/${id}`, {
                name: newName,
                monthlyListeners: newListeners,
                genre: newGenre,
            });
            fetchArtists(); // Refresh the list after updating
        }
    };

    // Function to delete an artist
    const deleteArtist = async (id) => {
        await axios.delete(`http://localhost:5000/api/artists/${id}`);
        fetchArtists(); // Refresh the list after deleting
    };

    // Fetch artists when the component loads
    useEffect(() => {
        fetchArtists();
    }, []);

    return (
        <div className="section">
            <h2>Artists</h2>
            {/* Input fields for creating a new artist */}
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="text" placeholder="Monthly Listeners" value={monthlyListeners} onChange={(e) => setMonthlyListeners(e.target.value)} />
            <input type="text" placeholder="Genre" value={genre} onChange={(e) => setGenre(e.target.value)} />
            {/* Buttons for creating and fetching artists */}
            <button onClick={createArtist}>Create Artist</button>
            <button onClick={fetchArtists}>Fetch Artists</button>
            {/* Display the list of artists */}
            <div>
                {artists.map(artist => (
                    <div key={artist.id}>
                        {artist.name} ({artist.monthlyListeners} monthly listeners, {artist.genre})
                        {/* Buttons for updating and deleting an artist */}
                        <button onClick={() => updateArtist(artist.id)}>Edit</button>
                        <button onClick={() => deleteArtist(artist.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Artist;