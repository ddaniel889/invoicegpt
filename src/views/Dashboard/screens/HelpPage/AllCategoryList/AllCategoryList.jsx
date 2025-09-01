import React from "react";
import FirstSteeps from "../FirstSteeps/FirstSteeps";
import YourAccount from "../YourAccount/YourAccount";
import Table from "../Table/Table";
import DocumentManagement from "../DocumentManagement/DocumentManagement";
import ContactManagement from "../ContactManagement/ContactManagement";
import AssetManagement from "../AssetManagement/AssetManagement";
import Transactions from "../Transactions/Transactions";
import ControlPanel from "../ControlPanel/ControlPanel";
import Security from "../Security/Security";
import Subscription from "../Subscription/Subscription";
import { validate } from "uuid";

const AllCategoryList = React.forwardRef(({ setSelectedCategory = () => {} }, ref) => {
    return (
    <div 
    >
      <div>
        <FirstSteeps setSelectedCategory={setSelectedCategory}  removeIds={true}/>
        <YourAccount setSelectedCategory={setSelectedCategory}  removeIds={true}/>
        <DocumentManagement setSelectedCategory={setSelectedCategory}  removeIds={true}/>
        <ContactManagement setSelectedCategory={setSelectedCategory}  removeIds={true}/>
        <AssetManagement setSelectedCategory={setSelectedCategory}  removeIds={true}/>
        <Transactions setSelectedCategory={setSelectedCategory}  removeIds={true}/>
        <ControlPanel setSelectedCategory={setSelectedCategory}  removeIds={true}/>
        <Security setSelectedCategory={setSelectedCategory}  removeIds={true}/>
        <Subscription setSelectedCategory={setSelectedCategory}  removeIds={true}/>
        <Table setSelectedCategory={setSelectedCategory}  removeIds={true}/>
      </div>
    </div>
  );
});

export default AllCategoryList;


