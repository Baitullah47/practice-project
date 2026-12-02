import React, { useState } from 'react';

export default function About() {
    const [myStyle ,SetMyStyle] = useState({
        
        backgroundColor:'white',
        color:'black'

    })
    const [btnText,SetBtnText] = useState("Enable dark mood")
    const toggleStyle=()=>{
        if(myStyle.color=== 'black'){
            SetMyStyle({
                  backgroundColor:'black',
        color:'white'
            });
        
        SetBtnText("Enable light mood")
    }
    else{
        SetMyStyle({
                       backgroundColor:'white',
        color:'black'
        });
                SetBtnText("Enable dark mood")

    }
}
        

  return (
    <div className="container" style={myStyle}>
        <h1>About us</h1>

      <div className="accordion" id="accordionExample" style={myStyle}>

        {/* HTML */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              style={myStyle}
            >
              What is HTML?
            </button>
          </h2>

          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body"  style={myStyle}>
              HTML stands for HyperText Markup Language.
              It is used to create the structure of web pages.
              It defines headings, paragraphs, images, links, and forms.
            </div>
          </div>
        </div>

        {/* CSS */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
               style={myStyle}
            >
              What is CSS?
            </button>
          </h2>

          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body"  style={myStyle}>
              CSS stands for Cascading Style Sheets.
              It is used to style web pages.
              It controls colors, fonts, spacing, layouts, and backgrounds.
            </div>
          </div>
        </div>

        {/* React */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
               style={myStyle}
            >
              What is React?
            </button>
          </h2>

          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body"  style={myStyle}>
              React is a JavaScript library used to build
              user interfaces. It allows developers to create
              reusable components and interactive web applications.
            </div>
          </div>
        </div>

      </div>
      <div className='container my-3'>
        <button type="button" className='btn btn-primary' onClick={toggleStyle}>  {btnText}</button>
      </div>
    </div>
  );
}