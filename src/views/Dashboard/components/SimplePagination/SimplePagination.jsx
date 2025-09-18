// src/components/SimplePagination.jsx

import styles from "./SimplePagination.module.css"; // Reutilizamos los estilos existentes
import { ReactComponent as Arrow } from "../../assets/ArrowLeftWhite.svg";
import Button from "../Button/Button";
import CustomDropdown from "../CustomDropdown/CustomDropdown";

const SimplePagination = ({
  totalData,
  limit,
  page,
  setPage,
  setLimit,
  customPaginationContainer,
  customPaginationNumbers
}) => {
  // Calculamos el total de páginas
  const totalPages = Math.ceil(totalData / limit);

  // Función para generar los números de página a mostrar (máximo 5)
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(0, page - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages - 1, startPage + maxPagesToShow - 1);

    if (endPage - startPage < maxPagesToShow - 1) {
      startPage = Math.max(0, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  // Opciones para el dropdown de límite
  const options = [20, 50];
  if (totalData > 50) options.push(100);
  if (totalData > 100) options.push(250);
  if (totalData > 250) options.push(500);

  return (
    <div className={`${styles.paginationContainer} ${styles.pagination}`} style={{ width: "100%", justifyContent: "space-between" }}>
      {totalData > limit && (
        <div className={styles.paginationContainer} style={customPaginationContainer}>
          {/* Botón "Anterior" */}
          <Button
            action={() => {
              if (page > 0) {
                setPage(page - 1);
              }
            }}
            headerStyle={{
              width: "22px",
              height: "22px",
              padding: "0",
              background: page === 0 ? "#cccccc" : "",
              cursor: page === 0 ? "not-allowed" : "pointer",
            }}
          >
            <Arrow />
          </Button>

          {page > 2 && totalPages >= 6 && (
            <>
              <Button
                action={() => setPage(0)}
                headerStyle={{ width: "22px", height: "22px", padding: "0" }}
              >
                1
              </Button>

              {page > 3 && <span className={styles.paginationEllipsis}>...</span>}
            </>
          )}

          {/* Números de página centrales */}
          <div className={styles.paginationNumbers} style={customPaginationNumbers}>
            {getPageNumbers().map((pageNum) => (
              <Button
                key={pageNum}
                action={() => setPage(pageNum)}
                headerStyle={{
                  width: "22px",
                  height: "22px",
                  padding: "0",
                  background: pageNum === page ? "#cccccc" : "",
                  cursor: pageNum === page ? "not-allowed" : "pointer",
                }}
              >
                {pageNum + 1}
              </Button>
            ))}
          </div>

          {/* "..." y último botón si es necesario */}
          {page < totalPages - 3 && totalPages > 5 && (
            <>
              {page < totalPages - 4 && (
                <span className={styles.paginationEllipsis}>...</span>
              )}
              <Button
                action={() => setPage(totalPages - 1)}
                headerStyle={{
                  width: "22px",
                  height: "22px",
                  padding: "0",
                }}
              >
                {totalPages}
              </Button>
            </>
          )}

          {/* Botón "Siguiente" */}
          <Button
            action={() => {
              if (page < totalPages - 1) {
                setPage(page + 1);
              }
            }}
            headerStyle={{
              width: "22px",
              height: "22px",
              padding: "0",
              background: page >= totalPages - 1 ? "#cccccc" : "",
              cursor: page >= totalPages - 1 ? "not-allowed" : "pointer",
            }}
          >
            <Arrow style={{ transform: "rotate(180deg)" }} />
          </Button>
        </div>
      )}

      {/* Dropdown para cambiar el límite por página */}
      <CustomDropdown
        height="25px"
        options={options}
        selectedOption={limit}
        setSelectedOption={(option) => {
          setLimit(Number(option));
          setPage(0); // Reiniciamos a la primera página al cambiar el límite
        }}
        type={'pagination'}
      />
    </div>
  );
};

export default SimplePagination;