import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Vault = () => {
    const { user } = useContext(AuthContext);
    const [files, setFiles] = useState([]);
    const [selectedFile, setSelectedFile] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchFiles();
    }, []);

    const fetchFiles = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/vault', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setFiles(res.data);
        } catch (error) {
            console.error('Error fetching files');
        }
    };

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!selectedFile) return;

        setLoading(true);
        const formData = new FormData();
        formData.append('file', selectedFile);

        try {
            await axios.post('http://localhost:5000/api/vault/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            alert('File uploaded securedly!');
            setSelectedFile(null);
            fetchFiles();
        } catch (error) {
            alert('Upload failed');
        }
        setLoading(false);
    };

    const handleDownload = async (fileId, fileName) => {
        try {
            const res = await axios.get(`http://localhost:5000/api/vault/download/${fileId}`, {
                responseType: 'blob',
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });

            const url = window.URL.createObjectURL(new Blob([res.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', fileName);
            document.body.appendChild(link);
            link.click();
        } catch (error) {
            alert('Download failed');
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <h1 className="mb-8">Secure Vault</h1>

            <div className="glass-panel mb-8">
                <h3 className="text-cyan">Upload New File</h3>
                <form onSubmit={handleUpload} style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <input type="file" onChange={handleFileChange} style={{ flex: 1, minWidth: '200px' }} />
                    <button type="submit" disabled={loading} className="btn btn-primary">
                        {loading ? 'Encrypting & Uploading...' : 'Secure Upload'}
                    </button>
                </form>
            </div>

            <h3 className="mb-4">My Secured Files</h3>
            {files.length === 0 ? (
                <p>No files in vault.</p>
            ) : (
                <div className="grid-cols-3">
                    {files.map(file => (
                        <div key={file.id} className="glass-card">
                            <div style={{ marginBottom: '1rem' }}>
                                <strong style={{ color: 'var(--text-main)', display: 'block', wordBreak: 'break-all' }}>{file.originalName}</strong>
                                <small style={{ color: 'var(--text-muted)' }}>{(file.size / 1024).toFixed(2)} KB</small>
                                <br />
                                <small style={{ color: 'var(--text-muted)' }}>{new Date(file.createdAt).toLocaleDateString()}</small>
                            </div>
                            <button onClick={() => handleDownload(file.id, file.originalName)} className="btn btn-secondary w-full" style={{ marginTop: 'auto' }}>
                                Download & Decrypt
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Vault;
