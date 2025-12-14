import React, { useState } from 'react';
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index"
import MaterialWeight from './Materialweight';
import MaterialType from './MaterialType';
import TruckLength from './TruckLength';
import PlateFormFee from './PlateFormFee';

const Master = () => {

    const viewData = ["Material Weight", "Material Category", "Truck length", "Platform Fee"];
    const [selectView, setSelectView] = useState(viewData[0]);

    return (
        <>
            <TitleChanger title="Master Management" />
            <BreadCrumb pageTitle="Master Management" />
            <div className='Usercreation_butt1'>
                {
                    viewData.map((view) => (
                        <button
                            key={view}
                            className={`report_butt ${view === selectView ? "active" : ""}`}
                            onClick={() => setSelectView(view)}
                        >
                            {view}
                        </button>
                    ))
                }
            </div>

            {selectView === "Material Weight" && <MaterialWeight />}
            {selectView === "Material Category" && <MaterialType />}
            {selectView === "Truck length" && <TruckLength />}
            {selectView === "Platform Fee" && <PlateFormFee />}
        </>
    );
}

export default Master;
