import { useCallback } from 'react';
import { useSelector } from 'react-redux';
import { shallowEqual } from 'react-redux';

export const usePermissions = () => {
    const { permissionsUserInWorkspace } = useSelector(
        (state) => ({
            permissionsUserInWorkspace: state.workspace.permissionsUserInWorkspace,
        }),
        shallowEqual
    );

    // console.log('=== PERMISSIONS DEBUG ===');
    // console.log('permissionsUserInWorkspace:', permissionsUserInWorkspace);
    // console.log('User type:', permissionsUserInWorkspace?.type);
    // console.log('========================');

    // Constantes para los tipos de permisos
    const PERMISSIONS = {
        VIEW: 1,      // Ver
        EDIT: 2,      // Editar
        DELETE: 4,    // Borrar
        ALL: 7        // Todos los permisos (1 + 2 + 4)
    };

    // Función helper para verificar si tiene un permiso específico
    const hasPermission = (permissionValue, requiredPermission) => {
        if (!permissionValue) return false;
        
        // Si el valor es un booleano, devolver el valor directamente
        if (typeof permissionValue === 'boolean') {
            return permissionValue;
        }
        
        // Si es un número, verificar si tiene el permiso requerido
        if (typeof permissionValue === 'number') {
            // Si el valor es 7, tiene todos los permisos
            if (permissionValue === 7) return true;
            
            // Si el valor es 5, tiene VIEW (1) y DELETE (4)
            if (permissionValue === 5) {
                return requiredPermission === 1 || requiredPermission === 4;
            }
            
            // Si el valor es 3, tiene VIEW (1) y EDIT (2)
            if (permissionValue === 3) {
                return requiredPermission === 1 || requiredPermission === 2;
            }
            
            // Si el valor es 6, tiene EDIT (2) y DELETE (4)
            if (permissionValue === 6) {
                return requiredPermission === 2 || requiredPermission === 4;
            }
            
            // Si el valor es 1, solo tiene VIEW
            if (permissionValue === 1) {
                return requiredPermission === 1;
            }
            
            // Si el valor es 2, solo tiene EDIT
            if (permissionValue === 2) {
                return requiredPermission === 2;
            }
            
            // Si el valor es 4, solo tiene DELETE
            if (permissionValue === 4) {
                return requiredPermission === 4;
            }
        }
        
        return false;
    };

    // Función para verificar si se debe mostrar workflows (solo ver)
    const shouldShowWorkflows = () => {
        // Si el usuario es admin u owner, mostrar workflows
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        // Si no es admin/owner, verificar si tiene permisos de manageAutomation (al menos ver)
        const manageAutomation = permissionsUserInWorkspace?.manageAutomation;
        // console.log('manageAutomation value:', manageAutomation, 'type:', typeof manageAutomation);
        const result = hasPermission(manageAutomation, PERMISSIONS.VIEW);
        // console.log('Show workflows:', result)
        return result
    };

    // Función para verificar si puede crear workflows (necesita editar)
    const canCreateWorkflows = () => {
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageAutomation = permissionsUserInWorkspace?.manageAutomation;
        // console.log('manageAutomation value:', manageAutomation, 'type:', typeof manageAutomation);
        const result = hasPermission(manageAutomation, PERMISSIONS.EDIT);
        // console.log('Create workflows:', result)
        return result
    };

    // Función para verificar si puede borrar workflows (necesita borrar)
    const canDeleteWorkflows = () => {
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageAutomation = permissionsUserInWorkspace?.manageAutomation;
        // console.log('manageAutomation value:', manageAutomation, 'type:', typeof manageAutomation);
        const result = hasPermission(manageAutomation, PERMISSIONS.DELETE);
        // console.log('Delete workflows:', result)
        return result
    };

    // Función para verificar si se debe mostrar bots (solo ver)
    const shouldShowBots = () => {
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageBots = permissionsUserInWorkspace?.manageBots;
        // console.log('manageBots value:', manageBots, 'type:', typeof manageBots);
        const result = hasPermission(manageBots, PERMISSIONS.VIEW);
        // console.log('Show bots:', result)
        return result
    };

    // Función para verificar si puede crear bots (necesita editar)
    const canCreateBots = () => {
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageBots = permissionsUserInWorkspace?.manageBots;
        // console.log('manageBots value:', manageBots, 'type:', typeof manageBots);
        const result = hasPermission(manageBots, PERMISSIONS.EDIT);
        // console.log('Create bots:', result)
        return result
    };

    // Función para verificar si puede borrar bots (necesita borrar)
    const canDeleteBots = () => {
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageBots = permissionsUserInWorkspace?.manageBots;
        // console.log('manageBots value:', manageBots, 'type:', typeof manageBots);
        const result = hasPermission(manageBots, PERMISSIONS.DELETE);
        // console.log('Delete bots:', result)
        return result
    };

    // Función para verificar si se debe mostrar conversations (solo ver)
    const shouldShowConversations = () => {
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageConversations = permissionsUserInWorkspace?.manageConversations;
        // console.log('manageConversations value:', manageConversations, 'type:', typeof manageConversations);
        const result = hasPermission(manageConversations, PERMISSIONS.VIEW);
        // console.log('Show conversations:', result)
        return result
    };

    // Función para verificar si puede crear conversations (necesita editar)
    const canCreateConversations = () => {
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageConversations = permissionsUserInWorkspace?.manageConversations;
        // console.log('manageConversations value:', manageConversations, 'type:', typeof manageConversations);
        const result = hasPermission(manageConversations, PERMISSIONS.EDIT);
        // console.log('Create conversations:', result)
        return result
    };

    // Función para verificar si puede borrar conversations (necesita borrar)
    const canDeleteConversations = () => {
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageConversations = permissionsUserInWorkspace?.manageConversations;
        // console.log('manageConversations value:', manageConversations, 'type:', typeof manageConversations);
        const result = hasPermission(manageConversations, PERMISSIONS.DELETE);
        // console.log('Delete conversations:', result)
        return result
    };

    // Función para verificar si se debe mostrar tables (solo ver)
    const shouldShowTables = () => {
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            // console.log('si mostrar tables')
            return true;
        }
        
        const manageTables = permissionsUserInWorkspace?.manageTables;
        // console.log('manageTables value:', manageTables, 'type:', typeof manageTables);
        const result = hasPermission(manageTables, PERMISSIONS.VIEW);
        // console.log('Show tables:', result)
        // return result
        
        if (result) {
            // console.log('si mostrar tables')
        } else {
            // console.log('no mostrar tables')
        }
        
        return result;
    };

    // Función para verificar si puede crear tables (necesita editar)
    const canCreateTables = useCallback(() => {
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
          return true;
        }
        

        const manageTables = permissionsUserInWorkspace?.manageTables;
        const result = hasPermission(manageTables, PERMISSIONS.EDIT);
        console.log('Create tables:', result)
        return result;
      }, [permissionsUserInWorkspace]); // ← clave: depende de este objeto

    // Función para verificar si puede borrar tables (necesita borrar)
    const canDeleteTables = () => {
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageTables = permissionsUserInWorkspace?.manageTables;
        // console.log('manageTables value:', manageTables, 'type:', typeof manageTables);
        const result = hasPermission(manageTables, PERMISSIONS.DELETE);
        // console.log('Delete tables:', result)
        return result
    };

    return {
        // Constantes de permisos
        PERMISSIONS,
        
        // Funciones de visualización (ver)
        shouldShowWorkflows,
        shouldShowBots,
        shouldShowConversations,
        shouldShowTables,
        
        // Funciones de creación (editar)
        canCreateWorkflows,
        canCreateBots,
        canCreateConversations,
        canCreateTables,
        
        // Funciones de eliminación (borrar)
        canDeleteWorkflows,
        canDeleteBots,
        canDeleteConversations,
        canDeleteTables,
        
        // Función helper
        hasPermission,
        
        // Estado de permisos
        permissionsUserInWorkspace
    };
};
