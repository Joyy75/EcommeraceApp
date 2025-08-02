import React from 'react'
import Container from './Container'
import { Link } from 'react-router-dom'
import useCartStore from '../store/useCartStore'
import { Typewriter } from 'react-simple-typewriter'

const Header = () => {
  const {carts} = useCartStore();
  return (
    <header className="px-5 py-2 ">
      <Container>
        <div className="flex justify-between items-center ">
          <Link to="/" className="text-3xl font-semibold text-green-600 flex gap-1">
            <span className="text-amber-500 ">The </span>
            <Typewriter
              words={["Shopify"]}
              loop={false}
              cursor
              cursorStyle="..."
              typeSpeed={100}
              deleteSpeed={0}
              delaySpeed={1000}
            />
          </Link>
          <Link
            to={"/my-cart"}
            className=" px-5 rounded-xl  hover:scale-95  bg-gradient-to-br from-blue-300 to-amber-100 border  py-2 mt-3 relative"
          >
            My Cart
            <span className="rounded-full absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 inline-block text-xs bg-red-500 text-white px-3 py-1">
              {carts.length}
            </span>
          </Link>
        </div>
      </Container>
    </header>
  );
}

export default Header
