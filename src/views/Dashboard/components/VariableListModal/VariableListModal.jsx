import React, { useEffect, useState } from "react";
import styles from "./VariableListModal.module.css";
import { useDispatch, useSelector } from "react-redux";
import { getVariable } from "../../../../actions/user";
import {ReactComponent as PlusIconGray} from '../../assets/plusIconGray.svg'
const VariableListModal = ({
  type,
  setShowVariableListModal,
  setShowVariableModal,
}) => {
  const dispatch = useDispatch();
  const [showVariables, setShowVariables] = useState([]);
  const variables = useSelector((state) => state.variables.variables);

  useEffect(() => {
    dispatch(getVariable({ type: type }));
  }, [dispatch]);

  useEffect(() => {
    if (Array.isArray(variables.data)) {
      // Filtra solo los elementos con selected === true
      const filteredVariables = variables.data.filter(
        (variable) => variable.selected
      );
      setShowVariables(filteredVariables);
    }
  }, [variables]);

  return (
    <div>
      <div
        className={styles.overlay}
        onClick={() => setShowVariableListModal(false)}
      ></div>
      <div className={styles.variableListModal}>
        {showVariables.length > 0 ? (
          <div className={styles.variablesList}>
            {showVariables.map((variable) => (
              <p key={variable._id} className={styles.variableItem}>
                {variable.title}
              </p>
            ))}
          </div>
        ) : (
          <p>No hay variables seleccionadas.</p>
        )}
        <div
          className={styles.newConcept}
          onClick={() => {
            setShowVariableListModal(false);
            setShowVariableModal(true);
          }}
        >
        <PlusIconGray/>  Nuevo Concepto
        </div>
      </div>
    </div>
  );
};

export default VariableListModal;
