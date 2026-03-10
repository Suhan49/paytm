import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Appbar = ({ firstName }) => {

    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <div className="shadow h-14 flex justify-between px-4">

            <div className="flex flex-col justify-center">
                PayTM App
            </div>

            <div className="flex items-center relative">

                <div className="mr-4">
                    Hello {firstName}
                </div>

                {/* Profile Icon */}
                <div
                    onClick={() => setOpen(!open)}
                    className="rounded-full h-12 w-12 bg-slate-200 flex justify-center items-center text-xl cursor-pointer"
                >
                    {firstName ? firstName[0].toUpperCase() : ""}
                </div>

                {/* Dropdown Menu */}
                {open && (
                    <div className="absolute right-0 top-14 bg-white shadow-lg rounded w-40">

                        <button
                            onClick={() => navigate("/update")}
                            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                        >
                            Update Profile
                        </button>

                        <button
                            onClick={() => {
                                localStorage.clear();
                                navigate("/signin");
                            }}
                            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                        >
                            Logout
                        </button>

                    </div>
                )}

            </div>

        </div>
    );
};


// export const Appbar = () => {
//     return <div className="shadow h-14 flex justify-between">
//         <div className="flex flex-col justify-center h-full ml-4">
//             PayTM App
//         </div>
//         <div className="flex">
//             <div className="flex flex-col justify-center h-full mr-4">
//                 Hello
//             </div>
//             <div className="rounded-full h-12 w-12 bg-slate-200 flex justify-center mt-1 mr-2">
//                 <div className="flex flex-col justify-center h-full text-xl">
//                     U
//                 </div>
//             </div>
//         </div>
//     </div>
// }

// export const Appbar = ({ username }) => {

//     const firstLetter = username ? username[0].toUpperCase() : "";

//     return (
//         <div className="shadow h-14 flex justify-between">

//             <div className="flex flex-col justify-center h-full ml-4">
//                 PayTM App
//             </div>

//             <div className="flex">

//                 <div className="flex flex-col justify-center h-full mr-4">
//                     Hello {username}
//                 </div>

//                 <div className="rounded-full h-12 w-12 bg-slate-200 flex justify-center mt-1 mr-2">
//                     <div className="flex flex-col justify-center h-full text-xl">
//                         {firstLetter}
//                     </div>
//                 </div>

//             </div>

//         </div>
//     )
// }