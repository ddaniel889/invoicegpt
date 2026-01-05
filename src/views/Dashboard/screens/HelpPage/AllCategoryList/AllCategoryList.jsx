import { validate } from "uuid";
import React from "react";
import AssetManagement from "../AssetManagement/AssetManagement";
import ContactManagement from "../ContactManagement/ContactManagement";
import ControlPanel from "../ControlPanel/ControlPanel";
import DocumentManagement from "../DocumentManagement/DocumentManagement";
import FirstSteeps from "../FirstSteeps/FirstSteeps";
import Security from "../Security/Security";
import Subscription from "../Subscription/Subscription";
import Table from "../Table/Table";
import Transactions from "../Transactions/Transactions";
import YourAccount from "../YourAccount/YourAccount";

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


