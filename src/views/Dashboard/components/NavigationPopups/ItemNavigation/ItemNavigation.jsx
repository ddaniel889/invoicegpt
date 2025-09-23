import React, { useState, useEffect, useRef } from 'react';
import styles from './ItemNavigation.module.css';
import OptionsSwitchComponent from '../../OptionsSwichComponent/OptionsSwitchComponent';
import { typeVariable } from '../ParameterNavigation/TypeVariable';

const ItemNavigation = ({ items,
  typeContainer,
  father,
  setTypeState,
  initialParameterType,
  FunctionsValidation = true,
  financialInformation,
  setFinancialInformation,
  setTalkToAIAssetInfo,
  talkToAi,
  data,
  contianer
}) => {
  const [activeId, setActiveId] = useState(initialParameterType || "textBox");
  const isProgrammaticScroll = useRef(false);
  const [checkedItems, setCheckedItems] = useState(false);

  const handleClick = (id, index) => {
    setTypeState && setTypeState(id)
    setActiveId(id);
    setCheckedItems(index)
    isProgrammaticScroll.current = true;

    const container = document.getElementById('scrollContainer');
    const element = document.getElementById(id);

    if (container && element) {
      const yOffset = -100;
      const y = element.offsetTop + yOffset;

      container.scrollTo({
        top: y,
        behavior: 'smooth',
      });

      setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 500);
    }
  };

  useEffect(() => {
    const container = document.getElementById('scrollContainer');
    if (!container) return;

    const handleScroll = () => {
      if (isProgrammaticScroll.current) return;

      const scrollPosition = container.scrollTop;
      const offset = 110;

      let currentId = null;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop - offset <= scrollPosition) {
          currentId = item.id;
        }
      }

      if (currentId !== activeId) {
        setActiveId(currentId);
      }
    };

    container.addEventListener('scroll', handleScroll);

    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, [items, activeId]);


  const handleScroll = (sectionRef) => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <ul className={`${styles.ItemNavigation} ${contianer === 'contactAssetNavigation' ? styles.ItemNavigationOfContactAssetNavigation : ""}`}>
      {FunctionsValidation ? (
<div>
iedknujik
  {items.map(({ id, label, Icon, desc, ref, customIcon }, index) => (

    <li
      key={id}
      onClick={() => handleClick(id, index)}
      className={`${activeId === id && father !== "asset" ? styles.active : ""} ${id === "documentsAssociated" ? styles.documentsAssociated : ""}`}
    >
      <button type="button" onClick={() => {
        ref && handleScroll(ref)
        if (id === "talkWithAI") {
          talkToAi();
          setTalkToAIAssetInfo(data);
        }
      }}>
        {Icon ? (
          father === "parameter" ? (
            <div className={styles.iconContainer}>
              <Icon
                className={
                  activeId === id && father !== "asset"
                    ? id === "parameters"
                      ? styles.activeIconStoke
                      : styles.activeIcon
                    : id === "parameters"
                      ? styles.iconStoke
                      : styles.icon
                }
              />
            </div>
          ) : (
            <Icon style={customIcon}
              className={
                activeId === id && father !== "asset"
                  ? id === "parameters"
                    ? styles.activeIconStoke
                    : styles.activeIcon
                  : id === "parameters"
                    ? styles.iconStoke
                    : styles.icon
              }
            />
          )
        ) : (
          <div className={styles.iconContainer}>
            {typeVariable[id] && React.createElement(typeVariable[id], {
              className: activeId === id && father !== "asset"
                ? id === "parameters"
                  ? styles.activeIconStoke
                  : styles.activeIcon
                : id === "parameters"
                  ? styles.iconStoke
                  : styles.icon
            })}
          </div>
        )}
        <div className={styles.labelContainer}>
          <div className={styles.labelContainerWithSwitch}>
            {label}
            <div className={styles.switchContainer}>
              {id === "financialInformation" && <OptionsSwitchComponent
                blackBg={true}
                marginLeft={"40px"}
                smallSize={true}
                isChecked={financialInformation}
                setIsChecked={() => {
                  if (financialInformation) {
                    setFinancialInformation(false)
                  } else {
                    setFinancialInformation(true)
                  }
                }} />}
            </div>
          </div>
          {desc && <p className={styles.truncate} >{desc}</p>}
        </div>
      </button>

      {typeContainer === "popup" && father === "asset" && (
        <input
          type="checkbox"
          checked={checkedItems === index}
          style={{ opacity: checkedItems === index ? 1 : 0 }}
        />
      )}
    </li>
  ))}
</div>
      ) : (
        <ul className={styles.gridContainer}>
          {items.map(({ id, label, Icon, desc, ref }, index) => (
            <>
              <button type="button">
                <div
                  style={{
                    backgroundColor: FunctionsValidation ? '#C5C5C5' : '#10A37F',
                  }}
                  className={styles.iconContainer}>
                  {/* <Icon /> */}
                </div>
                <div>
                  <span >
                    <p>{label}</p>
                    <p className={styles.truncate} >{desc}</p>
                  </span>
                </div>
              </button>

              {typeContainer === "popup" && father === "asset" && (
                <input
                  type="checkbox"
                  checked={checkedItems === index}
                  className={styles.checkbox}
                  style={{ opacity: checkedItems === index ? 1 : 0 }}
                />
              )}
            </>
          ))}
        </ul>
      )}
    </ul>
  );
};

export default ItemNavigation;
