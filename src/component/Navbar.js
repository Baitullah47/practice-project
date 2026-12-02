
import React from 'react';

export default function Navbar(props) {
    const labelColor = props.mode === 'dark' ? 'white' : 'dark';

  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
      <div className="container-fluid">

        <a className="navbar-brand" href="/">
          {props.title}
        </a>
  
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <a className="nav-link active" href="/">Home</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/features text" >Features</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/pricing">Pricing</a>
            </li>

          </ul>

        </div>
<div className={"d-flex justify-content-end align-items-center my-3 mx-3"}>
  <div className="form-check form-switch">
    <input
      className="form-check-input"
      type="checkbox"
      role="switch"
      id="darkModeSwitch"  defaultChecked onClick={props.toggleMood}
    />



    <label
      className={`form-check-label text-${labelColor}`}

  htmlFor="darkModeSwitch">

      Enable Dark Mode
    </label>
  </div>
</div>
{/* Pink Mode */}
<div className="form-check form-switch mx-3">
  <input
    className="form-check-input"
    type="checkbox"
    role="switch"
      id="pinkModeSwitch"
  defaultChecked
    
    onChange={() => props.changeTheme('pink')}
  />
  <label 
  className={`form-check-label text-${labelColor}`}
  htmlFor="pinkModeSwitch">
    Pink Mode
  </label>
</div>

{/* Yellow Mode */}
<div className="form-check form-switch mx-3">
  <input
    className="form-check-input"
    type="checkbox"
    role="switch"
    id="yellowModeSwitch" defaultChecked    onChange={() => props.changeTheme('yellow')}
  />
  <label      className={`form-check-label text-${labelColor}`}

    htmlFor="yellowModeSwitch">
    Yellow Mode
  </label>
</div>

{/* Brown Mode */}
<div className="form-check form-switch mx-3">
  <input
    className="form-check-input"
    type="checkbox"
    role="switch"
        id="brownModeSwitch "defaultChecked
    onChange={() => props.changeTheme('brown')}
  />
  <label       className={`form-check-label text-${labelColor}`}


    htmlFor="brownModeSwitch">
    Brown Mode
  </label>
</div>
      </div>
    </nav>
    
  );
}
