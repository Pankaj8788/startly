// FileUpload.js
import React from 'react';
import { useDropzone } from 'react-dropzone';
import { Typography, Button, Box } from '@mui/material';

const FileUpload = ({ selectedFile, onFileChange, onRemoveFile, error }) => {
    const { getRootProps, getInputProps } = useDropzone({
        accept: '.csv',
        onDrop: (acceptedFiles) => {
            if (acceptedFiles.length > 0) {
                onFileChange(acceptedFiles[0]);
            }
        },
    });

    return (
        <div>
            <div
                {...getRootProps()}
                style={{
                    border: '2px dashed #CCCCCC',
                    padding: '20px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    marginBottom: '16px',
                }}
            >
                <input {...getInputProps()} />
                <Typography>Drag and Drop a CSV file here or click to select a file</Typography>
            </div>
            {error && (
                <Typography color="error" variant="body2">
                    {error}
                </Typography>
            )}
            {selectedFile && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                    <Typography>{selectedFile.name}</Typography>
                    <Button variant="outlined" color="error" onClick={onRemoveFile}>
                        Remove
                    </Button>
                </Box>
            )}
        </div>
    );
};

export default FileUpload;
