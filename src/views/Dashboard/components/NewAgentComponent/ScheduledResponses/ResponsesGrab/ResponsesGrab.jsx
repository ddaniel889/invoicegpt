import React, { useState, useEffect, useRef } from "react";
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
  const [showActions, setShowActions] = useState(false);
  const responseRef = useRef(null);
  const actionsRef = useRef(null);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: migratedResp.id,
    data: {
      type: 'response',
      itemId: item.id,
      entryIndex: entryIndex,
      responseIndex: respIdx
    }
  });

  // Efecto para actualizar la altura de la línea de conexión
  useEffect(() => {
    if (responseRef.current) {
      const updateHeight = () => {
        const responseHeight = responseRef.current.offsetHeight;
        
        // Actualizar la altura de la línea usando CSS custom properties
        responseRef.current.style.setProperty('--response-height', `${responseHeight}px`);
        
        // Notificar al questionGroup padre que debe recalcular su altura
        const questionGroup = responseRef.current.closest(`.${styles.questionGroup}`);
        if (questionGroup) {
          const totalHeight = questionGroup.offsetHeight;
          questionGroup.style.setProperty('--entry-height', `${totalHeight}px`);
        }
        
        // También notificar al ScheduledItem padre
        const scheduledItem = responseRef.current.closest(`.${styles.scheduledItem}`);
        if (scheduledItem) {
          const totalHeight = scheduledItem.offsetHeight;
          scheduledItem.style.setProperty('--scheduled-height', `${totalHeight}px`);
        }
      };

      // Actualizar altura inicial
      updateHeight();

      // Usar ResizeObserver para detectar cambios de tamaño automáticamente
      const resizeObserver = new ResizeObserver(updateHeight);
      resizeObserver.observe(responseRef.current);

      // También actualizar después de un pequeño delay para asegurar que las transiciones CSS hayan terminado
      const timer = setTimeout(updateHeight, 350);

      return () => {
        resizeObserver.disconnect();
        clearTimeout(timer);
      };
    }
  }, [showActions, migratedResp.actions, showDetails]); // Agregar showDetails como dependencia

  // Efecto adicional para recalcular cuando cambie el contenido
  useEffect(() => {
    const timer = setTimeout(() => {
      if (responseRef.current) {
        const responseHeight = responseRef.current.offsetHeight;
        responseRef.current.style.setProperty('--response-height', `${responseHeight}px`);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [migratedResp.text]);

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
    <div className={`${styles.responseContainer} ${migratedResp.actions && migratedResp.actions.length > 0 && showActions ? styles.hasActions : ''}`}>
        <div className={styles.responseItemContainer} ref={responseRef}>
        <button {...attributes} {...listeners} className={styles.grabIcon}>
          <GrabIcon className={styles.icon} />
        </button>
    <div 
        key={migratedResp.id} 
        className={styles.responseItem}
        ref={setNodeRef}
        style={{...style,background:!editing && 'transparent'}}
        data-dragging={isDragging}
        
       >
        <input
          type="text"
          placeholder={t("botAnswerAbout")}
          disabled={!editing}
          value={migratedResp.text}
          onChange={(e) =>
            handleChangeResponse(item.id, entryIndex, respIdx, e.target.value, 'text')
          }
        />
      {editing && (
          <DeleteButton
          // className={styles.deleteButtonBlack}
          action={() => {
            const updated = [...userData.scheduledResponses];
            const index = updated.findIndex((el) => el.id === item.id);
            if (index !== -1) {
              updated[index].entries[entryIndex].responses.splice(respIdx, 1);
              setUserData({ ...userData, scheduledResponses: updated });
            }
          }}
        />
      )}
      </div>
        <Button
          action={handleAddAction}
          headerStyle={{ borderRadius: '999px', padding: '12px' }}
        >
          <AddGreen style={{fill:"white",color:"white"}} />
        </Button>
        <ArrowDown 
          onClick={() => setShowActions(!showActions)} 
          className={`${showActions ? styles.rotatedArrow : ""} ${styles.ArrowDown}`}
        />
    </div >
      {/* Div expandible con textos */}
      {showActions && migratedResp.actions && migratedResp.actions.length > 0 && (
        <div className={styles.actions}>
          {migratedResp.actions && migratedResp.actions.map((action, actionIndex) => (
            <div key={action.id} style={{ marginBottom: '16px', position: 'relative' }}>
              <Actions 
                response={action}
                onUpdateResponse={(newValue, field) => handleUpdateAction(action.id, newValue, field)}
                handleRemoveAction={handleRemoveAction}
                editing={editing}
              />
              {/* <Button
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
              </Button> */}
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
    </div>
  );
};

// Componente para Entry con drag and drop
const DraggableEntry = ({ entry, entryIndex, item, userData, setUserData, editing, t, onDragEndResponses }) => {
  // Migrar entry si es necesario
  const migratedEntry = migrateEntry(entry);
  const [showResponses, setShowResponses] = useState(true);
  const entryRef = useRef(null);

  // Efecto para actualizar la altura de la línea de conexión
  useEffect(() => {
    if (entryRef.current) {
      const totalHeight = entryRef.current.offsetHeight;
      entryRef.current.style.setProperty('--entry-height', `${totalHeight}px`);
      
      // También notificar al padre (ScheduledItem) que debe recalcular su altura
      const scheduledItem = entryRef.current.closest(`.${styles.scheduledItem}`);
      if (scheduledItem) {
        const totalHeight = scheduledItem.offsetHeight;
        scheduledItem.style.setProperty('--scheduled-height', `${totalHeight}px`);
      }
    }
  }, [showResponses, migratedEntry.responses]);

  // Efecto adicional para recalcular cuando cambie el contenido
  useEffect(() => {
    const timer = setTimeout(() => {
      if (entryRef.current) {
        const totalHeight = entryRef.current.offsetHeight;
        entryRef.current.style.setProperty('--entry-height', `${totalHeight}px`);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [migratedEntry.responses]);

  // En DraggableEntry, modificar el useEffect existente (alrededor de la línea 300)
  useEffect(() => {
    if (entryRef.current) {
      const updateHeight = () => {
        const totalHeight = entryRef.current.offsetHeight;
        entryRef.current.style.setProperty('--entry-height', `${totalHeight}px`);
        
        // También notificar al padre (ScheduledItem) que debe recalcular su altura
        const scheduledItem = entryRef.current.closest(`.${styles.scheduledItem}`);
        if (scheduledItem) {
          const totalHeight = scheduledItem.offsetHeight;
          scheduledItem.style.setProperty('--scheduled-height', `${totalHeight}px`);
        }
      };

      // Actualizar altura inicial
      updateHeight();

      // Usar ResizeObserver para detectar cambios de tamaño automáticamente
      const resizeObserver = new ResizeObserver(updateHeight);
      resizeObserver.observe(entryRef.current);

      // También actualizar después de un pequeño delay para asegurar que las transiciones CSS hayan terminado
      const timer = setTimeout(updateHeight, 350); // 350ms = 300ms de transición + 50ms de margen

      return () => {
        resizeObserver.disconnect();
        clearTimeout(timer);
      };
    }
  }, [showResponses, migratedEntry.responses]); // Agregar showActions como dependencia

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
      ref={(node) => {
        setNodeRef(node);
        entryRef.current = node;
      }}
      style={style}
      data-dragging={isDragging}
    >
     <div className={styles.questionContainer}>
        <button {...attributes} {...listeners} className={styles.grabIcon}>
          <GrabIcon className={styles.icon} />
        </button>
     <div className={styles.EntryContainer} style={{background:!editing && 'transparent'}}>
        <input
          type="text"
          placeholder={t("whenUserAsks")}
          disabled={!editing}
          value={migratedEntry.question}
          onChange={(e) => handleChangeQuestion(item.id, entryIndex, e.target.value)}
        />
        {editing && (
          <DeleteButton
            action={() => handleRemoveEntry(item.id, entryIndex)}
          />
        )}
       
      </div>
        <Button
          action={() => handleAddAnswer(item.id, entryIndex)}
          headerStyle={{borderRadius:'999px',padding:'12px'}}
        >
          <AddGreen style={{fill:"white",color:"white"}} />
        </Button>
        <ArrowDown 
          onClick={() => setShowResponses(!showResponses)} 
          className={`${showResponses ? styles.rotatedArrow : ""} ${styles.ArrowDown}`}
        />
     </div>
      {/* Contexto de drag and drop para responses */}
      {showResponses && (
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
      )}
    </div>
  );
};

const ResponsesGrab = ({ item, setUserData, userData, index, onDragEndEntries, onDragEndResponses }) => {
  const [t] = useTranslation("ChatView");
  const [showResponses, setShowResponses] = useState(true);
  const [editing, setEditing] = useState(false);
  const scheduledRef = useRef(null);

  // Efecto para actualizar la altura de la línea principal
  useEffect(() => {
    if (scheduledRef.current) {
      const totalHeight = scheduledRef.current.offsetHeight;
      scheduledRef.current.style.setProperty('--scheduled-height', `${totalHeight}px`);
    }
  }, [showResponses, item.entries, userData.scheduledResponses]);

  // Efecto adicional para recalcular cuando cambie el contenido
  useEffect(() => {
    const timer = setTimeout(() => {
      if (scheduledRef.current) {
        const totalHeight = scheduledRef.current.offsetHeight;
        scheduledRef.current.style.setProperty('--scheduled-height', `${totalHeight}px`);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [userData.scheduledResponses]);

  // Agregar este useEffect para actualizar la altura del scheduledItem
  useEffect(() => {
    if (scheduledRef.current) {
      const updateHeight = () => {
        const totalHeight = scheduledRef.current.offsetHeight;
        scheduledRef.current.style.setProperty('--scheduled-height', `${totalHeight}px`);
      };

      // Actualizar altura inicial
      updateHeight();

      // Usar ResizeObserver para detectar cambios de tamaño automáticamente
      const resizeObserver = new ResizeObserver(updateHeight);
      resizeObserver.observe(scheduledRef.current);

      // También actualizar después de un pequeño delay para asegurar que las transiciones CSS hayan terminado
      const timer = setTimeout(updateHeight, 350); // 350ms = 300ms de transición + 50ms de margen

      return () => {
        resizeObserver.disconnect();
        clearTimeout(timer);
      };
    }
  }, [item.entries, editing]); // Dependencias que pueden afectar la altura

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
      ref={(node) => {
        setNodeRef(node);
        scheduledRef.current = node;
      }}
      style={style}
      data-dragging={isDragging}
    >
      <div className={styles.responseheader}>
        <div className={styles.responseInfoContainer} style={{width:!editing ? "fit-content" : "100%"}}>
          <button {...attributes} {...listeners} className={styles.grabIcon}>
            <GrabIcon className={styles.icon} />
          </button>
         <div className={styles.responseInfo} style={{background:!editing && 'transparent'}}>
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
          {editing && (
            <DeleteButton action={() => handleRemoveScheduledResponse(item.id)} />
          )}

         </div>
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
            headerStyle={{ padding: "4px" ,border:"none"}}
          >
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
             <GrayClock height={'15'} width={'15'} style={{color:!item.selected ? "#4F5660" : "#10A37F",fill:!item.selected ? "#4F5660" : "#10A37F"}}/>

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
          <Button type="border" action={() => setEditing((prev) => !prev)}>
            <PencilEdit style={{ cursor: "pointer" }} />
          </Button>

          <Button headerStyle={{borderRadius:'999px',padding:'12px'}} action={() => handleAddNewEntry(item.id)}>
                <AddGreen style={{fill:"white",color:"white"}}/>
              </Button>
          <ArrowDown onClick={() => setShowResponses((prev) => !prev)} className={`${showResponses ? styles.rotatedArrow : ""} ${styles.ArrowDown}`} />

        </div>
      </div>

     {showResponses && (
       <div className={styles.responsesBlock}>
       {/* {migratedEntries.length === 0 && (
         <Button  action={() => handleAddNewEntry(item.id)}>
           <AddGreen style={{fill:"white",color:"white"}}/>
           
         </Button>
       )} */}
       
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
     )}
    </div>
  );
};

export default ResponsesGrab;
