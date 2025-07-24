import React from 'react'
import OrderDetails from '../components/OrderDetails'
import Container from '../components/Container'
import Breadcrumb from '../components/Breadcrumb'


const OrderPage = () => {
    
  return (
    <Container className="flex-grow px-5" >
    <Breadcrumb currentPageTitle="My Order"/>
    <OrderDetails />
  </Container>
  )
}

export default OrderPage