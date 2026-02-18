import { useEffect } from "react";
import { useState } from "react";

function ComplaintList() {

    const [data, setData] = useState()

    async function getAllData() {
        try {
            const res = await fetch("http://localhost:3000/get_data")
            const allData = await res.json();
            console.log(allData.allComplaints);
            setData(allData.allComplaints)
        } catch (error) {
            console.log("the problem is in post password", error);
        }
    }

    useEffect(()=>{
        getAllData()
    }, [])


    return (
        <div>
            <h2>comliant list</h2>
            <button>food</button>
            <button>residence</button>
            <button>reaching</button>
            <button>command</button>
            {data.map((key)=>{
                return (
                    <div key={key}>
                        category:{key.category}
                        message:{key.message}
                    </div>
                )
            })}
        </div>
    )
}

export default ComplaintList

// import React, { useEffect, useState } from 'react'
// import { getAllComplaints } from '../api/complaintsApi';

// function AdminComplaintsPage() {
//     const [complaints, setComplaints] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");
//     const [filter, setFilter] = useState("all");

//      useEffect(() => {
//     const fetchComplaints = async () => {
//       setLoading(true);
//       setError("");
//       try {
//         const token = localStorage.getItem("admintoken");
//         const res = await getAllComplaints(token);
//         setComplaints(res.data);
//       } catch (err) {
//         setError("שגיאה בטעינת התלונות");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchComplaints();
//   }, []);

//     const filteredComplaints =
//     filter === "all"
//       ? complaints
//       : complaints.filter((c) => c.category === filter);
        
//          const formatDate = (dateStr) => {
//             const date = new Date(dateStr);
//             return date.toLocaleString("he-IL", {
//                 dateStyle: "short",
//                 timeStyle: "short",
//             });
//         };


//   return (
//      <div className="admin-complaints-page">
//       <h1>כל התלונות</h1>

//       {error && <div className="error-message">{error}</div>}
//       {loading ? (
//         <p>טוען...</p>
//       ) : (
//         <>

//           <table className="complaints-table">
//             <thead>
//               <tr>
//                 <th>קטגוריה</th>
//                 <th>תוכן</th>
//                 <th>נוצר ב־</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredComplaints.map((c) => (
//                 <tr key={c._id}>
//                   <td>{c.category}</td>
//                   <td>{c.content}</td>
//                   <td>{formatDate(c.createdAt)}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </>
//       )}
//       1234
//     </div>
//   )
// }

// export async function getAllComplaints(token){
//   console.log('kcmsaopcijpodsa');
  
//   return await axios.get("http://localhost:8080/api/complaints", {
//     headers: { authorization: ` ${token}` }
//   });
// };
