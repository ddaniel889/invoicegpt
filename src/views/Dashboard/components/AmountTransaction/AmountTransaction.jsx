import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {getAllDocsByContact } from "../../../../actions/docs";

const AmountTransaction = ({ row }) => {
  const dispatch = useDispatch();
  const [detail, setDetail] = useState(null);
  
  useEffect(() => {
      const fetchData = async () => {
          const result = await dispatch(getAllDocsByContact({contactId:row._id}));
          console.log('esto es row en amountTransactions', row._id)
      console.log('esto es amount Transactions', result.payload?.total)
      if (result?.payload) {
        setDetail(result.payload.total);
      }
    };

    if (row._id) {
      fetchData();
    }
  }, [dispatch, row._id]);

  return (
    <div>
      {detail ? <span>{detail}</span> : <span>0</span>} 
    </div>
  );
};

export default AmountTransaction;
