import { PROFILE_CONFIG, SKILLS, INDUSTRIES, LOCATIONS, LANGUAGE_OPTIONS, MAX_SKILLS, MAX_SKILL_LENGTH } from '../constants/profile.js';

export function isWebUrl(value) {
  if (!value.trim()) return true;
  if (!/^https?:\/\//i.test(value.trim())) return false;
  try {
    return ['http:', 'https:'].includes(new URL(value.trim()).protocol);
  } catch {
    return false;
  }
}

export function errorMessage(error) {
  return error.response?.data?.error?.message || 'Chưa thể kết nối máy chủ. Hãy thử lại.';
}

export function toFormValues(role, profile) {
  const values = Object.fromEntries(Object.keys(PROFILE_CONFIG[role].defaults).map((key) => [
    key, profile?.[key] ?? PROFILE_CONFIG[role].defaults[key],
  ]));
  if (role === 'student') values.skills = [...(profile?.skills || [])];
  return values;
}


export function websiteLabel(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'Liên kết của bạn';
  }
}

function skillKey(value) {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}

function searchKey(value) {
  return skillKey(value).normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/đ/g, 'd');
}

export function appendSkills(current, text) {
  const additions = text.split(/[,;\n\t]+/).map((skill) => skill.trim().replace(/\s+/g, ' ')).filter(Boolean);
  if (additions.some((skill) => skill.length > MAX_SKILL_LENGTH)) {
    return { skills: current, error: 'Mỗi kỹ năng có tối đa 50 ký tự.' };
  }
  const skills = [...current];
  const seen = new Set(current.map(skillKey));
  for (const skill of additions) {
    if (!seen.has(skillKey(skill))) {
      skills.push(skill);
      seen.add(skillKey(skill));
    }
  }
  if (skills.length > MAX_SKILLS) return { skills: current, error: 'Bạn chỉ có thể thêm tối đa 20 kỹ năng.' };
  return { skills, error: '' };
}

export function getSkillSuggestions(query, selected) {
  const needle = searchKey(query);
  const selectedKeys = new Set(selected.map(skillKey));
  return SKILLS.filter((skill) => !selectedKeys.has(skillKey(skill)) && searchKey(skill).includes(needle))
    .sort((a, b) => Number(searchKey(b).startsWith(needle)) - Number(searchKey(a).startsWith(needle)))
    .slice(0, 10);
}

function normalizeSuggestion(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, ' ').trim();
}

export function getProfileSuggestions(kind, value = '') {
  const comma = kind === 'address' ? value.lastIndexOf(',') : -1;
  const prefix = comma >= 0 ? value.slice(0, comma + 1).trimEnd() + ' ' : '';
  const rawQuery = comma >= 0 ? value.slice(comma + 1) : value;
  const query = normalizeSuggestion(rawQuery);
  const aliasQuery = ['hcm', 'tp hcm', 'tphcm', 'sai gon', 'saigon'].includes(query) ? 'ho chi minh' : query;
  const source = kind === 'language' ? LANGUAGE_OPTIONS : kind === 'industry' ? INDUSTRIES : LOCATIONS;
  return source.filter((item) => normalizeSuggestion(item).includes(aliasQuery))
    .sort((left, right) => Number(normalizeSuggestion(right).startsWith(aliasQuery)) - Number(normalizeSuggestion(left).startsWith(aliasQuery)))
    .slice(0, 8).map((label) => ({ label, value: prefix + label }));
}
