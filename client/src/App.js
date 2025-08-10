import React, { useState } from 'react';

function App() {
    const [videos, setVideos] = useState([]);
    const [message, setMessage] = useState('');
    const [downloadLink, setDownloadLink] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleFileChange = (e) => {
        setVideos(e.target.files);
        setMessage('');
        setDownloadLink('');
    };

    const handleUpload = async () => {
        if (videos.length < 2) {
            setMessage('Te rog încarcă cel puțin două fișiere video.');
            return;
        }

        const formData = new FormData();
        for (let i = 0; i < videos.length; i++) {
            formData.append('videos', videos[i]);
        }

        setIsLoading(true);
        setMessage('Se încarcă și se procesează...');
        setDownloadLink('');

        try {
            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();
            
            if (response.ok) {
                if (data.message) {
                    setMessage(data.message);
                }
                if (data.downloadLink) {
                    setDownloadLink(data.downloadLink);
                }
            } else {
                if (data.error) {
                    setMessage(`Eroare: ${data.error}`);
                } else {
                    setMessage('A apărut o eroare la procesare.');
                }
            }
        } catch (error) {
            console.error('Eroare:', error);
            setMessage('A apărut o eroare de rețea. Verifică dacă serverul rulează.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ textAlign: 'center', fontFamily: 'sans-serif', padding: '2rem' }}>
            <h1>AI Video Combiner</h1>
            <p>Încărcă 2-5 clipuri video pentru a le combina.</p>
            <p style={{ fontSize: '0.9em', color: '#666' }}>
                Formate acceptate: MP4, MOV, AVI, WMV, MKV, WEBM, FLV (max 100MB per fișier)
            </p>

            <input 
                type="file" 
                multiple 
                onChange={handleFileChange} 
                accept="video/mp4,video/quicktime,video/avi,video/mov,video/wmv,video/webm,video/flv,video/x-msvideo,video/x-ms-wmv,.mp4,.mov,.avi,.wmv,.mkv,.webm,.flv,.m4v"
                style={{ margin: '1rem 0' }}
            />
            <br />
            <button 
                onClick={handleUpload} 
                disabled={isLoading}
                style={{ 
                    padding: '10px 20px', 
                    fontSize: '16px', 
                    backgroundColor: isLoading ? '#ccc' : '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: isLoading ? 'not-allowed' : 'pointer'
                }}
            >
                {isLoading ? 'Se procesează...' : 'Combină clipurile'}
            </button>

            {message && (
                <p style={{ 
                    marginTop: '1rem', 
                    color: message.includes('Eroare') ? 'red' : (isLoading ? 'blue' : 'green'),
                    fontWeight: 'bold'
                }}>
                    {message}
                </p>
            )}

            {downloadLink && (
                <div style={{ marginTop: '1rem' }}>
                    <a href={downloadLink} download>
                        <button style={{ 
                            padding: '10px 20px',
                            backgroundColor: '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontSize: '16px'
                        }}>
                            Descarcă Video-ul Final
                        </button>
                    </a>
                </div>
            )}
        </div>
    );
}

export default App;