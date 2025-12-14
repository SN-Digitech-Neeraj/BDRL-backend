import React, { useEffect, useState } from 'react';
import { RxCross1 } from 'react-icons/rx';
import { Modal } from '@mui/material';
import Box from '@mui/material/Box';
import { APIRequest, ApiUrl } from '../../utils/api';
import { toast } from 'react-toastify';
import { MdDelete } from 'react-icons/md';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    backgroundColor: '#fff',
    boxShadow: 'rgba(99, 99, 99, 0.2) 0px 2px 8px 0px',
    padding: '16px',
    borderRadius: '8px',
};

const MaterialType = () => {
    const [loading, setIsLoading] = useState(false);
    const [materialData, setMaterialData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [materialType, setMaterialType] = useState('');
    const limit = 10;


    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    // Fetch all categories
    const getAllCategory = () => {
        const config = {
            url: ApiUrl.getAllMaterial,
            method: 'get',
            params: { page: currentPage, limit: limit },
        };

        APIRequest(
            config,
            (res) => {
                setMaterialData(res.data);
                setTotalPages(Math.ceil(res.total / limit));
            },
            (error) => {
                console.error('Failed to fetch material categories:', error);
            }
        );
    };

    // Add new material category
    const MaterialCategoryHandler = () => {
        setIsLoading(true)
        const config = {
            url: ApiUrl.MaterialCategory,
            method: 'post',
            body: { materialCategory: materialType },
        };

        APIRequest(
            config,
            (res) => {
                toast.success(res.message)
                setIsLoading(false)
                setMaterialType('');
                handleClose();
                getAllCategory();
            },
            (err) => {
                toast.error(err.message)
                setIsLoading(false)
                console.error('Error adding material:', err);
            }
        );
    };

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
                toast.success(res.message)
                getAllCategory();
            },
            (err) => {
                toast.error(err.message)
                console.error('Error deleting material:', err);
            }
        );
    };


    const handlePageChange = (newPage) => {
        if (newPage > 0 && newPage <= totalPages) {
            setCurrentPage(newPage);
            getAllCategory();
        }
    };

    useEffect(() => {
        getAllCategory();
    }, [currentPage]);

    return (
        <>
            <div style={{ marginTop: "10px" }} className="UserCreation_input" onClick={handleOpen}>
                <i className="fa-solid fa-plus"></i>
                <span>Add Material Category</span>
            </div>
            <div className="table_info">
                <table className="table">
                    <thead>
                        <tr>
                            <th>S No.</th>
                            <th>Material Type</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {materialData.map((value, index) => (
                            <tr key={value._id}>
                                <td>{(currentPage - 1) * limit + index + 1}</td>
                                <td>{value.materialCategory}</td>
                                <td>
                                    <div
                                        className="delete"
                                        onClick={() => deleteMaterialHandler(value._id)}
                                    >
                                        <MdDelete />
                                    </div>
                                    {/* <div >
                                        <button onClick={() => deleteMaterialHandler(value._id)} className="btn btn-primary">
                                            Delete
                                        </button>
                                    </div> */}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="pagination">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="btn btn-secondary btn-sm"
                    >
                        Previous
                    </button>
                    <span>
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="btn btn-secondary btn-sm"
                    >
                        Next
                    </button>
                </div>
            </div>

            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <div className="main-client">
                        <div className="subclient1">
                            <h2>Add New Material Category</h2>
                            <strong onClick={handleClose}>
                                <RxCross1 />
                            </strong>
                        </div>
                        <div className="subclient2">
                            <div className="subclient21">
                                <label>Material Category</label>
                                <input
                                    type="text"
                                    value={materialType}
                                    onChange={(e) => setMaterialType(e.target.value)}
                                    placeholder="Enter Material Type"
                                    className="form-control"
                                />
                            </div>
                        </div>
                        <div className="subclient4">
                            <button onClick={MaterialCategoryHandler} className="btn btn-primary">
                                {loading ? "Adding..." : "ADD"}
                            </button>
                        </div>
                    </div>
                </Box>
            </Modal>
        </>
    );
};

export default MaterialType;
