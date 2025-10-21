import React, { useState } from 'react'
 
function App() {
let [move,setmove] = useState(true)
let [cross,setcross] = useState('0deg')

let change =()=>{
  if (move == true) {
    setmove(false)
    setcross('135deg')

    setmove2(true)
    setcross2('0deg')

     setmove3(true)
    setcross3('0deg')

  }
   else {
    setmove(true)
    setcross('0deg')
  }
}



let [move2,setmove2] = useState(true)
let [cross2,setcross2] = useState('0deg')

let change2 =()=>{
  if (move2 == true) {
    setmove2(false)
    setcross2('135deg')

    setmove(true)
    setcross('0deg')

     setmove3(true)
    setcross3('0deg')


  
  }
   else {
    setmove2(true)
    setcross2('0deg')
  }
}

let [move3,setmove3] = useState(true)
let [cross3,setcross3] = useState('0deg')

let change3 =()=>{
  if (move3 == true) {
    setmove3(false)
    setcross3('135deg')

    setmove(true)
    setcross('0deg')
    setcross2('0deg')
    setmove2(true)

  
  }
   else {
    setmove3(true)
    setcross3('0deg')

  }
}








  return (
    <div className='h-[460px] w-[100%] flex flex-col '>

      <div className='min-h-[50px] bg-pink-600 w-[100%] text-3xl text-white '>

        <div className=' h-[50px] px-[2rem] flex justify-between items-center bg-red-500'onClick={change}>
          <p>NETFLIX?</p>
          <span className=' text-4xl duration-[0.3s]' style={{ rotate:cross}}>+</span>
        </div>

        <div className={` w-[100%] duration-[0.3s] bg-pink-900 ${move == true ? 'h-[0px]' : 'h-[100px]' }`} >Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure totam neque et rerum suscipit, sed consequuntur! Unde expedita amet cumque.</div>
      </div>


      <div className='min-h-[50px] bg-pink-600 w-[100%] text-3xl text-white '>

        <div className=' h-[50px] px-[2rem] flex justify-between items-center bg-red-500'onClick={change2}>
          <p>NETFLIX?</p>
          <span className=' text-4xl duration-[0.3s]' style={{ rotate:cross2}}>+</span>
        </div>

        <div className={` w-[100%] duration-[0.3s] bg-pink-900 ${move2 == true ? 'h-[0px]' : 'h-[100px]' }`} >Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure totam neque et rerum suscipit, sed consequuntur! Unde expedita amet cumque.</div>
      </div>

            <div className='min-h-[50px] bg-pink-600 w-[100%] text-3xl text-white '>

        <div className=' h-[50px] px-[2rem] flex justify-between items-center bg-red-500'onClick={change3}>
          <p>NETFLIX?</p>
          <span className=' text-4xl duration-[0.3s]' style={{ rotate:cross3}}>+</span>
        </div>

        <div className={` w-[100%] duration-[0.3s] bg-pink-900 ${move3 == true ? 'h-[0px]' : 'h-[100px]' }`} >Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure totam neque et rerum suscipit, sed consequuntur! Unde expedita amet cumque.</div>
      </div>


      




     
    </div>
  )
}

export default App