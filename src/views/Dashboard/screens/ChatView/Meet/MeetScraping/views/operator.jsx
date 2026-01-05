import { useState, useMemo, useRef, useEffect } from 'react'
import styles from './index.module.css'
import { ReactComponent as IconAntesDe } from './assets/icon-antes-de.svg'
import { ReactComponent as IconAvanzados } from './assets/icon-avanzados.svg'
import { ReactComponent as IconCoincideConAlguna } from './assets/icon-coincide-con-alguna.svg'
import { ReactComponent as IconCoincideConTodos } from './assets/icon-coincide-con-todos.svg'
import { ReactComponent as IconComparacion } from './assets/icon-comparacion.svg'
import { ReactComponent as IconComparacionNumerica } from './assets/icon-comparacion-numerica.svg'
import { ReactComponent as IconContiene } from './assets/icon-contiene.svg'
import { ReactComponent as IconDespuesDe } from './assets/icon-despues-de.svg'
import { ReactComponent as IconDiaDeLaSemana } from './assets/icon-dia-de-la-semana.svg'
import { ReactComponent as IconDistintoDe } from './assets/icon-distinto-de.svg'
import { ReactComponent as IconDistintoDeRango } from './assets/icon-distinto-de-rango.svg'
import { ReactComponent as IconEmpiezaCon } from './assets/icon-empieza-con.svg'
import { ReactComponent as IconEnFechaEspecifica } from './assets/icon-en-fecha-especifica.svg'
import { ReactComponent as IconEnLista } from './assets/icon-en-lista.svg'
import { ReactComponent as IconEntre } from './assets/icon-entre.svg'
import { ReactComponent as IconEntreFechas } from './assets/icon-entre-fechas.svg'
import { ReactComponent as IconEsAyer } from './assets/icon-es-ayer.svg'
import { ReactComponent as IconEsFalso } from './assets/icon-es-falso.svg'
import { ReactComponent as IconEsHoy } from './assets/icon-es-hoy.svg'
import { ReactComponent as IconEsMañana } from './assets/icon-es-mañana.svg'
import { ReactComponent as IconEsMayuscula } from './assets/icon-es-mayuscula.svg'
import { ReactComponent as IconEsMinuscula } from './assets/icon-es-minuscula.svg'
import { ReactComponent as IconEsNulo } from './assets/icon-es-nulo.svg'
import { ReactComponent as IconEstaSemana } from './assets/icon-esta-semana.svg'
import { ReactComponent as IconEstaVacio } from './assets/icon-esta-vacio.svg'
import { ReactComponent as IconEsteAño } from './assets/icon-este-año.svg'
import { ReactComponent as IconEsteMes } from './assets/icon-este-mes.svg'
import { ReactComponent as IconEsVerdadero } from './assets/icon-es-verdadero.svg'
import { ReactComponent as IconExactamenteIgual } from './assets/icon-exactamente-igual.svg'
import { ReactComponent as IconExpresionRegular } from './assets/icon-expresion-regular.svg'
import { ReactComponent as IconFechaYTiempo } from './assets/icon-fecha-y-tiempo.svg'
import { ReactComponent as IconIA } from './assets/icon-ia.svg'
import { ReactComponent as IconIgualA } from './assets/icon-igual-a.svg'
import { ReactComponent as IconLongitudDentro } from './assets/icon-longitud-dentro.svg'
import { ReactComponent as IconLongitudIgualA } from './assets/icon-longitud-igual-a.svg'
import { ReactComponent as IconLongitudMayorQue } from './assets/icon-longitud-mayor-que.svg'
import { ReactComponent as IconLongitudMenorQue } from './assets/icon-longitud-menor-que.svg'
import { ReactComponent as IconMayorIgual } from './assets/icon-mayor-igual.svg'
import { ReactComponent as IconMayorQue } from './assets/icon-mayor-que.svg'
import { ReactComponent as IconMenorIgual } from './assets/icon-menor-igual.svg'
import { ReactComponent as IconMenorQue } from './assets/icon-menor-que.svg'
import { ReactComponent as IconNoContiene } from './assets/icon-no-contiene.svg'
import { ReactComponent as IconNoEnLista } from './assets/icon-no-en-lista.svg'
import { ReactComponent as IconNoEsNulo } from './assets/icon-no-es-nulo.svg'
import { ReactComponent as IconNoEstaVacio } from './assets/icon-no-esta-vacio.svg'
import { ReactComponent as IconNulosYExistencia } from './assets/icon-nulos-y-existencia.svg'
import { ReactComponent as IconParsearFecha } from './assets/icon-parsear-fecha.svg'
import { ReactComponent as IconPrompt } from './assets/icon-prompt.svg'
import { ReactComponent as IconRangoYListas } from './assets/icon-rango-y-listas.svg'
import { ReactComponent as IconRedondeoIgualA } from './assets/icon-redondeo-igual-a.svg'
import { ReactComponent as IconSearch } from './assets/icon-search.svg'
import { ReactComponent as IconTerminaCon } from './assets/icon-termina-con.svg'
import { ReactComponent as IconTexto } from './assets/icon-text.svg'
import { ReactComponent as IconTruncadoIgualA } from './assets/icon-truncado-igual-a.svg'
import { ReactComponent as IconVerificarExistencia } from './assets/icon-verificar-existencia.svg'

