import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/register'
import Home from './pages/Home'

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Navigate to={'home'} replace />} />
                <Route path='/home' Component={Home} />
                <Route path='/register' Component={Register} />
                <Route path='/login' Component={Login} />
            </Routes>
        </BrowserRouter>
    )
}

export default Router