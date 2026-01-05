const { connectDB } = require("../controllers/utils");

/**
 * Función reutilizable para verificar permisos de usuario en un workspace
 * @param {Object} user - Objeto usuario con _id y selectedWorkspace
 * @returns {Object} - Objeto con permisos del usuario
 */
const checkUserPermissions = async (user) => {
  try {
    if (!user || !user._id || !user.selectedWorkspace) {
      throw new Error("Usuario debe tener _id y selectedWorkspace");
    }

    const { _id: userId, selectedWorkspace } = user;

     
    const workspacesDb = await connectDB("db_workspaces");


    const workspace = await workspacesDb.get(selectedWorkspace).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!workspace) {
      throw new Error("Workspace no encontrado");
    }

    
    const members = Array.isArray(workspace.members) ? workspace.members : [];
    const userMember = members.find(member => member._id === userId);

    if (!userMember) {
      throw new Error("Usuario no es miembro de este workspace");
    }

    
    const { role,tableAccess = {}} = userMember;
    if (!role) {
      throw new Error("Usuario no tiene rol asignado en el workspace");
    }

    
    const hasFullTableAccess = role.type === "admin" || role.type === "owner";

    if (hasFullTableAccess) {
      return {
        userId,
        workspaceId: selectedWorkspace,
        roleType: role.type,
        hasAllPermissions: true,
        permissions: role?.permissions || null,
        tableAccess: [], // no importa, porque tiene acceso total
        hasFullTableAccess, 
        canInviteUsers: true,
        canApproveDocuments: true,
        manageAutomation: 7,
        manageTables: 7,
        manageBots: 7,
        manageConversations: 7
      };
    }

    
    const permissions = role.permissions || "";
    
    
    const permissionArray = permissions.split('').map(Number);
    
    
    const manageAutomation = permissionArray[0] || 0;
    const manageTables = permissionArray[1] || 0;
    console.log(tableAccess.permissions,"tableAccess.permissions");
    const manageBots = permissionArray[2] || 0;
    const manageConversations = permissionArray[3] || 0;
    

    return {
      userId,
      workspaceId: selectedWorkspace,
      roleType: role.type,
      hasAllPermissions: false,
      permissions: role.permissions,
      tableAccess: Array.isArray(tableAccess) ? tableAccess : [],
      canInviteUsers: role.inviteUsers || false,
      canApproveDocuments: role.approveDocuments || false,
      manageAutomation,
      manageTables,
      manageBots,
      manageConversations
    };

  } catch (error) {
    console.error("Error verificando permisos de usuario:", error);
    throw error;
  }
};

/**
 * Función helper para verificar si un usuario tiene un permiso específico
 
 * @param {Object} userPermissions - Objeto de permisos retornado por checkUserPermissions
 * @param {string} permissionType - Tipo de permiso a verificar (manageAutomation, manageTables, etc.)
 * @param {number} requiredPermission - Permiso requerido (1=VIEW, 2=EDIT, 4=DELETE, 7=ALL)
 * @returns {boolean} - true si tiene el permiso, false si no
 */
const hasPermission = (userPermissions, permissionType, requiredPermission) => {
  if (!userPermissions || !permissionType || !requiredPermission) {
    return false;
  }

 
  if (userPermissions.hasAllPermissions) {
    return true;
  }

  const permissionValue = userPermissions[permissionType];
  
  if (!permissionValue) return false;
  
  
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

const hasTablePermission = (userPermissions, tableId, requiredPermission) => {
  if (userPermissions.hasAllPermissions) {
    return true;
  }

  const tablePerm = userPermissions.tableAccess.find(t => t.tableId === tableId);

  if (!tablePerm || !tablePerm.permissions) {
    return false;
  }

  const permissionValue = tablePerm.permissions;
  
  if (permissionValue === 7) return true;
  if (permissionValue === 5) return requiredPermission === 1 || requiredPermission === 4;
  if (permissionValue === 3) return requiredPermission === 1 || requiredPermission === 2;
  if (permissionValue === 6) return requiredPermission === 2 || requiredPermission === 4;
  if (permissionValue === 1) return requiredPermission === 1;
  if (permissionValue === 2) return requiredPermission === 2;
  if (permissionValue === 4) return requiredPermission === 4;

  return false;
};

/**
    * Constantes para los tipos de permisos
 * 
 */
const PERMISSIONS = {
  VIEW: 1,      
  EDIT: 2,      
  DELETE: 4,    
  ALL: 7        
};

module.exports = {
  checkUserPermissions,
  hasPermission,
  PERMISSIONS,
  hasTablePermission
};
