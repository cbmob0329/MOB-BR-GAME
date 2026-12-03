export function validateRemakeDesign(value){
 if(!value||typeof value!=='object'||Array.isArray(value))throw new Error('リメイク設定が不正です。');
 const text=(s,max)=>{if(typeof s!=='string'||s.length>max)throw new Error(`文章は${max}文字以内で入力してください。`);return s;};
 const ability=s=>{if(!s||typeof s!=='object')throw new Error('スキル設定が不正です。');return {name:text(s.name,80),effect:text(s.effect,4000)};};
 return {skill:ability(value.skill),ult:ability(value.ult),memo:text(value.memo,8000)};
}
export function emptyRemakeDesign(){return {skill:{name:'',effect:''},ult:{name:'',effect:''},memo:''};}
export function copyRemakeAbilities(settings,masters,source){
 const ability=validateRemakeDesign(source),next=structuredClone(settings);
 for(const team of masters){const edit=next.teams[team.teamId]??={name:team.name,members:{}};for(const player of team.members){const member=edit.members[player.id]??={name:player.name};const design=member.design??emptyRemakeDesign();member.design={...design,skill:{...ability.skill},ult:{...ability.ult}};}}
 return next;
}
