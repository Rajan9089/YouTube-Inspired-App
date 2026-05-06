import React from 'react'
import Button from './Button'

const ButtonList = () => {
  const list = ["All", "Gaming", "Songs", "Live", "Soccer", "Cricket", "Cooking", "Valentine"]
  return (
    <div className='flex'>
      {/* <h1>ButtonList</h1> */}
      
      {
        list.map((el, i)=>{
          return <Button key={i} name={el}/>
        })
      }

      {/* <Button name="All" />
      <Button name="Gaming" />
      <Button name="Songs" />
      <Button name="Live" />
      <Button name="Soccer" />
      <Button name="Cricket" />
      <Button name="Cooking" />
      <Button name="Valentine" /> */}
    </div>
  )
}

export default ButtonList
