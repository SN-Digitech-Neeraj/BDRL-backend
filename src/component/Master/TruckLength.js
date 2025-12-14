import React, { useEffect, useState } from 'react';
import { RxCross1 } from "react-icons/rx";
import { Modal } from '@mui/material';
import Box from "@mui/material/Box";
import { APIRequest, ApiUrl } from '../../utils/api';
import { toast } from 'react-toastify';
import { MdDelete } from 'react-icons/md';

const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    backgroundColor: "#fff",
    boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
    p: 4,
    borderRadius: "8px",
    outline: "none",
    zIndex: "1100",
    height: "350px",
};

const TruckLength = () => {
    const [loading, setIsLoading] = useState(false);
    const [truckLengths, setTruckLengths] = useState([]);
    const [newTruckLength, setNewTruckLength] = useState('');
    const [newTruckValue, setNewTruckValue] = useState('');
    const [open, setOpen] = useState(false);

    const handleOpen = () => setOpen(true);
    const handleClose = () => {
        setOpen(false);
        setNewTruckLength(''); // Clear input field on modal close
    };

    // Fetch all truck lengths
    const getAllTruckLengths = () => {
        const config = {
            url: ApiUrl.getAllLength, // Update this URL if necessary
            method: 'get',
        };

        APIRequest(
            config,
            (res) => {
                // console.log(res.data, 'dfghjkdsahd12345');

                setTruckLengths(res.data);
            },
            (error) => {
                console.error('Failed to fetch truck lengths:', error);
            }
        );
    };


    console.log(truckLengths, 'fghjkl');

    // Add a new truck length
    const addTruckLengthHandler = (e) => {
        e.preventDefault();
        setIsLoading(true)
        const config = {
            url: ApiUrl.MaterialCategoryLength, // Update this URL if necessary
            method: "post",
            body: {
                "trukLength": newTruckLength,
            },
        };

        APIRequest(
            config,
            (res) => {
                // console.log('Truck length added successfully:', res.data);
                toast?.success(res?.message)
                setNewTruckLength('');
                setNewTruckValue('');
                setIsLoading(false)
                handleClose();
                getAllTruckLengths();
            },
            (err) => {
                toast?.error(err?.message)
                setIsLoading(false)
                console.error('Error adding truck length:', err);
            }
        );
    };

    // Delete truck length
    const deleteMaterialHandler = (id) => {
        const config = {
            url: ApiUrl.deleteCategory,
            method: 'delete',
            body: {
                "id": id
            }
        };

        APIRequest(
            config,
            (res) => {
                toast.success(res.message);
                getAllTruckLengths(); // Refresh the list after deletion
            },
            (err) => {
                toast.error(err.message)
                console.error('Error deleting material:', err);
            }
        );
    };

    useEffect(() => {
        getAllTruckLengths();
    }, []);

    return (
        <>
            <div style={{ marginTop: "10px" }} className="UserCreation_input" onClick={handleOpen}>
                <i className="fa-solid fa-plus"></i>
                <span>Add Truck Length</span>
            </div>
            <div className="table_info">
                <table>
                    <thead>
                        <tr>
                            <th>Series</th>
                            <th>Truck Length</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {truckLengths.map((length, index) => (
                            <tr key={length._id}>
                                <td>{index + 1}</td>
                                <td>{`${length.trukLength}`} </td>
                                <td>
                                    <div
                                        className="delete"
                                        onClick={() => deleteMaterialHandler(length._id)}
                                    >
                                        <MdDelete />
                                    </div>
                                    {/* <button
                                        onClick={() => deleteMaterialHandler(length._id)}
                                        className="btn btn-danger btn-sm"
                                    >
                                        Delete
                                    </button> */}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <form onSubmit={addTruckLengthHandler}>
                        <div className="main-client">
                            <div className="subclient1">
                                <h2>Add New Truck Length</h2>
                                <strong onClick={handleClose}>
                                    <RxCross1 />
                                </strong>
                            </div>
                            <div className="subclient2">
                                <div className="subclient21">
                                    <label>Truck Length (in Foot)</label>
                                    <input
                                        className="form-control"
                                        type="text"
                                        value={newTruckLength}
                                        onChange={(e) => setNewTruckLength(e.target.value)}
                                        placeholder="Enter Truck Length"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="subclient4">
                                <button type="submit" className="btn btn-primary">{loading ? "Adding" : "ADD"}</button>
                            </div>
                        </div>
                    </form>
                </Box>
            </Modal>
        </>
    );
};

export default TruckLength;
