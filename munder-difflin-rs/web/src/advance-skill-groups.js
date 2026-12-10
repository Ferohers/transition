const teams = [
  { id: 'design', label: 'Design & Creative', roles: ['brand-and-graphic-designer', 'graphic-designer', 'product-designer', 'video-and-motion-producer'] },
  { id: 'marketing', label: 'Marketing', roles: ['community-manager', 'content-and-seo-marketer', 'demand-generation-and-paid-ads', 'email-and-lifecycle-marketer', 'growth-marketer', 'social-media-manager'] },
  { id: 'sales', label: 'Sales', roles: ['account-executive', 'sales-development'] },
  { id: 'customer', label: 'Customer & Commerce', roles: ['customer-success-manager', 'customer-support', 'online-store-operator'] },
  { id: 'product', label: 'Product & Research', roles: ['product-manager', 'project-manager', 'research-analyst', 'user-researcher'] },
  { id: 'engineering', label: 'Engineering', roles: ['backend-and-full-stack-engineer', 'devops-and-platform-engineer', 'frontend-developer', 'mobile-developer', 'qa-and-test-engineer', 'security-engineer', 'technical-writer'] },
  { id: 'data', label: 'Data & AI', roles: ['data-analyst', 'data-engineer', 'ml-and-ai-engineer'] },
  { id: 'operations', label: 'Operations', roles: ['chief-of-staff', 'executive-assistant', 'hr-and-recruiting', 'operations-and-procurement'] },
  { id: 'finance', label: 'Finance & Legal', roles: ['bookkeeper-and-finance-operations', 'cfo-and-financial-planning', 'fundraising-and-investor-relations', 'legal-and-compliance'] },
];

const otherGroups = [
  { id: 'custom', label: 'Custom roles' },
  { id: 'office', label: 'Office defaults' },
  { id: 'other', label: 'Other skills' },
];
const orderedGroups = [...teams, ...otherGroups];
const teamByRole = new Map(teams.flatMap(({ id, roles }) => roles.map((role) => [role, id])));
const skillKey = (id) => id.replace(/^skill:/, '').toLowerCase();
const officeSkills = new Set(['capabilities', 'md-cloud', 'md-hive-sync']);

export function advanceRoleGroup(roleId) {
  return teamByRole.get(roleId) ?? 'custom';
}

export function advanceSkillMembership(roles, overrides) {
  const membership = new Map();
  const seen = new Set();
  for (const role of roles) {
    if (seen.has(role.id)) continue;
    seen.add(role.id);
    const group = advanceRoleGroup(role.id);
    const ids = [...(role.skillIds ?? [])];
    for (const profile of Object.values(overrides?.[role.id] ?? {})) {
      for (const [id, enabled] of Object.entries(profile?.skills ?? {})) {
        if (enabled === true) ids.push(id);
      }
    }
    for (const id of ids) {
      const key = skillKey(id);
      if (!membership.has(key)) membership.set(key, new Set());
      membership.get(key).add(group);
    }
  }
  return membership;
}

export function groupAdvanceSkills(items, membership) {
  const groups = new Map(orderedGroups.map(({ id }) => [id, []]));
  for (const item of items) {
    const id = skillKey(item.folder ?? item.id);
    const keys = officeSkills.has(id)
      ? ['office']
      : membership.get(id) ?? [item.defaultOn || item.sharedForWorkers ? 'office' : 'other'];
    for (const key of keys) groups.get(key).push(item);
  }
  return orderedGroups.flatMap(({ id, label }) => {
    const items = groups.get(id);
    return items.length ? [{ id, label, items }] : [];
  });
}
