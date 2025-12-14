import React from "react";
import { MdDeleteForever } from "react-icons/md";

const NewRole = () => {
  return (
    <>
      <div className="head">
        <h3>Add New Role</h3>
      </div>
      <div className="role_input">
        <label>Role Name</label>
        <input type="text" placeholder="Eg. Sr. product manager" />
      </div>
      <div className="role_button">
        <button>
          <MdDeleteForever />
          Delete
        </button>
      </div>
    </>
  );
};

export default NewRole;
