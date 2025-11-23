
import './App.css'
import Button from './components/Button'
import Heading from './components/Heading'
import Image from './components/Image'
import bare from './assets/bare.jpg'
function App() {


  return (
    <>
  <Heading className={'bg-blue-600'} text={'React'}/>
 <Button className={'bg-amber-700'} btnTxt={"View All"}/>
  <Button className={'bg-red-600'} btnTxt={"Click Here"}/>
   <Button className={'bg-gray-500'} btnTxt={"Click Koris na"}/>
   <Image imgSrc={bare}/>

    </>
  )
}

export default App
