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

  const [localVariables, setLocalVariables] = useState([]);
  const [selectedIds, setSelectedIds] = useState(new Set());

  // Obtener variables desde la base de datos
  useEffect(() => {
    dispatch(getVariable({ type }));
  }, [dispatch, type]);

  // Guardar variables del backend en estado local
  useEffect(() => {
    const backendVars = Array.isArray(variables.data) ? variables.data : [];
    setShowVariables(backendVars);

    // Inicializar seleccionados
    const preSelected = backendVars.filter((v) => v.selected).map((v) => v._id);
    setSelectedIds(new Set(preSelected));
  }, [variables]);

  // Añadir nueva variable local
  const handleAddTax = () => {
    if (title.trim() === "") return;

    const newLocal = {
      _id: `local-${Date.now()}`, // ID temporal
      title,
      description,
      type,
      selected: false,
      isLocal: true,
    };

    setLocalVariables((prev) => [...prev, newLocal]);
    setTitle("");
    setDescription("");
  };

  // Seleccionar/deseleccionar una variable
  const toggleSelected = (id) => {
    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  // Eliminar una variable de la base de datos
  const handleDeleteVariable = async (variable) => {
    if (variable.isLocal) {
      // Eliminar del estado local
      setLocalVariables((prev) => prev.filter((v) => v._id !== variable._id));
      setSelectedIds((prev) => {
        const newSet = new Set(prev);
        newSet.delete(variable._id);
        return newSet;
      });
    } else {
      // Eliminar de la base de datos
      await dispatch(deleteVariable({ variableId: variable._id }));
      dispatch(getVariable({ type }));
    }
  };
  // Guardar todos los cambios (crear locales y actualizar selección)
  const handleSave = async () => {
    // Crear variables locales
    const createPromises = localVariables.map((v) =>
      dispatch(
        createVariable({
          variableData: {
            title: v.title,
            description: v.description,
            type: v.type,
            selected: selectedIds.has(v._id),
          },
        })
      )
    );

    // Actualizar las variables del backend
    const updatePromises = showVariables.map((v) => {
      const isSelected = selectedIds.has(v._id);
      if (v.selected !== isSelected) {
        return dispatch(
          updateSelectedVariable({
            variableId: v._id,
            selected: isSelected,
          })
        );
      }
      return null;
    });

    await Promise.all([...createPromises, ...updatePromises.filter(Boolean)]);
    dispatch(getVariable({ type }));
    setShowVariableModal(false);
  };

  // Combinar variables del backend y locales para mostrar
  const allVariables = [...showVariables, ...localVariables];

  return (
    <>
      <div
        className={styles.overlay}
        onClick={() => setShowVariableModal(false)}
      ></div>

      <div className={styles.variableModal} >
        <HeaderCard title={`Seleccionar ${type}`} setState={setShowVariableModal}>
          <Button type="white" action={() => setShowVariableModal(false)}>Cancel</Button>
          <Button action={handleSave}>Guardar</Button>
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
                Puedes adjuntar múltiples conceptos de documentos bajo esta categoría:
              </p>
            )}

            {allVariables.length >= 1 && (
              <div className={styles.variablesList}>
                {allVariables.map((variable) => (
                  <label key={variable._id} className={styles.variableItem}>
                    <div className={styles.leftSideVariableItem}>
                      <input
                        type="checkbox"
                        checked={selectedIds.has(variable._id)}
                        onChange={() => toggleSelected(variable._id)}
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
    </>
  );
};

export default VariableModal;
