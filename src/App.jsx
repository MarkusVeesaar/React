import Header from './Header.jsx' 
import Footer from './Footer.jsx' 
import Food from './Food.jsx' 
import Button from './Button/Button.jsx' 
import Student from './Student.jsx' 

function App() {

  return(
    <>
    <Header/>
    <Footer/>
    <Food/>
    <Student name="Spongebob" age={30} isSudent={true}/>
    <Button/>
    </>
  );

}

export default App
