import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Album = () => {
    // State to store the list of albums
    const [albums, setAlbums] = useState([]);
    // State to store input values for creating a new album
    const [name, setName] = useState('');
    const [artistId, setArtistId] = useState('');
    const [releaseYear, setReleaseYear] = useState('');
    const [numberOfListens, setNumberOfListens] = useState('');

    // Function to fetch all albums from the backend
    const fetchAlbums = async () => {
        const response = await axios.get('http://localhost:5000/api/albums');
        setAlbums(response.data); // Update the state with the fetched data
    };

    // Function to create a new album
    const createAlbum = async () => {
        await axios.post('http://localhost:5000/api/albums', { name, artistId, releaseYear, numberOfListens });
        fetchAlbums(); // Refresh the list after creating a new album
    };

    // Function to update an album's details
    const updateAlbum = async (id) => {
        const newName = prompt('Enter new name:'); // Prompt for new name
        const newArtistId = prompt('Enter new artist ID:'); // Prompt for new artist ID
        const newReleaseYear = prompt('Enter new release year:'); // Prompt for new release year
        const newListens = prompt('Enter new number of listens:'); // Prompt for new number of listens

        if (newName && newArtistId && newReleaseYear && newListens) {
            await axios.put(`http://localhost:5000/api/albums/${id}`, {
                name: newName,
                artistId: newArtistId,
                releaseYear: newReleaseYear,
                numberOfListens: newListens,
            });
            fetchAlbums(); // Refresh the list after updating
        }
    };

    // Function to delete an album
    const deleteAlbum = async (id) => {
        await axios.delete(`http://localhost:5000/api/albums/${id}`);
        fetchAlbums(); // Refresh the list after deleting
    };

    // Fetch albums when the component loads
    useEffect(() => {
        fetchAlbums();
    }, []);

    return (
        <div className="section">
            <h2>Albums</h2>
            {/* Input fields for creating a new album */}
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="text" placeholder="Artist ID" value={artistId} onChange={(e) => setArtistId(e.target.value)} />
            <input type="text" placeholder="Release Year" value={releaseYear} onChange={(e) => setReleaseYear(e.target.value)} />
            <input type="text" placeholder="Number of Listens" value={numberOfListens} onChange={(e) => setNumberOfListens(e.target.value)} />
            {/* Buttons for creating and fetching albums */}
            <button onClick={createAlbum}>Create Album</button>
            <button onClick={fetchAlbums}>Fetch Albums</button>
            {/* Display the list of albums */}
            <div>
                {albums.map(album => (
                    <div key={album.id}>
                        {album.name} (Artist ID: {album.artistId}, {album.releaseYear}, {album.numberOfListens} listens)
                        {/* Buttons for updating and deleting an album */}
                        <button onClick={() => updateAlbum(album.id)}>Edit</button>
                        <button onClick={() => deleteAlbum(album.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Album;