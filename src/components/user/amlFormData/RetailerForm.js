
`use client`
import { useEffect, useContext, useState } from "react"
import { ContextData } from "@/context/authcontext"
import { getAuth } from "@/utils/comman";
import toast from "react-hot-toast";
import Modal from 'react-bootstrap/Modal';
import { RETAILER_OCCUPATION, RETAILER_INDUSTRI, RETAILER_SOURCEOFINCOME, RETAILER_INCOMERANGE, RETAILER_NONEED_IND } from "@/utils/constants"
const RetailerForm = (props) => {
    const { setIsLogout, authData, setAuthData } = useContext(ContextData)
    const [retailData, setRetailData] = useState({
        occupation: "",
        industry: "",
        otherIndustry: "",
        sourceOfFund: "",
        incomeRange: "",
        pep: false,
        agree: false,
    });
    const [formLoader, setFormLoader] = useState(false);
    const occupations = RETAILER_OCCUPATION
    const industries = RETAILER_INDUSTRI
    const sourcesOfFund = RETAILER_SOURCEOFINCOME
    const incomeRanges = RETAILER_INCOMERANGE
    const occ_noneed_ind = RETAILER_NONEED_IND
    const handleChange = (field, value) => {
        setRetailData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };
    const [showMdl, setShowMdl] = useState(false)
    useEffect(() => {
        if (authData?.email) {
            if (authData?.kycStatus == 1 && (!authData?.amlData || authData?.amlData?.status != 1)) {
                handleRetailModel(1)
                if (authData?.amlData) {
                    console.log({ "authData": authData })
                    let rdata = {
                        occupation: authData?.amlData?.occupation || "",
                        industry: authData?.amlData?.industry || "",
                        otherIndustry: authData?.amlData?.otherIndustry || "",
                        sourceOfFund: authData?.amlData?.sourceOfFund || "",
                        incomeRange: authData?.amlData?.incomeRange || "",
                        pep: authData?.amlData?.pep == 1 ? true : false,
                        agree: false,
                        status: authData?.amlData?.status >= 0 ? authData?.amlData?.status : -1
                    }
                    if (authData?.amlData?.status == 2) {
                        rdata.rejectReason = authData?.amlData?.rejectReason
                    }
                    setRetailData({ ...rdata })
                }
            }
        }

    }, [authData])
    useEffect(() => {
        console.log({ "updret": retailData })
    }, [retailData])
    const handleSubmit = async () => {
        try {
            if (!retailData.occupation) {
                toast.error("Please select Occupation");
                return false;
            }
            if (occ_noneed_ind.includes(retailData.occupation) && !retailData.industry) {
                toast.error("Please select Industry / Nature of Work");
                return false;
            }
            if (retailData.industry === "Other Industry or Services" && !retailData.otherIndustry) {
                toast.error("Please enter your Other Industry");
                return false;
            }

            if (!retailData.sourceOfFund) {
                toast.error("Please select Source of Fund");
                return false;
            }

            if (!retailData.incomeRange) {
                toast.error("Please select Income Range");
                return false;
            }
            if (!retailData.agree) {
                toast.error("You must agree to the declaration");
                return false;
            }
            setFormLoader(true)
            let authTkn = getAuth()
            let response = await fetch(process.env.API_URL + "add-retail-details", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authentication": "Bearer " + authTkn
                },
                body: JSON.stringify({
                    occupation: retailData.occupation,
                    industry: retailData.industry,
                    sourceOfFund: retailData.sourceOfFund,
                    incomeRange: retailData.incomeRange,
                    otherIndustry: retailData.otherIndustry,
                    pep: retailData.pep
                })
            });

            if (response.status === 200) {
                response = await response.json();
                toast.success(response.message)
                setAuthData({ ...authData, userRole: 1, amlData: { ...retailData, status: 1 } })
                setShowMdl(false)
            } else {
                response = await response.json();
                if (response.message === "Unauthorized") {
                    setIsLogout(true);
                } else {
                    toast.error(response.message)
                }
            }
        } catch (e) {
            console.error("API Error:", e);
        } finally {
            setFormLoader(false);
        }
    };

    const handleRetailModel = (type) => {
        setShowMdl(type == 0 ? false : true)
        setFormLoader(false)
    }


    return <>
        {props.showBtn ?
            <button type="button" className="btn btn-common" onClick={() => setShowMdl(true)}>
                {authData?.amlData?.status < 0 ? "Add AML Details" : "Update AML Details"}
            </button>
            : ''}

        <Modal show={showMdl} centered>
            <Modal.Header>
                <div>
                    <h5 className="mb-0">AML Data</h5>
                </div>
            </Modal.Header>
            <Modal.Body>
                <div className="form-group mb-3">
                    <label className="mb-1 w-100">Occupation</label>
                    <select
                        value={retailData.occupation}
                        onChange={(e) => handleChange("occupation", e.target.value)}
                        className="form-control"
                    >
                        <option value="">Select Occupation</option>
                        {occupations.map((occ) => (
                            <option key={occ} value={occ}>
                                {occ}
                            </option>
                        ))}
                    </select>
                </div>
                {occ_noneed_ind.includes(retailData.occupation) ?
                    <div className="form-group mb-3">
                        <label className="mb-1 w-100">Title Industry / Nature Of Work</label>
                        <select
                            value={retailData.industry}
                            onChange={(e) => handleChange("industry", e.target.value)}
                            className="form-control"
                        >
                            <option value="">Select Industry</option>
                            {industries.map((ind) => (
                                <option key={ind} value={ind}>
                                    {ind}
                                </option>
                            ))}
                        </select>
                        {retailData.industry === "Other Industry or Services" && (
                            <input
                                type="text"
                                placeholder="Enter other industry"
                                value={retailData.otherIndustry}
                                onChange={(e) => handleChange("otherIndustry", e.target.value)}
                                className="form-control mt-2"
                            />
                        )}
                    </div> : ''}

                <div className="form-group mb-3">
                    <label className="mb-1 w-100">Source of Fund</label>
                    <select className="form-control" value={retailData.sourceOfFund}
                        onChange={(e) => handleChange("sourceOfFund", e.target.value)}>
                        <option value="">Select Source</option>
                        {sourcesOfFund.map((src) => (
                            <option key={src} value={src}>
                                {src}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="form-group mb-3">
                    <label className="mb-1 w-100">Income Range</label>
                    <select className="form-control" value={retailData.incomeRange}
                        onChange={(e) => handleChange("incomeRange", e.target.value)}>
                        <option value="">Select Range</option>
                        {incomeRanges.map((inc) => (
                            <option key={inc} value={inc}>
                                {inc}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="form-group mb-3">
                    <label className="mb-1 w-100">PEP (Politically Exposed Person)</label>
                    <div className="d-flex align-content-center gap-3 mt-2">
                        <label className="d-flex align-content-center gap-1 cursor-pointer">
                            <input
                                type="radio"
                                name="pep"
                                value="yes"
                                checked={retailData.pep === true}
                                onChange={() => setRetailData({ ...retailData, pep: true })}
                                className="h-4 w-4 accent-blue-600"
                            />
                            <span className="text-gray-700 font-medium">Yes</span>
                        </label>

                        <label className="d-flex align-content-center gap-1 cursor-pointer">
                            <input
                                type="radio"
                                name="pep"
                                value="no"
                                checked={retailData.pep === false}
                                onChange={() => setRetailData({ ...retailData, pep: false })}
                                className="h-4 w-4 accent-blue-600"
                            />
                            <span className="text-gray-700 font-medium">No</span>
                        </label>
                    </div>
                </div>
                <div className="form-group">
                    <div className="form-check custom-checkbox mb-3 checkbox-info">
                        <input type="checkbox" checked={retailData.agree ? true : false} onChange={(e) => handleChange("agree", e.target.checked)} className="form-check-input" id="customCheckBox3" required />
                        <label className="form-check-label cursor-pointer" for="customCheckBox3">I hereby confirm the above information.</label>
                    </div>
                </div>
            </Modal.Body>
            <Modal.Footer className="justify-content-center">
                {[0, 2].includes(retailData?.status) && props.showBtn ?
                    <button className="btn btn-dark light btn-sm" onClick={() => !formLoader ? handleRetailModel(0) : ''}>
                        Cancel
                    </button> : ''}
                <button className="btn btn-success btn-sm" onClick={() => handleSubmit()} disabled={formLoader}>
                    <i className={(formLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Submit
                </button>
            </Modal.Footer>
        </Modal>
    </>
}
export default RetailerForm