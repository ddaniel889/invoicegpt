import React, { useEffect, useRef, useState } from "react";
import {
  DndContext,
  useSensor,
  useSensors,
  PointerSensor,
  closestCenter,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import styles from "../CreateParameterPopup.module.css";
import { v4 as uuidv4 } from "uuid";
import LabelParameters from "../LabelParameters";
import Button from "../../Button/Button"; // Asegúrate de que esté importado
import { useTranslation } from "react-i18next";
import { CSS } from "@dnd-kit/utilities";
import { ReactComponent as PencilEdit } from "../../../assets/pencilEdit.svg";
import { ReactComponent as WhiteXCloseIcon } from "../../../assets/WhiteXCloseIcon.svg";
import { ReactComponent as GrabIcon } from "../../../assets/grabIcon.svg";
import DeleteButton from "../../DeleteButton/DeleteButton";

const ColorList = ({
  parameterData,
  setParameterData,
  handleChange,
  editingInput,
  setEditingInput,
}) => {
  const [t] = useTranslation("Contacts");
  const [editingColorId, setEditingColorId] = useState(null);

  const [editing, setEditing] = useState(null);
  const colors = parameterData.colors || [];
  const sensors = useSensors(useSensor(PointerSensor));

  const handleAddColor = () => {
    const newColor = {
      id: uuidv4(),
      name: "",
      color: "#000000",
    };

    setParameterData((prev) => ({
      ...prev,
      colors: [...(prev.colors || []), newColor],
    }));
  };

  const handleDragEnd = ({ active, over }) => {
    if (active.id !== over?.id) {
      const oldIndex = colors.findIndex((c) => c.id === active.id);
      const newIndex = colors.findIndex((c) => c.id === over.id);

      const reordered = arrayMove(colors, oldIndex, newIndex);

      setParameterData((prev) => ({
        ...prev,
        colors: reordered,
      }));
    }
  };

  const handleDelete = (id) => {
    setParameterData((prev) => ({
      ...prev,
      colors: prev.colors.filter((c) => c.id !== id),
    }));
  };

  const handleColorChange = (id, newColor) => {
    setParameterData((prev) => ({
      ...prev,
      colors: prev.colors.map((c) =>
        c.id === id ? { ...c, color: newColor } : c
      ),
    }));
  };

  const handleNameChange = (id, newName) => {
    setParameterData((prev) => ({
      ...prev,
      colors: prev.colors.map((c) =>
        c.id === id ? { ...c, name: newName } : c
      ),
    }));
  };

  return (
    <div>
      <LabelParameters
        text="colors"
        editingInput={editingInput}
        setEditingInput={setEditingInput}
        checkEditingValidation={false}
      >
        <Button action={handleAddColor} type="white" headerStyle={{borderRadius:"999px"}}>{t("addColor")}</Button>
      </LabelParameters>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={colors.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          {colors.map((color, index) => (
            <SortableColorItem
              key={color.id}
              color={color}
              onDelete={() => handleDelete(color.id)}
              onNameChange={(name) => handleNameChange(color.id, name)}
              onColorChange={(colorValue) =>
                handleColorChange(color.id, colorValue)
              }
              isEditing={editingColorId === color.id}
              onEditColor={() => setEditingColorId(color.id)}
              onCloseEdit={() => setEditingColorId(null)}
              setEditing={setEditing}
              editing={editing}
              index={index}
            />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
};

const SortableColorItem = ({
  color,
  onDelete,
  onNameChange,
  onColorChange,
  isEditing,
  onEditColor,
  onCloseEdit,
  setEditing,
  editing,
  index,
}) => {
  const [t] = useTranslation("Contacts");

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: color.id });

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    transition,

    position: "relative",
  };

  const colorInputRef = useRef(null);
  const [tempColor, setTempColor] = useState(color.color);

  useEffect(() => {
    if (isEditing && colorInputRef.current) {
      setTempColor(color.color); // reiniciar color temporal

      // Esperamos un tick para asegurar que el input esté en el DOM y visible
      setTimeout(() => {
        colorInputRef.current.focus(); // da focus
        colorInputRef.current.click(); // abre selector de color
      }, 0);
    }
  }, [isEditing, color.color]);

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className={styles.ColorListItem}
    >
      <GrabIcon {...listeners} style={{ cursor: "grab" }} />
      {editing == color.id ? (
        <>
          <div
            onClick={onEditColor}
            style={{
              width: "24px",
              height: "24px",
              borderRadius: "50%",
              background: tempColor,
              cursor: "pointer",
              border: "1px solid #aaa",
            }}
          />

          {isEditing && (
            <>
              <input
                ref={colorInputRef}
                type="color"
                value={tempColor}
                onChange={(e) => setTempColor(e.target.value)}
                onBlur={() => {
                  onColorChange(tempColor);
                  onCloseEdit();
                }}
                style={{ position: "absolute", left: "0px", opacity: "0" }}
              />
            </>
          )}
          <input
            type="text"
            value={tempColor}
            onChange={(e) => setTempColor(e.target.value)}
            onBlur={() => {
              if (/^#[0-9A-Fa-f]{6}$/.test(tempColor)) {
                onColorChange(tempColor);
              }
            }}
            placeholder="#000000"
            style={{
              width: "130px",
            }}
          />

          <input
            type="text"
            value={color.name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Nombre del color"
            style={{ flex: 1 }}
          />
        </>
      ) : (
        <div>
          <div
            onClick={onEditColor}
            style={{
              width: "24px",
              height: "24px",
              borderRadius: "50%",
              background: color.color,
            }}
          />
          <p>{color.name || `${t("color")} ${index}`}</p>
        </div>
      )}
      <PencilEdit
        onClick={() => {
          setEditing(editing === color.id ? null : color.id);
        }}
      />

      <DeleteButton
        action={() => onDelete()}
        type={"black"}
        CustonIcon={WhiteXCloseIcon}
        customIconStyles={{
          height: "20px",
          minWidth: "20px",
          maxWidth: "20px",
          background: "#6E6E80",
        }}
      />
    </div>
  );
};

export default ColorList;
