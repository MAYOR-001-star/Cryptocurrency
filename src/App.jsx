import React from 'react'
import './App.css';
import { Routes, Route, Link } from 'react-router-dom'
import { Layout, Space, Typography } from 'antd'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Cryptocurrencies from './pages/Cryptocurrencies'
import Exchanges from './pages/Exchanges'
import News from './pages/News'
import CryptoDetails from './pages/CryptoDetails'

const App = () => {
  const {Title} = Typography
  return (
    <div className='app'>
      <div className='navbar'>
        <Navbar />
      </div>
      <div className='main'>
        <Layout>
          <div className='routes'>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cryptocurrencies" element={<Cryptocurrencies />} />
              <Route path="/exchanges" element={<Exchanges />} />
              <Route path="/crypto/:coinId" element={<CryptoDetails />} />
              <Route path="/news" element={<News />} />
            </Routes>
          </div>
        </Layout>
        <div className='footer'>
          <Title level={5} style={{textAlign: 'center', color: 'white'}}>
            Cryptoverse <br />
            All Rights Reserved
          </Title>
          <Space>
            <Link to='/'>Home</Link>
            <Link to='/exchanges'>Exchanges</Link>
            <Link to='/news'>News</Link>
          </Space>
        </div>
      </div>
      
    </div>
  )
}

export default App
