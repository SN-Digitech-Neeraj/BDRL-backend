import React, { useState, useEffect } from 'react';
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

const MaterialWeight = () => {
    const [loaing, setIsLoading] = useState(false)
    const [materials, setMaterials] = useState([]);
    const [neWeight, setNeWeight] = useState('');
    const [newValue, setValue] = useState('');
    const [open, setOpen] = useState(false);

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const MaterialCategoryHandler = (e) => {
        e.preventDefault();
        setIsLoading(true)
        const config = {
            url: ApiUrl.MaterialCategoryWeight,
            method: "post",
            body: {
                "materialWeight": neWeight,
                "value": newValue,
            },
        };

        APIRequest(
            config,
            (res) => {
                toast.success(res?.message)
                // console.log('Material added successfully:', res.data);
                setNeWeight('');
                handleClose();
                setIsLoading(false)
                getAllCategory();
            },
            (err) => {
                setIsLoading(false)
                toast.error(err?.message)
                console.error('Error adding material:', err);
            }
        );
    };

    // Fetch all materials
    const getAllCategory = () => {
        const config = {
            url: ApiUrl.getAllWeight,
            method: 'get',
        };

        APIRequest(
            config,
            (res) => {
                setMaterials(res.data);
            },
            (error) => {
                console.error('Failed to fetch material weights:', error);
            }
        );
    };

    console.log("materials", materials);


    // Delete material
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
                getAllCategory(); // Refresh the list after deletion
            },
            (err) => {
                toast.error(err.message)
                // console.error('Error deleting material:', err);
            }
        );
    };
    useEffect(() => {
        getAllCategory(); // Fetch materials on component load
    }, []);

    return (
        <>
            {/* <h2>Material Weights</h2> */}
            <div style={{ marginTop: "10px" }} className="UserCreation_input" onClick={handleOpen}>
                <i className="fa-solid fa-plus"></i>
                <span>Add Material Weight</span>
            </div>
            <div className="table_info">
                <table>
                    <thead>
                        <tr>
                            <th>Series</th>
                            <th>Weight In {"Tons"}</th>
                            <th>Value</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {materials.map((material, index) => (
                            <tr key={material._id}>
                                <td>{index + 1}</td>
                                <td>{material.materialWeight} Tons</td>
                                <td>{material.value} </td>
                                <td>
                                    <div
                                        className="delete"
                                        onClick={() => deleteMaterialHandler(material._id)}
                                    >
                                        <MdDelete />
                                    </div>
                                    {/* <button
                                        onClick={() => deleteMaterialHandler(material._id)}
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
                    <form onSubmit={MaterialCategoryHandler}>
                        <div className="main-client">
                            <div className="subclient1">
                                <h2>Add New Weight</h2>
                                <strong onClick={handleClose}>
                                    <RxCross1 />
                                </strong>
                            </div>
                            <div className="subclient2">
                                <div className="subclient21">
                                    <label>Weight in Tons</label>
                                    <input
                                        type="text"
                                        value={neWeight}
                                        onChange={(e) => setNeWeight(e.target.value)}
                                        placeholder="Give a text label"
                                        required
                                        className="form-control"
                                    />
                                </div>
                                <div className="subclient21">
                                    <label>Value</label>
                                    <input
                                        className="form-control"
                                        type="number"
                                        value={newValue}
                                        onChange={(e) => setValue(e.target.value)}
                                        placeholder="Enter Weight Value"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="subclient4">
                                <button type="submit" className="btn btn-primary">{loaing ? "Adding.." : "ADD"}</button>
                            </div>
                        </div>
                    </form>
                </Box>
            </Modal>
        </>
    );
};

export default MaterialWeight;
