import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {getAllDocsByContact } from "../../../../actions/docs";

const AmountTransaction = ({ row }) => {
  // const dispatch = useDispatch();
  // const [detail, setDetail] = useState(null);
  
  // useEffect(() => {
  //     const fetchData = async () => {
  //         const result = await dispatch(getAllDocsByContact({contactId:row._id}));
  //     if (result?.payload) {
  //       setDetail(result.payload.total);
  //     }
  //   };

  //   if (row._id) {
  //     fetchData();
  //   }
  // }, [dispatch, row._id]);

  return (
    <div>
      {row?.totalDocs ? <span>{row?.totalDocs}</span> : <span>0</span>} 
    </div>
  );
};

export default AmountTransaction;
