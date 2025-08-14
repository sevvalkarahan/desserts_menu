import React from 'react'
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';

const ContainerPage = ({ children }) => {
    return (
        <div>
            <Container maxWidth="lg" sx={{ boxShadow: "3px 0px 5px gray" }}>{children}</Container>
        </div>
    )
}

export default ContainerPage
