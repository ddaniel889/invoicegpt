import React , {useState} from "react";
import styles from './ContactAssetNavigation.module.css'
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

import {
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {CSS} from '@dnd-kit/utilities';
import Button from "../../Button/Button";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import { ReactComponent as PencilForPopup } from "../../../assets/pencilForPopup.svg";
import { ReactComponent as EyePassword } from "../../../assets/eyePassword.svg";
import { ReactComponent as GrabIcon } from "../../../assets/grabIcon.svg";
import { ReactComponent as Icon1OfText } from "../../../assets/icon1OfText.svg";
import { ReactComponent as Icon2OfText } from "../../../assets/icon2OfText.svg";
import { ReactComponent as Icon3OfText } from "../../../assets/icon3OfText.svg";
import { ReactComponent as Icon4OfText } from "../../../assets/icon4OfText.svg";
import { ReactComponent as EyePasswordSlash } from "../../../assets/eyePasswordSlash.svg";
const SortableItem = ({ parameter, index, showEyes, showButtonAdd, setShowEyes, setShowButtonAdd, setShowEye, showEye, handleHidden, addParameterColumn, type}) => {
    const {
      attributes,
      listeners,
      setActivatorNodeRef,
      setNodeRef,
      transform,
      transition,
    } = useSortable({ id: parameter.id });
  
    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
    };

    // const [selectedOption, setSelectedOption] = useState("")
  
    return (
      <li className={type === "popup" && styles.displayList}
        ref={setNodeRef}
        style={style}
        onMouseEnter={() => {
          setShowEyes(index);
          setShowButtonAdd(index);
        }}
        onMouseLeave={() => {
          setShowEyes(null);
          setShowButtonAdd(null);
        }}
      >
             {/* Activator button for drag */}
         <div className={`${styles.infoParameterItem} ${parameter.id === "cat1" ? styles.lessCategoryContainer : type === "popup" ? styles.textAndDragContainer : ""}`}>
         <GrabIcon
          ref={setActivatorNodeRef}
          {...listeners}
          {...attributes}
          style={{ cursor: "grab", margin: "0 10px",outline:"none"}}
        />
        {parameter.id === "cat1" ?
        <div className={styles.lessCategory}>
        <FaChevronUp size={12} fill={"#8E8E93"}/>
        <span>{ parameter.name}</span>
       <PencilForPopup/>
        </div>
         //  <CustomDropdown 
    //   height="25px"
    //     options={[]}
    //     selectedOption={selectedOption}
    //     setSelectedOption={setSelectedOption}
    //     father={"sortableItem"}
    //     type={'sortableItem'}/> 
        : type === "popup" ? 

        <div className={styles.textContainer}>
          {parameter.id === "texto1" ? <Icon1OfText/>: 
          parameter.id === "texto2" ? <Icon2OfText/>:
          parameter.id === "texto3" ? <Icon3OfText/>: 
           <Icon4OfText/>}
          <div className={styles.text}>
           <span className={styles.span1}>Texto</span>
            <span className={styles.span2}>Valor</span>
          </div>

        </div>
   
        
        : parameter.name
    }
        
        
        
         </div>
        <span
          className={`${styles.icon} ${
            showEyes === index ? styles.visible : ""
          }`}
          onClick={() => setShowEye(!showEye)}
        >
          {parameter.hasOwnProperty("hidden") &&
            (parameter?.hidden ? (
              <EyePasswordSlash
                onClick={() => handleHidden(false, parameter)}
                className={styles.eye}
              />
            ) : (
              <EyePassword
                onClick={() => handleHidden(true, parameter)}
                className={styles.eye}
              />
            ))}
        </span>
  
     
  
        {parameter.id !== "cat1"  && showButtonAdd === index && 
          !parameter.hasOwnProperty("hidden") && (
            <div
            className={styles.addParameterColumn}
              onClick={() => addParameterColumn(parameter.name)}
              // headerStyle={{
              //   padding: "0px 4px 1px 4px",
              //   marginLeft: "10px",
              //   fontSize: "16px",
              // }}
            >
              +
            </div>
          )}
      </li>
    );
  };
  
  export default SortableItem