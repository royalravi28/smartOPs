import React from "react";
import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav className="navbar navbar-dark bg-dark">

      <div className="container">

        <Link className="navbar-brand" to="/">
          SmartOps
        </Link>

        <div>

          <Link className="btn btn-light me-2" to="/">
            Dashboard
          </Link>

          <Link className="btn btn-light me-2" to="/logs">
            Logs
          </Link>

          <Link className="btn btn-light" to="/command">
            Send Command
          </Link>

        </div>

      </div>

    </nav>

  );
}

export default Navbar;
