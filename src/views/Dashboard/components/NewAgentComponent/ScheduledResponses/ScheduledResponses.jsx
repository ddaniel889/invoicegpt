import React, { useState, useEffect } from "react";
import styles from "./ScheduledResponses.module.css";
import { useTranslation } from "react-i18next";
import Button from "../../Button/Button";
import { closestCenter, DndContext } from "@dnd-kit/core";
import { arrayMove, SortableContext } from "@dnd-kit/sortable";
import arrowDown from "../../../assets/arrowDownBold.svg";
import ResponsesGrab from "./ResponsesGrab/ResponsesGrab";
import Title from "../Ttitle";
import { useDebounce } from "../../../../../utils/useDebounce";
const ScheduledResponses = ({ userData, setUserData }) => {
  const [t] = useTranslation("ChatView");
  const [maxCharacters, setMaxCharacters] = useState(10000); // Puedes cambiar esto a voluntad
  const [currentTotal, setCurrentTotal] = useState(0);



  // Calcula el total de caracteres escritos
  const debouncedScheduledResponses = useDebounce(userData.scheduledResponses, 500);

  useEffect(() => {
    const total = (debouncedScheduledResponses || []).reduce((acc, item) => {
      const questionLength = item.whenuseraskabout?.length || 0;
      const responsesLength = (item.responses || []).reduce(
        (sum, resp) => sum + (resp?.length || 0),
        0
      );
      return acc + questionLength + responsesLength;
    }, 0);
    setCurrentTotal(total);
  }, [debouncedScheduledResponses]);

  const handleAddScheduledResponse = () => {
    const newEntry = {
      id: Date.now(),
      title: "",
      whenuseraskabout: "",
      responses: [""],
      frequency: t("30Min")
    };
    setUserData((prev) => ({
      ...prev,
      scheduledResponses: [...(prev.scheduledResponses || []), newEntry],
    }));
    setSeeResponses(true)

  };


  const progressPercent = Math.min((currentTotal / maxCharacters) * 100, 100);
  const [seeResponses, setSeeResponses] = useState(false);

  const handleDragEndParameters = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setUserData((prev) => {
        const oldIndex = prev.scheduledResponses.findIndex((item) => item.id === active.id);
        const newIndex = prev.scheduledResponses.findIndex((item) => item.id === over.id);
        const updatedScheduled = arrayMove(prev.scheduledResponses, oldIndex, newIndex);
        return {
          ...prev,
          scheduledResponses: updatedScheduled,
        };
      });
    }
  };

  return (
    <>
      <div style={{
        display: "flex",
        gap: "10px",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <Title value="Respuestas programadas" />

        <Button
          action={handleAddScheduledResponse}
          type="white"
          headerStyle={{
            borderRadius: "999px",
            width: "fit-content",
            fontSize: "12px",
            padding: "10px 10px",
          }}
        >
          + {t("addScheduledResponses")}
        </Button>
      </div>

      <div className={styles.newAgentSection}>
        {/* <div className={styles.rowHeaderCapacities}>
        <Button
          action={handleAddScheduledResponse}
          type="white"
          headerStyle={{ width: "100%" }}
        >
          {t("addScheduledResponses")}
        </Button>
      </div> */}

        {/* Barra de progreso */}
        <div className={styles.progressWrapper}>
          {currentTotal > 0 &&
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          }
        </div>
        <div
          className={styles.seeParameters}
          onClick={() => setSeeResponses((prev) => !prev)}
        >
          <p className={styles.responseTitle}>
            <img
              src={arrowDown}
              alt="Icon"
              className={seeResponses && styles.arrowDown}
            />
            {t("scheduledResponses")} {userData?.scheduledResponses?.length >= 1 && `(${userData?.scheduledResponses?.length})`}
          </p>
        </div>
        {userData?.scheduledResponses?.length >= 1 && (


          <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleDragEndParameters}
          >
            <SortableContext
              items={userData?.scheduledResponses?.map((item) => item.id)}
            >
              <div
                className={styles.parametersInfo}
                style={{
                  height: seeResponses ? "auto" : "0px",
                  padding: seeResponses ? "20px 0" : "0px",
                  borderBottom: !seeResponses && "1px solid transparent",
                }}
              >
                {(userData?.scheduledResponses || []).map((item, index) => (
                  <ResponsesGrab item={item} userData={userData} setUserData={setUserData} index={index} />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>
    </>
  );
};

export default ScheduledResponses;
