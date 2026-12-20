import React, { useRef, useState } from 'react';

export default function Header() {
  const [active, setActive] = useState(false)
  const serchRef = useRef(null)
  console.log(`search ref ${{serchRef}}`)
  const handleClick=(e)=>{
   serchRef.current.classList.toggle('search-input')
  }
  // const handleOff =()=>{
  //   serchRef.current.style.display = 'block';
  // }
  return (
    <>
<header className="default-header">
    <nav className="navbar navbar-expand-lg  navbar-light">
      <div className="container">
        <a className="navbar-brand" href="/">
          <img src="/img/logo.png" alt="" />
        </a>
        <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="lnr lnr-menu"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end align-items-center" id="navbarSupportedContent">
          <ul className="navbar-nav">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/courses">Courses</a></li>
            
            <li className="dropdown">
              <a className="dropdown-toggle" href="#" data-toggle="dropdown">
                Pages
              </a>
              <div className="dropdown-menu">
                <a className="dropdown-item" href="/">Elements</a>
                <a className="dropdown-item" href="/course-details">Course Details</a>
              </div>
            </li>
            <li className="dropdown">
              <a className="dropdown-toggle" href="#" data-toggle="dropdown">
                Blog
              </a>
              <div className="dropdown-menu">
                <a className="dropdown-item" href="/blog">Blog Home</a>
                <a className="dropdown-item" href="/blog-single">Blog Details</a>
              </div>
            </li>
            <li><a href="/contact">Contacts</a></li>

            <li>
              <button className="search">
                <span className="lnr lnr-magnifier" id="search" onClick={handleClick}></span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
   
  </header>
    </>
  );
}
