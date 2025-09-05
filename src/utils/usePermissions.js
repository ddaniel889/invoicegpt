import { useCallback, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { shallowEqual } from 'react-redux';

export const usePermissions = () => {
    const { permissionsUserInWorkspace } = useSelector(
        (state) => ({
            permissionsUserInWorkspace: state.workspace.permissionsUserInWorkspace,
        }),
        shallowEqual
    );

    // Estado de carga de permisos
    const isLoadingPermissions = useMemo(() => {
        return permissionsUserInWorkspace === undefined || 
               permissionsUserInWorkspace === null || 
               permissionsUserInWorkspace.type === null;
    }, [permissionsUserInWorkspace]);

    // console.log('=== PERMISSIONS DEBUG ===');
    // console.log('permissionsUserInWorkspace:', permissionsUserInWorkspace);
    // console.log('User type:', permissionsUserInWorkspace?.type);
    // console.log('isLoadingPermissions:', isLoadingPermissions);
    // console.log('========================');

    // Constantes para los tipos de permisos
    const PERMISSIONS = {
        VIEW: 1,      // Ver
        EDIT: 2,      // Editar
        DELETE: 4,    // Borrar
        ALL: 7        // Todos los permisos (1 + 2 + 4)
    };

    // Función helper para verificar si tiene un permiso específico
    const checkPermission = (permissionValue, requiredPermission) => {
        // Si los permisos aún están cargando, devolver false para evitar mostrar UI incorrecta
        if (isLoadingPermissions) return false;
        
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

    // Estados calculados usando useMemo para evitar recálculos innecesarios
    const shouldShowWorkflows = useMemo(() => {
        // Si los permisos están cargando, devolver false
        if (isLoadingPermissions) return false;
        
        // Si el usuario es admin u owner, mostrar workflows
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        // Si no es admin/owner, verificar si tiene permisos de manageAutomation (al menos ver)
        const manageAutomation = permissionsUserInWorkspace?.manageAutomation;
        // console.log('manageAutomation value:', manageAutomation, 'type:', typeof manageAutomation);
        const result = checkPermission(manageAutomation, PERMISSIONS.VIEW);
        // console.log('Show workflows:', result)
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canCreateWorkflows = useMemo(() => {
        // Si los permisos están cargando, devolver false
        if (isLoadingPermissions) return false;
        
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageAutomation = permissionsUserInWorkspace?.manageAutomation;
        // console.log('manageAutomation value:', manageAutomation, 'type:', typeof manageAutomation);
        const result = checkPermission(manageAutomation, PERMISSIONS.EDIT);
        // console.log('Create workflows:', result)
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canDeleteWorkflows = useMemo(() => {
        // Si los permisos están cargando, devolver false
        if (isLoadingPermissions) return false;
        
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageAutomation = permissionsUserInWorkspace?.manageAutomation;
        // console.log('manageAutomation value:', manageAutomation, 'type:', typeof manageAutomation);
        const result = checkPermission(manageAutomation, PERMISSIONS.DELETE);
        // console.log('Delete workflows:', result)
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const shouldShowBots = useMemo(() => {
        // Si los permisos están cargando, devolver false
        if (isLoadingPermissions) return false;
        
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageBots = permissionsUserInWorkspace?.manageBots;
        // console.log('manageBots value:', manageBots, 'type:', typeof manageBots);
        const result = checkPermission(manageBots, PERMISSIONS.VIEW);
        // console.log('Show bots:', result)
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canCreateBots = useMemo(() => {
        // Si los permisos están cargando, devolver false
        if (isLoadingPermissions) return false;
        
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageBots = permissionsUserInWorkspace?.manageBots;
        // console.log('manageBots value:', manageBots, 'type:', typeof manageBots);
        const result = checkPermission(manageBots, PERMISSIONS.EDIT);
        // console.log('Create bots:', result)
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canDeleteBots = useMemo(() => {
        // Si los permisos están cargando, devolver false
        if (isLoadingPermissions) return false;
        
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageBots = permissionsUserInWorkspace?.manageBots;
        // console.log('manageBots value:', manageBots, 'type:', typeof manageBots);
        const result = checkPermission(manageBots, PERMISSIONS.DELETE);
        // console.log('Delete bots:', result)
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const shouldShowConversations = useMemo(() => {
        // Si los permisos están cargando, devolver false
        if (isLoadingPermissions) return false;
        
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageConversations = permissionsUserInWorkspace?.manageConversations;
        // console.log('manageConversations value:', manageConversations, 'type:', typeof manageConversations);
        const result = checkPermission(manageConversations, PERMISSIONS.VIEW);
        // console.log('Show conversations:', result)
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canCreateConversations = useMemo(() => {
        // Si los permisos están cargando, devolver false
        if (isLoadingPermissions) return false;
        
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageConversations = permissionsUserInWorkspace?.manageConversations;
        // console.log('manageConversations value:', manageConversations, 'type:', typeof manageConversations);
        const result = checkPermission(manageConversations, PERMISSIONS.EDIT);
        // console.log('Create conversations:', result)
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canDeleteConversations = useMemo(() => {
        // Si los permisos están cargando, devolver false
        if (isLoadingPermissions) return false;
        
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageConversations = permissionsUserInWorkspace?.manageConversations;
        // console.log('manageConversations value:', manageConversations, 'type:', typeof manageConversations);
        const result = checkPermission(manageConversations, PERMISSIONS.DELETE);
        // console.log('Delete conversations:', result)
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const shouldShowTables = useMemo(() => {
        // Si los permisos están cargando, devolver false
        if (isLoadingPermissions) return false;
        
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            // console.log('si mostrar tables')
            return true;
        }
        
        const manageTables = permissionsUserInWorkspace?.manageTables;
        // console.log('manageTables value:', manageTables, 'type:', typeof manageTables);
        const result = checkPermission(manageTables, PERMISSIONS.VIEW);
        // console.log('Show tables:', result)
        // return result
        
        if (result) {
            // console.log('si mostrar tables')
        } else {
            // console.log('no mostrar tables')
        }
        
        return result;
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canCreateTables = useMemo(() => {
        // Si los permisos están cargando, devolver false
        if (isLoadingPermissions) return false;
        
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
          return true;
        }
        

        const manageTables = permissionsUserInWorkspace?.manageTables;
        const result = checkPermission(manageTables, PERMISSIONS.EDIT);
        console.log('Create tables:', result)
        return result;
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canDeleteTables = useMemo(() => {
        // Si los permisos están cargando, devolver false
        if (isLoadingPermissions) return false;
        
        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }
        
        const manageTables = permissionsUserInWorkspace?.manageTables;
        // console.log('manageTables value:', manageTables, 'type:', typeof manageTables);
        const result = checkPermission(manageTables, PERMISSIONS.DELETE);
        // console.log('Delete tables:', result)
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    return {
        // Constantes de permisos
        PERMISSIONS,
        
        // Estado de carga
        isLoadingPermissions,
        
        // Estados de visualización (ver)
        shouldShowWorkflows,
        shouldShowBots,
        shouldShowConversations,
        shouldShowTables,
        
        // Estados de creación (editar)
        canCreateWorkflows,
        canCreateBots,
        canCreateConversations,
        canCreateTables,
        
        // Estados de eliminación (borrar)
        canDeleteWorkflows,
        canDeleteBots,
        canDeleteConversations,
        canDeleteTables,
        
        // Función helper
        hasPermission: checkPermission,
        
        // Estado de permisos
        permissionsUserInWorkspace
    };
};
