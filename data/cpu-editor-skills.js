import { SKILL_MASTER } from './battle-config.js?v=80';
export const CPU_SKILL_OPTIONS = Object.values(SKILL_MASTER).flat().filter((s,i,a)=>a.findIndex(t=>t.id===s.id)===i);
export function validateCpuSkills(skills){
 if(!Array.isArray(skills)||skills.length!==3)throw new Error('スキルは3枠で設定してください。');
 return skills.map(s=>{
  if(s===null)return null;
  if(!s||!CPU_SKILL_OPTIONS.some(t=>t.id===s.templateId))throw new Error('スキルの効果が不正です。');
  if(typeof s.name!=='string'||!s.name.trim()||s.name.trim().length>40)throw new Error('スキル名は1〜40文字で入力してください。');
  if(!Number.isFinite(s.baseCt)||s.baseCt<3||s.baseCt>120||Math.abs(s.baseCt*10-Math.round(s.baseCt*10))>0.00001)throw new Error('基礎CTは3〜120秒、0.1秒単位で入力してください。');
  return {templateId:s.templateId,name:s.name.trim(),baseCt:s.baseCt};
 });
}
export function applyCpuSkillEdits(defaults,edits){
 if(!edits)return defaults;
 return validateCpuSkills(edits).map((s,index)=>s?{...CPU_SKILL_OPTIONS.find(t=>t.id===s.templateId),skillId:`cpu_editor_slot_${index+1}`,name:s.name,baseCt:s.baseCt,source:'cpu_editor'}:defaults[index]);
}
