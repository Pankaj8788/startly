// BulkPayoutForm.js
import React from 'react';
import { Formik, Form } from 'formik';
import { Button, Box, CircularProgress } from '@mui/material';
import * as Yup from 'yup';
import FileUpload from './FileUpload';

const BulkPayoutSchema = Yup.object().shape({
    file: Yup.mixed().required('File is required'),
});

const BulkPayoutForm = ({ onSubmit, isSubmitting, selectedFile, setFile }) => (
    <Formik
        initialValues={{ file: null }}
        validationSchema={BulkPayoutSchema}
        onSubmit={onSubmit}
    >
        {({ setFieldValue, errors, touched }) => (
            <Form>
                <FileUpload
                    selectedFile={selectedFile}
                    onFileChange={(file) => {
                        setFieldValue('file', file);
                        setFile(file);
                    }}
                    onRemoveFile={() => setFile(null)}
                    error={touched.file && errors.file}
                />
                <Box display="flex" justifyContent="end" gap={1}>
                    <Button sx={{ border: '1.5px solid #FF0000', color: '#FF0000', textTransform: "none" }}>Cancel</Button>
                    <Button type="submit" sx={{ backgroundColor: "#027BFE", color: "white", textTransform: "none" }} disabled={isSubmitting}>
                        {isSubmitting ? <CircularProgress size={24} style={{ color: 'white' }} /> : 'Bulk Payout'}
                    </Button>
                </Box>
            </Form>
        )}
    </Formik>
);

export default BulkPayoutForm;
