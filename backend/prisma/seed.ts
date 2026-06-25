import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seeding database...');

  // 1. Create Permissions
  const permissionsData = [
    { name: 'read:inventory', description: 'Read inventory items and warehouse details' },
    { name: 'write:inventory', description: 'Create and update inventory items' },
    { name: 'delete:inventory', description: 'Remove inventory items' },
    { name: 'manage:vendors', description: 'Manage vendors and purchase orders' },
    { name: 'manage:users', description: 'Manage tenant users and roles' },
    { name: 'manage:tenants', description: 'Manage tenants globally' },
    { name: 'read:notifications', description: 'View system and user notifications' },
    { name: 'manage:notifications', description: 'Send and configure notifications' },
  ];

  console.log('Seeding permissions...');
  const permissions: any = {};
  for (const perm of permissionsData) {
    permissions[perm.name] = await prisma.permission.upsert({
      where: { name: perm.name },
      update: {},
      create: perm,
    });
  }

  // 2. Create Roles
  const rolesData = [
    { name: 'SuperAdmin', description: 'Global administrator with access to everything' },
    { name: 'TenantAdmin', description: 'Administrator for a specific tenant organization' },
    { name: 'Manager', description: 'Department manager with read/write access to inventory and vendors' },
    { name: 'Employee', description: 'Regular employee with read/write access to inventory' },
    { name: 'Viewer', description: 'Read-only viewer for tracking dashboard metrics' },
  ];

  console.log('Seeding roles...');
  const roles: any = {};
  for (const r of rolesData) {
    roles[r.name] = await prisma.role.upsert({
      where: { name: r.name },
      update: {},
      create: r,
    });
  }

  // 3. Map Permissions to Roles
  console.log('Linking permissions to roles...');
  
  // SuperAdmin gets all permissions
  for (const permKey of Object.keys(permissions)) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: roles.SuperAdmin.id,
          permissionId: permissions[permKey].id,
        },
      },
      update: {},
      create: {
        roleId: roles.SuperAdmin.id,
        permissionId: permissions[permKey].id,
      },
    });
  }

  // TenantAdmin gets all except manage:tenants
  const tenantAdminPerms = [
    'read:inventory',
    'write:inventory',
    'delete:inventory',
    'manage:vendors',
    'manage:users',
    'read:notifications',
    'manage:notifications',
  ];
  for (const permName of tenantAdminPerms) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: roles.TenantAdmin.id,
          permissionId: permissions[permName].id,
        },
      },
      update: {},
      create: {
        roleId: roles.TenantAdmin.id,
        permissionId: permissions[permName].id,
      },
    });
  }

  // Manager gets inventory, vendor, notifications
  const managerPerms = [
    'read:inventory',
    'write:inventory',
    'manage:vendors',
    'read:notifications',
  ];
  for (const permName of managerPerms) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: roles.Manager.id,
          permissionId: permissions[permName].id,
        },
      },
      update: {},
      create: {
        roleId: roles.Manager.id,
        permissionId: permissions[permName].id,
      },
    });
  }

  // Employee gets read:inventory, write:inventory, read:notifications
  const employeePerms = [
    'read:inventory',
    'write:inventory',
    'read:notifications',
  ];
  for (const permName of employeePerms) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: roles.Employee.id,
          permissionId: permissions[permName].id,
        },
      },
      update: {},
      create: {
        roleId: roles.Employee.id,
        permissionId: permissions[permName].id,
      },
    });
  }

  // Viewer gets read:inventory, read:notifications
  const viewerPerms = [
    'read:inventory',
    'read:notifications',
  ];
  for (const permName of viewerPerms) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: roles.Viewer.id,
          permissionId: permissions[permName].id,
        },
      },
      update: {},
      create: {
        roleId: roles.Viewer.id,
        permissionId: permissions[permName].id,
      },
    });
  }

  // 4. Create default Tenant
  console.log('Seeding default tenant...');
  const tenant = await prisma.tenant.upsert({
    where: { slug: 'amdox-global' },
    update: {},
    create: {
      name: 'Amdox Global Inc.',
      slug: 'amdox-global',
      isActive: true,
    },
  });

  // 5. Create SuperAdmin User
  console.log('Seeding super administrator user...');
  const email = 'admin@amdox.com';
  const password = 'Admin@123';
  const passwordHash = await bcrypt.hash(password, 10);

  const adminUser = await prisma.user.upsert({
    where: { email },
    update: {
      passwordHash, // update in case we want to reset
    },
    create: {
      email,
      passwordHash,
      firstName: 'System',
      lastName: 'Administrator',
      isActive: true,
      isMfaEnabled: false,
    },
  });

  // 6. Assign role to user inside tenant
  console.log('Assigning SuperAdmin role to administrator user within default tenant...');
  await prisma.tenantUser.upsert({
    where: {
      tenantId_userId: {
        tenantId: tenant.id,
        userId: adminUser.id,
      },
    },
    update: {
      roleId: roles.SuperAdmin.id,
    },
    create: {
      tenantId: tenant.id,
      userId: adminUser.id,
      roleId: roles.SuperAdmin.id,
    },
  });

  console.log('Seeding database completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
