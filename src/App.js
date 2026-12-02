
import { useState } from 'react';
import './App.css';
//import About from './component/About';
import Navbar from './component/Navbar';
import TextForm from './component/textForm';
import Alert from './component/Alert';
function App() {
  const [mode, setMode] = useState('light')
  const [alert,setAlert] =useState()
  const showAlert=(message,type)=>{
setAlert({
  msg:message,
  type:type
})
setTimeout(() => {
setAlert(null)
  
}, 3000);
  }
  const toggleMood=()=>{
    if(mode==='dark'){
      setMode('light');
      document.body.style.backgroundColor='white'
      showAlert("light mode is on","success");
    }
    else{
      setMode('dark');
            document.body.style.backgroundColor='#042743'
             showAlert("dark mode is on","success");
    } }
    const changeTheme = (color) => {
    setMode(color);

    if (color === 'pink') {
        document.body.style.backgroundColor = 'pink';
    }
    else if (color === 'yellow') {
        document.body.style.backgroundColor = 'yellow';
    }
    else if (color === 'brown') {
        document.body.style.backgroundColor = 'brown';
    }

    showAlert(`${color} theme is activated`, 'success');
};
const textcolor = mode ==='brown'?'white':
                mode==='dark'?'white':'black';
   const textareaColor = mode === 'brown'
  ? 'red'
  : mode === 'dark'
  ? 'white'
  : 'black'
   
            
    return (
    <>
      <Navbar title="Bait ullah software and Ai enginneer" mode={mode} toggleMood={toggleMood } changeTheme={changeTheme}/>
      <div className="container my-5" >
        <Alert alert={alert}/>
      <TextForm showAlert={showAlert} heading="Enter the text to analyz" mode={mode} textcolor={textcolor} textareaColor={textareaColor}/>
      {/* <About/> */}
      </div>
    </>
  );
}

export default App;
