import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import './App.css'
import Header from './Components/Header/Header';
import Footer from './Components/Footer/Footer';
import Profile from './Components/Profile/Profile';
import Costumer from './Components/Customers/Costumer';

function App() {
  const a = 10;
  const b = 24;
  console.log(a+b);
  

  return (
    <>
    <h3>Our Customer</h3>
 <Costumer nama="Kris" alamat="Light World" membership="Platinum"/>

 <Costumer nama="Susie" alamat="Light World" membership="Gold"/>

 <Costumer nama="Ralsei" alamat="Dark World" membership="Non Member"/>
    {/* <Header />
<h1>To-do List :</h1>
<ol>
  <li>Mengerjakan tugas front end</li>
  <li>Mempelajari tutorial react js</li>
  <li>Murojaah</li>
</ol>
<Profile nama="Catfish" alamat="Depok" umur={18}/>
<img src="https:picsum.photos/200/300" alt="gambar" />
<Footer nama="Catfish"/> */}

    </>
  )
}





export default App
