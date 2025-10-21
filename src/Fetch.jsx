import React, { useEffect, useState } from 'react'

function Fetch() {

    let [holddata, setholddata] = useState([])

 useEffect(()=>{
    fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => setholddata(data));
 }, []);



  return (
        <>
              <div className=' h-[100vh]'>
        {
            holddata.map((item)=>(
                <><div>{item.title}</div>
                
                <img src={item.image} alt="" /></>
            ))
        }
    </div>
        </>
  )
}

export default Fetch