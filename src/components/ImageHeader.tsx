import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'

function ImageHeader() {
  return (
    <div className='flex items-center'>
        <img src={reactLogo} className='w-28 h-28 object-contain'/>
        <span className='mx-4'>+</span>
        <img src={viteLogo} className='w-28 h-28 object-contain'/>
    </div>
  )
}

export default ImageHeader