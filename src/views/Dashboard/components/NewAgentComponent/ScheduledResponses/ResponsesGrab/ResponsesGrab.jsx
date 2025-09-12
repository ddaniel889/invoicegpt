import { useTranslation } from "react-i18next";
import React, { useState, useEffect, useRef } from "react";
import styles from "./ResponsesGrab.module.css";
import { ReactComponent as AddGreen } from "../../../../assets/addPlus.svg";
import { ReactComponent as ArrowDown } from "../../../../assets/arrowDownBold.svg";
import { ReactComponent as BlackDeleteButton } from "../../../../assets/BlackDeleteButton.svg";
import { ReactComponent as GrabIcon } from "../../../../assets/grabIcon.svg";
import { ReactComponent as GrayClock } from "../../../../assets/GrayClock.svg";
import { ReactComponent as PencilEdit } from "../../../../assets/pencilEdit.svg";
import Actions from "./Actions";
import Button from "../../../Button/Button";
import CustomDropdown from "../../../CustomDropdown/CustomDropdown";
import DeleteButton from "../../../DeleteButton/DeleteButton";
import { CSS } from "@dnd-kit/utilities";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";

const generateId = () => `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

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

const migrateEntry = (entry) => {
  // Crear una copia del objeto para evitar modificar el original
  const migratedEntry = { ...entry };
  
  if (!migratedEntry.id) {
    migratedEntry.id = generateId();
  }

  if (migratedEntry.responses && Array.isArray(migratedEntry.responses)) {
    migratedEntry.responses = migratedEntry.responses.map(migrateResponse);
  }

  return migratedEntry;
};

const DraggableResponseItem = ({ resp, respIdx, entryIndex, item, userData, setUserData, editing, t }) => {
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
  
  useEffect(() => {
    if (responseRef.current) {
      const updateHeight = () => {
        const responseHeight = responseRef.current.offsetHeight;

        responseRef.current.style.setProperty('--response-height', `${responseHeight}px`);

        const questionGroup = responseRef.current.closest(`.${styles.questionGroup}`);
        if (questionGroup) {
          const totalHeight = questionGroup.offsetHeight;
          questionGroup.style.setProperty('--entry-height', `${totalHeight}px`);
        }

        const scheduledItem = responseRef.current.closest(`.${styles.scheduledItem}`);
        if (scheduledItem) {
          const totalHeight = scheduledItem.offsetHeight;
          scheduledItem.style.setProperty('--scheduled-height', `${totalHeight}px`);
        }
      };

      updateHeight();

      const resizeObserver = new ResizeObserver(updateHeight);
      resizeObserver.observe(responseRef.current);

      const timer = setTimeout(updateHeight, 350);

      return () => {
        resizeObserver.disconnect();
        clearTimeout(timer);
      };
    }
  }, [showActions, migratedResp.actions, showDetails]); 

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
      const updated = [...userData.scheduledResponses];
      const index = updated.findIndex((scheduledItem) => scheduledItem.id === item.id);
      if (index !== -1) {
        // Asegurar que la respuesta sea un objeto, no un string
        if (typeof updated[index].entries[entryIndex].responses[respIdx] === 'string') {
          updated[index].entries[entryIndex].responses[respIdx] = {
            id: generateId(),
            text: updated[index].entries[entryIndex].responses[respIdx]
          };
        }
        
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
      // Crear copia profunda del objeto scheduledItem
      const updatedScheduledItem = {
        ...updated[index],
        entries: [...updated[index].entries]
      };
      
      // Crear copia profunda del entry
      const updatedEntry = {
        ...updatedScheduledItem.entries[entryIndex],
        responses: [...updatedScheduledItem.entries[entryIndex].responses]
      };
      
      // Crear copia profunda de la respuesta
      let updatedResponse = { ...updatedEntry.responses[respIdx] };
      
      // Asegurar que la respuesta sea un objeto, no un string
      if (typeof updatedResponse === 'string') {
        updatedResponse = {
          id: generateId(),
          text: updatedResponse
        };
      }
      
      // Asegurar que actions existe y es un array
      if (!updatedResponse.actions) {
        updatedResponse.actions = [];
      } else {
        updatedResponse.actions = [...updatedResponse.actions];
      }

      // Agregar la nueva acción
      updatedResponse.actions.push({
        id: generateId(),
        type: 'newChat',
        action: '',
        code: '',
        text: migratedResp.text
      });

      // Actualizar las referencias
      updatedEntry.responses[respIdx] = updatedResponse;
      updatedScheduledItem.entries[entryIndex] = updatedEntry;
      updated[index] = updatedScheduledItem;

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
      // Asegurar que la respuesta sea un objeto, no un string
      if (typeof updated[index].entries[entryIndex].responses[respIdx] === 'string') {
        updated[index].entries[entryIndex].responses[respIdx] = {
          id: generateId(),
          text: updated[index].entries[entryIndex].responses[respIdx]
        };
      }
      
      if (updated[index].entries[entryIndex].responses[respIdx].actions) {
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
    }
  };

  const handleUpdateAction = (actionId, newValue, field) => {
    const updated = [...userData.scheduledResponses];
    const index = updated.findIndex((scheduledItem) => scheduledItem.id === item.id);
    if (index !== -1) {
      // Crear copia profunda del objeto scheduledItem
      const updatedScheduledItem = {
        ...updated[index],
        entries: [...updated[index].entries]
      };
      
      // Crear copia profunda del entry
      const updatedEntry = {
        ...updatedScheduledItem.entries[entryIndex],
        responses: [...updatedScheduledItem.entries[entryIndex].responses]
      };
      
      // Crear copia profunda de la respuesta
      let updatedResponse = { ...updatedEntry.responses[respIdx] };
      
      // Asegurar que la respuesta sea un objeto, no un string
      if (typeof updatedResponse === 'string') {
        updatedResponse = {
          id: generateId(),
          text: updatedResponse
        };
      }
      
      if (updatedResponse.actions) {
        // Crear copia profunda del array de acciones
        const updatedActions = [...updatedResponse.actions];
        const actionIndex = updatedActions.findIndex(action => action.id === actionId);
        
        if (actionIndex !== -1) {
          // Crear copia profunda de la acción específica
          const updatedAction = {
            ...updatedActions[actionIndex],
            [field]: newValue
          };
          
          // Actualizar la acción en el array
          updatedActions[actionIndex] = updatedAction;
          
          // Actualizar la respuesta con las nuevas acciones
          updatedResponse = {
            ...updatedResponse,
            actions: updatedActions
          };
        }
      }

      // Actualizar las referencias
      updatedEntry.responses[respIdx] = updatedResponse;
      updatedScheduledItem.entries[entryIndex] = updatedEntry;
      updated[index] = updatedScheduledItem;

      setUserData((prev) => ({
        ...prev,
        scheduledResponses: updated,
      }));
    }
  };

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
          style={{ ...style, background: !editing && 'transparent' }}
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
          <AddGreen style={{ fill: "white", color: "white" }} />
        </Button>
        <ArrowDown
          onClick={() => setShowActions(!showActions)}
          className={`${showActions ? styles.rotatedArrow : ""} ${styles.ArrowDown}`}
        />
      </div >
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

            </div>
          ))}

      
        </div>
      )}
    </div>
  );
};

const DraggableEntry = ({ entry, entryIndex, item, userData, setUserData, editing, t, onDragEndResponses }) => {
  const migratedEntry = migrateEntry(entry);
  const [showResponses, setShowResponses] = useState(true);
  const entryRef = useRef(null);

  useEffect(() => {
    if (entryRef.current) {
      const totalHeight = entryRef.current.offsetHeight;
      entryRef.current.style.setProperty('--entry-height', `${totalHeight}px`);

      const scheduledItem = entryRef.current.closest(`.${styles.scheduledItem}`);
      if (scheduledItem) {
        const totalHeight = scheduledItem.offsetHeight;
        scheduledItem.style.setProperty('--scheduled-height', `${totalHeight}px`);
      }
    }
  }, [showResponses, migratedEntry.responses]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (entryRef.current) {
        const totalHeight = entryRef.current.offsetHeight;
        entryRef.current.style.setProperty('--entry-height', `${totalHeight}px`);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [migratedEntry.responses]);

  useEffect(() => {
    if (entryRef.current) {
      const updateHeight = () => {
        const totalHeight = entryRef.current.offsetHeight;
        entryRef.current.style.setProperty('--entry-height', `${totalHeight}px`);

        const scheduledItem = entryRef.current.closest(`.${styles.scheduledItem}`);
        if (scheduledItem) {
          const totalHeight = scheduledItem.offsetHeight;
          scheduledItem.style.setProperty('--scheduled-height', `${totalHeight}px`);
        }
      };

      updateHeight();

      const resizeObserver = new ResizeObserver(updateHeight);
      resizeObserver.observe(entryRef.current);

      const timer = setTimeout(updateHeight, 350);

      return () => {
        resizeObserver.disconnect();
        clearTimeout(timer);
      };
    }
  }, [showResponses, migratedEntry.responses]);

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
        <div className={styles.EntryContainer} style={{ background: !editing && 'transparent' }}>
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
          headerStyle={{ borderRadius: '999px', padding: '12px' }}
        >
          <AddGreen style={{ fill: "white", color: "white" }} />
        </Button>
        <ArrowDown
          onClick={() => setShowResponses(!showResponses)}
          className={`${showResponses ? styles.rotatedArrow : ""} ${styles.ArrowDown}`}
        />
      </div>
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

  useEffect(() => {
    if (scheduledRef.current) {
      const totalHeight = scheduledRef.current.offsetHeight;
      scheduledRef.current.style.setProperty('--scheduled-height', `${totalHeight}px`);
    }
  }, [showResponses, item.entries, userData.scheduledResponses]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (scheduledRef.current) {
        const totalHeight = scheduledRef.current.offsetHeight;
        scheduledRef.current.style.setProperty('--scheduled-height', `${totalHeight}px`);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [userData.scheduledResponses]);

  useEffect(() => {
    if (scheduledRef.current) {
      const updateHeight = () => {
        const totalHeight = scheduledRef.current.offsetHeight;
        scheduledRef.current.style.setProperty('--scheduled-height', `${totalHeight}px`);
      };

      updateHeight();

      const resizeObserver = new ResizeObserver(updateHeight);
      resizeObserver.observe(scheduledRef.current);

      const timer = setTimeout(updateHeight, 350); 

      return () => {
        resizeObserver.disconnect();
        clearTimeout(timer);
      };
    }
  }, [item.entries, editing]);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({
      id: item.id,
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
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
        <div className={styles.responseInfoContainer} style={{ width: !editing ? "fit-content" : "100%" }}>
          <button {...attributes} {...listeners} className={styles.grabIcon}>
            <GrabIcon className={styles.icon} />
          </button>
          <div className={styles.responseInfo} style={{ background: !editing && 'transparent' }}>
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
            headerStyle={{ padding: "4px", border: "none" }}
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
            <GrayClock height={'15'} width={'15'} style={{ color: !item.selected ? "#4F5660" : "#10A37F", fill: !item.selected ? "#4F5660" : "#10A37F" }} />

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

          <Button headerStyle={{ borderRadius: '999px', padding: '12px' }} action={() => handleAddNewEntry(item.id)}>
            <AddGreen style={{ fill: "white", color: "white" }} />
          </Button>
          <ArrowDown onClick={() => setShowResponses((prev) => !prev)} className={`${showResponses ? styles.rotatedArrow : ""} ${styles.ArrowDown}`} />

        </div>
      </div>

      {showResponses && (
        <div className={styles.responsesBlock}>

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
