const { connectDB } = require("../controllers/utils");

/**
 * Función reutilizable para verificar permisos de usuario en un workspace
 * @param {Object} user - Objeto usuario con _id y selectedWorkspace
 * @returns {Object} - Objeto con permisos del usuario
 */
const checkUserPermissions = async (user) => {
  try {
    // Validar que el usuario tenga los campos necesarios
    if (!user || !user._id || !user.selectedWorkspace) {
      throw new Error("Usuario debe tener _id y selectedWorkspace");
    }

    const { _id: userId, selectedWorkspace } = user;

    // Conectar a la base de datos de workspaces
    const workspacesDb = await connectDB("db_workspaces");

    // Buscar el workspace por selectedWorkspace
    const workspace = await workspacesDb.get(selectedWorkspace).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!workspace) {
      throw new Error("Workspace no encontrado");
    }

    // Buscar el usuario en los miembros del workspace
    const members = Array.isArray(workspace.members) ? workspace.members : [];
    const userMember = members.find(member => member._id === userId);

    if (!userMember) {
      throw new Error("Usuario no es miembro de este workspace");
    }

    // Extraer información del rol
    const { role } = userMember;
    
    if (!role) {
      throw new Error("Usuario no tiene rol asignado en el workspace");
    }

    // Si el usuario es admin u owner, tiene todos los permisos
    if (role.type === "admin" || role.type === "owner") {
      return {
        userId,
        workspaceId: selectedWorkspace,
        roleType: role.type,
        hasAllPermissions: true,
        permissions: role.permissions || null,
        // Para admin/owner, todos los permisos están habilitados
        canInviteUsers: true,
        canApproveDocuments: true,
        manageAutomation: 7, // VIEW + EDIT + DELETE
        manageTables: 7,     // VIEW + EDIT + DELETE
        manageBots: 7,       // VIEW + EDIT + DELETE
        manageConversations: 7 // VIEW + EDIT + DELETE
      };
    }

    // Si no es admin/owner, usar los permisos específicos del rol
    const permissions = role.permissions || "";
    
    // Convertir el string de permisos a números (formato: "12345")
    const permissionArray = permissions.split('').map(Number);
    
    // Mapear los permisos según la estructura conocida
    const manageAutomation = permissionArray[0] || 0;
    const manageTables = permissionArray[1] || 0;
    const manageBots = permissionArray[2] || 0;
    const manageConversations = permissionArray[3] || 0;
    // permissionArray[4] no se utiliza por ahora

    return {
      userId,
      workspaceId: selectedWorkspace,
      roleType: role.type,
      hasAllPermissions: false,
      permissions: role.permissions,
      // Permisos booleanos
      canInviteUsers: role.inviteUsers || false,
      canApproveDocuments: role.approveDocuments || false,
      // Permisos numéricos (1=VIEW, 2=EDIT, 4=DELETE, 7=ALL)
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
 * Basada en la lógica de usePermissions.js del frontend
 * @param {Object} userPermissions - Objeto de permisos retornado por checkUserPermissions
 * @param {string} permissionType - Tipo de permiso a verificar (manageAutomation, manageTables, etc.)
 * @param {number} requiredPermission - Permiso requerido (1=VIEW, 2=EDIT, 4=DELETE, 7=ALL)
 * @returns {boolean} - true si tiene el permiso, false si no
 */
const hasPermission = (userPermissions, permissionType, requiredPermission) => {
  if (!userPermissions || !permissionType || !requiredPermission) {
    return false;
  }

  // Si tiene todos los permisos, siempre retorna true
  if (userPermissions.hasAllPermissions) {
    return true;
  }

  const permissionValue = userPermissions[permissionType];
  
  if (!permissionValue) return false;
  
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

/**
 * Constantes para los tipos de permisos
 */
const PERMISSIONS = {
  VIEW: 1,      // Ver
  EDIT: 2,      // Editar
  DELETE: 4,    // Borrar
  ALL: 7        // Todos los permisos (1 + 2 + 4)
};

module.exports = {
  checkUserPermissions,
  hasPermission,
  PERMISSIONS
};
