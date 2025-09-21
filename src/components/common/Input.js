import React, { useState } from "react"

const Input = ({ value, type, placeholder, label, name, parentDivCss = "", onChange = () => { }, required = false }) => {
    // console.log("input render....");
    return (
        <div className={`input_container ${parentDivCss}`}>
            <span className="input_label_pos">{label}{required && <span className="required-star"> * </span>}</span>
            <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder} />
        </div>
    )
}

const PasswordInput = ({ value, placeholder, label, parentDivCss = "", name, onChange = () => { }, required = false }) => {
    const [showPassword, setShowPassword] = useState(false);
    // console.log("password input render....");
    return (
        <div className={`input_container ${parentDivCss}`}>
            <span className="input_label_pos">{label}{required && <span className="required-star"> * </span>}</span>
            <div className="d-flex ">
                <input type={showPassword ? "text" : "password"} value={value} name={name} onChange={onChange} placeholder={placeholder} autoComplete="current-password" />
                <div className="input_field_right_icon" onClick={() => setShowPassword(prev => !prev)}>
                    <i className={`bi  fs-4 ${showPassword ? "bi-eye-fill" : "bi-eye-slash-fill"}`}></i>
                </div>
            </div>
        </div>
    )
}

const TextArea = ({ type, placeholder, label, parentDivCss = "", onChange = () => { }, required = false }) => {
    return (
        <div className={`input_container ${parentDivCss}`}>
            <span className="input_label_pos">{label}{required && <span className="required-star"> * </span>}</span>
            <textarea rows={3} onChange={onChange} placeholder={placeholder} />
        </div>
    )
}

// const TimeInput = ({ options, label, name = "", value = "", onChange = () => { }, parentDivCss, required = false }) => {
//     // console.log(value)
//     const handleChange = (val) => {
//         console.log(val);
//         // onChange(selectedOption.value)
//     };

//     return (
//         <div className={`input_container px-1 ${parentDivCss}`}>
//             <span className="input_label_pos">{label}{required && <span className="required-star"> * </span>}</span>
//             {/* <Select value={value} options={options} className={""} name={name} onChange={handleChange} styles={customStyles} /> */}
//             <TimePicker
//                 onChange={handleChange}
//                 value={value}
//                 format="hh:mm a" // ensures AM/PM
//             />
//         </div>
//     )
// }

const MemoizedInput = React.memo(Input)
export { PasswordInput, MemoizedInput as Input, TextArea }