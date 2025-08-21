import React from 'react'
import { Menu, Typography, Avatar } from 'antd'
import { Link } from 'react-router-dom'
import {
  HomeOutlined,
  MoneyCollectOutlined,
  BulbOutlined,
  FundOutlined,
} from '@ant-design/icons' 

const { Title } = Typography

const menuItems = [
  { key: 'home', icon: <HomeOutlined />, label: 'Home', path: '/' },
  { key: 'cryptos', icon: <FundOutlined />, label: 'Cryptocurrencies', path: '/cryptocurrencies' },
  { key: 'exchanges', icon: <MoneyCollectOutlined />, label: 'Exchanges', path: '/exchanges' },
  { key: 'news', icon: <BulbOutlined />, label: 'News', path: '/news' },
]

const Navbar = () => {
  return (
    <div className="nav-container">
      <div className="logo-container">
        <Avatar src="/cryptocurrency.png" size="large" />
        <Title level={2} className="logo">
          <Link to="/">Cryptoverse</Link>
        </Title>
      </div>

      <Menu theme="dark">
        {menuItems.map((item) => (
          <Menu.Item key={item.key} icon={item.icon}>
            <Link to={item.path}>{item.label}</Link>
          </Menu.Item>
        ))}
      </Menu>
    </div>
  )
}

export default Navbar
