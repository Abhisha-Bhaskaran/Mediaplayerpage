import React from 'react'
import Nav from 'react-bootstrap/Nav';
function Header() {
  return (
    
      <Nav style={{width:"100vw" , height : "20%" , backgroundColor :"#930a0aff"}}
      activeKey=" "
      onSelect={(selectedKey) => alert(`selected ${selectedKey}`)}
    >
      <Nav.Item>
        <Nav.Link href="/home">Media Player</Nav.Link>
      </Nav.Item>
  
    </Nav>
      
  )
}

export default Header