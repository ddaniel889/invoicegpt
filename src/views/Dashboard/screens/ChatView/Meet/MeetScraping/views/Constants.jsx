import React, { useState, useRef, useEffect } from "react";
import styles from "./index.module.css";
import { ReactComponent as IconSearch } from "./assets/icon-search.svg";
import { ReactComponent as TableIconColor } from "../../../../../assets/tableIconColor.svg";
import Button from "../../../../../components/Button/Button";
import { createVariable, getVariable } from "../../../../../../../actions/user";
import { useDispatch } from "react-redux";

const Constants = ({ onComparasionSelect, onClose }) => {
  const [searchFilter, setSearchFilter] = useState("");
  const [constantName, setConstantName] = useState("");
  const [constantValue, setConstantValue] = useState("");
  const [originalConstant, setOriginalConstant] = useState(null); // Guardar la constante original
  const inputRef = useRef(null);
const dispatch = useDispatch();
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const constants = [
    {
      title: "Pi - π",
      value: "3.141592653589793",
    },
    {
      title: " Tau (2π) - τ ",
      value: "6.283185307179586",
    },
    {
      title: "Número de Euler - e",
      value: "2.718281828459045",
    },
    {
      title: "Proporción áurea - φ",
      value: "1.618033988749895",
    },
    {
      title: "Raíz de 2 - φ",
      value: "1.4142135623730951",
    },
    {
      title: "Número de Neper - ln 2",
      value: "0.6931471805599453",
    },
    {
      title: "Número de Neper - ln 10",
      value: "2.302585092994046",
    },
    {
      title: "Logarítmo - log₁₀ e",
      value: "0.4342944819032518",
    },
    {
      title: "Velocidad de la luz en el vacío  - c",
      value: "299,792,458 m/s",
    },
    {
      title: "Constante de Planck - h",
      value: "6.62607015e-34 J·s",
    },
    {
      title: "Constante de Planck reducida - h",
      value: "1.054571817e-34 J·s",
    },
    {
      title: "Carga elemental - e",
      value: "1.602176634e-19 C",
    },
    {
      title: "Constante de Boltzmann - k_B",
      value: "1.380649e-23 J/K ",
    },
    {
      title: "Constante de Avogadro - N_A",
      value: "6.02214076e23 mol⁻¹ ",
    },
    {
      title: "Constante de los gases - R",
      value: "8.314462618 J/(mol·K)",
    },
    {
      title: "Constante gravitatoria - G",
      value: "6.67430e-11 m³/(kg·s²)",
    },
    {
      title: "Gravedad estándar - g₀",
      value: "9.80665 m/s²",
    },
    {
      title: "Permitividad del vacío - ε₀",
      value: "≈ 8.8541878128e-12 F/m",
    },
    {
      title: "Permeabilidad del vacío - μ₀",
      value: "≈ 1.25663706212e-6 N/A²",
    },
    {
      title: "Constante de Coulomb - k_e",
      value: "8.9875517923e9 N·m²/C²",
    },
    {
      title: "Impedancia del vacío - Z₀",
      value: "376.730313668 Ω",
    },
    {
      title: "Constante de Stefan–Boltzmann - σ",
      value: "5.670374419e-8 W·m⁻²·K⁻⁴",
    },
    {
      title: "Desplazamiento de Wien - b",
      value: "2.897771955e-3 m·K",
    },
    {
      title: "Constante de Rydberg - R∞",
      value: "1.0973731568160e7 m⁻¹",
    },
    {
      title: "Constante de Faraday - F",
      value: "96485.33212 C/mol",
    },
    {
      title: "Constante de masa atómica - m_u",
      value: "1.66053906660e-27 kg",
    },
    {
      title: "Masa del electrón - m_e",
      value: "9.1093837015e-31 kg",
    },
    {
      title: "Masa del protón - m_p",
      value: "1.67262192369e-27 kg",
    },
    {
      title: "Masa del neutrón - m_n",
      value: "1.67492749804e-27 kg",
    },
    {
      title: "Masa del neutrón - m_n",
      value: "1.67492749804e-27 kg",
    },
    {
      title: "Radio de Bohr - a₀",
      value: "5.29177210903e-11 m",
    },
    {
      title: "Magnetón de Bohr - μ_B",
      value: "9.2740100783e-24 J/T",
    },
  ];

  const handleConstantClick = (constant) => {
    setConstantName(constant.title);
    setConstantValue(constant.value);
    setOriginalConstant(constant); // Guardar la constante original
  };

  const handleAddConstant = () => {
    if (constantName.trim() === "" || constantValue.trim() === "") {
      console.log('vacio')
      return;
    }

    // Verificar si hay una constante original guardada (usuario hizo clic en una constante)
      const nameChanged = originalConstant.title !== constantName;
      const valueChanged = originalConstant.value !== constantValue;
      
      
      // Si se modificó la constante original, ejecutar dispatch
      if (nameChanged || valueChanged) {
        console.log("El usuario modificó la constante original:", {
          original: originalConstant,
          modified: {
            name: constantName,
            value: constantValue
          },
          changes: {
            nameChanged,
            valueChanged
          }
        });

        const constantDataModified = {
          type: "global",
          name: constantName,
          displayName: constantName,
          value: constantValue,
          title: constantName,
          description: `Constante: ${constantName} = ${constantValue}`,
        };
        
        dispatch(createVariable({ variableData: { category: "global", title: constantName, type: "global", variables: [constantDataModified] } }))
        dispatch(getVariable({ type: 'global' }))
      }

    // Siempre ejecutar onComparasionSelect (tanto para constantes originales como modificadas)
    const constantData = {
      type: "constant",
      name: constantName,
      displayName: constantName,
      value: constantValue,
      title: constantName,
      description: `Constante: ${constantName} = ${constantValue}`,
    };

    if (onComparasionSelect) {
      onComparasionSelect("constant", constantData);
    }

    if (onClose) {
      onClose();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.search}>
        <div>
          <IconSearch />
        </div>
        <input
          ref={inputRef}
          type="text"
          placeholder="Buscar constantes..."
          value={searchFilter}
          onChange={(e) => setSearchFilter(e.target.value)}
        />
        <div>/</div>
      </div>
      <div className={styles.inputsContainer}>
        <input
          type="text"
          placeholder="Nombre de la constante"
          value={constantName}
          onChange={(e) => setConstantName(e.target.value)}
          className={styles.input}
        />
        <input
          type="text"
          placeholder="Valor de la constante"
          value={constantValue}
          onChange={(e) => setConstantValue(e.target.value)}
          className={styles.input}
        />
        <Button action={handleAddConstant}>Añadir constante</Button>
      </div>
      <div className={styles.list}>
        {constants.filter((constant) => {
          if (!searchFilter.trim()) return true;
          const searchTerm = searchFilter.toLowerCase();
          const title = constant.title.toLowerCase();
          const value = constant.value.toLowerCase();
          return title.includes(searchTerm) || value.includes(searchTerm);
        }).length > 0 ? (
          constants
            .filter((constant) => {
              if (!searchFilter.trim()) return true;
              const searchTerm = searchFilter.toLowerCase();
              const title = constant.title.toLowerCase();
              const value = constant.value.toLowerCase();
              return title.includes(searchTerm) || value.includes(searchTerm);
            })
            .map((constant, index) => (
              <div
                key={index}
                className={styles.item}
                onClick={() => handleConstantClick(constant)}
                style={{ cursor: "pointer" }}
              >
                <div className={styles.info}>
                  <b>{constant.title}</b>
                  <p>{constant.value}</p>
                </div>
              </div>
            ))
        ) : (
          <div className={styles.noResults}>
            <p>
              {searchFilter.trim()
                ? "No se encontraron constantes que coincidan con la búsqueda"
                : "No hay constantes disponibles"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Constants;
