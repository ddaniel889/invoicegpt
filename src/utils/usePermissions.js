import { shallowEqual } from 'react-redux';
import { useCallback, useMemo } from 'react';
import { useSelector } from 'react-redux';

export const usePermissions = () => {
    const { permissionsUserInWorkspace } = useSelector(
        (state) => ({
            permissionsUserInWorkspace: state.workspace.permissionsUserInWorkspace,
        }),
        shallowEqual
    );

    const isLoadingPermissions = useMemo(() => {
        return permissionsUserInWorkspace === undefined ||
            permissionsUserInWorkspace === null ||
            permissionsUserInWorkspace.type === null;
    }, [permissionsUserInWorkspace]);

    const PERMISSIONS = {
        VIEW: 1,
        EDIT: 2,
        DELETE: 4,
        ALL: 7
    };

    const checkPermission = (permissionValue, requiredPermission) => {
        if (isLoadingPermissions) return false;

        if (!permissionValue) return false;

        if (typeof permissionValue === 'boolean') {
            return permissionValue;
        }

        if (typeof permissionValue === 'number') {
            if (permissionValue === 7) return true;

            if (permissionValue === 5) {
                return requiredPermission === 1 || requiredPermission === 4;
            }

            if (permissionValue === 3) {
                return requiredPermission === 1 || requiredPermission === 2;
            }

            if (permissionValue === 6) {
                return requiredPermission === 2 || requiredPermission === 4;
            }

            if (permissionValue === 1) {
                return requiredPermission === 1;
            }

            if (permissionValue === 2) {
                return requiredPermission === 2;
            }

            if (permissionValue === 4) {
                return requiredPermission === 4;
            }
        }

        return false;
    };

    const shouldShowWorkflows = useMemo(() => {
        if (isLoadingPermissions) return false;

        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }

        const manageAutomation = permissionsUserInWorkspace?.manageAutomation;
        const result = checkPermission(manageAutomation, PERMISSIONS.VIEW);
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canCreateWorkflows = useMemo(() => {
        if (isLoadingPermissions) return false;

        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }

        const manageAutomation = permissionsUserInWorkspace?.manageAutomation;
        const result = checkPermission(manageAutomation, PERMISSIONS.EDIT);
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canDeleteWorkflows = useMemo(() => {
        if (isLoadingPermissions) return false;

        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }

        const manageAutomation = permissionsUserInWorkspace?.manageAutomation;
        const result = checkPermission(manageAutomation, PERMISSIONS.DELETE);   
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const shouldShowBots = useMemo(() => {
        if (isLoadingPermissions) return false;

        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }

        const manageBots = permissionsUserInWorkspace?.manageBots;
        const result = checkPermission(manageBots, PERMISSIONS.VIEW);
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canCreateBots = useMemo(() => {
        if (isLoadingPermissions) return false;

        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }

        const manageBots = permissionsUserInWorkspace?.manageBots;
        const result = checkPermission(manageBots, PERMISSIONS.EDIT);
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canDeleteBots = useMemo(() => {
        if (isLoadingPermissions) return false;

        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }

        const manageBots = permissionsUserInWorkspace?.manageBots;
        const result = checkPermission(manageBots, PERMISSIONS.DELETE);
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const shouldShowConversations = useMemo(() => {
        if (isLoadingPermissions) return false;

        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }

        const manageConversations = permissionsUserInWorkspace?.manageConversations;
        const result = checkPermission(manageConversations, PERMISSIONS.VIEW);
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canCreateConversations = useMemo(() => {
        if (isLoadingPermissions) return false;

        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }

        const manageConversations = permissionsUserInWorkspace?.manageConversations;
        const result = checkPermission(manageConversations, PERMISSIONS.EDIT);
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canDeleteConversations = useMemo(() => {
        if (isLoadingPermissions) return false;

        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }

        const manageConversations = permissionsUserInWorkspace?.manageConversations;
        const result = checkPermission(manageConversations, PERMISSIONS.DELETE);
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const shouldShowTables = useMemo(() => {    
        if (isLoadingPermissions) return false;

        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }

        const manageTables = permissionsUserInWorkspace?.manageTables;
        const result = checkPermission(manageTables, PERMISSIONS.VIEW);
        return result;
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canCreateTables = useMemo(() => {
        if (isLoadingPermissions) return false;

        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }


        const manageTables = permissionsUserInWorkspace?.manageTables;
        const result = checkPermission(manageTables, PERMISSIONS.EDIT);
        return result;
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    const canDeleteTables = useMemo(() => {
        if (isLoadingPermissions) return false;

        if (permissionsUserInWorkspace?.type === 'admin' || permissionsUserInWorkspace?.type === 'owner') {
            return true;
        }

        const manageTables = permissionsUserInWorkspace?.manageTables;
        const result = checkPermission(manageTables, PERMISSIONS.DELETE);
        return result
    }, [permissionsUserInWorkspace, isLoadingPermissions]);

    return {
        PERMISSIONS,

        isLoadingPermissions,

        shouldShowWorkflows,
        shouldShowBots,
        shouldShowConversations,
        shouldShowTables,

        canCreateWorkflows,
        canCreateBots,
        canCreateConversations,
        canCreateTables,

        canDeleteWorkflows,
        canDeleteBots,
        canDeleteConversations,
        canDeleteTables,

        hasPermission: checkPermission,

        permissionsUserInWorkspace
    };
};
