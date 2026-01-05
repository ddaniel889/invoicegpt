import { useTranslation } from "react-i18next";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import styles from "./ScheduledResponses.module.css";
import arrowDown from "../../../assets/arrowDownBold.svg";
import Button from "../../Button/Button";
import ResponsesGrab from "./ResponsesGrab/ResponsesGrab";
import Title from "../Ttitle";
import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { closestCenter, DndContext } from "@dnd-kit/core";
import { useDebounce } from "../../../../../utils/useDebounce";
import SkeletonScreen from '../../SkeletonScreen/SkeletonScreen';

const ScheduledResponses = React.memo(({
  userData,
  setUserData,
  seeResponses,
  setSeeResponses,
  handleAddScheduledResponse
}) => {
  const [t] = useTranslation("ChatView");
  const [maxCharacters] = useState(10000);
  const [currentTotal, setCurrentTotal] = useState(0);

  const debouncedScheduledResponses = useDebounce(userData.scheduledResponses, 500);


  const totalCharacters = useMemo(() => {
    return (debouncedScheduledResponses || []).reduce((acc, item) => {
      const entries = item.entries || [];

      let totalChars = 0;

      for (const entry of entries) {
        const questionLength = entry.question?.length || 0;
        const responsesLength = (entry.responses || []).reduce(
          (sum, response) => sum + ((response.text || response)?.length || 0),
          0
        );
        totalChars += questionLength + responsesLength;
      }

      return acc + totalChars;
    }, 0);
  }, [debouncedScheduledResponses]);

  useEffect(() => {
    setCurrentTotal(totalCharacters);
  }, [totalCharacters]);

  const progressPercent = useMemo(() =>
    Math.min((currentTotal / maxCharacters) * 100, 100),
    [currentTotal, maxCharacters]
  );

  const handleDragEndParameters = useCallback((event) => {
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
  }, [setUserData]);

  const handleDragEndEntries = useCallback((event, itemId) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setUserData((prev) => {
        const updated = [...prev.scheduledResponses];
        const itemIndex = updated.findIndex((item) => item.id === itemId);
        if (itemIndex === -1) return prev;

        const activeData = active.data.current;
        const overData = over.data.current;

        if (activeData?.type === 'entry' && overData?.type === 'entry') {
          const entries = updated[itemIndex].entries;
          const oldIndex = entries.findIndex(entry => entry.id === active.id);
          const newIndex = entries.findIndex(entry => entry.id === over.id);

          if (oldIndex !== newIndex && oldIndex !== -1 && newIndex !== -1) {
            const [movedEntry] = entries.splice(oldIndex, 1);
            entries.splice(newIndex, 0, movedEntry);

            return {
              ...prev,
              scheduledResponses: updated,
            };
          }
        }
        return prev;
      });
    }
  }, [setUserData]);

  const handleDragEndResponses = useCallback((event, itemId, entryIndex) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setUserData((prev) => {
        const updated = [...prev.scheduledResponses];
        const itemIndex = updated.findIndex((item) => item.id === itemId);
        if (itemIndex === -1) return prev;

        const activeData = active.data.current;
        const overData = over.data.current;

        if (activeData?.type === 'response' && overData?.type === 'response') {
          const responses = updated[itemIndex].entries[entryIndex].responses;
          const oldIndex = responses.findIndex(resp => resp.id === active.id);
          const newIndex = responses.findIndex(resp => resp.id === over.id);

          if (oldIndex !== newIndex && oldIndex !== -1 && newIndex !== -1) {
            const [movedResponse] = responses.splice(oldIndex, 1);
            responses.splice(newIndex, 0, movedResponse);

            return {
              ...prev,
              scheduledResponses: updated,
            };
          }
        }
        return prev;
      });
    }
  }, [setUserData]);

  const headerStyle = useMemo(() => ({
    display: "flex",
    gap: "10px",
    alignItems: "center",
    justifyContent: "space-between",
  }), []);

  const buttonStyle = useMemo(() => ({
    borderRadius: "999px",
    width: "fit-content",
    fontSize: "12px",
    padding: "10px 10px",
  }), []);

  const sortableItems = useMemo(() =>
    userData?.scheduledResponses?.map((item) => item.id) || [],
    [userData?.scheduledResponses]
  );

  const parametersInfoStyle = useMemo(() => ({
    height: seeResponses ? "auto" : "0px",
    padding: seeResponses ? "20px 0" : "0px",
    borderBottom: !seeResponses && "1px solid transparent",
  }), [seeResponses]);

  return (
    <>
      <div style={headerStyle} id="programmedResponses">
        <Title value={t("scheduledResponses")} />

        <Button
          action={handleAddScheduledResponse}
          type="white"
          headerStyle={buttonStyle}
        >
          + {t("addScheduledResponses")}
        </Button>
      </div>
      {/* weirfujtygh */}
      {/* {JSON.stringify(userData)} */}
      {/* --------- */}
      {/* {JSON.stringify(userData?.scheduledResponses)} */}
      {/* {JSON.stringify(typeof userData?.scheduledResponses)} */}
      {/* {JSON.stringify(userData?.scheduledResponses === undefined)} */}
      {(typeof userData?.scheduledResponses === 'undefined' || userData?.scheduledResponses?.length === 0) && (
        <div style={{ height: '400px', minHeight: '400px' }}>
          <SkeletonScreen
            labelText={t("responseScheduledNotFound")}
            helperText={t("responseScheduledNotFoundText")}
            showInput={true}
            enableLabelClick={false}
          />
        </div>
      )}
      {userData?.scheduledResponses?.length >= 1 && (
        <div className={styles.newAgentSection}>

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
                items={sortableItems}
                strategy={verticalListSortingStrategy}
              >
                <div
                  className={styles.parametersInfo}
                  style={parametersInfoStyle}
                >
                  {(userData?.scheduledResponses || []).map((item, index) => (
                    <ResponsesGrab
                      key={item.id}
                      item={item}
                      userData={userData}
                      setUserData={setUserData}
                      index={index}
                      onDragEndEntries={(event) => handleDragEndEntries(event, item.id)}
                      onDragEndResponses={(event, entryIndex) => handleDragEndResponses(event, item.id, entryIndex)}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>
      )}
    </>
  );
});

export default ScheduledResponses;
