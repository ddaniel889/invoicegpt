import styles from "./PaginationTables.module.css"; // Importa los estilos
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import { ReactComponent as Arrow } from "../../assets/ArrowLeftWhite.svg";
import Button from "../Button/Button";
const PaginationTables = ({
  totalContacts,
  limit,
  page,
  setPage,
  setLimit,
}) => {
  const totalPages = Math.ceil(totalContacts / limit);

    console.log('esto es total pages', totalPages)

  // Función para generar los números de página a mostrar
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5; // Número de páginas visibles en la paginación
    let startPage = Math.max(0, page - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages - 1, startPage + maxPagesToShow - 1);

    // Asegurar que siempre se muestren 5 páginas si hay suficientes
    if (endPage - startPage < maxPagesToShow - 1) {
      startPage = Math.max(0, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  return (
    <div className={styles.paginationContainer}>
      {/* Botón para ir a la primera página (solo aparece si NO estamos en la página 0) */}

      {totalContacts > limit && (
        <div className={styles.paginationContainer}>
          {/* Botón Anterior */}
          <Button
            action={() => {
              setPage((prev) => Math.max(prev - 1, 0));
            }}
            headerStyle={{
              width: "22px",
              height: "22px",
              padding: "0",
              background: page === 0 ? "#cccccc" : "",
              cursor: page === 0 ? "not-allowed" : "",
            }}
          >
            <Arrow />
          </Button>
          {/* <button 
      onClick={() => setPage(prev => Math.max(prev - 1, 0))} 
      disabled={page === 0} 
      className={styles.paginationButton}
    >
      <Arrow/>
    </button> */}

          {/* Botón para ir a la primera página si estamos en una página mayor a 2 */}
          {page > 2 && (
            <>
              <Button
                action={() => {
                  setPage(0);
                }}
                headerStyle={{ width: "22px", height: "22px", padding: "0" }}
              >
                1
              </Button>
              {/* <button 
          onClick={() => setPage(0)} 
          className={styles.paginationButton}
        >
          1
        </button> */}
              {page > 3 && (
                <span className={styles.paginationEllipsis}>...</span>
              )}
            </>
          )}

          {/* Números de página dinámicos */}
          <div className={styles.paginationNumbers}>
            {getPageNumbers().map((pageNum) => (
              <Button
                key={pageNum}
                action={() => {
                  setPage(pageNum);
                }}
                headerStyle={{
                  width: "22px",
                  height: "22px",
                  padding: "0",
                  background: pageNum === page ? "#cccccc" : "",
                  cursor: pageNum === page ? "not-allowed" : "",
                }}
              >
                {pageNum + 1}
              </Button>
              // <button
              //   key={pageNum}
              //   onClick={() => setPage(pageNum)}
              //   className={`${styles.paginationButton} ${pageNum === page ? styles.active : ""}`}
              // >
              //   {pageNum + 1}
              // </button>
            ))}
          </div>

          {/* Botón para ir a la última página si estamos lejos del final */}
          {page < totalPages - 3 && totalPages > 3 && (
            <>
              {page < totalPages - 4 && (
                <span className={styles.paginationEllipsis}>...</span>
              )}
              <button
                onClick={() => setPage(totalPages - 1)}
                className={styles.paginationButton}
              >
                {totalPages}
              </button>
            </>
          )}

          {/* Botón Siguiente */}
          <Button
            action={() => {
              setPage((prev) => Math.min(prev + 1, totalPages - 1));
            }}
            headerStyle={{
              width: "22px",
              height: "22px",
              padding: "0",
              background: page >= totalPages - 1 ? "#cccccc" : "",
              cursor: page >= totalPages - 1 ? "not-allowed" : "",
            }}
          >
            <Arrow style={{ transform: "rotate(180deg)" }} />
          </Button>
          {/* <button 
      onClick={() => setPage(prev => Math.min(prev + 1, totalPages - 1))} 
      disabled={page >= totalPages - 1} 
      className={styles.paginationButton}
    >
      <Arrow style={{transform:"rotate(180deg)"}}/>
    </button> */}
        </div>
      )}

      {/* Botón para ir a la última página (solo aparece si NO estamos en la última página) */}

      {/* Selector de cantidad de elementos por página */}
      <CustomDropdown
        height="25px"
        options={["5", "10", "20", "30", "40"]}
        selectedOption={limit}
        setSelectedOption={(option) => setLimit(Number(option))}
      />
    </div>
  );
};

export default PaginationTables;
