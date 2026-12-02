
import React, { useState } from 'react';
 //import { jsx } from 'react/jsx-runtime';

export default function TextForm(props) {
 const [text, setText] = useState("");
 const handleUpCase=()=>{
  setText(text.toUpperCase());
  props.showAlert("Converted to upperCase ","success");

 };
  const handloCase=()=>{
  setText(text.toLowerCase());
    props.showAlert("Converted to lowercase ","success");


 };
  const onChange=(event)=>{
    setText( event.target.value);

 };

  // Undo function
  // const handleUndo = () => {
  //   if (text.current > 0) {
  //     text.current -= 1;
  //     setValue(history[text.current]);
  //   }
  //copy function
  const handleCopy=()=>{

    let text=document.getElementById('mybox');
    text.select();
    navigator.clipboard.writeText(text.value);
      props.showAlert("Text copied ","success");

  };
const handleSpaces = () => {
    let newText = text.split(/  +/);
    setText(newText.join(" "));
      props.showAlert("Remove Spaces","success");

};
const handleClearText=()=>{
  setText("");
    props.showAlert("Text cleared ","success");

};

  return (
    <>
    <div className='container' style={{color:props.mode==='dark'?'white':'black'}}>
        <h1 style={{ color: props.textcolor}}> {props.heading} </h1>

      <div className="form-group">
        <textarea
          className="form-control  mb-3" onChange={onChange} value={text}
          id="mybox"
          rows="8" 
          style={{backgroundColor:props.mode==='dark'?'gray':'white',color:props.textareaColor}}
        ></textarea>
      </div>
      <button className="btn btn-primary mx-2" onClick={handleUpCase}>Conver to UpperCase</button>
       <button className="btn btn-primary mx-2" onClick={handloCase}>Conver to LowerCase</button>
      <button className="btn btn-primary mx-2" onClick={handleCopy}> Copy</button>
      <button className="btn btn-pri
      mary mx-2" onClick={handleSpaces}> Remove spaces</button>
      <button className="btn btn-primary mx-2" onClick={handleClearText}>Clear Text</button>

    </div>
    <div className="container my-2" style={{color:props.textcolor}}>
      <h2>Your text summary</h2>
      <p> total words are {text.split(" ").length} and total character are {text.length} </p>
      <p>{0.008 * text.split(" ").length} Minutes read </p>
      <h2>Preview</h2>
      <p> {text}</p>

    </div>

    </>
  );
}