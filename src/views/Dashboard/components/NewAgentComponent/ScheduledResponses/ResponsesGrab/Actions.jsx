import { useTranslation } from 'react-i18next'
import React, { useState, useEffect } from 'react'
import styles from './ResponsesGrab.module.css'
import ActionDropdown from '../../../ActionDropdown/ActionDropdown'
import Button from '../../../Button/Button'
import CodeEditor from '../../../CodeEditor/CodeEditor'
import DeleteButton from '../../../DeleteButton/DeleteButton'
import { FormulaJSONProvider } from '../../../CreateParameterPopup/DatabaseRelationship/RelationshipsFormulas/RelationshipsFormulas'

const Actions = ({ response, onUpdateResponse, handleRemoveAction, editing, blockScrollClasses  }) => {
    const [t] = useTranslation("Contacts");
    const [selectedVariable, setSelectedVariable] = useState(null);
    const [originalVariable, setOriginalVariable] = useState(null);
    const [originalType, setOriginalType] = useState(null);
    const [selectedConditional, setSelectedConditional] = useState(null);

    const extractVariableFromAction = (action) => {
        if (!action) return null;
        
        if (typeof action === 'string') {
            const match = action.match(/^([^./]+)[./](.+)$/);
            if (match) {
                return {
                    tableName: match[1],
                    variableName: match[2],
                    name: action
                };
            }
            return {
                tableName: action,
                name: action
            };
        }
        
        if (typeof action === 'object' && action !== null) {
            if (action.inputValue || action._id || action.userId || action.type || action.role) {
                return action;
            }
            if (action.tableName || action.variableName || action.name) {
                return action;
            }
        }
        
        return null;
    };

    useEffect(() => {
        const variable = extractVariableFromAction(response?.action);
        setSelectedVariable(variable);
    }, [response?.action]);

    // useEffect separado para guardar la variable original solo una vez
    useEffect(() => {
        if (response?.action && response?.type && !originalVariable) {
            const variable = extractVariableFromAction(response.action);
            if (variable) {
                setOriginalVariable(variable);
                setOriginalType(response.type);
            }
        }
    }, [response?.action, response?.type, originalVariable]);

    // useEffect para inicializar la opción condicional seleccionada
    useEffect(() => {
        if (response?.conditional) {
            setSelectedConditional(response.conditional);
        }
    }, [response?.conditional]);

    const handleTypeChange = (newType) => {
        // Si se vuelve al tipo original, restaurar la variable original
        if (newType === originalType && originalVariable) {
            setSelectedVariable(originalVariable);
        } else {
            // Limpiar selectedVariable cuando se cambia a un tipo diferente
            setSelectedVariable(null);
        }
        
        if (onUpdateResponse) {
            onUpdateResponse(newType, 'type');
        }
    };

    const handleCodeChange = (newValue) => {
        if (onUpdateResponse) {
            onUpdateResponse(newValue, 'code');
        }
    };

    const handleActionChange = (newAction) => {
        if (onUpdateResponse) {
            onUpdateResponse(newAction, 'action');
        }
    };

    const handleConditionalSelect = (conditionalKey) => {
        setSelectedConditional(conditionalKey);
        if (onUpdateResponse) {
            onUpdateResponse(conditionalKey, 'conditional');
        }
    };

    const handleVariableSelect = (type, variableData) => {
        if (type === 'workflow') {
            setSelectedVariable(variableData);
            
            let displayText = '';
            if (variableData.inputValue || variableData.type) {
                displayText = variableData.inputValue || variableData.type || 'Sin nombre';
            }
            
            if (onUpdateResponse) {
                onUpdateResponse(variableData, 'action');
            }
        } else {
            const completeVariableData = {
                ...variableData,
                type: type,
                tableType: variableData.tableType || variableData.table?.type,
                tableName: variableData.tableName || variableData.table?.name || variableData.table?.title,
                variableName: variableData.variableName || variableData.name,
                variableType: variableData.variableType || variableData.type,
                tableIcon: variableData.tableIcon,
                tableColor: variableData.tableColor || variableData.color || variableData.table?.color,
            };
            
            setSelectedVariable(completeVariableData);
            
            let displayText = '';
            if (completeVariableData.tableName && completeVariableData.variableName) {
                displayText = `${completeVariableData.tableName}.${completeVariableData.variableName}`;
            } else if (completeVariableData.tableName) {
                displayText = completeVariableData.tableName;
            }
            
            if (onUpdateResponse) {
                onUpdateResponse(completeVariableData, 'action');
            }
        }
    };

    const getOptionsByType = (type) => {
        switch (type) {
            case 'newChat':
            case 'searchChat':
                return [
                    t("newConversation"),
                    t("continueChat"),
                    t("summarizeChat"),
                    t("extractInfo")
                ];
            case 'table':
                return [
                    t("createTable"),
                    t("updateTable"),
                    t("deleteTable"),
                    t("queryTable")
                ];
            case 'search':
                return [
                    t("searchMessages"),
                    t("searchFiles"),
                    t("searchContacts"),
                    t("searchHistory")
                ];
            case 'searchTable':
                return [
                    t("searchByColumn"),
                    t("searchByDate"),
                    t("searchByValue"),
                    t("advancedSearch")
                ];
            case 'workflow':
                return [
                    t("startWorkflow"),
                    t("pauseWorkflow"),
                    t("resumeWorkflow"),
                    t("stopWorkflow")
                ];
            default:
                return [
                    t("length"),
                    t("weight"),
                    t("volumen"),
                    t("time"),
                    t("speed"),
                ];
        }
    };

    const getPlaceholderByType = (type) => {
        switch (type) {
            case 'newChat':
            case 'searchChat':
                return t("chatActions");
            case 'table':
                return t("table/Variable");
            case 'search':
                return t("searchAction");
            case 'searchTable':
                return t("table/Variable");
            case 'workflow':
                return t("workflowAction");
            default:
                return t("table/Variable");
        }
    };

    const renderActionDropdown = () => {
        const type = response?.type || 'newChat';
        const options = getOptionsByType(type);
        const placeholder = getPlaceholderByType(type);
        // console.log('selectedVariable',selectedVariable)
        return (
            <div className={styles.actionsDropdownContainer}>
       <FormulaJSONProvider>

                <ActionDropdown
                    type={type}
                    data={response?.action}
                    handleOptionChange={handleActionChange}
                    placeholder={placeholder}
                    options={options}
                    showVariableModal={ type === 'table' || type === 'searchTable'}
                    onVariableSelect={handleVariableSelect}
                    initialVariable={selectedVariable}
                    blockScrollClasses={blockScrollClasses}
                    />
                    </FormulaJSONProvider>
            </div>
        );
    };

    const renderConditonalsButtons = () => {
        const type = response?.type || 'newChat';

        const conditionalButtons = {
            chatTypes: {
                types: ['newChat', 'searchChat'],
                buttons: [
                    { key: 'ifMatch', label: t('ifMatch') },
                    { key: 'ifDoesntMatch', label: t('ifDoesntMatch') }
                ]
            },
            tableTypes: {
                types: ['table', 'searchTable'],
                buttons: [
                    { key: 'iFExist', label: t('iFExist') },
                    { key: 'iFDoesntExist', label: t('iFDoesntExist') }
                ]
            },
            workflowType: {
                types: ['workflow'],
                buttons: [
                    { key: 'reportSuccess', label: t('reportSuccess') },
                    { key: 'reportError', label: t('reportError') },
                    { key: 'doNotWarm', label: t('doNotWarm') }
                ]
            }
        };

        let buttons = conditionalButtons.chatTypes.buttons; 

        for (const group of Object.values(conditionalButtons)) {
            if (group.types.includes(type)) {
                buttons = group.buttons;
                break;
            }
        }

        return (
            <div className={styles.actionsButtonContainer}>
                {buttons.map(button => (
                    <Button
                        key={button.key}
                        type={selectedConditional === button.key ? "white" : ""}
                        action={() => handleConditionalSelect(button.key)}
                    >
                        {button.label}
                    </Button>
                ))}
            </div>
        );
    };

    return (
        <div className={styles.actionsContainer}>
            <div className={styles.headerActions}>
                <div className={styles.actionsButtonContainer}>
                    <Button
                        type={response?.type !== 'newChat' ? 'primary' : 'white'}
                        action={() => handleTypeChange('newChat')}
                    >
                        {t('newChat')}
                    </Button>
                    <Button
                        type={response?.type !== 'searchChat' ? 'primary' : 'white'}
                        action={() => handleTypeChange('searchChat')}
                    >
                        {t('searchChat')}
                    </Button>
                    <Button
                        type={response?.type !== 'table' ? 'primary' : 'white'}
                        action={() => handleTypeChange('table')}
                    >
                        {t('newTable')}
                    </Button>
                    <Button
                        type={response?.type !== 'searchTable' ? 'primary' : 'white'}
                        action={() => handleTypeChange('searchTable')}
                    >
                        {t('searchTable')}
                    </Button>
                    <Button
                        type={response?.type !== 'workflow' ? 'primary' : 'white'}
                        action={() => handleTypeChange('workflow')}
                    >
                        {t('runWorkflow')}
                    </Button>
                </div>

            </div>
            {renderActionDropdown()}

            <div className={styles.codeContainer}>
                <div className={styles.deleteButton}>
                    <DeleteButton

                        action={() => handleRemoveAction(response.id)}
                    />
                </div>
                <textarea
                    value={response?.code || ""}
                    onChange={(e) => handleCodeChange(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '8px',
                        border: '1px solid #ccc',
                        borderRadius: '4px',
                        fontFamily: 'Inter',
                        fontSize: '12px',
                        minHeight: '100px',
                        fieldSizing: 'content',
                        maxHeight: '500px',

                    }}
                    disabled={!editing}
                />
            </div>
            {renderConditonalsButtons()}
        </div>
    )
}

export default Actions