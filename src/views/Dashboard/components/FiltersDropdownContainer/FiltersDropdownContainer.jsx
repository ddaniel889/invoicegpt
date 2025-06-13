import React, { useRef, useState, useEffect } from "react";
import styles from "./FiltersDropdownContainer.module.css";
import { FaChevronDown } from "react-icons/fa";
import { ReactComponent as BlackCircleChecked } from "../../assets/blackCircleChecked.svg";
import { ReactComponent as GrayArrow } from "../../assets/grayArrow2.svg";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import { ReactComponent as FilterIcon } from "../../assets/S3/filterIconBars.svg";

const FiltersDropdownContainer = ({
  selectedFilters = {},
  setSelectedFilters,
  options = [], // options now come through props
}) => {
  const [t] = useTranslation('Contacts')
  const location = useLocation()
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [customDate, setCustomDate] = useState(""); // Estado para gestionar el valor de la fecha personalizada
  const [showCustomInput, setShowCustomInput] = useState(false);
  const dropdownRef = useRef(null);
  const [currentOptionSelected, setCurrentOptionSelected] = useState(null)


  useEffect(() => {
    if(location.search){
          let path = location.search.slice(1,)
            if(path.includes("&")){
            path =  path.split("&").filter(filter => {
             let type =  filter.split("=").slice(0,1)
             if(type == "filter") return true
             else return false
            })
           const [type, filter] = path.join("").split("=")

            const searchParams = new URLSearchParams(location.search);
           const valorOriginal = decodeURIComponent(searchParams.get('filter') || '');
           let [category, subOption] = valorOriginal.split("_")
            if(currentOptionSelected !== `${category} ${subOption}` && filter) {
          setTimeout(()=>{
            addFilterPath(`${category}_${subOption}`)
          },50)
          handleSubOptionClick(category,subOption)
        }

          //  console.log('esto es valorOriginal',valorOriginal)
            // if(pag && pag != page){
            //   setTimeout(()=>{
            //             addFilterPath(pag)
            //           },100)
            //          setPage(Number(pag))
            // }
            // } else {
            //   if(path.split("=")[0] == "page"){
            //     const [type, pag] = path.split("=")
            //     if(pag && pag != page){
            //       setTimeout(()=>{
            //         addFilterPath(pag)
            //       },100)
            //      setPage(Number(pag))
            //     }
            // }
            } else {
              if(location.search.split("=")[0] == "?filter"){
         const searchParams = new URLSearchParams(location.search);
        const valorOriginal = decodeURIComponent(searchParams.get('filter') || '');
        let [category, subOption] = valorOriginal.split("_")
        if(currentOptionSelected !== `${category} ${subOption}`) {
          setTimeout(()=>{
            addFilterPath(`${category}_${subOption}`)
          },50)
          handleSubOptionClick(category,subOption)
        }
      }
            }



      // if(location.search.split("=")[0] == "?filter"){
      //    const searchParams = new URLSearchParams(location.search);
      //   const valorOriginal = decodeURIComponent(searchParams.get('filter') || '');
      //   let [category, subOption] = valorOriginal.split("_")
      //   if(currentOptionSelected !== `${category} ${subOption}`) {
      //     setTimeout(()=>{
      //       addFilterPath(`${category}_${subOption}`)
      //     },50)
      //     handleSubOptionClick(category,subOption)
      //   }
      // }
    }
  },[location.search])

  const handleDropdownToggle = () => {
    setIsOpen(!isOpen);
    setSelectedCategory(null);
    setShowCustomInput(false);
  };

  const currenciesOptions = [
    { name: "United States Dollar", code: "USD", symbol: "US$" },
    { name: "Euro", code: "EUR", symbol: "€" },
    { name: "British Pound", code: "GBP", symbol: "£" },
    { name: "Australian Dollar", code: "AUD", symbol: "A$" },
    { name: "Canadian Dollar", code: "CAD", symbol: "CA$" },
    { name: "Israeli Shekel", code: "ILS", symbol: "₪" },
    { name: "Brazilian Real", code: "BRL", symbol: "R$" },
    { name: "Hong Kong Dollar", code: "HKD", symbol: "HK$" },
    { name: "Swedish Krona", code: "SEK", symbol: "SEK" },
    { name: "New Zealand Dollar", code: "NZD", symbol: "NZ$" },
    { name: "Singapore Dollar", code: "SGD", symbol: "SGD" },
    { name: "Swiss Franc", code: "CHF", symbol: "CHF" },
    { name: "South African Rand", code: "ZAR", symbol: "ZAR" },
    { name: "Chinese Renminbi Yuan", code: "CNY", symbol: "CN¥" },
    { name: "Indian Rupee", code: "INR", symbol: "₹" },
    { name: "Malaysian Ringgit", code: "MYR", symbol: "MYR" },
    { name: "Mexican Peso", code: "MXN", symbol: "MX$" },
    { name: "Pakistani Rupee", code: "PKR", symbol: "PKR" },
    { name: "Philippine Peso", code: "PHP", symbol: "₱" },
    { name: "New Taiwan Dollar", code: "TWD", symbol: "NT$" },
    { name: "Thai Baht", code: "THB", symbol: "THB" },
    { name: "Turkish New Lira", code: "TRY", symbol: "TRY" },
    { name: "United Arab Emirates Dirham", code: "AED", symbol: "AED" },
  ];

  const handleCategoryClick = (category) => {
    setSelectedCategory(category === selectedCategory ? null : category);
  };

  const handleSubOptionClick = (category, subOption) => {
    addFilterPath(`${category}_${subOption}`)
    setCurrentOptionSelected(`${category} ${subOption}`)
    setSelectedFilters((prevFilters) => {
      const updatedFilters = { ...prevFilters };

      // Si la categoría ya tiene un valor, reemplázalo por el nuevo subOption
      if (updatedFilters[category] && updatedFilters[category] === subOption) {
        // Si el subOption ya está seleccionado, desmarcarlo
        updatedFilters[category] = null;
      } else {
        // Si no está seleccionado, asignar el subOption como seleccionado
        updatedFilters[category] = subOption;
      }

      return updatedFilters;
    });

    if (subOption !== "Custom") {
      // setIsOpen(false);
      // setSelectedCategory(null);
      setShowCustomInput(false);
    } else {
      setShowCustomInput(true);
    }
  };

  const handleCustomDateChange = (e) => {
    const selectedDate = e.target.value;

    // Actualizar el estado de customDate
    setCustomDate(selectedDate);

    // Actualizar selectedFilters para reflejar la fecha personalizada
    setSelectedFilters((prevFilters) => ({
      ...prevFilters,
      Fecha: selectedDate, // Agregar la fecha seleccionada al estado de filtros
    }));
  };

 const addFilterPath = (nuevoFiltro) => {
    const searchParams = new URLSearchParams(location.search);
    searchParams.set('filter', nuevoFiltro); // agrega o actualiza

    navigate({
      pathname: location.pathname,
      search: `?${searchParams.toString()}`,
    }, { replace: true }); // evita recargar o añadir al historial
  }
 const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);

    window.addEventListener("resize", handleResize);
    
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <>
      {isOpen && (
        <div className={styles.bg} onClick={handleDropdownToggle}></div>
      )}
      <div className={styles.dropdownContainer} style={{minWidth:width<=768 && 'fit-content'}}>
        <div
          className={styles.filterSort}
          onClick={handleDropdownToggle}
          ref={dropdownRef}
        >
          {width <= 768 ? (
            <>
            <div className={styles.searchIconsWrappers}>
              <FilterIcon/>
            </div>
            </>
          ) : (
            <>
              <span className={styles.sortBy}>
                {t('sortBy')}:
              </span>
              <b>
                {currentOptionSelected 
                  ? t(`${currentOptionSelected}`) 
                  : selectedFilters && Object.keys(selectedFilters).length 
                    ? t('filtersApplied') 
                    : t('select')}
              </b>
              <FaChevronDown className={styles.chevronIcon} />
            </>
            
          )}
        </div>

        {isOpen && (
          <div className={styles.dropdownOptions}>
            {!selectedCategory && (
              <>
                <div
                  className={styles.dropdownOption}
                  onClick={() => {
                    setSelectedFilters({});
                    setCurrentOptionSelected(null)
                    setIsOpen(false);
                    setSelectedCategory(null);
                  }} // Reiniciar filtros
                >
                  {t('restartFilters')}
                </div>
                {options.map((option, index) => (
                  <div
                    key={index}
                    className={styles.dropdownOption}
                    onClick={() => handleCategoryClick(option.name)}
                  >
                    <GrayArrow /> {option.label}
                  </div>
                ))}
              </>
            )}

            {/* Mostrar subopciones si una categoría está seleccionada */}
            {selectedCategory && !showCustomInput && (
              <div className={styles.subOptions}>
                {options.find((opt) => opt.name === selectedCategory)
                  ?.subOptions === "currencies"
                  ? currenciesOptions.map((currency, subIndex) => {
                      const subOption = `${currency.name} (${currency.code}) - ${currency.symbol}`;
                      return (
                        <div
                          key={subIndex}
                          className={styles.dropdownOption}
                          onClick={() =>
                            handleSubOptionClick(
                              selectedCategory,
                              currency.code
                            )
                          }
                        >
                          {subOption}
                          {selectedFilters[selectedCategory] === subOption && (
                            <BlackCircleChecked />
                          )}
                        </div>
                      );
                    })
                  : options
                      .find((opt) => opt.name === selectedCategory)
                      ?.subOptions.map((subOption, subIndex) => (
                        <div
                          key={subIndex}
                          className={styles.dropdownOption}
                          onClick={() =>
                            handleSubOptionClick(selectedCategory, subOption.value)
                          }
                        >
                          {subOption.display}{" "}
                          {selectedFilters[selectedCategory] === subOption.value && (
                            <BlackCircleChecked />
                          )}
                        </div>
                      ))}
              </div>
            )}

            {/* Mostrar un nuevo dropdown para "Custom" en el filtro de Fecha */}
            {showCustomInput && (
              <div className={styles.customDateInput}>
                <input
                  type="date"
                  value={customDate}
                  onChange={handleCustomDateChange}
                  placeholder={t('selectDate')}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default FiltersDropdownContainer;
