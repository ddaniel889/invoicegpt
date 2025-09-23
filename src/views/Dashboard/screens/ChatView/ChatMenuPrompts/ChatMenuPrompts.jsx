import { useState, useRef, useEffect } from 'react';
import styles from '../ChatMenu.module.css';
import SearchIconWithIcon from '../../../components/SearchIconWithIcon/SearchIconWithIcon';
import KIcon from "../../../assets/KIcon.svg";
import { useDispatch } from 'react-redux';
import { updateAgent } from '../../../../../actions/chat';
import { v4 as uuidv4 } from 'uuid';
import Button from '../../../components/Button/Button';


const ChatMenuPrompts = ({ setState, closeMenu, handleNavigationWithAgent, selectedAgent }) => {
    const [searchTerm, setSearchTerm] = useState('');
    console.log('selectedAgent', selectedAgent)
    const [prompts, setPrompts] = useState(selectedAgent?.prompts || []);
    const [showNewPromptForm, setShowNewPromptForm] = useState(false);
    const [newPromptContent, setNewPromptContent] = useState('');
    const [maxCharacters] = useState(2000);
    const dispatch = useDispatch();

    useEffect(() => {
        setPrompts(selectedAgent?.prompts || []);
    }, [selectedAgent]);

    const searchInputRef = useRef(null);

    const filteredPrompts = prompts?.filter(prompt => 
        prompt?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prompt?.instructions?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prompt?.category?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handlePromptClick = (prompt) => {
        handleNavigationWithAgent(prompt.instructions, {
            action: 'usePrompt',
            promptId: prompt.id,
            promptName: prompt.name
        });
    };

    const handleNewPrompt = () => {
        setShowNewPromptForm(true);
    };

    const handleSavePrompt = async () => {
        if (newPromptContent.trim() && selectedAgent?._id) {
            // Crear un nuevo prompt con un ID único
            const newPrompt = {
                id: uuidv4(),
                name: ``,
                instructions: newPromptContent.trim(),
            };
            console.log('guardando prompt', newPrompt)
            
            // Agregar el nuevo prompt a la lista local
            setPrompts(prevPrompts => [...(prevPrompts || []), newPrompt]);
            
            // Actualizar el agente en la base de datos
            try {
                const updatedAgentData = {
                    ...selectedAgent,
                    prompts: [...(selectedAgent?.prompts || []), newPrompt]
                };
                
                const result = await dispatch(updateAgent({ 
                    agentId: selectedAgent._id, 
                    agentData: updatedAgentData 
                }));
                
                if (result.payload?.success) {
                    console.log('Prompt guardado exitosamente en el agente');
                } else {
                    console.error('Error al guardar el prompt en el agente');
                }
            } catch (error) {
                console.error('Error al actualizar el agente:', error);
            }
            
            // Limpiar el formulario y ocultarlo
            setNewPromptContent('');
            setShowNewPromptForm(false);
        }
    };

    const handleCancelNewPrompt = () => {
        setNewPromptContent('');
        setShowNewPromptForm(false);
    };

    return (
        <div className={styles.list}>
            <SearchIconWithIcon
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    ref={searchInputRef} >
                    <>
                        <div
                            style={{ marginLeft: "5px" }}
                            className={styles.searchIconsWrappers}
                        >
                            <img src={KIcon} alt="kIcon" />
                        </div>
                    </>
                </SearchIconWithIcon>
            <ul>
                {filteredPrompts?.map(prompt => (
                    <li key={prompt.id} onClick={() => handlePromptClick(prompt)} style={{ cursor: 'pointer' }}>
                      
                        <div className={styles.info}>
                            <b>{prompt.name || 'Titulo'}</b>
                            <div>
                                <span>{prompt.instructions}</span>
                            </div>
                        </div>
                    </li>
                ))}
                {filteredPrompts?.length === 0 && searchTerm && (
                    <li className={styles.noResults}>
                        <span>No se encontraron prompts</span>
                    </li>
                )}
            </ul>
            
            {showNewPromptForm ? (
                <div className={styles.newPromptForm}>
                    <textarea
                        value={newPromptContent}
                        onChange={(e) => {
                            if (e.target.value.length <= maxCharacters) {
                                setNewPromptContent(e.target.value);
                            }
                        }}
                        placeholder="Escribe tu prompt aquí..."
                        rows={4}
                        maxLength={maxCharacters}
                        className={styles.promptTextarea}
                    />
                    <div className={styles.formButtons}>
                        <span>
                            {newPromptContent?.length || 0} / {maxCharacters}
                        </span>
                        <Button
                            action={handleCancelNewPrompt}
                            type='white'
                            headerStyle={{ background:"transparent !important" }}
                        >
                            Atrás
                        </Button>
                        <Button
                            action={handleSavePrompt}
                            disabled={!newPromptContent.trim() || newPromptContent.length > maxCharacters}
                            type="gray"
                            headerStyle={{ background:"#E7E7E7 !important" }}
                        >
                            Guardar
                        </Button>
                    </div>
                </div>
            ) : (
                <button onClick={handleNewPrompt} className={styles.newPromptButton}>
                    Nuevo Prompt
                </button>
            )}
        </div>
    )
}


export default ChatMenuPrompts;