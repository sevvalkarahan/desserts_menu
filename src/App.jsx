import { useEffect, useState } from 'react'
import './App.css'
import ContainerPage from './container/ContainerPage'
import Header from './components/Header'
import Cards from './components/Cards'
import Cart from './components/Cart'
import OrderConfirm from './components/OrderConfirm'


function App() {

  const [product, setProduct] = useState([])
  const [removedProductName, setRemovedProductName] = useState(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);


  const AddProduct = (newProduct) => {

    setProduct(prevProducts => {

      const existingIndex = prevProducts.findIndex(p => p.p_name === newProduct.p_name)

      if (existingIndex !== -1) {

        const updateProducts = [...prevProducts];

        updateProducts[existingIndex] = {

          ...updateProducts[existingIndex],
          number: newProduct.number,
          total_price: newProduct.number * newProduct.p_price,
          price: newProduct.p_price
        };
        return updateProducts;
      }
      else {
        return [...prevProducts, {
          ...newProduct,
          price: newProduct.p_price
        }];
      }
    })

  }

  const RemoveProduct = (productName) => {
    setProduct(prevProducts => prevProducts.filter(p => p.p_name !== productName));
    setRemovedProductName(productName);
    setTimeout(() => setRemovedProductName(null), 100);
  };

  const handleOrderConfirm = () => {
    setIsOrderModalOpen(true);
  };
  const handleCloseOrderModal = () => {
    setIsOrderModalOpen(false);
    window.location.reload()
  };



  console.log(product)

  return (
    <div>
      <ContainerPage>
        <div className='flex py-10'>
          <div className='w-3/4'>
            <Header />
            <Cards AddProduct={AddProduct} removedProductName={removedProductName} />
          </div>

          <div className='w-1/4'>
            <Cart
              product={product}
              RemoveProduct={RemoveProduct}
              onOrderConfirm={handleOrderConfirm}
            />
          </div>

        </div>

      </ContainerPage>

      <OrderConfirm
        open={isOrderModalOpen}
        onClose={handleCloseOrderModal}
      />
    </div>
  )
}

export default App

