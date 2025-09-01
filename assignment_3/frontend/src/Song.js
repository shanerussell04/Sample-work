import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Song = () => {
    // State to store the list of songs
    const [songs, setSongs] = useState([]);
    // State to store input values for creating a new song
    const [name, setName] = useState('');
    const [releaseYear, setReleaseYear] = useState('');
    const [albumId, setAlbumId] = useState('');

    // Function to fetch all songs from the backend
    const fetchSongs = async () => {
        const response = await axios.get('http://localhost:5000/api/songs');
        setSongs(response.data); // Update the state with the fetched data
    };

    // Function to create a new song
    const createSong = async () => {
        await axios.post('http://localhost:5000/api/songs', { name, releaseYear, albumId });
        fetchSongs(); // Refresh the list after creating a new song
    };

    // Function to update a song's details
    const updateSong = async (id) => {
        const newName = prompt('Enter new name:'); // Prompt for new name
        const newReleaseYear = prompt('Enter new release year:'); // Prompt for new release year
        const newAlbumId = prompt('Enter new album ID:'); // Prompt for new album ID

        if (newName && newReleaseYear && newAlbumId) {
            await axios.put(`http://localhost:5000/api/songs/${id}`, {
                name: newName,
                releaseYear: newReleaseYear,
                albumId: newAlbumId,
            });
            fetchSongs(); // Refresh the list after updating
        }
    };

    // Function to delete a song
    const deleteSong = async (id) => {
        await axios.delete(`http://localhost:5000/api/songs/${id}`);
        fetchSongs(); // Refresh the list after deleting
    };

    // Fetch songs when the component loads
    useEffect(() => {
        fetchSongs();
    }, []);

    return (
        <div className="section">
            <h2>Songs</h2>
            {/* Input fields for creating a new song */}
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="text" placeholder="Release Year" value={releaseYear} onChange={(e) => setReleaseYear(e.target.value)} />
            <input type="text" placeholder="Album ID" value={albumId} onChange={(e) => setAlbumId(e.target.value)} />
            {/* Buttons for creating and fetching songs */}
            <button onClick={createSong}>Create Song</button>
            <button onClick={fetchSongs}>Fetch Songs</button>
            {/* Display the list of songs */}
            <div>
                {songs.map(song => (
                    <div key={song.id}>
                        {song.name} ({song.releaseYear}, Album ID: {song.albumId})
                        {/* Buttons for updating and deleting a song */}
                        <button onClick={() => updateSong(song.id)}>Edit</button>
                        <button onClick={() => deleteSong(song.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Song;