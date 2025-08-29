import React, { useState } from "react";
import styles from "./ResponsesGrab.module.css";
import { useSortable } from "@dnd-kit/sortable";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { ReactComponent as GrabIcon } from "../../../../assets/grabIcon.svg";
import { ReactComponent as AddGreen } from "../../../../assets/addPlus.svg";
import { ReactComponent as PencilEdit } from "../../../../assets/pencilEdit.svg";
import { ReactComponent as BlackDeleteButton } from "../../../../assets/BlackDeleteButton.svg";
import { ReactComponent as ArrowDown } from "../../../../assets/arrowDownBold.svg";
import { ReactComponent as GrayClock } from "../../../../assets/GrayClock.svg";
import { CSS } from "@dnd-kit/utilities";

import { useTranslation } from "react-i18next";
import Button from "../../../Button/Button";
import DeleteButton from "../../../DeleteButton/DeleteButton";
import CustomDropdown from "../../../CustomDropdown/CustomDropdown";
import Actions from "./Actions";

// Función para generar IDs únicos
const generateId = () => `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// Función para migrar response de string a objeto
const migrateResponse = (response) => {
  if (typeof response === 'string') {
    return {
      id: generateId(),
      text: response
    };
  }
  if (response && typeof response === 'object' && !response.id) {
    return {
      ...response,
      id: generateId()
    };
  }
  return response;
};

// Función para migrar entry
const migrateEntry = (entry) => {
  if (!entry.id) {
    entry.id = generateId();
  }
  
  if (entry.responses && Array.isArray(entry.responses)) {
    entry.responses = entry.responses.map(migrateResponse);
  }
  
  return entry;
};

// Componente para ResponseItem con drag and drop
const DraggableResponseItem = ({ resp, respIdx, entryIndex, item, userData, setUserData, editing, t }) => {
  // Migrar response si es necesario
  const migratedResp = migrateResponse(resp);
  const [showDetails, setShowDetails] = useState(false);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: migratedResp.id,
    data: {
      type: 'response',
      itemId: item.id,
      entryIndex: entryIndex,
      responseIndex: respIdx
    }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    // opacity: isDragging ? 0.5 : 1,
  };

  const handleChangeResponse = (id, entryIndex, responseIndex, value, field) => {
    const updated = [...userData.scheduledResponses];
    const index = updated.findIndex((item) => item.id === id);
    if (index === -1) return;

    updated[index].entries[entryIndex].responses[responseIndex][field] = value;

    setUserData((prev) => ({
      ...prev,
      scheduledResponses: updated,
    }));
  };

  const handleToggleDetails = () => {
    if (!showDetails) {
      // Al abrir, crear el array de acciones si no existe
      const updated = [...userData.scheduledResponses];
      const index = updated.findIndex((scheduledItem) => scheduledItem.id === item.id);
      if (index !== -1) {
        if (!updated[index].entries[entryIndex].responses[respIdx].actions) {
          updated[index].entries[entryIndex].responses[respIdx].actions = [
            {
              id: generateId(),
              type: 'newChat',
              action: '',
              code: '',
              text: migratedResp.text
            }
          ];
          
          setUserData((prev) => ({
            ...prev,
            scheduledResponses: updated,
          }));
        }
      }
    }
    setShowDetails(!showDetails);
  };

  const handleAddAction = () => {
    const updated = [...userData.scheduledResponses];
    const index = updated.findIndex((scheduledItem) => scheduledItem.id === item.id);
    if (index !== -1) {
      if (!updated[index].entries[entryIndex].responses[respIdx].actions) {
        updated[index].entries[entryIndex].responses[respIdx].actions = [];
      }
      
      updated[index].entries[entryIndex].responses[respIdx].actions.push({
        id: generateId(),
        type: 'newChat',
        action: '',
        code: '',
        text: migratedResp.text
      });
      
      setUserData((prev) => ({
        ...prev,
        scheduledResponses: updated,
      }));
    }
  };

  const handleRemoveAction = (actionId) => {
    const updated = [...userData.scheduledResponses];
    const index = updated.findIndex((scheduledItem) => scheduledItem.id === item.id);
    if (index !== -1) {
      const actionIndex = updated[index].entries[entryIndex].responses[respIdx].actions.findIndex(
        action => action.id === actionId
      );
      if (actionIndex !== -1) {
        updated[index].entries[entryIndex].responses[respIdx].actions.splice(actionIndex, 1);
        
        setUserData((prev) => ({
          ...prev,
          scheduledResponses: updated,
        }));
      }
    }
  };

  const handleUpdateAction = (actionId, newValue, field) => {
    const updated = [...userData.scheduledResponses];
    const index = updated.findIndex((scheduledItem) => scheduledItem.id === item.id);
    if (index !== -1) {
      const actionIndex = updated[index].entries[entryIndex].responses[respIdx].actions.findIndex(
        action => action.id === actionId
      );
      if (actionIndex !== -1) {
        updated[index].entries[entryIndex].responses[respIdx].actions[actionIndex][field] = newValue;
        
        setUserData((prev) => ({
          ...prev,
          scheduledResponses: updated,
        }));
      }
    }
  };
console.log('migratedResp',migratedResp)
  return (
    <>
      <div 
        key={migratedResp.id} 
        className={styles.responseItem}
        ref={setNodeRef}
        style={style}
        data-dragging={isDragging}
      >
        <button {...attributes} {...listeners} className={styles.grabIcon}>
          <GrabIcon className={styles.icon} />
        </button>
        <input
          type="text"
          placeholder={t("botAnswerAbout")}
          disabled={!editing}
          value={migratedResp.text}
          onChange={(e) =>
            handleChangeResponse(item.id, entryIndex, respIdx, e.target.value, 'text')
          }
        />
        <BlackDeleteButton
          className={styles.deleteButtonBlack}
          onClick={() => {
            const updated = [...userData.scheduledResponses];
            const index = updated.findIndex((el) => el.id === item.id);
            if (index !== -1) {
              updated[index].entries[entryIndex].responses.splice(respIdx, 1);
              setUserData({ ...userData, scheduledResponses: updated });
            }
          }}
        />
        <Button
          action={handleAddAction}
          headerStyle={{ borderRadius: '999px', padding: '4px' }}
        >
          <AddGreen style={{fill:"white",color:"white"}} />
        </Button>
      </div>
      
      {/* Div expandible con textos */}
      {migratedResp.actions && migratedResp.actions.length > 0 && (
        <div>
          {migratedResp.actions && migratedResp.actions.map((action, actionIndex) => (
            <div key={action.id} style={{ marginBottom: '16px', position: 'relative' }}>
              <Actions 
                response={action}
                onUpdateResponse={(newValue, field) => handleUpdateAction(action.id, newValue, field)}
              />
              <Button
                action={() => handleRemoveAction(action.id)}
                headerStyle={{ 
                  position: 'absolute', 
                  top: '8px', 
                  right: '8px', 
                  borderRadius: '50%', 
                  padding: '4px',
                  backgroundColor: '#ff4444',
                  color: 'white',
                  border: 'none'
                }}
              >
                ×
              </Button>
            </div>
          ))}
          
          {/* <Button
            action={handleAddAction}
            headerStyle={{ 
              width: '100%', 
              marginTop: '8px',
              borderRadius: '4px',
              padding: '8px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none'
            }}
          >
            + Agregar Acción
          </Button> */}
        </div>
      )}
    </>
  );
};

// Componente para Entry con drag and drop
const DraggableEntry = ({ entry, entryIndex, item, userData, setUserData, editing, t, onDragEndResponses }) => {
  // Migrar entry si es necesario
  const migratedEntry = migrateEntry(entry);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: migratedEntry.id,
    data: {
      type: 'entry',
      itemId: item.id,
      entryIndex: entryIndex
    }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    // opacity: isDragging ? 0.5 : 1,
  };

  const handleChangeQuestion = (id, entryIndex, value) => {
    const updated = [...userData.scheduledResponses];
    const index = updated.findIndex((item) => item.id === id);
    if (index === -1) return;

    updated[index].entries[entryIndex].question = value;

    setUserData((prev) => ({
      ...prev,
      scheduledResponses: updated,
    }));
  };

  const handleRemoveEntry = (id, entryIndex) => {
    const updated = [...userData.scheduledResponses];
    const index = updated.findIndex((item) => item.id === id);
    if (index === -1) return;

    updated[index].entries.splice(entryIndex, 1);

    setUserData((prev) => ({
      ...prev,
      scheduledResponses: updated,
    }));
  };

  const handleAddAnswer = (id, entryIndex) => {
    const updated = [...userData.scheduledResponses];
    const index = updated.findIndex((item) => item.id === id);
    if (index === -1) return;

    if (!updated[index].entries || !updated[index].entries[entryIndex]) return;

    // Agregar ID único a la nueva respuesta
    updated[index].entries[entryIndex].responses.push({
      id: generateId(),
      text: ""
    });

    setUserData((prev) => ({
      ...prev,
      scheduledResponses: updated,
    }));
  };

  return (
    <div 
      key={migratedEntry.id} 
      className={styles.questionGroup}
      ref={setNodeRef}
      style={style}
      data-dragging={isDragging}
    >
      <div className={styles.EntryContainer}>
        <button {...attributes} {...listeners} className={styles.grabIcon}>
          <GrabIcon className={styles.icon} />
        </button>
        <textarea
          type="text"
          placeholder={t("whenUserAsks")}
          disabled={!editing}
          value={migratedEntry.question}
          onChange={(e) => handleChangeQuestion(item.id, entryIndex, e.target.value)}
        />
        <DeleteButton
          action={() => handleRemoveEntry(item.id, entryIndex)}
        />
        <Button
          action={() => handleAddAnswer(item.id, entryIndex)}
        >
          <AddGreen style={{fill:"white",color:"white"}} />
        </Button>
      </div>
      
      {/* Contexto de drag and drop para responses */}
      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={(event) => onDragEndResponses(event, entryIndex)}
      >
        <SortableContext
          items={migratedEntry.responses.map((resp) => resp.id)}
          strategy={verticalListSortingStrategy}
        >
          {migratedEntry.responses.map((resp, respIdx) => (
            <DraggableResponseItem
              key={resp.id}
              resp={resp}
              respIdx={respIdx}
              entryIndex={entryIndex}
              item={item}
              userData={userData}
              setUserData={setUserData}
              editing={editing}
              t={t}
            />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
};

const ResponsesGrab = ({ item, setUserData, userData, index, onDragEndEntries, onDragEndResponses }) => {
  const [t] = useTranslation("ChatView");
  const [showResponses, setShowResponses] = useState(true);
  const [editing, setEditing] = useState(false);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({
      id: item.id,
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    // opacity: isDragging ? 0.5 : 1,
  };

  const handleAddNewEntry = (id) => {
    const updated = [...userData.scheduledResponses];
    const index = updated.findIndex((item) => item.id === id);
    if (index === -1) return;

    if (!updated[index].entries) {
      updated[index].entries = [];
    }

    updated[index].entries.push({
      id: generateId(),
      question: "",
      responses: [{
        id: generateId(),
        text: ""
      }],
    });

    setUserData((prev) => ({
      ...prev,
      scheduledResponses: updated,
    }));
  };

  const handleRemoveScheduledResponse = (idToRemove) => {
    setUserData((prev) => ({
      ...prev,
      scheduledResponses: prev.scheduledResponses.filter(
        (item) => item.id !== idToRemove
      ),
    }));
  };

  // Migrar entries si es necesario
  const migratedEntries = item?.entries?.map(migrateEntry) || [];

  return (
    <div
      key={item.id}
      className={styles.scheduledItem}
      ref={setNodeRef}
      style={style}
      data-dragging={isDragging}
    >
      <div className={styles.responseheader}>
        <div className={styles.responseInfo}>
          <button {...attributes} {...listeners} className={styles.grabIcon}>
            <GrabIcon className={styles.icon} />
          </button>
          <ArrowDown onClick={() => setShowResponses((prev) => !prev)} className={`${showResponses ? styles.rotatedArrow : ""} ${styles.ArrowDown}`} />
          <input
            type="text"
            placeholder={item.title || `${t("scheduledResponse")} ${index + 1}`}
            disabled={!editing}
            value={item.title}
            className={styles.inputTitle}
            onChange={(e) => {
              const updated = [...userData.scheduledResponses];
              const idx = updated.findIndex((el) => el.id === item.id);
              if (idx !== -1) {
                updated[idx].title = e.target.value;
                setUserData((prev) => ({
                  ...prev,
                  scheduledResponses: updated,
                }));
              }
            }}
          />
          <PencilEdit onClick={() => setEditing((prev) => !prev)} style={{ cursor: "pointer" }} />
        </div>

        <div className={styles.optionsResponsesGrab}>
          <Button
            type="border"
            action={() => {
              const updated = [...userData.scheduledResponses];
              const idx = updated.findIndex((el) => el.id === item.id);
              if (idx !== -1) {
                updated[idx].selected = !updated[idx].selected;
                setUserData((prev) => ({
                  ...prev,
                  scheduledResponses: updated,
                }));
              }
            }}
            headerStyle={{ padding: "4px" }}
          > <GrayClock height={'15'} width={'15'} />
            {item.selected && (
              <CustomDropdown
                customStylesOptions={{
                  overflow: "scroll",
                  height: "100px",
                }}
                generalStyleFilterSort={{
                  padding: "4px 0px",
                }}

                height="20px"
                placeholder={(
                  <>
                    {t('frequencyMessage')}</>
                )}
                options={[
                  t("30Min"),
                  t("1H"),
                  t("6H"),
                  t("12H"),
                  t("1Day"),
                  t("random"),
                ]}
                customStyles={styles.noPadding}
                selectedOption={item?.frequency}
                setSelectedOption={(option) => {
                  const updated = [...userData.scheduledResponses];
                  const idx = updated.findIndex((el) => el.id === item.id);
                  if (idx !== -1) {
                    updated[idx].frequency = option;
                    setUserData((prev) => ({
                      ...prev,
                      scheduledResponses: updated,
                    }));
                  }
                }}
              />
            )}
            <label
              className={styles.toggleSwitch}
            >
              <input
                type="checkbox"
                checked={item.selected}
                disabled={!editing}
                onChange={() => {
                  const updated = [...userData.scheduledResponses];
                  const idx = updated.findIndex((el) => el.id === item.id);
                  if (idx !== -1) {
                    updated[idx].selected = !updated[idx].selected;
                    setUserData((prev) => ({
                      ...prev,
                      scheduledResponses: updated,
                    }));
                  }
                }}
              />
              <span className={styles.slider}></span>
            </label>
          </Button>
          <Button headerStyle={{borderRadius:'999px'}} action={() => handleAddNewEntry(item.id)}>
                <AddGreen style={{fill:"white",color:"white"}}/>
              </Button>
          <DeleteButton action={() => handleRemoveScheduledResponse(item.id)} />
        </div>
      </div>

      <div className={styles.responsesBlock}>
        {migratedEntries.length === 0 && (
          <Button  action={() => handleAddNewEntry(item.id)}>
            <AddGreen style={{fill:"white",color:"white"}}/>
            a
          </Button>
        )}
        
        {/* Contexto de drag and drop para entries */}
        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={onDragEndEntries}
        >
          <SortableContext
            items={migratedEntries.map((entry) => entry.id)}
            strategy={verticalListSortingStrategy}
          >
            {migratedEntries.map((entry, entryIndex) => (
              <DraggableEntry
                key={entry.id}
                entry={entry}
                entryIndex={entryIndex}
                item={item}
                userData={userData}
                setUserData={setUserData}
                editing={editing}
                t={t}
                onDragEndResponses={onDragEndResponses}
              />
            ))}
          </SortableContext>
        </DndContext>
      </div>
    </div>
  );
};

export default ResponsesGrab;
