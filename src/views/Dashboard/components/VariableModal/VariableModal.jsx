import React, { useEffect, useState } from "react";
import styles from "./VariableModal.module.css";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import { useDispatch, useSelector } from "react-redux";
import { ReactComponent as PlusIcon } from "../../assets/addBlack.svg";

import {
  createVariable,
  deleteVariable,
  getVariable,
  updateSelectedVariable,
} from "../../../../actions/user";
import DeleteButton from "../DeleteButton/DeleteButton";

const VariableModal = ({ setShowVariableModal, type }) => {
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const variables = useSelector((state) => state.variables.variables);
  const [showVariables, setShowVariables] = useState([]);

  useEffect(() => {
    dispatch(getVariable({ type: type }));
  }, [dispatch]);

  useEffect(() => {
    setShowVariables(Array.isArray(variables.data) ? variables.data : []);
  }, [variables]);

  const handleAddTax = async () => {
    if (title.trim() === "") return;

    const newTax = {
      title: title,
      description: description,
      type: type,
      selected: false,
    };

    await dispatch(createVariable({ variableData: newTax }));
    dispatch(getVariable({ type: type }));
    setTitle("");
    setDescription("");
  };

  const handleSelectChange = async (variable) => {
    const newSelectedValue =
      variable.selected === undefined ? true : !variable.selected;
    await dispatch(
      updateSelectedVariable({
        variableId: variable._id,
        selected: newSelectedValue,
      })
    );
    dispatch(getVariable({ type: type }));
  };

  const handleDeleteVariable = async (variable) => {
    await dispatch(
      deleteVariable({
        variableId: variable._id,
      })
    );
    dispatch(getVariable({ type: type }));
  };
  return (
    <div>
      <div
        className={styles.overlay}
        onClick={() => setShowVariableModal(false)}
      ></div>

      <div className={styles.variableModal}>
        <HeaderCard
          title={`Seleccionar ${type}`}
          setState={setShowVariableModal}
        >
          <Button type="white">Cancel</Button>
          <Button>Guardar</Button>
        </HeaderCard>

        <div className={styles.contentVariableModal}>
          <div className={styles.content}>
            <p>Nueva {type}</p>
            <input
              type="text"
              placeholder="Facturas, Acuerdos, Contratos, Evento de, Viaje a, Imágenes de .."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            {type === "concept" && (
              <input
                type="text"
                placeholder="Descripción"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            )}

            <Button
              type="white"
              action={handleAddTax}
              headerStyle={{ width: "fit-content", borderRadius: "999px" }}
            >
              <PlusIcon /> Nuevo Concepto
            </Button>
            {type === "concept" && (
              <p className={styles.multiConcept}>
                Puedes adjuntar múltiples conceptos de documentos bajo esta
                categoría:
              </p>
            )}
            {/* Renderizar las variables con un checkbox */}
            {showVariables.length >= 1 && (

                <div className={styles.variablesList}>
              {showVariables.map((variable) => (
                <label key={variable._id} className={styles.variableItem}>
                 <div className={styles.leftSideVariableItem}>
                 <input
                    type="checkbox"
                    checked={!!variable.selected}
                    onChange={() => handleSelectChange(variable)}
                  />
                  <div className={styles.infoVariable}>
                    <p>{variable.title}</p>
                    <span>{variable?.description}</span>
                  </div>
                 </div>
                  <DeleteButton action={() => handleDeleteVariable(variable)} />
                </label>
              ))}
            </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VariableModal;