const OperatorView = ({ onComparasionSelect, onClose }) => {

    const [searchTerm, setSearchTerm] = useState('')
    const inputRef = useRef(null);

    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, []);
  
    const operators = [{
        icon: <IconComparacion />,
        name: 'numericAndLogicalComparison',
        description: 'basicComparisonOperators',
        operators: [{
            icon: <IconIgualA />,
            name: 'equalTo',
            description: 'equalToValue',
            vars: ['text', 'number', 'date', 'boolean']
        }, {
            icon: <IconExactamenteIgual />,
            name: 'exactlyEqual',
            description: 'equalToValue',
            vars: ['text', 'number', 'boolean']
        }, {
            icon: <IconDistintoDe />,
            name: 'notEqualTo',
            description: 'differentValue',
            vars: ['text', 'number', 'date', 'boolean']
        }, {
            icon: <IconMayorQue />,
            name: 'greaterThan',
            description: 'greaterThanValue',
            vars: ['number', 'date']
        }, {
            icon: <IconMenorQue />,
            name: 'lessThan',
            description: 'lessThanValue',
            vars: ['number', 'date']
        }, {
            icon: <IconMayorIgual />,
            name: 'greaterThanOrEqual',
            description: 'equalOrGreater',
            vars: ['number', 'date']
        }, {
            icon: <IconMenorIgual />,
            name: 'lessThanOrEqual',
            description: 'equalOrLess',
            vars: ['number', 'date']
        }, {
            icon: <IconEsVerdadero />,
            name: 'booleanTrue',
            description: 'booleanTrueValue',
            vars: ['boolean']
        }, {
            icon: <IconEsFalso />,
            name: 'booleanFalse',
            description: 'booleanFalseValue',
            vars: ['boolean']
        }]
    }, {
        icon: <IconRangoYListas />,
        name: 'rangeAndLists',
        description: 'operatorsForRangesAndLists',
        operators: [{
            icon: <IconEntre />,
            name: 'between',
            description: 'withinRangeInclusive',
            vars: ['number', 'date']
        }, {
            icon: <IconDistintoDeRango />,
            name: 'notInRange',
            description: 'outsideRange',
            vars: ['number', 'date']
        }, {
            icon: <IconEnLista />,
            name: 'inList',
            description: 'valueInList',
            vars: ['text', 'number']
        }, {
            icon: <IconNoEnLista />,
            name: 'notInList',
            description: 'valueNotInList',
            vars: ['text', 'number']
        }, {
            icon: <IconCoincideConAlguna />,
            name: 'matchesAny',
            description: 'matchesAtLeastOne',
            vars: ['text', 'number']
        }, {
            icon: <IconCoincideConTodos />,
            name: 'matchesAll',
            description: 'matchesAll',
            vars: ['text', 'number']
        }]
    }, {
        icon: <IconTexto />,
        name: 'text',
        description: 'operatorsForText',
        operators: [{
            icon: <IconContiene />,
            name: 'contains',
            description: 'containsText',
            vars: ['text']
        }, {
            icon: <IconNoContiene />,
            name: 'doesNotContain',
            description: 'doesNotContainText',
            vars: ['text']
        }, {
            icon: <IconEmpiezaCon />,
            name: 'startsWith',
            description: 'startsWithText',
            vars: ['text']
        }, {
            icon: <IconTerminaCon />,
            name: 'endsWith',
            description: 'endsWithText',
            vars: ['text']
        }, {
            icon: <IconExpresionRegular />,
            name: 'regularExpression',
            description: 'matchesRegularExpression',
            vars: ['text']
        }, {
            icon: <IconLongitudIgualA />,
            name: 'lengthEqualTo',
            description: 'exactLength',
            vars: ['text']
        }, {
            icon: <IconLongitudMayorQue />,
            name: 'lengthGreaterThan',
            description: 'minimumLength',
            vars: ['text']
        }, {
            icon: <IconLongitudMenorQue />,
            name: 'lengthLessThan',
            description: 'maximumLength',
            vars: ['text']
        }, {
            icon: <IconLongitudDentro />,
            name: 'lengthWithinRange',
            description: 'textBetweenMinAndMax',
            vars: ['text']
        }, {
            icon: <IconEsMayuscula />,
            name: 'isUppercase',
            description: 'allUppercase',
            vars: ['text']
        }, {
            icon: <IconEsMinuscula />,
            name: 'isLowercase',
            description: 'allLowercase',
            vars: ['text']
        }]
    }, {
        icon: <IconFechaYTiempo />,
        name: 'dateAndTime',
        description: 'operatorsForDateAndTime',
        operators: [{
            icon: <IconEnFechaEspecifica />,
            name: 'onSpecificDate',
            description: 'exactlyOnDate',
            vars: ['date']
        }, {
            icon: <IconAntesDe />,
            name: 'before',
            description: 'betweenTwoDates',
            vars: ['date']
        }, {
            icon: <IconDespuesDe />,
            name: 'after',
            description: 'betweenTwoDates',
            vars: ['date']
        }, {
            icon: <IconEntreFechas />,
            name: 'betweenDates',
            description: 'isAnInterval',
            vars: ['date']
        }, {
            icon: <IconDiaDeLaSemana />,
            name: 'dayOfWeek',
            description: 'mondayTuesdayEtc',
            vars: ['date']
        }, {
            icon: <IconEsHoy />,
            name: 'isToday',
            description: 'comparisonWithToday',
            vars: ['date']
        }, {
            icon: <IconEsAyer />,
            name: 'isYesterday',
            description: 'comparisonWithYesterday',
            vars: ['date']
        }, {
            icon: <IconEsMañana />,
            name: 'isTomorrow',
            description: 'comparisonWithTomorrow',
            vars: ['date']
        }, {
            icon: <IconEstaSemana />,
            name: 'thisWeek',
            description: 'withinCurrentWeek',
            vars: ['date']
        }, {
            icon: <IconEsteMes />,
            name: 'thisMonth',
            description: 'withinCurrentMonth',
            vars: ['date']
        }, {
            icon: <IconEsteAño />,
            name: 'thisYear',
            description: 'withinCurrentYear',
            vars: ['date']
        }]
    }, {
        icon: <IconNulosYExistencia />,
        name: 'nullsAndExistence',
        description: 'operatorsForNullsAndExistence',
        operators: [{
            icon: <IconEsNulo />,
            name: 'isNull',
            description: 'emptyFieldOrNoValue',
            vars: ['text', 'number', 'date', 'boolean']
        }, {
            icon: <IconNoEsNulo />,
            name: 'isNotNull',
            description: 'fieldWithValue',
            vars: ['text', 'number', 'date', 'boolean']
        }, {
            icon: <IconEstaVacio />,
            name: 'isEmpty',
            description: 'lengthZeroOrNoContent',
            vars: ['text', 'number', 'date', 'boolean']
        }, {
            icon: <IconNoEstaVacio />,
            name: 'isNotEmpty',
            description: 'hasContent',
            vars: ['text', 'number', 'date', 'boolean']
        }]
    }, {
        icon: <IconAvanzados />,
        name: 'advancedTechnical',
        description: 'advancedAndTechnicalOperators',
        operators: [{
            icon: <IconVerificarExistencia />,
            name: 'verifyValueExistence',
            description: 'fieldWithValue',
            vars: ['text', 'number', 'date', 'boolean']
        }, {
            icon: <IconComparacionNumerica />,
            name: 'numericComparisonAsText',
            description: 'convertsTextToNumberToCompare',
            vars: ['text']
        }, {
            icon: <IconParsearFecha />,
            name: 'parseDateFromText',
            description: 'convertsTextToDate',
            vars: ['text']
        }, {
            icon: <IconRedondeoIgualA />,
            name: 'roundedEqualTo',
            description: 'equalAfterRounding',
            vars: ['number']
        }, {
            icon: <IconTruncadoIgualA />,
            name: 'truncatedEqualTo',
            description: 'equalWithoutDecimals',
            vars: ['number']
        }]
    }, {
        icon: <IconIA />,
        name: 'ai',
        description: 'operatorsForAI',
        operators: [{
            icon: <IconPrompt />,
            name: 'prompt',
            description: 'formulateOperationWithInstruction',
            vars: ['text']
        }]
    }]

    const filteredOperators = useMemo(() => {
        if (!searchTerm.trim()) {
            return operators
        }

        const searchLower = searchTerm.toLowerCase()
        
        return operators.filter(category => {
            const categoryMatch = category.name.toLowerCase().includes(searchLower) ||
                                category.description.toLowerCase().includes(searchLower)
            
            const operatorsMatch = category.operators.some(operator => 
                operator.name.toLowerCase().includes(searchLower) ||
                operator.description.toLowerCase().includes(searchLower)
            )
            
            return categoryMatch || operatorsMatch
        }).map(category => {
            if (category.name.toLowerCase().includes(searchLower) ||
                category.description.toLowerCase().includes(searchLower)) {
                return category
            } else {
                return {
                    ...category,
                    operators: category.operators.filter(operator =>
                        operator.name.toLowerCase().includes(searchLower) ||
                        operator.description.toLowerCase().includes(searchLower)
                    )
                }
            }
        }).filter(category => category.operators.length > 0)
    }, [searchTerm, operators])

    const handleOperatorSelect = (operator) => {
        if (onComparasionSelect) {
            onComparasionSelect('comparasion', operator);
        }
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value)
    }

    return (
        <div className={styles.container}>
        <div className={styles.search}>
            <div className={styles.icon}>
                <IconSearch />
            </div>
            <input 
                ref={inputRef}
                type="text" 
                placeholder="Search..." 
                value={searchTerm}
                onChange={handleSearchChange}
            />
            <div className={styles.button}>
                /
            </div>
        </div>
        <ul className={styles.operators}>
            {filteredOperators.length > 0 ? (
                filteredOperators.map((operator) => (
                    <li key={operator.name}>
                        <div className={styles.item}>
                            <div className={styles.icon}>
                                {operator.icon}
                            </div>
                            <div className={styles.info}>
                                <b>
                                    {operator.name}
                                </b>
                                <p>
                                    {operator.description}
                                </p>
                            </div>
                        </div>
                        <ul className={styles.list}>
                            {operator?.operators?.map((op) => (
                                <li 
                                    key={op.name}
                                    onClick={() => handleOperatorSelect(op)}
                                    style={{ cursor: 'pointer' }}
                                    title="Click to select this operator"
                                >
                                    <div className={styles.icon}>
                                        {op.icon}
                                    </div>
                                    <div className={styles.info}>
                                        <b>
                                            {op.name}
                                        </b>
                                        <p>
                                            {op.description}
                                        </p>
                                        <div className={styles.vars}>
                                            {op?.vars?.map((variable) => (
                                                <div key={variable}>
                                                    {variable}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </li>
                ))
            ) : (
                <div className={styles.noResults}>
                    <p>No se encontraron operadores que coincidan con la búsqueda</p>
                </div>
            )}
        </ul>
    </div>

    )
}

export default OperatorView