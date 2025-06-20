import React from "react";
import styles from './ContactAssetNavigation.module.css'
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
import { ReactComponent as EyePassword } from "../../../assets/eyePassword.svg";
import { ReactComponent as GrabIcon } from "../../../assets/grabIcon.svg";
import { ReactComponent as EyePasswordSlash } from "../../../assets/eyePasswordSlash.svg";
const SortableItem = ({ parameter, index, showEyes, showButtonAdd, setShowEyes, setShowButtonAdd, setShowEye, showEye, handleHidden, addParameterColumn }) => {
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
  
    return (
      <li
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
         <div className={styles.infoParameterItem}>
         <GrabIcon
          ref={setActivatorNodeRef}
          {...listeners}
          {...attributes}
          style={{ cursor: "grab", margin: "0 10px",outline:"none" }}
        />
        
        {parameter.name}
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
  
     
  
        {showButtonAdd === index &&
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